"""Canonical Home Assistant 2026.12+ custom panel loader with SHA-256 cache-busting."""

from __future__ import annotations

import asyncio
import hashlib
import inspect
from contextlib import suppress
from pathlib import Path
from typing import TYPE_CHECKING, Any, Final

if TYPE_CHECKING:
    from homeassistant.core import CALLBACK_TYPE, HomeAssistant

STATIC_PATH: Final = Path(__file__).resolve().parent.parent / "static"


def _panel_cache_key(entry: str) -> str | None:
    target = STATIC_PATH / "panel" / entry
    if not target.is_file():
        return None
    return hashlib.sha256(target.read_bytes()).hexdigest()[:16]


async def async_register_ha_panel(
    hass: HomeAssistant,
    *,
    domain: str,
    url_path: str,
    title: str,
    icon: str,
    element: str,
    entry: str,
    show_in_sidebar: bool = True,
    require_admin: bool = False,
) -> CALLBACK_TYPE:
    """Register static path and embedded Lit 3 custom panel (HA 2026.12+ native)."""
    from homeassistant.components import frontend, panel_custom
    from homeassistant.components.http import StaticPathConfig  # type: ignore[attr-defined]
    from homeassistant.core import callback

    static_url = f"/{domain}_static"
    if not hass.data.get(f"{domain}_static_registered") and hasattr(hass, "http"):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(static_url, str(STATIC_PATH), cache_headers=True)]
        )
        hass.data[f"{domain}_static_registered"] = True

    cache_key = await hass.async_add_executor_job(_panel_cache_key, entry)
    if cache_key is None:

        @callback
        def _noop() -> None:
            return None

        return _noop

    module_url = f"{static_url}/panel/{entry}?v={cache_key}"
    kwargs: dict[str, Any] = {
        "webcomponent_name": element,
        "frontend_url_path": url_path,
        "sidebar_title": title if show_in_sidebar else None,
        "sidebar_icon": icon if show_in_sidebar else None,
        "module_url": module_url,
        "embed_iframe": False,
        "require_admin": require_admin,
        "config_panel_domain": domain,
        "handle_safe_area": True,
        "config": {
            "settings_url": f"/{url_path}?tab=settings",
            "about_url": f"/{url_path}?tab=about",
        },
    }
    with suppress(TypeError, ValueError):
        sig = inspect.signature(panel_custom.async_register_panel)
        if not any(
            p.kind == inspect.Parameter.VAR_KEYWORD for p in sig.parameters.values()
        ):
            kwargs = {k: v for k, v in kwargs.items() if k in sig.parameters}

    if url_path in hass.data.get("frontend_panels", {}):
        frontend.async_remove_panel(hass, url_path, warn_if_unknown=False)

    await panel_custom.async_register_panel(hass, **kwargs)

    @callback
    def _async_remove() -> None:
        frontend.async_remove_panel(hass, url_path, warn_if_unknown=False)

    return _async_remove


async def async_setup_ha_panel_frontend(
    hass: HomeAssistant,
    *,
    domain: str,
    url_path: str,
    title: str,
    icon: str,
    element: str,
    entry: str,
    show_in_sidebar: bool = False,
    require_admin: bool = False,
) -> CALLBACK_TYPE:
    """Ref-counted frontend setup safe across multiple config entries."""
    from homeassistant.core import callback

    lock_key = f"{domain}_fe_lock"
    refs_key = f"{domain}_fe_refs"
    unload_key = f"{domain}_fe_unload"

    components = getattr(getattr(hass, "config", None), "components", None)
    if not isinstance(components, set):

        @callback
        def _noop_mock() -> None:
            return None

        return _noop_mock

    lock = hass.data.setdefault(lock_key, asyncio.Lock())
    async with lock:
        if "frontend" not in components:

            @callback
            def _noop() -> None:
                return None

            return _noop

        refs = hass.data.get(refs_key, 0)
        if refs == 0:
            hass.data[unload_key] = await async_register_ha_panel(
                hass,
                domain=domain,
                url_path=url_path,
                title=title,
                icon=icon,
                element=element,
                entry=entry,
                show_in_sidebar=show_in_sidebar,
                require_admin=require_admin,
            )
        hass.data[refs_key] = refs + 1

    @callback
    def _async_release() -> None:
        remaining = max(0, hass.data.get(refs_key, 1) - 1)
        hass.data[refs_key] = remaining
        if remaining == 0 and (unload := hass.data.pop(unload_key, None)) is not None:
            unload()

    return _async_release
