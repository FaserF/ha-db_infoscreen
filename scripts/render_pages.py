#!/usr/bin/env python3
"""Render opt-in Glassmorphic GitHub Pages documentation site from docs/ and .github/hermes-repo.yml."""

from __future__ import annotations

import argparse
import html
import json
import re
import shutil
import sys
from pathlib import Path
from typing import Any

import yaml

if __package__ == "scripts":
    from scripts.render_readme import _detect_repo_slug, _resolve_sponsors

    from scripts.render_pages_md import md_to_html
else:
    from render_pages_md import (  # type: ignore[import-not-found,no-redef]
        md_to_html,
    )
    from render_readme import _detect_repo_slug, _resolve_sponsors  # type: ignore[import-not-found,no-redef]

__version__ = "1.5.0"

TEMPLATE_DIR = Path(__file__).resolve().parent.parent / "pages-template"


def _load_cfg(repo_root: Path) -> dict[str, Any]:
    for name in ("repo-config.yml", "hermes-repo.yml"):
        p = repo_root / ".github" / name
        if p.is_file():
            data = yaml.safe_load(p.read_text(encoding="utf-8"))
            return data if isinstance(data, dict) else {}
    return {}


def _build_hero(
    site_title: str,
    tagline: str,
    repo_slug: str,
    repo_type: str,
    domain: str,
    repo_url: str,
) -> str:
    ctas: list[str] = []
    if repo_type == "ha-integration" and domain:
        ctas.append(
            f'<a class="btn primary" href="https://my.home-assistant.io/redirect/config_flow_start/?domain={html.escape(domain)}" target="_blank" rel="noopener noreferrer">Add to Home Assistant ↗</a>'
        )
    elif repo_type == "ha-addon":
        encoded = html.escape(repo_slug.replace("/", "%2F"))
        ctas.append(
            f'<a class="btn primary" href="https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2F{encoded}" target="_blank" rel="noopener noreferrer">Add App Repository ↗</a>'
        )
    ctas.append(
        f'<a class="btn {"" if ctas else "primary"}" href="{html.escape(repo_url)}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>'
    )
    ctas.append(
        f'<a class="btn" href="{html.escape(repo_url)}/issues/new/choose" target="_blank" rel="noopener noreferrer">Report Issue</a>'
    )
    return (
        '<section class="hero">'
        f'<span class="brand-badge">{html.escape(repo_type)}</span>'
        f"<h1>{html.escape(site_title)}</h1>"
        f"<p>{html.escape(tagline)}</p>"
        f'<div class="cta-row">{"".join(ctas)}</div>'
        "</section>"
    )


