// Signal Peak Instruments — site scripts
// Kept dependency-free on purpose: the site works fully without JavaScript.

(function () {
  "use strict";

  // Mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  // Keep the footer copyright year current
  var year = document.querySelectorAll("[data-year]");
  for (var i = 0; i < year.length; i++) {
    year[i].textContent = new Date().getFullYear();
  }
})();
