"""Utility functions for rendering Markdown to HTML pages."""

from __future__ import annotations

import html
import re
from pathlib import Path
from typing import Any

import yaml


def _load_cfg(repo_root: Path) -> dict[str, Any]:
    """Load configuration from repo root."""
    for name in ("repo-config.yml", "hermes-repo.yml"):
        p = repo_root / ".github" / name
        if p.is_file():
            data = yaml.safe_load(p.read_text(encoding="utf-8"))
            return data if isinstance(data, dict) else {}
    return {}


def _inline_md(txt: str) -> str:
    """Inline Markdown formatting to HTML."""
    esc = html.escape(txt)
    esc = re.sub(r"`([^`]+)`", r"<code>\1</code>", esc)
    esc = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", esc)

    def _link_repl(m: re.Match[str]) -> str:
        label, href = m.group(1), m.group(2)
        if not href.startswith(("http://", "https://", "#")) and href.endswith(".md"):
            href = href[:-3] + ".html"
        elif href.startswith("../"):
            href = href.lstrip("./")
        target = (
            ' target="_blank" rel="noopener noreferrer"'
            if href.startswith(("http://", "https://"))
            else ""
        )
        return f'<a href="{html.escape(href, quote=True)}"{target}>{label}</a>'

    esc = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", _link_repl, esc)
    return esc
