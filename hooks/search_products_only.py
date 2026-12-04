"""Keep the site search to the products on Popular Gear and Gear Library.

MkDocs indexes every page by default. The shop wanted the search box to find
products, not guides, reviews and policy pages, so this hook trims the index
after search_card_anchors.py has finished writing the per-card entries.
"""

import json
import os

PREFIXES = ("popular-gear/#", "gear-library/#")

# Material groups the anchored card entries under a document-level entry for
# their page. With those page entries filtered out, the result list tries to
# render a parent at "undefined". These bare parents give each group its page
# title and link without adding any page copy to the index.
PARENTS = {
    "popular-gear/": "Popular",
    "gear-library/": "Library",
}


def on_post_build(*, config):
    path = os.path.join(config["site_dir"], "search", "search_index.json")
    with open(path, "r", encoding="utf-8") as fh:
        index = json.load(fh)

    docs = index.get("docs") or []
    kept = [d for d in docs if (d.get("location") or "").startswith(PREFIXES)]

    present = {d.get("location") for d in kept}
    parents = [
        {"location": loc, "title": title, "text": ""}
        for loc, title in PARENTS.items()
        if loc not in present
    ]

    index["docs"] = parents + kept

    with open(path, "w", encoding="utf-8") as fh:
        json.dump(index, fh, ensure_ascii=False, separators=(",", ":"))
