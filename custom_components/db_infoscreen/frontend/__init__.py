"""Frontend bootstrap for db-infoscreen."""

from __future__ import annotations

from typing import TYPE_CHECKING

from .panel import async_setup_panel

if TYPE_CHECKING:
    from homeassistant.core import CALLBACK_TYPE, HomeAssistant


async def async_setup_frontend(
    hass: HomeAssistant, *, show_in_sidebar: bool | None = None
) -> CALLBACK_TYPE:
    """Set up the db-infoscreen custom panel."""
    return await async_setup_panel(hass, show_in_sidebar=show_in_sidebar)
