"""Extracted methods (part 3) for DBInfoScreenCoordinator."""

from __future__ import annotations

import asyncio
import logging
from typing import TYPE_CHECKING
from urllib.parse import urlparse

from homeassistant.helpers.aiohttp_client import (
    async_get_clientsession,  # noqa: F401
)
from homeassistant.helpers.network import get_url

import custom_components.db_infoscreen as _pkg

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)


class _DBInfoScreenCoordinatorPart3Mixin:
    """Mixin part 3 for DBInfoScreenCoordinator."""

    if TYPE_CHECKING:
        hass: HomeAssistant
        _base_url: str
        server_version: str | None

    @property
    def web_url(self) -> str | None:
        """Return the human-readable DBF website URL (without .json)."""
        if hasattr(self, "api_url") and self.api_url:
            # Remove .json from the URL to get the web page
            url = self.api_url.replace(".json", "")
            # If the URL points to localhost/127.0.0.1, try to resolve to HA local IP
            # so that it works when accessed from outside (e.g. mobile app)
            if "127.0.0.1" in url or "localhost" in url:
                try:
                    # Try to get internal URL (e.g. http://192.168.1.10:8123)
                    internal_url = get_url(
                        self.hass, allow_internal=True, allow_external=False
                    )
                    if internal_url:
                        local_ip = urlparse(internal_url).hostname
                        if local_ip:
                            url = url.replace("127.0.0.1", local_ip).replace(
                                "localhost", local_ip
                            )
                except Exception as e:  # noqa: BLE001
                    _LOGGER.debug(
                        "Could not resolve local IP for web_url: %s: %s",
                        type(e).__name__,
                        e,
                    )
            return url
        return None

    async def async_fetch_server_version(self) -> None:
        """Fetch server version from the API."""
        session = _pkg.async_get_clientsession(self.hass)
        try:
            # Try the suggested workaround endpoint
            about_url = f"{self._base_url}/_about.json"
            headers = {
                # docs-quality: ignore-next-line
                "User-Agent": "HomeAssistant-DBInfoScreen/2.0 (+https://github.com/FaserF/ha-db_infoscreen)"
            }
            entry = getattr(self, "config_entry", None)
            startup_timeout = float(
                entry.options.get("startup_timeout", 3.0) if entry else 3.0
            )
            async with (
                asyncio.timeout(startup_timeout),
                session.get(
                    about_url, headers=headers, allow_redirects=True
                ) as response,
            ):
                if response.status < 500:
                    data = await response.json()
                    if isinstance(data, dict):
                        # Search for version strings in the response
                        v = data.get("version")
                        av = data.get("api_version")
                        if v and v != "???":
                            self.server_version = str(v)
                        elif av:
                            self.server_version = f"API v{av}"
        except Exception as e:  # noqa: BLE001
            _LOGGER.debug(
                "Could not fetch server version from %s: %s: %s",
                self._base_url,
                type(e).__name__,
                e,
            )

    def convert_offset_to_seconds(self, offset: str) -> int:
        """
        Converts an offset string in HH:MM or HH:MM:SS format to seconds.
        """
        try:
            time_parts = list(map(int, offset.split(":")))
            if len(time_parts) == 2:  # HH:MM format
                return time_parts[0] * 3600 + time_parts[1] * 60
            elif len(time_parts) == 3:  # HH:MM:SS format
                return time_parts[0] * 3600 + time_parts[1] * 60 + time_parts[2]
            else:
                raise ValueError("Invalid time format")
        except ValueError:
            _LOGGER.error("Invalid offset format: %s", offset)
            return 0

    def _process_wagon_order(self, wagon_order_data: list) -> dict | None:
        """
        Process the wagon order list and return a structured dictionary.
        Returns:
            {
                "text": "1. Klasse: A-B | Bordbistro: C",
                "structured": {
                    "first_class": ["A", "B"],
                    "second_class": ["C", "D"],
                    "bistro": ["E"]
                }
            }
        """
        if not wagon_order_data:
            return None

        sectors_first_class = set()
        sectors_second_class = set()
        sectors_bistro = set()

        for wagon in wagon_order_data:
            sections = wagon.get("sections", [])
            if not sections:
                continue

            wagon_type = wagon.get("type", "")
            wagon_class = str(wagon.get("class", ""))

            # 1. Class
            if wagon_class == "1" or wagon_class == "12":
                sectors_first_class.update(sections)

            # 2. Class
            if wagon_class == "2" or wagon_class == "12":
                sectors_second_class.update(sections)

            # Bistro/Restaurant
            if "WR" in wagon_type or "AR" in wagon_type or "Bistro" in wagon_type:
                sectors_bistro.update(sections)

        def format_sectors(sectors: set) -> str:
            sorted_sectors = sorted(sectors)
            if not sorted_sectors:
                return ""
            if len(sorted_sectors) > 1:
                return ", ".join(sorted_sectors)
            return sorted_sectors[0]

        parts = []
        s1 = format_sectors(sectors_first_class)
        if s1:
            parts.append(f"<b>1. Klasse:</b> {s1}")

        s2 = format_sectors(sectors_second_class)
        if s2:
            parts.append(f"<b>2. Klasse:</b> {s2}")

        sb = format_sectors(sectors_bistro)
        if sb:
            parts.append(f"<b>Bordbistro:</b> {sb}")

        if not parts:
            return None

        return {
            "text": " | ".join(parts),
            "structured": {
                "first_class": sorted(sectors_first_class),
                "second_class": sorted(sectors_second_class),
                "bistro": sorted(sectors_bistro),
            },
        }
