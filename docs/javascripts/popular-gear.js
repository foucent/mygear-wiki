/* Combined Type + Brand filter for /popular-gear/. The cards are rendered at
   build time from blades.md and rubbers.md by hooks/popular_gear.py. */
(function () {
  "use strict";

  var grid = document.getElementById("popular-gear-grid");
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll(".mg-preowned-card"));
  var count = document.getElementById("popular-gear-count");
  var empty = document.getElementById("popular-gear-empty");
  var type = "all";
  var brand = "all";

  // Only these brands get their own pill; everything else joins "More".
  var CORE_BRANDS = [
    "butterfly", "dhs", "stiga", "tibhar", "victas", "xiom", "nittaku"
  ];

  function brandOf(card) {
    var category = card.getAttribute("data-category") || "";
    return CORE_BRANDS.indexOf(category) !== -1 ? category : "more";
  }

  // A deep link starts on a Type: /popular-gear/?type=blade is what the home
  // page's Blades banner opens (2026-12-09, user: 「点击 blades 之后，自动
  // 跳转到 /popular-gear/ 页面并筛选出 blades」), instead of the draft
  // /blades/ page. An unknown value leaves the shelf on All gear.
  var typeButtons = Array.prototype.slice.call(
    document.querySelectorAll("[data-pg-type]")
  );
  var wantedType = new URLSearchParams(window.location.search).get("type");
  var wantedBtn = typeButtons.filter(function (b) {
    return b.getAttribute("data-pg-type") === wantedType;
  })[0];
  if (wantedBtn) {
    type = wantedType;
    typeButtons.forEach(function (b) {
      var on = b === wantedBtn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function apply() {
    var shown = 0;
    cards.forEach(function (card) {
      var typeOK = type === "all" || card.getAttribute("data-type") === type;
      var brandOK = brand === "all" || brandOf(card) === brand;
      var ok = typeOK && brandOK;
      card.hidden = !ok;
      if (ok) shown += 1;
    });
    if (count) count.textContent = shown;
    if (empty) empty.hidden = shown !== 0;
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-pg-type]"), function (btn) {
    btn.addEventListener("click", function () {
      type = btn.getAttribute("data-pg-type") || "all";
      Array.prototype.forEach.call(document.querySelectorAll("[data-pg-type]"), function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      apply();
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-pg-brand]"), function (btn) {
    btn.addEventListener("click", function () {
      brand = btn.getAttribute("data-pg-brand") || "all";
      Array.prototype.forEach.call(document.querySelectorAll("[data-pg-brand]"), function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      apply();
    });
  });

  if (count) count.textContent = cards.length;
  apply();
})();
