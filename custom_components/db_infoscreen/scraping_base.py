"""Reusable, zero-dependency HTML scraping, anti-ban, TOTP, and proxy helpers.

Designed for FaserF Home Assistant integrations so new portal/web-scraping
integrations can be bootstrapped rapidly with consistent error handling,
localized parsing, anti-ban pacing, and iframe-safe reverse-proxy rewriting.
"""

from __future__ import annotations

import base64
import hashlib
import hmac
import random
import re
import struct
import time
from datetime import date, datetime
from html.parser import HTMLParser

# ---------------------------------------------------------------------------
# Standard Scraping Exception Hierarchy
# ---------------------------------------------------------------------------


class ScrapingError(Exception):
    """Base exception for HTML/portal scraping integrations."""


class ScrapingAuthError(ScrapingError):
    """Raised when credentials or session cookies are invalid or rejected."""


class ScrapingTwoFactorRequiredError(ScrapingAuthError):
    """Raised when a portal requires an interactive 2FA/TOTP/backup code."""


class ScrapingConnectionError(ScrapingError):
    """Raised on network timeouts, DNS failures, or HTTP 5xx responses."""


class ScrapingRateLimitError(ScrapingError):
    """Raised on HTTP 429 or portal rate-limit / anti-bot responses."""


class ScrapingParseError(ScrapingError):
    """Raised when expected HTML structures or form tokens are missing."""


# ---------------------------------------------------------------------------
# Localized Number, Data Size, Currency & Date Parsing
# ---------------------------------------------------------------------------

_DATA_AMOUNT_RE = re.compile(
    r"(?P<value>\d{1,3}(?:\.\d{3})*(?:,\d+)?|\d+(?:[.,]\d+)?)\s*(?P<unit>TB|GB|MB|KB)\b",
    re.IGNORECASE,
)
_EUR_AMOUNT_RE = re.compile(
    r"(?P<sign>-?)\s*(?P<value>\d{1,3}(?:\.\d{3})*(?:,\d{1,2})?|\d+(?:[.,]\d{1,2})?)\s*(?:€|EUR\b)",
    re.IGNORECASE,
)
_GERMAN_DATE_RE = re.compile(r"\b(?P<day>\d{2})\.(?P<month>\d{2})\.(?P<year>\d{4})\b")
_ISO_DATE_RE = re.compile(r"\b(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})\b")


def parse_german_number(raw: str) -> float | None:
    """Parse a German localized decimal string (e.g. '1.234,56') into a float."""
    cleaned = raw.strip()
    if not cleaned:
        return None
    if "," in cleaned and "." in cleaned:
        cleaned = cleaned.replace(".", "").replace(",", ".")
    elif "," in cleaned:
        cleaned = cleaned.replace(",", ".")
    try:
        return float(cleaned)
    except ValueError:
        return None


def parse_data_size_mb(text: str) -> float | None:
    """Parse localized data size (e.g. '431,00 MB', '3,00 GB') into binary MB (MiB)."""
    match = _DATA_AMOUNT_RE.search(text)
    if match is None:
        return None
    value = parse_german_number(match.group("value"))
    if value is None:
        return None
    unit = match.group("unit").upper()
    if unit == "KB":
        return round(value / 1024.0, 2)
    if unit == "MB":
        return round(value, 2)
    if unit == "GB":
        return round(value * 1024.0, 2)
    if unit == "TB":
        return round(value * 1024.0 * 1024.0, 2)
    return None


def format_data_volume(mb: float) -> tuple[int | float, str]:
    """Scale MiB into a clean user-friendly value and unit ('GB' or 'MB')."""
    if mb >= 1024.0:
        gb = mb / 1024.0
        if abs(gb - round(gb)) < 0.05:
            return round(gb), "GB"
        return round(gb, 1), "GB"
    if mb >= 100.0:
        return round(mb / 1024.0, 2), "GB"
    return round(mb, 1), "MB"


