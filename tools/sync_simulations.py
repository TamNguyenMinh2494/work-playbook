#!/usr/bin/env python3
"""Trích xuất dữ liệu song ngữ của 13 mô phỏng từ site/diagrams/shared/lab.js lên Firestore.

Tách phần chữ (name, caption, chaosMsg, steps, notes) ra khỏi hàm render() để:
- Dịch thêm ngôn ngữ mới (ja, ko, zh-Hans...) trực tiếp trên Firestore không cần sửa JS.
- Tái sử dụng engine vẽ SVG & stepper cho các domain mới (dsa, office, marketing...).

Cách dùng trên Windows PowerShell:
  1) Xem trước (không cần firebase-admin):
       python tools/sync_simulations.py --dry-run

  2) Đẩy thật lên Firestore:
       $env:GOOGLE_APPLICATION_CREDENTIALS="D:\\Repos\\Vibecode\\work-playbook\\service-account.json"
       python tools/sync_simulations.py --project work-playbook
"""

from __future__ import annotations

import argparse
import json
import re
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_LAB_JS = ROOT / "site" / "diagrams" / "shared" / "lab.js"


def extract_js_string(block: str, key: str) -> str:
    m = re.search(rf'\b{key}\s*:\s*"((?:\\.|[^"\\])*)"', block, re.S)
    if not m:
        return ""
    return bytes(m.group(1), "utf-8").decode("unicode_escape").encode("latin1").decode("utf-8") if "\\u" in m.group(1) else m.group(1).replace('\\"', '"').replace("\\n", "\n")


def extract_js_string_array(block: str, key: str) -> list[str]:
    m = re.search(rf'\b{key}\s*:\s*\[(.*?)\]', block, re.S)
    if not m:
        return []
    raw_items = re.findall(r'"((?:\\.|[^"\\])*)"', m.group(1), re.S)
    return [s.replace('\\"', '"').replace("\\n", "\n") for s in raw_items]


def find_matching_brace(text: str, open_idx: int) -> int:
    depth = 0
    in_str = False
    str_ch = ""
    escaped = False
    for idx in range(open_idx, len(text)):
        ch = text[idx]
        if in_str:
            if escaped:
                escaped = False
            elif ch == "\\":
                escaped = True
            elif ch == str_ch:
                in_str = False
            continue
        if ch in ('"', "'", "`"):
            in_str = True
            str_ch = ch
        elif ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return idx
    return -1


def parse_lab_models(js_text: str) -> dict[str, Any]:
    now_iso = datetime.now(timezone.utc).isoformat()
    sims: dict[str, dict[str, Any]] = {}
    locales: dict[str, dict[str, dict[str, Any]]] = {}

    pattern = re.compile(r'^    (?:"([a-z0-9-]+)"|([a-z0-9-]+))\s*:\s*\{', re.M)
    for match in pattern.finditer(js_text):
        sim_id = match.group(1) or match.group(2)
        if sim_id in ("vi", "en"):
            continue
        start = match.end() - 1
        end = find_matching_brace(js_text, start)
        if end == -1:
            continue
        body = js_text[start : end + 1]
        period_m = re.search(r'period\s*:\s*"([^"]+)"', body)
        if not period_m:
            continue
        period = period_m.group(1)

        available_locales: list[str] = []
        locales[sim_id] = {}

        for lang_m in re.finditer(r'^      ([a-z]{2}(?:-[A-Za-z]+)?)\s*:\s*\{', body, re.M):
            lang = lang_m.group(1)
            l_start = lang_m.end() - 1
            l_end = find_matching_brace(body, l_start)
            if l_end == -1:
                continue
            l_body = body[l_start : l_end + 1]
            available_locales.append(lang)
            locales[sim_id][lang] = {
                "lang": lang,
                "name": extract_js_string(l_body, "name"),
                "caption": extract_js_string(l_body, "caption"),
                "chaosMsg": extract_js_string(l_body, "chaosMsg"),
                "steps": extract_js_string_array(l_body, "steps"),
                "notes": extract_js_string_array(l_body, "notes"),
                "updatedAt": now_iso,
            }

        sims[sim_id] = {
            "id": sim_id,
            "engine": "sdlc-svg-flow",
            "domain": "software-delivery",
            "period": period,
            "defaultLocale": "vi",
            "availableLocales": available_locales,
            "updatedAt": now_iso,
        }

    return {"simulations": sims, "simulations_locales": locales}


def push_to_firestore(payload: dict[str, Any], project_id: str) -> None:
    try:
        import firebase_admin
        from firebase_admin import firestore
    except ImportError as exc:
        raise SystemExit("Chưa cài firebase-admin. Chạy: pip install firebase-admin") from exc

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

    for sim_id, meta in payload["simulations"].items():
        batch.set(db.collection("simulations").document(sim_id), meta, merge=True)
        ops += 1
        commit_if_needed()
        for lang, loc_data in payload["simulations_locales"].get(sim_id, {}).items():
            ref = db.collection("simulations").document(sim_id).collection("locales").document(lang)
            batch.set(ref, loc_data, merge=True)
            ops += 1
            commit_if_needed()

    commit_if_needed(force=True)
    print(f"Đã đồng bộ {len(payload['simulations'])} simulations lên Firestore ({project_id}).")


def main() -> None:
    parser = argparse.ArgumentParser(description="Trích xuất & đồng bộ simulations từ lab.js lên Firestore.")
    parser.add_argument("--project", default="work-playbook", help="Firebase Project ID")
    parser.add_argument("--lab-js", default=str(DEFAULT_LAB_JS), help="Đường dẫn tới diagrams/shared/lab.js")
    parser.add_argument("--dry-run", action="store_true", help="Chỉ xuất simulations_preview.json")
    args = parser.parse_args()

    lab_path = Path(args.lab_js)
    payload = parse_lab_models(lab_path.read_text(encoding="utf-8"))
    if args.dry_run:
        out_path = ROOT / "simulations_preview.json"
        out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"[dry-run] Đã tạo {out_path} | Số simulations: {len(payload['simulations'])}")
        return

    push_to_firestore(payload, args.project)


if __name__ == "__main__":
    main()
