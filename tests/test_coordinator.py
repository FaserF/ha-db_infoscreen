import copy
from datetime import timedelta
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.util import dt as dt_util

from custom_components.db_infoscreen import DBInfoScreenCoordinator
from custom_components.db_infoscreen.const import (
    CONF_DATA_SOURCE,
    CONF_DETAILED,
    CONF_FAVORITE_TRAINS,
    CONF_HIDE_LOW_DELAY,
    CONF_NEXT_DEPARTURES,
    CONF_STATION,
    CONF_UPDATE_INTERVAL,
    CONF_VIA_STATIONS,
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
async def test_coordinator_url_encoding(hass, mock_config_entry):
    """Test correctly encoding of station and via parameters."""
    mock_config_entry.data[CONF_VIA_STATIONS] = ["Hagsfeld Jenaer Straße"]
    mock_config_entry.data[CONF_STATION] = "Hagsfeld Reitschulschlag, Karlsruhe"

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    expected_station = "Hagsfeld%20Reitschulschlag,%20Karlsruhe"
    assert expected_station in coordinator.api_url
    assert "via=Hagsfeld%20Jenaer%20Stra%C3%9Fe" in coordinator.api_url


@pytest.mark.asyncio
async def test_coordinator_options_in_url(hass, mock_config_entry):
    """Test that options are correctly correctly added to the URL."""
    mock_config_entry.options[CONF_DETAILED] = True
    mock_config_entry.options[CONF_HIDE_LOW_DELAY] = True

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)

    assert "detailed=1" in coordinator.api_url
    assert "hidelowdelay=1" in coordinator.api_url


@pytest.mark.asyncio
async def test_coordinator_data_source_params(hass, mock_config_entry):
    """Test that data source mapping works."""
    mock_config_entry.options[CONF_DATA_SOURCE] = "NVBW"  # efa=NVBW

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    assert "efa=NVBW" in coordinator.api_url

    mock_config_entry.options[CONF_DATA_SOURCE] = "ÖBB"  # hafas=ÖBB
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    assert (
        "hafas=%C3%96BB" in coordinator.api_url
        or "hafas=\xc3\x96BB" in coordinator.api_url
    )

    # Test VGN normalization
    mock_config_entry.options[CONF_DATA_SOURCE] = "VGN"
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    assert "efa=VGN" in coordinator.fetch_url
    assert "efa=VGN" in coordinator.api_url

    mock_config_entry.options[CONF_DATA_SOURCE] = "efa=VGN"
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    assert "efa=VGN" in coordinator.fetch_url
    assert "efa=VGN" in coordinator.api_url

    mock_config_entry.options[CONF_DATA_SOURCE] = (
        "VGN – Verkehrsverbund Großraum Nürnberg"
    )
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    assert "efa=VGN" in coordinator.fetch_url
    assert "efa=VGN" in coordinator.api_url


@pytest.mark.asyncio
async def test_coordinator_update_data(hass, mock_config_entry):
    """Test updating data."""
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)

    mock_data = {
        "departures": [
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Test Dest",
                "train": "ICE 123",
                "delayDeparture": 0,
            }
        ]
    }

    with patch_session(mock_data):
        data = await coordinator._async_update_data()
        assert len(data) == 1
        assert data[0]["destination"] == "Test Dest"


@pytest.mark.asyncio
async def test_coordinator_429_counts_as_api_fetch(hass, mock_config_entry):
    """Test that 429 responses throttle the next local update tick."""
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    coordinator.server_version = "test"
    coordinator._last_valid_value = [{"destination": "Cached Dest"}]

    with patch_session(side_effect=lambda *_args, **_kwargs: _mock_response(429)):
        data = await coordinator._async_update_data()

    assert data == [{"destination": "Cached Dest"}]
    assert coordinator._last_api_fetch > 0


