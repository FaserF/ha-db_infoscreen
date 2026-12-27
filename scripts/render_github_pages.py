"""Render GitHub Pages documentation from docs/ directory and .github/hermes-repo.yml."""

from __future__ import annotations

from pathlib import Path
from typing import Any

from .render_utils import _inline_md, _load_cfg

TEMPLATE_DIR = Path(__file__).resolve().parent.parent / "pages-template"


def _render_markdown(md_path: Path) -> str:
    """Render a single Markdown file to HTML."""
    content = md_path.read_text(encoding="utf-8")
    return _inline_md(content)


def _render_pages(repo_root: Path) -> list[dict[str, str]]:
    """Render all Markdown pages from docs/ directory."""
    pages = []
    docs_dir = repo_root / "docs"

    if not docs_dir.is_dir():
        return pages

    for md_file in docs_dir.rglob("*.md"):
        title = md_file.stem.replace("_", " ").title()
        html_content = _render_markdown(md_file)
        out_name = md_file.relative_to(docs_dir).with_suffix(".html")

        pages.append({
            "out": str(out_name),
            "title": title,
            "html": html_content,
        })

    return pages


def render_site(repo_root: Path | None = None) -> dict[str, Any]:
    """Render the full GitHub Pages site.

    Args:
        repo_root: Root of the repository. Defaults to parent of scripts/.

    Returns:
        Dictionary with build results.
    """
    if repo_root is None:
        repo_root = Path(__file__).resolve().parent.parent

    cfg = _load_cfg(repo_root)
    pages = _render_pages(repo_root)

    # ... (rest of the function would continue here)
    # For now, return the pages info
    return {
        "pages": pages,
        "config": cfg,
    }
