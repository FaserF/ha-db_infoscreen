"""Config flow for DB Infoscreen integration."""

import logging
import re
from typing import Any
import homeassistant.helpers.config_validation as cv

try:
    import probatio as vol
except ImportError:
    import voluptuous as vol  # type: ignore[no-redef]
from homeassistant import config_entries

try:
    from homeassistant.helpers.service_info.hassio import HassioServiceInfo
except ImportError:
    HassioServiceInfo = Any  # type: ignore[misc,assignment]
try:
    from homeassistant.helpers.service_info.zeroconf import ZeroconfServiceInfo
except ImportError:
    ZeroconfServiceInfo = Any  # type: ignore[misc,assignment]
from ..config_flow_base import BaseConfigFlow, BaseOptionsFlow
from ..const import (  # noqa: E402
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
    CONF_ENABLE_TEXT_VIEW,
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
    CONF_TEXT_VIEW_TEMPLATE,
    CONF_UPDATE_INTERVAL,
    CONF_VIA_STATIONS,
    CONF_VIA_STATIONS_LOGIC,
    CONF_WALK_TIME,
    DATA_SOURCE_OPTIONS,
    DEFAULT_CACHE_TTL,
    DEFAULT_CALENDAR_EVENT_DURATION,
    DEFAULT_DEDUPLICATE_KEY,
    DEFAULT_MAX_SIZE_BYTES,
    DEFAULT_NEXT_DEPARTURES,
    DEFAULT_OFFSET,
    DEFAULT_TEXT_VIEW_TEMPLATE,
    DEFAULT_UPDATE_INTERVAL,
    DOMAIN,
    IGNORED_TRAINTYPES_OPTIONS,
    MAX_SENSORS,
    SERVER_TYPE_CUSTOM,
    SERVER_TYPE_FASERF,
    SERVER_TYPE_OFFICIAL,
    SERVER_URL_FASERF,
    SERVER_URL_OFFICIAL,
    normalize_data_source,
)
from ..utils import async_get_stations, find_station_matches, normalize_whitespace

_LOGGER = logging.getLogger(__name__)
ADDON_STABLE_SLUG = "605cee21_dbf"
ADDON_EDGE_SLUG = "edfe50eb_dbf"
ADDON_DEV_SLUG = "local_dbf"
ADDON_KNOWN_SLUGS = [
    "605cee21_dbf",
    "edfe50eb_dbf",
    "c1e285b7_dbf",
    "7da084a7_dbf",
    "local_dbf",
    "dbf",
]
ADDON_NAME = "DBF (DB-Infoscreen)"
ADDON_REPOSITORY = "https://github.com/FaserF/hassio-addons"
DEFAULT_PORT = 8092
from .validation import (
    _generate_entry_title,
    _normalize_host_for_comparison,
    _urls_match_service,
    async_validate_station_on_url,
)


