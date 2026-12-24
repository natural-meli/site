(function () {
  var i = document.getElementById("app");
  if (!i) return;
  var s = document.documentElement,
    n = null,
    o = null;
  function d() {
    return i.querySelector(":scope > header.top");
  }
  function t() {
    var e = d(),
      r = 0;
    (e &&
      getComputedStyle(e).position === "fixed" &&
      (r = Math.ceil(e.getBoundingClientRect().height)),
      (i.style.paddingTop = r ? r + "px" : ""),
      s.style.setProperty("--hdr-h", r + "px"));
  }
  function a() {
    var e = d();
    (e !== o && (n && o && n.unobserve(o), (o = e), n && e && n.observe(e)), t());
  }
  (window.ResizeObserver && (n = new ResizeObserver(t)),
    new MutationObserver(a).observe(i, { childList: !0 }),
    window.addEventListener("resize", t),
    window.addEventListener("orientationchange", t),
    window.addEventListener("load", t),
    document.fonts && document.fonts.ready && document.fonts.ready.then(t),
    a());
})();
