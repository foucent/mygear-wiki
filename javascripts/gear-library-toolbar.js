/* Sticky search + brand filter for the long Gear Library shelf.

   The brand dropdown drives the same registry shop-pills.js uses, so the
   grid's lazy batches keep working; the text search adds a class that the
   batch logic never touches, which keeps a search active while more cards
   are revealed. */
(function () {
  "use strict";

  function init() {
    var grid = document.getElementById("gear-library-grid");
    var toolbar = document.getElementById("gl-toolbar");
    if (!grid || !toolbar) return;

    var search = document.getElementById("gl-search");
    var brand = document.getElementById("gl-brand");
    var count = document.getElementById("gl-count");
    var clear = document.getElementById("gl-clear");
    var top = document.getElementById("gl-top");
    var cards = Array.prototype.slice.call(
      grid.querySelectorAll(".mg-preowned-card")
    );
    if (!cards.length) return;

    // Brand names and totals come from the cards themselves, so the dropdown
    // always matches what the page actually stocks.
    var labels = {};
    var totals = {};
    cards.forEach(function (card) {
      var cat = card.getAttribute("data-category");
      if (!cat) return;
      totals[cat] = (totals[cat] || 0) + 1;
      if (!labels[cat]) {
        var badge = card.querySelector(".mg-preowned-card__badge--brand");
        labels[cat] = badge
          ? badge.textContent.trim()
          : cat.replace(/-/g, " ").replace(/\b\w/g, function (c) {
              return c.toUpperCase();
            });
      }
    });

    Object.keys(totals)
      .sort(function (a, b) { return labels[a].localeCompare(labels[b]); })
      .forEach(function (cat) {
        var option = document.createElement("option");
        option.value = cat;
        option.textContent = labels[cat] + " (" + totals[cat] + ")";
        brand.appendChild(option);
      });

    function update() {
      var query = (search.value || "").trim().toLowerCase();
      var category = brand.value;
      var shown = 0;
      cards.forEach(function (card) {
        var cat = card.getAttribute("data-category") || "";
        var name = (card.getAttribute("data-name") || "").toLowerCase();
        var textOK = !query || name.indexOf(query) !== -1;
        var brandOK = category === "all" || cat === category;
        if (textOK && brandOK) shown += 1;
      });
      count.textContent =
        shown.toLocaleString() + (shown === 1 ? " item" : " items");
    }

    function applyQuery() {
      var apply = window.mgGridQueries && window.mgGridQueries["gear-library-grid"];
      if (apply) apply(search.value);
      update();
    }

    function applyBrand() {
      var apply = window.mgGridFilters && window.mgGridFilters["gear-library-grid"];
      if (apply) apply(brand.value);
      update();
    }

    search.addEventListener("input", applyQuery);
    brand.addEventListener("change", applyBrand);
    clear.addEventListener("click", function () {
      search.value = "";
      brand.value = "all";
      applyQuery();
      applyBrand();
      search.focus();
    });
    top.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
