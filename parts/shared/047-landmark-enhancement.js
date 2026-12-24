(function () {
  function a() {
    (document.querySelectorAll("#app .nav").forEach(function (e) {
      (e.setAttribute("role", "navigation"),
        e.setAttribute("aria-label", "Member dashboard navigation"));
    }),
      document.querySelectorAll("#app header.top").forEach(function (e) {
        e.setAttribute("aria-label", "Natural MELI member header");
      }),
      document.querySelectorAll("#app .lp-toc nav").forEach(function (e) {
        e.setAttribute("aria-label", "Legal document sections");
      }),
      document.querySelectorAll("#app main").forEach(function (e) {
        e.hasAttribute("aria-label") || e.setAttribute("aria-label", "Page content");
      }));
  }
  a();
  var r = document.getElementById("app");
  if (r && "MutationObserver" in window) {
    var t = !1;
    new MutationObserver(function () {
      t ||
        ((t = !0),
        requestAnimationFrame(function () {
          ((t = !1), a());
        }));
    }).observe(r, { childList: !0, subtree: !0 });
  }
})();
