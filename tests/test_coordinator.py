import copy
from datetime import timedelta
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.util import dt as dt_util

from custom_components.db_infoscreen import DBInfoScreenCoordinator
from custom_components.db_infoscreen.const import (
    CONF_DATA_SOURCE,
    CONF_DETAILED,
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
