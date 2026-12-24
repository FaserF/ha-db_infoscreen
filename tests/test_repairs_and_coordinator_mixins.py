"""Tests for repairs flows and coordinator mixin parts 1 & 3."""

from __future__ import annotations

from datetime import UTC, datetime, timedelta
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.db_infoscreen import RESPONSE_CACHE, repairs
from custom_components.db_infoscreen.__init___part3 import (
    _DBInfoScreenCoordinatorPart3Mixin,
)
from custom_components.db_infoscreen.const import (
    CONF_DATA_SOURCE,
    CONF_STATION,
    DOMAIN,
)
from custom_components.db_infoscreen.coordinator import DBInfoScreenCoordinator
from custom_components.db_infoscreen.repairs import (
    ISSUE_API_ERROR,
    ISSUE_CONNECTION_ERROR,
    ISSUE_STALE_DATA,
    ISSUE_STATION_UNSUPPORTED,
    APIErrorRepairFlow,
    ConfirmRepairFlow,
    StaleDataRepairFlow,
    StationUnsupportedRepairFlow,
    async_create_fix_flow,
    clear_all_issues_for_entry,
    create_api_error_issue,
    create_connection_error_issue,
    create_stale_data_issue,
    create_station_unsupported_issue,
    delete_issue,
)


def _attach_flow_hass(flow, hass):
    """Attach hass and flow result helpers to a standalone RepairsFlow instance."""
    flow.hass = hass
    flow.async_show_form = MagicMock(
        side_effect=lambda **kwargs: {"type": FlowResultType.FORM, **kwargs}
    )
    flow.async_create_entry = MagicMock(
        side_effect=lambda **kwargs: {"type": FlowResultType.CREATE_ENTRY, **kwargs}
    )
    return flow


@pytest.mark.asyncio
async def test_repairs_issue_helpers_and_factory(hass) -> None:
    """Test creating, clearing, and dispatching repair issues and flows."""
    entry_id = "rep_entry_1"
    with (
        patch("custom_components.db_infoscreen.repairs.ir.async_create_issue") as m_add,
        patch("custom_components.db_infoscreen.repairs.ir.async_delete_issue") as m_del,
    ):
        create_stale_data_issue(hass, entry_id, "Berlin Hbf", 26)
        create_api_error_issue(hass, entry_id, "Berlin Hbf", "", has_via=True)
        create_station_unsupported_issue(hass, entry_id, "Berlin Hbf", "IRIS-TTS")
        create_connection_error_issue(hass, entry_id, "Berlin Hbf")
        assert m_add.call_count == 4

        delete_issue(hass, f"{ISSUE_CONNECTION_ERROR}_{entry_id}")
        m_del.assert_called_once_with(
            hass, DOMAIN, f"{ISSUE_CONNECTION_ERROR}_{entry_id}"
        )

        m_del.reset_mock()
        clear_all_issues_for_entry(hass, entry_id)
        assert m_del.call_count == 4

    assert isinstance(
        await async_create_fix_flow(hass, f"{ISSUE_STALE_DATA}_{entry_id}", None),
        StaleDataRepairFlow,
    )
    assert isinstance(
        await async_create_fix_flow(hass, f"{ISSUE_API_ERROR}_{entry_id}", None),
        APIErrorRepairFlow,
    )
    assert isinstance(
        await async_create_fix_flow(
            hass, f"{ISSUE_STATION_UNSUPPORTED}_{entry_id}", None
        ),
        StationUnsupportedRepairFlow,
    )
    assert isinstance(
        await async_create_fix_flow(hass, "unknown_issue", None),
        ConfirmRepairFlow,
    )


