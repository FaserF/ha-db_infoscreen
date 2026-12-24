"""Tests for binary_sensor, sensor, and sensor_extra platforms."""

from __future__ import annotations

from datetime import UTC, datetime, timedelta
from unittest.mock import MagicMock

import pytest
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.db_infoscreen.binary_sensor import (
    DBInfoScreenCancellationBinarySensor,
    DBInfoScreenConnectionBinarySensor,
    DBInfoScreenDelayBinarySensor,
    DBInfoScreenElevatorBinarySensor,
    DBInfoScreenPausedBinarySensor,
)
from custom_components.db_infoscreen.binary_sensor import (
    async_setup_entry as async_setup_binary_sensor,
)
from custom_components.db_infoscreen.const import CONF_STATION, DOMAIN
from custom_components.db_infoscreen.sensor import DBInfoSensor
from custom_components.db_infoscreen.sensor_extra import (
    DBInfoScreenLeaveNowSensor,
    DBInfoScreenPunctualitySensor,
    DBInfoScreenWatchdogSensor,
)
from custom_components.db_infoscreen.sensor_extra import (
    async_setup_entry as async_setup_sensor,
)


@pytest.mark.asyncio
async def test_binary_sensor_setup_and_all_entities(hass) -> None:
    """Test binary_sensor platform setup and delay/cancel/connection/paused/elevator sensors."""
    coord = MagicMock()
    coord.station = "Nürnberg Hbf"
    coord.api_url = "https://dbf.finalrewind.org/N%C3%BCrnberg%20Hbf.json"
    coord.last_update_success = True
    coord.last_update = datetime(2026, 12, 24, 12, 0, tzinfo=UTC)
    coord._consecutive_errors = 1
    coord.paused = True
    coord.raw_elevator_issues = None
    coord.data = [
        {
            "line": "ICE 1",
            "destination": "Berlin Hbf",
            "delay": 8,
            "is_cancelled": False,
            "messages": {
                "qos": [
                    {"text": "Aufzug zu Gleis 2 defekt"},
                    {"text": "Rolltreppe zu Gleis 2 wieder in Betrieb"},
                    "Aufzug im Nordtunnel außer Betrieb",
                ]
            },
        },
        {
            "train": "RE 2",
            "destination": "Würzburg",
            "delay": "bad",
            "is_cancelled": True,
            "messages": {"qos": [{"text": "Rolltreppe defekt"}]},
        },
    ]

    entry_with_platforms = MockConfigEntry(
        domain=DOMAIN,
        entry_id="bs_plat",
        data={CONF_STATION: "Nürnberg Hbf", "platforms": "1, 2"},
        options={},
    )
    hass.data.setdefault(DOMAIN, {})[entry_with_platforms.entry_id] = coord

    added = []
    await async_setup_binary_sensor(hass, entry_with_platforms, added.extend)
    assert len(added) == 6

    entry_general = MockConfigEntry(
        domain=DOMAIN,
        entry_id="bs_gen",
        data={CONF_STATION: "Nürnberg Hbf"},
        options={},
    )
    hass.data[DOMAIN][entry_general.entry_id] = coord
    added_gen = []
    await async_setup_binary_sensor(hass, entry_general, added_gen.extend)
    assert len(added_gen) == 5

    delay_sensor = DBInfoScreenDelayBinarySensor(coord, entry_with_platforms)
    assert delay_sensor.is_on is True
    assert delay_sensor.extra_state_attributes["delayed_count"] == 1
    assert delay_sensor.extra_state_attributes["max_delay_minutes"] == 8

    coord.data = [{"delay": 0}, {"delay": "not-an-int"}]
    assert delay_sensor.is_on is False

    cancel_sensor = DBInfoScreenCancellationBinarySensor(coord, entry_with_platforms)
    assert cancel_sensor.is_on is False
    coord.data = [{"train": "RE 2", "destination": "Würzburg", "is_cancelled": True}]
    assert cancel_sensor.is_on is True
    assert cancel_sensor.extra_state_attributes["cancelled_count"] == 1

    conn_sensor = DBInfoScreenConnectionBinarySensor(coord, entry_with_platforms)
    assert conn_sensor.is_on is True
    assert conn_sensor.extra_state_attributes["consecutive_errors"] == 1

    paused_sensor = DBInfoScreenPausedBinarySensor(coord, entry_with_platforms)
    assert paused_sensor.is_on is True

    # Elevator sensor using raw_elevator_issues and general mode (platform=None)
    coord.raw_elevator_issues = [
        "Rolltreppe zu Gleis 4 defekt",
        "Aufzug Gleis 4 wieder ok",
    ]
    elev_general = DBInfoScreenElevatorBinarySensor(coord, entry_general, None)
    elev_general.hass = hass
    elev_general.async_write_ha_state = MagicMock()
    await elev_general.async_added_to_hass()
    elev_general._handle_coordinator_update()
    assert elev_general.is_on is True
    attrs = elev_general.extra_state_attributes
    assert attrs["issue_count"] == 1
    assert attrs["defective_facilities"][0]["facility_type"] == "escalator"
    assert attrs["defective_facilities"][0]["platform"] == "4"


