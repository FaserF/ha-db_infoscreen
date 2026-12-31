"""Extracted methods (part 1) for DBInfoScreenCoordinator."""

from __future__ import annotations

import asyncio
import copy
import logging
import re
from datetime import UTC, datetime, timedelta
from typing import TYPE_CHECKING, Any
from urllib.parse import quote

from homeassistant.helpers.aiohttp_client import (
    async_get_clientsession,  # noqa: F401
)
from homeassistant.util import dt as dt_util

import custom_components.db_infoscreen as _pkg

from . import RESPONSE_CACHE, repairs

if TYPE_CHECKING:
    from homeassistant import config_entries
    from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)


class _DBInfoScreenCoordinatorPart1Mixin:
    """Mixin part 1 for DBInfoScreenCoordinator."""

    if TYPE_CHECKING:
        hass: HomeAssistant
        config_entry: config_entries.ConfigEntry | None
        station: Any
        data_source: str
        cache_ttl: timedelta
        watched_trips: dict[str, dict[str, Any]]
        departure_history: dict[str, Any]
        _base_url: str
        _consecutive_errors: int
        _last_error_message: str | None
        _last_successful_update: datetime | None
        _stale_issue_raised: bool

    async def _check_watched_trips(self, departures: Any) -> None:
        """Check for important updates on watched trains and send notifications."""
        if not self.watched_trips:
            return

        to_remove = []

        for train_id_to_watch, watch_config in self.watched_trips.items():
            # Find the trip in current departures
            trip_found = None
            for dep in departures:
                if (
                    dep.get("train") == train_id_to_watch
                    or dep.get("trip_id") == train_id_to_watch
                ):
                    trip_found = dep
                    break

            if not trip_found:
                # Increment missed counter
                # watch_config should not be None here as it comes from keys()
                missed = int(watch_config.get("missed_update_count") or 0) + 1
                watch_config["missed_update_count"] = missed
                if missed >= 3:
                    to_remove.append(train_id_to_watch)
                continue

            # Found it, reset counter
            watch_config["missed_update_count"] = 0

            delay = (
                trip_found.get("delay")
                if "delay" in trip_found
                else trip_found.get("delayDeparture", 0)
            )
            platform = trip_found.get("platform")
            is_cancelled = (
                trip_found.get("is_cancelled")
                if "is_cancelled" in trip_found
                else (
                    trip_found.get("cancelled", False)
                    or trip_found.get("isCancelled", False)
                )
            )
            destination = trip_found.get("destination")

            notify = False
            message = f"Update for {trip_found.get('train')} to {destination}: "

            # 1. Check Delay
            try:
                if watch_config is not None:
                    delay_int = int(delay) if delay else 0
                    current_threshold = watch_config.get("delay_threshold")
                    threshold = int(
                        current_threshold if current_threshold is not None else 0
                    )
                    last_delay = watch_config.get("last_notified_delay")
                    if delay_int >= threshold and delay_int != last_delay:
                        notify = True
                        message += f"Delay is now {delay_int} min. "
                        watch_config["last_notified_delay"] = delay_int
            except (ValueError, TypeError) as err:
                _LOGGER.debug(
                    "Ignoring invalid delay/threshold for watch %s: %s: %s",
                    train_id_to_watch,
                    type(err).__name__,
                    err,
                )

            # 2. Check Platform
            if (
                watch_config["notify_on_platform_change"]
                and platform
                and platform != watch_config["last_notified_platform"]
            ):
                if watch_config["last_notified_platform"] is not None:
                    notify = True
                    message += f"Platform changed to {platform}. "
                watch_config["last_notified_platform"] = platform

            # 3. Check Cancellation
            if (
                watch_config["notify_on_cancellation"]
                and is_cancelled
                and not watch_config["last_notified_cancellation"]
            ):
                notify = True
                message += "Train is CANCELLED! "
                watch_config["last_notified_cancellation"] = True

            if notify:
                try:
                    if watch_config is None or not watch_config.get("notify_service"):
                        raise ValueError("No notify service configured")

                    if "." not in str(watch_config["notify_service"]):
                        raise ValueError("Invalid notify service format (missing '.')")

                    service_parts = str(watch_config["notify_service"]).split(".")
                    domain = service_parts[0]
                    service = ".".join(service_parts[1:])

                    if not domain or not service:
                        raise ValueError(
                            "Invalid notify service format (empty domain or service)"
                        )

                    await self.hass.services.async_call(
                        domain, service, {"message": message, "title": "🚆 DB Watcher"}
                    )
                    _LOGGER.info(
                        "Sent notification for trip %s: %s", train_id_to_watch, message
                    )
                except Exception as e:  # noqa: BLE001
                    _LOGGER.error(
                        "Failed to send notification for trip %s: %s: %s",
                        train_id_to_watch,
                        type(e).__name__,
                        e,
                    )

        for train_id in to_remove:
            _LOGGER.debug("Removing stale watch for %s", train_id)
            self.watched_trips.pop(train_id, None)

    async def _get_train_departure_at_station(self, station: Any, train_id: Any) -> Any:
        """
        Fetch departure/arrival information for a specific train at a different station.

        Used for connection tracking to see if a connecting train at a transfer
        station is delayed or on time.
        """
        station_cleaned = " ".join(station.split())
        encoded_station = quote(station_cleaned, safe=",-")
        if encoded_station.endswith("."):
            encoded_station = encoded_station[:-1] + "%2E"
        url = f"{self._base_url}/{encoded_station}.json"

        # Check cache
        if url in RESPONSE_CACHE:
            timestamp, cached_data = RESPONSE_CACHE[url]
            if dt_util.now() - timestamp < self.cache_ttl:
                _LOGGER.debug("Using cached response for cascaded fetch at %s", url)
                data = copy.deepcopy(cached_data)
            else:
                del RESPONSE_CACHE[url]
                data = None
        else:
            data = None

        try:
            if data is None:
                import aiohttp

                session = _pkg.async_get_clientsession(self.hass)
                headers = {
                    # docs-quality: ignore-next-line
                    "User-Agent": "HomeAssistant-DBInfoScreen/2.0 (+https://github.com/FaserF/ha-db_infoscreen)"
                }
                async with session.get(
                    url, headers=headers, timeout=aiohttp.ClientTimeout(total=45)
                ) as response:
                    # Handle both sync and async raise_for_status for better test compatibility
                    response.raise_for_status()

                    data = await response.json()
                    # Fallback for some mock environments where json() returns a coroutine
                    if asyncio.iscoroutine(data) or (
                        hasattr(data, "__await__")
                        and not isinstance(data, (dict, list))
                    ):
                        data = await data

                    # Store in cache - deepcopy to prevent mutation during processing
                    RESPONSE_CACHE[url] = (dt_util.now(), copy.deepcopy(data))

            if not isinstance(data, dict):
                _LOGGER.debug(
                    "Unexpected data type from cascaded fetch for %s: %s",
                    station,
                    type(data),
                )
                return None
            for dep in data.get("departures", []):
                if dep.get("train") == train_id or dep.get("trip_id") == train_id:
                    return dep
        except Exception as e:  # noqa: BLE001
            _LOGGER.debug(
                "Failed to fetch cascaded data for %s: %s: %s",
                station,
                type(e).__name__,
                e,
            )
        return None

    def _update_history(self, departures: Any) -> None:
        """
        Update the 24-hour departure history for punctuality statistics.

        Records the final seen status (delay, cancellation) for each train instance.
        Used to calculate percentage-based punctuality metrics in sensors.
        """
        now_utc = datetime.now(UTC)
        threshold_24h = now_utc - timedelta(hours=24)

        # 1. Purge old history
        self.departure_history = {
            tid: data
            for tid, data in self.departure_history.items()
            if data["timestamp"] > threshold_24h
        }

        # 2. Record/Update current departures
        for dep in departures:
            # Fallback to multiple fields for APIs like AVV buses (EFA/HAFAS)
            train = (
                dep.get("train")
                or dep.get("line")
                or dep.get("number")
                or dep.get("name")
                or dep.get("label")
            )
            trip_id = dep.get("trip_id") or dep.get("tripId") or dep.get("trainId")

            # Use scheduled timestamp for a stable history key (ignores delay changes)
            timestamp = (
                dep.get("scheduled_timestamp")
                or dep.get("departure_timestamp")
                or dep.get("arrival_timestamp")
            )

            if timestamp is None:
                dt_obj = dep.get("departure_datetime")
                if dt_obj is not None:
                    try:
                        timestamp = int(dt_obj.timestamp())
                    except (AttributeError, OSError, OverflowError):
                        timestamp = None

            history_key = (
                trip_id if trip_id else (f"{train}_{timestamp}" if timestamp else None)
            )

            if not history_key or not train:
                _LOGGER.debug(
                    "_update_history: skipping entry with no stable key. train=%s, trip_id=%s, timestamp=%s",
                    train,
                    trip_id,
                    timestamp,
                )
                continue

            # Local normalization for entries skipped in main loop
            raw_delay = (
                dep.get("delay")
                or dep.get("delayDeparture")
                or dep.get("dep_delay")
                or dep.get("delay_dep")
                or dep.get("departureDelay")
                or 0
            )
            try:
                # Handle cases where delay might be a string with units or symbols
                if isinstance(raw_delay, str):
                    # Extract numeric part if it's something like "+5" or "5 min"
                    match = re.search(r"([+-]?\d+)", raw_delay)
                    delay_val = int(match.group(1)) if match else 0
                else:
                    delay_val = int(raw_delay) if raw_delay not in (None, "") else 0
            except (ValueError, TypeError):
                delay_val = 0

            is_cancelled_val = bool(
                dep.get("is_cancelled")
                or dep.get("cancelled")
                or dep.get("isCancelled")
            )

            self.departure_history[history_key] = {
                "train": train,
                "timestamp": (
                    dt_util.utc_from_timestamp(timestamp)
                    if isinstance(timestamp, (int, float))
                    else now_utc
                ),
                "delay": delay_val,
                "delay_arrival": dep.get("delay_arrival", 0),
                "is_cancelled": is_cancelled_val,
            }

    def _handle_update_error(self, error_message: str) -> None:
        """Register a data fetch error and check for stale data issues."""
        if "429" in error_message or "Too Many Requests" in error_message:
            return

        clean_error = error_message.strip() if error_message else ""
        self._last_error_message = (
            clean_error
            if clean_error
            else "Unknown error occurred while connecting to the departure board API."
        )
        self._consecutive_errors += 1
        now = dt_util.now()
        if self.config_entry is None:
            return
        entry_id = self.config_entry.entry_id

        # Check for stale data (24+ hours without successful update)
        if self._last_successful_update:
            hours_since_update = (
                now - self._last_successful_update
            ).total_seconds() / 3600
            if hours_since_update >= 24 and not self._stale_issue_raised:
                self._stale_issue_raised = True
                repairs.create_stale_data_issue(
                    self.hass,
                    entry_id,
                    self.station,
                    int(hours_since_update),
                )
                _LOGGER.warning(
                    "Station %s has not updated successfully for %d hours. Creating repair issue.",
                    self.station,
                    int(hours_since_update),
                )

        # After 3 consecutive errors, create an API error issue
        if self._consecutive_errors >= 3:
            # Check if this might be a permanent station issue
            if self._consecutive_errors >= 30:
                repairs.create_station_unsupported_issue(
                    self.hass,
                    entry_id,
                    self.station,
                    self.data_source,
                )
                if self._consecutive_errors == 30:
                    _LOGGER.warning(
                        "Station %s has failed %d times. May no longer be supported.",
                        self.station,
                        self._consecutive_errors,
                    )
                else:
                    _LOGGER.debug(
                        "Station %s has failed %d times. May no longer be supported.",
                        self.station,
                        self._consecutive_errors,
                    )
            else:
                has_via = (
                    bool(self.via_stations) if hasattr(self, "via_stations") else False
                )
                repairs.create_api_error_issue(
                    self.hass,
                    entry_id,
                    self.station,
                    self._last_error_message,
                    has_via=has_via,
                )
