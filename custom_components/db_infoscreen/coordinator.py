"""
Home Assistant integration for Deutsche Bahn (DB) information screens.

This module provides the core logic and coordinator for fetching train departure
information from the Deutsche Bahn (DBF) API and regional providers.
"""

import logging
import re
from datetime import datetime, timedelta
from typing import Any
from urllib.parse import quote, urlencode

import homeassistant.helpers.config_validation as cv

try:
    import probatio as vol
except ImportError:
    pass  # type: ignore[no-redef]
from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import (
    DataUpdateCoordinator,
)

from .const import (
    CONF_ADMODE,
    CONF_CACHE_TTL,
    CONF_CALENDAR_EVENT_DURATION,
    CONF_CALENDAR_ONLY_DELAYED,
    CONF_CALENDAR_ONLY_FAVORITES,
    CONF_DATA_SOURCE,
    CONF_DEDUPLICATE_DEPARTURES,
    CONF_DEDUPLICATE_KEY,
    CONF_DETAILED,
    CONF_DIRECTION,
    CONF_DROP_LATE_TRAINS,
    CONF_EXCLUDE_CANCELLED,
    CONF_EXCLUDED_DIRECTIONS,
    CONF_FAVORITE_TRAINS,
    CONF_HIDE_LOW_DELAY,
    CONF_IGNORED_TRAINTYPES,
    CONF_KEEP_ENDSTATION,
    CONF_KEEP_ROUTE,
    CONF_MAX_SIZE_BYTES,
    CONF_NEXT_DEPARTURES,
    CONF_OFFSET,
    CONF_PAST_60_MINUTES,
    CONF_PAUSED,
    CONF_PLATFORMS,
    CONF_SERVER_URL,
    CONF_SHOW_OCCUPANCY,
    CONF_STATION,
    CONF_UPDATE_INTERVAL,
    CONF_VIA_STATIONS,
    CONF_VIA_STATIONS_LOGIC,
    CONF_WALK_TIME,
    DATA_SOURCE_MAP,
    DEFAULT_CACHE_TTL,
    DEFAULT_CALENDAR_EVENT_DURATION,
    DEFAULT_DEDUPLICATE_KEY,
    DEFAULT_MAX_SIZE_BYTES,
    DEFAULT_NEXT_DEPARTURES,
    DEFAULT_OFFSET,
    DEFAULT_UPDATE_INTERVAL,
    DOMAIN,
    MIN_UPDATE_INTERVAL,
    SERVER_URL_OFFICIAL,
    normalize_data_source,
)

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

# Key: URL, Value: (Timestamp, Data)
RESPONSE_CACHE: dict[str, Any] = {}
CACHE_TTL = timedelta(seconds=55)


from .__init___part1 import _DBInfoScreenCoordinatorPart1Mixin
from .__init___part2 import _DBInfoScreenCoordinatorPart2Mixin
from .__init___part3 import _DBInfoScreenCoordinatorPart3Mixin