@pytest.mark.asyncio
async def test_coordinator_429_exception_counts_as_api_fetch(hass, mock_config_entry):
    """Test that 429 exception (aiohttp.ClientResponseError) throttled updates."""
    import aiohttp

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    coordinator.server_version = "test"
    coordinator._last_valid_value = [{"destination": "Cached Dest"}]

    def raise_429(*_args, **_kwargs):
        raise aiohttp.ClientResponseError(
            request_info=None,
            history=(),
            status=429,
            message="Too Many Requests",
        )

    with patch_session(side_effect=raise_429):
        data = await coordinator._async_update_data()

    assert data == [{"destination": "Cached Dest"}]
    assert coordinator._last_api_fetch > 0


@pytest.mark.asyncio
async def test_coordinator_429_without_cache_raises_updatefailed(
    hass, mock_config_entry
):
    """A 429 with no previously cached data must fail the update.

    Regression: previously this returned an empty list that the coordinator
    treated as a *successful* update, leaving sensors stuck at ``no_data``
    (e.g. after a restart while the shared User-Agent is rate limited).
    """
    from homeassistant.helpers.update_coordinator import UpdateFailed

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    coordinator.server_version = "test"

    with (
        patch_session(
            side_effect=lambda *_args, **_kwargs: _mock_response(429)
        ) as mock_session,
        pytest.raises(UpdateFailed),
    ):
        await coordinator._async_update_data()

    assert mock_session.get.call_count == 1
    # The next fetch is still throttled so failures don't hammer the server.
    assert coordinator._last_api_fetch > 0


@pytest.mark.asyncio
async def test_coordinator_missing_raw_data_without_fetch_returns_last_valid(
    hass, mock_config_entry
):
    """Test that throttled local ticks do not fetch again without raw cache data."""
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    coordinator.server_version = "test"
    coordinator._api_update_interval = 60
    coordinator._last_api_fetch = dt_util.now().timestamp()
    coordinator._raw_api_data = None
    coordinator._last_valid_value = [{"destination": "Cached Dest"}]

    with patch_session(
        side_effect=lambda *_args, **_kwargs: pytest.fail("Unexpected API fetch")
    ):
        data = await coordinator._async_update_data()

    assert data == [{"destination": "Cached Dest"}]


@pytest.mark.asyncio
async def test_coordinator_exclude_cancelled(hass, mock_config_entry):
    """Test excluding cancelled trains."""
    from custom_components.db_infoscreen.const import CONF_EXCLUDE_CANCELLED

    mock_data = {
        "departures": [
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Valid Train",
                "train": "ICE 1",
                "cancelled": False,
            },
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Cancelled Train",
                "train": "ICE 2",
                "cancelled": True,
            },
        ]
    }

    # Test Default (include cancelled)
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    with patch_session(mock_data):
        data = await coordinator._async_update_data()
        assert len(data) == 2

    # Test Exclude Cancelled
    mock_config_entry.options[CONF_EXCLUDE_CANCELLED] = True
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    with patch_session(mock_data):
        data = await coordinator._async_update_data()
        assert len(data) == 1
        assert data[0]["destination"] == "Valid Train"


@pytest.mark.asyncio
async def test_coordinator_occupancy(hass, mock_config_entry):
    """Test parsing occupancy data."""
    from custom_components.db_infoscreen.const import CONF_SHOW_OCCUPANCY

    mock_data = {
        "departures": [
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Test Dest",
                "train": "ICE 1",
                "occupancy": {"1": 1, "2": 4},  # 1st class low, 2nd class full
            }
        ]
    }

    # Test Default (Occupancy Disabled)
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    with patch_session(copy.deepcopy(mock_data)):
        data = await coordinator._async_update_data()
        assert len(data) == 1
        assert "occupancy" not in data[0]

    # Test Occupancy Enabled
    mock_config_entry.options[CONF_SHOW_OCCUPANCY] = True
    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    with patch_session(copy.deepcopy(mock_data)):
        data = await coordinator._async_update_data()
        assert len(data) == 1
        assert data[0]["occupancy"] == {"1": 1, "2": 4}


