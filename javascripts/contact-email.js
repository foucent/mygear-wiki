/* Assemble the support address at runtime so the static HTML never carries
   the full address as plain text. Placeholders look like:
       <span data-mg-email data-user="support" data-domain="mygear.top"></span>
   The span gets an ordinary mailto link with visible text, so it can be
   clicked or copied like any other link. */
(function () {
  "use strict";

  function build() {
    var nodes = document.querySelectorAll("[data-mg-email]");
    if (!nodes.length) return;
    var at = String.fromCharCode(64);
    Array.prototype.forEach.call(nodes, function (node) {
      if (node.getAttribute("data-mg-email-ready") === "1") return;
      var user = node.getAttribute("data-user") || "";
      var domain = node.getAttribute("data-domain") || "";
      if (!user || !domain) return;
      var address = user + at + domain;
      var link = document.createElement("a");
      link.className = "mg-email-link";
      link.href = "mailto:" + address;
      link.textContent = address;
      node.textContent = "";
      node.appendChild(link);
      node.setAttribute("data-mg-email-ready", "1");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
