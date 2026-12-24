"""Tests for integration setup, services, migrations, diagnostics, lovelace, and frontend."""

from __future__ import annotations

from datetime import UTC, datetime
from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.db_infoscreen import (
    async_migrate_entry,
    async_setup,
    async_setup_entry,
    async_unload_entry,
    update_listener,
)
from custom_components.db_infoscreen.const import (
    CONF_DATA_SOURCE,
    CONF_PAUSED,
    CONF_SERVER_TYPE,
    CONF_SERVER_URL,
    CONF_STATION,
    DOMAIN,
    SERVER_TYPE_CUSTOM,
    SERVER_TYPE_FASERF,
    SERVER_TYPE_OFFICIAL,
    SERVER_URL_FASERF,
    SERVER_URL_OFFICIAL,
)
from custom_components.db_infoscreen.diagnostics import (
    async_get_config_entry_diagnostics,
)
from custom_components.db_infoscreen.lovelace import (
    DBInfoscreenDashboardStrategy,
)
from custom_components.db_infoscreen.update import (
    async_setup_entry as async_setup_update_entry,
)


@pytest.mark.asyncio
async def test_async_setup_registers_static_card(hass) -> None:
    """Test async_setup initializes domain data and registers static card path."""
    hass.http = MagicMock()
    hass.http.async_register_static_paths = AsyncMock()

    with (
        patch("os.path.exists", return_value=True),
        patch("homeassistant.components.frontend.add_extra_js_url") as mock_extra_js,
    ):
        result = await async_setup(hass, {})

    assert result is True
    assert DOMAIN in hass.data
    assert hass.data[DOMAIN]["extra_js_registered"] is True
    hass.http.async_register_static_paths.assert_awaited_once()
    mock_extra_js.assert_called_once_with(hass, "/db_infoscreen/card.js")


@pytest.mark.asyncio
async def test_async_setup_without_card_file(hass) -> None:
    """Test async_setup succeeds when card JS file does not exist."""
    with patch("os.path.exists", return_value=False):
        result = await async_setup(hass, {})

    assert result is True
    assert "setup_lock" in hass.data[DOMAIN]
    assert "extra_js_registered" not in hass.data[DOMAIN]