class OptionsFlowHandler(BaseOptionsFlow):
    """
    Handle post-setup configuration changes for DB Infoscreen.

    Organizes options into categories (General, Filter, Display, Advanced)
    for a cleaner user experience.
    """

    def __init__(self, config_entry: config_entries.ConfigEntry) -> None:
        """Initialize options flow."""
        self._config_entry = config_entry
        self._options = dict(config_entry.options)

    async def _async_save_options(self, user_input: Any = None) -> Any:
        """Update options and the entry title before saving."""
        if user_input:
            # Handle empty deduplication key by reverting to default
            if (
                CONF_DEDUPLICATE_KEY in user_input
                and not str(user_input.get(CONF_DEDUPLICATE_KEY, "")).strip()
            ):
                user_input[CONF_DEDUPLICATE_KEY] = DEFAULT_DEDUPLICATE_KEY

            # Normalize text inputs
            for key in [CONF_DIRECTION, CONF_STATION]:
                if key in user_input:
                    user_input[key] = normalize_whitespace(user_input[key])

            if CONF_PLATFORMS in user_input:
                user_input[CONF_PLATFORMS] = str(user_input[CONF_PLATFORMS]).replace(
                    " ", ""
                )

            if CONF_VIA_STATIONS in user_input:
                via_raw = user_input.get(CONF_VIA_STATIONS, "")
                if isinstance(via_raw, str):
                    user_input[CONF_VIA_STATIONS] = [
                        normalize_whitespace(s)
                        for s in re.split(r",|\|", via_raw)
                        if s.strip()
                    ]
                elif via_raw is None:
                    user_input[CONF_VIA_STATIONS] = []

            for key in [CONF_EXCLUDED_DIRECTIONS, CONF_FAVORITE_TRAINS]:
                if key in user_input:
                    val = user_input[key]
                    if isinstance(val, str):
                        user_input[key] = ", ".join(
                            [normalize_whitespace(s) for s in val.split(",")]
                        )

            self._options.update(user_input)

        # Recalculate title based on merged data and options
        merged_config = {**self._config_entry.data, **self._options}
        new_title = _generate_entry_title(merged_config)

        # Preserve the data source suffix if it was already there
        if f"({merged_config.get(CONF_DATA_SOURCE)})" in self._config_entry.title:
            new_title += f" ({merged_config.get(CONF_DATA_SOURCE)})"

        return self.async_create_entry(title=new_title, data=self._options)

    def _get_config_value(self, key: Any, default: Any = None) -> Any:
        """Get value from our updated options or fall back to config data."""
        val = self._options.get(key, self._config_entry.data.get(key, default))

        # If it's a template key and currently empty, use the default
        if (
            key in (CONF_DEDUPLICATE_KEY, CONF_TEXT_VIEW_TEMPLATE)
            and not str(val).strip()
        ):
            return default

        # Infer server type if missing or default (for backward compatibility)
        if key == CONF_SERVER_TYPE and (not val or val == SERVER_TYPE_CUSTOM):
            url = self._get_config_value(CONF_SERVER_URL, "")
            if url == SERVER_URL_OFFICIAL:
                return SERVER_TYPE_OFFICIAL
            if url == SERVER_URL_FASERF:
                return SERVER_TYPE_FASERF

        return val

    async def async_step_init(self, user_input: Any = None) -> Any:
        """
        Handle the options flow menu.

        Displays a list of configuration categories for the user to select.
        """
        return self.async_show_menu(
            step_id="init",
            menu_options=[
                "general_options",
                "server_options",
                "filter_options",
                "display_options",
                "advanced_options",
                "finish",
            ],
        )

    async def async_step_general_options(self, user_input: Any = None) -> Any:
        """Handle general options."""
        if user_input is not None:
            return await self._async_save_options(user_input)

        return self.async_show_form(
            step_id="general_options",
            data_schema=vol.Schema(
                {
                    vol.Optional(
                        CONF_NEXT_DEPARTURES,
                        default=self._get_config_value(
                            CONF_NEXT_DEPARTURES, DEFAULT_NEXT_DEPARTURES
                        ),
                    ): cv.positive_int,
                    vol.Optional(
                        CONF_UPDATE_INTERVAL,
                        default=self._get_config_value(
                            CONF_UPDATE_INTERVAL, DEFAULT_UPDATE_INTERVAL
                        ),
                    ): cv.positive_int,
                    vol.Optional(
                        CONF_CACHE_TTL,
                        default=self._get_config_value(
                            CONF_CACHE_TTL, DEFAULT_CACHE_TTL
                        ),
                    ): cv.positive_int,
                    vol.Optional(
                        CONF_OFFSET,
                        default=self._get_config_value(CONF_OFFSET, DEFAULT_OFFSET),
                    ): cv.string,
                    vol.Optional(
                        CONF_PAUSED,
                        default=self._get_config_value(CONF_PAUSED, False),
                    ): cv.boolean,
                    vol.Optional(
                        CONF_WALK_TIME,
                        default=self._get_config_value(CONF_WALK_TIME, 0),
                    ): cv.positive_int,
                    vol.Optional(
                        CONF_CALENDAR_EVENT_DURATION,
                        default=self._get_config_value(
                            CONF_CALENDAR_EVENT_DURATION,
                            DEFAULT_CALENDAR_EVENT_DURATION,
                        ),
                    ): cv.positive_int,
                    vol.Optional(
                        CONF_CALENDAR_ONLY_FAVORITES,
                        default=self._get_config_value(
                            CONF_CALENDAR_ONLY_FAVORITES, False
                        ),
                    ): cv.boolean,
                    vol.Optional(
                        CONF_CALENDAR_ONLY_DELAYED,
                        default=self._get_config_value(
                            CONF_CALENDAR_ONLY_DELAYED, False
                        ),
                    ): cv.boolean,
                }
            ),
        )

    async def async_step_server_options(self, user_input: Any = None) -> Any:
        """Handle server configuration options."""
        errors = {}
        if user_input is not None:
            server_type = user_input.get(CONF_SERVER_TYPE)
            url = ""

            if server_type == SERVER_TYPE_OFFICIAL:
                url = SERVER_URL_OFFICIAL
            elif server_type == SERVER_TYPE_FASERF:
                url = SERVER_URL_FASERF
            else:
                url = user_input.get(CONF_SERVER_URL, "")

            # Ensure URL has protocol
            if url and not url.startswith(("http://", "https://")):
                url = f"https://{url}"

            # Remove trailing slash
            url = url.removesuffix("/")

            if not url:
                errors[CONF_SERVER_URL] = "invalid_url"
            else:
                # Availability / Validity check
                from ..utils import async_verify_server

                valid = await async_verify_server(self.hass, url)
                if not valid:
                    if (
                        server_type == SERVER_TYPE_OFFICIAL
                        or "finalrewind" in url.lower()
                    ):
                        errors["base"] = "cannot_connect_official"
                    elif (
                        server_type == SERVER_TYPE_FASERF or "fabiseitz" in url.lower()
                    ):
                        errors["base"] = "cannot_connect_faserf"
                    else:
                        errors["base"] = "cannot_connect"
                else:
                    # Validate that the configured station is reachable on the new server URL
                    station_raw = self._get_config_value(CONF_STATION)
                    ds_raw = self._get_config_value(CONF_DATA_SOURCE, "IRIS-TTS")
                    data_source = normalize_data_source(ds_raw)

                    validation_result = await async_validate_station_on_url(
                        self.hass, url, station_raw, data_source
                    )
                    if not validation_result["valid"]:
                        errors["base"] = "station_invalid"
                        return self.async_show_form(
                            step_id="server_options",
                            data_schema=vol.Schema(
                                {
                                    vol.Required(
                                        CONF_SERVER_TYPE,
                                        default=server_type,
                                    ): vol.In(
                                        [
                                            SERVER_TYPE_CUSTOM,
                                            SERVER_TYPE_OFFICIAL,
                                            SERVER_TYPE_FASERF,
                                        ]
                                    ),
                                    vol.Optional(
                                        CONF_SERVER_URL,
                                        default=url,
                                    ): cv.string,
                                }
                            ),
                            errors={"base": "station_invalid"},
                            description_placeholders={
                                "error_detail": validation_result["error"]
                            },
                        )
                    else:
                        # Update options
                        user_input[CONF_SERVER_URL] = url
                        return await self._async_save_options(user_input)

        return self.async_show_form(
            step_id="server_options",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_SERVER_TYPE,
                        default=self._get_config_value(
                            CONF_SERVER_TYPE, SERVER_TYPE_CUSTOM
                        ),
                    ): vol.In(
                        [SERVER_TYPE_CUSTOM, SERVER_TYPE_OFFICIAL, SERVER_TYPE_FASERF]
                    ),
                    vol.Optional(
                        CONF_SERVER_URL,
                        default=self._get_config_value(CONF_SERVER_URL, ""),
                    ): cv.string,
                }
            ),
            errors=errors,
        )

    async def async_step_filter_options(self, user_input: Any = None) -> Any:
        """Handle filter options."""
        if user_input is not None:
            # Process via_stations from string to list if necessary
            if CONF_VIA_STATIONS in user_input:
                via_raw = user_input.get(CONF_VIA_STATIONS, "")
                if isinstance(via_raw, str):
                    user_input[CONF_VIA_STATIONS] = [
                        s.strip() for s in re.split(r",|\|", via_raw) if s.strip()
                    ]
                elif isinstance(via_raw, list):
                    user_input[CONF_VIA_STATIONS] = [
                        s.strip() for s in via_raw if isinstance(s, str) and s.strip()
                    ]
                elif via_raw is None:
                    user_input[CONF_VIA_STATIONS] = []
            return await self._async_save_options(user_input)

        # Get via_stations list and join for display
        via_stations_list = self._get_config_value(CONF_VIA_STATIONS, [])
        if isinstance(via_stations_list, str):
            via_stations_list = [
                s.strip() for s in re.split(r",|\|", via_stations_list) if s.strip()
            ]
        elif not isinstance(via_stations_list, list):
            via_stations_list = []
        via_stations_str = ", ".join(via_stations_list)

        # Get ignored train types (must be a list for multi_select)
        ignored_types = self._get_config_value(CONF_IGNORED_TRAINTYPES, [])
        if isinstance(ignored_types, str):
            ignored_types = [t.strip() for t in ignored_types.split(",") if t.strip()]

        schema = vol.Schema(
            {
                vol.Optional(CONF_PLATFORMS): cv.string,
                vol.Optional(CONF_VIA_STATIONS): cv.string,
                vol.Optional(CONF_VIA_STATIONS_LOGIC): vol.In(["OR", "AND"]),
                vol.Optional(CONF_DIRECTION): cv.string,
                vol.Optional(CONF_EXCLUDED_DIRECTIONS): cv.string,
                vol.Optional(CONF_IGNORED_TRAINTYPES): cv.multi_select(
                    IGNORED_TRAINTYPES_OPTIONS
                ),
                vol.Optional(CONF_EXCLUDE_CANCELLED): cv.boolean,
                vol.Optional(CONF_FAVORITE_TRAINS): cv.string,
            }
        )

        return self.async_show_form(
            step_id="filter_options",
            data_schema=self.add_suggested_values_to_schema(
                schema,
                {
                    CONF_PLATFORMS: self._get_config_value(CONF_PLATFORMS, ""),
                    CONF_VIA_STATIONS: via_stations_str,
                    CONF_VIA_STATIONS_LOGIC: self._get_config_value(
                        CONF_VIA_STATIONS_LOGIC, "OR"
                    ),
                    CONF_DIRECTION: self._get_config_value(CONF_DIRECTION, ""),
                    CONF_EXCLUDED_DIRECTIONS: self._get_config_value(
                        CONF_EXCLUDED_DIRECTIONS, ""
                    ),
                    CONF_IGNORED_TRAINTYPES: ignored_types,
                    CONF_EXCLUDE_CANCELLED: self._get_config_value(
                        CONF_EXCLUDE_CANCELLED, False
                    ),
                    CONF_FAVORITE_TRAINS: self._get_config_value(
                        CONF_FAVORITE_TRAINS, ""
                    ),
                },
            ),
        )

    async def async_step_display_options(self, user_input: Any = None) -> Any:
        """Handle display options."""
        if user_input is not None:
            return await self._async_save_options(user_input)

        return self.async_show_form(
            step_id="display_options",
            data_schema=vol.Schema(
                {
                    vol.Optional(
                        CONF_DETAILED,
                        default=self._get_config_value(CONF_DETAILED, False),
                    ): cv.boolean,
                    vol.Optional(
                        CONF_ENABLE_TEXT_VIEW,
                        default=self._get_config_value(CONF_ENABLE_TEXT_VIEW, False),
                    ): cv.boolean,
                    vol.Optional(
                        CONF_TEXT_VIEW_TEMPLATE,
                        default=self._get_config_value(
                            CONF_TEXT_VIEW_TEMPLATE, DEFAULT_TEXT_VIEW_TEMPLATE
                        ),
                    ): cv.string,
                    vol.Optional(
                        CONF_ADMODE,
                        default=self._get_config_value(
                            CONF_ADMODE, "preferred departure"
                        ),
                    ): vol.In(["preferred departure", "arrival", "departure"]),
                    vol.Optional(
                        CONF_HIDE_LOW_DELAY,
                        default=self._get_config_value(CONF_HIDE_LOW_DELAY, False),
                    ): cv.boolean,
                    vol.Optional(
                        CONF_SHOW_OCCUPANCY,
                        default=self._get_config_value(CONF_SHOW_OCCUPANCY, False),
                    ): cv.boolean,
                }
            ),
        )

    async def async_step_advanced_options(self, user_input: Any = None) -> Any:
        """Handle advanced options."""
        errors = {}
        if user_input is not None:
            new_data_source = user_input.get(CONF_DATA_SOURCE)
            if new_data_source:
                station_raw = self._get_config_value(CONF_STATION)
                url = self._get_config_value(CONF_SERVER_URL, "")
                data_source = normalize_data_source(new_data_source)

                validation_result = await async_validate_station_on_url(
                    self.hass, url, station_raw, data_source
                )
                if not validation_result["valid"]:
                    errors["base"] = "station_invalid"
                    return self.async_show_form(
                        step_id="advanced_options",
                        data_schema=vol.Schema(
                            {
                                vol.Optional(
                                    CONF_DEDUPLICATE_DEPARTURES,
                                    default=user_input.get(
                                        CONF_DEDUPLICATE_DEPARTURES, False
                                    ),
                                ): cv.boolean,
                                vol.Optional(
                                    CONF_DEDUPLICATE_KEY,
                                    default=user_input.get(
                                        CONF_DEDUPLICATE_KEY, DEFAULT_DEDUPLICATE_KEY
                                    ),
                                ): cv.string,
                                vol.Optional(
                                    CONF_KEEP_ROUTE,
                                    default=user_input.get(CONF_KEEP_ROUTE, False),
                                ): cv.boolean,
                                vol.Optional(
                                    CONF_KEEP_ENDSTATION,
                                    default=user_input.get(CONF_KEEP_ENDSTATION, False),
                                ): cv.boolean,
                                vol.Optional(
                                    CONF_DROP_LATE_TRAINS,
                                    default=user_input.get(
                                        CONF_DROP_LATE_TRAINS, False
                                    ),
                                ): cv.boolean,
                                vol.Optional(
                                    CONF_PAST_60_MINUTES,
                                    default=user_input.get(CONF_PAST_60_MINUTES, False),
                                ): cv.boolean,
                                vol.Optional(
                                    CONF_DATA_SOURCE,
                                    default=new_data_source,
                                ): vol.In(DATA_SOURCE_OPTIONS),
                                vol.Optional(
                                    CONF_MAX_SIZE_BYTES,
                                    default=user_input.get(
                                        CONF_MAX_SIZE_BYTES, DEFAULT_MAX_SIZE_BYTES
                                    ),
                                ): cv.positive_int,
                            }
                        ),
                        errors={"base": "station_invalid"},
                        description_placeholders={
                            "error_detail": validation_result["error"]
                        },
                    )
            return await self._async_save_options(user_input)

        return self.async_show_form(
            step_id="advanced_options",
            data_schema=vol.Schema(
                {
                    vol.Optional(
                        CONF_DEDUPLICATE_DEPARTURES,
                        default=self._get_config_value(
                            CONF_DEDUPLICATE_DEPARTURES, False
                        ),
                    ): cv.boolean,
                    vol.Optional(
                        CONF_DEDUPLICATE_KEY,
                        default=self._get_config_value(
                            CONF_DEDUPLICATE_KEY, DEFAULT_DEDUPLICATE_KEY
                        ),
                    ): cv.string,
                    vol.Optional(
                        CONF_KEEP_ROUTE,
                        default=self._get_config_value(CONF_KEEP_ROUTE, False),
                    ): cv.boolean,
                    vol.Optional(
                        CONF_KEEP_ENDSTATION,
                        default=self._get_config_value(CONF_KEEP_ENDSTATION, False),
                    ): cv.boolean,
                    vol.Optional(
                        CONF_DROP_LATE_TRAINS,
                        default=self._get_config_value(CONF_DROP_LATE_TRAINS, False),
                    ): cv.boolean,
                    vol.Optional(
                        CONF_PAST_60_MINUTES,
                        default=self._get_config_value(CONF_PAST_60_MINUTES, False),
                    ): cv.boolean,
                    vol.Optional(
                        CONF_DATA_SOURCE,
                        default=self._get_config_value(CONF_DATA_SOURCE, "IRIS-TTS"),
                    ): vol.In(DATA_SOURCE_OPTIONS),
                    vol.Optional(
                        CONF_MAX_SIZE_BYTES,
                        default=self._get_config_value(
                            CONF_MAX_SIZE_BYTES, DEFAULT_MAX_SIZE_BYTES
                        ),
                    ): cv.positive_int,
                }
            ),
            errors=errors,
        )

    async def async_step_finish(self, user_input: Any = None) -> Any:
        """Finish and save the options."""
        return await self._async_save_options()
