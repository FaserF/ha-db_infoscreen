"""Sensor platform for DB Infoscreen integration."""

import logging
from typing import Any, cast

from homeassistant.components.sensor import SensorEntity
from homeassistant.util import dt as dt_util

from .const import (
    CONF_TEXT_VIEW_TEMPLATE,
    DEFAULT_TEXT_VIEW_TEMPLATE,
)
from .entity import DBInfoScreenBaseEntity
from .utils import parse_datetime_flexible

_LOGGER = logging.getLogger(__name__)

MAX_LENGTH = 70


class DBInfoSensor(DBInfoScreenBaseEntity, SensorEntity):
    """
    Main sensor for displaying next departures at a station.

    Supports optional filtering by platform, via stations, and direction.
    Can also display a formatted text view for simple displays.
    """

    _attr_has_entity_name = True
    _unrecorded_attributes = frozenset({"api_url", "full_api_url"})

    def __init__(
        self,
        coordinator: Any,
        config_entry: Any,
        station: Any,
        via_stations: Any,
        direction: Any,
        platforms: Any,
        enable_text_view: Any,
    ) -> None:
        """Initialize the sensor."""
        super().__init__(coordinator, config_entry)
        self.via_stations = via_stations
        self.direction = direction
        self.platforms = platforms
        self.enable_text_view = enable_text_view

        platforms_suffix_name = f" platform {platforms}" if platforms else ""
        via_suffix_name = f" via {' '.join(via_stations)}" if via_stations else ""
        direction_suffix_name = f" direction {self.direction}" if self.direction else ""

        # Entity name
        self._attr_translation_key = "departures"
        self._attr_name = (
            f"Departures{platforms_suffix_name}{via_suffix_name}{direction_suffix_name}"
        )

        if len(self._attr_name) > MAX_LENGTH:
            self._attr_name = self._attr_name[:MAX_LENGTH]

        # Unique ID
        self._attr_unique_id = f"db_infoscreen_{config_entry.entry_id}"
        self._attr_icon = "mdi:train"

        # Initial value
        self._last_valid_value: str | None = None

        _LOGGER.debug(
            "DBInfoSensor initialized for station: %s, via_stations: %s, direction: %s, unique_id: %s, name: %s",
            station,
            via_stations,
            direction,
            self._attr_unique_id,
            self._attr_name,
        )

    def format_departure_time(self, departure_time: Any) -> str | None:
        """Format a departure time using centralized robust parsing."""
        if departure_time is None:
            return None

        now = dt_util.now()
        today = now.date()

        dt_val = parse_datetime_flexible(departure_time, now)

        if not dt_val:
            return None

        if dt_val.date() != today:
            return dt_val.strftime("%Y-%m-%d %H:%M")
        return dt_val.strftime("%H:%M")

    def _get_filtered_departures(self) -> Any:
        """
        Filter out departures based on time and sensor-specific settings.
        Also applies filtering for platforms, direction, and via stations.
        """
        now = dt_util.now().timestamp()
        raw_departures: list[dict[str, Any]] = cast(
            list[dict[str, Any]], self.coordinator.data or []
        )
        # 1. Time filtering (keep future and very recent past trains)
        filtered = [
            dep
            for dep in raw_departures
            if dep.get("departure_timestamp", 0) > (now - 30)
        ]

        # 2. Platform filtering
        if self.platforms:
            platforms = [p.strip() for p in str(self.platforms).split(",")]
            filtered = [
                dep for dep in filtered if str(dep.get("platform")) in platforms
            ]

        return filtered

    @property
    def native_value(self) -> str | None:
        """
        Return the main state of the sensor (e.g., '10:30' or '10:30 +5').

        Calculates the state from the first entry in the filtered data.
        """
        departures: list[dict[str, Any]] = self._get_filtered_departures()

        # Find the first non-cancelled departure for the main state
        main_departure = None
        for dep in departures:
            if not dep.get("is_cancelled", False):
                main_departure = dep
                break

        # Check if there is data and if it is valid
        if main_departure:
            try:
                # Try to get the scheduled departure time
                departure_time = (
                    main_departure.get("scheduledDeparture")
                    or main_departure.get("sched_dep")
                    or main_departure.get("scheduledArrival")
                    or main_departure.get("sched_arr")
                    or main_departure.get("scheduledTime")
                    or main_departure.get("dep")
                    or main_departure.get("datetime")
                )

                # Use normalized fields from coordinator
                delay_departure = main_departure.get("delay", 0)

                _LOGGER.debug("Raw departure time: %s", departure_time)

                # Use the admode from coordinator to determine the display format
                admode = getattr(self.coordinator, "admode", "preferred departure")

                if admode == "preferred departure":
                    # For preferred departure, show actual time (scheduled + delay)
                    # departure_timestamp already includes the delay
                    actual_time = main_departure.get("departure_timestamp")
                    departure_time = self.format_departure_time(actual_time)

                    if departure_time is None:
                        _LOGGER.debug(
                            "Formatted departure time is None, skipping update."
                        )
                        return self._last_valid_value or "invalid_time"

                    self._last_valid_value = departure_time
                else:
                    # For "departure" and "arrival" modes, show scheduled time + delay notation
                    departure_time = self.format_departure_time(departure_time)
                    if departure_time is None:
                        _LOGGER.debug(
                            "Formatted departure time is None, skipping update."
                        )
                        return self._last_valid_value or "invalid_time"

                    if delay_departure in (0, None, "None"):
                        self._last_valid_value = departure_time
                    else:
                        departure_time = f"{departure_time} +{delay_departure}"
                        self._last_valid_value = departure_time

                _LOGGER.debug("Sensor state updated: %s", self._last_valid_value)
                return self._last_valid_value
            except Exception as e:  # noqa: BLE001
                _LOGGER.error(
                    "Exception during data parsing: %s: %s", type(e).__name__, e
                )
                return self._last_valid_value or "error"
        else:
            # If no new data is available, return the last valid value or a fallback value
            if self._last_valid_value:
                _LOGGER.debug(
                    "No departures found for station: %s. Keeping previous value: %s.",
                    self.station,
                    self._last_valid_value,
                )
                return self._last_valid_value
            else:
                # If no data and no previous valid value, return a fallback message
                _LOGGER.debug(
                    "No departures found for station: %s. No previous value available.",
                    self.station,
                )
                return "no_data"

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """
        Return additional state attributes for the sensor including next departures and metadata.
        """
        full_api_url = getattr(self.coordinator, "_base_url", "dbf.finalrewind.org")
        attribution = f"Data provided by API {full_api_url}"

        # Create a deep copy or new list of dicts to avoid mutating the coordinator data
        raw_departures: list[dict[str, Any]] = self._get_filtered_departures()
        next_departures = []

        for departure in raw_departures:
            # Create a shallow copy of the departure so we can modify fields for display
            dep_copy = departure.copy()

            if "scheduledTime" in dep_copy and isinstance(
                dep_copy["scheduledTime"], (int, float)
            ):
                dep_copy["scheduledTime"] = dt_util.as_local(
                    dt_util.utc_from_timestamp(int(dep_copy["scheduledTime"]))
                ).strftime("%Y-%m-%d %H:%M:%S")
            if "time" in dep_copy and isinstance(dep_copy["time"], (int, float)):
                dep_copy["time"] = dt_util.as_local(
                    dt_util.utc_from_timestamp(int(dep_copy["time"]))
                ).strftime("%Y-%m-%d %H:%M:%S")

            next_departures.append(dep_copy)

        last_updated = getattr(self.coordinator, "last_update", None)
        last_updated = last_updated.isoformat() if last_updated else "Unknown"

        attributes = {
            "next_departures": next_departures,
            "station": self.station,
            "via_stations": self.via_stations,
            "direction": self.direction,
            "last_updated": last_updated,
            "attribution": attribution,
            "is_paused": getattr(self.coordinator, "paused", False),
            "via_stations_logic": getattr(self.coordinator, "via_stations_logic", "OR"),
            "station_messages": getattr(self.coordinator, "station_messages", []),
        }

        if self.enable_text_view:
            next_departures_text = []
            for dep in raw_departures:
                line = dep.get("line", "?")
                destination = dep.get("destination") or "?"
                platform = dep.get("platform")
                if platform is None or platform == "":
                    platform = "?"
                time = (
                    dep.get("time")
                    or dep.get("departure_current")
                    or dep.get("scheduledDeparture")
                    or dep.get("sched_dep")
                    or dep.get("datetime")
                    or "?"
                )
                delay = dep.get("delay", 0)

                # Format time if it is an int/timestamp, otherwise use as is
                if isinstance(time, (int, float)):
                    time = dt_util.as_local(
                        dt_util.utc_from_timestamp(int(time))
                    ).strftime("%H:%M")

                delay_str = ""
                if delay:
                    try:
                        if int(delay) > 0:
                            delay_str = f" +{delay}"
                    except (ValueError, TypeError) as err:
                        _LOGGER.debug(
                            "Ignoring invalid delay value %r in text view: %s: %s",
                            delay,
                            type(err).__name__,
                            err,
                        )

                class SafeDict(dict):
                    def __missing__(self, key: Any) -> Any:
                        return "{" + str(key) + "}"

                format_dict = {
                    "line": line,
                    "destination": destination,
                    "platform": platform,
                    "time": time,
                    "delay": delay if delay else "",
                    "delay_str": delay_str,
                }

                template = self.config_entry.options.get(
                    CONF_TEXT_VIEW_TEMPLATE, DEFAULT_TEXT_VIEW_TEMPLATE
                )

                try:
                    text = template.format_map(SafeDict(format_dict))
                except Exception as e:  # noqa: BLE001
                    _LOGGER.warning(
                        "Failed to format next_departures_text: %s: %s",
                        type(e).__name__,
                        e,
                    )
                    text = f"{line} -> {destination} (Pl {platform}): {time}{delay_str}"

                next_departures_text.append(text)
            attributes["next_departures_text"] = next_departures_text

        return attributes

    async def async_update(self) -> None:
        _LOGGER.debug("Sensor update triggered but not forcing refresh.")

    async def async_added_to_hass(self) -> None:
        _LOGGER.debug(
            "Sensor added to Home Assistant for station: %s, via_stations: %s",
            self.station,
            self.via_stations,
        )
        self.async_on_remove(
            self.coordinator.async_add_listener(self.async_write_ha_state)
        )
        _LOGGER.debug(
            "Listener attached for station: %s, via_stations: %s",
            self.station,
            self.via_stations,
        )


from .sensor_extra import (  # noqa: E402,F401
    DBInfoScreenLeaveNowSensor,
    DBInfoScreenPunctualitySensor,
    DBInfoScreenWatchdogSensor,
    async_setup_entry,
)
