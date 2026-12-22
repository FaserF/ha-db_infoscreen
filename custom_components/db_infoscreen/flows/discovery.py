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
from ..const import (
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


class ConfigFlowDiscoveryMixin:
    async def async_step_details(self, user_input: Any = None) -> Any:
        """
        Handle the configuration details step for verified stations.

        Prompts for common settings like update interval and whether to
        proceed to advanced options.
        """
        errors: dict[str, Any] = {}

        if user_input is not None:
            # Save basic options to temporary state
            self.basic_options = user_input

            if user_input.get("advanced"):
                return await self.async_step_advanced()

            # Combine basic options with defaults for entry creation
            entry_data = {CONF_STATION: self.selected_station, **user_input}
            # Remove the virtual "advanced" flag
            entry_data.pop("advanced", None)

            # Check MAX_SENSORS
            if len(self.hass.config_entries.async_entries(DOMAIN)) >= MAX_SENSORS:
                errors["base"] = "max_sensors_reached"
                return self.async_show_form(
                    step_id="details",
                    data_schema=self.details_schema(basic=True),
                    errors=errors,
                    description_placeholders={"station": str(self.selected_station)},
                )

            return await self._async_create_db_entry(entry_data)

        return self.async_show_form(
            step_id="details",
            data_schema=self.details_schema(basic=True),
            errors=errors,
            description_placeholders={"station": str(self.selected_station)},
        )

    async def async_step_manual_config(self, user_input: Any = None) -> Any:
        """
        Handle configuration for manually entered (non-IRIS) stations.

        Prompts for a data source (e.g., ÖBB, SBB) and configuration for
        stations not found in the standard IRIS list.
        """
        errors: dict[str, Any] = {}

        if user_input is not None:
            # Combine with station for entry creation
            entry_data = {CONF_STATION: self.selected_station, **user_input}

            # Check MAX_SENSORS
            if len(self.hass.config_entries.async_entries(DOMAIN)) >= MAX_SENSORS:
                errors["base"] = "max_sensors_reached"
                return self.async_show_form(
                    step_id="manual_config",
                    data_schema=self._manual_config_schema(),
                    errors=errors,
                    description_placeholders={"station": str(self.selected_station)},
                )

            # Validate station before saving
            validation_result = await self._validate_station(
                str(entry_data.get(CONF_STATION, "")),
                normalize_data_source(
                    str(entry_data.get(CONF_DATA_SOURCE, "IRIS-TTS"))
                ),
            )
            if not validation_result["valid"]:
                errors["base"] = (
                    "station_ambiguous"
                    if validation_result.get("ambiguous")
                    else "station_invalid"
                )
                return self.async_show_form(
                    step_id="manual_config",
                    data_schema=self._manual_config_schema(),
                    errors=errors,
                    description_placeholders={
                        "station": str(self.selected_station),
                        "error_detail": validation_result["error"],
                    },
                )

            return await self._async_create_db_entry(entry_data)

        return self.async_show_form(
            step_id="manual_config",
            data_schema=self._manual_config_schema(),
            errors=errors,
            description_placeholders={"station": str(self.selected_station)},
        )

    def _manual_config_schema(self) -> Any:
        """Schema for manual entry configuration with Data Source prominent."""
        return vol.Schema(
            {
                vol.Optional(CONF_DATA_SOURCE, default=self.data_source): vol.In(
                    DATA_SOURCE_OPTIONS
                ),
                vol.Optional(
                    CONF_NEXT_DEPARTURES, default=DEFAULT_NEXT_DEPARTURES
                ): cv.positive_int,
                vol.Optional(
                    CONF_UPDATE_INTERVAL, default=DEFAULT_UPDATE_INTERVAL
                ): cv.positive_int,
                vol.Optional(CONF_PLATFORMS, default=""): cv.string,
                vol.Optional(CONF_VIA_STATIONS, default=""): cv.string,
                vol.Optional(CONF_VIA_STATIONS_LOGIC, default="OR"): vol.In(
                    ["OR", "AND"]
                ),
            }
        )

    async def async_step_advanced(self, user_input: Any = None) -> Any:
        """
        Handle advanced configuration options.

        Prompts for filters like train types, route keeping, and custom API URLs.
        """
        errors: dict[str, Any] = {}

        if user_input is not None:
            # Combine all options
            entry_data = {
                CONF_STATION: self.selected_station,
                **self.basic_options,
                **user_input,
            }
            entry_data.pop("advanced", None)

            # Check MAX_SENSORS
            if len(self.hass.config_entries.async_entries(DOMAIN)) >= MAX_SENSORS:
                errors["base"] = "max_sensors_reached"
                return self.async_show_form(
                    step_id="advanced",
                    data_schema=self.details_schema(basic=False),
                    errors=errors,
                    description_placeholders={"station": str(self.selected_station)},
                )

            return await self._async_create_db_entry(entry_data)

        return self.async_show_form(
            step_id="advanced",
            data_schema=self.details_schema(basic=False),
            errors=errors,
            description_placeholders={"station": str(self.selected_station)},
        )

    async def _async_create_db_entry(self, user_input: Any) -> Any:
        """
        Finalize the entry creation and save to Home Assistant.
        """
        # Add server URL to data
        user_input[CONF_SERVER_URL] = self.server_url

        # Retrieve the station name/ID. In the details step, it's not in user_input,
        # so we fall back to self.selected_station (what was chosen in Search/Choose step)
        station_id = user_input.get(CONF_STATION) or self.selected_station or ""

        # Remove any provider suffix if present, e.g. "Dörverden (IRIS-TTS)" or "Ferbitzer Weg (BVG)"
        display_name = re.sub(r"\s+\([^)]+\)$", "", str(station_id)).strip()

        # Use the internal code if it was resolved during search
        if hasattr(self, "selected_code") and self.selected_code:
            user_input[CONF_STATION] = self.selected_code
        else:
            user_input[CONF_STATION] = normalize_whitespace(display_name)

        # Validate station data can be retrieved
        station_raw = user_input.get(CONF_STATION, "")
        # Fallback to self.data_source if not in user_input
        ds_raw = user_input.get(CONF_DATA_SOURCE) or getattr(
            self, "data_source", "IRIS-TTS"
        )
        data_source = normalize_data_source(ds_raw)

        # Handle empty deduplication key by reverting to default
        if (
            CONF_DEDUPLICATE_KEY in user_input
            and not str(user_input.get(CONF_DEDUPLICATE_KEY, "")).strip()
        ):
            user_input[CONF_DEDUPLICATE_KEY] = DEFAULT_DEDUPLICATE_KEY

        validation_result = await self._validate_station(station_raw, data_source)
        if not validation_result["valid"]:
            _LOGGER.error(
                "Station validation failed (%s): %s",
                data_source,
                validation_result["error"],
            )
            # Instead of aborting, we return to the appropriate step with an error
            errors = {
                "base": (
                    "station_ambiguous"
                    if validation_result.get("ambiguous")
                    or validation_result.get("error") == "ambiguous"
                    else "station_invalid"
                )
            }

            if self.is_manual_entry:
                return self.async_show_form(
                    step_id="manual_config",
                    data_schema=self._manual_config_schema(),
                    errors=errors,
                    description_placeholders={
                        "station": str(self.selected_station),
                        "error_detail": validation_result["error"],
                    },
                )

            # Fallback for details/advanced steps
            return self.async_show_form(
                step_id="details",
                data_schema=self.details_schema(basic=True),
                errors=errors,
                description_placeholders={
                    "station": str(self.selected_station),
                    "error_detail": validation_result["error"],
                },
            )

        # Process separated via stations into list
        via_raw = user_input.get(CONF_VIA_STATIONS, "")
        if isinstance(via_raw, str):
            user_input[CONF_VIA_STATIONS] = [
                normalize_whitespace(s) for s in re.split(r",|\|", via_raw) if s.strip()
            ]

        user_input[CONF_SERVER_URL] = self.server_url
        user_input[CONF_SERVER_TYPE] = self.server_type
        via = user_input.get(CONF_VIA_STATIONS, [])
        user_input[CONF_VIA_STATIONS] = via
        direction = normalize_whitespace(user_input.get(CONF_DIRECTION, ""))
        user_input[CONF_DIRECTION] = direction
        excluded_directions = user_input.get(CONF_EXCLUDED_DIRECTIONS, "")
        if isinstance(excluded_directions, str):
            excluded_directions = ", ".join(
                [normalize_whitespace(s) for s in excluded_directions.split(",")]
            )
        user_input[CONF_EXCLUDED_DIRECTIONS] = excluded_directions
        platforms = user_input.get(CONF_PLATFORMS, "")
        user_input[CONF_PLATFORMS] = str(platforms).replace(" ", "")
        fav_trains = user_input.get(CONF_FAVORITE_TRAINS, "")
        if isinstance(fav_trains, str):
            user_input[CONF_FAVORITE_TRAINS] = ", ".join(
                [normalize_whitespace(s) for s in fav_trains.split(",")]
            )

        # Ensure we keep the valid data_source correctly tracked for the final entry
        user_input[CONF_DATA_SOURCE] = data_source
        parts = [str(user_input[CONF_STATION])]

        if via:
            parts.append(f"via={','.join(via)}")
        if direction:
            parts.append(f"dir={direction}")
        if platforms:
            parts.append(f"plat={platforms}")
        base_unique_id = "_".join(parts)

        # Check if same station and same data source already exist
        existing_entries = self.hass.config_entries.async_entries(DOMAIN)
        same_station_entries = [
            e
            for e in existing_entries
            if re.match(rf"^{re.escape(base_unique_id)}(_\d+)?$", e.unique_id or "")
        ]

        for entry in same_station_entries:
            if entry.data.get(CONF_DATA_SOURCE) == data_source:
                await self.async_set_unique_id(entry.unique_id)
                _LOGGER.info(
                    "Aborting: configuration for this station and data source already exists."
                )
                return self.async_abort(reason="already_configured")

        # Find a free unique ID
        suffix = 0
        unique_id_candidate = base_unique_id
        used_ids = {e.unique_id for e in same_station_entries}

        while unique_id_candidate in used_ids:
            suffix += 1
            unique_id_candidate = f"{base_unique_id}_{suffix}"

        await self.async_set_unique_id(unique_id_candidate)
        _LOGGER.debug("Creating new sensor with unique_id: %s", unique_id_candidate)

        # Generate title using the human-readable display name
        full_title = display_name
        # Remove only the provider suffix if it's there
        full_title = re.sub(
            r"\s+\((?:IRIS-TTS|Manual Entry)\)$", "", full_title
        ).strip()

        if same_station_entries:
            full_title += f" ({data_source})"

        return await self.async_finish_with_privacy(
            title=full_title,
            data=user_input,
        )

    def details_schema(self, basic: Any = True) -> Any:
        """
        Build the voluptuous Schema used for the integration's details form.
        Does NOT include CONF_STATION as that is already selected.
        """
        if basic:
            return vol.Schema(
                {
                    vol.Optional(
                        CONF_NEXT_DEPARTURES, default=DEFAULT_NEXT_DEPARTURES
                    ): cv.positive_int,
                    vol.Optional(
                        CONF_UPDATE_INTERVAL, default=DEFAULT_UPDATE_INTERVAL
                    ): cv.positive_int,
                    vol.Optional("advanced", default=False): cv.boolean,
                    vol.Optional(CONF_WALK_TIME, default=0): cv.positive_int,
                    vol.Optional(CONF_PAUSED, default=False): cv.boolean,
                }
            )

        return self._get_advanced_schema(is_options_flow=False)

    def _get_advanced_schema(self, is_options_flow: Any = False) -> Any:
        """Get the schema for advanced options."""
        schema = {
            vol.Optional(CONF_HIDE_LOW_DELAY, default=False): cv.boolean,
            vol.Optional(CONF_DROP_LATE_TRAINS, default=False): cv.boolean,
            vol.Optional(CONF_DEDUPLICATE_DEPARTURES, default=False): cv.boolean,
            vol.Optional(
                CONF_DEDUPLICATE_KEY, default=DEFAULT_DEDUPLICATE_KEY
            ): cv.string,
            vol.Optional(CONF_DETAILED, default=False): cv.boolean,
            vol.Optional(CONF_PAST_60_MINUTES, default=False): cv.boolean,
            vol.Optional(CONF_KEEP_ROUTE, default=False): cv.boolean,
            vol.Optional(CONF_KEEP_ENDSTATION, default=False): cv.boolean,
            vol.Optional(CONF_OFFSET, default=DEFAULT_OFFSET): cv.string,
            vol.Optional(CONF_PLATFORMS, default=""): cv.string,
            vol.Optional(CONF_VIA_STATIONS, default=""): cv.string,
            vol.Optional(CONF_VIA_STATIONS_LOGIC, default="OR"): vol.In(["OR", "AND"]),
            vol.Optional(CONF_DIRECTION, default=""): cv.string,
            vol.Optional(CONF_EXCLUDED_DIRECTIONS, default=""): cv.string,
            vol.Optional(CONF_FAVORITE_TRAINS, default=""): cv.string,
            vol.Optional(
                CONF_MAX_SIZE_BYTES, default=DEFAULT_MAX_SIZE_BYTES
            ): cv.positive_int,
        }

        # Data source is only editable in Options Flow, as it's already selected
        # in the first step of the Config Flow
        if is_options_flow:
            schema[vol.Optional(CONF_DATA_SOURCE, default="IRIS-TTS")] = vol.In(
                DATA_SOURCE_OPTIONS
            )

        return vol.Schema(schema)

    async def _validate_station(self, station: str, data_source: str) -> dict:
        """
        Validate that the station can be reached with the given data source.
        Returns {"valid": True} or {"valid": False, "error": "description"}
        """
        return await async_validate_station_on_url(
            self.hass, self.server_url, station, data_source
        )

    async def _validate_server_url(self, url: str) -> bool:
        """Verify that the server is reachable and looks like a DBF instance."""
        from ..utils import async_verify_server

        return await async_verify_server(self.hass, url)

    @staticmethod
    def async_get_options_flow(config_entry: Any) -> Any:
        """Return the options flow handler."""
        return OptionsFlowHandler(config_entry)
