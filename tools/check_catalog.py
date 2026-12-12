"""Check the catalog invariants the Popular page depends on.

Same checks `hooks/popular_gear.py` runs through `on_config`, exposed as a
standalone command for CI and for checking a working copy before a build:

    python tools/check_catalog.py

Standard library only, because requirements.txt is what CI installs.
"""

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "hooks"))

import catalog_model  # noqa: E402


def main() -> int:
    docs_dir = ROOT / "docs"
    products = catalog_model.load(docs_dir)
    catalog_model.validate(products, docs_dir)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