@pytest.mark.asyncio
async def test_setup_services_unload_and_reload(hass) -> None:
    """Test async_setup_entry services, update_listener, and async_unload_entry."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        entry_id="entry_svc_1",
        data={CONF_STATION: "München Hbf"},
        options={},
    )

    registered_services: dict[str, object] = {}

    def _register(domain, name, handler, schema=None):
        registered_services[name] = handler

    hass.services.has_service = MagicMock(return_value=False)
    hass.services.async_register = MagicMock(side_effect=_register)
    hass.config_entries.async_forward_entry_setups = AsyncMock()
    hass.config_entries.async_unload_platforms = AsyncMock(return_value=True)
    hass.config_entries.async_reload = AsyncMock()
    hass.config_entries.async_entries = MagicMock(return_value=[entry])

    def _update_entry(target, **kwargs):
        for key in ("options", "data", "version"):
            if key in kwargs:
                object.__setattr__(target, key, kwargs[key])

    hass.config_entries.async_update_entry = MagicMock(side_effect=_update_entry)

    def _create_bg_task(hass_obj, coro, name):
        if hasattr(coro, "close"):
            coro.close()
        return MagicMock()

    entry.async_create_background_task = _create_bg_task  # type: ignore[method-assign]

    ent_entry = SimpleNamespace(platform=DOMAIN, config_entry_id=entry.entry_id)
    dev_entry = SimpleNamespace(config_entries={entry.entry_id})
    mock_ent_reg = MagicMock()
    mock_ent_reg.async_get.return_value = ent_entry
    mock_dev_reg = MagicMock()
    mock_dev_reg.async_get.return_value = dev_entry

    with (
        patch(
            "custom_components.db_infoscreen.coordinator.DBInfoScreenCoordinator.async_refresh",
            new_callable=AsyncMock,
        ) as mock_refresh,
        patch(
            "custom_components.db_infoscreen.er.async_get", return_value=mock_ent_reg
        ),
        patch(
            "custom_components.db_infoscreen.dr.async_get", return_value=mock_dev_reg
        ),
    ):
        assert await async_setup_entry(hass, entry) is True
        coord = hass.data[DOMAIN][entry.entry_id]

        # 1. watch_train
        await registered_services["watch_train"](  # type: ignore[operator]
            SimpleNamespace(
                data={
                    "train_id": "ICE 500",
                    "notify_service": "notify.mobile_app",
                    "delay_threshold": 10,
                    "notify_on_platform_change": False,
                    "notify_on_cancellation": True,
                }
            )
        )
        assert "ICE 500" in coord.watched_trips
        assert coord.watched_trips["ICE 500"]["delay_threshold"] == 10

        # 2. track_connection
        await registered_services["track_connection"](  # type: ignore[operator]
            SimpleNamespace(
                data={
                    "my_train_id": "ICE 500",
                    "change_station": "Nürnberg Hbf",
                    "next_train_id": "RE 4000",
                }
            )
        )
        assert coord.tracked_connections["ICE 500"]["next_train_id"] == "RE 4000"

        # 3. refresh_departures
        mock_refresh.reset_mock()
        await registered_services["refresh_departures"](SimpleNamespace(data={}))  # type: ignore[operator]
        mock_refresh.assert_awaited_once()

        # 4. set_offset (non-matching station skipped, matching entity/device applied)
        await registered_services["set_offset"](  # type: ignore[operator]
            SimpleNamespace(data={"station": "Other Station", "offset": "00:15"})
        )
        assert coord.offset == 0

        await registered_services["set_offset"](  # type: ignore[operator]
            SimpleNamespace(
                data={
                    "entity_id": ["sensor.test_departures"],
                    "device_id": ["dev_1"],
                    "offset": "00:15",
                }
            )
        )
        assert coord.offset == 900

        # 5. set_paused (non-matching skipped, matching entity/device applied)
        await registered_services["set_paused"](  # type: ignore[operator]
            SimpleNamespace(data={"station": "Other Station", "paused": True})
        )
        assert entry.options.get(CONF_PAUSED) is None

        await registered_services["set_paused"](  # type: ignore[operator]
            SimpleNamespace(
                data={
                    "entity_id": ["sensor.test_departures"],
                    "device_id": ["dev_1"],
                    "paused": True,
                }
            )
        )
        assert entry.options[CONF_PAUSED] is True

    await update_listener(hass, entry)
    hass.config_entries.async_reload.assert_awaited_once_with(entry.entry_id)

    assert await async_unload_entry(hass, entry) is True
    assert entry.entry_id not in hass.data[DOMAIN]


@pytest.mark.asyncio
async def test_async_migrate_entry_v1_variants(hass) -> None:
    """Test migrating v1 entries for official, faserf, and custom URLs."""

    def _update_entry(target, **kwargs):
        for key in ("options", "data", "version"):
            if key in kwargs:
                object.__setattr__(target, key, kwargs[key])

    hass.config_entries.async_update_entry = MagicMock(side_effect=_update_entry)

    cases = [
        (None, SERVER_TYPE_OFFICIAL, SERVER_URL_OFFICIAL, "hafas=1", "hafas=1"),
        (
            SERVER_URL_FASERF,
            SERVER_TYPE_FASERF,
            SERVER_URL_FASERF,
            "MVV",
            "MVV – Münchener Verkehrs- und Tarifverbund",
        ),
        (
            "https://custom.example.com",
            SERVER_TYPE_CUSTOM,
            "https://custom.example.com",
            "IRIS-TTS",
            "IRIS-TTS",
        ),
    ]
    for idx, (custom_url, expected_type, expected_url, raw_ds, norm_ds) in enumerate(
        cases
    ):
        data = {CONF_STATION: "Berlin Hbf", CONF_DATA_SOURCE: raw_ds}
        if custom_url is not None:
            data["custom_api_url"] = custom_url
        entry = MockConfigEntry(
            domain=DOMAIN,
            entry_id=f"mig_{idx}",
            version=1,
            data=data,
            options={"custom_api_url": custom_url} if custom_url else {},
        )

        assert await async_migrate_entry(hass, entry) is True
        assert entry.version == 2
        assert entry.data[CONF_SERVER_TYPE] == expected_type
        assert entry.data[CONF_SERVER_URL] == expected_url
        assert entry.data[CONF_DATA_SOURCE] == norm_ds
        assert "custom_api_url" not in entry.data


@pytest.mark.asyncio
async def test_diagnostics_redaction(hass) -> None:
    """Test diagnostics redacts sensitive URLs while keeping non-sensitive fields."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        entry_id="diag_1",
        title="München Hbf",
        version=2,
        data={
            CONF_STATION: "München Hbf",
            CONF_SERVER_URL: "https://secret.example.org",
            "token": "abc123",
        },
        options={"host": "198.51.100.5", "offset": "00:05"},
    )

    diag = await async_get_config_entry_diagnostics(hass, entry)
    assert diag["entry"]["entry_id"] == "diag_1"
    assert diag["entry"]["data"][CONF_STATION] == "München Hbf"
    assert diag["entry"]["data"][CONF_SERVER_URL] == "**REDACTED**"
    assert diag["entry"]["data"]["token"] == "**REDACTED**"
    assert diag["entry"]["options"]["host"] == "**REDACTED**"
    assert diag["entry"]["options"]["offset"] == "00:05"


