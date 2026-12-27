"""Markdown-to-HTML rendering helpers for render_pages.py."""

from __future__ import annotations

import html
import re


def _inline_md(txt: str) -> str:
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


def _strip_front_matter(md: str) -> tuple[str, str]:
    """Strip optional Jekyll/MkDocs YAML front-matter and return (title_override, body)."""
    norm = md.replace("\r\n", "\n")
    if not norm.startswith("---\n"):
        return "", norm
    end = norm.find("\n---\n", 4)
    if end == -1:
        return "", norm
    fm = norm[4:end]
    body = norm[end + 5 :]
    m_title = re.search(r'^title:\s*["\']?([^"\'\n]+)["\']?', fm, re.MULTILINE)
    return (m_title.group(1).strip() if m_title else ""), body


def md_to_html(md: str) -> tuple[str, str]:
    """Convert Markdown to clean HTML and return (title, html)."""
    fm_title, clean_md = _strip_front_matter(md)
    lines = clean_md.splitlines()
    out: list[str] = []
    title = ""
    in_code = False
    in_mermaid = False
    in_list = False
    table_rows: list[list[str]] = []

    def close_list() -> None:
        nonlocal in_list
        if in_list:
            out.append("</ul>")
            in_list = False

    def flush_table() -> None:
        nonlocal table_rows
        if not table_rows:
            return
        out.append("<table><thead><tr>")
        for cell in table_rows[0]:
            out.append(f"<th>{_inline_md(cell)}</th>")
        out.append("</tr></thead><tbody>")
        for row in (
            table_rows[2:]
            if len(table_rows) > 1 and all("-" in c for c in table_rows[1])
            else table_rows[1:]
        ):
            out.append(
                "<tr>" + "".join(f"<td>{_inline_md(c)}</td>" for c in row) + "</tr>"
            )
        out.append("</tbody></table>")
        table_rows = []

    i = 0
    while i < len(lines):
        raw = lines[i]
        line = raw.rstrip()
        if line.startswith("```"):
            close_list()
            flush_table()
            if in_mermaid:
                out.append("</div>")
                in_mermaid = False
            elif in_code:
                out.append("</code></pre>")
                in_code = False
            elif line.strip().lower() == "```mermaid":
                out.append('<div class="mermaid">')
                in_mermaid = True
            else:
                out.append("<pre><code>")
                in_code = True
            i += 1
            continue
        if in_code or in_mermaid:
            out.append(html.escape(raw))
            i += 1
            continue
        if not line.strip():
            close_list()
            flush_table()
            i += 1
            continue
        stripped = line.lstrip()
        if stripped.startswith("<") and re.match(
            r"^<(?:/?(?:div|section|script|style|details|summary|iframe|img|a|table|thead|tbody|tr|th|td|p|span|button|br|hr|ul|ol|li|h[1-6])[\s>/]|!--)",
            stripped,
            re.IGNORECASE,
        ):
            close_list()
            flush_table()
            out.append(raw)
            if re.match(
                r"^<(script|style)\b", stripped, re.IGNORECASE
            ) and not re.search(r"</(?:script|style)>", stripped, re.IGNORECASE):
                tag = "script" if stripped.lower().startswith("<script") else "style"
                i += 1
                while i < len(lines):
                    out.append(lines[i])
                    if f"</{tag}>" in lines[i].lower():
                        break
                    i += 1
            i += 1
            continue
        if line.strip().startswith("|") and "|" in line.strip()[1:]:
            close_list()
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            table_rows.append(cells)
            i += 1
            continue
        flush_table()

        if line.startswith("> [!"):
            close_list()
            kind = line[4:].split("]", 1)[0].strip().lower()
            cls = (
                "warn" if kind == "warning" else "caution" if kind == "caution" else ""
            )
            body_lines: list[str] = []
            i += 1
            while i < len(lines) and lines[i].lstrip().startswith(">"):
                body_lines.append(lines[i].lstrip()[1:].strip())
                i += 1
            out.append(
                f'<div class="callout {cls}"><div class="callout-title">{html.escape(kind)}</div>'
                f"<div>{_inline_md(' '.join(body_lines))}</div></div>"
            )
            continue

        h_m = re.match(r"^(#{1,4})\s+(.+)$", line)
        if h_m:
            close_list()
            lvl = len(h_m.group(1))
            htxt = h_m.group(2).strip()
            if lvl == 1 and not title:
                title = htxt
            slug = re.sub(r"[^a-z0-9]+", "-", htxt.lower()).strip("-")
            out.append(f'<h{lvl} id="{slug}">{_inline_md(htxt)}</h{lvl}>')
            i += 1
            continue

        li_m = re.match(r"^[-*]\s+(.+)$", line.strip())
        if li_m:
            if not in_list:
                out.append("<ul>")
                in_list = True
            out.append(f"<li>{_inline_md(li_m.group(1))}</li>")
            i += 1
            continue

        if line.strip() == "---":
            close_list()
            out.append("<hr />")
            i += 1
            continue

        close_list()
        out.append(f"<p>{_inline_md(line)}</p>")
        i += 1

    close_list()
    flush_table()
    if in_code:
        out.append("</code></pre>")
    return (title or fm_title), "\n".join(out)
