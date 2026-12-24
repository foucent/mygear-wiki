/* Christmas – New Year gift popup on the home page (2026-12-24).

   The markup lives at the bottom of docs/index.md; this shows it once per
   browser after a short delay. Closing it (button, backdrop or Escape)
   remembers the dismissal under STORAGE_KEY so visitors are not asked
   again. Bump the key (or delete the markup) next holiday season. */
(function () {
  "use strict";

  var STORAGE_KEY = "mg-holiday-offer-2026";

  function remember() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch (e) {
      /* private mode / storage disabled: just don't remember */
    }
  }

  function dismissed() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function init() {
    var popup = document.getElementById("mg-holiday");
    if (!popup || dismissed()) return;

    var dialog = popup.querySelector(".mg-holiday__dialog");
    var closeBtn = popup.querySelector(".mg-holiday__close");
    var isOpen = false;
    var lastFocus = null;
    var hideTimer = null;

    function focusable() {
      return Array.prototype.slice.call(
        dialog.querySelectorAll('a[href], button:not([disabled])')
      ).filter(function (el) {
        return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length;
      });
    }

    function onKey(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      var items = focusable();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !dialog.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !dialog.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }

    function close() {
      if (!isOpen) return;
      isOpen = false;
      remember();
      popup.classList.remove("is-open");
      document.body.classList.remove("mg-holiday-lock");
      document.removeEventListener("keydown", onKey);
      if (lastFocus && typeof lastFocus.focus === "function") {
        lastFocus.focus();
      }
      clearTimeout(hideTimer);
      hideTimer = window.setTimeout(function () {
        popup.hidden = true;
      }, 240);
    }

    function open() {
      if (isOpen || !popup.hidden) return;
      lastFocus = document.activeElement;
      popup.hidden = false;
      isOpen = true;
      document.body.classList.add("mg-holiday-lock");
      document.addEventListener("keydown", onKey);
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          if (isOpen) popup.classList.add("is-open");
          if (isOpen && closeBtn) closeBtn.focus();
        });
      });
    }

    Array.prototype.forEach.call(
      popup.querySelectorAll("[data-mg-holiday-close]"),
      function (el) {
        el.addEventListener("click", function (e) {
          e.preventDefault();
          close();
        });
      }
    );

    Array.prototype.forEach.call(popup.querySelectorAll("a[href]"), function (a) {
      a.addEventListener("click", remember);
    });

    window.setTimeout(open, 650);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
