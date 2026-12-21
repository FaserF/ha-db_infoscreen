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



def _normalize_host_for_comparison(host: str) -> str:
    """Normalize host string for comparison (handling localhost, 127.0.0.1, etc.)."""
    host = host.strip().lower()
    if host in (
        "localhost",
        "127.0.0.1",
        "::1",
        "homeassistant.local",
        "homeassistant",
    ):
        return "local"
    return host


def _urls_match_service(url1: str, url2: str) -> bool:
    """Check if two server URLs point to the same DBF service."""
    if not url1 or not url2:
        return False
    clean1 = url1.strip().rstrip("/")
    clean2 = url2.strip().rstrip("/")
    if clean1.lower() == clean2.lower():
        return True

    m1 = re.match(r"^https?://([^:/]+)(?::(\d+))?", clean1, re.IGNORECASE)
    m2 = re.match(r"^https?://([^:/]+)(?::(\d+))?", clean2, re.IGNORECASE)
    if not m1 or not m2:
        return False

    host1, port1 = (
        m1.group(1),
        int(m1.group(2) or (443 if clean1.startswith("https") else 80)),
    )
    host2, port2 = (
        m2.group(1),
        int(m2.group(2) or (443 if clean2.startswith("https") else 80)),
    )

    if port1 != port2:
        return False

    norm_h1 = _normalize_host_for_comparison(host1)
    norm_h2 = _normalize_host_for_comparison(host2)
    if norm_h1 == norm_h2:
        return True

    # If both use the dedicated DBF default port (8092) and either is local or an addon hostname,
    # consider them the same local instance
    is_h1_addon_or_local = (
        norm_h1 == "local" or norm_h1.endswith("-dbf") or norm_h1 == "dbf"
    )
    is_h2_addon_or_local = (
        norm_h2 == "local" or norm_h2.endswith("-dbf") or norm_h2 == "dbf"
    )
    if port1 == DEFAULT_PORT and (is_h1_addon_or_local or is_h2_addon_or_local):
        return True

    return False


def _generate_entry_title(data: dict) -> str:
    """Generate a title for the config entry based on current settings."""
    station = data.get(CONF_STATION, "Unknown Station")
    via = data.get(CONF_VIA_STATIONS, [])
    direction = data.get(CONF_DIRECTION, "")
    platforms = data.get(CONF_PLATFORMS, "")

    title_parts = [station]
    if platforms:
        title_parts.append(f"platform {platforms}")
    if via:
        via_str = ", ".join(via) if isinstance(via, list) else str(via)
        if via_str:
            title_parts.append(f"via {via_str}")
    if direction:
        title_parts.append(f"direction {direction}")

    return " ".join(title_parts)


async def async_validate_station_on_url(
    hass: Any, server_url: str, station: str, data_source: str
) -> dict:
    """
    Validate that the station can be reached with the given data source on the specified server URL.
    Returns {"valid": True} or {"valid": False, "error": "description"}
    """
    from urllib.parse import quote

    from homeassistant.helpers.aiohttp_client import async_get_clientsession

    from ..const import DATA_SOURCE_MAP, SERVER_URL_FASERF, SERVER_URL_OFFICIAL

    # Clean station name
    station_str: str = str(station)
    # Remove any trailing provider suffix like (MVV) or (IRIS-TTS)
    station_str = re.sub(r"\s+\([^)]+\)$", "", station_str).strip()

    station_cleaned = " ".join(station_str.split())
    encoded_station = quote(station_cleaned, safe="-:")
    if encoded_station.endswith("."):
        encoded_station = encoded_station[:-1] + "%2E"

    url = f"{server_url}/{encoded_station}.json"

    params: dict[str, str] = {}
    normalized_ds = normalize_data_source(data_source)
    if normalized_ds in DATA_SOURCE_MAP:
        key, value = DATA_SOURCE_MAP[normalized_ds].split("=")
        params[key] = value
    elif normalized_ds == "hafas=1":
        params["hafas"] = "1"
    elif data_source in DATA_SOURCE_MAP:
        key, value = DATA_SOURCE_MAP[data_source].split("=")
        params[key] = value
    elif "=" in str(data_source):
        try:
            key, value = str(data_source).split("=", 1)
            params[key] = value
        except ValueError:
            pass

    try:
        import aiohttp

        session = async_get_clientsession(hass)
        headers = {
            "User-Agent": "HomeAssistant-DBInfoScreen/2.0 (+https://github.com/FaserF/ha-db_infoscreen)"
        }
        async with session.get(
            url, params=params, headers=headers, timeout=aiohttp.ClientTimeout(total=45)
        ) as response:
            if response.status == 200:
                data = await response.json()
                if "error" in data:
                    return {
                        "valid": False,
                        "error": data.get("error", "Unknown API error"),
                    }
                if "departures" not in data and "arrivals" not in data:
                    is_german = getattr(hass.config, "language", "en") == "de"
                    if is_german:
                        err_msg = f"Keine Abfahrtsdaten für '{station}' mit Datenquelle '{data_source}' gefunden. Bitte prüfe Stationsname und Datenquelle."
                    else:
                        err_msg = f"No departure data found for '{station}' with data source '{data_source}'. Please check the station name and data source."
                    return {
                        "valid": False,
                        "error": err_msg,
                    }
                return {"valid": True}
            elif response.status == 300:
                return {
                    "valid": False,
                    "ambiguous": True,
                    "error": f"Station '{station}' is ambiguous (Status 300).",
                }
            elif response.status == 404:
                return {
                    "valid": False,
                    "error": f"Station '{station}' not found. Please check the spelling or try a different data source.",
                }
            else:
                return {
                    "valid": False,
                    "error": f"API returned status {response.status}. Please try again later.",
                }
    except Exception as e:  # noqa: BLE001
        _LOGGER.error("Validation request failed: %s", e)
        is_german = getattr(hass.config, "language", "en") == "de"

        # Check if server is FaserF or Official
        is_private = False
        for priv_url in [SERVER_URL_OFFICIAL, SERVER_URL_FASERF]:
            if priv_url.lower() in server_url.lower():
                is_private = True
                break

        if is_private:
            if is_german:
                err_msg = (
                    "Verbindung zum Server fehlgeschlagen. Der FaserF/Official Server ist ein "
                    "privat gehosteter Server. Eine 24/7-Verfügbarkeit kann nicht garantiert "
                    "werden, es wird jedoch versucht. Fehler: "
                )
            else:
                err_msg = (
                    "Connection to server failed. The FaserF/Official server is a privately "
                    "hosted server. 24/7 availability cannot be guaranteed, but we try. "
                    "Error: "
                )
            return {"valid": False, "error": f"{err_msg}{e!s}"}
        else:
            if is_german:
                err_msg = "Verbindung zum API-Server fehlgeschlagen: "
            else:
                err_msg = "Could not connect to API server: "
            return {"valid": False, "error": f"{err_msg}{e!s}"}


