"""Tests for null train type inference on numbered S-Bahn routes."""

from datetime import timedelta
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.util import dt as dt_util

from custom_components.db_infoscreen import DBInfoScreenCoordinator
from custom_components.db_infoscreen.const import (
    CONF_NEXT_DEPARTURES,
    CONF_STATION,
    CONF_UPDATE_INTERVAL,
)
from tests.common import patch_session


def _mock_response(status=200, data=None):
    """Create a minimal async context manager response."""
    resp = MagicMock()
    resp.status = status
    resp.json = AsyncMock(return_value=data if data is not None else {})
    resp.__aenter__ = AsyncMock(return_value=resp)
    resp.__aexit__ = AsyncMock(return_value=None)
    return resp


@pytest.fixture(autouse=True)
def patch_coordinator():
    """Patch DataUpdateCoordinator to prevent background tasks and simplify tests."""
    with patch(
        "custom_components.db_infoscreen.DataUpdateCoordinator.async_config_entry_first_refresh",
        new_callable=AsyncMock,
    ):
        yield


@pytest.fixture(autouse=True)
def clear_cache():
    """Clear the global RESPONSE_CACHE between tests."""
    from custom_components.db_infoscreen import RESPONSE_CACHE

    RESPONSE_CACHE.clear()
    yield
    RESPONSE_CACHE.clear()


@pytest.fixture
def mock_config_entry():
    """Create a mock config entry."""
    entry = MagicMock()
    entry.data = {
        CONF_STATION: "Karlsruhe Hbf",
        CONF_UPDATE_INTERVAL: 2,
    }
    entry.options = {
        CONF_NEXT_DEPARTURES: 5,
    }
    entry.entry_id = "mock_entry_id"
    return entry


@pytest.mark.asyncio
async def test_coordinator_null_type_infers_numbered_sbahn(hass, mock_config_entry):
    """Test that type=None infers numbered S-Bahn names such as S3 and filters them."""
    mock_config_entry.options["ignored_train_types"] = ["S"]
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    coordinator.server_version = "test"

    dep_time = (dt_util.now() + timedelta(minutes=15)).strftime("%Y-%m-%dT%H:%M")
    mock_data = {
        "departures": [
            {
                "scheduledDeparture": dep_time,
                "train": "S3",
                "destination": "Karlsruhe Hbf",
                "type": None,
            },
            {
                "scheduledDeparture": dep_time,
                "train": "S 4",
                "destination": "Heilbronn",
                "type": None,
            },
            {
                "scheduledDeparture": dep_time,
                "train": "BUS1",
                "destination": "Zentrum",
                "type": None,
            },
        ]
    }

    with patch_session(mock_data):
        data = await coordinator._async_update_data()
        assert [d["train"] for d in data] == ["BUS1"]
        assert "s_bahn" not in data[0]["trainClasses"]
