"""Extracted methods (part 2) for DBInfoScreenCoordinator."""

from __future__ import annotations

import asyncio
import copy
import json
import logging
import re
from datetime import datetime, timedelta
from typing import TYPE_CHECKING, Any

import homeassistant.helpers.config_validation as cv
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.update_coordinator import (
    UpdateFailed,
)
from homeassistant.util import dt as dt_util

from . import repairs
from .const import (
    DOMAIN,
    TRAIN_TYPE_MAPPING,
)
from .utils import (
    parse_datetime_flexible,
    prune_response_cache,
    simple_serializer,
)

if TYPE_CHECKING:
    from homeassistant import config_entries
    from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
RESPONSE_CACHE: dict[str, Any] = {}
CACHE_TTL = timedelta(seconds=55)


class _DBInfoScreenCoordinatorPart2Mixin:
    """Mixin part 2 for DBInfoScreenCoordinator."""

    if TYPE_CHECKING:
        hass: HomeAssistant
        config_entry: config_entries.ConfigEntry
        station: Any
        paused: bool
        cache_ttl: timedelta
        server_version: str | None
        fetch_url: str
        max_size_bytes: int
        next_departures: int
        offset: Any
        detailed: bool
        direction: Any
        excluded_directions: Any
        ignored_train_types: list[Any]
        drop_late_trains: Any
        keep_endstation: Any
        keep_route: Any
        deduplicate_departures: Any
        deduplicate_key: Any
        exclude_cancelled: Any
        show_occupancy: Any
        platforms: Any
        favorite_trains: list[str]
        tracked_connections: dict[str, dict[str, Any]]
        via_stations: list[str]
        via_stations_logic: str
        _api_update_interval: int
        _last_api_fetch: float
        _last_error_message: str | None
        _last_successful_update: datetime | None
        _last_valid_value: list[dict[str, Any]]
        _raw_api_data: Any
        _platforms_filtered_server_side: bool
        _via_filtered_server_side: bool
        _stale_issue_raised: bool
        _consecutive_errors: int

        async def async_fetch_server_version(self) -> None: ...
        async def _get_train_departure_at_station(
            self, *args: Any, **kwargs: Any
        ) -> Any: ...
        def _handle_update_error(self, *args: Any, **kwargs: Any) -> Any: ...
        def _process_wagon_order(self, *args: Any, **kwargs: Any) -> Any: ...
        def _update_history(self, *args: Any, **kwargs: Any) -> Any: ...

    async def _async_update_data(self) -> Any:
        """Retrieve and process next departures for the configured station."""
        if self.paused:
            _LOGGER.debug("Updates are paused for %s", self.station)
            return self._last_valid_value or []
        now = dt_util.now()

        # Periodic cleanup of global cache
        prune_response_cache(RESPONSE_CACHE, self.cache_ttl)

        # Fetch server version in background task if we don't have it yet to avoid delaying initial startup
        if self.server_version is None:
            self.hass.async_create_background_task(
                self.async_fetch_server_version(),
                f"{DOMAIN}_server_version_{self.station}",
            )

        do_api_fetch = (
            now.timestamp() - self._last_api_fetch >= self._api_update_interval
        )

        if not do_api_fetch:
            _LOGGER.debug(
                "Skipping API fetch for %s, using local data (Next fetch in %d seconds)",
                self.station,
                int(
                    self._api_update_interval - (now.timestamp() - self._last_api_fetch)
                ),
            )
            data = self._raw_api_data
            if data is None:
                return self._last_valid_value or []
        elif self.fetch_url in RESPONSE_CACHE:
            timestamp, cached_data = RESPONSE_CACHE[self.fetch_url]
            if now - timestamp < self.cache_ttl:
                _LOGGER.debug("Using globally cached response for %s", self.fetch_url)
                data = copy.deepcopy(cached_data)
                self._raw_api_data = data
                self._last_api_fetch = now.timestamp()
            else:
                _LOGGER.debug("Global cache expired for %s", self.fetch_url)
                RESPONSE_CACHE.pop(self.fetch_url, None)
                data = None
        else:
            data = None

        if data is None:
            import aiohttp

            session = async_get_clientsession(self.hass)
            max_retries = 2
            retry_delay = 1

            for attempt in range(max_retries + 1):
                try:
                    headers = {
                        "User-Agent": "HomeAssistant-DBInfoScreen/2.0 (+https://github.com/FaserF/ha-db_infoscreen)"
                    }
                    async with session.get(
                        self.fetch_url,
                        headers=headers,
                        timeout=aiohttp.ClientTimeout(total=45),
                    ) as response:
                        if response.status == 429:
                            self._last_api_fetch = now.timestamp()
                            _LOGGER.warning(
                                "Rate limit hit for %s (429 Too Many Requests). Skipping retries for this cycle.",
                                self.fetch_url,
                            )
                            if self._last_valid_value:
                                return self._last_valid_value
                            raise UpdateFailed(
                                f"Rate limited (429) while fetching {self.fetch_url}"
                            )

                        if response.status == 300:
                            payload_300 = await response.json(content_type=None)
                            candidates = (
                                payload_300.get("candidates")
                                if isinstance(payload_300, dict)
                                else None
                            )
                            resolved_code = None
                            if isinstance(candidates, list) and candidates:
                                if len(candidates) == 1 and isinstance(
                                    candidates[0], dict
                                ):
                                    resolved_code = candidates[0].get("code")
                                else:
                                    for cand in candidates:
                                        if isinstance(cand, dict) and cand.get("code"):
                                            resolved_code = cand.get("code")
                                            break
                            if resolved_code:
                                import re as _re
                                from urllib.parse import quote as _quote

                                new_url = _re.sub(
                                    r"^(https?://[^/]+/)[^/?]+(\.json\b)",
                                    rf"\1{_quote(str(resolved_code))}\2",
                                    self.fetch_url,
                                )
                                if new_url != self.fetch_url:
                                    _LOGGER.info(
                                        "Resolved HTTP 300 ambiguous station %s to code %s (%s)",
                                        self.fetch_url,
                                        resolved_code,
                                        new_url,
                                    )
                                    self.fetch_url = new_url
                                    continue

                        response.raise_for_status()
                        data = await response.json()
                        if asyncio.iscoroutine(data) or (
                            hasattr(data, "__await__")
                            and not isinstance(data, (dict, list))
                        ):
                            data = await data

                        RESPONSE_CACHE[self.fetch_url] = (now, copy.deepcopy(data))
                        self._raw_api_data = data
                        self._last_api_fetch = now.timestamp()
                        break  # Success, exit retry loop
                except aiohttp.ClientResponseError as err:
                    if err.status == 429:
                        self._last_api_fetch = now.timestamp()
                        _LOGGER.warning(
                            "Rate limit hit for %s (429 Too Many Requests). Skipping retries.",
                            self.fetch_url,
                        )
                        if self._last_valid_value:
                            return self._last_valid_value
                        raise UpdateFailed(
                            f"Rate limited (429) while fetching {self.fetch_url}"
                        )
                    if err.status in (500, 502, 503, 504):
                        _LOGGER.warning(
                            "Temporary gateway error (%s) fetching %s. Retrying...",
                            err.status,
                            self.fetch_url,
                        )
                    if attempt < max_retries:
                        _LOGGER.debug(
                            "Attempt %d failed fetching data from %s: %s. Retrying in %d seconds...",
                            attempt + 1,
                            self.fetch_url,
                            str(err) or type(err).__name__,
                            retry_delay,
                        )
                        await asyncio.sleep(retry_delay)
                        retry_delay *= 2  # Exponential backoff
                    else:
                        if err.status in (500, 502, 503, 504):
                            _LOGGER.warning(
                                "Failed to fetch data from %s after %d retries: %s",
                                self.fetch_url,
                                max_retries,
                                err,
                            )
                        else:
                            _LOGGER.warning(
                                "Failed to fetch data from %s after %d retries: %s",
                                self.fetch_url,
                                max_retries,
                                err,
                            )
                            # Activate Repairs issue only for non-gateway errors
                            self._handle_update_error(str(err))
                        # Throttle the next API fetch so repeated failures respect
                        # the configured interval instead of hammering the server.
                        self._last_api_fetch = now.timestamp()
                        if self._last_valid_value is not None:
                            return self._last_valid_value
                        return []
                except UpdateFailed:
                    raise
                except (
                    TimeoutError,
                    aiohttp.ClientError,
                    ValueError,
                    Exception,
                ) as err:
                    status_code = getattr(err, "status", None)
                    if status_code in (500, 502, 503, 504):
                        _LOGGER.warning(
                            "Temporary gateway error (%s) fetching %s. Retrying...",
                            status_code,
                            self.fetch_url,
                        )
                    if attempt < max_retries:
                        _LOGGER.debug(
                            "Attempt %d failed fetching data from %s: %s. Retrying in %d seconds...",
                            attempt + 1,
                            self.fetch_url,
                            str(err) or type(err).__name__,
                            retry_delay,
                        )
                        await asyncio.sleep(retry_delay)
                        retry_delay *= 2  # Exponential backoff
                    else:
                        if status_code in (500, 502, 503, 504):
                            _LOGGER.warning(
                                "Failed to fetch data from %s after %d retries: %s",
                                self.fetch_url,
                                max_retries,
                                err,
                            )
                        else:
                            _LOGGER.warning(
                                "Failed to fetch data from %s after %d retries: %s",
                                self.fetch_url,
                                max_retries,
                                err,
                            )
                            # Activate Repairs issue only for non-gateway errors
                            self._handle_update_error(str(err))
                        # Throttle the next API fetch so repeated failures respect
                        # the configured interval instead of hammering the server.
                        self._last_api_fetch = now.timestamp()
                        if self._last_valid_value is not None:
                            return self._last_valid_value
                        return []

        if not isinstance(data, dict):
            _LOGGER.error("Expected dict from API, got %s", type(data))
            if self._last_valid_value:
                return self._last_valid_value
            raise UpdateFailed(f"Expected dict from API, got {type(data)}")

        raw_departures = data.get("departures", [])
        if raw_departures is None:
            _LOGGER.warning("Encountered empty departures list, skipping.")
            return self._last_valid_value or []

        _LOGGER.debug(
            "Data fetched successfully: %s",
            str(data)[:350] + ("..." if len(str(data)) > 350 else ""),
        )

        # Set last_update timestamp
        now = dt_util.now()
        today = now.date()
        self.last_update = now

        # Success! Clear any error tracking and repair issues
        self._consecutive_errors = 0
        self._last_error_message = None
        self._last_successful_update = now
        self._stale_issue_raised = False
        if self.config_entry:
            repairs.clear_all_issues_for_entry(self.hass, self.config_entry.entry_id)
        # --- PRE-PROCESSING: Parse time for all departures ---
        departures_with_time = []
        # Use a deep copy to avoid modifying the cached/mock objects in-place
        for departure in copy.deepcopy(raw_departures):
            if not departure:
                continue

            departure_time_str = (
                departure.get("scheduledDeparture")
                or departure.get("sched_dep")
                or departure.get("scheduledArrival")
                or departure.get("sched_arr")
                or departure.get("scheduledTime")
                or departure.get("dep")
                or departure.get("datetime")
            )

            if not departure_time_str:
                _LOGGER.warning(
                    "No valid departure time found for entry, skipping: %s",
                    departure,
                )
                continue

            # Use centralized robust parsing
            departure_time_obj = parse_datetime_flexible(departure_time_str, now)

            if not departure_time_obj:
                _LOGGER.error(
                    "Invalid time format, skipping departure: %s",
                    departure_time_str,
                )
                continue

            # Excluded Direction filter
            if self.excluded_directions:
                departure_direction = departure.get("direction")
                if (
                    departure_direction
                    and self.excluded_directions.lower() in departure_direction.lower()
                ):
                    _LOGGER.debug(
                        "Skipping departure due to excluded direction match. Excluded: '%s', actual: '%s'",
                        self.excluded_directions,
                        departure_direction,
                    )
                    continue

            departure["departure_datetime"] = departure_time_obj
            departures_with_time.append(departure)

        departures_to_process = departures_with_time

        # --- DEDUPLICATION STEP ---
        if self.deduplicate_departures:
            _LOGGER.debug(
                "Deduplication is enabled. Processing %d departures.",
                len(departures_with_time),
            )
            # Sort by time to ensure we process trips in chronological order
            departures_to_process.sort(key=lambda d: d["departure_datetime"])

            final_departures = []
            # Keep track of the last processed departure for each unique key to handle multiple trips per line
            last_kept_for_key: dict[Any, dict[str, Any]] = {}

            for departure in departures_to_process:
                # Resolve the unique trip identifier using the configured key template
                key_trip_id = ""
                raw_key_parts = re.findall(r"\{([^}]+)\}", self.deduplicate_key)
                if raw_key_parts:
                    for part in raw_key_parts:
                        val = departure.get(part)
                        if val is not None:
                            # Normalize string components (strip whitespace, lowercase) for robustness
                            if isinstance(val, str):
                                val = val.strip().lower()
                            key_trip_id += str(val)
                else:
                    # Fallback if no placeholders found (legacy behavior or static string)
                    key_trip_id = self.deduplicate_key.strip().lower()

                key_line = (
                    str(departure.get("line") or departure.get("train") or "")
                    .strip()
                    .lower()
                )
                key_dest = str(departure.get("destination") or "").strip().lower()

                # Build the unique key using trip_id if available, otherwise fallback to line+dest
                if key_trip_id:
                    unique_key: Any = key_trip_id
                elif key_line or key_dest:
                    unique_key = (key_line, key_dest)
                else:
                    # If we don't even have line/dest/trip_id, treat as unique to avoid over-deduplication
                    final_departures.append(departure)
                    continue

                if unique_key not in last_kept_for_key:
                    final_departures.append(departure)
                    last_kept_for_key[unique_key] = departure
                else:
                    # We have seen this trip before. Check the time difference with the LAST kept one.
                    existing_departure = last_kept_for_key[unique_key]
                    time_diff = abs(
                        (
                            departure["departure_datetime"]
                            - existing_departure["departure_datetime"]
                        ).total_seconds()
                    )

                    # If the new one is within 2 minutes of the previous one, it's considered a duplicate.
                    if time_diff <= 120:
                        _LOGGER.debug(
                            "Filtering out duplicate departure. Key: %s, Keeping (earlier): %s, Removing (later): %s",
                            unique_key,
                            existing_departure.get(
                                "id", existing_departure.get("line")
                            ),
                            departure.get("id", departure.get("line")),
                        )
                        continue
                    else:
                        # Time difference is large enough (> 2 mins). This is a NEW trip for the same key.
                        final_departures.append(departure)
                        last_kept_for_key[unique_key] = departure

            departures_to_process = final_departures
            _LOGGER.debug(
                "Deduplication complete. Remaining departures: %d",
                len(departures_to_process),
            )

        # --- EXTRACT MESSAGES & DISTURBANCES ---
        station_messages_list = []
        seen_messages = set()
        raw_elevator_issues_list = []
        seen_elevator_issues = set()

        for departure in departures_to_process:
            train_name = departure.get("train", "")
            messages = departure.get("messages", {})
            if isinstance(messages, dict):
                for msg_type, msg_list in messages.items():
                    if isinstance(msg_list, list):
                        for m in msg_list:
                            msg_text = ""
                            if isinstance(m, dict):
                                msg_text = m.get("text", "")
                            elif isinstance(m, str):
                                msg_text = m

                            if msg_text:
                                msg_key = (msg_text, msg_type, train_name)
                                if msg_key not in seen_messages:
                                    seen_messages.add(msg_key)
                                    station_messages_list.append(
                                        {
                                            "text": msg_text,
                                            "type": msg_type,
                                            "train": train_name,
                                        }
                                    )

                                # Process for elevator/escalator issues
                                lower_text = msg_text.lower()
                                keywords = [
                                    "aufzug",
                                    "aufzüge",
                                    "fahrstuhl",
                                    "lift",
                                    "rolltreppe",
                                ]
                                if any(k in lower_text for k in keywords):
                                    working_keywords = [
                                        "in betrieb",
                                        "ok",
                                        "behoben",
                                        "funktioniert wieder",
                                        "verfügbar",
                                    ]
                                    if (
                                        not any(
                                            wk in lower_text for wk in working_keywords
                                        )
                                        and msg_text not in seen_elevator_issues
                                    ):
                                        seen_elevator_issues.add(msg_text)
                                        raw_elevator_issues_list.append(msg_text)
            elif isinstance(messages, list):
                for m in messages:
                    msg_text = ""
                    msg_type = "general"
                    if isinstance(m, dict):
                        msg_text = m.get("text", "")
                        msg_type = m.get("type", "general")
                    elif isinstance(m, str):
                        msg_text = m

                    if msg_text:
                        msg_key = (msg_text, msg_type, train_name)
                        if msg_key not in seen_messages:
                            seen_messages.add(msg_key)
                            station_messages_list.append(
                                {
                                    "text": msg_text,
                                    "type": msg_type,
                                    "train": train_name,
                                }
                            )

                        # Process for elevator/escalator issues
                        lower_text = msg_text.lower()
                        keywords = [
                            "aufzug",
                            "aufzüge",
                            "fahrstuhl",
                            "lift",
                            "rolltreppe",
                        ]
                        if any(k in lower_text for k in keywords):
                            working_keywords = [
                                "in betrieb",
                                "ok",
                                "behoben",
                                "funktioniert wieder",
                                "verfügbar",
                            ]
                            if (
                                not any(wk in lower_text for wk in working_keywords)
                                and msg_text not in seen_elevator_issues
                            ):
                                seen_elevator_issues.add(msg_text)
                                raw_elevator_issues_list.append(msg_text)

        self.station_messages = station_messages_list
        self.raw_elevator_issues = raw_elevator_issues_list

        # --- MAIN FILTERING AND PROCESSING ---
        filtered_departures: list[dict[str, Any]] = []
        current_size = 2  # Estimate for empty list '[]'

        # Map the configured ignored train types to the normalized values for correct comparison.
        # e.g., if config is ['S'], this becomes {'S-Bahn'}.
        ignored_train_types = self.ignored_train_types
        mapped_ignored_train_types = {
            TRAIN_TYPE_MAPPING.get(t, t) for t in ignored_train_types
        }

        # Some data sources might use other values, ensure compatibility.
        if "S" in ignored_train_types:
            mapped_ignored_train_types.add("S-Bahn")
            mapped_ignored_train_types.add("s_bahn")
        if "StadtBus" in ignored_train_types:
            mapped_ignored_train_types.add("MetroBus")
            mapped_ignored_train_types.add("bus")
        if "F" in ignored_train_types:
            mapped_ignored_train_types.add("Fernverkehr")
            mapped_ignored_train_types.add("long_distance")
        if "N" in ignored_train_types:
            mapped_ignored_train_types.add("Regionalverkehr")
            mapped_ignored_train_types.add("regional_db")

        if mapped_ignored_train_types:
            _LOGGER.debug(
                "Ignoring train types (mapped): %s",
                mapped_ignored_train_types,
            )

        for departure in departures_to_process:
            _LOGGER.debug("Processing departure: %s", departure)

            # Direction filter
            if self.direction:
                departure_direction = departure.get("direction")
                if (
                    not departure_direction
                    or self.direction.lower() not in departure_direction.lower()
                ):
                    _LOGGER.debug(
                        "Skipping departure due to direction mismatch. Required: '%s', actual: '%s'",
                        self.direction,
                        departure_direction,
                    )
                    continue

            if not self.keep_endstation:
                dest = str(departure.get("destination", "")).strip().lower()
                stat = str(self.station).strip().lower()
                if dest == stat:
                    _LOGGER.debug(
                        "Skipping departure as %s is the final stop (normalized destination match).",
                        self.station,
                    )
                    continue

            is_cancelled = (
                departure.get("cancelled", False)
                or departure.get("isCancelled", False)
                or departure.get("is_cancelled", False)
            )
            departure["is_cancelled"] = is_cancelled  # Normalize

            if self.exclude_cancelled and is_cancelled:
                _LOGGER.debug(
                    "Skipping cancelled departure: %s",
                    departure,
                )
                continue

            # Platform filter (LOCAL)
            if self.platforms and not self._platforms_filtered_server_side:
                departure_platform = str(departure.get("platform") or "")
                # Allow multiple platforms separated by comma in config
                allowed_platforms = [
                    p.strip() for p in self.platforms.split(",") if p.strip()
                ]
                if allowed_platforms and departure_platform not in allowed_platforms:
                    _LOGGER.debug(
                        "Skipping departure due to platform mismatch. Allowed: %s, actual: '%s'",
                        allowed_platforms,
                        departure_platform,
                    )
                    continue

            # Via Stations filter (LOCAL)
            if self.via_stations and not self._via_filtered_server_side:
                # Check both "route" (list of dicts) and "via" (list of strings)
                route_raw = departure.get("route") or []
                via_raw = departure.get("via") or []

                # Consolidate all station names into a lowercase set for matching
                stations_on_route = set()

                # Process route list
                for stop in route_raw:
                    if isinstance(stop, dict):
                        stations_on_route.add(stop.get("name", "").lower())
                    else:
                        stations_on_route.add(str(stop).lower())

                # Process via list
                for stop in via_raw:
                    stations_on_route.add(str(stop).lower())

                # Also include destination in the check
                dest = departure.get("destination", "").lower()
                if dest:
                    stations_on_route.add(dest)

                via_matches = [
                    v.lower() in stations_on_route for v in self.via_stations
                ]

                if self.via_stations_logic == "AND":
                    matches = all(via_matches)
                else:
                    matches = any(via_matches)

                if not matches:
                    _LOGGER.debug(
                        "Skipping departure due to via station mismatch (%s). Required: %s, route: %s",
                        self.via_stations_logic,
                        self.via_stations,
                        list(stations_on_route),
                    )
                    continue

            # Get train classes from the departure data.
            train_classes = (
                departure.get("trainClasses")
                or departure.get("train_type")
                or departure.get("type", [])
            )

            if isinstance(train_classes, str):
                train_classes = [train_classes]

            # Check if this departure represents a bus or rail replacement service
            train_name_raw = str(departure.get("train", ""))
            train_name_upper = train_name_raw.upper()
            is_bus_or_sev = (
                train_name_upper.startswith("BUS ")
                or train_name_upper == "BUS"
                or "ERSATZVERKEHR" in train_name_upper
                or "SEV" in train_name_upper
            )

            # Check messages for replacement service (code SV or text Ersatzverkehr)
            raw_dep_messages = departure.get("messages", [])
            dep_msg_list: list[dict[str, Any]] = []
            if isinstance(raw_dep_messages, dict):
                for m_sub in raw_dep_messages.values():
                    if isinstance(m_sub, list):
                        dep_msg_list.extend([m for m in m_sub if isinstance(m, dict)])
            elif isinstance(raw_dep_messages, list):
                dep_msg_list.extend(
                    [m for m in raw_dep_messages if isinstance(m, dict)]
                )

            has_sev_message = any(
                str(m.get("code", "")).upper() == "SV"
                or "ersatzverkehr" in str(m.get("text", "")).lower()
                for m in dep_msg_list
            )
            is_replacement = is_bus_or_sev or has_sev_message
            departure["is_replacement"] = is_replacement

            # If the API returns an empty list, we try to infer it from the train name.
            if is_bus_or_sev:
                api_classes_to_process = ["Bus"]
            elif not train_classes and isinstance(train_classes, list):
                train_name = train_name_upper
                if (
                    "ICE" in train_name
                    or "IC" in train_name
                    or "EC" in train_name
                    or "TGV" in train_name
                ):
                    api_classes_to_process = ["ICE"]
                elif "RE" in train_name:
                    api_classes_to_process = ["RE"]
                elif "RB" in train_name:
                    api_classes_to_process = ["RB"]
                elif "S " in train_name or "S1" in train_name or "S2" in train_name:
                    api_classes_to_process = ["S"]
                else:
                    api_classes_to_process = [""]
            else:
                api_classes_to_process = train_classes

            # Normalize the train classes from the API using the mapping.
            mapped_api_classes = {
                TRAIN_TYPE_MAPPING.get(tc, tc) for tc in api_classes_to_process
            }

            # Update the departure data with the normalized, more descriptive train classes.
            departure["trainClasses"] = list(mapped_api_classes)

            # Filter if any of the departure's train classes are in the ignored list.
            if mapped_ignored_train_types and not mapped_api_classes.isdisjoint(
                mapped_ignored_train_types
            ):
                _LOGGER.debug(
                    "Ignoring departure due to train class. Mapped classes: %s",
                    mapped_api_classes,
                )
                continue

            departure_time = departure["departure_datetime"]

            delay_departure = (
                departure.get("delayDeparture")
                or departure.get("dep_delay")
                or departure.get("delay")
            )
            try:
                if delay_departure is None or delay_departure == "":
                    delay_departure = 0
                else:
                    delay_departure = int(delay_departure)
            except ValueError:
                delay_departure = 0

            departure["delay"] = delay_departure  # Normalization

            departure_time_adjusted = None
            if departure_time and delay_departure is not None:
                departure_time_adjusted = departure_time + timedelta(
                    minutes=delay_departure
                )
                # Keep existing human-readable time string
                departure["departure_current"] = (
                    departure_time_adjusted.strftime("%Y-%m-%dT%H:%M")
                    if departure_time_adjusted.date() != today
                    else departure_time_adjusted.strftime("%H:%M")
                )
                # Add new machine-readable Unix timestamp (Real-time)
                departure["departure_timestamp"] = int(
                    departure_time_adjusted.timestamp()
                )
                # Add stable scheduled timestamp for history tracking
                departure["scheduled_timestamp"] = int(departure_time.timestamp())

            if self.show_occupancy:
                occupancy = departure.get("occupancy")
                if occupancy:
                    departure["occupancy"] = occupancy
            else:
                # Explicitly remove occupancy if disabled
                departure.pop("occupancy", None)

            # Platform change detection
            platform = departure.get("platform")
            scheduled_platform = departure.get("scheduledPlatform")
            if platform and scheduled_platform and platform != scheduled_platform:
                departure["changed_platform"] = True
            else:
                departure["changed_platform"] = False

            # Wagon Order (Pass-through + Sector Extraction + HTML Generation)
            wagon_order_data = departure.get("wagonorder")
            if wagon_order_data:
                # If it's a list, it's the detailed structure
                if isinstance(wagon_order_data, list):
                    wagon_info = self._process_wagon_order(wagon_order_data)
                    if wagon_info:
                        departure["wagon_order_html"] = wagon_info.get("text")
                        departure["wagon_order_structured"] = wagon_info.get(
                            "structured"
                        )
                departure["wagon_order"] = wagon_order_data

            # Extract sectors from platform string (e.g. "5 D-G")
            if platform and isinstance(platform, str):
                # Matches " D-G", " A", " A-C", with leading space or start
                sector_match = re.search(r"\s([A-G](-[A-G])?)$", platform)
                if sector_match:
                    departure["platform_sectors"] = sector_match.group(1)

            # QoS (Pass-through + Message Parsing)
            if "qos" in departure:
                pass

            # Parse facilities from messages
            facilities = {}
            msg_texts = []
            if "messages" in departure and isinstance(departure["messages"], dict):
                for msg_list in departure["messages"].values():
                    if isinstance(msg_list, list):
                        for msg in msg_list:
                            if isinstance(msg, dict):
                                msg_texts.append(msg.get("text", ""))

            for text in msg_texts:
                lower_text = text.lower()
                if ("wlan" in lower_text or "wifi" in lower_text) and (
                    "nicht" in lower_text
                    or "gestört" in lower_text
                    or "ausfall" in lower_text
                    or "defekt" in lower_text
                ):
                    facilities["wifi"] = False
                if (
                    "bistro" in lower_text
                    or "restaurant" in lower_text
                    or "catering" in lower_text
                ) and (
                    "nicht" in lower_text
                    or "gestört" in lower_text
                    or "geschlossen" in lower_text
                ):
                    facilities["bistro"] = False

            if facilities:
                departure["facilities"] = facilities

            # Retain simplified departure messages (text and code) for templates and conditions
            dep_messages_cleaned = []
            if isinstance(departure.get("messages"), list):
                for m in departure["messages"]:
                    if isinstance(m, dict):
                        txt = m.get("text") or m.get("short") or ""
                        if txt:
                            item = {"text": txt}
                            if m.get("code"):
                                item["code"] = m["code"]
                            dep_messages_cleaned.append(item)
                    elif isinstance(m, str) and m.strip():
                        dep_messages_cleaned.append({"text": m.strip()})
            elif isinstance(departure.get("messages"), dict):
                for m_list in departure["messages"].values():
                    if isinstance(m_list, list):
                        for m in m_list:
                            if isinstance(m, dict):
                                txt = m.get("text") or m.get("short") or ""
                                if txt:
                                    item = {"text": txt}
                                    if m.get("code"):
                                        item["code"] = m["code"]
                                    dep_messages_cleaned.append(item)
                            elif isinstance(m, str) and m.strip():
                                dep_messages_cleaned.append({"text": m.strip()})
            departure["messages"] = dep_messages_cleaned

            # Real-time Route Progress
            route_details = []
            if "route" in departure and isinstance(departure["route"], list):
                for stop in departure["route"]:
                    if isinstance(stop, dict):
                        stop_name = stop.get("name")
                        if stop_name:
                            details = {"name": stop_name}
                            # Add delay info if available
                            if "arr_delay" in stop:
                                details["arr_delay"] = stop["arr_delay"]
                            if "dep_delay" in stop:
                                details["dep_delay"] = stop["dep_delay"]
                            route_details.append(details)
                    elif isinstance(stop, str):
                        # Handle simple string list
                        route_details.append({"name": stop})

            if route_details:
                departure["route_details"] = route_details

            # Trip-ID
            departure["trip_id"] = departure.get("trainId") or departure.get("tripId")

            scheduled_arrival = departure.get("scheduledArrival")
            delay_arrival = departure.get("delayArrival")
            try:
                if delay_arrival is None or delay_arrival == "":
                    delay_arrival = 0
                else:
                    delay_arrival = int(delay_arrival)
            except ValueError:
                delay_arrival = 0

            departure["delay_arrival"] = delay_arrival  # Normalization

            arrival_time_adjusted = None
            if scheduled_arrival is not None:
                # Use robust centralized parsing
                arrival_time = parse_datetime_flexible(scheduled_arrival, now)

                if arrival_time:
                    arrival_delay = int(delay_arrival)
                    arrival_time_adjusted = arrival_time + timedelta(
                        minutes=arrival_delay
                    )
                    # Keep existing human-readable time string
                    departure["arrival_current"] = (
                        arrival_time_adjusted.strftime("%Y-%m-%dT%H:%M")
                        if arrival_time_adjusted.date() != today
                        else arrival_time_adjusted.strftime("%H:%M")
                    )
                    # Add new machine-readable Unix timestamp
                    departure["arrival_timestamp"] = int(
                        arrival_time_adjusted.timestamp()
                    )
                else:
                    _LOGGER.error(
                        "Invalid time format for scheduledArrival: %s",
                        scheduled_arrival,
                    )

            # Fallback for arrival time if not present
            if "arrival_current" not in departure and departure.get(
                "departure_current"
            ):
                departure["arrival_current"] = departure.get("departure_current")
            # Fallback for the new timestamp attribute
            if "arrival_timestamp" not in departure and departure.get(
                "departure_timestamp"
            ):
                departure["arrival_timestamp"] = departure.get("departure_timestamp")

            effective_departure_time = departure_time
            if not self.drop_late_trains:
                effective_departure_time += timedelta(minutes=delay_departure or 0)

            # Remove route attributes to lower sensor size limit
            if not self.detailed:
                for key in [
                    "id",
                    "stop_id_num",
                    "stateless",
                    "key",
                    "mot",
                ]:
                    departure.pop(key, None)
                allowed_null_keys = {
                    "scheduledDeparture",
                    "scheduledTime",
                    "delay",
                    "delayDeparture",
                    "scheduledArrival",
                    "arrival_current",
                    "departure_current",
                    "sched_dep",
                    "sched_arr",
                    "dep",
                    "datetime",
                    "trip_id",  # Ensure trip_id is allowed to be None
                    "platform",
                    "scheduledPlatform",
                }
                keys_to_remove = [
                    k
                    for k, v in departure.items()
                    if (v is None or (isinstance(v, str) and not v.strip()))
                    and k not in allowed_null_keys
                ]
                for key in keys_to_remove:
                    departure.pop(key)

            if not self.keep_route:
                for key in ["route", "via", "prev_route", "next_route"]:
                    departure.pop(key, None)

            # departure_datetime is needed for _update_history below,
            # so we don't pop it here anymore. It's cleaned up after the loop if needed.

            departure_seconds = (effective_departure_time - now).total_seconds()
            if departure_seconds >= self.offset:
                # Compute size with candidate included
                # We do this by serializing iteratively and checking size.
                try:
                    # Serialize just this item
                    item_json = json.dumps(departure, default=simple_serializer)
                    item_size = len(item_json)

                    # Calculate overhead: comma separator if list is not empty
                    overhead = 1 if filtered_departures else 0

                    potential_size = current_size + item_size + overhead

                    if potential_size > self.max_size_bytes:
                        _LOGGER.info(
                            "Filtered departures JSON size would exceed limit: %d bytes (limit %d) for entry: %s. Stopping here.",
                            potential_size,
                            self.max_size_bytes,
                            self.station,
                        )
                        break

                    filtered_departures.append(departure)
                    current_size += item_size + overhead

                except (TypeError, ValueError) as e:
                    _LOGGER.error("Failed to serialize departure for size check: %s", e)
                    continue

        _LOGGER.debug(
            "Number of departures added to the filtered list: %d",
            len(filtered_departures),
        )

        # Alternative Connections
        # For each departure, find other trains going to the same destination
        # that depart later. This helps users find backup options.
        if self.detailed and len(filtered_departures) > 1:
            for i, dep in enumerate(filtered_departures):
                dest_search: str | None = dep.get("destination")
                if not dest_search:
                    continue

                alternatives = []
                for j, other_dep in enumerate(filtered_departures):
                    if i == j:
                        continue
                    if other_dep.get("destination") == dest_search:
                        # Only include if it departs later
                        my_time = dep.get("departure_timestamp")
                        other_time = other_dep.get("departure_timestamp")
                        if my_time and other_time and other_time > my_time:
                            alternatives.append(
                                {
                                    "train": other_dep.get("train"),
                                    "scheduledDeparture": other_dep.get(
                                        "scheduledDeparture"
                                    ),
                                    "platform": other_dep.get("platform"),
                                }
                            )

                if alternatives:
                    dep["alternative_connections"] = list(alternatives)[
                        :3
                    ]  # Limit to 3

        # Punctuality Statistics
        # We track history for ALL departures that passed deduplication,
        # so the stats represent the station overall, not just the filtered subset.
        self._update_history(departures_to_process)

        # Cleanup temporary objects used for history calculation
        for dep in departures_to_process:
            dep.pop("departure_datetime", None)
            dep.pop("scheduled_timestamp", None)

        # Favorite Trains Filtering
        if self.favorite_trains:
            fav_filtered = []
            for dep in filtered_departures:
                train_name = dep.get("train", "")
                if any(fav in train_name for fav in self.favorite_trains):
                    fav_filtered.append(dep)
            filtered_departures = fav_filtered
            _LOGGER.debug(
                "Filtered departures by favorite trains. Remaining: %d",
                len(filtered_departures),
            )

        if filtered_departures:
            # Cache the visible ones if available
            self._last_valid_value = list(filtered_departures)

            # Real-time Connection Tracking
            if self.tracked_connections:
                for dep in filtered_departures:
                    my_train_id = dep.get("train")
                    if not my_train_id:
                        continue

                    conn_config = self.tracked_connections.get(my_train_id)
                    if not conn_config:
                        trip_id = dep.get("trip_id")
                        if trip_id:
                            conn_config = self.tracked_connections.get(trip_id)

                    if conn_config:
                        change_station = conn_config["change_station"]
                        # If we have trip_id, we can potentially get full route.
                        # For now, let's just make the second API call.
                        next_train_id = conn_config["next_train_id"]
                        next_dep = await self._get_train_departure_at_station(
                            change_station, next_train_id
                        )

                        if next_dep:
                            dep["connection_info"] = {
                                "target_train": next_dep.get("train"),
                                "target_platform": next_dep.get("platform"),
                                "target_delay": next_dep.get("delayDeparture"),
                                "transfer_station": change_station,
                            }

            return list(filtered_departures)[: int(self.next_departures)]
        else:
            _LOGGER.debug(
                "Departures fetched but all were filtered out. Using cached data."
            )
            return self._last_valid_value or []
