from __future__ import annotations

import asyncio
import logging
import re
from typing import TYPE_CHECKING
from urllib.parse import quote, unquote

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)


async def async_get_station_candidates(
    hass: HomeAssistant, server_url: str, station: str, source: str = "IRIS-TTS"
) -> list[dict[str, str]]:
    """Fetch station candidates from DBF backend."""
    from .const import DATA_SOURCE_MAP, normalize_data_source

    norm_source = normalize_data_source(source)
    source_param = DATA_SOURCE_MAP.get(norm_source, source)
    if norm_source == "IRIS-TTS" or source == "IRIS-TTS":
        source_param = ""  # Default is IRIS
    elif "=" not in source_param and norm_source in DATA_SOURCE_MAP:
        source_param = DATA_SOURCE_MAP[norm_source]

    # Normalize whitespace
    station = " ".join(str(station).split()).strip()
    encoded_station = quote(station)
    if encoded_station.endswith("."):
        encoded_station = encoded_station[:-1] + "%2E"

    # We try different lookup patterns to ensure compatibility
    lookups = [
        f"{server_url}/{encoded_station}.json?{source_param}{'&' if source_param else ''}mode=json",
        f"{server_url}/?station={encoded_station}&{source_param}{'&' if source_param else ''}mode=json",
        f"{server_url}/{encoded_station}?{source_param}",
        f"{server_url}/?station={encoded_station}&{source_param}",
    ]

    from homeassistant.helpers.aiohttp_client import async_get_clientsession

    session = async_get_clientsession(hass)

    for url in lookups:
        # Clean up double question marks or ampersands
        url = url.replace("??", "?").replace("?&", "?").replace("&&", "&").rstrip("?&")
        _LOGGER.debug("Trying candidate lookup: %s", url)
        try:
            headers = {
                # docs-quality: ignore-next-line
                "User-Agent": "HomeAssistant-DBInfoScreen/2.0 (+https://github.com/FaserF/ha-db_infoscreen)"
            }
            async with asyncio.timeout(10):
                async with session.get(url, headers=headers) as response:
                    content_type = response.headers.get("Content-Type", "")

                    if "text/html" in content_type or response.status in [
                        200,
                        300,
                        500,
                    ]:
                        text = await response.text()

                        # Detect landing/home/search page (often shown when station not found)
                        if (
                            "inoffizieller Abfahrtsmonitor" in text
                            or "Oder hier eine Station angeben" in text
                        ) and not any(
                            x in text
                            for x in [
                                "Wählen Sie",
                                "Multiple Choice",
                                "Mehrdeutige Eingabe",
                            ]
                        ):
                            _LOGGER.debug("Detected landing page at %s, skipping", url)
                            continue

                        # Detect Multiple Choice page - Broadened detection for localized/older versions
                        if (
                            any(
                                x in text
                                for x in [
                                    "Wählen Sie eine Station aus",
                                    "Multiple Choices",
                                    "Mehrdeutige Eingabe",
                                    "Bitte eine Station aus der Liste auswählen",
                                ]
                            )
                            or response.status == 300
                        ):
                            candidates = await hass.async_add_executor_job(
                                parse_dbf_multiple_choices, text
                            )
                            if candidates:
                                return candidates

                        # If it's a 200 OK and looks like a real board
                        elif response.status == 200:
                            if any(
                                x in text
                                for x in [
                                    "Abfahrtstafel",
                                    "Abfahrten",
                                    "Display",
                                    "container",
                                ]
                            ):
                                return [{"name": station, "code": station}]

                    if (
                        "application/json" in content_type
                        or url.endswith(".json")
                        or "mode=json" in url
                    ):
                        try:
                            data = await response.json()
                            # Candidates in JSON
                            if data.get("candidates"):
                                return [
                                    {"name": c["name"], "code": c["code"]}
                                    for c in data["candidates"]
                                ]

                            # Direct match JSON
                            if response.status == 200 and (
                                "departures" in data
                                or "arrivals" in data
                                or "station" in data
                            ):
                                official_name = station
                                if "station" in data and isinstance(
                                    data["station"], dict
                                ):
                                    official_name = data["station"].get("name", station)
                                return [{"name": official_name, "code": station}]
                        except Exception as json_err:  # noqa: BLE001
                            _LOGGER.debug(
                                "Failed to parse JSON response for station %s: %s",
                                station,
                                json_err,
                            )

        except Exception as e:  # noqa: BLE001
            _LOGGER.debug("Lookup failed for %s: %s: %s", url, type(e).__name__, e)

    return []


