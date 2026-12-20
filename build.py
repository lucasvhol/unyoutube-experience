#!/usr/bin/env python3
"""Concatenate src/*.js into the distributable userscript.

Usage:
    python build.py          # write unyoutube.user.js
    python build.py --check  # fail if unyoutube.user.js is out of date (CI)
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
OUT = ROOT / "unyoutube.user.js"
# Order matters: later modules use helpers defined by earlier ones.
MODULES = ("core.js", "layout.js", "live-dvr.js", "features.js", "presets.js", "settings-panel.js", "main.js")


def build() -> str:
    version = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))["version"]
    header = (SRC / "header.js").read_text(encoding="utf-8").replace("{{VERSION}}", version)
    body = "\n".join((SRC / name).read_text(encoding="utf-8") for name in MODULES)
    return f"{header}\n(function () {{\n'use strict';\nconst TF = {{}};\n\n{body}\n}})();\n"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="verify the built file is up to date")
    args = parser.parse_args()

    output = build()
    if args.check:
        current = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
        if current != output:
            print(f"{OUT.name} is out of date: run `python build.py`", file=sys.stderr)
            return 1
        print(f"{OUT.name} is up to date")
        return 0
    OUT.write_text(output, encoding="utf-8", newline="\n")
    print(f"wrote {OUT.name} ({len(output):,} bytes, v{json.loads((ROOT / 'package.json').read_text())['version']})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
