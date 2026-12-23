"""
Home Assistant integration for Deutsche Bahn (DB) information screens.

This module provides the core logic and coordinator for fetching train departure
information from the Deutsche Bahn (DBF) API and regional providers.
"""

import asyncio
import copy
import json
import logging
import os
import re
from datetime import UTC, datetime, timedelta
from typing import Any
from urllib.parse import quote, urlencode, urlparse

import homeassistant.helpers.config_validation as cv

try:
    import probatio as vol
except ImportError:
    import voluptuous as vol  # type: ignore[no-redef]
from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.network import get_url
from homeassistant.helpers.update_coordinator import (
    DataUpdateCoordinator,
    UpdateFailed,
)
from homeassistant.util import dt as dt_util

from . import repairs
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
    CONF_SERVER_TYPE,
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
    SERVER_TYPE_CUSTOM,
    SERVER_TYPE_FASERF,
    SERVER_TYPE_OFFICIAL,
    SERVER_URL_FASERF,
    SERVER_URL_OFFICIAL,
    TRAIN_TYPE_MAPPING,
    normalize_data_source,
)
from .utils import (
    normalize_whitespace,
    parse_datetime_flexible,
    prune_response_cache,
    simple_serializer,
)

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

# Key: URL, Value: (Timestamp, Data)
RESPONSE_CACHE: dict[str, Any] = {}
CACHE_TTL = timedelta(seconds=55)


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    """Set up the DB Infoscreen integration."""
    hass.data.setdefault(DOMAIN, {})
    hass.data[DOMAIN].setdefault("setup_lock", asyncio.Lock())

    # Register Lovelace Strategies
    # Note: These are consumed by the frontend; we only ensure the module is importable
    try:
        from .lovelace import (  # noqa: F401
            DBInfoscreenDashboardStrategy,
            DBInfoscreenViewStrategy,
        )
    except ImportError:
        _LOGGER.debug(
            "Could not import Lovelace strategies (this is normal if not using Lovelace)"
        )

    # Register Custom Card (Static Path)
    # This allows users to add the card via /db_infoscreen/card.js
    card_path = os.path.join(os.path.dirname(__file__), "www", "db-infoscreen-card.js")
    if await hass.async_add_executor_job(os.path.exists, card_path):
        from homeassistant.components.frontend import add_extra_js_url
        from homeassistant.components.http import StaticPathConfig

        await hass.http.async_register_static_paths(
            [StaticPathConfig("/db_infoscreen/card.js", card_path, False)]
        )
        _LOGGER.debug("Registered static path for DB Infoscreen Card")
        add_extra_js_url(hass, "/db_infoscreen/card.js")
        hass.data[DOMAIN]["extra_js_registered"] = True

    return True


