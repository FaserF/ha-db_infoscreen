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


class ConfigFlowExtraMixin:
    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> Any:
        """Handle reconfiguration of an existing entry (station, server, data source)."""
        reconfigure_entry = self._get_reconfigure_entry()
        errors: dict[str, str] = {}

        if user_input is not None:
            server_type = user_input.get(CONF_SERVER_TYPE, SERVER_TYPE_CUSTOM)
            url = ""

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
                # Validate server reachability
                from ..utils import async_verify_server

                valid_server = await async_verify_server(self.hass, url)
                if not valid_server:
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
                    station_raw = normalize_whitespace(user_input.get(CONF_STATION, ""))
                    ds_raw = user_input.get(CONF_DATA_SOURCE, "IRIS-TTS")
                    data_source = normalize_data_source(ds_raw)

                    validation_result = await async_validate_station_on_url(
                        self.hass, url, station_raw, data_source
                    )
                    if not validation_result["valid"]:
                        errors["base"] = (
                            "station_ambiguous"
                            if validation_result.get("ambiguous")
                            else "station_invalid"
                        )
                    else:
                        data_updates = dict(reconfigure_entry.data)
                        data_updates[CONF_SERVER_TYPE] = server_type
                        data_updates[CONF_SERVER_URL] = url
                        data_updates[CONF_STATION] = station_raw
                        data_updates[CONF_DATA_SOURCE] = data_source

                        return self.async_update_reload_and_abort(
                            reconfigure_entry,
                            data_updates=data_updates,
                        )

        # Pre-fill from existing entry
        existing = reconfigure_entry.data
        current_server_type = existing.get(CONF_SERVER_TYPE, SERVER_TYPE_CUSTOM)
        # Infer server type from URL for backward compat
        current_url = existing.get(CONF_SERVER_URL, "")
        if not current_server_type or current_server_type == SERVER_TYPE_CUSTOM:
            if current_url == SERVER_URL_OFFICIAL:
                current_server_type = SERVER_TYPE_OFFICIAL
            elif current_url == SERVER_URL_FASERF:
                current_server_type = SERVER_TYPE_FASERF

        return self.async_show_form(
            step_id="reconfigure",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_STATION,
                        default=existing.get(CONF_STATION, ""),
                    ): cv.string,
                    vol.Required(
                        CONF_SERVER_TYPE,
                        default=current_server_type,
                    ): vol.In(
                        [SERVER_TYPE_CUSTOM, SERVER_TYPE_OFFICIAL, SERVER_TYPE_FASERF]
                    ),
                    vol.Optional(
                        CONF_SERVER_URL,
                        default=current_url,
                    ): cv.string,
                    vol.Optional(
                        CONF_DATA_SOURCE,
                        default=existing.get(CONF_DATA_SOURCE, "IRIS-TTS"),
                    ): vol.In(DATA_SOURCE_OPTIONS),
                }
            ),
            errors=errors,
            description_placeholders={
                "station": existing.get(CONF_STATION, ""),
            },
        )

    async def _async_get_addon_manager(self, slug: str) -> Any:
        """Return the addon manager."""
        try:
            from homeassistant.components.hassio import AddonManager

            return AddonManager(self.hass, _LOGGER, ADDON_NAME, slug)
        except ImportError, AttributeError:
            return None

    async def _async_find_installed_addon(self) -> str | None:
        """Find slug of an installed DBF addon if any."""
        # 1. Try Supervisor client installed addons list
        try:
            from homeassistant.components.hassio import get_supervisor_client

            client = get_supervisor_client(self.hass)
            installed = await client.addons.list()
            for addon in installed:
                slug = getattr(addon, "slug", None)
                if slug and (
                    slug == "dbf" or slug.endswith("_dbf") or slug in ADDON_KNOWN_SLUGS
                ):
                    return slug
        except (ImportError, AttributeError, Exception) as err:  # noqa: BLE001
            _LOGGER.debug("Could not get supervisor installed addons list: %s", err)

        # 2. Try get_addons_list
        try:
            from homeassistant.components.hassio import get_addons_list

            installed_addons: list[Any] = get_addons_list(self.hass)  # type: ignore[assignment]
            for addon in installed_addons:
                slug = (
                    addon.get("slug")
                    if isinstance(addon, dict)
                    else getattr(addon, "slug", None)
                )
                if slug and (
                    slug == "dbf" or slug.endswith("_dbf") or slug in ADDON_KNOWN_SLUGS
                ):
                    return slug
        except (ImportError, AttributeError, Exception) as err:  # noqa: BLE001
            _LOGGER.debug("Could not get get_addons_list: %s", err)

        # 3. Fallback: Query AddonManager for known slugs
        try:
            from homeassistant.components.hassio import AddonError, AddonState

            for slug in ADDON_KNOWN_SLUGS:
                addon_manager = await self._async_get_addon_manager(slug)
                if addon_manager is None:
                    continue
                try:
                    addon_info = await addon_manager.async_get_addon_info()
                    if addon_info.state != AddonState.NOT_INSTALLED:
                        return slug
                except (AddonError, Exception) as err:  # noqa: BLE001
                    _LOGGER.debug("Could not check addon info for %s: %s", slug, err)
        except (ImportError, AttributeError, Exception) as err:  # noqa: BLE001
            _LOGGER.debug("Could not check addon state via AddonManager: %s", err)

        return None

    async def async_step_hassio(
        self, discovery_info: HassioServiceInfo | None = None
    ) -> Any:
        """Handle Hass.io discovery."""
        if discovery_info is not None:
            uuid = getattr(discovery_info, "uuid", None)
            if uuid:
                await self.async_set_unique_id(uuid)
                self._abort_if_unique_id_configured()

            slug = getattr(discovery_info, "slug", None)
            config = getattr(discovery_info, "config", {})
            if not slug and isinstance(config, dict):
                slug = config.get("addon")

            if slug and (
                slug == "dbf" or slug.endswith("_dbf") or slug in ADDON_KNOWN_SLUGS
            ):
                await self._async_prefill_addon_info(slug)
                server_url = self.discovery_info.get(CONF_SERVER_URL)
                self.context = getattr(self, "context", {}) or {}  # type: ignore[assignment]
                self.context["title_placeholders"] = {  # type: ignore[has-type,index]
                    "host": f"DBF Add-on ({slug})",
                    "url": server_url or slug,
                }
                existing_entries = self.hass.config_entries.async_entries(DOMAIN)
                if existing_entries:
                    return self.async_abort(reason="already_configured")
                if server_url:
                    if any(
                        _urls_match_service(e.data.get(CONF_SERVER_URL, ""), server_url)
                        for e in existing_entries
                    ):
                        return self.async_abort(reason="already_configured")
                return await self.async_step_user()

        # Check if DBF add-on is already installed
        installed_slug = await self._async_find_installed_addon()
        if installed_slug:
            await self._async_prefill_addon_info(installed_slug)
            server_url = self.discovery_info.get(CONF_SERVER_URL)
            if server_url:
                existing_entries = self.hass.config_entries.async_entries(DOMAIN)
                if any(
                    _urls_match_service(e.data.get(CONF_SERVER_URL, ""), server_url)
                    for e in existing_entries
                ):
                    return self.async_abort(reason="already_configured")
            return await self.async_step_user()

        # If invoked via discovery and not installed, do NOT prompt to install
        if discovery_info is not None:
            return self.async_abort(reason="not_supported")

        # Only prompt to install if user explicitly triggered hassio step
        return await self.async_step_hassio_confirm()

    async def _async_prefill_addon_info(self, slug: str) -> None:
        """Pre-fill addon info from Supervisor."""
        host = slug.replace("_", "-")
        port = DEFAULT_PORT

        # Try to query network info directly from supervisor client
        try:
            from homeassistant.components.hassio import get_supervisor_client

            client = get_supervisor_client(self.hass)
            addon_info = await client.addons.addon_info(slug)
            network = getattr(addon_info, "network", None)
            if isinstance(network, dict):
                for internal, external in network.items():
                    if internal.startswith(f"{DEFAULT_PORT}/") and external:
                        port = external
                        break
        except (ImportError, AttributeError, Exception) as err:  # noqa: BLE001
            _LOGGER.debug(
                "Could not get network info via supervisor client for %s: %s",
                slug,
                err,
            )
            # Fall back to addon_manager
            addon_manager = await self._async_get_addon_manager(slug)
            if addon_manager is not None:
                try:
                    addon_info = await addon_manager.async_get_addon_info()
                    if addon_info.network:
                        for internal, external in addon_info.network.items():
                            if internal.startswith(f"{DEFAULT_PORT}/") and external:
                                port = external
                                break
                except Exception as e:  # noqa: BLE001
                    _LOGGER.debug(
                        "Could not get network info for addon %s: %s", slug, e
                    )

        self.discovery_info[CONF_SERVER_URL] = f"http://{host}:{port}"
        self.discovery_info[CONF_SERVER_TYPE] = SERVER_TYPE_CUSTOM
        _LOGGER.debug("Pre-filled addon info: %s", self.discovery_info)

    async def async_step_hassio_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> Any:
        """Confirm installation of the official addon."""
        errors: dict[str, str] = {}
        if user_input is not None:
            # First, check if addon is already installed before trying to install
            installed_slug = await self._async_find_installed_addon()
            if installed_slug:
                await self._async_prefill_addon_info(installed_slug)
                return await self.async_step_user()

            # Ensure repository is available in Supervisor store
            try:
                from homeassistant.components.hassio import get_supervisor_client

                client = get_supervisor_client(self.hass)
                try:
                    from aiohasupervisor.models.addons import StoreAddRepository

                    repo_payload: Any = StoreAddRepository(repository=ADDON_REPOSITORY)
                except ImportError:
                    repo_payload = ADDON_REPOSITORY

                try:
                    await client.store.add_repository(repo_payload)
                except Exception as repo_err:  # noqa: BLE001
                    _LOGGER.debug(
                        "Could not add addon repository %s: %s",
                        ADDON_REPOSITORY,
                        repo_err,
                    )
            except ImportError, AttributeError, Exception:
                pass

            installed_slug = None
            last_error = None
            for slug in [
                ADDON_STABLE_SLUG,
                ADDON_EDGE_SLUG,
                "c1e285b7_dbf",
            ]:
                addon_manager = await self._async_get_addon_manager(slug)
                if addon_manager is None:
                    continue
                try:
                    await addon_manager.async_install_addon()
                    await addon_manager.async_start_addon()
                    installed_slug = slug
                    break
                except Exception as e:  # noqa: BLE001
                    _LOGGER.debug(
                        "Failed to install DBF addon candidate (%s): %s", slug, e
                    )
                    last_error = e

            if installed_slug is None:
                _LOGGER.error("Failed to install DBF addon: %s", last_error)
                errors["base"] = "addon_install_error"
                return self.async_show_form(
                    step_id="hassio_confirm",
                    errors=errors,
                )
            # After installation, pre-fill info
            await self._async_prefill_addon_info(installed_slug)
            return await self.async_step_user()

        return self.async_show_form(
            step_id="hassio_confirm",
            description_placeholders={"addon_name": ADDON_NAME},
        )

    async def async_step_zeroconf(self, discovery_info: ZeroconfServiceInfo) -> Any:
        """Handle zeroconf discovery for DBF add-on."""
        host = discovery_info.host
        port = discovery_info.port

        server_url = f"http://{host}:{port}"
        self.discovery_info[CONF_SERVER_URL] = server_url
        self.discovery_info[CONF_SERVER_TYPE] = SERVER_TYPE_CUSTOM
        self.server_url = server_url
        self.server_type = SERVER_TYPE_CUSTOM

        await self.async_set_unique_id(f"dbf_{host}_{port}")
        self._abort_if_unique_id_configured(updates={CONF_SERVER_URL: server_url})

        # Set title placeholders so HA discovery tile shows the host/IP
        host_label = f"DBF ({host}:{port})"
        if not isinstance(self.context, dict):
            self.context = (
                dict(self.context)
                if hasattr(self, "context") and self.context is not None
                else {}
            )
        self.context["title_placeholders"] = {"host": host_label, "url": server_url}

        # Also abort if any existing entry already points to this server URL.
        # Existing entries use station-based unique IDs, so the ID-based check
        # above alone will not catch them and the discovery tile would persist.
        existing_entries = self.hass.config_entries.async_entries(DOMAIN)
        if any(
            _urls_match_service(e.data.get(CONF_SERVER_URL, ""), server_url)
            for e in existing_entries
        ):
            return self.async_abort(reason="already_configured")

        return await self.async_step_discovery_confirm()

    async def async_step_discovery_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> Any:
        """Confirm zeroconf discovery and proceed to station search."""
        server_url = self.discovery_info.get(CONF_SERVER_URL, "")

        if user_input is not None:
            self.server_url = server_url
            self.server_type = SERVER_TYPE_CUSTOM
            return await self.async_step_station_search()

        return self.async_show_form(
            step_id="discovery_confirm",
            data_schema=vol.Schema({}),
            description_placeholders={"url": server_url},
        )