def build_pages(
    repo_root: Path, out_dir: Path, *, check_links: bool = False
) -> list[str]:
    """Render docs/*.md (or README.md fallback) into Glassmorphic HTML in out_dir."""
    cfg = _load_cfg(repo_root)
    readme_cfg = cfg.get("readme") if isinstance(cfg.get("readme"), dict) else {}
    ha_cfg = (
        cfg.get("ha_integration") if isinstance(cfg.get("ha_integration"), dict) else {}
    )
    repo_type = str(cfg.get("type") or "generic")
    repo_name = str(readme_cfg.get("repo_name") or repo_root.resolve().name)
    repo_slug = _detect_repo_slug(repo_root, repo_name, readme_cfg)
    owner = repo_slug.split("/", 1)[0]
    domain = str(ha_cfg.get("domain") or readme_cfg.get("domain") or "")
    site_title = str(readme_cfg.get("title") or repo_name)
    tagline = str(readme_cfg.get("tagline") or f"Documentation for {repo_slug}.")
    repo_url = f"https://github.com/{repo_slug}"
    sponsors = _resolve_sponsors(cfg, readme_cfg, owner)

    docs_dir = repo_root / "docs"
    md_files: list[Path] = sorted(docs_dir.rglob("*.md")) if docs_dir.is_dir() else []
    has_docs_index = (
        any(p.relative_to(docs_dir).as_posix().lower() == "index.md" for p in md_files)
        if docs_dir.is_dir()
        else False
    )
    readme_file = repo_root / "README.md"
    if not has_docs_index and readme_file.is_file():
        md_files.insert(0, readme_file)

    pages: list[dict[str, str]] = []
    for p in md_files:
        raw = p.read_text(encoding="utf-8", errors="ignore")
        if p == readme_file:
            out_name = "index.html"
            fallback_title = site_title
        else:
            rel = p.relative_to(docs_dir)
            if rel.as_posix().lower() == "index.md":
                out_name = "index.html"
            else:
                out_name = rel.with_suffix(".html").as_posix()
            fallback_title = p.stem.replace("_", " ").replace("-", " ").title()
        heading, body_html = md_to_html(raw)
        plain = re.sub(r"<[^>]+>", " ", body_html)
        excerpt = re.sub(r"\s+", " ", plain).strip()[:180]
        pages.append(
            {
                "out": out_name,
                "title": heading or fallback_title,
                "html": body_html,
                "excerpt": excerpt,
            }
        )

    pages.sort(
        key=lambda x: (
            0 if x["out"] == "index.html" else 1,
            x["out"].count("/"),
            x["title"].lower(),
        )
    )
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "assets").mkdir(parents=True, exist_ok=True)
    tokens_src = (
        TEMPLATE_DIR.parent
        / "frontend-template"
        / "shared-tokens"
        / "faserf-tokens.css"
    )
    if tokens_src.is_file():
        shutil.copy2(tokens_src, out_dir / "assets" / "faserf-tokens.css")
    shutil.copy2(TEMPLATE_DIR / "styles.css", out_dir / "assets" / "styles.css")

    # Preserve static assets (images, svgs, yaml examples, etc.) from docs/
    if docs_dir.is_dir():
        for asset in docs_dir.rglob("*"):
            if not asset.is_file():
                continue
            if asset.suffix.lower() in {".md", ".scss"} or asset.name in {
                "_config.yml",
                "404.html",
            }:
                continue
            rel_asset = asset.relative_to(docs_dir)
            dest_asset = out_dir / rel_asset
            dest_asset.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(asset, dest_asset)

    pages_cfg = cfg.get("pages") if isinstance(cfg.get("pages"), dict) else {}
    widgets_cfg = (
        pages_cfg.get("widgets") if isinstance(pages_cfg.get("widgets"), dict) else {}
    )
    all_html = "\n".join(p["html"] for p in pages)
    use_tg_embed = (
        bool(widgets_cfg.get("telegram_embed")) or "telegram-widget" in all_html
    )
    use_tg_auth = bool(widgets_cfg.get("telegram_auth")) or "auth-gate" in all_html
    widgets_src = TEMPLATE_DIR / "widgets"
    extra_js_list: list[str] = [str(x) for x in (pages_cfg.get("extra_js") or []) if x]
    extra_css_list: list[str] = [
        str(x) for x in (pages_cfg.get("extra_css") or []) if x
    ]
    if use_tg_embed and (widgets_src / "telegram-widgets.js").is_file():
        shutil.copy2(
            widgets_src / "telegram-widgets.js",
            out_dir / "assets" / "telegram-widgets.js",
        )
        if "assets/telegram-widgets.js" not in extra_js_list:
            extra_js_list.append("assets/telegram-widgets.js")
    if use_tg_auth and (widgets_src / "telegram-auth.js").is_file():
        shutil.copy2(
            widgets_src / "telegram-auth.js", out_dir / "assets" / "telegram-auth.js"
        )
        if "assets/telegram-auth.js" not in extra_js_list:
            extra_js_list.append("assets/telegram-auth.js")

    favicon_rel = str(
        pages_cfg.get("favicon")
        or (
            "favicon.svg"
            if (docs_dir / "favicon.svg").is_file()
            else "assets/favicon.svg"
            if (docs_dir / "assets" / "favicon.svg").is_file()
            else "assets/favicon.png"
            if (docs_dir / "assets" / "favicon.png").is_file()
            else ""
        )
    )
    logo_rel = str(
        pages_cfg.get("logo")
        or ("assets/logo.png" if (docs_dir / "assets" / "logo.png").is_file() else "")
    )
    use_mermaid = 'class="mermaid"' in all_html

    tpl = (TEMPLATE_DIR / "template.html").read_text(encoding="utf-8")

    issues_widget = (
        f'<section class="glass-card"><h2>Open GitHub Issues</h2>'
        f'<p>Track live issues or report bugs in <a href="{html.escape(repo_url)}/issues" target="_blank" rel="noopener noreferrer">{html.escape(repo_slug)}/issues</a>.</p>'
        "</section>"
    )
    support_link = (
        f'<a class="nav-link" href="https://github.com/sponsors/{html.escape(sponsors["github"])}" target="_blank" rel="noopener noreferrer">❤️ Sponsor ↗</a>'
        if sponsors["enabled"] and sponsors.get("github")
        else ""
    )

    built_files: set[str] = {p["out"] for p in pages}
    gen_tpl = TEMPLATE_DIR / "generator.html"
    if repo_slug.lower() == "faserf/repo-template" and gen_tpl.is_file():
        built_files.add("generator.html")
    broken_links: list[str] = []
    search_index: list[dict[str, str]] = []

    for page in pages:
        depth = page["out"].count("/")
        rel_prefix = "../" * depth
        nav_html = "\n".join(
            f'<a class="nav-link {"active" if item["out"] == page["out"] else ""}" href="{rel_prefix}{item["out"]}">{html.escape(item["title"])}</a>'
            for item in pages
        )
        hero = (
            _build_hero(site_title, tagline, repo_slug, repo_type, domain, repo_url)
            if page["out"] == "index.html"
            else ""
        )
        favicon_tag = (
            f'<link rel="icon" href="{rel_prefix}{html.escape(favicon_rel, quote=True)}" />'
            if favicon_rel
            else ""
        )
        brand_logo = (
            f'<img src="{rel_prefix}{html.escape(logo_rel, quote=True)}" alt="" style="width:24px;height:24px;border-radius:6px;object-fit:contain" />'
            if logo_rel
            else ""
        )
        extra_css_html = "\n  ".join(
            f'<link rel="stylesheet" href="{rel_prefix}{html.escape(c, quote=True)}" />'
            for c in extra_css_list
        )
        extra_js_html = "\n  ".join(
            f'<script defer src="{rel_prefix}{html.escape(j, quote=True)}"></script>'
            for j in extra_js_list
        )
        if use_mermaid:
            extra_js_html += '\n  <script type="module">import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";mermaid.initialize({startOnLoad:true,theme:"dark"});</script>'
        rendered = (
            tpl.replace("{{REL_PREFIX}}", rel_prefix)
            .replace("{{PAGE_TITLE}}", html.escape(page["title"]))
            .replace("{{SITE_TITLE}}", html.escape(site_title))
            .replace("{{TAGLINE}}", html.escape(tagline))
            .replace("{{REPO_TYPE}}", html.escape(repo_type))
            .replace("{{REPO_URL}}", html.escape(repo_url))
            .replace("{{ISSUES_URL}}", html.escape(f"{repo_url}/issues"))
            .replace("{{SUPPORT_LINK}}", support_link)
            .replace("{{FAVICON_TAG}}", favicon_tag)
            .replace("{{BRAND_LOGO}}", brand_logo)
            .replace("{{EXTRA_CSS}}", extra_css_html)
            .replace("{{EXTRA_JS}}", extra_js_html)
            .replace("{{NAV_LINKS}}", nav_html)
            .replace("{{HERO_BLOCK}}", hero)
            .replace("{{CONTENT_HTML}}", page["html"])
            .replace(
                "{{ISSUES_WIDGET}}",
                issues_widget if page["out"] == "index.html" else "",
            )
        )
        if check_links:
            for href in re.findall(r'href="([^"]+\.html)"', page["html"]):
                target = href.split("#", 1)[0]
                if target.startswith(("http://", "https://")):
                    continue
                resolved = (Path(page["out"]).parent / target).as_posix().lstrip("./")
                if resolved not in built_files and target not in built_files:
                    broken_links.append(f"{page['out']} -> {target}")
        out_file = out_dir / page["out"]
        out_file.parent.mkdir(parents=True, exist_ok=True)
        out_file.write_text(rendered, encoding="utf-8")
        search_index.append(
            {"title": page["title"], "href": page["out"], "excerpt": page["excerpt"]}
        )

    (out_dir / "search-index.json").write_text(
        json.dumps(search_index, indent=2), encoding="utf-8"
    )
    if repo_slug.lower() == "faserf/repo-template" and gen_tpl.is_file():
        shutil.copy2(gen_tpl, out_dir / "generator.html")
    if broken_links:
        raise ValueError(f"Broken internal doc links: {', '.join(broken_links)}")
    return [p["out"] for p in pages]


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path("."))
    parser.add_argument("--out", type=Path, default=Path("site"))
    parser.add_argument("--write", action="store_true")
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args(argv)
    try:
        built = build_pages(
            args.root.resolve(), args.out.resolve(), check_links=args.check
        )
        print(f"Built {len(built)} page(s) in {args.out}")
        return 0
    except ValueError as err:
        print(str(err), file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
