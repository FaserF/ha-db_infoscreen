"""Extracted sensor classes (extra) for sensor."""

from __future__ import annotations

import logging
from typing import Any, cast

from homeassistant.components.sensor import SensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.util import dt as dt_util

from .const import (
    CONF_ENABLE_TEXT_VIEW,
    CONF_WALK_TIME,
    DOMAIN,
)
from .entity import DBInfoScreenBaseEntity

_LOGGER = logging.getLogger(__name__)
MAX_LENGTH = 70

from .sensor import DBInfoSensor  # noqa: E402


class DBInfoScreenWatchdogSensor(DBInfoScreenBaseEntity, SensorEntity):
    """
    Diagnostic sensor that monitors the status of the upcoming trip.

    Looks at the previous station of the next departing train to see if it
    is on time or delayed earlier in its route.
    """

    _attr_has_entity_name = True
    _attr_icon = "mdi:eye-check-outline"
    _attr_entity_registry_enabled_default = False  # Optional feature

    def __init__(self, coordinator: Any, config_entry: ConfigEntry) -> None:
        """Initialize the watchdog sensor."""
        super().__init__(coordinator, config_entry)
        self._attr_unique_id = f"db_infoscreen_watchdog_{config_entry.entry_id}"
        self._attr_translation_key = "trip_watchdog"

    @property
    def native_value(self) -> str | None:
        """
        Return the current watchdog state.

        Shows the name and delay of the previous station for the next train.
        """
        data = self._get_watchdog_data()
        if data:
            station = data.get("previous_station_name")
            delay = data.get("previous_delay", 0)

            if station:
                if delay and delay > 0:
                    return f"{station}: +{delay} min"
                return f"{station}: On Time"

        # Provide more descriptive fallbacks than just "Unknown"
        if not self.coordinator.data:
            return "No Departures"

        # Check for first departure since that's what we watch
        coord_data = cast(list[dict[str, Any]], self.coordinator.data)
        next_train = coord_data[0] if coord_data else {}
        if not getattr(self.coordinator, "detailed", False):
            return "Enable Detailed Data"

        route = next_train.get("route", [])
        if not route:
            return "No Route Data"

        # If we are here, matching failed or we are at index 0
        return "Trip Origin / First Stop"

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return details about the watched trip."""
        return self._get_watchdog_data() or {}

    def _get_watchdog_data(self) -> dict[str, Any] | None:
        """Calculate watchdog data from the first departure."""
        departures: list[dict[str, Any]] = cast(
            list[dict[str, Any]], self.coordinator.data or []
        )
        if not departures:
            return None

        # Look at the first (next) departure
        next_train: dict[str, Any] = departures[0]
        route = next_train.get("route", [])

        if not route:
            return None

        if self.coordinator.config_entry is None:
            return None

        my_station_name = str(self.station)
        my_display_name = (
            str(self.config_entry.title) if self.config_entry.title else ""
        )

        found_index = -1
        for idx, stop in enumerate(route):
            stop_name = stop.get("name", "") if isinstance(stop, dict) else str(stop)
            if not stop_name:
                continue

            # Robust matching: Exact, Partial, or Config Title
            if (
                stop_name.lower() == my_station_name.lower()
                or stop_name.lower() == my_display_name.lower()
                or (
                    my_station_name.lower()
                    and my_station_name.lower() in stop_name.lower()
                )
                or (
                    my_display_name.lower()
                    and my_display_name.lower() in stop_name.lower()
                )
            ):
                found_index = idx
                _LOGGER.debug(
                    "Matched station '%s' in route at index %d (Match criteria: %s / %s)",
                    stop_name,
                    idx,
                    my_station_name,
                    my_display_name,
                )
                break

        if found_index > 0:
            prev_stop = route[found_index - 1]
            prev_name = (
                prev_stop.get("name") if isinstance(prev_stop, dict) else str(prev_stop)
            )
            # dep_delay is delay at departure from that stop
            # arr_delay is delay at arrival at that stop
            delay = 0
            if isinstance(prev_stop, dict):
                delay = prev_stop.get("dep_delay") or prev_stop.get("arr_delay") or 0

            return {
                "train": next_train.get("train"),
                "current_station_index": found_index,
                "previous_station_name": prev_name,
                "previous_delay": int(delay) if delay else 0,
                "updated": getattr(self.coordinator, "last_update", None),
            }

        _LOGGER.debug(
            "Watchdog: Station '%s' (%s) not found in route or is first stop (found_index=%d). Route: %s",
            my_station_name,
            my_display_name,
            found_index,
            [s.get("name") if isinstance(s, dict) else s for s in route[:5]],
        )
        return None


class DBInfoScreenLeaveNowSensor(DBInfoScreenBaseEntity, SensorEntity):
    """
    Utility sensor that calculates the minutes remaining until you must leave.

    Subtracts the configured 'walk time' from the next train's departure time.
    """

    _attr_has_entity_name = True
    _attr_translation_key = "leave_now"
    _attr_entity_registry_enabled_default = False  # Disabled by default
    _attr_native_unit_of_measurement = "min"

    def __init__(self, coordinator: Any, config_entry: Any) -> None:
        super().__init__(coordinator, config_entry)
        self._attr_unique_id = f"leave_now_{config_entry.entry_id}"
        self._attr_icon = "mdi:walk"

    @property
    def walk_time(self) -> Any:
        """Get the walk time from config data or options."""
        # Options override data. 0 is a valid value, so check explicitly for None.
        opt = self.config_entry.options.get(CONF_WALK_TIME)
        if opt is not None:
            return opt
        return self.config_entry.data.get(CONF_WALK_TIME, 0)

    def _get_next_departure(self) -> Any:
        """Get the next non-cancelled departure."""
        if not self.coordinator.data or not isinstance(self.coordinator.data, list):
            return None

        for dep in self.coordinator.data:
            if not dep.get("is_cancelled", False):
                return dep
        return None

    @property
    def native_value(self) -> Any:
        """
        Return the number of minutes until the user must leave.

        Returns 'Leave now!' if the walk time has already passed.
        """
        next_dep = self._get_next_departure()
        if not next_dep:
            return None

        departure_timestamp = next_dep.get("departure_timestamp")

        if not departure_timestamp:
            return None

        now = dt_util.now().timestamp()
        minutes_until_departure = (departure_timestamp - now) / 60
        minutes_until_leave = int(minutes_until_departure - self.walk_time)

        if minutes_until_leave <= 0:
            return 0

        return int(minutes_until_leave)

    @property
    def extra_state_attributes(self) -> Any:
        next_dep = self._get_next_departure()
        if not next_dep:
            return {}

        departure_timestamp = next_dep.get("departure_timestamp")
        if not departure_timestamp:
            return {
                "train": next_dep.get("train"),
                "destination": next_dep.get("destination"),
                "departure_time": next_dep.get("departure_current"),
                "walk_time": self.walk_time,
                "next_departures_count": len(self.coordinator.data),
                "status": None,
            }

        minutes_until_departure = (departure_timestamp - dt_util.now().timestamp()) / 60
        minutes_until_leave = int(minutes_until_departure - self.walk_time)
        status = "Leave now!" if minutes_until_leave <= 0 else "On time"

        return {
            "train": next_dep.get("train"),
            "destination": next_dep.get("destination"),
            "departure_time": next_dep.get("departure_current"),
            "walk_time": self.walk_time,
            "next_departures_count": len(self.coordinator.data),
            "status": status,
        }


class DBInfoScreenPunctualitySensor(DBInfoScreenBaseEntity, SensorEntity):
    """
    Statistical sensor for station punctuality.

    Displays the percentage of trains that were on time (delay <= 5 min)
    over the last 24 hours.
    """

    _attr_has_entity_name = True
    _attr_translation_key = "punctuality"
    _attr_entity_registry_enabled_default = False  # Disabled by default
    _attr_native_unit_of_measurement = "%"

    def __init__(self, coordinator: Any, config_entry: Any) -> None:
        super().__init__(coordinator, config_entry)
        self._attr_unique_id = f"punctuality_{config_entry.entry_id}"
        self._attr_icon = "mdi:chart-line"

    @property
    def native_value(self) -> Any:
        """Return the calculated punctuality percentage."""
        stats = self._get_stats()
        return stats.get("punctuality_percent")

    @property
    def extra_state_attributes(self) -> Any:
        return self._get_stats()

    def _get_stats(self) -> Any:
        """Calculate statistics from history."""
        history = getattr(self.coordinator, "departure_history", {})
        if not history:
            return {
                "punctuality_percent": 100.0,
                "total_trains": 0,
                "delayed_trains": 0,
                "cancelled_trains": 0,
                "average_delay": 0.0,
            }

        total = len(history)
        delayed = sum(
            1
            for d in history.values()
            if d.get("delay", 0) > 5 and not d.get("is_cancelled", False)
        )
        cancelled = sum(1 for d in history.values() if d.get("is_cancelled", False))
        on_time = total - delayed - cancelled

        punctuality = round((on_time / total) * 100, 1) if total > 0 else 100.0

        total_delay = sum(
            d.get("delay", 0)
            for d in history.values()
            if not d.get("is_cancelled", False)
        )
        avg_delay = (
            round(total_delay / (total - cancelled), 1)
            if (total - cancelled) > 0
            else 0.0
        )

        return {
            "punctuality_percent": punctuality,
            "total_trains": total,
            "delayed_trains": delayed,
            "cancelled_trains": cancelled,
            "average_delay": avg_delay,
        }


async def async_setup_entry(
    hass: Any, config_entry: Any, async_add_entities: Any
) -> None:
    """
    Set up a DBInfoSensor entity for the given config entry.
    """
    coordinator = hass.data[DOMAIN][config_entry.entry_id]

    # Prioritize options over data
    conf = {**config_entry.data, **config_entry.options}

    station = conf.get("station")
    via_stations = conf.get("via_stations", [])
    direction = conf.get("direction", "")
    platforms = conf.get("platforms", "")
    enable_text_view = conf.get(CONF_ENABLE_TEXT_VIEW, False)

    _LOGGER.debug("Setting up DBInfoScreen sensors for station: %s", station)

    entities = [
        DBInfoSensor(
            coordinator,
            config_entry,
            station,
            via_stations,
            direction,
            platforms,
            enable_text_view,
        ),
        DBInfoScreenWatchdogSensor(coordinator, config_entry),
        DBInfoScreenLeaveNowSensor(coordinator, config_entry),
        DBInfoScreenPunctualitySensor(coordinator, config_entry),
    ]

    async_add_entities(entities)
