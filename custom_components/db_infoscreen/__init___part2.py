"""Extracted methods (part 2) for DBInfoScreenCoordinator."""

from __future__ import annotations

import asyncio
import copy
import logging
from datetime import datetime, timedelta
from typing import TYPE_CHECKING, Any

from homeassistant.helpers.aiohttp_client import (
    async_get_clientsession,  # noqa: F401
)

try:
    from homeassistant.helpers.update_coordinator import (  # type: ignore[attr-defined]
        UpdateFailed,
        UpdateFailedUnreachable,
    )
except ImportError:  # Home Assistant < 2026.12
    from homeassistant.helpers.update_coordinator import UpdateFailed

    UpdateFailedUnreachable = UpdateFailed  # type: ignore[misc,assignment]
from homeassistant.util import dt as dt_util

import custom_components.db_infoscreen as _pkg

from . import RESPONSE_CACHE, repairs
from .const import (
    DOMAIN,
)
from .coordinator_enrich import finalize_departures
from .coordinator_filter import filter_and_enrich_departures
from .coordinator_preprocess import preprocess_and_deduplicate
from .utils import (
    prune_response_cache,
)

if TYPE_CHECKING:
    from homeassistant import config_entries
    from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)
_GATEWAY_STATUS_CODES = (500, 502, 503, 504)


def format_exception_detail(err: BaseException) -> str:
    """Return a non-empty, diagnostic string for any exception."""
    err_type = type(err).__name__
    try:
        msg = str(err).strip()
    except (AttributeError, TypeError, ValueError):
        status = getattr(err, "status", None)
        reason = getattr(err, "message", None)
        parts = [
            p
            for p in (str(status) if status is not None else "", str(reason or ""))
            if p
        ]
        msg = ", ".join(parts)
    return f"{err_type}: {msg}" if msg else err_type


def _is_unreachable_error(err: BaseException) -> bool:
    """Return True when the error indicates a network/timeout/reachability issue."""
    if isinstance(err, (TimeoutError, OSError)):
        return True
    mod = type(err).__module__
    name = type(err).__name__
    return mod.startswith("aiohttp") and name in (
        "ClientConnectorError",
        "ClientConnectionError",
        "ClientOSError",
        "ServerDisconnectedError",
        "ServerTimeoutError",
        "ClientConnectorDNSError",
    )


def _format_update_failure(url: str, err: BaseException) -> UpdateFailed:
    """Classify an error into UpdateFailedUnreachable or UpdateFailed."""
    detail = format_exception_detail(err)
    exc_cls = UpdateFailedUnreachable if _is_unreachable_error(err) else UpdateFailed
    return exc_cls(f"Error fetching {url}: {detail}")


class _DBInfoScreenCoordinatorPart2Mixin:
    """Mixin part 2 for DBInfoScreenCoordinator."""

    if TYPE_CHECKING:
        hass: HomeAssistant
        config_entry: config_entries.ConfigEntry | None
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
            import random

            import aiohttp

            session = _pkg.async_get_clientsession(self.hass)
            max_retries = 2
            retry_delay = 1.0

            for attempt in range(max_retries + 1):
                try:
                    headers = {
                        # docs-quality: ignore-next-line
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
                    err_detail = format_exception_detail(err)
                    if err.status == 429:
                        self._last_api_fetch = now.timestamp()
                        self._last_error_message = err_detail
                        _LOGGER.warning(
                            "Rate limit hit for %s (429 Too Many Requests). Skipping retries.",
                            self.fetch_url,
                        )
                        if self._last_valid_value:
                            return self._last_valid_value
                        raise UpdateFailed(
                            f"Rate limited (429) while fetching {self.fetch_url}"
                        )
                    is_gateway = err.status in _GATEWAY_STATUS_CODES
                    if is_gateway:
                        _LOGGER.debug(
                            "Temporary gateway error (%s) fetching %s. Retrying...",
                            err.status,
                            self.fetch_url,
                        )
                    if attempt < max_retries:
                        _LOGGER.debug(
                            "Attempt %d failed fetching data from %s: %s. Retrying in %d seconds...",
                            attempt + 1,
                            self.fetch_url,
                            err_detail,
                            retry_delay,
                        )
                        sleep_for = retry_delay + random.uniform(0.0, 0.5)
                        await asyncio.sleep(sleep_for)
                        retry_delay *= 2  # Exponential backoff
                    else:
                        self._last_error_message = err_detail
                        if is_gateway:
                            _LOGGER.warning(
                                "Temporary gateway error fetching %s after %d retries (%s): %s",
                                self.fetch_url,
                                max_retries,
                                err.status,
                                err_detail,
                            )
                        else:
                            _LOGGER.warning(
                                "Failed to fetch data from %s after %d retries: %s",
                                self.fetch_url,
                                max_retries,
                                err_detail,
                            )
                            # Activate Repairs issue only for non-gateway errors
                            self._handle_update_error(err_detail)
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
                    err_detail = format_exception_detail(err)
                    status_code = getattr(err, "status", None)
                    is_gateway = status_code in _GATEWAY_STATUS_CODES
                    is_unreachable = _is_unreachable_error(err)
                    if is_gateway:
                        _LOGGER.debug(
                            "Temporary gateway error (%s) fetching %s. Retrying...",
                            status_code,
                            self.fetch_url,
                        )
                    if attempt < max_retries:
                        _LOGGER.debug(
                            "Attempt %d failed fetching data from %s: %s. Retrying in %d seconds...",
                            attempt + 1,
                            self.fetch_url,
                            err_detail,
                            retry_delay,
                        )
                        sleep_for = retry_delay + random.uniform(0.0, 0.5)
                        await asyncio.sleep(sleep_for)
                        retry_delay *= 2  # Exponential backoff
                    else:
                        self._last_error_message = err_detail
                        if is_gateway:
                            _LOGGER.warning(
                                "Temporary gateway error fetching %s after %d retries (%s): %s",
                                self.fetch_url,
                                max_retries,
                                status_code,
                                err_detail,
                            )
                        elif is_unreachable:
                            _LOGGER.warning(
                                "Server unreachable fetching %s after %d retries: %s",
                                self.fetch_url,
                                max_retries,
                                err_detail,
                            )
                            self._handle_update_error(err_detail)
                        else:
                            _LOGGER.warning(
                                "Failed to fetch data from %s after %d retries: %s",
                                self.fetch_url,
                                max_retries,
                                err_detail,
                            )
                            # Activate Repairs issue only for non-gateway errors
                            self._handle_update_error(err_detail)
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
        departures_to_process = preprocess_and_deduplicate(
            self, raw_departures, now, today
        )
        filtered_departures = filter_and_enrich_departures(
            self, departures_to_process, now, today
        )
        return await finalize_departures(
            self, departures_to_process, filtered_departures
        )
