#!/usr/bin/env python3
"""Sinh trang HTML tĩnh từ content/. Chỉ dùng thư viện chuẩn của Python."""

import html
import json
import re
import shutil
from pathlib import Path
from collections import defaultdict

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
SITE = ROOT / "site"
DIAGRAMS = ROOT / "diagrams"
LANGS = ["vi", "en"]
FAMILY_LABELS = {
    "vi": {
        "sequential": "Tuần tự",
        "iterative-experimental": "Bản mẫu",
        "iterative-risk": "Rủi ro",
        "iterative-rapid": "Nhanh",
        "iterative": "Lặp tiến hóa",
        "reuse": "Tái sử dụng",
        "agile": "Agile",
        "flow": "Dòng chảy",
        "operations": "Vận hành",
        "ai": "AI / Agentic",
        "quality": "Chất lượng",
    },
    "en": {
        "sequential": "Sequential",
        "iterative-experimental": "Experimental",
        "iterative-risk": "Risk-driven",
        "iterative-rapid": "Rapid",
        "iterative": "Iterative",
        "reuse": "Reuse",
        "agile": "Agile",
        "flow": "Flow",
        "operations": "Operations",
        "ai": "AI / Agentic",
        "quality": "Quality",
    },
}
GITHUB = "https://github.com/TamNguyenMinh2494/work-playbook/blob/main/"

# File ở thư mục gốc được đưa vào site. Liên kết tới chúng đi vào site, không ra GitHub.
# Cấu trúc: tên file gốc -> (tên file HTML, tiêu đề)
ROOT_PAGES = {"taxonomy.md": ("taxonomy.html", "Quy ước phân loại")}

# Trạng thái của trang đang được build (đường dẫn về gốc site/)
CUR = {"root": "../"}


PAGE = """<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script src="{root}assets/js/init.js"></script>
<title>{title} · Work Playbook</title>
<link rel="stylesheet" href="{root}assets/style.css">
</head>
<body>
<header class="nav"><div class="nav-inner">
<a class="brand" href="{root}index.html">Work Playbook</a>
<a href="{switch}">{switch_label}</a>
</div></header>
<main class="page">
<p class="back-link"><a href="{root}index.html#catalog">{back_label}</a></p>
{body}
</main>
<footer class="foot">{footer_label} · <a href="{github_edit}">{edit_label}</a></footer>
<script src="{root}diagrams/shared/lab.js" defer></script>
</body>
</html>
"""


def parse_front(text):
    """Tách khối frontmatter (giữa hai dòng ---) và trả về (meta, phần thân)."""
    if not text.startswith("---\n"):
        return {}, text
    end = text.index("\n---\n", 4)
    meta = {}
    for line in text[4:end].splitlines():
        if ":" in line:
            key, value = line.split(":", 1)
            meta[key.strip()] = value.strip()
    return meta, text[end + 5 :]


def rewrite(url, src):
    """Đổi liên kết .md thành .html nếu trỏ tới nội dung của site, còn lại trỏ về GitHub."""
    clean = html.unescape(url).strip()
    # if clean.lower().startswith(("javascript:", "data:", "vbscript:")):
    #     return "#"
    # if clean.startswith(("http://", "https://", "#", "mailto:")) or not clean.endswith(
    #     ".md"
    # ):
    #     return html.escape(clean, quote=True)
    target = (src.parent / clean).resolve()
    if url.startswith(("http://", "https://", "#", "mailto:")) or not url.endswith(
        ".md"
    ):
        return url
    target = (src.parent / url).resolve()
    if target.parent == ROOT and target.name in ROOT_PAGES:
        return html.escape(f"{CUR['root']}vi/{ROOT_PAGES[target.name][0]}", quote=True)
    try:
        target.relative_to(CONTENT)
        return html.escape(clean[:-3] + ".html", quote=True)
    except ValueError:
        return html.escape(GITHUB + target.relative_to(ROOT).as_posix(), quote=True)


def inline(text, src):
    text = html.escape(text, quote=True)
    text = re.sub(r"`([^`]+)`", r"<code>\1</code>", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"\*([^*]+)\*", r"<em>\1</em>", text)
    text = re.sub(
        r"\[([^\]]+)\]\(([^)]+)\)",
        lambda m: f'<a href="{rewrite(m.group(2), src)}">{m.group(1)}</a>',
        text,
    )
    return text