@pytest.mark.asyncio
async def test_sensor_and_sensor_extra_variants(hass) -> None:
    """Test DBInfoSensor, Watchdog, LeaveNow, Punctuality, and sensor setup."""
    now = dt_util.now()
    future_ts = int((now + timedelta(minutes=20)).timestamp())
    tomorrow_ts = int((now + timedelta(days=1)).timestamp())

    coord = MagicMock()
    coord.station = "Augsburg Hbf"
    coord._base_url = "https://dbf.finalrewind.org"
    coord.admode = "departure"
    coord.paused = False
    coord.via_stations_logic = "OR"
    coord.station_messages = []
    coord.detailed = False
    coord.walk_time = 5
    coord.last_update = now
    coord.departure_history = {
        "k1": {"delay": 0, "is_cancelled": False},
        "k2": {"delay": 10, "is_cancelled": False},
        "k3": {"delay": 0, "is_cancelled": True},
    }
    coord.data = [
        {
            "line": "ICE 10",
            "train": "ICE 10",
            "destination": "München Hbf",
            "platform": "3",
            "departure_timestamp": future_ts,
            "scheduledDeparture": future_ts,
            "scheduledTime": future_ts,
            "time": future_ts,
            "delay": 5,
            "is_cancelled": False,
        }
    ]

    entry = MockConfigEntry(
        domain=DOMAIN,
        entry_id="sens_1",
        title="Augsburg Hbf",
        data={CONF_STATION: "Augsburg Hbf", "platforms": "3"},
        options={
            "enable_text_view": True,
            "text_view_template": "{line} -> {destination}",
        },
    )
    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = coord

    added = []
    await async_setup_sensor(hass, entry, added.extend)
    assert len(added) == 4

    long_sensor = DBInfoSensor(
        coord,
        entry,
        "Augsburg Hbf",
        ["Pasing", "Laim", "München-Westkreuz"],
        "München Hbf Ostbahnhof",
        "1,2,3,4,5",
        True,
    )
    long_sensor.hass = hass
    assert len(long_sensor.name) <= 70
    assert long_sensor.format_departure_time(None) is None
    assert long_sensor.format_departure_time("not-a-time") is None
    assert "-" in (long_sensor.format_departure_time(tomorrow_ts) or "")

    # Departure mode with delay notation
    assert "+5" in (long_sensor.native_value or "")
    attrs = long_sensor.extra_state_attributes
    assert attrs["next_departures_text"] == ["ICE 10 -> München Hbf"]

    # Bad text_view_template falls back cleanly
    entry_bad_tpl = MockConfigEntry(
        domain=DOMAIN,
        entry_id="sens_bad_tpl",
        data={CONF_STATION: "Augsburg Hbf"},
        options={"text_view_template": "{line"},
    )
    bad_tpl_sensor = DBInfoSensor(
        coord, entry_bad_tpl, "Augsburg Hbf", [], "", "", True
    )
    assert (
        "ICE 10 -> München Hbf"
        in bad_tpl_sensor.extra_state_attributes["next_departures_text"][0]
    )

    await long_sensor.async_update()
    await long_sensor.async_added_to_hass()
    coord.async_add_listener.assert_called_once()

    # Watchdog sensor fallbacks
    watchdog = DBInfoScreenWatchdogSensor(coord, entry)
    assert watchdog.native_value == "Enable Detailed Data"
    coord.detailed = True
    assert watchdog.native_value == "No Route Data"
    coord.data = [{"route": [{"name": "Augsburg Hbf"}]}]
    assert watchdog.native_value == "Trip Origin / First Stop"

    # LeaveNow sensor branches
    leave_now = DBInfoScreenLeaveNowSensor(coord, entry)
    coord.data = [{"is_cancelled": True}]
    assert leave_now.native_value is None
    assert leave_now.extra_state_attributes == {}
    coord.data = [{"is_cancelled": False, "train": "RE 1", "destination": "Ulm"}]
    assert leave_now.native_value is None
    assert leave_now.extra_state_attributes["status"] is None

    # Punctuality sensor
    punctuality = DBInfoScreenPunctualitySensor(coord, entry)
    assert punctuality.native_value == 33.3
    assert punctuality.extra_state_attributes["total_trains"] == 3
