"""Embedded HA-UI panel registration for db-infoscreen."""

from __future__ import annotations

from typing import TYPE_CHECKING, Final

from .panel_loader import async_setup_ha_panel_frontend

if TYPE_CHECKING:
    from homeassistant.core import CALLBACK_TYPE, HomeAssistant

DOMAIN: Final = "db_infoscreen"
PANEL_URL_PATH: Final = "db-infoscreen"
PANEL_TITLE: Final = "db-infoscreen"
PANEL_ICON: Final = "mdi:puzzle"
PANEL_ELEMENT: Final = "db-infoscreen-panel"
PANEL_ENTRY: Final = "db-infoscreen-panel.js"
DEFAULT_SHOW_IN_SIDEBAR: Final = False


async def async_setup_panel(
    hass: HomeAssistant, *, show_in_sidebar: bool | None = None
) -> CALLBACK_TYPE:
    """Register embedded db-infoscreen custom panel."""
    sidebar = DEFAULT_SHOW_IN_SIDEBAR if show_in_sidebar is None else show_in_sidebar
    return await async_setup_ha_panel_frontend(
        hass,
        domain=DOMAIN,
        url_path=PANEL_URL_PATH,
        title=PANEL_TITLE,
        icon=PANEL_ICON,
        element=PANEL_ELEMENT,
        entry=PANEL_ENTRY,
        show_in_sidebar=sidebar,
    )
