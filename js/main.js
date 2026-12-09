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

  // 3D viewers: move the camera closer in wide viewers and further back in
  // narrow ones, so the model fills the frame without being clipped as it rotates.
  var viewers = document.querySelectorAll("model-viewer[camera-orbit]");
  function frameViewers() {
    for (var v = 0; v < viewers.length; v++) {
      var mv = viewers[v];
      var box = mv.getBoundingClientRect();
      if (!box.height) continue;
      var ratio = box.width / box.height;
      var radius = ratio >= 1.9 ? "76%" : ratio >= 1.6 ? "88%" : "100%";
      var parts = mv.getAttribute("camera-orbit").split(/\s+/);
      parts[2] = radius;
      mv.setAttribute("camera-orbit", parts.join(" "));
    }
  }
  if (viewers.length) {
    frameViewers();
    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(frameViewers, 150);
    });
  }

  // Keep the footer copyright year current
  var year = document.querySelectorAll("[data-year]");
  for (var i = 0; i < year.length; i++) {
    year[i].textContent = new Date().getFullYear();
  }
})();
