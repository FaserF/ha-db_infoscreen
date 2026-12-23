"""Preprocessing, deduplication, and message extraction for departures."""

from __future__ import annotations

import copy
import logging
import re
from typing import TYPE_CHECKING, Any

from .utils import parse_datetime_flexible

if TYPE_CHECKING:
    from datetime import date, datetime

_LOGGER = logging.getLogger(__name__)


def preprocess_and_deduplicate(
    coord: Any,
    raw_departures: list[dict[str, Any]],
    now: datetime,
    today: date,
) -> list[dict[str, Any]]:
    """Parse timestamps, filter excluded directions, deduplicate, and extract messages."""
    self = coord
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
    return departures_to_process
