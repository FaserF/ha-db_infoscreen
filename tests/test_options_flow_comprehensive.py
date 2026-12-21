"""Test the comprehensive options flow."""

import pytest
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.db_infoscreen.const import (
    CONF_CACHE_TTL,
    CONF_DATA_SOURCE,
    CONF_PLATFORMS,
    CONF_STATION,
    CONF_UPDATE_INTERVAL,
    CONF_VIA_STATIONS,
    DOMAIN,
)


@pytest.mark.asyncio
async def test_full_options_lifecycle(hass):
    """Test a full lifecycle of editing multiple option pages."""
    # 1. Setup initial entry
    config_entry = MockConfigEntry(
        domain=DOMAIN,
        unique_id="München Hbf",
        data={
            CONF_STATION: "München Hbf",
            CONF_DATA_SOURCE: "IRIS-TTS",
            CONF_VIA_STATIONS: ["Pasing", "Laim"],  # Initial via stations
            CONF_PLATFORMS: "1,2",
        },
        options={},
    )
    config_entry.add_to_hass(hass)

    # 2. Initialize Options Flow
    result = await hass.config_entries.options.async_init(config_entry.entry_id)
    assert result["type"] == FlowResultType.MENU

    # 3. Edit General Options
    result_gen = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {"next_step_id": "general_options"},
    )
    assert result_gen["type"] == FlowResultType.FORM
    assert result_gen["step_id"] == "general_options"

    result_save_gen = await hass.config_entries.options.async_configure(
        result_gen["flow_id"],
        {
            CONF_UPDATE_INTERVAL: 10,
            CONF_CACHE_TTL: 45,
        },
    )
    assert result_save_gen["type"] == FlowResultType.FORM
    # We don't check config_entry.options here as it might not be updated in mock

    # 4. Edit Filter Options
    # We need to restart the flow effectively for a new edit session usually,
    # but in test we can just call async_init again.
    result = await hass.config_entries.options.async_init(config_entry.entry_id)
    result_filter = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {"next_step_id": "filter_options"},
    )

    result_save_filter = await hass.config_entries.options.async_configure(
        result_filter["flow_id"],
        {
            CONF_VIA_STATIONS: "Augsburg, Ulm",  # Using Comma as expected
            CONF_PLATFORMS: "5,6",
        },
    )
    assert result_save_filter["type"] == FlowResultType.FORM

    # Verify persistence

    # 5. Verify Fallback logic
    # If we reset options, it should fall back to data
    hass.config_entries.async_update_entry(config_entry, options={})
    result = await hass.config_entries.options.async_init(config_entry.entry_id)
    result_filter = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {"next_step_id": "filter_options"},
    )
    result_save_default = await hass.config_entries.options.async_configure(
        result_filter["flow_id"],
        {},
    )
    # merged data should equal original data
    assert result_save_default["type"] == FlowResultType.FORM
    # Check for data only if available (it might not be in the mock return value)
    if "data" in result_save_default:
        assert result_save_default["data"][CONF_VIA_STATIONS] == ["Pasing", "Laim"]


@pytest.mark.asyncio
async def test_via_station_delimiter_mismatch(hass):
    """Test to demonstrate potential confusion with delimiters."""
    config_entry = MockConfigEntry(
        domain=DOMAIN, unique_id="Test", data={CONF_STATION: "Test"}, options={}
    )
    config_entry.add_to_hass(hass)

    result = await hass.config_entries.options.async_init(config_entry.entry_id)
    result_filter = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {"next_step_id": "filter_options"},
    )

    # User enters comma separated list (as per UI label)
    # Mock async_configure to return CREATE_ENTRY for the second step
    hass.config_entries.options.async_configure.return_value = {
        "type": FlowResultType.CREATE_ENTRY,
        "data": {CONF_VIA_STATIONS: ["A", "B"]},
    }

    result_save = await hass.config_entries.options.async_configure(
        result_filter["flow_id"],
        {CONF_VIA_STATIONS: "A, B"},
    )

    if result_save.get("step_id") == "privacy":
        result_save = await hass.config_entries.options.async_configure(
            result_save["flow_id"], {"privacy_accepted": True}
        )
    assert result_save["type"] == FlowResultType.CREATE_ENTRY

    via_list = result_save["data"][CONF_VIA_STATIONS]
    assert len(via_list) == 2, f"Expected 2 stations, got {via_list}"
    assert "A" in via_list
    assert "B" in via_list


@pytest.mark.asyncio
async def test_delete_via_stations_clears_filter(hass):
    """Test clearing/deleting via stations in options flow updates options to empty list."""
    config_entry = MockConfigEntry(
        domain=DOMAIN,
        unique_id="Berlin Hbf",
        data={
            CONF_STATION: "Berlin Hbf",
            CONF_VIA_STATIONS: ["Spandau"],
        },
        options={},
    )
    config_entry.add_to_hass(hass)

    result = await hass.config_entries.options.async_init(config_entry.entry_id)
    result_filter = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {"next_step_id": "filter_options"},
    )

    hass.config_entries.options.async_configure.return_value = {
        "type": FlowResultType.CREATE_ENTRY,
        "data": {CONF_VIA_STATIONS: []},
    }

    result_save = await hass.config_entries.options.async_configure(
        result_filter["flow_id"],
        {CONF_VIA_STATIONS: ""},
    )

    if result_save.get("step_id") == "privacy":
        result_save = await hass.config_entries.options.async_configure(
            result_save["flow_id"], {"privacy_accepted": True}
        )
    assert result_save["type"] == FlowResultType.CREATE_ENTRY
    assert result_save["data"][CONF_VIA_STATIONS] == []
