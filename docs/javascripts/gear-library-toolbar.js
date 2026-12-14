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
    var type = document.getElementById("gl-type");
    var brand = document.getElementById("gl-brand");
    var count = document.getElementById("gl-count");
    var clear = document.getElementById("gl-clear");
    var top = document.getElementById("gl-top");
    var cards = Array.prototype.slice.call(
      grid.querySelectorAll(".mg-preowned-card")
    );
    if (!cards.length) return;

    // Only these brands get their own option; every other category joins
    // "More", the same split /popular-gear/ and /pre-owned/ use.
    var CORE_BRANDS = [
      "butterfly", "dhs", "stiga", "tibhar", "victas", "xiom", "nittaku"
    ];
    var BRAND_LABELS = {
      butterfly: "Butterfly", dhs: "DHS", stiga: "Stiga",
      tibhar: "Tibhar", victas: "Victas", xiom: "Xiom", nittaku: "Nittaku"
    };
    var labels = {};
    var totals = {};
    var moreTotal = 0;
    cards.forEach(function (card) {
      var cat = card.getAttribute("data-category");
      if (!cat) return;
      if (CORE_BRANDS.indexOf(cat) === -1) {
        moreTotal += 1;
        return;
      }
      totals[cat] = (totals[cat] || 0) + 1;
      if (!labels[cat]) {
        labels[cat] = BRAND_LABELS[cat] || cat.replace(/-/g, " ").replace(/\b\w/g, function (c) {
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

    if (moreTotal) {
      var moreOption = document.createElement("option");
      moreOption.value = "more";
      moreOption.textContent = "More (" + moreTotal + ")";
      brand.appendChild(moreOption);
    }

    function update() {
      var query = (search.value || "").trim().toLowerCase();
      var category = brand.value;
      var kind = type.value;
      var shown = 0;
      cards.forEach(function (card) {
        var cat = card.getAttribute("data-category") || "";
        var name = (card.getAttribute("data-name") || "").toLowerCase();
        var textOK = !query || name.indexOf(query) !== -1;
        var catGroup = CORE_BRANDS.indexOf(cat) === -1 ? "more" : cat;
        var brandOK = category === "all" || catGroup === category;
        var typeOK = kind === "all" || card.getAttribute("data-type") === kind;
        if (textOK && brandOK && typeOK) shown += 1;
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

    function applyType() {
      var apply = window.mgGridTypes && window.mgGridTypes["gear-library-grid"];
      if (apply) apply(type.value);
      update();
    }

    search.addEventListener("input", applyQuery);
    brand.addEventListener("change", applyBrand);
    type.addEventListener("change", applyType);
    clear.addEventListener("click", function () {
      search.value = "";
      brand.value = "all";
      type.value = "all";
      applyQuery();
      applyBrand();
      applyType();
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
