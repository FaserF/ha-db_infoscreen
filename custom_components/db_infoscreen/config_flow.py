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

from .config_flow_base import BaseConfigFlow, BaseOptionsFlow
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
from .utils import async_get_stations, find_station_matches, normalize_whitespace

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


from .flows.discovery import ConfigFlowDiscoveryMixin
from .flows.extra_steps import ConfigFlowExtraMixin
from .flows.options import OptionsFlowHandler  # noqa: F401
from .flows.validation import (
    _generate_entry_title,
    _normalize_host_for_comparison,
    _urls_match_service,
    async_validate_station_on_url,
)


class ConfigFlow(
    ConfigFlowDiscoveryMixin, ConfigFlowExtraMixin, BaseConfigFlow, domain=DOMAIN
):  # type: ignore[call-arg]
    """
    Handle the initial configuration and setup wizard for DB Infoscreen.

    This class manages the multi-step process:
    1. Server selection (user step)
    2. Station search (station_search step)
    3. Station selection/resolve (choose step)
    4. Basic configuration (details step)
    5. Advanced configuration (advanced step)
    6. Manual entry/Data source selection (manual_config step)
    """

    VERSION = 2

    def __init__(self) -> None:
        """Initialize the config flow."""
        self.found_stations: list[str] = []
        self.selected_station: str | None = None
        self.selected_code: str | None = None
        self.no_match: bool = False
        self.is_manual_entry: bool = False
        self.basic_options: dict[str, Any] = {}
        self.server_url: str = ""
        self.server_type: str = SERVER_TYPE_CUSTOM
        self.station_query: str = ""
        self.data_source: str = "IRIS-TTS"
        self._station_map: dict[str, str] = {}
        self.discovery_info: dict[str, Any] = {}

    async def async_step_user(self, user_input: Any = None) -> Any:
        """
        Handle the first step: Server Selection.
        """
        errors = {}

        suggested_url = self.discovery_info.get(CONF_SERVER_URL, "")
        suggested_type = self.discovery_info.get(CONF_SERVER_TYPE, SERVER_TYPE_CUSTOM)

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
                # Availability check
                valid = await self._validate_server_url(url)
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
                    self.server_url = url
                    self.server_type = server_type
                    return await self.async_step_station_search()

        schema_fields: dict[Any, Any] = {
            vol.Required(CONF_SERVER_TYPE, default=suggested_type): vol.In(
                [SERVER_TYPE_CUSTOM, SERVER_TYPE_OFFICIAL, SERVER_TYPE_FASERF]
            ),
        }
        if suggested_url:
            schema_fields[vol.Optional(CONF_SERVER_URL, default=suggested_url)] = (
                cv.string
            )
        else:
            schema_fields[vol.Optional(CONF_SERVER_URL)] = cv.string

        return self.async_show_form(
            step_id="user",
            data_schema=vol.Schema(schema_fields),
            errors=errors,
        )

    async def async_step_station_search(self, user_input: Any = None) -> Any:
        """
        Handle the station search step.
        """
        errors: dict[str, Any] = {}

        if len(self.hass.config_entries.async_entries(DOMAIN)) >= MAX_SENSORS:
            errors["base"] = "max_sensors_reached"
            return self.async_show_form(
                step_id="station_search",
                data_schema=vol.Schema({}),
                errors=errors,
            )

        if user_input is not None:
            station_query = normalize_whitespace(user_input.get(CONF_STATION))
            data_source = user_input.get(CONF_DATA_SOURCE, "IRIS-TTS")

            # Save state for possible "Go Back"
            self.station_query = station_query
            self.data_source = data_source

            if station_query:
                # Reset transient state
                self.no_match = False
                self.found_stations = []
                self.selected_station = None
                self._station_map = {}

                stations = []
                if data_source == "IRIS-TTS":
                    stations = await async_get_stations(self.hass, self.server_url)
                    if not stations:
                        if (
                            self.server_type == SERVER_TYPE_OFFICIAL
                            or "finalrewind" in self.server_url.lower()
                        ):
                            errors["base"] = "cannot_connect_official"
                        elif (
                            self.server_type == SERVER_TYPE_FASERF
                            or "fabiseitz" in self.server_url.lower()
                        ):
                            errors["base"] = "cannot_connect_faserf"
                        else:
                            errors["base"] = "cannot_connect"
                    else:
                        matches = await self.hass.async_add_executor_job(
                            find_station_matches, stations, station_query
                        )
                        if not matches:
                            self.found_stations = [f"{station_query} (Manual Entry)"]
                            self.no_match = True
                            return await self.async_step_choose()
                        elif (
                            len(matches) == 1
                            and matches[0].lower() == station_query.lower()
                        ):
                            self.selected_station = f"{matches[0]} (IRIS-TTS)"
                            return await self.async_step_details()
                        else:
                            self.found_stations = [f"{m} (IRIS-TTS)" for m in matches]
                            manual_option = f"{station_query} (Manual Entry)"
                            if manual_option not in self.found_stations:
                                self.found_stations.append(manual_option)
                            return await self.async_step_choose()
                else:
                    # Non-IRIS provider: Resolve candidates from server
                    from .utils import async_get_station_candidates

                    candidates = await async_get_station_candidates(
                        self.hass, self.server_url, station_query, data_source
                    )
                    if not candidates:
                        self.found_stations = [f"{station_query} (Manual Entry)"]
                        self.no_match = True
                        # If no results and localized provider, go straight to manual entry
                        # but set a flag so it can show a warning
                        # self.selected_station = f"{station_query} (Manual Entry)"
                        # return await self.async_step_manual_config()
                        return await self.async_step_choose()

                    if (
                        len(candidates) == 1
                        and candidates[0]["name"].lower() == station_query.lower()
                    ):
                        self.selected_station = (
                            f"{candidates[0]['name']} ({data_source})"
                        )
                        self.selected_code = candidates[0]["code"]
                        # Pre-fill data source for next steps
                        self.basic_options[CONF_DATA_SOURCE] = data_source
                        return await self.async_step_details()

                    self.found_stations = []
                    for c in candidates:
                        display_name = f"{c['name']} ({data_source})"
                        self.found_stations.append(display_name)
                        self._station_map[display_name] = c["code"]

                    manual_option = f"{station_query} (Manual Entry)"
                    if manual_option not in self.found_stations:
                        self.found_stations.append(manual_option)
                    return await self.async_step_choose()

        return self.async_show_form(
            step_id="station_search",
            data_schema=vol.Schema(
                {
                    vol.Required(CONF_STATION, default=self.station_query): cv.string,
                    vol.Optional(CONF_DATA_SOURCE, default=self.data_source): vol.In(
                        DATA_SOURCE_OPTIONS
                    ),
                }
            ),
            errors=errors,
        )

    async def async_step_choose(self, user_input: Any = None) -> Any:
        """
        Handle the selection step if multiple stations or no matches were found.

        Allows the user to select from a list of matches or proceed with manual entry.
        """
        if user_input is not None and CONF_STATION in user_input:
            self.selected_station = user_input.get(CONF_STATION)
            if self.selected_station == "back":
                return await self.async_step_station_search()

            # Check if user selected manual entry
            if self.selected_station and self.selected_station.endswith(
                " (Manual Entry)"
            ):
                self.is_manual_entry = True
                return await self.async_step_manual_config()

            # Extract data source from selection if present, e.g. "Dörverden (IRIS-TTS)"
            match = re.search(r"\(([^)]+)\)$", self.selected_station)
            if match:
                self.basic_options[CONF_DATA_SOURCE] = normalize_data_source(
                    match.group(1)
                )

            # Use internal code if we have one in the map
            if self.selected_station in self._station_map:
                self.selected_code = self._station_map[self.selected_station]
            else:
                self.selected_code = None

            return await self.async_step_details()

        if self.no_match:
            return self.async_show_form(
                step_id="choose",
                data_schema=vol.Schema(
                    {
                        vol.Required(
                            CONF_STATION, default=self.found_stations[0]
                        ): vol.In(
                            {
                                "back": "← Back (Change Search / Data Source)",
                                **{s: s for s in self.found_stations},
                            }
                        )
                    }
                ),
                description_placeholders={
                    "description": "No matching stations found. If your station isn't listed, you can select 'Manual Entry' to configure it manually or go back to try a different search."
                },
                errors={"base": "no_stations_found"},
            )

        return self.async_show_form(
            step_id="choose",
            data_schema=vol.Schema(
                {
                    vol.Required(CONF_STATION, default=self.found_stations[0]): vol.In(
                        self.found_stations
                    )
                }
            ),
            description_placeholders={
                "description": "We found several stations matching your search. Please pick the correct one from the list.\n\n**Station not found?** If your station isn't listed, you can select 'Manual Entry' to configure it manually."
            },
        )
