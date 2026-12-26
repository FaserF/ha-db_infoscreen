"""Regression tests for exception formatting, HA 2026.12 compatibility, and self-update manifest caching."""

from __future__ import annotations

import json
import logging
from pathlib import Path
from unittest.mock import AsyncMock, MagicMock, patch

import aiohttp
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.db_infoscreen import __init___part2 as part2
from custom_components.db_infoscreen import self_update_base
from custom_components.db_infoscreen.const import (
    CONF_DATA_SOURCE,
    CONF_SERVER_URL,
    CONF_STATION,
    DOMAIN,
)
from custom_components.db_infoscreen.coordinator import DBInfoScreenCoordinator
from custom_components.db_infoscreen.utils_stations import parse_dbf_multiple_choices
from tests.common import patch_session


def test_format_exception_detail_never_empty() -> None:
    """Empty exception messages must still produce diagnostic class names."""
    assert part2.format_exception_detail(TimeoutError()) == "TimeoutError"
    assert part2.format_exception_detail(aiohttp.ServerDisconnectedError()).startswith(
        "ServerDisconnectedError"
    )
    assert part2.format_exception_detail(RuntimeError("boom")) == "RuntimeError: boom"
    broken_resp_err = aiohttp.ClientResponseError(
        request_info=None,  # type: ignore[arg-type]
        history=(),
        status=429,
        message="Too Many Requests",
    )
    assert part2.format_exception_detail(broken_resp_err) == (
        "ClientResponseError: 429, Too Many Requests"
    )


def test_is_unreachable_error_classification() -> None:
    """Reachability errors are distinguished from generic value/HTTP errors."""
    assert part2._is_unreachable_error(TimeoutError()) is True
    assert part2._is_unreachable_error(aiohttp.ServerDisconnectedError()) is True
    assert part2._is_unreachable_error(ValueError("bad json")) is False


def test_update_failed_unreachable_alias_is_subclass() -> None:
    """UpdateFailedUnreachable must always be a subclass of UpdateFailed."""
    assert issubclass(part2.UpdateFailedUnreachable, part2.UpdateFailed)


@pytest.mark.asyncio
async def test_retry_logs_non_empty_exception_for_blank_timeout(hass, caplog) -> None:
    """A bare TimeoutError() must never log an empty exception reason."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={
            CONF_STATION: "Frankfurt(Main)Hbf",
            CONF_SERVER_URL: "https://example.invalid",
            CONF_DATA_SOURCE: "IRIS-TTS",
        },
        options={},
    )
    coordinator = DBInfoScreenCoordinator(hass, entry)
    coordinator.server_version = "test"
    coordinator._last_valid_value = [{"train": "Cached"}]

    def _raise(*_args, **_kwargs):
        raise TimeoutError()

    with (
        caplog.at_level(logging.DEBUG, logger="custom_components.db_infoscreen"),
        patch_session(side_effect=_raise),
        patch("asyncio.sleep", AsyncMock()),
    ):
        coordinator.async_fetch_server_version = AsyncMock()  # type: ignore[method-assign]
        data = await coordinator._async_update_data()

    assert data == [{"train": "Cached"}]
    assert any(
        "TimeoutError" in rec.getMessage() and ": ." not in rec.getMessage()
        for rec in caplog.records
    )
    assert coordinator._last_error_message == "TimeoutError"


@pytest.mark.asyncio
async def test_self_update_manifest_uses_executor_and_cache(tmp_path: Path) -> None:
    """async_load_component_manifest must load via executor once and then cache."""
    manifest_file = tmp_path / "manifest.json"
    manifest_file.write_text(
        json.dumps({"domain": "demo_test", "version": "1.0.0"}), encoding="utf-8"
    )
    self_update_base._MANIFEST_CACHE.pop(tmp_path.resolve(), None)

    calls = 0

    async def _executor(func, *args):
        nonlocal calls
        calls += 1
        return func(*args)

    hass = MagicMock()
    hass.async_add_executor_job = _executor

    first = await self_update_base.async_load_component_manifest(hass, tmp_path)
    second = await self_update_base.async_load_component_manifest(hass, tmp_path)
    assert first == {"domain": "demo_test", "version": "1.0.0"}
    assert second == first
    assert calls == 1
    self_update_base._MANIFEST_CACHE.pop(tmp_path.resolve(), None)


def test_parse_dbf_multiple_choices_without_bs4() -> None:
    """300 Multiple Choices HTML parser must work without BeautifulSoup installed."""
    html = '<a href="/?station=8000261">Muenchen Hbf</a><a href="/_backend">Skip</a>'
    assert parse_dbf_multiple_choices(html) == [
        {"name": "Muenchen Hbf", "code": "8000261"}
    ]


def test_manifest_has_integration_type_and_translations_have_descriptions() -> None:
    """Verify HA 2026.12 metadata and 100% EN/DE data_description coverage."""
    root = (
        Path(__file__).resolve().parent.parent / "custom_components" / "db_infoscreen"
    )
    manifest = json.loads((root / "manifest.json").read_text(encoding="utf-8"))
    assert manifest.get("integration_type") == "service"

    files = [
        root / "strings.json",
        root / "translations" / "en.json",
        root / "translations" / "de.json",
    ]
    loaded = [json.loads(p.read_text(encoding="utf-8")) for p in files]
    for data, path in zip(loaded, files, strict=True):
        for section in ("config", "options"):
            for step_name, step_data in data.get(section, {}).get("step", {}).items():
                fields = step_data.get("data", {})
                dd = step_data.get("data_description", {})
                missing = [k for k in fields if k not in dd or not str(dd[k]).strip()]
                assert not missing, (
                    f"{path.name}:{section}.{step_name} missing {missing}"
                )
