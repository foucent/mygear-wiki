/* "?" help beside Market Price on Pre-order cards (MyLure-style popover). */
(function () {
  "use strict";

  var WA_NUMBER = "8618627156285";
  var pop = null;
  var activeBtn = null;

  function closePriceHelp(restoreFocus) {
    if (pop) {
      pop.remove();
      pop = null;
    }
    if (activeBtn) {
      activeBtn.setAttribute("aria-expanded", "false");
      if (restoreFocus && activeBtn.focus) activeBtn.focus();
      activeBtn = null;
    }
  }

  function openPriceHelp(btn) {
    if (activeBtn === btn && pop) {
      closePriceHelp(false);
      return;
    }
    closePriceHelp(false);
    activeBtn = btn;
    btn.setAttribute("aria-expanded", "true");

    var waText = encodeURIComponent(
      "Hi, I'd like to ask about the Market Price and pre-order for this item."
    );
    var el = document.createElement("div");
    el.id = "mgPriceHelpPop";
    el.className = "mg-price-help-pop";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "About market prices");
    el.innerHTML =
      "<p>Market prices reflect the current Chinese market purchase price, " +
      "including the service fee. Pre-order items are sourced to order and " +
      "arrive in 2-3 days; final price and availability are confirmed on " +
      "WhatsApp before payment.</p>" +
      '<div class="mg-price-help-pop__actions">' +
      '<a href="https://wa.me/' + WA_NUMBER + "?text=" + waText + '" ' +
      'target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>' +
      "</div>";
    document.body.appendChild(el);
    pop = el;

    var rect = btn.getBoundingClientRect();
    var popW = el.offsetWidth;
    var popH = el.offsetHeight;
    var left = rect.left + rect.width / 2 - popW / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - popW - 12));
    var top = rect.bottom + 8;
    if (top + popH > window.innerHeight - 12 && rect.top - popH - 8 > 12) {
      top = rect.top - popH - 8;
    }
    el.style.left = left + "px";
    el.style.top = top + "px";
  }

  document.addEventListener(
    "click",
    function (event) {
      var helpBtn = event.target.closest
        ? event.target.closest("[data-price-help]")
        : null;
      if (helpBtn) {
        event.preventDefault();
        event.stopPropagation();
        openPriceHelp(helpBtn);
        return;
      }
      if (pop && event.target.closest && event.target.closest("#mgPriceHelpPop")) {
        if (event.target.closest("a, button")) closePriceHelp(false);
        return;
      }
      if (pop) closePriceHelp(false);
    },
    true
  );

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && pop) {
      event.preventDefault();
      closePriceHelp(true);
    }
  });

  window.addEventListener("resize", function () { closePriceHelp(false); });
})();