def format_data_volume_detailed(mb: float) -> str:
    """Return a detailed string combining GB and exact MB."""
    if mb >= 100.0:
        return f"{mb / 1024.0:.2f} GB ({mb:.1f} MB)"
    return f"{mb:.1f} MB"


def parse_eur_amount(text: str) -> float | None:
    """Parse a localized Euro string (e.g. '9,99 €', '1.234,50 EUR') into a float."""
    match = _EUR_AMOUNT_RE.search(text)
    if match is None:
        return None
    value = parse_german_number(match.group("value"))
    if value is None:
        return None
    if match.group("sign") == "-":
        value = -value
    return round(value, 2)


def parse_date(text: str) -> date | None:
    """Parse an ISO (YYYY-MM-DD) or German (DD.MM.YYYY) date string."""
    cleaned = text.strip()
    if not cleaned:
        return None
    iso_match = _ISO_DATE_RE.search(cleaned)
    if iso_match:
        return date(
            int(iso_match.group("year")),
            int(iso_match.group("month")),
            int(iso_match.group("day")),
        )
    de_match = _GERMAN_DATE_RE.search(cleaned)
    if de_match:
        return date(
            int(de_match.group("year")),
            int(de_match.group("month")),
            int(de_match.group("day")),
        )
    return None


# ---------------------------------------------------------------------------
# Pure-Stdlib HTML Form Extractor & Reverse-Proxy URL Rewriting
# ---------------------------------------------------------------------------


class _FormInputExtractor(HTMLParser):
    """Lightweight stdlib HTMLParser extracting a form's action URL and inputs."""

    def __init__(self, target_form_id: str | None = None) -> None:
        super().__init__()
        self._target_id = target_form_id
        self._inside = False
        self.action: str | None = None
        self.found = False
        self.fields: dict[str, str] = {}

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = dict(attrs)
        if tag.lower() == "form" and not self.found:
            if self._target_id is None or attr_map.get("id") == self._target_id:
                self._inside = True
                self.found = True
                self.action = attr_map.get("action")
        elif tag.lower() == "input" and self._inside:
            name = attr_map.get("name")
            if name:
                self.fields[name] = attr_map.get("value") or ""

    def handle_endtag(self, tag: str) -> None:
        if tag.lower() == "form" and self._inside:
            self._inside = False


def extract_form_fields(
    html: str,
    *,
    form_id: str | None = None,
    default_action: str = "/",
) -> tuple[str, dict[str, str]]:
    """Extract form action URL and input fields using only Python stdlib."""
    parser = _FormInputExtractor(target_form_id=form_id)
    parser.feed(html)
    if not parser.found:
        label = f"#{form_id}" if form_id else "<form>"
        raise ScrapingParseError(f"Could not find HTML form {label}")
    return parser.action or default_action, parser.fields


_HREF_SRC_ACTION_RE = re.compile(
    rb'(?P<attr>\b(?:href|src|action)=["\'])/(?!/)',
    re.IGNORECASE,
)
_CSS_URL_RE = re.compile(
    rb'(?P<prefix>url\(\s*["\']?)/(?!/)',
    re.IGNORECASE,
)


def rewrite_html_paths(html: bytes, proxy_base: str) -> bytes:
    """Rewrite root-relative HTML and inline CSS URLs to stay inside a proxy prefix."""
    prefix = proxy_base.rstrip("/").encode("ascii") + b"/"
    rewritten = _HREF_SRC_ACTION_RE.sub(lambda m: m.group("attr") + prefix, html)
    return _CSS_URL_RE.sub(lambda m: m.group("prefix") + prefix, rewritten)


def rewrite_css_paths(css: bytes, proxy_base: str) -> bytes:
    """Rewrite root-relative url(/...) references inside CSS stylesheets."""
    prefix = proxy_base.rstrip("/").encode("ascii") + b"/"
    return _CSS_URL_RE.sub(lambda m: m.group("prefix") + prefix, css)