@pytest.mark.asyncio
async def test_repair_flows_steps(hass) -> None:
    """Test ConfirmRepairFlow, StaleData, APIError, and StationUnsupported flows."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        entry_id="rep_flow_1",
        data={CONF_STATION: "Köln Hbf", CONF_DATA_SOURCE: "IRIS-TTS"},
    )
    hass.config_entries.async_get_entry = MagicMock(return_value=entry)
    hass.config_entries.async_remove = AsyncMock()

    def _update_entry(target, **kwargs):
        if "data" in kwargs:
            object.__setattr__(target, "data", kwargs["data"])

    hass.config_entries.async_update_entry = MagicMock(side_effect=_update_entry)

    coord = MagicMock()
    coord.last_update_success = True
    coord._last_error_message = "503 Service Unavailable"
    coord.async_request_refresh = AsyncMock()
    hass.data[DOMAIN] = {entry.entry_id: coord}

    with patch("custom_components.db_infoscreen.repairs.ir.async_delete_issue"):
        # ConfirmRepairFlow
        confirm = _attach_flow_hass(ConfirmRepairFlow("other_1"), hass)
        res = await confirm.async_step_init()
        assert res["type"] == FlowResultType.FORM
        res = await confirm.async_step_init({})
        assert res["type"] == FlowResultType.CREATE_ENTRY

        # StaleDataRepairFlow: form, retry, report
        stale = _attach_flow_hass(
            StaleDataRepairFlow(f"{ISSUE_STALE_DATA}_{entry.entry_id}"), hass
        )
        res = await stale.async_step_init()
        assert res["type"] == FlowResultType.FORM
        assert res["description_placeholders"]["station"] == "Köln Hbf"
        res = await stale.async_step_init({"action": "retry"})
        assert res["type"] == FlowResultType.CREATE_ENTRY
        coord.async_request_refresh.assert_awaited()
        res = await stale.async_step_init({"action": "report"})
        assert res["type"] == FlowResultType.CREATE_ENTRY

        # APIErrorRepairFlow: form, retry, change_source
        api_flow = _attach_flow_hass(
            APIErrorRepairFlow(f"{ISSUE_API_ERROR}_{entry.entry_id}"), hass
        )
        res = await api_flow.async_step_init()
        assert res["description_placeholders"]["error"] == "503 Service Unavailable"
        res = await api_flow.async_step_init({"action": "retry"})
        assert res["type"] == FlowResultType.CREATE_ENTRY
        res = await api_flow.async_step_init({"action": "change_source"})
        assert res["step_id"] == "change_source"
        res = await api_flow.async_step_change_source({CONF_DATA_SOURCE: "MVV"})
        assert res["type"] == FlowResultType.CREATE_ENTRY
        assert (
            entry.data[CONF_DATA_SOURCE] == "MVV – Münchener Verkehrs- und Tarifverbund"
        )

        # StationUnsupportedRepairFlow: form, retry, change_source, remove
        unsup = _attach_flow_hass(
            StationUnsupportedRepairFlow(
                f"{ISSUE_STATION_UNSUPPORTED}_{entry.entry_id}"
            ),
            hass,
        )
        res = await unsup.async_step_init()
        assert res["type"] == FlowResultType.FORM
        res = await unsup.async_step_init({"action": "retry"})
        assert res["type"] == FlowResultType.CREATE_ENTRY
        res = await unsup.async_step_init({"action": "change_source"})
        assert res["step_id"] == "change_source"
        res = await unsup.async_step_change_source({CONF_DATA_SOURCE: "IRIS-TTS"})
        assert entry.data[CONF_DATA_SOURCE] == "IRIS-TTS"

        res = await unsup.async_step_init({"action": "remove"})
        assert res["type"] == FlowResultType.CREATE_ENTRY
        hass.config_entries.async_remove.assert_awaited_once_with(entry.entry_id)


@pytest.mark.asyncio
async def test_coordinator_part1_watched_trips_and_errors(hass) -> None:
    """Test watched trips edge cases, error escalation, and history parsing."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        entry_id="coord_p1_1",
        data={CONF_STATION: "Stuttgart Hbf"},
        options={},
    )
    coord = DBInfoScreenCoordinator(hass, entry)

    # Missed updates remove stale watch after 3 misses, invalid notify_service handled
    coord.watched_trips = {
        "ICE 999": {
            "notify_service": "notify.phone",
            "delay_threshold": 5,
            "notify_on_platform_change": True,
            "notify_on_cancellation": True,
            "last_notified_delay": -1,
            "last_notified_platform": None,
            "last_notified_cancellation": False,
            "missed_update_count": 2,
        },
        "RE 10": {
            "notify_service": "invalid_no_dot",
            "delay_threshold": 0,
            "notify_on_platform_change": True,
            "notify_on_cancellation": False,
            "last_notified_delay": -1,
            "last_notified_platform": "1",
            "last_notified_cancellation": False,
        },
    }
    await coord._check_watched_trips(
        [{"train": "RE 10", "destination": "Ulm", "delay": "5", "platform": "2"}]
    )
    assert "ICE 999" not in coord.watched_trips
    assert coord.watched_trips["RE 10"]["last_notified_platform"] == "2"

    # Empty notify service and empty domain branch
    coord.watched_trips["RE 10"]["notify_service"] = ""
    coord.watched_trips["RE 10"]["last_notified_delay"] = -1
    await coord._check_watched_trips(
        [{"train": "RE 10", "destination": "Ulm", "delay": "bad", "platform": "2"}]
    )
    coord.watched_trips["RE 10"]["notify_service"] = ".bad"
    coord.watched_trips["RE 10"]["last_notified_delay"] = -1
    await coord._check_watched_trips(
        [{"train": "RE 10", "destination": "Ulm", "delay": 10, "platform": "2"}]
    )

    # _update_history with string delays, datetime fallback, and missing key skip
    now = datetime.now(UTC)
    coord._update_history(
        [
            {
                "line": "S1",
                "departure_datetime": now,
                "delay": "+7 min",
                "cancelled": True,
            },
            {"train": "S2"},
            {
                "train": "S3",
                "scheduled_timestamp": int(now.timestamp()),
                "delay": "n/a",
            },
        ]
    )
    assert any(
        v["delay"] == 7 and v["is_cancelled"] for v in coord.departure_history.values()
    )
    assert any(
        v["train"] == "S3" and v["delay"] == 0 for v in coord.departure_history.values()
    )

    # _handle_update_error: 429 ignored, stale > 24h, >=3 api_error, >=30 unsupported
    coord._handle_update_error("HTTP 429 Too Many Requests")
    assert coord._consecutive_errors == 0

    coord._last_successful_update = now - timedelta(hours=26)
    with (
        patch.object(repairs, "create_stale_data_issue") as mock_stale,
        patch.object(repairs, "create_api_error_issue") as mock_api,
        patch.object(repairs, "create_station_unsupported_issue") as mock_unsup,
    ):
        for _ in range(3):
            coord._handle_update_error("Connection failed")
        mock_stale.assert_called_once()
        mock_api.assert_called_once()

        coord._consecutive_errors = 29
        coord._handle_update_error("Station unknown")
        mock_unsup.assert_called_once()


