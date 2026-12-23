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

from .coordinator import DBInfoScreenCoordinator  # noqa: E402,F401
