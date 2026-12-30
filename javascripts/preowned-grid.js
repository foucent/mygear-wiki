(function () {
  var WA_NUMBER = "8618627156285";
  // A row carrying data-price-updated stays in the front run with a badge for
  // this many days.
  var PRICE_UPDATED_DAYS = 14;
  // DHS pre-owned blades at or above this price ship free on /pre-owned/.
  var FREE_SHIPPING_MIN = 250;

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function parsePrice(text) {
    var m = String(text || "").replace(/,/g, "").match(/([0-9]+(?:\.[0-9]+)?)/);
    return m ? parseFloat(m[1]) : NaN;
  }

  function money(n) {
    return "$" + (Math.round(n * 100) / 100).toFixed(2);
  }


  function waUrl(name, price, sold) {
    var lines = [
      sold
        ? "Hi, I'd like to pre-order this blade:"
        : "Hi, I'd like this pre-owned blade:",
      "",
      "Product: " + name,
      "Price: " + money(price),
      "",
      "Ship to (city / postal code):",
      "",
      "Please confirm stock + shipping. Thanks!",
    ];
    return (
      "https://wa.me/" +
      WA_NUMBER +
      "?text=" +
      encodeURIComponent(lines.join("\n"))
    );
  }

  // A held blade is neither stock nor a closed sale: the message asks whether it
  // has freed up, and for the runner-up if it has not.
  function reservedWaUrl(name, price, region) {
    var lines = [
      "Hi, I see this blade is reserved for a customer in " + region + ".",
      "Could you let me know if it frees up, or suggest a similar one?",
      "",
      "Product: " + name,
      "Price: " + money(price),
    ];
    return (
      "https://wa.me/" +
      WA_NUMBER +
      "?text=" +
      encodeURIComponent(lines.join("\n"))
    );
  }

  function waIcon() {
    return (
      '<svg class="mg-preowned-card__wa-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>' +
      "</svg>"
    );
  }

  function setMarketPrice(priceEl, valueText) {
    priceEl.classList.add("mg-preowned-card__price--market");
    while (priceEl.firstChild) priceEl.removeChild(priceEl.firstChild);
    var label = document.createElement("span");
    label.className = "mg-preowned-card__price-label";
    label.textContent = "Market Price";
    var help = document.createElement("button");
    help.type = "button";
    help.className = "mg-price-help";
    help.setAttribute("data-price-help", "");
    help.setAttribute("aria-label", "About market prices");
    help.setAttribute("aria-expanded", "false");
    help.textContent = "?";
    priceEl.appendChild(label);
    priceEl.appendChild(help);
    if (valueText) {
      var value = document.createElement("span");
      value.className = "mg-preowned-card__price-value";
      value.textContent = valueText;
      priceEl.appendChild(value);
    } else {
      priceEl.classList.add("mg-preowned-card__price--ask");
    }
  }

  function appendShopPriceBlock(card, title, priceEl, img, tr) {
    var aeUrl =
      (img && img.getAttribute("data-aliexpress-url")) ||
      tr.getAttribute("data-aliexpress-url") ||
      "";
    var aePriceRaw =
      (img && img.getAttribute("data-aliexpress-price")) ||
      tr.getAttribute("data-aliexpress-price") ||
      "";
    var aePrice = parsePrice(aePriceRaw);
    var hasAe = aeUrl || aePrice >= 0;

    // Nothing to compare against, so the price rides at the end of the name.
    // Only the AliExpress variant keeps a block of its own — it is two labelled
    // rows, not a bare price, and it cannot be folded into the title.
    if (!hasAe) {
      // The space is for the text, not the eye — the 8px in CSS is the gap.
      // Without it the name and the price read as one word to a screen reader
      // and to anything that copies the title out.
      title.appendChild(document.createTextNode(" "));
      title.appendChild(priceEl);
      return;
    }

    var wrap = document.createElement("div");
    wrap.className = "mg-preowned-card__prices";

    var rowShop = document.createElement("div");
    rowShop.className = "mg-preowned-card__price-row";
    var shopLabel = document.createElement("span");
    shopLabel.className = "mg-preowned-card__price-label";
    shopLabel.textContent = "MyGear";
    priceEl.classList.add("mg-preowned-card__price-value");
    rowShop.appendChild(shopLabel);
    rowShop.appendChild(priceEl);
    wrap.appendChild(rowShop);

    var rowAe = document.createElement("div");
    rowAe.className =
      "mg-preowned-card__price-row mg-preowned-card__price-row--ae";
    var aeLabel = document.createElement("span");
    aeLabel.className = "mg-preowned-card__price-label";
    aeLabel.textContent = "AliExpress";
    rowAe.appendChild(aeLabel);
    if (aePrice >= 0) {
      var aeVal = document.createElement("span");
      aeVal.className =
        "mg-preowned-card__price-value mg-preowned-card__ae-price";
      aeVal.textContent = money(aePrice);
      rowAe.appendChild(aeVal);
    }
    if (aeUrl) {
      var aeLink = document.createElement("a");
      aeLink.className = "mg-preowned-card__ae-link";
      aeLink.href = aeUrl;
      aeLink.target = "_blank";
      aeLink.rel = "noopener noreferrer";
      aeLink.textContent = "Buy";
      rowAe.appendChild(aeLink);
    }
    wrap.appendChild(rowAe);
    card.appendChild(wrap);
  }

  function daysSinceAdded(addedStr) {
    if (!addedStr) return null;
    var parts = String(addedStr).split("-");
    if (parts.length !== 3) return null;
    var added = new Date(
      parseInt(parts[0], 10),
      parseInt(parts[1], 10) - 1,
      parseInt(parts[2], 10)
    );
    if (isNaN(added.getTime())) return null;
    return Math.floor((Date.now() - added.getTime()) / 86400000);
  }

  function nameCompare(a, b) {
    return String(a).localeCompare(String(b), undefined, {
      numeric: true,
      sensitivity: "base",
    });
  }

  // The lines the shop pushes, which sit right below the newest uploads instead
  // of in their alphabetical place. Matched against the card's own name, so a
  // W968 or a Viscaria Golden added to the table later lands here on its own —
  // nobody has to remember to move it, and the rule survives a re-sorted table.
  // Only available listings are promoted: a sold one stays in the sold run
  // under the "Recently sold" rule, where a buyer reads it as a record.
  var FEATURED_LINES = [/w968/i, /viscaria\s+golden/i];

  function isFeatured(name) {
    return FEATURED_LINES.some(function (re) {
      return re.test(name);
    });
  }

  function buildGrid() {
    var wrap = $(".mg-price-table--preowned");
    if (!wrap || wrap.dataset.mgGridReady === "1") return;
    var table = wrap.querySelector("table");
    if (!table) return;
    wrap.dataset.mgGridReady = "1";

    var grid = document.createElement("div");
    // The modifier names this grid as the listing's own (2026-11-12): it is the
    // only grid the script builds without one, and extra.css needs a hook for
    // the five-up rung the wide shop pages take.
    grid.className = "mg-preowned-grid mg-preowned-grid--preowned";
    grid.setAttribute("role", "list");

    // /pre-owned/ wears the shelf skin and answers the brand pills above it;
    // /pre-owned/sold/ carries the same table wrapper but no marker, so it
    // keeps the recipe it had (2026-11-12: 「pre-owned 和 add-ons 页也同样
    // 处理」, after /rubbers/ and /blades/). The id is what the pill row's
    // data-grid names, and what the filter below is registered under.
    var shelf = wrap.getAttribute("data-shelf") === "1";
    var gridId = wrap.getAttribute("data-grid-id") || "pre-owned-grid";
    var isLibrary = gridId === "gear-library-grid";
    var cartPrefix = wrap.hasAttribute("data-cart-prefix")
      ? wrap.getAttribute("data-cart-prefix")
      : "Pre-owned · ";
    if (shelf) {
      grid.classList.add("mg-preowned-grid--shelf");
      grid.id = gridId;
    }

    var available = 0;
    var total = 0;
    var updatedItems = [];
    var newItems = [];
    var featuredItems = [];
    var oldItems = [];
    var soldCards = [];

    $all("tbody tr", table).forEach(function (tr) {
      var cells = tr.querySelectorAll("td");
      if (cells.length < 3) return;
      var img = cells[0].querySelector("img");
      var name = (cells[1].textContent || "").trim();
      var category = tr.getAttribute("data-category") || "";
      // Firm-priced stock — the rows copied from Popular Gear and the add-ons
      // folded in from /add-ons/ — joins the cart, unlike the rest of the
      // library, whose prices are estimates and whose action is a WhatsApp
      // buy request.
      var fromPopular = tr.getAttribute("data-popular") === "1";
      var badgeKind = tr.getAttribute("data-badge") || "";
      var isPreorder =
        isLibrary &&
        (badgeKind === "proxy" || tr.hasAttribute("data-price-updated"));
      var priceCell = cells[2];
      var sold = !!priceCell.querySelector("del");
      // The region the blade is held for; the row is in stock otherwise.
      var reservedFor = (tr.getAttribute("data-reserved") || "").trim();
      var reserved = !!reservedFor;
      var price = parsePrice(priceCell.textContent);
      if (!name) return;
      // Imported catalogue rows carry no price at all — the card asks for one
      // instead — so the row opts out with data-ask-price.
      if (!(price >= 0)) {
        if (tr.getAttribute("data-ask-price") === "1") price = 0;
        else return;
      }
      // A row with a real price is sold like Popular Gear: price and an
      // Add to cart button. data-ask-price rows land at 0 and keep the
      // "View details" cue instead (2026-12-12).
      var priced = price > 0;
      var isAskPrice = isLibrary && !priced;
      var daysAdded = daysSinceAdded(tr.getAttribute("data-added"));
      var isNew = daysAdded !== null && daysAdded < 3;
      var priceUpdatedDays = daysSinceAdded(tr.getAttribute("data-price-updated"));
      var priceUpdated =
        priceUpdatedDays !== null && priceUpdatedDays < PRICE_UPDATED_DAYS;
      // Free shipping is a /pre-owned/ shelf rule only; the Gear library
      // also uses data-shelf="1" but carries new-gear cards that must stay
      // untouched.
      var freeShipping =
        shelf && gridId === "pre-owned-grid" && !sold &&
        category === "dhs" && price >= FREE_SHIPPING_MIN;

      total += 1;
      // A held blade is spoken for, so it is not counted as available stock.
      if (!sold && !reserved) available += 1;

      var card = document.createElement("article");
      card.className =
        "mg-preowned-card" +
        (sold
          ? " mg-preowned-card--sold"
          : reserved
          ? " mg-preowned-card--reserved"
          : "");
      card.setAttribute("role", "listitem");
      // The search index points at rows — see hooks/search_card_anchors.py —
      // so the anchor has to survive the row-to-card move. The table itself is
      // gone from the DOM by then.
      if (tr.id) card.id = tr.id;
      card.dataset.name = name;
      card.dataset.price = String(price);
      if (sold) card.dataset.sold = "1";
      if (reserved) card.dataset.reserved = reservedFor;
      if (freeShipping) card.setAttribute("data-free-shipping", "1");
      // The brand and product type the row carries; the toolbar reads both.
      if (tr.getAttribute("data-category")) {
        card.setAttribute("data-category", tr.getAttribute("data-category"));
      }
      if (tr.getAttribute("data-type")) {
        card.setAttribute("data-type", tr.getAttribute("data-type"));
      }
      if (tr.getAttribute("data-price-history")) {
        card.setAttribute("data-price-history", tr.getAttribute("data-price-history"));
      }
      if (tr.getAttribute("data-description")) {
        card.setAttribute("data-description", tr.getAttribute("data-description"));
      }

      var media = document.createElement("div");
      media.className = "mg-preowned-card__media";
      if (img) {
        if (window.mgImgThumbs) window.mgImgThumbs.applyListThumb(img);
        media.appendChild(img);
      }
      if (isLibrary) {
        // Priced rows carry the same status badge as their Popular card.
        // Catalogue rows show no brand badge at all (2026-12-14): the brand
        // filter above already answers "who made it".
        if (isPreorder || isAskPrice) {
          var stockBadge = document.createElement("span");
          stockBadge.className =
            "mg-preowned-card__badge mg-preowned-card__badge--proxy";
          stockBadge.textContent = "Pre-order";
          media.appendChild(stockBadge);
        }
      }
      if (sold) {
        var oos = document.createElement("span");
        oos.className = "mg-preowned-card__oos";
        oos.textContent = "OUT OF STOCK";
        media.appendChild(oos);
      }
      if (reserved && !sold) {
        // A held blade wears its own label where NEW would sit, and the
        // reservation outranks the three-day flag: the state a buyer needs to
        // know first is that this one is spoken for (2026-11-12).
        var rsvBadge = document.createElement("span");
        rsvBadge.className = "mg-preowned-card__reserved";
        rsvBadge.textContent = "Reserved";
        media.appendChild(rsvBadge);
      } else if (isNew) {
        var newBadge = document.createElement("span");
        newBadge.className = "mg-preowned-card__new";
        newBadge.textContent = "NEW";
        media.appendChild(newBadge);
      }
      if (priceUpdated && !sold && !isPreorder) {
        var updatedBadge = document.createElement("span");
        updatedBadge.className =
          "mg-preowned-card__badge mg-preowned-card__badge--updated";
        updatedBadge.textContent = "Price updated";
        media.appendChild(updatedBadge);
      }
      if (freeShipping) {
        var shipBadge = document.createElement("span");
        shipBadge.className = "mg-preowned-card__free-ship";
        shipBadge.textContent = "Free shipping";
        media.appendChild(shipBadge);
      }

      var title = document.createElement("h3");
      title.className = "mg-preowned-card__title";
      title.textContent = name;

      // Two shapes. Off the shelf the price rides at the end of the name, so
      // it is a <span>: a <p> inside the <h3> would be invalid, and on the
      // card's flex column it would claim a row of its own. On the shelf it is
      // a <p> of its own under the name, which is what lets the name reserve
      // two lines and put the prices of a row on one line (2026-11-12).
      var priceEl = document.createElement(shelf ? "p" : "span");
      priceEl.className = "mg-preowned-card__price";
      if (sold) {
        var del = document.createElement("del");
        del.textContent = shelf ? "$" + Math.round(price) : money(price);
        priceEl.appendChild(del);
      } else if (isLibrary) {
        // Imported catalogue rows have no price on the card at all; only the
        // Popular Gear rows (the shop's own stock) show one.
        if (isPreorder) {
          setMarketPrice(priceEl, "$" + Math.round(price));
        } else if (isAskPrice) {
          setMarketPrice(priceEl, "");
        } else if (fromPopular) {
          var priceValue = document.createElement("span");
          priceValue.className = "mg-preowned-card__price-value";
          priceValue.textContent = "$" + Math.round(price);
          priceEl.appendChild(priceValue);
        }
      } else {
        priceEl.textContent = shelf ? "$" + Math.round(price) : money(price);
      }
      if (!shelf) {
        title.appendChild(document.createTextNode(" "));
        title.appendChild(priceEl);
      }

      var cta;
      if (sold) {
        cta = document.createElement("button");
        cta.type = "button";
        cta.className =
          "mg-preowned-card__wa mg-preowned-card__wa--preorder";
        cta.addEventListener("click", function () {
          if (window.mgOpenWhatsApp) {
            window.mgOpenWhatsApp(
              "This blade is out of stock. Could you recommend a similar one? " + name + " (" + money(price) + ")."
            );
          }
        });
        cta.textContent = "Find Similar";
      } else if (reserved) {
        // Still a live listing, so it keeps the shelf's contact foot — the one
        // /blades/'s unpriced cards use — rather than a cart button that would
        // promise what the shop cannot ship.
        cta = document.createElement("a");
        cta.className = "mg-preowned-card__quote";
        cta.href = reservedWaUrl(name, price, reservedFor);
        cta.target = "_blank";
        cta.rel = "noopener noreferrer";
        cta.textContent = "Ask about this one";
      } else if (isLibrary) {
        if (priced) {
          cta = document.createElement("button");
          cta.type = "button";
          cta.className = "mg-cart-add mg-preowned-card__cart";
          cta.setAttribute("aria-label", "Add " + name + " to cart");
          cta.setAttribute("data-name", name);
          cta.setAttribute("data-price", String(price));
          cta.innerHTML = "<span aria-hidden='true'>+</span><span>Add to cart</span>";
        } else {
          cta = document.createElement("a");
          cta.className = "mg-preowned-card__buy";
          cta.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(
            "Hi, I would like to know the price of: " + name +
            ". Please confirm availability and shipping."
          );
          cta.target = "_blank";
          cta.rel = "noopener noreferrer";
          cta.setAttribute("aria-label", "Check price for " + name);
          cta.innerHTML = "<span aria-hidden='true'>&rarr;</span><span>Check Price</span>";
        }
      } else {
        cta = document.createElement("button");
        cta.type = "button";
        cta.className = "mg-cart-add mg-preowned-card__cart";
        cta.setAttribute("aria-label", "Add " + name + " to cart");
        cta.setAttribute("data-name", cartPrefix + name);
        cta.setAttribute("data-price", String(price));
        cta.setAttribute("data-unique", "1");
        cta.innerHTML = "<span aria-hidden='true'>+</span><span>Add to cart</span>";
      }

      if (freeShipping && cta.classList.contains("mg-cart-add")) {
        cta.setAttribute("data-free-shipping", "1");
      }

      card.appendChild(media);
      card.appendChild(title);
      if (isLibrary) {
        // Priced rows wear the Popular shelf's foot: a price line and a
        // visible Add to cart. Only an unpriced row keeps the detail-view cue,
        // and its ask link stays hidden because the quick view clicks it.
        // Sold / reserved cards keep the foot they had.
        if (reserved) {
          var libraryNote = document.createElement("p");
          libraryNote.className = "mg-preowned-card__reserve-note";
          libraryNote.textContent = "Reserved for " + reservedFor;
          card.appendChild(libraryNote);
        }
        if (sold || reserved) {
          var foot = document.createElement("div");
          foot.className = "mg-preowned-card__foot";
          if (fromPopular || sold) foot.appendChild(priceEl);
          foot.appendChild(cta);
          card.appendChild(foot);
        } else if (priced) {
          card.classList.add("mg-preowned-card--priced");
          card.appendChild(priceEl);
          card.appendChild(cta);
        } else if (isAskPrice) {
          card.classList.add("mg-preowned-card--priced");
          card.appendChild(priceEl);
          card.appendChild(cta);
        } else {
          var foot = document.createElement("div");
          foot.className = "mg-preowned-card__foot";
          // The only visible cue that the tile opens a detail view.
          var details = document.createElement("span");
          details.className = "mg-preowned-card__details";
          details.textContent = "View details →";
          foot.appendChild(details);
          card.appendChild(foot);
          cta.style.display = "none";
          card.appendChild(cta);
        }
      } else if (shelf) {
        // /pre-owned/ now wears the same card as the Library: the price and
        // the action share one foot at the bottom of the tile.
        if (reserved) {
          var shelfNote = document.createElement("p");
          shelfNote.className = "mg-preowned-card__reserve-note";
          shelfNote.textContent = "Reserved for " + reservedFor;
          card.appendChild(shelfNote);
        }
        var shelfFoot = document.createElement("div");
        shelfFoot.className = "mg-preowned-card__foot";
        shelfFoot.appendChild(priceEl);
        shelfFoot.appendChild(cta);
        card.appendChild(shelfFoot);
      } else {
        if (reserved) {
          // The badge says what; this line says where to. The region alone is
          // enough — the sentence it used to spell out wrapped to three lines
          // on the phone for no extra information (2026-11-12).
          var reserveNote = document.createElement("p");
          reserveNote.className = "mg-preowned-card__reserve-note";
          reserveNote.textContent = "Reserved for " + reservedFor;
          card.appendChild(reserveNote);
        }
        card.appendChild(cta);
      }
      if (sold) soldCards.push(card);
      else if (priceUpdated)
        updatedItems.push({ card: card, name: name, days: priceUpdatedDays });
      else if (isNew)
        newItems.push({ card: card, name: name, days: daysAdded });
      else if (isFeatured(name)) featuredItems.push({ card: card, name: name });
      else oldItems.push({ card: card, name: name });
    });

    updatedItems.sort(function (a, b) {
      if (a.days !== b.days) return a.days - b.days;
      return nameCompare(a.name, b.name);
    });
    newItems.sort(function (a, b) {
      if (a.days !== b.days) return a.days - b.days;
      return nameCompare(a.name, b.name);
    });
    featuredItems.sort(function (a, b) {
      return nameCompare(a.name, b.name);
    });
    oldItems.sort(function (a, b) {
      return nameCompare(a.name, b.name);
    });

    var allCards = [];
    updatedItems.forEach(function (item) {
      allCards.push(item.card);
    });
    newItems.forEach(function (item) {
      allCards.push(item.card);
    });
    featuredItems.forEach(function (item) {
      allCards.push(item.card);
    });
    oldItems.forEach(function (item) {
      allCards.push(item.card);
    });
    soldCards.forEach(function (card) {
      allCards.push(card);
    });

    // Where the sold run starts. A sold card is not stock — it is a record of
    // what a blade like this actually went for and in what condition — so the
    // two runs are split by a rule carrying that sentence.
    //
    // Only when there are two runs to split. The sold cards live on
    // /pre-owned/sold/ now, where every card is sold, and a rule built there
    // would sit over the whole grid as a header rather than between anything.
    var availableCount =
      updatedItems.length + newItems.length + featuredItems.length + oldItems.length;
    var divider = null;
    if (soldCards.length && availableCount) {
      divider = document.createElement("div");
      divider.className = "mg-preowned-divider";
      divider.setAttribute("role", "presentation");
      divider.hidden = true;
      divider.innerHTML =
        '<span class="mg-preowned-divider__text">' +
        '<b class="mg-preowned-divider__label">Recently sold</b>' +
        '<span class="mg-preowned-divider__note">For reference on price and condition</span>' +
        "</span>";
    }

    /* The pre-order card rides inside the All run, a dozen blades in, rather
       than over the whole page at the top (2026-11-28, user: 「尝试将它放置在
       页面的中间（在all分类中的时候）」). It is not a product and never joins
       allCards: it spans the grid on its own and a brand filter hides it.
       Keeping the slot within the first batch means no hidden card ever
       appears above it, so it does not slide down as the batches reveal. */
    var preorder = document.getElementById("preorder");
    var PREORDER_AFTER = 12;
    var preorderSlot = 0;
    if (preorder) {
      preorder.classList.add("mg-preorder--inline");
      preorderSlot = Math.min(PREORDER_AFTER, availableCount);
    }

    wrap.appendChild(grid);

    // Remove the source table entirely so mobile never shows
    // leftover "Product / Price (USD)" headers or text-only rows.
    var tableShell = table.closest(".md-typeset__table") || table.parentElement;
    if (tableShell && tableShell !== wrap && tableShell.contains(table)) {
      tableShell.remove();
    } else {
      table.remove();
    }

    // Lazy-load: cards stay in the DOM (so the lightbox can bind to every
    // image), hidden beyond the first batch, then revealed as the user
    // scrolls toward a sentinel — until all items have been shown.
    var BATCH = 24;
    var visible = 0;
    var observer = null;
    var sentinel = document.createElement("div");
    sentinel.className = "mg-preowned-sentinel";

    // Hiding is one write for both rules — how far the listing has been
    // revealed, and which brand the pill row asks for — so a filter can never
    // be undone by the next batch of cards arriving.
    var filterCat = "all";
    var filterType = "all";
    var searchQuery = "";

    // /pre-owned/ and /gear/ follow /popular-gear/: only these brands keep
    // a filter of their own; every other category joins "More".
    var CORE_BRANDS = [
      "butterfly", "dhs", "stiga", "tibhar", "victas", "xiom", "nittaku"
    ];

    function shown(card) {
      var category = card.getAttribute("data-category");
      var group = CORE_BRANDS.indexOf(category) === -1 ? "more" : category;
      var catOK = filterCat === "all" || group === filterCat;
      var typeOK =
        filterType === "all" || card.getAttribute("data-type") === filterType;
      var textOK =
        !searchQuery ||
        (card.getAttribute("data-name") || "").toLowerCase().indexOf(searchQuery) !== -1;
      return catOK && typeOK && textOK;
    }

    function sync() {
      allCards.forEach(function (card, i) {
        card.hidden = i >= visible || !shown(card);
      });
      // The pre-order card belongs to the unfiltered run.
      if (preorder) preorder.hidden = filterCat !== "all";
      // The rule belongs to the sold run, so it stands only over a sold card
      // that is actually showing — after a filter as much as after a batch.
      if (divider) {
        divider.hidden = !allCards.some(function (card, i) {
          return i >= availableCount && !card.hidden;
        });
      }
    }

    function revealUpTo(n) {
      visible = Math.min(n, allCards.length);
      sync();
      if (visible >= allCards.length) {
        sentinel.hidden = true;
        if (observer) observer.disconnect();
      }
    }

    allCards.forEach(function (card, i) {
      card.hidden = true;
      if (divider && i === availableCount) grid.appendChild(divider);
      grid.appendChild(card);
      if (preorder && preorderSlot > 0 && i === preorderSlot - 1) {
        grid.appendChild(preorder);
      }
    });
    if (preorder && preorderSlot === 0) grid.prepend(preorder);
    grid.appendChild(sentinel);

    if (allCards.length <= BATCH) {
      revealUpTo(allCards.length);
    } else {
      revealUpTo(BATCH);
      observer = new IntersectionObserver(
        function (entries) {
          if (!entries.some(function (e) { return e.isIntersecting; })) return;
          revealUpTo(visible + BATCH);
        },
        { rootMargin: "400px 0px" }
      );
      observer.observe(sentinel);
    }

    if (shelf) {
      // The pill row does not hide cards itself here — shop-pills.js looks the
      // grid's id up in this registry and hands it the category instead,
      // because the batch above is the one that owns the [hidden] flag.
      window.mgGridFilters = window.mgGridFilters || {};
      window.mgGridFilters[grid.id] = function (category) {
        filterCat = category || "all";
        // A brand's run is shown whole, however far down the list it reaches:
        // the batch is there to keep the first paint light, not to hide what a
        // filter asked for. Going back to All keeps what has been revealed.
        if (filterCat !== "all" && visible < allCards.length) {
          revealUpTo(allCards.length);
        } else {
          sync();
        }
      };

      // The Library toolbar's text search joins the same state, so a match
      // beyond the first batch is revealed instead of staying hidden.
      window.mgGridQueries = window.mgGridQueries || {};
      window.mgGridQueries[grid.id] = function (query) {
        searchQuery = (query || "").trim().toLowerCase();
        if (searchQuery && visible < allCards.length) {
          revealUpTo(allCards.length);
        } else {
          sync();
        }
      };

      // Blade / rubber filter, same reveal rule as the brand filter.
      window.mgGridTypes = window.mgGridTypes || {};
      window.mgGridTypes[grid.id] = function (type) {
        filterType = type || "all";
        if (filterType !== "all" && visible < allCards.length) {
          revealUpTo(allCards.length);
        } else {
          sync();
        }
      };
    }

    // A search result can name a single card (…/pre-owned/#pre-owned-viscaria).
    // The browser tried to scroll to it before this grid existed, and the card
    // may still be one of the hidden ones, so open up to it and scroll again.
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target && target.classList.contains("mg-preowned-card")) {
        revealUpTo(allCards.indexOf(target) + 1);
        target.scrollIntoView();
      }
    }

    var countEl = $(".mg-preowned-count");
    if (countEl) countEl.textContent = String(available);

    var meta = $(".mg-preowned-showing");
    if (meta) {
      meta.textContent =
        "Showing " + total + " results · " + available + " available";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildGrid);
  } else {
    buildGrid();
  }

  function srcPath(src) {
    return String(src || "").toLowerCase();
  }

  function buildShopGrid(opts) {
    var wrap = $(opts.wrap);
    if (!wrap || wrap.dataset.mgGridReady === "1") return;
    var table = wrap.querySelector("table");
    if (!table) return;
    wrap.dataset.mgGridReady = "1";

    var grid = document.createElement("div");
    grid.className =
      "mg-preowned-grid mg-preowned-grid--shop" +
      (opts.gridClass ? " " + opts.gridClass : "");
    grid.setAttribute("role", "list");

    var stock = 0;
    var total = 0;
    var showBadge = opts.showBadge !== false;

    $all("tbody tr", table).forEach(function (tr) {
      var cells = tr.querySelectorAll("td");
      if (cells.length < 3) return;
      var img = cells[0].querySelector("img");
      var name = (cells[1].textContent || "").trim();
      var category = tr.getAttribute("data-category") || "";
      var priceCell = cells[2];
      var price = parsePrice(priceCell.textContent);
      if (!name || !(price >= 0)) return;

      total += 1;
      var src =
        (img && (img.getAttribute("src") || img.getAttribute("data-src"))) || "";
      var inStock = opts.isStock(srcPath(src));
      if (inStock) stock += 1;
      var preorder = showBadge && !inStock;

      var card = document.createElement("article");
      card.className =
        "mg-preowned-card" +
        (inStock ? " mg-preowned-card--stock" : " mg-preowned-card--proxy");
      card.setAttribute("role", "listitem");
      if (tr.id) card.id = tr.id;
      card.dataset.name = name;
      card.dataset.price = String(price);

      var media = document.createElement("div");
      media.className = "mg-preowned-card__media";
      if (img) {
        img.alt = name;
        if (window.mgImgThumbs) window.mgImgThumbs.applyListThumb(img);
        media.appendChild(img);
      }
      if (preorder) {
        var badge = document.createElement("span");
        badge.className =
          "mg-preowned-card__badge mg-preowned-card__badge--proxy";
        badge.textContent = "Pre-order";
        media.appendChild(badge);
      }

      var title = document.createElement("h3");
      title.className = "mg-preowned-card__title";
      title.textContent = name;

      var priceEl = document.createElement("span");
      priceEl.className = "mg-preowned-card__price";
      if (preorder) setMarketPrice(priceEl, money(price));
      else priceEl.textContent = money(price);

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mg-cart-add mg-preowned-card__cart";
      btn.setAttribute("aria-label", "Add " + name + " to cart");
      btn.setAttribute("data-name", name);
      btn.setAttribute("data-price", String(price));
      btn.innerHTML =
        "<span aria-hidden='true'>+</span><span>Add to cart</span>";

      card.appendChild(media);
      card.appendChild(title);

      var optsRaw =
        (img && img.getAttribute("data-options")) ||
        tr.getAttribute("data-options") ||
        "";
      var options = optsRaw
        .split(",")
        .map(function (s) {
          return s.trim();
        })
        .filter(Boolean);
      if (options.length) {
        var optWrap = document.createElement("div");
        optWrap.className = "mg-preowned-card__opts";
        var label = document.createElement("label");
        label.className = "mg-preowned-card__opts-label";
        label.textContent = "Option";
        var sel = document.createElement("select");
        sel.className = "mg-preowned-card__opts-select";
        sel.setAttribute("aria-label", name + " option");
        options.forEach(function (opt, i) {
          var o = document.createElement("option");
          o.value = opt;
          o.textContent = opt;
          if (i === 0) o.selected = true;
          sel.appendChild(o);
        });
        function syncCartName() {
          var full = name + " · " + sel.value;
          btn.setAttribute("data-name", full);
          btn.setAttribute("aria-label", "Add " + full + " to cart");
        }
        sel.addEventListener("change", syncCartName);
        syncCartName();
        optWrap.appendChild(label);
        optWrap.appendChild(sel);
        card.appendChild(optWrap);
      }

      appendShopPriceBlock(card, title, priceEl, img, tr);
      card.appendChild(btn);
      grid.appendChild(card);
    });

    wrap.appendChild(grid);

    var tableShell = table.closest(".md-typeset__table") || table.parentElement;
    if (tableShell && tableShell !== wrap && tableShell.contains(table)) {
      tableShell.remove();
    } else {
      table.remove();
    }

    var meta = opts.meta ? $(opts.meta) : null;
    if (meta) {
      if (showBadge) {
        meta.textContent =
          "Showing " + total + " results · " + stock + " in stock";
      } else {
        meta.textContent = "Showing " + total + " results";
      }
    }
  }

  function pathHas(src, fragment) {
    return src.indexOf(fragment) !== -1;
  }

  function initShopGrids() {
    buildShopGrid({
      wrap: ".mg-price-table--rubbers",
      gridClass: "mg-preowned-grid--rubbers",
      // The in-stock table only holds own-inventory rubbers, so every card is stock.
      isStock: function () {
        return true;
      },
    });
    buildShopGrid({
      wrap: ".mg-price-table--blades",
      meta: ".mg-blades-showing",
      gridClass: "mg-preowned-grid--blades",
      isStock: function (src) {
        return pathHas(src, "/stock-blades/") || pathHas(src, "\\stock-blades\\");
      },
    });
    buildShopGrid({
      wrap: ".mg-price-table--addons",
      meta: ".mg-addons-showing",
      showBadge: false,
      isStock: function () {
        return true;
      },
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShopGrids);
  } else {
    initShopGrids();
  }

})();