def _extract_links_and_options(
    html_text: str,
) -> tuple[list[tuple[str, str]], list[tuple[str, str]], list[tuple[str, str]]]:
    """Parse <a> links and <option> tags using stdlib HTMLParser (zero dependencies)."""
    from html.parser import HTMLParser

    class _MultipleChoiceParser(HTMLParser):
        def __init__(self) -> None:
            super().__init__(convert_charrefs=True)
            self.links: list[tuple[str, str]] = []
            self.input_options: list[tuple[str, str]] = []
            self.all_options: list[tuple[str, str]] = []
            self._cur_href: str | None = None
            self._cur_select_name: str | None = None
            self._cur_option_val: str | None = None
            self._buf: list[str] = []

        def handle_starttag(
            self, tag: str, attrs: list[tuple[str, str | None]]
        ) -> None:
            attr_map = {k.lower(): (v or "") for k, v in attrs}
            t = tag.lower()
            if t == "a":
                self._cur_href = attr_map.get("href", "")
                self._buf = []
            elif t == "select":
                self._cur_select_name = attr_map.get("name", "")
            elif t == "option":
                self._cur_option_val = attr_map.get("value", "")
                self._buf = []

        def handle_data(self, data: str) -> None:
            if self._cur_href is not None or self._cur_option_val is not None:
                self._buf.append(data)

        def handle_endtag(self, tag: str) -> None:
            t = tag.lower()
            if t == "a" and self._cur_href is not None:
                self.links.append((self._cur_href, "".join(self._buf).strip()))
                self._cur_href = None
                self._buf = []
            elif t == "option" and self._cur_option_val is not None:
                item = (self._cur_option_val, "".join(self._buf).strip())
                self.all_options.append(item)
                if self._cur_select_name == "input":
                    self.input_options.append(item)
                self._cur_option_val = None
                self._buf = []
            elif t == "select":
                self._cur_select_name = None

    parser = _MultipleChoiceParser()
    parser.feed(html_text)
    parser.close()
    return parser.links, parser.input_options, parser.all_options


def parse_dbf_multiple_choices(html_text: str) -> list[dict[str, str]]:
    """Parse the HTML of a 300 Multiple Choices page from DBF."""
    links, input_options, all_options = _extract_links_and_options(html_text)
    candidates: list[dict[str, str]] = []

    for href, name in links:
        # Skip internal or obvious non-station links
        if not name or any(
            x in href for x in ["_backend", "_v110", "mode=json", "finalrewind.org"]
        ):
            continue

        # Pattern 1: /?station=CODE
        if "station=" in href:
            match = re.search(r"station=([^&?]+)", href)
            if match:
                code = unquote(match.group(1))
                candidates.append({"name": name, "code": code})
                continue

        # Pattern 2: /NAME?source=... (often used by EFA/HAFAS)
        if href.startswith("/") and any(
            param in href for param in ["hafas=", "efa=", "db="]
        ):
            # The part before '?' is usually the station ID/Name slug
            code = unquote(href.split("?", 1)[0].lstrip("/"))
            if code and code not in ["_autostop", "_backend", "search"]:
                candidates.append({"name": name, "code": code})
                continue

    # Pattern 3: <select name="input"> with <option> tags (used on user's server)
    for val, name in input_options:
        code = unquote(val)
        if code and name:
            candidates.append({"name": name, "code": code})

    # Fallback to any <select> if name="input" wasn't found but candidates are still empty
    if not candidates:
        for val, name in all_options:
            code = unquote(val)
            if (
                code
                and name
                and code not in ["app", "infoscreen", "multi", "single", "dep", "arr"]
            ):
                candidates.append({"name": name, "code": code})

    # Deduplicate by code
    seen: set[str] = set()
    result: list[dict[str, str]] = []
    for c in candidates:
        if c["code"] not in seen:
            result.append(c)
            seen.add(c["code"])

    return result
