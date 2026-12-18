/* VIP points lookup — /vip/.
 *
 * The form POSTs the member's phone number to the VIP worker and renders what
 * comes back: {found: true, tier, points} or {found: false, message}. Every value
 * from the worker is written with textContent, never innerHTML — it is data
 * from another origin, not markup.
 *
 * The worker is cross-origin, so a browser-side failure (CORS answer, offline,
 * non-2xx) all land in the same catch and show the retry line.
 */
(function () {
  "use strict";

  var ENDPOINT = "https://mygear-vip-api.foucent.workers.dev/";
  var WHATSAPP = "https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20to%20redeem%20my%20VIP%20points.";

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function toNumber(value) {
    if (typeof value === "number") return isFinite(value) ? value : 0;
    if (typeof value === "string") {
      var match = value.replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
      if (match) {
        var n = parseFloat(match[0]);
        return isFinite(n) ? n : 0;
      }
    }
    return 0;
  }

  function money(value) {
    var n = Math.round(toNumber(value) * 100) / 100;
    return (n < 0 ? "-$" : "$") + Math.abs(n).toFixed(2);
  }

  function signedMoney(value) {
    var n = Math.round(toNumber(value) * 100) / 100;
    if (n > 0) return "+$" + n.toFixed(2);
    if (n < 0) return "-$" + Math.abs(n).toFixed(2);
    return "$0.00";
  }

  var BALANCE_TYPE_LABELS = {
    "预充值": "Prepayment",
    "退款": "Refund",
    "差额": "Balance difference",
    "消费抵扣": "Redemption"
  };

  function renderBalance(card, data) {
    var wrap = el("div", "mg-vip__balance");
    wrap.appendChild(el("p", "mg-vip__balance-label", "Account balance"));
    wrap.appendChild(el("p", "mg-vip__balance-value", money(data.balance)));

    var updated = data.balance_updated_at;
    if (updated != null && String(updated).trim()) {
      wrap.appendChild(
        el("p", "mg-vip__balance-updated", "Updated " + String(updated).trim())
      );
    }

    wrap.appendChild(
      el(
        "p",
        "mg-vip__balance-hint",
        "Prepayments, refunds, and order differences are shown here in real time. Use them on your next order, or contact support to arrange a refund."
      )
    );

    var rawLogs = data.balance_logs;
    if (typeof rawLogs === "string") {
      try {
        rawLogs = JSON.parse(rawLogs);
      } catch (e) {
        rawLogs = [];
      }
    }
    var logs = Array.isArray(rawLogs)
      ? rawLogs.filter(function (entry) {
          return entry && typeof entry === "object";
        })
      : [];
    logs.sort(function (a, b) {
      var ta = Date.parse(a.date);
      var tb = Date.parse(b.date);
      if (isNaN(ta)) ta = 0;
      if (isNaN(tb)) tb = 0;
      return tb - ta;
    });

    if (!logs.length) {
      wrap.appendChild(el("p", "mg-vip__history-empty", "No balance changes yet."));
      card.appendChild(wrap);
      return;
    }

    var list = el("ul", "mg-vip__history-list");
    list.hidden = true;
    var toggle = el(
      "button",
      "mg-vip__history-toggle",
      "Show balance history (" + logs.length + ")"
    );
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", function () {
      var open = list.hidden;
      list.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent =
        (open ? "Hide" : "Show") + " balance history (" + logs.length + ")";
    });

    logs.forEach(function (entry) {
      var item = el("li", "mg-vip__history-item");
      var main = el("div", "mg-vip__history-main");
      var meta = el("div", "mg-vip__history-meta");

      var rawType = String(entry.type || "").trim();
      meta.appendChild(
        el(
          "span",
          "mg-vip__history-type",
          BALANCE_TYPE_LABELS[rawType] || rawType || "Balance change"
        )
      );
      meta.appendChild(el("span", "mg-vip__history-date", String(entry.date || "")));
      main.appendChild(meta);

      if (entry.note != null && String(entry.note).trim()) {
        main.appendChild(el("p", "mg-vip__history-note", String(entry.note)));
      }

      var amount = toNumber(entry.amount);
      var amountClass = "mg-vip__history-amount" +
        (amount > 0
          ? " mg-vip__history-amount--in"
          : amount < 0
          ? " mg-vip__history-amount--out"
          : "");
      item.appendChild(main);
      item.appendChild(el("strong", amountClass, signedMoney(entry.amount)));
      list.appendChild(item);
    });

    wrap.appendChild(toggle);
    wrap.appendChild(list);
    card.appendChild(wrap);
  }

  function bind() {
    var form = document.getElementById("vip-form");
    var phone = document.getElementById("vip-phone");
    var button = document.getElementById("vip-submit");
    var result = document.getElementById("vip-result");
    if (!form || !phone || !button || !result) return;

    function clear() {
      result.textContent = "";
    }

    function show(kind, text) {
      clear();
      result.appendChild(el("p", "mg-vip__note mg-vip__note--" + kind, text));
    }

    // A failed lookup is not a "wrong number" — the member may not be on file
    // at all — so the line hands them the WhatsApp route instead of a retry.
    function showFailure() {
      clear();
      var note = el("p", "mg-vip__note mg-vip__note--error");
      note.appendChild(document.createTextNode("We can't check your points right now — message me on "));
      var link = el("a", null, "WhatsApp");
      link.href = WHATSAPP;
      note.appendChild(link);
      note.appendChild(document.createTextNode(" to check whether your membership details are registered."));
      result.appendChild(note);
    }

    function showFound(data) {
      clear();
      var card = el("div", "mg-vip__card");

      card.appendChild(el("p", "mg-vip__card-title", "🎉 VIP status verified"));

      var tier = el("p", "mg-vip__line");
      tier.appendChild(document.createTextNode("VIP tier: "));
      tier.appendChild(el("strong", null, String(data.tier)));
      card.appendChild(tier);

      var points = el("p", "mg-vip__line");
      points.appendChild(document.createTextNode("Points balance: "));
      points.appendChild(el("strong", "mg-vip__points", String(data.points)));
      card.appendChild(points);

      renderBalance(card, data);

      var note = el("p", "mg-vip__redeem");
      note.appendChild(document.createTextNode("To redeem rewards or take the discount on your next racket assembly, message us on "));
      var link = el("a", null, "WhatsApp");
      link.href = WHATSAPP;
      note.appendChild(link);
      note.appendChild(document.createTextNode("."));
      card.appendChild(note);

      result.appendChild(card);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // Digits, spaces, dashes, dots, brackets and one leading "+" — enough for
      // any national format, with 6–15 digits as the actual length check.
      var value = phone.value.trim();
      var digits = value.replace(/\D/g, "");
      if (!/^\+?[\d\s().-]+$/.test(value) || digits.length < 6 || digits.length > 15) {
        show("error", "Please enter a valid phone number.");
        phone.focus();
        return;
      }

      // The record is keyed on the compact form ("+15551234567"), so spaces,
      // dashes, dots and brackets are dropped before the number is sent — the
      // same rule the worker applies, so a formatted number and its plain form
      // reach the same row.
      var lookup = value.replace(/[^\d+]/g, "");

      clear();
      result.appendChild(el("p", "mg-vip__note", "⏳ Searching…"));
      button.disabled = true;

      // A hung request (blocked network, a proxy that never answers) would
      // otherwise leave "Searching…" on screen forever.
      var abort = new AbortController();
      var timer = setTimeout(function () { abort.abort(); }, 15000);

      fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: lookup }),
        signal: abort.signal
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json();
        })
        .then(function (data) {
          if (data && data.found) {
            showFound(data);
          } else {
            show("empty", (data && data.message) || "No VIP record found for that phone number.");
          }
        })
        .catch(showFailure)
        .then(function () {
          clearTimeout(timer);
          button.disabled = false;
        });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();
