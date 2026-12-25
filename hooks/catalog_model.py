"""Turn docs/gear/index.md into product records and check the catalog invariants.

The Catalog page is the single source of truth. The Popular page is a
*projection* of the same table: every row is a product, and rows flagged
``data-popular-gear="1"`` are the ones the Popular shelf shows. Editing a
price, a photo or a name happens in one place only.

Matching rule (2026-12-12, user: 「名称和价格相同的商品是同一个商品」): no two
rows may share the same normalised name and price. ``validate()`` enforces it,
along with the other build-time checks, and ``popular_gear.on_config`` calls it
so a broken catalog fails the build before any page is rendered.
"""

from __future__ import annotations

import html
import re
from dataclasses import dataclass, field
from pathlib import Path

TR_RE = re.compile(r"<tr\b([^>]*)>(.*?)</tr>", re.S)
TD_RE = re.compile(r"<td\b[^>]*>(.*?)</td>", re.S)
IMG_RE = re.compile(r"<img\b[^>]*>", re.S)
ATTR_RE = re.compile(r'([\w-]+)="([^"]*)"', re.S)
TAG_RE = re.compile(r"<[^>]+>")
PRICE_RE = re.compile(r"\$?\s*([\d,]+(?:\.\d+)?)")

SHELF_TYPES = {"blade", "rubber"}


@dataclass
class Product:
    index: int
    type: str
    category: str
    name: str
    price_text: str
    price_value: int | None
    attrs: dict = field(default_factory=dict)
    img_attrs: dict = field(default_factory=dict)
    img_tag: str = ""

    @property
    def popular(self) -> bool:
        return self.attrs.get("data-popular") == "1"

    @property
    def popular_gear(self) -> bool:
        return self.attrs.get("data-popular-gear") == "1"

    @property
    def popular_order(self) -> int:
        raw = self.attrs.get("data-popular-order", "")
        return int(raw) if raw.isdigit() else 9999

    @property
    def badge(self) -> str:
        return self.attrs.get("data-badge", "")

    @property
    def fit(self) -> bool:
        return self.attrs.get("data-fit") == "1"

    @property
    def href(self) -> str:
        return self.attrs.get("data-href", "")

    @property
    def image_full(self) -> str:
        return self.img_attrs.get("data-full-src") or self.img_attrs.get("src", "")

    @property
    def gallery(self) -> list[str]:
        raw = self.img_attrs.get("data-gallery", "")
        return [p for p in (part.strip() for part in raw.split(",")) if p]


def clean(fragment: str) -> str:
    return html.unescape(TAG_RE.sub("", fragment)).strip()


def normalise_name(name: str) -> str:
    return re.sub(r"\s+", " ", name.strip().lower())


def parse_price(text: str) -> int | None:
    match = PRICE_RE.search(text or "")
    if not match:
        return None
    return int(float(match.group(1).replace(",", "")))


def load(docs_dir: str | Path) -> list[Product]:
    """Parse every product row in gear/index.md, in file order."""
    root = Path(docs_dir)
    source = (root / "gear" / "index.md").read_text(encoding="utf-8")
    products: list[Product] = []

    for index, match in enumerate(TR_RE.finditer(source)):
        attrs = dict(ATTR_RE.findall(match.group(1)))
        if "data-type" not in attrs:
            continue
        cells = TD_RE.findall(match.group(2))
        if len(cells) < 3:
            continue
        image = IMG_RE.search(cells[0])
        img_attrs = dict(ATTR_RE.findall(image.group(0))) if image else {}
        price_text = clean(cells[2])
        products.append(
            Product(
                index=index,
                type=attrs["data-type"],
                category=attrs.get("data-category", ""),
                name=clean(cells[1]),
                price_text=price_text,
                price_value=parse_price(price_text),
                attrs=attrs,
                img_attrs=img_attrs,
                img_tag=image.group(0) if image else "",
            )
        )
    return products


def _missing_file(docs_dir: Path, path: str) -> bool:
    if not path or path.startswith(("http://", "https://", "//")):
        return False
    return not (docs_dir / path.lstrip("/")).is_file()


def validate(products: list[Product], docs_dir: str | Path) -> None:
    """Fail on data that would make the two pages disagree."""
    root = Path(docs_dir)
    errors: list[str] = []
    seen: dict[tuple[str, str], list[Product]] = {}
    by_name: dict[str, list[Product]] = {}

    for product in products:
        label = "%s (%s)" % (product.name or "<unnamed>", product.price_text or "no price")
        if not product.name:
            errors.append("row %d has no product name" % product.index)

        if product.price_text and product.price_value is None:
            errors.append("%s: price is not a number" % label)
        if (product.popular or product.popular_gear) and product.price_value is None:
            errors.append("%s: popular stock must have a price" % label)
        if product.popular_gear and not product.popular:
            errors.append("%s: popular-gear row must also be data-popular" % label)
        if product.popular_gear and product.type in SHELF_TYPES:
            if product.badge not in {"stock", "proxy"}:
                errors.append("%s: popular-gear row needs data-badge stock|proxy" % label)
            if "data-popular-order" not in product.attrs:
                errors.append("%s: popular-gear row needs data-popular-order" % label)

        if product.name:
            seen.setdefault((normalise_name(product.name), product.price_text), []).append(product)
            by_name.setdefault(normalise_name(product.name), []).append(product)

        for path in [product.image_full] + product.gallery:
            if _missing_file(root, path):
                errors.append("%s: image not found: %s" % (label, path))

    for (name, price), group in seen.items():
        if len(group) > 1:
            errors.append(
                "duplicate product %r at %s: rows %s"
                % (name, price or "no price", ", ".join(str(p.index) for p in group))
            )

    for name, group in by_name.items():
        prices = {p.price_text for p in group}
        if len(prices) > 1:
            print(
                "WARNING: %r appears at more than one price: %s"
                % (name, ", ".join(sorted(prices)))
            )

    if errors:
        raise RuntimeError(
            "Catalog validation failed (%d problem(s)):\n  - %s"
            % (len(errors), "\n  - ".join(errors))
        )

    popular = sum(1 for p in products if p.popular)
    featured = sum(1 for p in products if p.popular_gear)
    print(
        "catalog ok: %d products, %d priced for sale, %d on Popular"
        % (len(products), popular, featured)
    )
