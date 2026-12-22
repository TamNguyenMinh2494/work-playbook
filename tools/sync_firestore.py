#!/usr/bin/env python3
"""Đồng bộ nội dung từ content/<lang>/ lên Cloud Firestore (Project: work-playbook).

Tính năng chính:
- Quét động mọi thư mục ngôn ngữ trong content/ (không hardcode vi/en).
- Tương thích ngược với frontmatter của taxonomy.md & tools/check_content.py.
- Hỗ trợ 6 loại nội dung: framework, method, workflow, artifact, toolkit, blog.
- Tự tính availableLocales cho từng item để frontend fallback ngôn ngữ thông minh.
- Có chế độ --dry-run để kiểm tra payload JSON trước khi đẩy thật lên Firestore.

Cách dùng trên Windows PowerShell:
  1) Kiểm tra trước (không cần cài firebase-admin):
       python tools/sync_firestore.py --dry-run

  2) Đẩy thật lên Firestore (cần cài firebase-admin và đăng nhập ADC hoặc service account):
       pip install firebase-admin
       $env:GOOGLE_APPLICATION_CREDENTIALS="C:\\path\\to\\service-account.json"
       python tools/sync_firestore.py --project work-playbook
"""

from __future__ import annotations

import argparse
import json
import re
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"

VALID_TYPES = {"framework", "method", "workflow", "artifact", "toolkit", "blog"}
VALID_STATUSES = {"stable", "emerging", "draft"}
DEFAULT_LOCALE = "vi"
FALLBACK_ORDER = ["en", "vi"]

LOCALE_LABELS = {
    "vi": {"label": "Tiếng Việt", "dir": "ltr"},
    "en": {"label": "English", "dir": "ltr"},
    "ja": {"label": "日本語", "dir": "ltr"},
    "ko": {"label": "한국어", "dir": "ltr"},
    "zh-Hans": {"label": "简体中文", "dir": "ltr"},
}


def parse_front(text: str) -> tuple[dict[str, Any], str]:
    """Tách khối YAML frontmatter đơn giản (khớp tools/check_content.py)."""
    normalized = text.replace("\r\n", "\n")
    if not normalized.startswith("---\n"):
        return {}, normalized
    end = normalized.find("\n---\n", 4)
    if end == -1:
        return {}, normalized

    meta: dict[str, Any] = {}
    for line in normalized[4:end].splitlines():
        if ":" not in line:
            continue
        key, raw_val = line.split(":", 1)
        key = key.strip()
        val = raw_val.split("#", 1)[0].strip()
        if val.startswith("[") and val.endswith("]"):
            items = [x.strip().strip("'\"") for x in val[1:-1].split(",") if x.strip()]
            meta[key] = items
        else:
            meta[key] = val.strip("'\"")
    return meta, normalized[end + 5 :].strip()


def discover_langs(content_dir: Path) -> list[str]:
    """Quét tự động mọi mã ngôn ngữ (BCP-47) có thư mục trong content/."""
    if not content_dir.exists():
        return []
    langs = [p.name for p in sorted(content_dir.iterdir()) if p.is_dir() and not p.name.startswith(".")]
    return langs


def parse_order(value: Any) -> int:
    try:
        return int(str(value).strip())
    except (ValueError, TypeError):
        return 999


def make_summary(text: str, limit: int = 200) -> str:
    """Làm sạch Markdown cơ bản và cắt theo ranh giới từ (không cắt ngang chữ)."""
    clean = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    clean = re.sub(r"[`*_]+", "", clean)
    clean = re.sub(r"\s+", " ", clean).strip()
    if len(clean) <= limit:
        return clean
    sliced = clean[:limit]
    last_space = sliced.rfind(" ")
    cut = sliced[:last_space] if last_space > 80 else sliced
    return cut.rstrip(" ,;:.-") + "…"


