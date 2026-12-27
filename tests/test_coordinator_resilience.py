"""Tests for DB InfoScreen coordinator trip details, retries, limits, and timeouts."""

from datetime import timedelta
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.util import dt as dt_util

from custom_components.db_infoscreen import DBInfoScreenCoordinator
from custom_components.db_infoscreen.const import (
    CONF_DETAILED,
    CONF_FAVORITE_TRAINS,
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
async def test_coordinator_trip_id(hass, mock_config_entry):
    """Test trip ID parsing."""
    mock_data = {
        "departures": [
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "ID Train",
                "train": "ICE 1",
                "trainId": "123456789",  # Common field
            },
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "No ID",
                "train": "ICE 2",
                # No ID field
            },
        ]
    }

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    with patch_session(mock_data):
        data = await coordinator._async_update_data()
        assert len(data) == 2
        # Test 1: Trip ID present
        assert data[0]["trip_id"] == "123456789"
        # Test 2: Trip ID missing
        assert data[1]["trip_id"] is None


@pytest.mark.asyncio
async def test_coordinator_alternative_connections(hass, mock_config_entry):
    """Test alternative connections are generated for same-destination trains."""
    mock_config_entry.options[CONF_DETAILED] = True

    mock_data = {
        "departures": [
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "München Hbf",
                "train": "ICE 1",
            },
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=20)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "München Hbf",  # Same destination
                "train": "ICE 2",
            },
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=25)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Berlin Hbf",  # Different destination
                "train": "ICE 3",
            },
        ]
    }

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    # Mock version fetch to avoid consuming side_effect counts
    coordinator.async_fetch_server_version = AsyncMock()  # type: ignore[method-assign]

    with patch_session(mock_data):
        data = await coordinator._async_update_data()
        assert len(data) == 3

        # ICE 1 should have ICE 2 as an alternative (same destination, later)
        # ICE 1: 15 min, ICE 2: 20 min, ICE 3: 25 min
        assert "alternative_connections" in data[0]
        assert len(data[0]["alternative_connections"]) == 1
        assert data[0]["alternative_connections"][0]["train"] == "ICE 2"

        # ICE 2 should NOT have alternatives (no later train with same dest)
        assert "alternative_connections" not in data[1]

        # ICE 3 has unique destination, no alternatives
        assert "alternative_connections" not in data[2]


@pytest.mark.asyncio
async def test_coordinator_favorite_trains_filter(hass, mock_config_entry):
    """Test that departures are filtered by favorite trains."""
    mock_config_entry.options[CONF_FAVORITE_TRAINS] = "ICE 1, RE 2"
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)

    mock_data = {
        "departures": [
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Berlin",
                "train": "ICE 1",
            },
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=11)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Nürnberg",
                "train": "ICE 500",
            },
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=12)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Salzburg",
                "train": "RE 2 (Regio)",
            },
        ]
    }

    with patch_session(mock_data):
        data = await coordinator._async_update_data()
        assert len(data) == 2
        assert data[0]["train"] == "ICE 1"
        assert data[1]["train"] == "RE 2 (Regio)"


@pytest.mark.asyncio
async def test_coordinator_retry(hass, mock_config_entry):
    """Test retry logic on transient failures."""

    import aiohttp

    from tests.common import patch_session

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)

    mock_data = {
        "departures": [
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Success",
                "train": "ICE 1",
                "delayDeparture": 0,
            }
        ]
    }

    # Simulate transient failures and then success
    counts = 0

    def side_effect(url, **kwargs):
        nonlocal counts
        counts += 1
        if counts == 1:
            raise TimeoutError("Transient Timeout")
        if counts == 2:
            raise aiohttp.ClientError("Transient Error")
        return mock_data

    with (
        patch_session(side_effect=side_effect) as mock_session,
        patch("asyncio.sleep", AsyncMock()) as mock_sleep,
    ):
        # Mock version fetch to avoid consuming side_effect counts
        coordinator.async_fetch_server_version = AsyncMock()  # type: ignore[method-assign]

        data = await coordinator._async_update_data()

        assert len(data) == 1
        assert data[0]["destination"] == "Success"
        assert mock_session.get.call_count == 3
        assert mock_sleep.call_count == 2


