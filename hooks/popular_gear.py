"""Merge the blade and rubber card runs into the single Popular Gear page.

The cards stay authored in docs/blades.md and docs/rubbers.md — one source per
product — and are copied here at build time. The two card recipes are the same
.mg-preowned-card markup, so the existing shelf CSS, cart and lightbox all keep
working. Each card gets a data-type for the page's type filter; the brand filter
still reads data-category.
"""

import random
import re
from pathlib import Path

MARKER = "<!-- POPULAR_GEAR -->"
CARD_RE = re.compile(r'<article class="mg-preowned-card[^"]*".*?</article>', re.S)
OPEN_RE = re.compile(r'^<article class="([^"]*)"', re.S)


def _cards(config):
    root = Path(config["docs_dir"])
    groups = {}
    for name, kind in (("blades.md", "blade"), ("rubbers.md", "rubber")):
        source = (root / name).read_text(encoding="utf-8")
        cards = []
        for card in CARD_RE.findall(source):
            cards.append(OPEN_RE.sub(
                lambda m: '<article class="%s" data-type="%s"' % (m.group(1), kind),
                card,
                count=1,
            ))
        groups[kind] = cards

    # Shuffle each run, then alternate blade/rubber so the first screen never
    # reads as "this page is only blades". A fixed seed keeps the order stable
    # between builds while still mixing the two catalogues.
    rng = random.Random(20261205)
    rng.shuffle(groups["blade"])
    rng.shuffle(groups["rubber"])
    out = []
    for i in range(max(len(groups["blade"]), len(groups["rubber"]))):
        if i < len(groups["blade"]):
            out.append(groups["blade"][i])
        if i < len(groups["rubber"]):
            out.append(groups["rubber"][i])
    return out


def on_page_content(html, *, page, config, files):
    if MARKER not in html:
        return html
    return html.replace(MARKER, "\n".join(_cards(config)))
