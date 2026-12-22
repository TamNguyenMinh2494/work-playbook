#!/usr/bin/env python3
"""Import a JSON content bundle (domains, items, locales, simulations) into Cloud Firestore.

Usage (Windows PowerShell):
  1) Preview only (no credentials required):
       python tools/import_bundle.py --file it_fundamentals_bundle.json --dry-run

  2) Push to Firestore:
       $env:GOOGLE_APPLICATION_CREDENTIALS="D:\\Repos\\Vibecode\\work-playbook\\service-account.json"; python tools/import_bundle.py --file it_fundamentals_bundle.json --project work-playbook
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any


def push_bundle(bundle: dict[str, Any], project_id: str) -> None:
    try:
        import firebase_admin
        from firebase_admin import firestore
    except ImportError as exc:
        raise SystemExit("Missing firebase-admin. Run: pip install firebase-admin") from exc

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

    for dom_id, data in bundle.get("domains", {}).items():
        batch.set(db.collection("domains").document(dom_id), data, merge=True)
        ops += 1
        commit_if_needed()

    for item_id, data in bundle.get("items", {}).items():
        batch.set(db.collection("items").document(item_id), data, merge=True)
        ops += 1
        commit_if_needed()
        for lang, loc_data in bundle.get("items_locales", {}).get(item_id, {}).items():
            ref = db.collection("items").document(item_id).collection("locales").document(lang)
            batch.set(ref, loc_data, merge=True)
            ops += 1
            commit_if_needed()

    for sim_id, sim in bundle.get("simulations", {}).items():
        meta = {
            "id": sim_id,
            "period": sim.get("period", ""),
            "engine": sim.get("engine", "svg-flow"),
        }
        batch.set(db.collection("simulations").document(sim_id), meta, merge=True)
        ops += 1
        commit_if_needed()
        for lang, loc_data in sim.get("locales", {}).items():
            ref = db.collection("simulations").document(sim_id).collection("locales").document(lang)
            batch.set(ref, {"id": sim_id, "lang": lang, **loc_data}, merge=True)
            ops += 1
            commit_if_needed()

    commit_if_needed(force=True)
    print(
        f"Imported to Firestore ({project_id}): "
        f"{len(bundle.get('domains', {}))} domains, "
        f"{len(bundle.get('items', {}))} items, "
        f"{len(bundle.get('simulations', {}))} simulations."
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Import JSON bundle into Firestore.")
    parser.add_argument("--file", required=True, help="Path to JSON bundle file")
    parser.add_argument("--project", default="work-playbook", help="Firebase Project ID")
    parser.add_argument("--dry-run", action="store_true", help="Validate bundle without writing")
    args = parser.parse_args()

    path = Path(args.file)
    if not path.exists():
        raise SystemExit(f"Bundle file not found: {path}")

    bundle = json.loads(path.read_text(encoding="utf-8"))
    if args.dry_run:
        print(
            f"[dry-run] Valid bundle: "
            f"{len(bundle.get('domains', {}))} domains, "
            f"{len(bundle.get('items', {}))} items, "
            f"{len(bundle.get('simulations', {}))} simulations."
        )
        return

    push_bundle(bundle, args.project)


if __name__ == "__main__":
    main()
