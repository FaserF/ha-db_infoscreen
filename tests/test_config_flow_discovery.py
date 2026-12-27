"""Tests for DB InfoScreen Hass.io and Zeroconf discovery flows."""

from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.data_entry_flow import FlowResultType

from custom_components.db_infoscreen.config_flow import ConfigFlow
from custom_components.db_infoscreen.const import CONF_SERVER_URL


@pytest.mark.asyncio
@pytest.mark.asyncio
async def test_hassio_discovery_already_installed_from_addons_list(hass):
    """Test Hass.io discovery flow when addon is found in get_addons_list."""
    flow = ConfigFlow()
    flow.hass = hass

    flow.async_show_form = MagicMock(
        side_effect=lambda **kwargs: {
            "type": FlowResultType.FORM,
            "step_id": kwargs.get("step_id"),
        }
    )

    with (
        patch.object(flow, "_async_find_installed_addon", return_value="c1e285b7_dbf"),
        patch.object(
            flow, "_async_prefill_addon_info", new_callable=AsyncMock
        ) as mock_prefill,
    ):
        flow.context = {}
        result = await flow.async_step_hassio(None)

    assert result["type"] == FlowResultType.FORM
    assert result["step_id"] == "user"
    mock_prefill.assert_called_once_with("c1e285b7_dbf")


@pytest.mark.asyncio
async def test_hassio_discovery_already_installed_from_manager(hass):
    """Test Hass.io discovery flow when addon is found via AddonManager."""
    flow = ConfigFlow()
    flow.hass = hass

    flow.async_show_form = MagicMock(
        side_effect=lambda **kwargs: {
            "type": FlowResultType.FORM,
            "step_id": kwargs.get("step_id"),
        }
    )

    addon_info = MagicMock()
    mock_addon_manager = AsyncMock()
    mock_addon_manager.async_get_addon_info.return_value = addon_info

    with (
        patch.object(flow, "_async_find_installed_addon", return_value="c1e285b7_dbf"),
        patch.object(flow, "_async_get_addon_manager", return_value=mock_addon_manager),
        patch("homeassistant.components.hassio.AddonState", create=True) as mock_state,
        patch.object(
            flow, "_async_prefill_addon_info", new_callable=AsyncMock
        ) as mock_prefill,
    ):
        mock_state.NOT_INSTALLED = "not_installed"
        addon_info.state = "installed"
        flow.context = {}

        result = await flow.async_step_hassio(None)

    assert result["type"] == FlowResultType.FORM
    assert result["step_id"] == "user"
    mock_prefill.assert_called_once()


@pytest.mark.asyncio
async def test_hassio_discovery_not_installed(hass):
    """Test Hass.io discovery flow when addon is not installed."""
    flow = ConfigFlow()
    flow.hass = hass

    # Mock show_form
    flow.async_show_form = MagicMock(
        side_effect=lambda **kwargs: {
            "type": FlowResultType.FORM,
            "step_id": kwargs.get("step_id"),
        }
    )

    addon_info = MagicMock()
    mock_addon_manager = AsyncMock()
    mock_addon_manager.async_get_addon_info.return_value = addon_info

    with (
        patch.object(flow, "_async_find_installed_addon", return_value=None),
        patch.object(flow, "_async_get_addon_manager", return_value=mock_addon_manager),
        patch("homeassistant.components.hassio.AddonState", create=True) as mock_state,
    ):
        mock_state.NOT_INSTALLED = "not_installed"
        addon_info.state = "not_installed"
        flow.context = {}

        result = await flow.async_step_hassio(None)

    assert result["type"] == FlowResultType.FORM
    assert result["step_id"] == "hassio_confirm"


@pytest.mark.asyncio
async def test_hassio_discovery_info(hass):
    """Test Hass.io discovery with discovery_info."""
    flow = ConfigFlow()
    flow.hass = hass

    flow.async_show_form = MagicMock(
        side_effect=lambda **kwargs: {
            "type": FlowResultType.FORM,
            "step_id": kwargs.get("step_id"),
        }
    )

    discovery_info = MagicMock()
    discovery_info.uuid = "1234567890abcdef"
    discovery_info.slug = "c1e285b7_dbf"
    discovery_info.config = {"addon": "c1e285b7_dbf"}

    with (
        patch.object(
            flow, "async_set_unique_id", new_callable=AsyncMock
        ) as mock_set_uid,
        patch.object(flow, "_abort_if_unique_id_configured") as mock_abort_uid,
        patch.object(
            flow, "_async_prefill_addon_info", new_callable=AsyncMock
        ) as mock_prefill,
    ):
        result = await flow.async_step_hassio(discovery_info)

    assert result["type"] == FlowResultType.FORM
    assert result["step_id"] == "user"
    mock_set_uid.assert_called_once_with("1234567890abcdef")
    mock_abort_uid.assert_called_once()
    mock_prefill.assert_called_once_with("c1e285b7_dbf")
    assert flow.context["title_placeholders"] == {
        "host": "DBF Add-on (c1e285b7_dbf)",
        "url": "c1e285b7_dbf",
    }