async def async_setup_entry(
    hass: HomeAssistant, config_entry: config_entries.ConfigEntry
) -> Any:
    """
    Set up DB Infoscreen from a config entry.

    Initializes the data coordinator, registers services (watch_train, track_connection),
    and sets up the platforms (sensor, calendar, binary_sensor).
    """
    hass.data.setdefault(DOMAIN, {})

    # Set up the coordinator without blocking HA startup on slow network retries
    coordinator = DBInfoScreenCoordinator(hass, config_entry)

    hass.data[DOMAIN][config_entry.entry_id] = coordinator

    # Set up all platforms: sensor, calendar, binary_sensor
    await hass.config_entries.async_forward_entry_setups(
        config_entry, ["sensor", "calendar", "binary_sensor"]
    )

    config_entry.async_create_background_task(
        hass,
        coordinator.async_refresh(),
        f"{DOMAIN}_first_refresh_{config_entry.entry_id}",
    )

    # Add an update listener for options
    config_entry.async_on_unload(config_entry.add_update_listener(update_listener))

    if not hass.services.has_service(DOMAIN, "watch_train"):

        async def async_watch_train(service_call: Any) -> None:
            """Handle the watch_train service call."""
            train_id = service_call.data["train_id"]
            notify_service = service_call.data["notify_service"]

            # Broadcast to all coordinators
            for coord in hass.data[DOMAIN].values():
                if isinstance(coord, DBInfoScreenCoordinator):
                    coord.watched_trips[train_id] = {
                        "notify_service": notify_service,
                        "delay_threshold": service_call.data.get("delay_threshold", 5),
                        "notify_on_platform_change": service_call.data.get(
                            "notify_on_platform_change", True
                        ),
                        "notify_on_cancellation": service_call.data.get(
                            "notify_on_cancellation", True
                        ),
                        "last_notified_delay": -1,
                        "last_notified_platform": None,
                        "last_notified_cancellation": False,
                    }
            _LOGGER.debug("Trip %s added to all Watchlists", train_id)

        hass.services.async_register(
            DOMAIN,
            "watch_train",
            async_watch_train,
            schema=vol.Schema(
                {
                    vol.Required("train_id"): cv.string,
                    vol.Required("notify_service"): cv.string,
                    vol.Optional("delay_threshold", default=5): cv.positive_int,
                    vol.Optional("notify_on_platform_change", default=True): cv.boolean,
                    vol.Optional("notify_on_cancellation", default=True): cv.boolean,
                }
            ),
        )

    if not hass.services.has_service(DOMAIN, "track_connection"):

        async def async_track_connection(service_call: Any) -> None:
            """Handle the track_connection service call."""
            my_train_id = service_call.data["my_train_id"]
            change_station = service_call.data["change_station"]
            next_train_id = service_call.data["next_train_id"]

            for coord in hass.data[DOMAIN].values():
                if isinstance(coord, DBInfoScreenCoordinator):
                    coord.tracked_connections[my_train_id] = {
                        "change_station": change_station,
                        "next_train_id": next_train_id,
                    }
            _LOGGER.debug(
                "Connection %s -> %s tracked in all coordinators",
                my_train_id,
                next_train_id,
            )

        hass.services.async_register(
            DOMAIN,
            "track_connection",
            async_track_connection,
            schema=vol.Schema(
                {
                    vol.Required("my_train_id"): cv.string,
                    vol.Required("change_station"): cv.string,
                    vol.Required("next_train_id"): cv.string,
                }
            ),
        )

    if not hass.services.has_service(DOMAIN, "refresh_departures"):

        async def async_refresh_departures(service_call: Any) -> None:
            """Handle the refresh_departures service call."""
            for coord in hass.data[DOMAIN].values():
                if isinstance(coord, DBInfoScreenCoordinator):
                    await coord.async_refresh()
            _LOGGER.debug("Manual refresh triggered for all coordinators")

        hass.services.async_register(
            DOMAIN,
            "refresh_departures",
            async_refresh_departures,
        )

    if not hass.services.has_service(DOMAIN, "set_offset"):

        async def async_set_offset(service_call: Any) -> None:
            """Handle the set_offset service call to dynamically adjust time offset."""
            target_station = normalize_whitespace(service_call.data.get("station"))
            new_offset = service_call.data.get("offset", "00:00")

            # Resolve entities/devices to entry IDs
            target_entry_ids = set()
            if "entity_id" in service_call.data:
                ent_reg = er.async_get(hass)
                for entity_id in service_call.data["entity_id"]:
                    if (
                        ent_entry := ent_reg.async_get(entity_id)
                    ) and ent_entry.platform == DOMAIN:
                        target_entry_ids.add(ent_entry.config_entry_id)
            if "device_id" in service_call.data:
                dev_reg = dr.async_get(hass)
                for device_id in service_call.data["device_id"]:
                    if device := dev_reg.async_get(device_id):
                        target_entry_ids.update(device.config_entries)

            for coord in hass.data[DOMAIN].values():
                if isinstance(coord, DBInfoScreenCoordinator):
                    if (target_station or target_entry_ids) and not (
                        (
                            target_station
                            and str(coord.station).lower()
                            == str(target_station).lower()
                        )
                        or (
                            coord.config_entry
                            and coord.config_entry.entry_id in target_entry_ids
                        )
                    ):
                        continue

                    new_seconds = coord.convert_offset_to_seconds(new_offset)
                    coord.offset = new_seconds
                    _LOGGER.info(
                        "Updating offset for station %s to %s (%d seconds)",
                        coord.station,
                        new_offset,
                        new_seconds,
                    )
                    await coord.async_refresh()

        hass.services.async_register(
            DOMAIN,
            "set_offset",
            async_set_offset,
            schema=vol.Schema(
                {
                    vol.Optional("station"): cv.string,
                    vol.Optional("entity_id"): cv.entity_ids,
                    vol.Optional("device_id"): vol.All(cv.ensure_list, [cv.string]),
                    vol.Required("offset"): cv.string,
                }
            ),
        )

    if not hass.services.has_service(DOMAIN, "set_paused"):

        async def async_set_paused(service_call: Any) -> None:
            """Handle the set_paused service call to toggle periodic updates."""
            target_station = normalize_whitespace(service_call.data.get("station"))
            paused = service_call.data["paused"]

            # Resolve entities/devices to entry IDs
            target_entry_ids = set()
            if "entity_id" in service_call.data:
                ent_reg = er.async_get(hass)
                for entity_id in service_call.data["entity_id"]:
                    if (
                        ent_entry := ent_reg.async_get(entity_id)
                    ) and ent_entry.platform == DOMAIN:
                        target_entry_ids.add(ent_entry.config_entry_id)
            if "device_id" in service_call.data:
                dev_reg = dr.async_get(hass)
                for device_id in service_call.data["device_id"]:
                    if device := dev_reg.async_get(device_id):
                        target_entry_ids.update(device.config_entries)

            for entry in hass.config_entries.async_entries(DOMAIN):
                coordinator = hass.data[DOMAIN].get(entry.entry_id)
                if not coordinator:
                    continue

                if (target_station or target_entry_ids) and not (
                    (
                        target_station
                        and str(coordinator.station).lower()
                        == str(target_station).lower()
                    )
                    or (entry and entry.entry_id in target_entry_ids)
                ):
                    continue

                # Merge new paused state into existing options
                new_options = {**entry.options, CONF_PAUSED: paused}
                hass.config_entries.async_update_entry(entry, options=new_options)
                _LOGGER.info(
                    "Setting paused state for station %s to %s",
                    coordinator.station,
                    paused,
                )

        hass.services.async_register(
            DOMAIN,
            "set_paused",
            async_set_paused,
            schema=vol.Schema(
                {
                    vol.Optional("station"): cv.string,
                    vol.Optional("entity_id"): cv.entity_ids,
                    vol.Optional("device_id"): vol.All(cv.ensure_list, [cv.string]),
                    vol.Required("paused"): cv.boolean,
                }
            ),
        )

    return True


