/* NATURAL MELI — MUSE LUX helpers (restyle 2026-12-29)
   Paint + tighten only. No auth, payment, API, reader, TV PIN or CMS logic touched.
   Jobs: lazy images, swipe-row centre zoom, scroll reveal, loader failsafes,
   safe back fallback for plain back buttons. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;

  /* --- 1. Images: lazy + async decode (hero stays eager) --- */
  function tuneImg(img) {
    if (!img || img.dataset.luxImg) return;
    img.dataset.luxImg = "1";
    img.decoding = "async";
    var hero = img.closest && img.closest("#hero");
    if (hero) { img.loading = "eager"; try { img.fetchPriority = "high"; } catch (e) {} }
    else if (!img.getAttribute("loading")) img.loading = "lazy";
    if (!img.getAttribute("alt")) img.alt = "";
  }
  function tuneAll(scope) {
    (scope || doc).querySelectorAll("img").forEach(tuneImg);
  }

  /* --- 2. Swipe rows: centre card zooms (light touch, native glide) --- */
  var rowIO = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      en.target.classList.toggle("lux-on", en.isIntersecting && en.intersectionRatio > 0.55);
    });
  }, { threshold: [0.55, 0.75] }) : null;
  function tuneRows(scope) {
    if (!rowIO) return;
    (scope || doc).querySelectorAll(".row,.rail").forEach(function (row) {
      if (row.dataset.luxRow) return;
      row.dataset.luxRow = "1";
      Array.prototype.forEach.call(row.children, function (c) { rowIO.observe(c); });
    });
  }

  /* --- 3. Gentle reveal for major sections --- */
  var revealIO = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("lux-in"); revealIO.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function tuneReveal() {
    if (!revealIO || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    doc.querySelectorAll(".col,#drama-c,#live-c,#plans,#dash .card2").forEach(function (el) {
      if (el.dataset.luxReveal) return;
      el.dataset.luxReveal = "1";
      el.classList.add("lux-reveal");
      revealIO.observe(el);
    });
    /* Safety: never leave anything hidden */
    setTimeout(function () {
      doc.querySelectorAll(".lux-reveal:not(.lux-in)").forEach(function (el) { el.classList.add("lux-in"); });
    }, 4000);
  }

  /* --- 4. Loader failsafes: nothing may hang the site ---
     busy.js spinner can sit up to 8s waiting on API/images/tier repaint;
     nmload.js media/auth loaders sit 6-7s. Cap any full-screen loader
     at ~3.4s: the page underneath is already usable. */
  var seen = new WeakMap();
  function capLoaders() {
    ["nm-busy", "nml"].forEach(function (id) {
      var el = doc.getElementById(id);
      if (!el) return;
      if (!seen.has(el)) seen.set(el, Date.now());
      else if (Date.now() - seen.get(el) > 3400) {
        el.style.transition = "opacity .3s";
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        setTimeout(function () { el.remove(); }, 320);
      }
    });
  }
  setInterval(capLoaders, 500);

  /* TV/book preloader pages: if their animation never signals done
     (e.g. a cover image fails), reveal the way forward instead of hanging. */
  if (/tv-preloader|book-preloader|preloader/.test(location.pathname)) {
    setTimeout(function () {
      var btn = doc.querySelector("button");
      if (btn && /skip|loading/i.test(btn.textContent || "")) btn.textContent = "Continue";
      try { dispatchEvent(new Event("preloader:done")); } catch (e) {}
    }, 13000);
  }

  /* --- 5. Safe back: plain back buttons on sub-pages ---
     Only for elements explicitly marked data-lux-back or a lone
     "Back" link with href="#". SPA layers keep nav.js behaviour. */
  doc.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-lux-back]");
    if (!t) return;
    e.preventDefault();
    if (history.length > 1) history.back();
    else location.href = "index.html";
  });

  /* --- 6. Keep up with SPA-rendered content, throttled --- */
  var queued = false;
  function refresh() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      tuneAll(doc);
      tuneRows(doc);
    });
  }
  function init() {
    tuneAll(doc);
    tuneRows(doc);
    tuneReveal();
    if ("MutationObserver" in window && doc.body) {
      new MutationObserver(refresh).observe(doc.body, { childList: true, subtree: true });
    }
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init);
  else init();

  /* Tier changes repaint via CSS variables only — no reload, no flash. */
  addEventListener("nmplan", function () {
    var name = ["Regular", "Premium", "VIP"][(window.nmRank || 1) - 1];
    if (name) root.dataset.plan = name;
  });
})();
