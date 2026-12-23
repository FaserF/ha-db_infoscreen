"""Departure enrichment and post-processing helpers for DBInfoScreenCoordinator."""

from __future__ import annotations

import logging
import re
from datetime import timedelta
from typing import Any

from .utils import parse_datetime_flexible

_LOGGER = logging.getLogger(__name__)


def enrich_departure(
    coord: Any,
    departure: dict[str, Any],
    now: Any,
    today: Any,
    departure_time: Any,
    delay_departure: Any,
) -> Any:
    """Enrich a single accepted departure with platform, wagon, QoS, and progress metadata."""
    self = coord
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
    return effective_departure_time


async def finalize_departures(
    coord: Any,
    departures_to_process: list[dict[str, Any]],
    filtered_departures: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    """Attach alternative connections, update history, filter favorites, and track connections."""
    self = coord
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
