"""Tests for options flow, validation helpers, and extra config flow steps."""

from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.db_infoscreen.config_flow import ConfigFlow
from custom_components.db_infoscreen.const import (
    CONF_ADMODE,
    CONF_DATA_SOURCE,
    CONF_DEDUPLICATE_DEPARTURES,
    CONF_DEDUPLICATE_KEY,
    CONF_DETAILED,
    CONF_ENABLE_TEXT_VIEW,
    CONF_EXCLUDED_DIRECTIONS,
    CONF_FAVORITE_TRAINS,
    CONF_IGNORED_TRAINTYPES,
    CONF_SERVER_TYPE,
    CONF_SERVER_URL,
    CONF_STATION,
    CONF_TEXT_VIEW_TEMPLATE,
    CONF_VIA_STATIONS,
    DEFAULT_DEDUPLICATE_KEY,
    DOMAIN,
    SERVER_TYPE_CUSTOM,
    SERVER_TYPE_FASERF,
    SERVER_TYPE_OFFICIAL,
    SERVER_URL_FASERF,
    SERVER_URL_OFFICIAL,
)
from custom_components.db_infoscreen.flows.options import OptionsFlowHandler
from custom_components.db_infoscreen.flows.validation import (
    _urls_match_service,
    async_validate_station_on_url,
)


def _attach_flow_helpers(flow, hass):
    """Attach hass and form/entry/menu helpers to a flow instance."""
    flow.hass = hass
    flow.async_show_form = MagicMock(
        side_effect=lambda **kwargs: {"type": FlowResultType.FORM, **kwargs}
    )
    flow.async_create_entry = MagicMock(
        side_effect=lambda **kwargs: {"type": FlowResultType.CREATE_ENTRY, **kwargs}
    )
    flow.async_show_menu = MagicMock(
        side_effect=lambda **kwargs: {"type": FlowResultType.MENU, **kwargs}
    )
    flow.add_suggested_values_to_schema = MagicMock(
        side_effect=lambda schema, _: schema
    )
    return flow


def test_urls_match_service_variants() -> None:
    """Test service URL matching for local, addon, port, and empty inputs."""
    assert _urls_match_service("", "http://localhost:8092") is False
    assert (
        _urls_match_service("http://localhost:8092/", "http://127.0.0.1:8092") is True
    )
    assert (
        _urls_match_service("http://localhost:8092", "http://localhost:8093") is False
    )
    assert (
        _urls_match_service("http://605cee21-dbf:8092", "http://192.168.1.5:8092")
        is True
    )
    assert (
        _urls_match_service("https://a.example.org", "https://b.example.org") is False
    )


@pytest.mark.asyncio
async def test_async_validate_station_on_url_responses(hass) -> None:
    """Test station URL validation across HTTP statuses and exception paths."""

    def make_resp(status: int, payload: dict | None = None):
        resp = MagicMock()
        resp.status = status
        resp.json = AsyncMock(return_value=payload or {})
        resp.__aenter__ = AsyncMock(return_value=resp)
        resp.__aexit__ = AsyncMock(return_value=None)
        return resp

    session = MagicMock()
    with patch(
        "homeassistant.helpers.aiohttp_client.async_get_clientsession",
        return_value=session,
    ):
        session.get.return_value = make_resp(200, {"departures": []})
        res = await async_validate_station_on_url(
            hass, "https://api.example.org", "München Hbf (IRIS-TTS)", "hafas=1"
        )
        assert res["valid"] is True

        session.get.return_value = make_resp(200, {"error": "Bad station"})
        res = await async_validate_station_on_url(
            hass, "https://api.example.org", "Bad.", "efa=AVV"
        )
        assert res["valid"] is False and "Bad station" in res["error"]

        hass.config.language = "de"
        session.get.return_value = make_resp(200, {})
        res = await async_validate_station_on_url(
            hass, "https://api.example.org", "X", "IRIS-TTS"
        )
        assert res["valid"] is False and "Keine Abfahrtsdaten" in res["error"]

        session.get.return_value = make_resp(300)
        res = await async_validate_station_on_url(
            hass, "https://api.example.org", "Berlin", "IRIS-TTS"
        )
        assert res["valid"] is False and res["ambiguous"] is True

        session.get.return_value = make_resp(404)
        res = await async_validate_station_on_url(
            hass, "https://api.example.org", "Missing", "IRIS-TTS"
        )
        assert res["valid"] is False and "not found" in res["error"]

        session.get.return_value = make_resp(502)
        res = await async_validate_station_on_url(
            hass, "https://api.example.org", "Err", "IRIS-TTS"
        )
        assert res["valid"] is False and "502" in res["error"]

        session.get.side_effect = RuntimeError("conn refused")
        res = await async_validate_station_on_url(
            hass, SERVER_URL_OFFICIAL, "Berlin", "IRIS-TTS"
        )
        assert res["valid"] is False and "privat gehosteter Server" in res["error"]

        hass.config.language = "en"
        res = await async_validate_station_on_url(
            hass, "https://custom.example.org", "Berlin", "IRIS-TTS"
        )
        assert res["valid"] is False and "Could not connect" in res["error"]