class DBInfoScreenCoordinator(_DBInfoScreenCoordinatorPart1Mixin, _DBInfoScreenCoordinatorPart2Mixin, _DBInfoScreenCoordinatorPart3Mixin, DataUpdateCoordinator[list[dict[str, Any]]]):
    """
    Data update coordinator for DB Infoscreen.

    Fetches data from the DBF/Regional API, processes train departures,
    handles filtering (via stations, directions, train types), and
    manages background tasks like train watching and connection tracking.
    """

    def __init__(self, hass: HomeAssistant, config_entry: config_entries.ConfigEntry):
        """Initialize coordinator state from a config entry."""
        self.config_entry = config_entry

        # Get config from data and options
        config = {**config_entry.data, **config_entry.options}

        self.station = config[CONF_STATION]
        self.next_departures = int(
            config.get(CONF_NEXT_DEPARTURES, DEFAULT_NEXT_DEPARTURES)
        )
        self.favorite_trains: list[str] = []
        fav_raw = config.get(CONF_FAVORITE_TRAINS, "")
        if isinstance(fav_raw, str) and fav_raw.strip():
            self.favorite_trains = [
                s.strip() for s in re.split(r",|\|", fav_raw) if s.strip()
            ]

        self.watched_trips: dict[str, dict[str, Any]] = {}
        self.tracked_connections: dict[str, dict[str, Any]] = {}
        self.departure_history: dict[str, Any] = {}
        self.station_messages: list[dict[str, Any]] = []
        self.raw_elevator_issues: list[str] = []
        self.hide_low_delay: bool = bool(config.get(CONF_HIDE_LOW_DELAY, False))
        self.detailed: bool = bool(config.get(CONF_DETAILED, False))
        self.past_60_minutes: bool = bool(config.get(CONF_PAST_60_MINUTES, False))
        self.data_source = normalize_data_source(
            config.get(CONF_DATA_SOURCE, "IRIS-TTS")
        )
        self.offset = self.convert_offset_to_seconds(
            str(config.get(CONF_OFFSET, DEFAULT_OFFSET))
        )
        via_raw = config.get(CONF_VIA_STATIONS, [])
        if isinstance(via_raw, str):
            self.via_stations = [
                s.strip() for s in re.split(r",|\|", via_raw) if s.strip()
            ]
        elif isinstance(via_raw, list):
            self.via_stations = [
                s.strip() for s in via_raw if isinstance(s, str) and s.strip()
            ]
        else:
            self.via_stations = []
        # Drop via stations identical to the station itself: the upstream
        # API returns HTTP 500 for e.g. Gauting.json?via=Gauting (#282),
        # and such a filter would match every departure anyway.
        _station_norm = " ".join(str(self.station).split()).casefold()
        self.via_stations = [
            s
            for s in self.via_stations
            if " ".join(s.split()).casefold() != _station_norm
        ]
        self.direction = config.get(CONF_DIRECTION, "")
        self.excluded_directions = config.get(CONF_EXCLUDED_DIRECTIONS, "")

        ignored_raw = config.get(CONF_IGNORED_TRAINTYPES, "")
        if isinstance(ignored_raw, list):
            self.ignored_train_types = ignored_raw
        else:
            self.ignored_train_types = [
                t.strip() for t in str(ignored_raw).split(",") if t.strip()
            ]

        self.drop_late_trains = config.get(CONF_DROP_LATE_TRAINS, False)
        self.keep_route = config.get(CONF_KEEP_ROUTE, False)
        self.keep_endstation = config.get(CONF_KEEP_ENDSTATION, False)
        self.deduplicate_departures = config.get(CONF_DEDUPLICATE_DEPARTURES, False)
        self.deduplicate_key = config.get(CONF_DEDUPLICATE_KEY, DEFAULT_DEDUPLICATE_KEY)
        self.exclude_cancelled = config.get(CONF_EXCLUDE_CANCELLED, False)
        self.show_occupancy = config.get(CONF_SHOW_OCCUPANCY, False)
        self.platforms = config.get(CONF_PLATFORMS, "")
        self.paused = bool(config.get(CONF_PAUSED, False))
        self.via_stations_logic = config.get(CONF_VIA_STATIONS_LOGIC, "OR")
        self.admode = config.get(CONF_ADMODE, "preferred departure")
        self.walk_time = int(config.get(CONF_WALK_TIME, 0))
        self.max_size_bytes = int(
            config.get(CONF_MAX_SIZE_BYTES, DEFAULT_MAX_SIZE_BYTES)
        )
        self.calendar_event_duration = int(
            config.get(CONF_CALENDAR_EVENT_DURATION, DEFAULT_CALENDAR_EVENT_DURATION)
        )
        self.calendar_only_favorites = bool(
            config.get(CONF_CALENDAR_ONLY_FAVORITES, False)
        )
        self.calendar_only_delayed = bool(config.get(CONF_CALENDAR_ONLY_DELAYED, False))
        self.cache_ttl = timedelta(
            seconds=int(config.get(CONF_CACHE_TTL, DEFAULT_CACHE_TTL))
        )
        raw_update_interval = config.get(CONF_UPDATE_INTERVAL, DEFAULT_UPDATE_INTERVAL)
        update_interval = int(max(raw_update_interval, MIN_UPDATE_INTERVAL))
        self._api_update_interval = update_interval * 60
        self._last_api_fetch = 0.0
        self._raw_api_data = None

        # Fixed local update interval for calculation/pruning (30 seconds)
        # If interval is 0, we disable automatic updates
        local_calc_interval = timedelta(seconds=30) if update_interval > 0 else None

        station_cleaned = " ".join(str(self.station).split())
        encoded_station = quote(station_cleaned, safe="-:,")
        if encoded_station.endswith("."):
            encoded_station = encoded_station[:-1] + "%2E"
        self._last_valid_value: list[dict[str, Any]] = []
        # Use the server URL from the config entry, fall back to official if missing
        self._base_url = config.get(CONF_SERVER_URL, SERVER_URL_OFFICIAL)
        url = f"{self._base_url}/{encoded_station}.json"

        data_source_map = DATA_SOURCE_MAP

        # Assemble Fetch URL (Generic for caching)
        fetch_params = {}
        if self.admode == "arrival":
            fetch_params["admode"] = "arr"
        elif self.admode in ["departure", "preferred departure"]:
            fetch_params["admode"] = "dep"

        # Check if the data source is in the HAFAS list
        normalized_ds = normalize_data_source(self.data_source)
        if normalized_ds == "hafas=1":
            fetch_params["hafas"] = "1"
        elif normalized_ds in data_source_map:
            key, value = data_source_map[normalized_ds].split("=")
            fetch_params[key] = value
        elif self.data_source in data_source_map:
            key, value = data_source_map[self.data_source].split("=")
            fetch_params[key] = value
        elif "=" in str(self.data_source):
            # Support raw strings like "efa=AVV" directly
            try:
                key, value = str(self.data_source).split("=", 1)
                fetch_params[key] = value
            except ValueError:
                pass

        if self.detailed:
            fetch_params["detailed"] = "1"
            fetch_params["wagonorder"] = "1"
        if self.past_60_minutes:
            fetch_params["past"] = "1"

        if self.platforms:
            fetch_params["platforms"] = self.platforms
        if len(self.via_stations) == 1:
            fetch_params["via"] = self.via_stations[0].strip()

        fetch_query = urlencode(fetch_params, quote_via=quote)
        self.fetch_url = f"{url}?{fetch_query}" if fetch_query else url

        # Assemble User API URL (Specific for metadata/web links)
        user_params = fetch_params.copy()
        if self.hide_low_delay:
            user_params["hidelowdelay"] = "1"

        user_query = urlencode(user_params, quote_via=quote)
        self.api_url = f"{url}?{user_query}" if user_query else url

        # Determine filtering strategy and logic
        self.via_stations_logic = str(config.get(CONF_VIA_STATIONS_LOGIC, "OR")).upper()

        # Track if any filtering was already done by the server for backward compatibility
        self._via_filtered_server_side = "via" in fetch_params
        self._platforms_filtered_server_side = "platforms" in fetch_params

        super().__init__(
            hass,
            _LOGGER,
            name=f"DB-Infoscreen {self.station}",
            update_interval=local_calc_interval,
        )
        self.config_entry = config_entry
        self._consecutive_errors = 0
        self._last_error_message: str | None = None
        self._last_successful_update: datetime | None = None
        self._stale_issue_raised = False
        self.server_version: str | None = None
        _LOGGER.debug(
            "Coordinator initialized for station %s with update interval %d minutes",
            self.station,
            update_interval,
        )









