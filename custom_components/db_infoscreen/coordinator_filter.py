"""Filtering and JSON-size-bounded selection helpers for DBInfoScreenCoordinator."""

from __future__ import annotations

import json
import logging
import re
from datetime import timedelta
from typing import Any

from .const import TRAIN_TYPE_MAPPING
from .coordinator_enrich import enrich_departure
from .utils import simple_serializer

_LOGGER = logging.getLogger(__name__)


def filter_and_enrich_departures(
    coord: Any,
    departures_to_process: list[dict[str, Any]],
    now: Any,
    today: Any,
) -> list[dict[str, Any]]:
    """Filter departures according to coordinator options and enrich accepted items."""
    self = coord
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
                    stop_name = stop.get("name")
                    if stop_name:
                        stations_on_route.add(str(stop_name).lower())
                else:
                    stations_on_route.add(str(stop).lower())

            # Process via list
            for stop in via_raw:
                stations_on_route.add(str(stop).lower())

            # Also include destination in the check
            dest = str(departure.get("destination") or "").lower()
            if dest:
                stations_on_route.add(dest)

            via_matches = [v.lower() in stations_on_route for v in self.via_stations]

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
            or departure.get("type")
            or []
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
            dep_msg_list.extend([m for m in raw_dep_messages if isinstance(m, dict)])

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
            elif "S " in train_name or re.search(r"\bS\d+", train_name):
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
            departure["departure_timestamp"] = int(departure_time_adjusted.timestamp())
            # Add stable scheduled timestamp for history tracking
            departure["scheduled_timestamp"] = int(departure_time.timestamp())

        if self.show_occupancy:
            occupancy = departure.get("occupancy")
            if occupancy:
                departure["occupancy"] = occupancy
        else:
            # Explicitly remove occupancy if disabled
            departure.pop("occupancy", None)

        effective_departure_time = enrich_departure(
            self, departure, now, today, departure_time, delay_departure
        )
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
                _LOGGER.error(
                    "Failed to serialize departure for size check: %s: %s",
                    type(e).__name__,
                    e,
                )
                continue
    _LOGGER.debug(
        "Number of departures added to the filtered list: %d",
        len(filtered_departures),
    )
    return filtered_departures
