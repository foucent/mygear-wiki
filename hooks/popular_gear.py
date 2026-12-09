"""Merge the blade, rubber and add-on card runs into the single Popular page.

The blades and rubbers stay authored in docs/blades.md and docs/rubbers.md —
one source per product — and are copied here at build time. The add-ons live as
Catalog rows; a row marked data-popular-gear="1" is turned into the same card
recipe here (2026-12-09, user: 「将 SDI 3006C Rubber Cutter / Haifu Sea Moon
Booster / DHS 3-Star Balls / Nittaku Cleaning Sponge / Haifu National Black Oil
这几款产品也在 /popular-gear/ 页中同步展示」). The card recipe is the same
.mg-preowned-card markup, so the existing shelf CSS, cart and lightbox all keep
working. Each card gets a data-type for the page's type filter; the brand filter
still reads data-category.
"""

import html
import random
import re
from pathlib import Path

MARKER = "<!-- POPULAR_GEAR -->"
CARD_RE = re.compile(r'<article class="mg-preowned-card[^"]*".*?</article>', re.S)
OPEN_RE = re.compile(r'^<article class="([^"]*)"', re.S)
ADDON_ROW_RE = re.compile(
    r'<tr\b[^>]*\bdata-popular-gear="1"[^>]*>(.*?)</tr>', re.S
)
CELL_RE = re.compile(r"<td[^>]*>(.*?)</td>", re.S)
IMG_RE = re.compile(r"<img\b[^>]*>", re.S)
TAG_RE = re.compile(r"<[^>]+>")
CAT_RE = re.compile(r'\bdata-category="([^"]*)"')


def _addon_cards(root):
    """Catalog rows marked data-popular-gear="1" as Popular-page cards."""
    source = (root / "catalog.md").read_text(encoding="utf-8")
    cards = []
    for row in ADDON_ROW_RE.finditer(source):
        head = row.group(0)[: row.group(0).find(">") + 1]
        category = CAT_RE.search(head)
        cells = CELL_RE.findall(row.group(1))
        if len(cells) < 3:
            continue
        img = IMG_RE.search(cells[0])
        name = TAG_RE.sub("", cells[1]).strip()
        price = TAG_RE.sub("", cells[2]).strip()
        if not (img and name and price):
            continue
        name_esc = html.escape(name, quote=True)
        cards.append(
            '  <article class="mg-preowned-card" role="listitem" '
            'data-category="%s" data-type="add-on">\n'
            '    <div class="mg-preowned-card__media">\n'
            "      %s\n"
            "    </div>\n"
            '    <h3 class="mg-preowned-card__title">%s</h3>\n'
            '    <p class="mg-preowned-card__price">%s</p>\n'
            '    <button type="button" class="mg-cart-add mg-preowned-card__cart" '
            'aria-label="Add %s to cart" data-name="%s" data-price="%s">'
            '<span aria-hidden="true">+</span><span>Add to cart</span></button>\n'
            "  </article>"
            % (
                html.escape(category.group(1) if category else "", quote=True),
                img.group(0),
                name_esc,
                html.escape(price, quote=True),
                name_esc,
                name_esc,
                html.escape(price.lstrip("$").strip(), quote=True),
            )
        )
    return cards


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
    # The add-ons follow the two catalogue runs; the Type pills are how a
    # buyer jumps straight to them.
    out.extend(_addon_cards(root))
    return out


def on_page_content(html, *, page, config, files):
    if MARKER not in html:
        return html
    return html.replace(MARKER, "\n".join(_cards(config)))