@pytest.mark.asyncio
async def test_coordinator_part1_cascaded_fetch(hass) -> None:
    """Test _get_train_departure_at_station caching, fetch, and error handling."""
    RESPONSE_CACHE.clear()
    entry = MockConfigEntry(domain=DOMAIN, data={CONF_STATION: "Frankfurt(Main)Hbf."})
    coord = DBInfoScreenCoordinator(hass, entry)

    mock_resp = MagicMock()
    mock_resp.raise_for_status = MagicMock()
    mock_resp.json = AsyncMock(
        return_value={"departures": [{"train": "ICE 1", "delay": 4}]}
    )
    mock_resp.__aenter__ = AsyncMock(return_value=mock_resp)
    mock_resp.__aexit__ = AsyncMock(return_value=None)
    mock_session = MagicMock()
    mock_session.get = MagicMock(return_value=mock_resp)

    with patch(
        "custom_components.db_infoscreen.async_get_clientsession",
        return_value=mock_session,
    ):
        dep = await coord._get_train_departure_at_station("Mannheim.", "ICE 1")
        assert dep is not None and dep["delay"] == 4

        # Second call hits RESPONSE_CACHE
        dep_cached = await coord._get_train_departure_at_station("Mannheim.", "ICE 1")
        assert dep_cached is not None and mock_session.get.call_count == 1

        # Expired cache triggers fresh fetch returning non-dict
        url_key = next(iter(RESPONSE_CACHE))
        RESPONSE_CACHE[url_key] = (
            datetime.now(UTC) - timedelta(hours=2),
            {"departures": []},
        )
        mock_resp.json = AsyncMock(return_value=["unexpected"])
        assert await coord._get_train_departure_at_station("Mannheim.", "ICE 1") is None

        # Exception returns None cleanly
        mock_session.get.side_effect = RuntimeError("network down")
        assert await coord._get_train_departure_at_station("Basel", "ICE 1") is None


