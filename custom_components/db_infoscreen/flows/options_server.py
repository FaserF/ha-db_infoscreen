"""Server and advanced options steps for DB Infoscreen OptionsFlowHandler."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

import homeassistant.helpers.config_validation as cv

try:
    import probatio as vol
except ImportError:
    import voluptuous as vol  # type: ignore[no-redef]

from ..const import (
    CONF_DATA_SOURCE,
    CONF_DEDUPLICATE_DEPARTURES,
    CONF_DEDUPLICATE_KEY,
    CONF_DROP_LATE_TRAINS,
    CONF_KEEP_ENDSTATION,
    CONF_KEEP_ROUTE,
    CONF_MAX_SIZE_BYTES,
    CONF_PAST_60_MINUTES,
    CONF_SERVER_TYPE,
    CONF_SERVER_URL,
    CONF_STATION,
    DATA_SOURCE_OPTIONS,
    DEFAULT_DEDUPLICATE_KEY,
    DEFAULT_MAX_SIZE_BYTES,
    SERVER_TYPE_CUSTOM,
    SERVER_TYPE_FASERF,
    SERVER_TYPE_OFFICIAL,
    SERVER_URL_FASERF,
    SERVER_URL_OFFICIAL,
    normalize_data_source,
)
from .validation import async_validate_station_on_url as _default_validate_station


async def _validate_station(
    hass: HomeAssistant, url: str, station: str, data_source: str
) -> dict[str, Any]:
    """Delegate station validation through flows.options so patches keep working."""
    from . import options as _options_mod

    fn = getattr(
        _options_mod, "async_validate_station_on_url", _default_validate_station
    )
    return await fn(hass, url, station, data_source)


if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant


class OptionsServerAndAdvancedMixin:
    """Server and advanced step handlers extracted from OptionsFlowHandler."""

    if TYPE_CHECKING:
        hass: HomeAssistant

        def _get_config_value(self, key: Any, default: Any = None) -> Any: ...
        async def _async_save_options(self, user_input: Any = None) -> Any: ...
        def async_show_form(self, **kwargs: Any) -> Any: ...

    async def async_step_server_options(self, user_input: Any = None) -> Any:
        """Handle server configuration options."""
        errors: dict[str, str] = {}
        if user_input is not None:
            server_type = user_input.get(CONF_SERVER_TYPE)
            if server_type == SERVER_TYPE_OFFICIAL:
                url = SERVER_URL_OFFICIAL
            elif server_type == SERVER_TYPE_FASERF:
                url = SERVER_URL_FASERF
            else:
                url = user_input.get(CONF_SERVER_URL, "")

            if url and not url.startswith(("http://", "https://")):
                url = f"https://{url}"
            url = url.removesuffix("/")

            if not url:
                errors[CONF_SERVER_URL] = "invalid_url"
            else:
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
                    station_raw = self._get_config_value(CONF_STATION)
                    ds_raw = self._get_config_value(CONF_DATA_SOURCE, "IRIS-TTS")
                    data_source = normalize_data_source(ds_raw)

                    validation_result = await _validate_station(
                        self.hass, url, station_raw, data_source
                    )
                    if not validation_result["valid"]:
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

    async def async_step_advanced_options(self, user_input: Any = None) -> Any:
        """Handle advanced options."""
        errors: dict[str, str] = {}
        if user_input is not None:
            new_data_source = user_input.get(CONF_DATA_SOURCE)
            if new_data_source:
                station_raw = self._get_config_value(CONF_STATION)
                url = self._get_config_value(CONF_SERVER_URL, "")
                data_source = normalize_data_source(new_data_source)

                validation_result = await _validate_station(
                    self.hass, url, station_raw, data_source
                )
                if not validation_result["valid"]:
                    return self.async_show_form(
                        step_id="advanced_options",
                        data_schema=self._build_advanced_schema(
                            user_input, new_data_source
                        ),
                        errors={"base": "station_invalid"},
                        description_placeholders={
                            "error_detail": validation_result["error"]
                        },
                    )
            return await self._async_save_options(user_input)

        return self.async_show_form(
            step_id="advanced_options",
            data_schema=self._build_advanced_schema(),
            errors=errors,
        )

    def _build_advanced_schema(
        self,
        overrides: dict[str, Any] | None = None,
        data_source_override: str | None = None,
    ) -> Any:
        """Build the advanced options schema with current or overridden defaults."""
        src = overrides or {}

        def _val(key: str, default: Any) -> Any:
            return (
                src.get(key, default)
                if overrides is not None
                else self._get_config_value(key, default)
            )

        return vol.Schema(
            {
                vol.Optional(
                    CONF_DEDUPLICATE_DEPARTURES,
                    default=_val(CONF_DEDUPLICATE_DEPARTURES, False),
                ): cv.boolean,
                vol.Optional(
                    CONF_DEDUPLICATE_KEY,
                    default=_val(CONF_DEDUPLICATE_KEY, DEFAULT_DEDUPLICATE_KEY),
                ): cv.string,
                vol.Optional(
                    CONF_KEEP_ROUTE,
                    default=_val(CONF_KEEP_ROUTE, False),
                ): cv.boolean,
                vol.Optional(
                    CONF_KEEP_ENDSTATION,
                    default=_val(CONF_KEEP_ENDSTATION, False),
                ): cv.boolean,
                vol.Optional(
                    CONF_DROP_LATE_TRAINS,
                    default=_val(CONF_DROP_LATE_TRAINS, False),
                ): cv.boolean,
                vol.Optional(
                    CONF_PAST_60_MINUTES,
                    default=_val(CONF_PAST_60_MINUTES, False),
                ): cv.boolean,
                vol.Optional(
                    CONF_DATA_SOURCE,
                    default=data_source_override
                    if data_source_override is not None
                    else _val(CONF_DATA_SOURCE, "IRIS-TTS"),
                ): vol.In(DATA_SOURCE_OPTIONS),
                vol.Optional(
                    CONF_MAX_SIZE_BYTES,
                    default=_val(CONF_MAX_SIZE_BYTES, DEFAULT_MAX_SIZE_BYTES),
                ): cv.positive_int,
            }
        )
