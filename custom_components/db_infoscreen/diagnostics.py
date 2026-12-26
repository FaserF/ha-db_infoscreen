"""Diagnostics support for DB Infoscreen."""

from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import CONF_SERVER_URL

TO_REDACT = {
    CONF_SERVER_URL,
    "server_url",
    "url",
    "api_url",
    "full_api_url",
    "host",
    "token",
    "api_key",
    "password",
    "secret",
    "title",
}
ISSUE_KEYS_TO_REDACT = {"station", "via", "url", "api_url", "server_url", "host"}


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: ConfigEntry
) -> dict[str, Any]:
    """Return strictly redacted diagnostics for a DB Infoscreen config entry."""
    return {
        "entry": {
            "entry_id": entry.entry_id,
            "version": entry.version,
            "domain": entry.domain,
            "title": async_redact_data({"title": entry.title}, TO_REDACT)["title"],
            "data": async_redact_data(dict(entry.data), TO_REDACT),
            "options": async_redact_data(dict(entry.options), TO_REDACT),
        }
    }