@pytest.mark.asyncio
async def test_coordinator_part3_helpers(hass) -> None:
    """Test web_url resolution, async_fetch_server_version, offset, and wagon order."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={
            CONF_STATION: "München Hbf",
            "server_url": "http://127.0.0.1:8092",
        },
        options={"startup_timeout": 1.0},
    )
    coord = DBInfoScreenCoordinator(hass, entry)

    with patch(
        "custom_components.db_infoscreen.__init___part3.get_url",
        return_value="http://192.168.1.50:8123",
    ):
        assert "192.168.1.50" in (coord.web_url or "")

    with patch(
        "custom_components.db_infoscreen.__init___part3.get_url",
        side_effect=RuntimeError("no url"),
    ):
        assert "127.0.0.1" in (coord.web_url or "")

    # Call the unpatched mixin method directly (conftest mocks DBInfoScreenCoordinator.async_fetch_server_version)
    mock_resp = MagicMock()
    mock_resp.status = 200
    mock_resp.json = AsyncMock(return_value={"version": "2.4.1"})
    mock_resp.__aenter__ = AsyncMock(return_value=mock_resp)
    mock_resp.__aexit__ = AsyncMock(return_value=None)
    mock_session = MagicMock()
    mock_session.get = MagicMock(return_value=mock_resp)

    with patch(
        "custom_components.db_infoscreen.async_get_clientsession",
        return_value=mock_session,
    ):
        await _DBInfoScreenCoordinatorPart3Mixin.async_fetch_server_version(coord)
        assert coord.server_version == "2.4.1"

        mock_resp.json = AsyncMock(return_value={"version": "???", "api_version": "3"})
        await _DBInfoScreenCoordinatorPart3Mixin.async_fetch_server_version(coord)
        assert coord.server_version == "API v3"

    # Offset conversion
    assert coord.convert_offset_to_seconds("01:30") == 5400
    assert coord.convert_offset_to_seconds("01:02:03") == 3723
    assert coord.convert_offset_to_seconds("bad") == 0

    # Wagon order processing
    assert coord._process_wagon_order([]) is None
    assert coord._process_wagon_order([{"type": "WR", "sections": []}]) is None
    res = coord._process_wagon_order(
        [
            {"class": "1", "type": "Avmz", "sections": ["A", "B"]},
            {"class": "12", "type": "WRmz", "sections": ["C"]},
            {"class": "2", "type": "Bpmz", "sections": ["D"]},
        ]
    )
    assert res is not None
    assert "1. Klasse" in res["text"]
    assert "Bordbistro" in res["text"]
    assert res["structured"]["first_class"] == ["A", "B", "C"]
    assert res["structured"]["bistro"] == ["C"]