def slug_to_doc_id(rel_path: Path) -> str:
    """Chuyển đường dẫn tương đối thành document ID phẳng, an toàn cho Firestore.

    Ví dụ:
      methods/waterfall/index.md -> method__waterfall
      methods/scrum/artifacts/product-backlog.md -> artifact__scrum__product-backlog
      toolkits/office-sheets/index.md -> toolkit__office-sheets
      blog/2026-hello/index.md -> blog__2026-hello
    """
    parts = list(rel_path.with_suffix("").parts)
    if parts and parts[-1] == "index":
        parts = parts[:-1]
    return "__".join(parts) if parts else "home"


def build_payload(content_dir: Path, only_files: set[Path] | None = None) -> dict[str, Any]:
    langs = discover_langs(content_dir)
    if not langs:
        raise SystemExit(f"Không tìm thấy thư mục ngôn ngữ nào trong {content_dir}")

    now_iso = datetime.now(timezone.utc).isoformat()
    items_meta: dict[str, dict[str, Any]] = {}
    items_locales: dict[str, dict[str, dict[str, Any]]] = defaultdict(dict)
    domains_seen: set[str] = set()

    for lang in langs:
        base = content_dir / lang
        for md_file in sorted(base.rglob("*.md")):
            if only_files is not None and md_file.resolve() not in only_files:
                continue
            rel_path = md_file.relative_to(base)
            # Bỏ qua trang chủ index.md ở gốc ngôn ngữ
            if rel_path == Path("index.md"):
                continue

            meta, body = parse_front(md_file.read_text(encoding="utf-8"))
            item_type = str(meta.get("type", "")).strip()
            if item_type not in VALID_TYPES:
                print(f"[skip] {lang}/{rel_path.as_posix()} (type='{item_type}' chưa hợp lệ)")
                continue

            doc_id = slug_to_doc_id(rel_path)
            domain = str(meta.get("domain", "software-delivery")).strip() or "software-delivery"
            status = str(meta.get("status", "stable")).strip() or "stable"
            if status not in VALID_STATUSES:
                status = "stable"

            domains_seen.add(domain)

            record = items_meta.setdefault(
                doc_id,
                {
                    "id": doc_id,
                    "slug": rel_path.parent.name if rel_path.name == "index.md" else rel_path.stem,
                    "path": rel_path.as_posix(),
                    "type": item_type,
                    "domain": domain,
                    "family": meta.get("family", ""),
                    "parent": meta.get("parent", ""),
                    "period": meta.get("period", ""),
                    "order": parse_order(meta.get("order", 999)),
                    "tags": meta.get("tags", []) if isinstance(meta.get("tags"), list) else [],
                    "simIds": meta.get("simIds", []) if isinstance(meta.get("simIds"), list) else [],
                    "status": status,
                    "series": meta.get("series", ""),
                    "readingTime": meta.get("readingTime", ""),
                    "attachments": meta.get("attachments", []) if isinstance(meta.get("attachments"), list) else [],
                    "publishedAt": meta.get("publishedAt", ""),
                    "defaultLocale": DEFAULT_LOCALE if DEFAULT_LOCALE in langs else langs[0],
                    "availableLocales": [],
                    "titles": {},
                    "summaries": {},
                    "updatedAt": now_iso,
                },
            )

            if lang not in record["availableLocales"]:
                record["availableLocales"].append(lang)
            record["titles"][lang] = meta.get("title", record["slug"])

            # Tóm tắt nhanh: lấy đoạn văn đầu tiên không phải heading, cắt tròn theo từ
            first_para = ""
            for block in re.split(r"\n\s*\n", body):
                clean = block.strip()
                if clean and not clean.startswith(("#", ">", "```", "|", "- ", "* ")):
                    first_para = make_summary(clean, limit=200)
                    break
            record["summaries"][lang] = meta.get("summary", first_para)

            items_locales[doc_id][lang] = {
                "lang": lang,
                "title": meta.get("title", record["slug"]),
                "markdown": body,
                "updatedAt": now_iso,
            }

    config_i18n = {
        "defaultLocale": DEFAULT_LOCALE if DEFAULT_LOCALE in langs else langs[0],
        "fallbackOrder": [c for c in FALLBACK_ORDER if c in langs] + [c for c in langs if c not in FALLBACK_ORDER],
        "locales": [
            {
                "code": code,
                "label": LOCALE_LABELS.get(code, {}).get("label", code.upper()),
                "dir": LOCALE_LABELS.get(code, {}).get("dir", "ltr"),
                "enabled": True,
            }
            for code in langs
        ],
        "updatedAt": now_iso,
    }

    domains = {
        dom: {
            "id": dom,
            "order": idx + 1,
            "accent": "#2BC4D6",
            "titles": {lang: dom for lang in langs},
            "updatedAt": now_iso,
        }
        for idx, dom in enumerate(sorted(domains_seen))
    }

    return {
        "config": {"i18n": config_i18n},
        "domains": domains,
        "items": items_meta,
        "items_locales": dict(items_locales),
    }


