/* Click a /pre-owned/ card to open the same two-column quick view MyLure uses:
   photo gallery on the left, badge/title/price/action on the right. The card's
   own cart button is left in place; the modal's button drives it. */
(function () {
  "use strict";

  var root = null;
  var panel = null;
  var imgEl = null;
  var counterEl = null;
  var prevBtn = null;
  var nextBtn = null;
  var badgeEl = null;
  var titleEl = null;
  var tagsEl = null;
  var descEl = null;
  var linesEl = null;
  var historyEl = null;
  var historyBtn = null;
  var priceRow = null;
  var priceLabel = null;
  var priceEl = null;
  var optionWrap = null;
  var optionSelect = null;
  var cartBtn = null;
  var waEl = null;
  var current = null;
  var items = [];
  var index = 0;
  var returnFocus = null;

  function build() {
    if (root) return;
    root = document.createElement("div");
    root.className = "mg-preview";
    root.hidden = true;
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-labelledby", "mg-preview-title");
    root.innerHTML =
      '<div class="mg-preview__backdrop" data-mg-preview-close></div>' +
      '<div class="mg-preview__panel">' +
      '  <button type="button" class="mg-preview__close" data-mg-preview-close aria-label="Close">' +
      '    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 18 18 6M6 6l12 12" stroke-linecap="round"/></svg>' +
      "  </button>" +
      '  <div class="mg-preview__media">' +
      '    <img class="mg-preview__img" alt="">' +
      '    <button type="button" class="mg-preview__arrow mg-preview__prev" aria-label="Previous photo">' +
      '      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      "    </button>" +
      '    <button type="button" class="mg-preview__arrow mg-preview__next" aria-label="Next photo">' +
      '      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      "    </button>" +
      '    <span class="mg-preview__counter" aria-live="polite"></span>' +
      "  </div>" +
      '  <div class="mg-preview__body">' +
      '    <span class="mg-preview__badge"></span>' +
      '    <h2 class="mg-preview__title" id="mg-preview-title"></h2>' +
      '    <div class="mg-preview__tags"></div>' +
      '    <p class="mg-preview__desc">This is a pre-owned item. If you have any questions or would like more details, please contact me on WhatsApp.</p>' +
      '    <div class="mg-preview__lines" hidden></div>' +
      '    <div class="mg-preview__options" hidden>' +
      '      <label>Option <select></select></label>' +
      "    </div>" +
      '    <div class="mg-preview__foot">' +
      '      <div class="mg-preview__price"><span>Price</span>' +
      '        <div class="mg-preview__price-end"><strong></strong>' +
      '          <button type="button" class="mg-preview__history-btn" aria-label="Show price history" aria-expanded="false" hidden>' +
      '            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" stroke-linecap="round"/><path d="M3 4v4h4" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 8v4l3 2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '            History' +
      '          </button>' +
      '        </div>' +
      '      </div>' +
      '      <div class="mg-preview__history" hidden></div>' +
      '      <div class="mg-preview__actions">' +
      '        <button type="button" class="mg-preview__cart"><span>Add to cart</span><span aria-hidden="true">+</span></button>' +
      '        <a class="mg-preview__wa" href="https://wa.me/8618627156285" target="_blank" rel="noopener" aria-label="Contact on WhatsApp">' +
      '          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.05-.52-.099-.148-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>' +
      '        </a>' +
      '      </div>' +
      "    </div>" +
      "  </div>" +
      "</div>";
    document.body.appendChild(root);

    panel = root.querySelector(".mg-preview__panel");
    imgEl = root.querySelector(".mg-preview__img");
    counterEl = root.querySelector(".mg-preview__counter");
    prevBtn = root.querySelector(".mg-preview__prev");
    nextBtn = root.querySelector(".mg-preview__next");
    badgeEl = root.querySelector(".mg-preview__badge");
    titleEl = root.querySelector(".mg-preview__title");
    tagsEl = root.querySelector(".mg-preview__tags");
    descEl = root.querySelector(".mg-preview__desc");
    linesEl = root.querySelector(".mg-preview__lines");
    historyEl = root.querySelector(".mg-preview__history");
    historyBtn = root.querySelector(".mg-preview__history-btn");
    priceRow = root.querySelector(".mg-preview__price");
    priceLabel = priceRow.querySelector("span");
    priceEl = root.querySelector(".mg-preview__price strong");
    optionWrap = root.querySelector(".mg-preview__options");
    optionSelect = optionWrap.querySelector("select");
    optionSelect.addEventListener("change", function () {
      if (current) syncLibraryOption(current);
    });
    cartBtn = root.querySelector(".mg-preview__cart");
    waEl = root.querySelector(".mg-preview__wa");

    root.addEventListener("click", function (e) {
      if (e.target.closest("[data-mg-preview-close]")) close();
      if (
        !e.target.closest(".mg-preview__price-end") &&
        !e.target.closest(".mg-preview__history")
      ) {
        historyEl.hidden = true;
        historyBtn.setAttribute("aria-expanded", "false");
      }
    });
    historyBtn.addEventListener("click", function () {
      var open = historyEl.hidden;
      historyEl.hidden = !open;
      historyBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    prevBtn.addEventListener("click", function () { show(index - 1); });
    nextBtn.addEventListener("click", function () { show(index + 1); });
    imgEl.addEventListener("click", function () {
      if (items.length > 1) show(index + 1);
    });
    cartBtn.addEventListener("click", function () {
      if (!current) return;
      var libraryBuy = current.closest("#gear-library-grid")
        ? current.querySelector(".mg-preowned-card__buy")
        : null;
      if (libraryBuy) {
        window.open(libraryBuy.href, "_blank", "noopener");
        return;
      }
      if (current.classList.contains("mg-card--player")) {
        var ask = current.querySelector(".mg-card__ask");
        if (ask) window.open(ask.href, "_blank", "noopener");
        return;
      }
      var cardCart = current.querySelector(".mg-cart-add");
      if (cardCart) {
        // The modal is the only place the variant is chosen now, so carry the
        // selected option onto the card's button just for this click.
        if (optionSelect && !optionWrap.hidden && optionSelect.value) {
          var baseName = (cardCart.getAttribute("data-name") || "").split(" · ")[0];
          cardCart.setAttribute(
            "data-name",
            baseName + " · " + optionSelect.value
          );
        }
        // Bypass the "open the preview" redirect that option cards get.
        cardCart.setAttribute("data-mg-direct", "1");
        cardCart.click();
        cardCart.removeAttribute("data-mg-direct");
      }
      var defaultHtml = '<span>Add to cart</span><span aria-hidden="true">+</span>';
      cartBtn.innerHTML = '<span>Added to cart</span><span aria-hidden="true">✓</span>';
      cartBtn.classList.add("is-added");
      clearTimeout(cartBtn._mgReset);
      cartBtn._mgReset = setTimeout(function () {
        cartBtn.innerHTML = defaultHtml;
        cartBtn.classList.remove("is-added");
      }, 1600);
    });
    document.addEventListener("keydown", function (e) {
      if (!root || root.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(index - 1);
      else if (e.key === "ArrowRight") show(index + 1);
    });
  }

  function galleryFrom(card) {
    var img = card.querySelector(".mg-preowned-card__media img, .mg-card__media img");
    if (!img) return [];
    var raw = (img.getAttribute("data-gallery") || "").split(",");
    var list = raw
      .map(function (entry) { return entry.split("|")[0].trim(); })
      .filter(Boolean);
    var cover =
      img.getAttribute("data-full-src") ||
      img.getAttribute("src") ||
      "";
    if (card.classList.contains("mg-card--player") && cover) {
      list = [cover].concat(list.filter(function (src) { return src !== cover; }));
    } else if (!list.length && cover) {
      list.push(cover);
    }
    return list;
  }

  function show(i) {
    if (!items.length) return;
    index = (i + items.length) % items.length;
    imgEl.src = items[index];
    imgEl.alt = titleEl.textContent || "";
    counterEl.textContent = index + 1 + " / " + items.length;
    var multi = items.length > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;
    counterEl.hidden = !multi;
    panel.classList.toggle("is-single", !multi);
  }

  function renderSetupLines(card) {
    linesEl.innerHTML = "";
    Array.prototype.forEach.call(
      card.querySelectorAll(".mg-card__desc .mg-card__line"),
      function (line) {
        var price = line.querySelector(".mg-card__line-price");
        var label = line.textContent;
        if (price) label = label.replace(price.textContent, "");
        label = label.replace(/\/\s*$/, "").trim();
        var row = document.createElement("div");
        row.className = "mg-preview__line";
        var name = document.createElement("span");
        name.textContent = label;
        var value = document.createElement("strong");
        value.textContent = price ? price.textContent.trim() : "";
        row.appendChild(name);
        row.appendChild(value);
        linesEl.appendChild(row);
      }
    );
    linesEl.hidden = !linesEl.children.length;
  }

  // data-price-history on a card: "YYYY-MM-DD=$39;Before YYYY-MM-DD=Price on request".
  // Entries are shown newest first, with the first marked Current.
  function renderPriceHistory(card) {
    var raw = card.getAttribute("data-price-history") || "";
    var entries = raw
      .split(";")
      .map(function (entry) {
        var split = entry.indexOf("=");
        if (split === -1) return null;
        var date = entry.slice(0, split).trim();
        var price = entry.slice(split + 1).trim();
        if (!date || !price) return null;
        return { date: date, price: price };
      })
      .filter(Boolean);
    historyEl.innerHTML = "";
    historyEl.hidden = true;
    historyBtn.setAttribute("aria-expanded", "false");
    if (!entries.length) {
      historyBtn.hidden = true;
      return;
    }
    historyBtn.hidden = false;
    var title = document.createElement("p");
    title.className = "mg-preview__history-title";
    title.textContent = "Price history";
    var list = document.createElement("ul");
    list.className = "mg-preview__history-list";
    entries.forEach(function (entry, i) {
      var item = document.createElement("li");
      item.className = "mg-preview__history-item";
      var date = document.createElement("span");
      date.className = "mg-preview__history-date";
      date.textContent = entry.date;
      var price = document.createElement("strong");
      price.className = "mg-preview__history-price";
      price.textContent = entry.price;
      item.appendChild(date);
      item.appendChild(price);
      if (i === 0) {
        var tag = document.createElement("span");
        tag.className = "mg-preview__history-tag";
        tag.textContent = "Current";
        item.appendChild(tag);
      }
      list.appendChild(item);
    });
    historyEl.appendChild(title);
    historyEl.appendChild(list);
  }

  // Cards whose image carries data-options get a picker from price-cart.js.
  // The modal mirrors that picker so the variant chosen there is the one the
  // card's add button will use.
  function syncCardOptions(card) {
    var img = card.querySelector(
      ".mg-preowned-card__media img, .mg-card__media img"
    );
    var options = ((img && img.getAttribute("data-options")) || "")
      .split(",")
      .map(function (s) { return s.trim(); })
      .filter(Boolean);
    optionSelect.innerHTML = "";
    if (!options.length) {
      optionWrap.hidden = true;
      return;
    }
    options.forEach(function (opt) {
      var o = document.createElement("option");
      o.value = opt;
      o.textContent = opt;
      optionSelect.appendChild(o);
    });
    optionWrap.hidden = false;
  }

  // Library rows can group the same rubber's hardness degrees into one card.
  // The chosen degree is carried into the WhatsApp price request.
  function syncLibraryOption(card) {
    var buy = card.querySelector(".mg-preowned-card__buy");
    var img = card.querySelector(".mg-preowned-card__media img");
    if (!buy || !img || optionWrap.hidden) return;
    var name = titleEl.textContent.trim();
    if (optionSelect.value) name += " · " + optionSelect.value;
    buy.href = "https://wa.me/8618627156285?text=" + encodeURIComponent(
      "Hi, I would like to know the price of: " + name +
      ". Please confirm availability and shipping."
    );
  }

  function open(card) {
    build();
    current = card;
    var isPlayer = card.classList.contains("mg-card--player");
    var isLibrary = !!card.closest("#gear-library-grid");
    var isPopularGear = !!card.closest("#popular-gear-grid");
    items = galleryFrom(card);
    if (!items.length) return;

    var nameEl = card.querySelector(
      isPlayer ? ".mg-card__title" : ".mg-preowned-card__title"
    );
    var name = nameEl ? nameEl.textContent : "";
    var badge = card.querySelector(".mg-preowned-card__badge");
    var price = card.querySelector(".mg-preowned-card__price");
    var ask = card.querySelector(".mg-card__ask");
    var libraryBuy = card.querySelector(".mg-preowned-card__buy");

    titleEl.textContent = name.trim();
    var priceValueEl = price ? price.querySelector(".mg-preowned-card__price-value") : null;
    priceEl.textContent = priceValueEl
      ? priceValueEl.textContent.trim()
      : price
      ? price.textContent.trim()
      : "";
    priceRow.hidden = isPlayer;
    tagsEl.innerHTML = "";
    tagsEl.hidden = false;
    linesEl.hidden = true;
    linesEl.innerHTML = "";
    renderPriceHistory(card);
    cartBtn.classList.remove("is-added");

    if (isPlayer) {
      badgeEl.textContent = "Player setup";
      badgeEl.className = "mg-preview__badge";
      descEl.textContent =
        "The blade and rubbers this player uses, with every line priced. Ask on WhatsApp for the full setup.";
      tagsEl.hidden = true;
      renderSetupLines(card);
      cartBtn.innerHTML =
        '<span>Ask about this setup</span><span aria-hidden="true">\u2192</span>';
      optionWrap.hidden = true;
      var href = ask ? ask.href : "https://wa.me/8618627156285";
      if (waEl) waEl.href = href;
    } else {
      badgeEl.textContent = badge
        ? badge.textContent.trim()
        : isPopularGear
        ? "Popular Gear"
        : isLibrary
        ? "Gear Catalog"
        : "Pre-owned";
      badgeEl.className = "mg-preview__badge" +
        (badge && badge.classList.contains("mg-preowned-card__badge--proxy")
          ? " mg-preview__badge--proxy"
          : "");
      var badgeText = badge ? badge.textContent.trim() : "";
      var customDesc = (card.getAttribute("data-description") || "").trim();
      descEl.textContent = customDesc || (isPopularGear
        ? (badgeText.indexOf("Pre-order") === 0
            ? "Pre-order item. Arrives in 2-3 days. If you have any questions or would like more details, please contact me on WhatsApp."
            : "If you have any questions or would like more details, please contact me on WhatsApp.")
        : isLibrary
        ? "If you have any questions or would like more details, please contact me on WhatsApp."
        : "This is a pre-owned item. If you have any questions or would like more details, please contact me on WhatsApp.");
      var parts = name.split("|").map(function (s) { return s.trim(); }).filter(Boolean);
      var tagName = isPopularGear
        ? (badge ? badge.textContent.trim() : "Popular Gear")
        : isLibrary
        ? "Gear Catalog"
        : "Pre-owned";
      var tags = parts.slice(1);
      if (!tags.length) tags = [tagName];
      else tags.push(tagName);
      tags.forEach(function (t) {
        var span = document.createElement("span");
        span.textContent = t;
        tagsEl.appendChild(span);
      });
      if (card.hasAttribute("data-free-shipping")) {
        var shipTag = document.createElement("span");
        shipTag.className = "mg-preview__tag--free-ship";
        shipTag.textContent = "Free shipping";
        tagsEl.appendChild(shipTag);
      }
      if (isLibrary) {
        // Popular Gear rows in the library are firm-priced stock: they use the
        // normal cart. Catalogue rows show no price at all; their action asks
        // for one on WhatsApp.
        priceRow.hidden = !!libraryBuy;
        if (!libraryBuy) priceLabel.textContent = "Price";
        cartBtn.innerHTML = libraryBuy
          ? '<span>I want to know the price</span><span aria-hidden="true">→</span>'
          : '<span>Add to cart</span><span aria-hidden="true">+</span>';
        syncCardOptions(card);
        syncLibraryOption(card);
        if (waEl) {
          waEl.href = libraryBuy
            ? libraryBuy.href
            : "https://wa.me/8618627156285";
        }
      } else {
        priceLabel.textContent = isLibrary ? "China market estimated purchase price" : "Price";
        cartBtn.innerHTML =
          '<span>Add to cart</span><span aria-hidden="true">+</span>';
        syncCardOptions(card);
        if (waEl) {
          var freeShipping = card.hasAttribute("data-free-shipping");
          waEl.href = "https://wa.me/8618627156285?text=" +
            encodeURIComponent(
              (isPopularGear
                ? "Hi, I am interested in: "
                : "Hi, I am interested in this pre-owned blade: ") +
                name.trim() +
                " (" +
                (price ? price.textContent.trim() : "") +
                "). " +
                (freeShipping ? "Free shipping is included. " : "") +
                "Please confirm availability" +
                (freeShipping ? "." : " and shipping.")
            );
        }
      }
    }

    returnFocus = document.activeElement;
    root.hidden = false;
    document.body.classList.add("mg-preview-open");
    show(0);
    root.querySelector(".mg-preview__close").focus();
  }

  function close() {
    if (!root || root.hidden) return;
    root.hidden = true;
    historyEl.hidden = true;
    historyBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("mg-preview-open");
    imgEl.removeAttribute("src");
    items = [];
    current = null;
    if (returnFocus && returnFocus.focus) returnFocus.focus();
  }

  // price-cart.js sends an option card's add click here instead of adding, so
  // the buyer picks the variant in the preview first.
  window.mgOpenPreview = open;

  document.addEventListener(
    "click",
    function (e) {
      // A merged library item has degrees to choose, so its buy link opens the
      // preview instead of jumping straight to WhatsApp.
      var buyLink = e.target.closest("#gear-library-grid .mg-preowned-card__buy");
      if (buyLink) {
        var buyCard = buyLink.closest(".mg-preowned-card");
        var buyImg = buyCard && buyCard.querySelector(".mg-preowned-card__media img");
        if (buyImg && buyImg.getAttribute("data-options")) {
          e.preventDefault();
          e.stopPropagation();
          open(buyCard);
          return;
        }
      }
      var card = e.target.closest("#gear-library-grid .mg-preowned-card, #popular-gear-grid .mg-preowned-card, .mg-sb .mg-card--player");
      if (!card) return;
      // Catalogue titles are for reading and copying; the photo and the rest
      // of the tile still open the quick view.
      if (e.target.closest("#gear-library-grid .mg-preowned-card__title")) return;
      if (e.target.closest("button, select, option, label, a, input, textarea")) return;
      e.preventDefault();
      e.stopPropagation();
      open(card);
    },
    true
  );
})();