@pytest.mark.asyncio
async def test_hassio_discovery_already_configured(hass):
    """Test Hass.io discovery aborts when entry with same URL exists."""
    flow = ConfigFlow()
    flow.hass = hass

    existing_entry = MagicMock()
    existing_entry.data = {CONF_SERVER_URL: "http://c1e285b7-dbf:8092"}
    hass.config_entries.async_entries = MagicMock(return_value=[existing_entry])

    discovery_info = MagicMock()
    discovery_info.uuid = "abcdef1234567890"
    discovery_info.slug = "c1e285b7_dbf"

    async def fake_prefill(slug):
        flow.discovery_info[CONF_SERVER_URL] = "http://c1e285b7-dbf:8092"

    with (
        patch.object(flow, "async_set_unique_id", new_callable=AsyncMock),
        patch.object(flow, "_abort_if_unique_id_configured"),
        patch.object(flow, "_async_prefill_addon_info", side_effect=fake_prefill),
    ):
        result = await flow.async_step_hassio(discovery_info)

    assert result["type"] == FlowResultType.ABORT
    assert result["reason"] == "already_configured"


@pytest.mark.asyncio
async def test_hassio_confirm_install_fallback(hass):
    """Test Hass.io install confirms with fallback slugs."""
    flow = ConfigFlow()
    flow.hass = hass

    flow.async_show_form = MagicMock(
        side_effect=lambda **kwargs: {
            "type": FlowResultType.FORM,
            "step_id": kwargs.get("step_id"),
            "errors": kwargs.get("errors"),
        }
    )

    mock_mgr1 = AsyncMock()
    mock_mgr1.async_install_addon.side_effect = Exception("Not found")

    mock_mgr2 = AsyncMock()
    mock_mgr2.async_install_addon.return_value = None
    mock_mgr2.async_start_addon.return_value = None

    def get_addon_manager(slug):
        if slug == "605cee21_dbf":
            return mock_mgr1
        if slug == "c1e285b7_dbf":
            return mock_mgr2
        return None

    with (
        patch.object(flow, "_async_find_installed_addon", return_value=None),
        patch.object(flow, "_async_get_addon_manager", side_effect=get_addon_manager),
        patch.object(
            flow, "_async_prefill_addon_info", new_callable=AsyncMock
        ) as mock_prefill,
    ):
        flow.context = {}
        result = await flow.async_step_hassio_confirm({})

    assert result["type"] == FlowResultType.FORM
    assert result["step_id"] == "user"
    mock_prefill.assert_called_once_with("c1e285b7_dbf")


@pytest.mark.asyncio
async def test_zeroconf_discovery(hass):
    """Test Zeroconf discovery flow."""
    flow = ConfigFlow()
    flow.hass = hass
    flow.context = {}

    flow.async_show_form = MagicMock(
        side_effect=lambda **kwargs: {
            "type": FlowResultType.FORM,
            "step_id": kwargs.get("step_id"),
            "description_placeholders": kwargs.get("description_placeholders"),
        }
    )

    discovery_info = MagicMock()
    discovery_info.host = "192.168.1.100"
    discovery_info.port = 8092

    with patch.object(flow, "async_set_unique_id", new_callable=AsyncMock):
        result = await flow.async_step_zeroconf(discovery_info)

    assert result["type"] == FlowResultType.FORM
    assert result["step_id"] == "discovery_confirm"
    assert result["description_placeholders"] == {"url": "http://192.168.1.100:8092"}
    assert flow.context["title_placeholders"] == {
        "host": "DBF (192.168.1.100:8092)",
        "url": "http://192.168.1.100:8092",
    }


@pytest.mark.asyncio
async def test_zeroconf_discovery_already_configured(hass):
    """Test Zeroconf discovery aborts when entry with matching service exists (e.g. localhost:8092)."""
    flow = ConfigFlow()
    flow.hass = hass
    flow.context = {}

    existing_entry = MagicMock()
    existing_entry.data = {CONF_SERVER_URL: "http://127.0.0.1:8092"}
    hass.config_entries.async_entries = MagicMock(return_value=[existing_entry])

    discovery_info = MagicMock()
    discovery_info.host = "192.168.1.100"
    discovery_info.port = 8092

    with patch.object(flow, "async_set_unique_id", new_callable=AsyncMock):
        result = await flow.async_step_zeroconf(discovery_info)

    assert result["type"] == FlowResultType.ABORT
    assert result["reason"] == "already_configured"


@pytest.mark.asyncio
async def test_hassio_discovery_already_configured_different_url_format(hass):
    """Test Hass.io discovery aborts when existing entry used localhost/local hostname."""
    flow = ConfigFlow()
    flow.hass = hass

    existing_entry = MagicMock()
    existing_entry.data = {CONF_SERVER_URL: "http://localhost:8092"}
    hass.config_entries.async_entries = MagicMock(return_value=[existing_entry])

    discovery_info = MagicMock()
    discovery_info.uuid = "abcdef1234567890"
    discovery_info.slug = "c1e285b7_dbf"

    async def fake_prefill(slug):
        flow.discovery_info[CONF_SERVER_URL] = "http://c1e285b7-dbf:8092"

    with (
        patch.object(flow, "async_set_unique_id", new_callable=AsyncMock),
        patch.object(flow, "_abort_if_unique_id_configured"),
        patch.object(flow, "_async_prefill_addon_info", side_effect=fake_prefill),
    ):
        result = await flow.async_step_hassio(discovery_info)

    assert result["type"] == FlowResultType.ABORT
    assert result["reason"] == "already_configured"