def push_to_firestore(payload: dict[str, Any], project_id: str) -> None:
    try:
        import firebase_admin
        from firebase_admin import firestore
    except ImportError as exc:
        raise SystemExit(
            "Chưa cài firebase-admin. Chạy: pip install firebase-admin"
        ) from exc

    if not firebase_admin._apps:
        firebase_admin.initialize_app(options={"projectId": project_id})
    db = firestore.client()

    batch = db.batch()
    ops = 0

    def commit_if_needed(force: bool = False) -> None:
        nonlocal batch, ops
        if ops >= 400 or (force and ops > 0):
            batch.commit()
            batch = db.batch()
            ops = 0

    for doc_id, data in payload["config"].items():
        batch.set(db.collection("config").document(doc_id), data, merge=True)
        ops += 1
        commit_if_needed()

    for dom_id, data in payload["domains"].items():
        batch.set(db.collection("domains").document(dom_id), data, merge=True)
        ops += 1
        commit_if_needed()

    for item_id, data in payload["items"].items():
        batch.set(db.collection("items").document(item_id), data, merge=True)
        ops += 1
        commit_if_needed()
        for lang, loc_data in payload["items_locales"].get(item_id, {}).items():
            ref = db.collection("items").document(item_id).collection("locales").document(lang)
            batch.set(ref, loc_data, merge=True)
            ops += 1
            commit_if_needed()

    commit_if_needed(force=True)
    print(
        f"Đã đồng bộ lên Firestore ({project_id}): "
        f"{len(payload['domains'])} domains, {len(payload['items'])} items."
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Đồng bộ content/ lên Firestore.")
    parser.add_argument("--project", default="work-playbook", help="Firebase Project ID")
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Chỉ tạo file xem trước firestore_preview.json, không đẩy lên cloud",
    )
    parser.add_argument(
        "--files",
        nargs="*",
        default=None,
        help="Chỉ đồng bộ danh sách file .md cụ thể (incremental sync trong CI)",
    )
    parser.add_argument(
        "--content-dir",
        default=str(CONTENT),
        help="Đường dẫn thư mục content/ (mặc định: content/ ở gốc repo)",
    )
    args = parser.parse_args()

    only_files = None
    if args.files:
        only_files = {Path(p).resolve() for p in args.files if p.endswith(".md")}
    payload = build_payload(Path(args.content_dir), only_files=only_files)
    if args.dry_run:
        out_path = ROOT / "firestore_preview.json"
        out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
        print(
            f"[dry-run] Đã tạo {out_path} | "
            f"Ngôn ngữ: {len(payload['config']['i18n']['locales'])}, "
            f"Domains: {len(payload['domains'])}, "
            f"Items: {len(payload['items'])}"
        )
        return

    push_to_firestore(payload, args.project)


if __name__ == "__main__":
    main()