@pytest.mark.asyncio
async def test_coordinator_retry_max_failure(hass, mock_config_entry):
    """Test that it returns cached data after max retries fail."""

    from tests.common import patch_session

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    coordinator._last_valid_value = [{"train": "Cached"}]

    def side_effect(url, **kwargs):
        raise TimeoutError("Perm timeout")

    with (
        patch_session(side_effect=side_effect) as mock_session,
        patch("asyncio.sleep", AsyncMock()) as mock_sleep,
    ):
        # Mock version fetch
        coordinator.async_fetch_server_version = AsyncMock()  # type: ignore[method-assign]

        data = await coordinator._async_update_data()

        # Should have tried 3 times (initial + 2 retries)
        assert mock_session.get.call_count == 3
        assert mock_sleep.call_count == 2
        # Should return cached data
        assert len(data) == 1
        assert data[0]["train"] == "Cached"


@pytest.mark.asyncio
async def test_coordinator_gateway_error_no_repairs(hass, mock_config_entry):
    """Test that 502/503/504 gateway errors do not trigger repair issues."""
    import aiohttp

    from tests.common import patch_session

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    coordinator.server_version = "test"
    coordinator._last_valid_value = [{"train": "Cached"}]

    client_response_err = aiohttp.ClientResponseError(
        request_info=MagicMock(),
        history=(),
        status=502,
        message="Bad Gateway",
    )

    def _raise(*args, **kwargs):
        raise client_response_err

    with (
        patch_session(side_effect=_raise),
        patch("asyncio.sleep", AsyncMock()),
        patch.object(coordinator, "_handle_update_error") as mock_handle_error,
    ):
        coordinator.async_fetch_server_version = AsyncMock()  # type: ignore[method-assign]
        data = await coordinator._async_update_data()

        assert len(data) == 1
        assert data[0]["train"] == "Cached"
        mock_handle_error.assert_not_called()


@pytest.mark.asyncio
async def test_coordinator_max_size_bytes(hass, mock_config_entry):
    """Test that max_size_bytes limits the output payload size properly."""
    from custom_components.db_infoscreen.const import CONF_MAX_SIZE_BYTES
    from tests.common import patch_session

    mock_config_entry.options[CONF_MAX_SIZE_BYTES] = 600
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    coordinator.server_version = "test"

    mock_data = {
        "departures": [
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=10)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Berlin",
                "train": "ICE 1",
                "delayDeparture": 0,
            },
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=20)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Munich",
                "train": "ICE 2",
                "delayDeparture": 0,
            },
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=30)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Hamburg",
                "train": "ICE 3",
                "delayDeparture": 0,
            },
        ]
    }

    with patch_session(mock_data):
        data = await coordinator._async_update_data()
        assert len(data) == 1
        assert data[0]["train"] == "ICE 1"


@pytest.mark.asyncio
async def test_coordinator_departures_without_platform(hass, mock_config_entry):
    """Test that departures without a platform (e.g. SEV buses) are kept by the coordinator."""
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    coordinator.server_version = "test"

    dep_time = (dt_util.now() + timedelta(minutes=15)).strftime("%Y-%m-%dT%H:%M")
    mock_data = {
        "departures": [
            {
                "scheduledDeparture": dep_time,
                "train": "Bus L31",
                "destination": "Südbahnhof, Trier",
                "platform": None,
                "scheduledPlatform": None,
                "messages": [{"code": "SV", "text": "Ersatzverkehr", "type": "A"}],
            },
            {
                "scheduledDeparture": dep_time,
                "train": "RB83",
                "destination": "Wittlich Hbf",
                "platform": "202",
                "scheduledPlatform": "202",
            },
        ]
    }

    with patch_session(mock_data):
        data = await coordinator._async_update_data()
        assert len(data) == 2
        bus_dep = next(d for d in data if d["train"] == "Bus L31")
        assert bus_dep["platform"] is None
        assert bus_dep["scheduledPlatform"] is None
        assert "bus" in bus_dep["trainClasses"]
        assert bus_dep["is_replacement"] is True
        assert any(m.get("code") == "SV" for m in bus_dep.get("messages", []))


@pytest.mark.asyncio
async def test_coordinator_fetch_client_timeout(hass, mock_config_entry):
    """Test that coordinator configures total timeout to 45s for slower transit backends."""
    import aiohttp

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    coordinator.server_version = "test"

    with patch(
        "custom_components.db_infoscreen.async_get_clientsession"
    ) as mock_get_session:
        mock_session = MagicMock()
        mock_resp = _mock_response(200, {"departures": []})
        mock_session.get.return_value = mock_resp
        mock_get_session.return_value = mock_session

        await coordinator._async_update_data()

        assert mock_session.get.called
        _, kwargs = mock_session.get.call_args
        assert "timeout" in kwargs
        assert isinstance(kwargs["timeout"], aiohttp.ClientTimeout)
        assert kwargs["timeout"].total == 45
