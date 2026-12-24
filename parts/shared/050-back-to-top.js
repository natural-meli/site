(function () {
  if (window.__meliBackTopReady) return;
  window.__meliBackTopReady = !0;
  function e() {
    if (document.body) {
      var t = document.getElementById("meli-back-to-top");
      t ||
        ((t = document.createElement("button")),
        (t.id = "meli-back-to-top"),
        (t.type = "button"),
        t.setAttribute("aria-label", "Back to top"),
        t.setAttribute("title", "Back to top"),
        (t.textContent = "↑"),
        document.body.appendChild(t),
        t.addEventListener("click", function () {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }));
    }
  }
  function n() {
    var t = document.getElementById("meli-back-to-top");
    t &&
      t.classList.toggle(
        "is-visible",
        (window.scrollY || document.documentElement.scrollTop) > 420,
      );
  }
  (document.readyState === "loading"
    ? document.addEventListener("DOMContentLoaded", e, { once: !0 })
    : e(),
    window.addEventListener("scroll", n, { passive: !0 }),
    window.addEventListener("pageshow", function () {
      (e(), n());
    }));
})();