def table(rows, src):
    cells = [[c.strip() for c in r.strip("|").split("|")] for r in rows]
    data = [r for r in cells if not all(re.fullmatch(r":?-{2,}:?", c) for c in r)]
    head, body = data[0], data[1:]
    th = "".join(f"<th>{inline(c, src)}</th>" for c in head)
    trs = "".join(
        "<tr>" + "".join(f"<td>{inline(c, src)}</td>" for c in row) + "</tr>"
        for row in body
    )
    return (
        '<div class="table-wrap"><table>'
        f"<thead><tr>{th}</tr></thead><tbody>{trs}</tbody>"
        "</table></div>"
    )


def md_to_html(body, src):
    out, para = [], []
    lines = body.splitlines()

    def flush():
        if para:
            out.append(f"<p>{inline(' '.join(para), src)}</p>")
            para.clear()

    i = 0
    while i < len(lines):
        s = lines[i].strip()
        if s.startswith("```"):
            flush()
            code = []
            i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                code.append(lines[i])
                i += 1
            out.append("<pre><code>" + html.escape("\n".join(code)) + "</code></pre>")
        elif s == "":
            flush()
        elif s == "---":
            flush()
            out.append("<hr>")
        elif re.match(r"^#{1,3} ", s):
            flush()
            level = len(s) - len(s.lstrip("#"))
            out.append(f"<h{level}>{inline(s[level:].strip(), src)}</h{level}>")
        elif s.startswith(">"):
            flush()
            quote = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                quote.append(lines[i].strip()[1:].strip())
                i += 1
            i -= 1
            out.append(
                f"<blockquote><p>{inline(' '.join(quote), src)}</p></blockquote>"
            )
        elif re.match(r"^(- |\* |\d+\. )", s):
            flush()
            tag = "ol" if re.match(r"^\d+\.", s) else "ul"
            items = []
            while i < len(lines) and re.match(r"^\s*(- |\* |\d+\. )", lines[i]):
                items.append(re.sub(r"^\s*(- |\* |\d+\. )", "", lines[i]).strip())
                i += 1
            i -= 1
            out.append(
                f"<{tag}>"
                + "".join(f"<li>{inline(x, src)}</li>" for x in items)
                + f"</{tag}>"
            )
        elif s.startswith("|"):
            flush()
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append(lines[i].strip())
                i += 1
            i -= 1
            out.append(table(rows, src))
        else:
            para.append(s)
        i += 1
    flush()
    return "\n".join(out)


def extract_section(body, keyword):
    """Lấy đoạn văn ngắn đầu tiên của một mục H2 (ví dụ: 'Nỗi đau' hoặc 'Nguyên lý')."""
    pattern = rf"^##\s+.*(?:{keyword}).*\n+([^#\n].+?)(?:\n\n|\n#|$)"
    m = re.search(pattern, body, flags=re.IGNORECASE | re.MULTILINE | re.DOTALL)
    if not m:
        return ""
    return re.sub(r"\s+", " ", m.group(1)).strip()[:180]


def parse_order(value):
    try:
        return int(str(value).strip())
    except (ValueError, TypeError):
        return 99


def make_meta_bar(meta, src, lang):
    """Tạo cụm pill Apple + chỗ nhúng animation cho trang method."""
    if meta.get("type") != "method":
        return ""
    family_key = meta.get("family", "")
    family_label = FAMILY_LABELS.get(lang, {}).get(family_key, family_key)
    pills = [
        f'<span class="pill">#{html.escape(meta.get("order", ""))}</span>',
        f'<span class="pill accent">{html.escape(meta.get("period", ""))}</span>',
        f'<span class="pill">{html.escape(family_label)}</span>',
    ]
    if meta.get("status") == "emerging":
        em_label = "Đang phát triển" if lang == "vi" else "Emerging"
        pills.append(f'<span class="pill emerging">{em_label}</span>')
    slug = src.parent.name
    return (
        '<div class="meta-bar">' + "".join(pills) + "</div>\n"
        f'<div class="diagram-slot" data-lab="{slug}" data-lang="{lang}"></div>\n'
    )


def collect_artifacts(lang):
    """Gom artifact theo trường parent, ví dụ 'methods/scrum' -> danh sách artifact của Scrum."""
    found = {}
    for src in (CONTENT / lang).rglob("*.md"):
        rel = src.relative_to(CONTENT / lang)
        if "artifacts" not in rel.parts:
            continue
        meta, _ = parse_front(src.read_text(encoding="utf-8"))
        if meta.get("type") != "artifact" or not meta.get("parent"):
            continue
        try:
            order = int(meta.get("order", 99))
        except ValueError:
            order = 99
        found.setdefault(meta["parent"], []).append(
            (order, meta.get("title", src.stem), src.stem)
        )
    for items in found.values():
        items.sort()
    return found