def validate_proxy_token(provided: str, expected: str | None) -> bool:
    """Constant-time validation for iframe capability tokens."""
    if not expected or not provided:
        return False
    return hmac.compare_digest(provided, expected)


# ---------------------------------------------------------------------------
# Anti-Ban Polling Helpers
# ---------------------------------------------------------------------------


def is_night_quiet_window(
    now: datetime,
    *,
    start_hour: int = 23,
    end_hour: int = 6,
) -> bool:
    """Return True if local time falls in the anti-ban quiet window (default 23–06)."""
    hour = now.hour
    if start_hour > end_hour:
        return hour >= start_hour or hour < end_hour
    return start_hour <= hour < end_hour


def compute_backoff_seconds(
    consecutive_failures: int,
    *,
    base_seconds: int = 900,
    max_seconds: int = 6 * 3600,
) -> int:
    """Compute exponential anti-ban backoff (15m, 30m, 60m, ..., capped at 6h)."""
    if consecutive_failures <= 0:
        return 0
    return min(base_seconds * (2 ** (consecutive_failures - 1)), max_seconds)


def compute_jittered_interval_seconds(
    base_seconds: int,
    *,
    jitter_seconds: int = 900,
    min_seconds: int = 1800,
) -> int:
    """Add symmetric random jitter so automated polls never hit on exact seconds."""
    jitter = random.randint(-jitter_seconds, jitter_seconds)
    return max(min_seconds, base_seconds + jitter)


class CooldownGuard:
    """Simple monotonic cooldown guard preventing rapid manual refresh spam."""

    def __init__(self, cooldown_seconds: float = 60.0) -> None:
        self._cooldown = cooldown_seconds
        self._last_trigger = 0.0

    def try_acquire(self, *, now_monotonic: float | None = None) -> bool:
        """Return True and record trigger time if outside cooldown window."""
        now = time.monotonic() if now_monotonic is None else now_monotonic
        if self._last_trigger > 0 and (now - self._last_trigger) < self._cooldown:
            return False
        self._last_trigger = now
        return True


# ---------------------------------------------------------------------------
# Stdlib RFC 6238 TOTP Generator (Unattended MFA Re-Login)
# ---------------------------------------------------------------------------


def normalize_totp_secret(secret: str) -> str:
    """Strip spaces/dashes and uppercase a Base32 TOTP seed."""
    return re.sub(r"[\s\-]+", "", secret).upper()


def is_valid_totp_secret(secret: str) -> bool:
    """Return True if the supplied value is a valid Base32 TOTP secret."""
    normalized = normalize_totp_secret(secret)
    if not normalized:
        return False
    padded = normalized + "=" * ((8 - len(normalized) % 8) % 8)
    try:
        decoded = base64.b32decode(padded, casefold=True)
    except ValueError:
        return False
    return len(decoded) >= 10


def generate_totp_code(
    secret: str,
    *,
    for_time: float | None = None,
    interval: int = 30,
    digits: int = 6,
) -> str:
    """Generate an RFC 6238 TOTP code using only Python stdlib."""
    normalized = normalize_totp_secret(secret)
    padded = normalized + "=" * ((8 - len(normalized) % 8) % 8)
    try:
        key = base64.b32decode(padded, casefold=True)
    except ValueError as err:
        raise ValueError("Invalid Base32 TOTP secret") from err
    if len(key) < 10:
        raise ValueError("Invalid Base32 TOTP secret")

    counter = int((time.time() if for_time is None else for_time) // interval)
    digest = hmac.new(key, struct.pack(">Q", counter), hashlib.sha1).digest()
    offset = digest[-1] & 0x0F
    code_int = struct.unpack(">I", digest[offset : offset + 4])[0] & 0x7FFFFFFF
    return str(code_int % (10**digits)).zfill(digits)
