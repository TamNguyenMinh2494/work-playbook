#!/usr/bin/env python3
"""Kiểm tra cấu trúc và frontmatter của content/, rồi sinh ARTIFACTS.md.

Chỉ dùng thư viện chuẩn của Python. Chạy từ thư mục gốc repo:

    python tools/check_content.py

Thoát với mã lỗi 1 nếu có lỗi, để có thể dùng trong GitHub Actions sau này.
ARTIFACTS.md là file sinh tự động, không sửa tay.
"""

import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
LANGS = ["vi", "en"]
TYPES = {"framework", "method", "workflow", "artifact"}
STATUSES = {"stable", "emerging", "draft"}
FAMILIES = {
    "software-development-lifecycle",
    "agile",
    "sequential",
    "iterative-experimental",
    "iterative-risk",
    "iterative-rapid",
    "iterative",
    "reuse",
    "flow",
    "operations",
    "ai",
    "quality",
}

errors, warnings = [], []


def parse_front(text):
    if not text.startswith("---\n"):
        return None
    end = text.find("\n---\n", 4)
    if end == -1:
        return None
    meta = {}
    for line in text[4:end].splitlines():
        if ":" in line:
            key, value = line.split(":", 1)
            meta[key.strip()] = value.split("#")[0].strip()
    return meta


def rel(path):
    return path.relative_to(ROOT).as_posix()


def load(lang):
    """Trả về danh sách (đường dẫn, frontmatter) của mọi file .md trong một ngôn ngữ."""
    items = []
    base = CONTENT / lang
    for path in sorted(base.rglob("*.md")):
        text = path.read_text(encoding="utf-8")
        meta = parse_front(text)
        if meta is None:
            errors.append(f"{rel(path)}: thiếu khối frontmatter ở đầu file")
            continue
        items.append((path, meta))
    return items


def check_lang(lang, items):
    base = CONTENT / lang
    seen_orders = defaultdict(list)  # (loại, cha) -> [(order, đường dẫn)]

    for path, meta in items:
        here = rel(path)
        if path.parent == base:
            # index.md ở gốc của mỗi ngôn ngữ là trang chủ, không thuộc loại nội dung nào
            if not meta.get("title"):
                errors.append(f"{here}: thiếu title")
            continue
        kind = meta.get("type", "")
        if not meta.get("title"):
            errors.append(f"{here}: thiếu title")
        if kind not in TYPES:
            errors.append(
                f"{here}: type '{kind}' không hợp lệ, phải là một trong {sorted(TYPES)}"
            )
            continue
        status = meta.get("status", "stable")
        if status not in STATUSES:
            errors.append(f"{here}: status '{status}' không hợp lệ")

        if kind == "artifact":
            parent = meta.get("parent", "")
            if not parent:
                errors.append(f"{here}: artifact thiếu trường parent")
                continue
            parent_index = base / parent / "index.md"
            if not parent_index.exists():
                errors.append(
                    f"{here}: parent '{parent}' không tồn tại ({rel(parent_index)} không có)"
                )
            expected_dir = base / parent / "artifacts"
            if path.parent != expected_dir:
                errors.append(
                    f"{here}: artifact phải nằm trong {rel(expected_dir)}/, đang nằm ở {rel(path.parent)}/"
                )
            try:
                order = int(meta.get("order", ""))
            except ValueError:
                errors.append(f"{here}: artifact thiếu order là số")
                continue
            seen_orders[("artifact", parent)].append((order, here))
        else:
            if path.name != "index.md":
                errors.append(
                    f"{here}: framework, method, workflow phải là index.md trong thư mục riêng"
                )
            if kind in {"framework", "method"}:
                family = meta.get("family", "")
                if family not in FAMILIES:
                    errors.append(
                        f"{here}: family '{family}' chưa có trong bảng taxonomy.md"
                    )
                if not meta.get("period"):
                    errors.append(f"{here}: {kind} thiếu period")
            try:
                order = int(meta.get("order", ""))
            except ValueError:
                errors.append(f"{here}: thiếu order là số")
                continue
            group = ("nhóm", kind)
            seen_orders[group].append((order, here))

    # Kiểm tra order trùng trong cùng một nhóm
    for key, entries in seen_orders.items():
        if key == ("nhóm", "framework"):
            continue  # framework luôn có order 0, theo taxonomy.md
        counts = defaultdict(list)
        for order, here in entries:
            counts[order].append(here)
        for order, files in counts.items():
            if len(files) > 1:
                errors.append(
                    f"[{lang}] order {order} bị trùng trong {key}: {', '.join(files)}"
                )


def check_parity(vi_items, en_items):
    vi_paths = {p.relative_to(CONTENT / "vi") for p, _ in vi_items}
    en_paths = {p.relative_to(CONTENT / "en") for p, _ in en_items}
    for missing in sorted(vi_paths - en_paths):
        warnings.append(f"Thiếu bản tiếng Anh: content/en/{missing.as_posix()}")
    for extra in sorted(en_paths - vi_paths):
        warnings.append(
            f"Bản tiếng Anh không có bản gốc tiếng Việt: content/en/{extra.as_posix()}"
        )


def build_index(vi_items):
    """Sinh ARTIFACTS.md từ bản tiếng Việt, nhóm theo nội dung cha."""
    titles = {}
    for path, meta in vi_items:
        key = path.parent.relative_to(CONTENT / "vi").as_posix()
        titles[key] = meta.get("title", path.stem)

    groups = defaultdict(list)
    for path, meta in vi_items:
        if meta.get("type") == "artifact":
            groups[meta.get("parent", "?")].append((meta, path))

    lines = [
        "# Danh sách artifact",
        "",
        "File này được sinh tự động bởi `tools/check_content.py`. Không sửa tay.",
        "",
        f"Tổng số artifact: **{sum(len(v) for v in groups.values())}**, "
        f"trong đó **{sum(1 for v in groups.values() for m, _ in v if m.get('status') == 'draft')}** đang ở trạng thái draft.",
        "",
    ]
    for parent in sorted(groups, key=lambda p: titles.get(p, p)):
        items = sorted(groups[parent], key=lambda x: int(x[0].get("order", 99)))
        lines.append(f"## {titles.get(parent, parent)} (`{parent}`)")
        lines.append("")
        lines.append("| Thứ tự | Tên artifact | Trạng thái | Tệp |")
        lines.append("|---|---|---|---|")
        for meta, path in items:
            lines.append(
                f"| {meta.get('order', '')} | {meta.get('title', '')} | "
                f"{meta.get('status', 'stable')} | `{rel(path)}` |"
            )
        lines.append("")
    (ROOT / "ARTIFACTS.md").write_text("\n".join(lines), encoding="utf-8")


def main():
    vi_items = load("vi")
    en_items = load("en")
    check_lang("vi", vi_items)
    check_lang("en", en_items)
    check_parity(vi_items, en_items)
    build_index(vi_items)

    for w in warnings:
        print("CẢNH BÁO:", w)
    for e in errors:
        print("LỖI:", e)
    print(
        f"Đã kiểm tra {len(vi_items)} file tiếng Việt, {len(en_items)} file tiếng Anh."
    )
    print(f"Lỗi: {len(errors)}, cảnh báo: {len(warnings)}. Đã sinh ARTIFACTS.md.")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