@pytest.mark.asyncio
async def test_lovelace_strategy_empty_and_populated(hass) -> None:
    """Test Lovelace dashboard and view strategies with and without sensors."""
    strategy = DBInfoscreenDashboardStrategy(hass)

    # Empty state: Setup Required section
    hass.states.async_all.return_value = []
    hass.states.async_entity_ids.return_value = []
    empty_dash = await strategy.async_generate({})
    assert empty_dash["views"][0]["sections"][0]["title"] == "Setup Required"

    # Populated state with weather, departure sensor, and watchdog sensor
    dep_state = SimpleNamespace(
        entity_id="sensor.munich_departures",
        attributes={
            "attribution": "Data provided by API DBF",
            "station": "München Hbf",
        },
    )
    watchdog_state = SimpleNamespace(
        entity_id="sensor.munich_trip_watchdog",
        attributes={},
    )
    hass.states.async_all.return_value = [dep_state]
    hass.states.async_entity_ids.return_value = ["weather.home"]
    hass.states.get.side_effect = lambda eid: {
        "sensor.munich_departures": dep_state,
        "sensor.munich_trip_watchdog": watchdog_state,
    }.get(eid)

    full_dash = await strategy.async_generate({})
    sections = full_dash["views"][0]["sections"]
    titles = [s["title"] for s in sections]
    assert "Overview" in titles
    assert "München Hbf" in titles
    station_sec = next(s for s in sections if s["title"] == "München Hbf")
    assert len(station_sec["cards"]) == 2
    assert station_sec["cards"][1]["entity"] == "sensor.munich_trip_watchdog"


@pytest.mark.asyncio
async def test_frontend_and_update_platform_delegation(hass) -> None:
    """Test frontend panel helper and update platform setup delegation."""
    entry = MockConfigEntry(domain=DOMAIN, data={CONF_STATION: "Test"})
    add_entities = MagicMock()
    with patch(
        "custom_components.db_infoscreen.update.async_setup_self_update",
        new_callable=AsyncMock,
    ) as mock_self_update:
        await async_setup_update_entry(hass, entry, add_entities)
        mock_self_update.assert_awaited_once_with(hass, entry, add_entities)

    pytest.importorskip("faserf_ha_templates")
    from custom_components.db_infoscreen.frontend import async_setup_panel
    from custom_components.db_infoscreen.frontend.panel import PANEL_URL_PATH

    with patch(
        "custom_components.db_infoscreen.frontend.panel.async_setup_ha_panel_frontend",
        new_callable=AsyncMock,
        return_value=lambda: None,
    ) as mock_setup:
        unsub = await async_setup_panel(hass)
        assert callable(unsub)
        mock_setup.assert_awaited_once()
        assert mock_setup.call_args.kwargs["url_path"] == PANEL_URL_PATH
        assert mock_setup.call_args.kwargs["show_in_sidebar"] is False


def test_timestamp_sanity() -> None:
    """Sanity check datetime usage."""
    assert datetime.now(UTC).tzinfo is not None