async def async_migrate_entry(
    hass: HomeAssistant, config_entry: config_entries.ConfigEntry
) -> Any:
    """Migrate old entry from version 1 to 2."""
    _LOGGER.info("Migrating from version %s", config_entry.version)

    if config_entry.version == 1:
        new_data = {**config_entry.data}
        new_options = {**config_entry.options}

        def migrate_dict(d: dict[str, Any]) -> None:
            if CONF_SERVER_URL not in d:
                # Use custom_api_url if it exists, otherwise use official
                url = d.get("custom_api_url")
                if not url:
                    url = SERVER_URL_OFFICIAL

                # Check if it looks like faserf or official
                if url == SERVER_URL_OFFICIAL:
                    d[CONF_SERVER_TYPE] = SERVER_TYPE_OFFICIAL
                elif url == SERVER_URL_FASERF:
                    d[CONF_SERVER_TYPE] = SERVER_TYPE_FASERF
                else:
                    d[CONF_SERVER_TYPE] = SERVER_TYPE_CUSTOM

                d[CONF_SERVER_URL] = url

            if CONF_DATA_SOURCE in d:
                d[CONF_DATA_SOURCE] = normalize_data_source(d[CONF_DATA_SOURCE])

            # Clean up old key
            d.pop("custom_api_url", None)

        migrate_dict(new_data)
        migrate_dict(new_options)

        hass.config_entries.async_update_entry(
            config_entry, data=new_data, options=new_options, version=2
        )

    _LOGGER.info("Migration to version %s successful", config_entry.version)
    return True


async def async_unload_entry(
    hass: HomeAssistant, config_entry: config_entries.ConfigEntry
) -> Any:
    """
    Unload a config entry.

    Unloads all platforms and removes the coordinator from hass.data.
    """
    unload_ok = await hass.config_entries.async_unload_platforms(
        config_entry, ["sensor", "calendar", "binary_sensor"]
    )
    if unload_ok:
        hass.data[DOMAIN].pop(config_entry.entry_id)
    return unload_ok


async def update_listener(
    hass: HomeAssistant, config_entry: config_entries.ConfigEntry
) -> None:
    """Handle options update."""
    await hass.config_entries.async_reload(config_entry.entry_id)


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









