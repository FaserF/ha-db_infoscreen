"""Binary sensor platform for DB Infoscreen integration."""

from __future__ import annotations

import logging
import re
from typing import Any, cast

from homeassistant.components.binary_sensor import (
    BinarySensorDeviceClass,
    BinarySensorEntity,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity import EntityCategory
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .entity import DBInfoScreenBaseEntity

_LOGGER = logging.getLogger(__name__)


async def async_setup_entry(
    hass: HomeAssistant,
    config_entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up the DB Infoscreen binary sensor platform."""
    coordinator = hass.data[DOMAIN][config_entry.entry_id]

    async_add_entities(
        [
            DBInfoScreenDelayBinarySensor(coordinator, config_entry),
            DBInfoScreenCancellationBinarySensor(coordinator, config_entry),
            DBInfoScreenConnectionBinarySensor(coordinator, config_entry),
            DBInfoScreenPausedBinarySensor(coordinator, config_entry),
        ]
    )

    # Add Elevator Sensors
    # If platforms are filtered, create sensors for those platforms.
    # Priority: Options > Data
    conf = {**config_entry.data, **config_entry.options}
    platforms_str = conf.get("platforms", "")

    unique_platforms = set()
    if platforms_str:
        # Split, strip, filter empty
        parts = [p.strip() for p in platforms_str.split(",")]
        unique_platforms = {p for p in parts if p}

    if unique_platforms:
        for platform in sorted(unique_platforms):
            async_add_entities(
                [DBInfoScreenElevatorBinarySensor(coordinator, config_entry, platform)]
            )
    else:
        async_add_entities(
            [DBInfoScreenElevatorBinarySensor(coordinator, config_entry, None)]
        )


class DBInfoScreenBaseBinarySensor(DBInfoScreenBaseEntity, BinarySensorEntity):
    """Base class for DB Infoscreen binary sensors."""

    def __init__(
        self,
        coordinator: Any,
        config_entry: ConfigEntry,
        station: str | None = None,
    ) -> None:
        """Initialize the binary sensor."""
        super().__init__(coordinator, config_entry)
        self.station_name = station  # Store station or platform context if needed


class DBInfoScreenDelayBinarySensor(DBInfoScreenBaseBinarySensor):
    """Binary sensor that indicates if any train is delayed."""

    _attr_device_class = BinarySensorDeviceClass.PROBLEM
    _attr_has_entity_name = True
    _attr_entity_registry_enabled_default = False

    def __init__(self, coordinator: Any, config_entry: ConfigEntry) -> None:
        """Initialize the delay sensor."""
        super().__init__(coordinator, config_entry)
        self._attr_unique_id = f"db_infoscreen_delay_{config_entry.entry_id}"
        self._attr_translation_key = "delay"
        self._attr_icon = "mdi:clock-alert"

    @property
    def is_on(self) -> bool:
        """Return True if any train is delayed."""
        departures: list[dict[str, Any]] = cast(
            list[dict[str, Any]], self.coordinator.data or []
        )
        for departure in departures:
            delay = departure.get("delay", 0)
            try:
                if delay and int(delay) > 0:
                    return True
            except (ValueError, TypeError) as err:
                _LOGGER.debug(
                    "Ignoring invalid delay value %r: %s: %s",
                    delay,
                    type(err).__name__,
                    err,
                )
        return False

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return additional attributes about delays."""
        departures: list[dict[str, Any]] = cast(
            list[dict[str, Any]], self.coordinator.data or []
        )
        delayed_trains = []
        max_delay = 0

        for departure in departures:
            delay = departure.get("delay", 0)
            try:
                delay_int = int(delay) if delay else 0
                if delay_int > 0:
                    line = departure.get("line", departure.get("train", "Unknown"))
                    destination = departure.get("destination", "Unknown")
                    delayed_trains.append(
                        {
                            "line": line,
                            "destination": destination,
                            "delay_minutes": delay_int,
                        }
                    )
                    max_delay = max(max_delay, delay_int)
            except (ValueError, TypeError) as err:
                _LOGGER.debug(
                    "Ignoring invalid delay value %r in attributes: %s: %s",
                    delay,
                    type(err).__name__,
                    err,
                )

        return {
            "delayed_trains": delayed_trains,
            "delayed_count": len(delayed_trains),
            "max_delay_minutes": max_delay,
        }


class DBInfoScreenCancellationBinarySensor(DBInfoScreenBaseBinarySensor):
    """Binary sensor that indicates if any train is cancelled."""

    _attr_device_class = BinarySensorDeviceClass.PROBLEM
    _attr_has_entity_name = True
    _attr_entity_registry_enabled_default = False

    def __init__(self, coordinator: Any, config_entry: ConfigEntry) -> None:
        """Initialize the cancellation sensor."""
        super().__init__(coordinator, config_entry)
        self._attr_unique_id = f"db_infoscreen_cancelled_{config_entry.entry_id}"
        self._attr_translation_key = "cancellation"
        self._attr_icon = "mdi:train-car-passenger-door"

    @property
    def is_on(self) -> bool:
        """Return True if any train is cancelled."""
        departures: list[dict[str, Any]] = cast(
            list[dict[str, Any]], self.coordinator.data or []
        )
        return any(departure.get("is_cancelled", False) for departure in departures)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return additional attributes about cancellations."""
        departures: list[dict[str, Any]] = cast(
            list[dict[str, Any]], self.coordinator.data or []
        )
        cancelled_trains = []

        for departure in departures:
            if departure.get("is_cancelled", False):
                line = departure.get("line", departure.get("train", "Unknown"))
                destination = departure.get("destination", "Unknown")
                cancelled_trains.append(
                    {
                        "line": line,
                        "destination": destination,
                    }
                )

        return {
            "cancelled_trains": cancelled_trains,
            "cancelled_count": len(cancelled_trains),
        }


class DBInfoScreenConnectionBinarySensor(DBInfoScreenBaseBinarySensor):
    """Binary sensor that indicates if the API connection is healthy."""

    _attr_device_class = BinarySensorDeviceClass.CONNECTIVITY
    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_has_entity_name = True
    _attr_entity_registry_enabled_default = False  # Disabled by default
    _unrecorded_attributes = frozenset({"api_url", "full_api_url"})

    def __init__(self, coordinator: Any, config_entry: ConfigEntry) -> None:
        """Initialize the connection sensor."""
        super().__init__(coordinator, config_entry)
        self._attr_unique_id = f"db_infoscreen_connection_{config_entry.entry_id}"
        self._attr_translation_key = "api_connection"
        self._attr_icon = "mdi:api"

    @property
    def is_on(self) -> bool:
        """Return True if connection is healthy."""
        return (
            self.coordinator.last_update_success
            if hasattr(self.coordinator, "last_update_success")
            else False
        )

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return connection details."""
        last_update = getattr(self.coordinator, "last_update", None)
        consecutive_errors = getattr(self.coordinator, "_consecutive_errors", 0)

        return {
            "api_url": getattr(self.coordinator, "api_url", "Unknown"),
            "last_successful_update": (
                last_update.isoformat() if last_update else "Never"
            ),
            "consecutive_errors": consecutive_errors,
        }


class DBInfoScreenPausedBinarySensor(DBInfoScreenBaseBinarySensor):
    """Binary sensor that indicates if updates are paused."""

    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_has_entity_name = True
    _attr_entity_registry_enabled_default = False

    def __init__(self, coordinator: Any, config_entry: ConfigEntry) -> None:
        """Initialize the paused sensor."""
        super().__init__(coordinator, config_entry)
        self._attr_unique_id = f"db_infoscreen_paused_{config_entry.entry_id}"
        self._attr_translation_key = "paused"
        self._attr_icon = "mdi:pause-circle-outline"

    @property
    def is_on(self) -> bool:
        """Return True if updates are paused."""
        return getattr(self.coordinator, "paused", False)


class DBInfoScreenElevatorBinarySensor(DBInfoScreenBaseBinarySensor):
    """Binary sensor that indicates if an elevator/escalator is broken."""

    _attr_device_class = BinarySensorDeviceClass.PROBLEM
    _attr_has_entity_name = True
    _attr_entity_registry_enabled_default = False  # Disabled by default as requested
    _attr_name: str | None = None

    def __init__(
        self,
        coordinator: Any,
        config_entry: ConfigEntry,
        platform: str | None,
    ) -> None:
        """Initialize the elevator sensor."""
        super().__init__(coordinator, config_entry)
        self.platform_filter = platform

        if platform:
            self._attr_unique_id = (
                f"db_infoscreen_elevator_{platform}_{config_entry.entry_id}"
            )
            self._attr_name = f"Elevator Platform {platform}"
        else:
            self._attr_unique_id = (
                f"db_infoscreen_elevator_general_{config_entry.entry_id}"
            )
            self._attr_name = None

        self._attr_translation_key = "elevator"
        self._attr_icon = "mdi:elevator-passenger-off-outline"
        self._issues = self._compute_issues()

    async def async_added_to_hass(self) -> None:
        """Handle entity which will be added."""
        self._issues = self._compute_issues()
        await super().async_added_to_hass()

    def _handle_coordinator_update(self) -> None:
        """Handle updated data from the coordinator."""
        self._issues = self._compute_issues()
        super()._handle_coordinator_update()

    @property
    def is_on(self) -> bool:
        """Return True if a relevant issue is found."""
        return len(self._issues) > 0

    def _compute_issues(self) -> list[str]:
        """Parse departures for relevant elevator issues."""
        issues = set()
        keywords = ["aufzug", "aufzüge", "fahrstuhl", "lift", "rolltreppe"]
        working_keywords = [
            "in betrieb",
            "ok",
            "behoben",
            "funktioniert wieder",
            "verfügbar",
        ]

        # Use pre-extracted raw elevator issues from coordinator if available
        raw_issues = getattr(self.coordinator, "raw_elevator_issues", None)
        if isinstance(raw_issues, list):
            texts = raw_issues
        else:
            departures: list[dict[str, Any]] = cast(
                list[dict[str, Any]], self.coordinator.data or []
            )
            texts = []
            for departure in departures:
                messages = departure.get("messages", {})
                if isinstance(messages, dict):
                    for msg_type in messages:
                        msg_list = messages[msg_type]
                        if isinstance(msg_list, list):
                            for m in msg_list:
                                if isinstance(m, dict):
                                    texts.append(m.get("text", ""))
                                elif isinstance(m, str):
                                    texts.append(m)

        for text in texts:
            lower_text = text.lower()
            if any(k in lower_text for k in keywords):
                if any(wk in lower_text for wk in working_keywords):
                    continue

                is_relevant = False
                if self.platform_filter:
                    match = re.search(r"(?:gleis|bahnsteig)\s*(\d+)", lower_text)
                    if match:
                        if match.group(1) == self.platform_filter:
                            is_relevant = True
                    else:
                        is_relevant = False
                else:
                    is_relevant = True

                if is_relevant:
                    issues.add(text)

        return sorted(issues)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return details about elevator issues."""
        issues = self._issues
        defective_facilities = []
        for text in issues:
            lower_text = text.lower()
            facility_type = "escalator" if "rolltreppe" in lower_text else "elevator"

            platform = None
            match = re.search(r"(?:gleis|bahnsteig)\s*(\d+)", lower_text)
            if match:
                platform = match.group(1)

            defective_facilities.append(
                {
                    "facility_type": facility_type,
                    "platform": platform,
                    "text": text,
                    "status": "defective",
                }
            )

        return {
            "issues": issues,
            "issue_count": len(issues),
            "defective_facilities": defective_facilities,
        }