@pytest.mark.asyncio
async def test_coordinator_platform_change(hass, mock_config_entry):
    """Test platform change detection."""
    mock_data = {
        "departures": [
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Changed Platform",
                "train": "ICE 1",
                "platform": "5",
                "scheduledPlatform": "4",
            },
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Same Platform",
                "train": "ICE 2",
                "platform": "1",
                "scheduledPlatform": "1",
            },
        ]
    }

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    with patch_session(mock_data):
        data = await coordinator._async_update_data()
        assert len(data) == 2
        assert data[0]["changed_platform"] is True
        assert data[1]["changed_platform"] is False


@pytest.mark.asyncio
async def test_coordinator_wagon_order(hass, mock_config_entry):
    """Test wagon order and sector extraction."""
    mock_data = {
        "departures": [
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "With Sectors",
                "train": "ICE 1",
                "platform": "Gl. 5 A-C",
                "wagonorder": [
                    {"sections": ["A"], "class": "1", "type": "Apmz"},
                    {"sections": ["B"], "class": "12", "type": "ABpmz"},
                    {"sections": ["C"], "class": "2", "type": "Bpmz"},
                    {"sections": ["C"], "type": "WRmz"},  # Bistro
                ],
            },
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "No Sectors",
                "train": "ICE 2",
                "platform": "Standard",
            },
        ]
    }

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    with patch_session(mock_data):
        data = await coordinator._async_update_data()
        assert len(data) == 2
        # Test 1: Full info
        assert data[0]["wagon_order"] is not None
        assert data[0]["platform_sectors"] == "A-C"

        # Verify HTML generation
        html = data[0].get("wagon_order_html")
        assert html is not None
        assert "<b>1. Klasse:</b> A, B" in html
        assert "<b>2. Klasse:</b> B, C" in html
        assert "<b>Bordbistro:</b> C" in html

        # Test 2: Missing info
        assert "wagon_order" not in data[1]
        assert "platform_sectors" not in data[1]


@pytest.mark.asyncio
async def test_coordinator_qos(hass, mock_config_entry):
    """Test QoS parsing and facilities extraction."""
    mock_data = {
        "departures": [
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "QoS Train",
                "train": "ICE 1",
                "qos": {"wifi": True},
                "messages": {
                    "qos": [
                        {"text": "Bistro im Zug geschlossen", "code": "80"},
                        {"text": "WLAN im gesamten Zug gestört", "code": "82"},
                    ]
                },
            },
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "No QoS",
                "train": "ICE 2",
            },
        ]
    }

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    with patch_session(mock_data):
        data = await coordinator._async_update_data()
        assert len(data) == 2
        # Test 1: QoS and Facilities
        assert data[0]["qos"] == {"wifi": True}
        assert data[0]["facilities"] == {"bistro": False, "wifi": False}
        # Test 2: No QoS
        assert "qos" not in data[1]
        assert "facilities" not in data[1]


@pytest.mark.asyncio
async def test_coordinator_route_details(hass, mock_config_entry):
    """Test route details parsing."""
    mock_data = {
        "departures": [
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Route Train",
                "train": "ICE 1",
                "route": [
                    {"name": "Stop A", "arr_delay": 5},
                    {"name": "Stop B", "dep_delay": 0},
                    {"name": "Stop C"},  # No delay info
                ],
            },
            {
                "scheduledDeparture": (dt_util.now() + timedelta(minutes=15)).strftime(
                    "%Y-%m-%dT%H:%M"
                ),
                "destination": "Simple Route",
                "train": "ICE 2",
                "route": ["Simple A", "Simple B"],
            },
        ]
    }

    coordinator = DBInfoScreenCoordinator(hass, mock_config_entry)
    with patch_session(mock_data):
        data = await coordinator._async_update_data()
        assert len(data) == 2
        # Test 1: Detailed Route
        details = data[0]["route_details"]
        assert len(details) == 3
        assert details[0] == {"name": "Stop A", "arr_delay": 5}
        assert details[1] == {"name": "Stop B", "dep_delay": 0}
        assert details[2] == {"name": "Stop C"}
        # Test 2: Simple Route
        simple_details = data[1]["route_details"]
        assert len(simple_details) == 2
        assert simple_details[0] == {"name": "Simple A"}
        assert simple_details[1] == {"name": "Simple B"}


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