def artifact_section(items, lang):
    """Tạo khối HTML liệt kê artifact, liên kết tương đối tới thư mục artifacts/ cạnh trang cha."""
    heading = "Artifact đi kèm" if lang == "vi" else "Artifacts"
    links = "".join(
        f'<li><a href="artifacts/{slug}.html">{html.escape(title)}</a></li>'
        for _, title, slug in items
    )
    return f"<h2>{heading}</h2>\n<ul>{links}</ul>"


def build():
    artifacts = {}
    for lang in LANGS:
        artifacts[lang] = collect_artifacts(lang)
    for lang in LANGS:
        out_dir = SITE / lang
        if out_dir.exists():
            shutil.rmtree(out_dir)
        other = "en" if lang == "vi" else "vi"

        jobs = []
        for src in (CONTENT / lang).rglob("*.md"):
            rel_src = src.relative_to(CONTENT / lang)
            jobs.append((src, rel_src.with_suffix(".html"), rel_src))
        if lang == "vi":
            for name, (html_name, _) in ROOT_PAGES.items():
                jobs.append((ROOT / name, Path(html_name), None))

        for src, rel_html, rel_src in jobs:
            dest = out_dir / rel_html
            dest.parent.mkdir(parents=True, exist_ok=True)
            depth = len(rel_html.parts) - 1
            root = "../" * (depth + 1)
            CUR["root"] = root

            meta, body = parse_front(src.read_text(encoding="utf-8"))
            body_html = md_to_html(body, src)

            if rel_src is not None and rel_src.name == "index.md":
                body_html = make_meta_bar(meta, src, lang) + body_html
                items = artifacts[lang].get(rel_src.parent.as_posix())
                if items:
                    body_html += "\n" + artifact_section(items, lang)

            if rel_src is None:
                title = ROOT_PAGES[src.name][1]
                switch = f"{root}en/index.html"
                switch_label = "English"
            else:
                title = meta.get("title", src.stem)
                if (CONTENT / other / rel_src).exists():
                    switch = f"{root}{other}/{rel_html.as_posix()}"
                else:
                    switch = f"{root}{other}/index.html"
                switch_label = "English" if lang == "vi" else "Tiếng Việt"

            is_vi = lang == "vi"
            page = PAGE.format(
                lang=lang,
                back_label="← Trang chủ" if is_vi else "← Home",
                title=html.escape(title),
                root=root,
                switch=switch,
                switch_label=switch_label,
                body=body_html,
                github_edit=GITHUB + src.relative_to(ROOT).as_posix(),
                footer_label="Nội dung theo CC BY-SA 4.0"
                if is_vi
                else "Content under CC BY-SA 4.0",
                edit_label="Sửa trang này trên GitHub"
                if is_vi
                else "Edit this page on GitHub",
            )
            dest.write_text(page, encoding="utf-8")
            print("built", dest.relative_to(ROOT).as_posix())

    def build_library(lang):
        """Tạo trang thư viện artifact cho một ngôn ngữ, nhóm theo nội dung cha."""
        is_vi = lang == "vi"
        base = CONTENT / lang
        groups = defaultdict(
            list
        )  # cha -> [(thứ tự, tiêu đề, đường dẫn html, trạng thái)]

        for src in base.rglob("*.md"):
            meta, _ = parse_front(src.read_text(encoding="utf-8"))
            if meta.get("type") != "artifact" or not meta.get("parent"):
                continue
            try:
                order = int(meta.get("order", 99))
            except ValueError:
                order = 99
            rel_html = src.relative_to(base).with_suffix(".html").as_posix()
            groups[meta["parent"]].append(
                (
                    order,
                    meta.get("title", src.stem),
                    rel_html,
                    meta.get("status", "stable"),
                )
            )

        def parent_title(parent):
            index = base / parent / "index.md"
            if index.exists():
                meta, _ = parse_front(index.read_text(encoding="utf-8"))
                return meta.get("title", parent)
            return parent

        total = sum(len(items) for items in groups.values())
        drafts = sum(
            1 for items in groups.values() for *_, status in items if status == "draft"
        )
        group_count = len(groups)

        if is_vi:
            heading = "Thư viện artifact"
            intro = "Các mẫu dùng ngay, nhóm theo phương pháp, framework hoặc quy trình chứa chúng."
            stat_labels = ("Artifact", "Bản nháp", "Nhóm")
            kind_labels = {
                "methods": "Phương pháp",
                "frameworks": "Framework",
                "workflows": "Quy trình",
            }
            status_labels = {
                "draft": "Bản nháp",
                "stable": "Ổn định",
                "emerging": "Mới nổi",
            }
            open_parent_label = "Xem chi tiết nhóm"
            footer_label, edit_label = (
                "Nội dung theo CC BY-SA 4.0",
                "Sửa trang này trên GitHub",
            )
            switch, switch_label = "../../en/artifacts/index.html", "English"
            back_label = "← Trang chủ"
        else:
            heading = "Artifact library"
            intro = "Ready-to-use templates, grouped by the method, framework, or workflow they belong to."
            stat_labels = ("Artifacts", "Drafts", "Groups")
            kind_labels = {
                "methods": "Method",
                "frameworks": "Framework",
                "workflows": "Workflow",
            }
            status_labels = {
                "draft": "Draft",
                "stable": "Stable",
                "emerging": "Emerging",
            }
            open_parent_label = "View group"
            footer_label, edit_label = (
                "Content under CC BY-SA 4.0",
                "Edit this page on GitHub",
            )
            switch, switch_label = "../../vi/artifacts/index.html", "Tiếng Việt"
            back_label = "← Home"

        stats_html = (
            '<div class="lib-stats">'
            f'<div class="lib-stat"><span class="lib-stat__num">{total}</span><span class="lib-stat__label">{stat_labels[0]}</span></div>'
            f'<div class="lib-stat"><span class="lib-stat__num">{drafts}</span><span class="lib-stat__label">{stat_labels[1]}</span></div>'
            f'<div class="lib-stat"><span class="lib-stat__num">{group_count}</span><span class="lib-stat__label">{stat_labels[2]}</span></div>'
            "</div>"
        )

        cards = []
        for parent in sorted(groups, key=parent_title):
            items = sorted(groups[parent])
            kind_key = parent.split("/", 1)[0]
            kind_text = kind_labels.get(kind_key, kind_key.title())
            title = html.escape(parent_title(parent))
            parent_href = f"../{html.escape(parent)}/index.html"

            rows = []
            for _, item_title, rel, status in items:
                safe_status = status if status in status_labels else "stable"
                badge_text = status_labels[safe_status]
                rows.append(
                    '<li class="lib-item">'
                    f'<a class="lib-item__link" href="../{html.escape(rel)}">'
                    f'<span class="lib-item__title">{html.escape(item_title)}</span>'
                    f'<span class="lib-badge is-{safe_status}">{html.escape(badge_text)}</span>'
                    "</a>"
                    "</li>"
                )

            cards.append(
                f'<section class="lib-card is-{html.escape(kind_key)}">'
                '<div class="lib-card__head">'
                '<div class="lib-card__meta">'
                f'<span class="lib-kind is-{html.escape(kind_key)}">{html.escape(kind_text)}</span>'
                f'<span class="lib-count">{len(items)}</span>'
                "</div>"
                f'<h2 class="lib-card__title"><a href="{parent_href}">{title}</a></h2>'
                "</div>"
                f'<ul class="lib-list">{"".join(rows)}</ul>'
                f'<div class="lib-card__foot"><a href="{parent_href}">{open_parent_label} →</a></div>'
                "</section>"
            )

        body = (
            '<div class="lib-hero">'
            f'<h1 class="lib-title">{heading}</h1>'
            f'<p class="lib-intro">{intro}</p>'
            f"{stats_html}"
            "</div>"
            f'<div class="lib-grid">{"".join(cards)}</div>'
        )

        dest = SITE / lang / "artifacts" / "index.html"
        dest.parent.mkdir(parents=True, exist_ok=True)
        page = PAGE.format(
            lang=lang,
            back_label=back_label,
            title=html.escape(heading),
            root="../../",
            switch=switch,
            switch_label=switch_label,
            body=body,
            github_edit=GITHUB + f"content/{lang}",
            footer_label=footer_label,
            edit_label=edit_label,
        )
        dest.write_text(page, encoding="utf-8")
        print("built", dest.relative_to(ROOT).as_posix())

    for lang in LANGS:
        build_library(lang)


if __name__ == "__main__":
    build()