@pytest.mark.asyncio
async def test_options_flow_all_categories(hass) -> None:
    """Test server, filter, display, advanced, and finish options flow steps."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        entry_id="opt_all_1",
        title="München Hbf (IRIS-TTS)",
        data={
            CONF_STATION: "München Hbf",
            CONF_DATA_SOURCE: "IRIS-TTS",
            CONF_SERVER_URL: SERVER_URL_OFFICIAL,
        },
        options={},
    )
    flow = _attach_flow_helpers(OptionsFlowHandler(entry), hass)

    menu = await flow.async_step_init()
    assert menu["type"] == FlowResultType.MENU

    # 1. Server options: form, invalid URL, cannot_connect variants, station_invalid, valid save
    srv_form = await flow.async_step_server_options()
    assert srv_form["type"] == FlowResultType.FORM

    with patch(
        "custom_components.db_infoscreen.utils.async_verify_server",
        new_callable=AsyncMock,
        return_value=False,
    ):
        err_official = await flow.async_step_server_options(
            {CONF_SERVER_TYPE: SERVER_TYPE_OFFICIAL}
        )
        assert err_official["errors"]["base"] == "cannot_connect_official"

        err_faserf = await flow.async_step_server_options(
            {CONF_SERVER_TYPE: SERVER_TYPE_FASERF}
        )
        assert err_faserf["errors"]["base"] == "cannot_connect_faserf"

        err_custom = await flow.async_step_server_options(
            {CONF_SERVER_TYPE: SERVER_TYPE_CUSTOM, CONF_SERVER_URL: "dbf.local:8092"}
        )
        assert err_custom["errors"]["base"] == "cannot_connect"

        err_empty = await flow.async_step_server_options(
            {CONF_SERVER_TYPE: SERVER_TYPE_CUSTOM, CONF_SERVER_URL: ""}
        )
        assert err_empty["errors"][CONF_SERVER_URL] == "invalid_url"

    with (
        patch(
            "custom_components.db_infoscreen.utils.async_verify_server",
            new_callable=AsyncMock,
            return_value=True,
        ),
        patch(
            "custom_components.db_infoscreen.flows.options.async_validate_station_on_url",
            new_callable=AsyncMock,
            side_effect=[
                {"valid": False, "error": "not found"},
                {"valid": True},
            ],
        ),
    ):
        err_station = await flow.async_step_server_options(
            {CONF_SERVER_TYPE: SERVER_TYPE_FASERF}
        )
        assert err_station["errors"]["base"] == "station_invalid"

        saved_srv = await flow.async_step_server_options(
            {CONF_SERVER_TYPE: SERVER_TYPE_FASERF}
        )
        assert saved_srv["type"] == FlowResultType.CREATE_ENTRY
        assert saved_srv["data"][CONF_SERVER_URL] == SERVER_URL_FASERF

    # 2. Display options
    disp_form = await flow.async_step_display_options()
    assert disp_form["type"] == FlowResultType.FORM
    disp_save = await flow.async_step_display_options(
        {
            CONF_DETAILED: True,
            CONF_ENABLE_TEXT_VIEW: True,
            CONF_TEXT_VIEW_TEMPLATE: "{line}",
            CONF_ADMODE: "arrival",
        }
    )
    assert disp_save["type"] == FlowResultType.CREATE_ENTRY

    # 3. Advanced options: form, station_invalid, valid + empty deduplicate key fallback
    adv_form = await flow.async_step_advanced_options()
    assert adv_form["type"] == FlowResultType.FORM

    with patch(
        "custom_components.db_infoscreen.flows.options.async_validate_station_on_url",
        new_callable=AsyncMock,
        side_effect=[{"valid": False, "error": "bad ds"}, {"valid": True}],
    ):
        adv_err = await flow.async_step_advanced_options({CONF_DATA_SOURCE: "MVV"})
        assert adv_err["errors"]["base"] == "station_invalid"

        adv_save = await flow.async_step_advanced_options(
            {
                CONF_DATA_SOURCE: "MVV",
                CONF_DEDUPLICATE_DEPARTURES: True,
                CONF_DEDUPLICATE_KEY: "   ",
            }
        )
        assert adv_save["type"] == FlowResultType.CREATE_ENTRY
        assert adv_save["data"][CONF_DEDUPLICATE_KEY] == DEFAULT_DEDUPLICATE_KEY

    # 4. Filter options + finish step
    flt_form = await flow.async_step_filter_options()
    assert flt_form["type"] == FlowResultType.FORM
    flt_save = await flow.async_step_filter_options(
        {
            CONF_VIA_STATIONS: "Pasing | Laim",
            CONF_EXCLUDED_DIRECTIONS: "A , B",
            CONF_FAVORITE_TRAINS: "ICE 1, RE 2",
            CONF_IGNORED_TRAINTYPES: ["S"],
        }
    )
    assert flt_save["type"] == FlowResultType.CREATE_ENTRY
    assert flt_save["data"][CONF_VIA_STATIONS] == ["Pasing", "Laim"]

    fin = await flow.async_step_finish()
    assert fin["type"] == FlowResultType.CREATE_ENTRY


@pytest.mark.asyncio
async def test_extra_steps_reconfigure_and_discovery_confirm(hass) -> None:
    """Test reconfigure and discovery_confirm / hassio_confirm steps."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        entry_id="reconf_1",
        data={
            CONF_STATION: "München Hbf",
            CONF_SERVER_URL: SERVER_URL_OFFICIAL,
            CONF_DATA_SOURCE: "IRIS-TTS",
        },
    )

    flow = _attach_flow_helpers(ConfigFlow(), hass)
    flow._get_reconfigure_entry = lambda: entry  # type: ignore[method-assign]
    flow.async_update_reload_and_abort = MagicMock(
        return_value={"type": FlowResultType.ABORT, "reason": "reconfigure_successful"}
    )

    res = await flow.async_step_reconfigure()
    assert res["type"] == FlowResultType.FORM

    with (
        patch(
            "custom_components.db_infoscreen.utils.async_verify_server",
            new_callable=AsyncMock,
            side_effect=[False, True, True],
        ),
        patch(
            "custom_components.db_infoscreen.flows.extra_steps.async_validate_station_on_url",
            new_callable=AsyncMock,
            side_effect=[{"valid": False, "ambiguous": True}, {"valid": True}],
        ),
    ):
        err_conn = await flow.async_step_reconfigure(
            {CONF_STATION: "Berlin Hbf", CONF_SERVER_TYPE: SERVER_TYPE_OFFICIAL}
        )
        assert err_conn["errors"]["base"] == "cannot_connect_official"

        err_amb = await flow.async_step_reconfigure(
            {CONF_STATION: "Berlin", CONF_SERVER_TYPE: SERVER_TYPE_FASERF}
        )
        assert err_amb["errors"]["base"] == "station_ambiguous"

        ok = await flow.async_step_reconfigure(
            {
                CONF_STATION: "Berlin Hbf",
                CONF_SERVER_TYPE: SERVER_TYPE_CUSTOM,
                CONF_SERVER_URL: "dbf.example.org",
                CONF_DATA_SOURCE: "IRIS-TTS",
            }
        )
        assert ok["reason"] == "reconfigure_successful"

    # discovery_confirm -> async_step_station_search
    flow.discovery_info = {CONF_SERVER_URL: "http://dbf.local:8092"}
    disc_form = await flow.async_step_discovery_confirm()
    assert disc_form["step_id"] == "discovery_confirm"
    with patch.object(
        flow,
        "async_step_station_search",
        new_callable=AsyncMock,
        return_value={"step_id": "station_search"},
    ) as mock_search:
        res = await flow.async_step_discovery_confirm({})
        assert res["step_id"] == "station_search"
        mock_search.assert_awaited_once()

    # hassio_confirm failure path
    with (
        patch.object(
            flow,
            "_async_find_installed_addon",
            new_callable=AsyncMock,
            return_value=None,
        ),
        patch.object(
            flow,
            "_async_get_addon_manager",
            new_callable=AsyncMock,
            return_value=SimpleNamespace(
                async_install_addon=AsyncMock(side_effect=RuntimeError("boom")),
                async_start_addon=AsyncMock(),
            ),
        ),
    ):
        form = await flow.async_step_hassio_confirm()
        assert form["step_id"] == "hassio_confirm"
        fail = await flow.async_step_hassio_confirm({})
        assert fail["errors"]["base"] == "addon_install_error"
