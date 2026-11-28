#!/usr/bin/env python3
"""Project lint: enforce the Veto rules that do not need a third-party linter."""
import pathlib
import re
import sys

ROOT = pathlib.Path("/root/Veto")
SCAN = [ROOT / "apps/web/src", ROOT / "apps/extension", ROOT / "packages/shared/src"]
files = [p for base in SCAN for p in base.rglob("*") if p.suffix in {".ts", ".tsx", ".css"}]
errors = []

for path in files:
    text = path.read_text(errors="ignore")
    rel = path.relative_to(ROOT)
    if re.search(r"localStorage|sessionStorage", text):
        errors.append(f"{rel}: browser storage is not allowed for contract data")
    if path.suffix in {".ts", ".tsx"} and "—" in text:
        errors.append(f"{rel}: em dash in interface source")
    if re.search(r"(sk-[A-Za-z0-9]{16,}|gsk_[A-Za-z0-9]{16,}|tvly-[A-Za-z0-9]{12,})", text):
        errors.append(f"{rel}: possible hardcoded API key")

if errors:
    print("lint failed:")
    for error in errors:
        print(" -", error)
    sys.exit(1)
print(f"lint passed: {len(files)} source files checked")
