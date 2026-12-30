"""Render the Popular shelf from the Catalog's own product rows.

The Catalog table is the single source of truth. A row is a product; a row
carrying ``data-popular-gear="1"`` is also shown here. Nothing is authored
twice, so a price or photo changed in gear/index.md changes both pages.

The blades and rubbers keep the order they had when they were hand-written
cards in blades.md/rubbers.md (``data-popular-order``), so the fixed-seed
shuffle still produces the same shelf as before the merge. The add-ons follow,
as they did when they were folded in from /add-ons/.
"""

from __future__ import annotations

import html
import random
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import catalog_model  # noqa: E402

MARKER = "<!-- POPULAR_GEAR -->"
COUNT_RE = re.compile(r'(<strong id="popular-gear-count">)\d+(</strong>)')
SIZES = "(max-width: 759.98px) 46vw, 305px"
THUMBS = ((".thumb-480.webp", 480), (".thumb.webp", 720), (".thumb-1000.webp", 1000))


def on_config(config, **kwargs):
    products = catalog_model.load(config["docs_dir"])
    catalog_model.validate(products, config["docs_dir"])
    return config


def _exists(docs_dir: Path, path: str) -> bool:
    if not path or path.startswith(("http://", "https://", "//")):
        return False
    return (docs_dir / path.lstrip("/")).is_file()


def _stem(path: str) -> str:
    base, dot, _ext = path.rpartition(".")
    return base if dot else path


def _image(product, docs_dir: Path) -> str:
    """The card photo: 720px thumb when we have one, srcset from the rest."""
    full = product.image_full
    if not full:
        return ""
    attrs = {
        "src": full,
        "data-full-src": full,
        "alt": product.name,
        "loading": "lazy",
        "decoding": "async",
    }
    bare = _stem(full) + ".thumb.webp"
    if _exists(docs_dir, bare):
        attrs["src"] = bare
    candidates = []
    for suffix, width in THUMBS:
        path = _stem(full) + suffix
        if _exists(docs_dir, path):
            candidates.append((path, width))
    if candidates:
        attrs["srcset"] = ", ".join("%s %dw" % (path, width) for path, width in candidates)
        attrs["sizes"] = SIZES
    if product.img_attrs.get("data-options"):
        attrs["data-options"] = product.img_attrs["data-options"]
    if product.img_attrs.get("data-gallery"):
        attrs["data-gallery"] = product.img_attrs["data-gallery"]

    rendered = []
    for key, value in attrs.items():
        rendered.append('%s="%s"' % (key, html.escape(str(value), quote=True)))
    return "<img %s>" % " ".join(rendered)


def _price_html(price_text: str, is_preorder: bool) -> str:
    price = html.escape(price_text, quote=True)
    if not is_preorder:
        return '<p class="mg-preowned-card__price">%s</p>' % price
    return (
        '<p class="mg-preowned-card__price mg-preowned-card__price--market">'
        '<span class="mg-preowned-card__price-label">Market Price</span>'
        '<button type="button" class="mg-price-help" data-price-help '
        'aria-label="About market prices" aria-expanded="false">?</button>'
        '<span class="mg-preowned-card__price-value">%s</span>'
        "</p>" % price
    )


def _shelf_card(product, docs_dir: Path) -> str:
    category = html.escape(product.category, quote=True)
    name = html.escape(product.name, quote=True)
    badge = "proxy" if product.badge == "proxy" else "stock"
    badge_html = ""
    if badge == "proxy":
        badge_html = (
            '      <span class="mg-preowned-card__badge '
            'mg-preowned-card__badge--proxy">Pre-order</span>\n'
        )
    media_class = "mg-preowned-card__media"
    if product.fit:
        media_class += " mg-preowned-card__media--fit"
    title = html.escape(product.name)
    if product.href:
        title = '<a href="%s">%s</a>' % (html.escape(product.href, quote=True), title)
    desc_attr = ""
    if product.attrs.get("data-description"):
        desc_attr = ' data-description="%s"' % html.escape(
            product.attrs["data-description"], quote=True
        )
    return (
        '  <article class="mg-preowned-card" role="listitem" '
        'data-category="%s" data-type="%s"%s>\n'
        '    <div class="%s">\n'
        "%s"
        "      %s\n"
        "    </div>\n"
        '    <h3 class="mg-preowned-card__title">%s</h3>\n'
        '    %s\n'
        '    <button type="button" class="mg-cart-add mg-preowned-card__cart" '
        'aria-label="Add %s to cart" data-name="%s" data-price="%s">'
        '<span aria-hidden="true">+</span><span>Add to cart</span></button>\n'
        "  </article>"
        % (
            category,
            product.type,
            desc_attr,
            media_class,
            badge_html,
            _image(product, docs_dir),
            title,
            _price_html(product.price_text, badge == "proxy"),
            name,
            name,
            product.price_value,
        )
    )


def _addon_card(product) -> str:
    """The add-on card recipe the Catalog rows already carried."""
    category = html.escape(product.category, quote=True)
    name = html.escape(product.name, quote=True)
    price = html.escape(product.price_text, quote=True)
    return (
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
            category,
            product.img_tag,
            name,
            price,
            name,
            name,
            html.escape(product.price_text.lstrip("$").strip(), quote=True),
        )
    )


def _cards(config):
    docs_dir = Path(config["docs_dir"])
    products = catalog_model.load(docs_dir)
    blades = sorted(
        (p for p in products if p.popular_gear and p.type == "blade"),
        key=lambda p: p.popular_order,
    )
    rubbers = sorted(
        (p for p in products if p.popular_gear and p.type == "rubber"),
        key=lambda p: p.popular_order,
    )
    addons = [p for p in products if p.popular_gear and p.type == "add-on"]

    # Shuffle each run, then alternate blade/rubber so the first screen never
    # reads as "this page is only blades". A fixed seed keeps the order stable
    # between builds. The data-popular-order sort preserves the exact order the
    # old card lists had, so this shuffle produces the same shelf as before.
    rng = random.Random(20261205)
    rng.shuffle(blades)
    rng.shuffle(rubbers)
    cards = []
    for i in range(max(len(blades), len(rubbers))):
        if i < len(blades):
            cards.append(_shelf_card(blades[i], docs_dir))
        if i < len(rubbers):
            cards.append(_shelf_card(rubbers[i], docs_dir))
    # The add-ons follow the two catalogue runs; the Type pills are how a
    # buyer jumps straight to them.
    cards.extend(_addon_card(p) for p in addons)
    return cards


def on_page_content(html_text, *, page, config, files):
    if MARKER not in html_text:
        return html_text
    cards = _cards(config)
    html_text = html_text.replace(MARKER, "\n".join(cards))
    return COUNT_RE.sub(
        lambda m: m.group(1) + str(len(cards)) + m.group(2), html_text
    )
