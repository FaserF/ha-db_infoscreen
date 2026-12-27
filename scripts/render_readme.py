"""Render README.md to HTML for GitHub Pages."""

from __future__ import annotations

import re
from pathlib import Path
from typing import Any

from .render_utils import _inline_md


def _detect_repo_slug(repo_root: Path) -> str:
    """Detect repository slug from Git remote."""
    try:
        remote_url = (
            repo_root
            / ".git"
            / "config"
        ).read_text(encoding="utf-8")
        match = re.search(r"url = git@github.com:([^\s]+)", remote_url)
        if match:
            return match.group(1)
    except Exception:
        pass
    return ""


def _resolve_sponsors(repo_root: Path) -> dict[str, Any]:
    """Resolve sponsors configuration."""
    sponsors_path = repo_root / ".github" / "FUNDING.yml"
    if sponsors_path.is_file():
        return {
            "enabled": True,
            "github": sponsors_path.read_text(encoding="utf-8"),
        }
    return {"enabled": False}


def render_readme(repo_root: Path) -> str:
    """Render README.md to HTML."""
    readme_path = repo_root / "README.md"
    if not readme_path.is_file():
        return ""

    content = readme_path.read_text(encoding="utf-8")
    return _inline_md(content)
