#!/usr/bin/env python3
"""Concatenate src/*.js into the distributable userscript and update the README's version badge.

Usage:
    python scripts/build.py          # write dist/unyoutube.user.js
    python scripts/build.py --check  # fail if dist/unyoutube.user.js is out of date (CI)
"""
from __future__ import annotations

import argparse
import base64
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
OUT = ROOT / "dist" / "unyoutube.user.js"
README = ROOT / "README.md"
# Small copy of assets/icon.png, embedded as a data URI: used for @icon and the settings dialog header.
ICON = ROOT / "assets" / "icon-64.png"
# Shared with tests/helpers.js. Order matters: later modules use helpers defined by earlier ones.
MODULES: list[str] = json.loads((SRC / "modules.json").read_text(encoding="utf-8"))


def icon_data_uri() -> str:
    return "data:image/png;base64," + base64.b64encode(ICON.read_bytes()).decode("ascii")


def package_version() -> str:
    return json.loads((ROOT / "package.json").read_text(encoding="utf-8"))["version"]


def readme_with_version(text: str) -> str:
    """Keep the README's version badge equal to package.json."""
    version = package_version()
    text = re.sub(r"badge/version-[\d.]+-", f"badge/version-{version}-", text)
    return re.sub(r'alt="Version [\d.]+"', f'alt="Version {version}"', text)


def build() -> str:
    version = package_version()
    icon = icon_data_uri()
    header = (SRC / "header.js").read_text(encoding="utf-8").replace("{{VERSION}}", version).replace("{{ICON}}", icon)
    body = "\n".join((SRC / name).read_text(encoding="utf-8") for name in MODULES)
    return f"{header}\n(function () {{\n'use strict';\nconst TF = {{ ICON_URL: {json.dumps(icon)} }};\n\n{body}\n}})();\n"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="verify the built file is up to date")
    args = parser.parse_args()

    output = build()
    readme = README.read_text(encoding="utf-8")
    if args.check:
        if readme != readme_with_version(readme):
            print("README.md version badge is out of date: run `python scripts/build.py`", file=sys.stderr)
            return 1
        current = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
        if current != output:
            print(f"{OUT.relative_to(ROOT)} is out of date: run `python scripts/build.py`", file=sys.stderr)
            return 1
        print(f"{OUT.relative_to(ROOT)} is up to date")
        return 0
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(output, encoding="utf-8", newline="\n")
    README.write_text(readme_with_version(readme), encoding="utf-8", newline="\n")
    print(f"wrote {OUT.relative_to(ROOT)} ({len(output):,} bytes, v{package_version()})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
