/* NATURAL MELI — MUSE EPIC helpers v2 (2026-12-29), deferred.
   Ambience + paint only. No auth, payment, reader, TV PIN, CMS or
   navigation logic is touched. Everything is defensive: any failure
   leaves the page exactly as the existing code made it.
   Jobs: aurora, marquee, lazy images, flick-row centre zoom,
   scroll-reveal (never-hidden failsafe), loader caps, ad slots
   wired to the existing CMS ad mechanism (/api/ads placements). */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var isPreloader = /^(book-preloader|preloader|tv-preloader)\.html$/.test(page);
  var reduced = false;
  try { reduced = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  function plan() {
    var p = String(root.dataset.plan || "");
    if (/premium|vip/i.test(p)) return p;
    try { var r = +localStorage.getItem("nm_rank"); if (r > 1) return ["", "Regular", "Premium", "VIP"][r] || ""; } catch (e) {}
    return p;
  }
  function paid() { return /premium|vip/i.test(plan()); }

  /* --- Loader caps: nothing full-screen may hang the site --- */
  var seen = new WeakMap();
  function capLoaders() {
    ["nm-busy", "nml"].forEach(function (id) {
      var el = doc.getElementById(id);
      if (!el) return;
      if (!seen.has(el)) { seen.set(el, Date.now()); return; }
      if (Date.now() - seen.get(el) > 3000) {
        el.style.transition = "opacity .3s";
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        setTimeout(function () { if (el.parentNode) el.remove(); }, 320);
      }
    });
  }
  setInterval(capLoaders, 400);

  /* Preloader pages keep their own completion contract; epic only
     guarantees a visible way forward if their timers ever stall. */
  if (isPreloader) {
    setTimeout(function () {
      var btn = doc.querySelector("button");
      if (btn && /skip|loading/i.test(btn.textContent || "")) btn.textContent = "Continue";
    }, 6000);
    return;
  }

  /* --- Aurora ambience (decorative) --- */
  function aurora() {
    if (!doc.body || doc.querySelector(".ep-aurora")) return;
    var a = doc.createElement("div");
    a.className = "ep-aurora";
    a.setAttribute("aria-hidden", "true");
    a.innerHTML = "<i></i><i></i><i></i>";
    doc.body.insertBefore(a, doc.body.firstChild);
  }

  /* --- Marquee ticker under the header (home only via CSS) --- */
  function marquee() {
    var head = doc.getElementById("nm");
    if (!head || doc.querySelector(".ep-marquee")) return;
    var m = doc.createElement("div");
    m.className = "ep-marquee";
    m.setAttribute("aria-hidden", "true");
    var words = "Exclusive · Intimate · Real · Natural Meli · ";
    m.innerHTML = "<span>" + words.repeat(4) + "</span><span>" + words.repeat(4) + "</span>";
    head.insertAdjacentElement("afterend", m);
  }

  /* --- Images: lazy + async decode, hero eager --- */
  function tuneImg(img) {
    if (!img || img.dataset.epImg) return;
    img.dataset.epImg = "1";
    img.decoding = "async";
    var hero = img.closest && img.closest("#hero");
    if (hero) {
      img.loading = "eager";
      try { img.fetchPriority = "high"; } catch (e) {}
    } else if (!img.getAttribute("loading")) img.loading = "lazy";
    if (!img.getAttribute("alt")) img.alt = "";
  }
  function tuneImages(scope) {
    (scope || doc).querySelectorAll("img").forEach(tuneImg);
  }

  /* --- Flick rows: native momentum + snap, centre card zooms --- */
  var rowIO = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      en.target.classList.toggle("ep-on", en.isIntersecting && en.intersectionRatio > 0.6);
    });
  }, { threshold: [0.6, 0.8] }) : null;
  function tuneRows(scope) {
    (scope || doc).querySelectorAll(".row,.row2,.rail,.shelf-scroll").forEach(function (row) {
      row.classList.add("ep-row");
      if (!rowIO) return;
      Array.prototype.forEach.call(row.children, function (c) {
        if (!c.dataset.epObs) { c.dataset.epObs = "1"; rowIO.observe(c); }
      });
    });
  }

  /* --- Scroll reveal with never-hidden failsafe --- */
  function reveal() {
    if (reduced || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("ep-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    doc.querySelectorAll(".col,#drama-c,#live-c,#plans,#stories-c,#dash .card2,.box")
      .forEach(function (el) {
        if (el.dataset.epReveal || el.classList.contains("lux-reveal")) return;
        el.dataset.epReveal = "1";
        el.classList.add("ep-reveal");
        io.observe(el);
      });
    setTimeout(function () {
      doc.querySelectorAll(".ep-reveal:not(.ep-in)").forEach(function (el) {
        el.classList.add("ep-in");
      });
    }, 2500);
  }

  /* --- Ad slots via the EXISTING CMS mechanism ---
     Backend: GET /api/ads -> items[{placement, frame_url, image_url,
     destination_url, ad_height, title}]; CMS placements include
     homepage_*, dashboard_top, dashboard_mid, content, footer.
     Existing homepage slots are filled by api.js; epic adds the
     dashboard slot (app.html) + a dismissible sticky mobile slot,
     fills ONLY its own slots, collapses them when no ad exists,
     and shows nothing to Premium/VIP. No fake ads, ever. */
  var epicSlots = [];
  function makeSlot(placement, sticky) {
    var s = doc.createElement("div");
    s.className = "ep-ad" + (sticky ? " ep-ad-sticky" : "");
    s.dataset.epPlacement = placement;
    s.hidden = true;
    if (sticky) {
      var x = doc.createElement("button");
      x.type = "button";
      x.className = "ep-ad-close";
      x.setAttribute("aria-label", "Close advertisement");
      x.textContent = "×";
      x.onclick = function () {
        s.remove();
        try { sessionStorage.setItem("ep_ad_closed", "1"); } catch (e) {}
      };
      s.appendChild(x);
    }
    epicSlots.push(s);
    return s;
  }
  function addSlots() {
    if (paid()) return;
    var closed = false;
    try { closed = sessionStorage.getItem("ep_ad_closed") === "1"; } catch (e) {}
    if (page === "app.html") {
      var app = doc.getElementById("app");
      if (app && app.parentNode) app.parentNode.insertBefore(makeSlot("dashboard_top"), app);
      if (!closed) doc.body.appendChild(makeSlot("dashboard_mid", true));
    } else if (page === "index.html" || page === "") {
      /* Header / between-sections / before-footer slots already exist
         in index.html ([data-ad-slot]) and are filled by api.js. */
      if (!closed) doc.body.appendChild(makeSlot("footer", true));
    }
    /* Hide the hard-coded "Ad banner" placeholder if it holds no real ad. */
    doc.querySelectorAll(".ad").forEach(function (el) {
      if (!el.querySelector("iframe,img,a")) el.hidden = true;
    });
  }
  function fillSlots() {
    if (!epicSlots.length || paid()) return;
    var base = String(window.NATURAL_MELI_API || "https://api.melinatural.com").replace(/\/+$/, "");
    fetch(base + "/api/ads", { cache: "no-store", headers: { Accept: "application/json" } })
      .then(function (r) { if (!r.ok) throw new Error("ads " + r.status); return r.json(); })
      .then(function (j) {
        var items = Array.isArray(j.items) ? j.items : [];
        epicSlots.forEach(function (slot) {
          if (paid() || !slot.parentNode) return;
          var ad = items.filter(function (a) {
            return String(a.placement || "").toLowerCase() === slot.dataset.epPlacement;
          })[0];
          if (!ad || (!ad.frame_url && !ad.image_url)) { slot.hidden = true; return; }
          var label = doc.createElement("span");
          label.className = "ep-ad-label";
          label.textContent = "ADVERTISEMENT";
          slot.appendChild(label);
          if (ad.frame_url) {
            var f = doc.createElement("iframe");
            f.src = ad.frame_url;
            f.title = "Advertisement";
            f.loading = "lazy";
            f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox");
            f.style.height = Math.min(300, Math.max(50, parseInt(ad.ad_height, 10) || 100)) + "px";
            slot.appendChild(f);
          } else {
            var img = doc.createElement("img");
            img.src = ad.image_url;
            img.alt = ad.title || "Advertisement";
            img.loading = "lazy";
            img.decoding = "async";
            if (/^https?:\/\//.test(ad.destination_url || "")) {
              var a = doc.createElement("a");
              a.href = ad.destination_url;
              a.target = "_blank";
              a.rel = "noopener noreferrer sponsored";
              a.appendChild(img);
              slot.appendChild(a);
            } else slot.appendChild(img);
          }
          slot.hidden = false;
        });
      })
      .catch(function () {
        epicSlots.forEach(function (s) { s.hidden = true; });
      });
  }
  /* If the plan becomes Premium/VIP after load, ads go away. */
  addEventListener("nmplan", function () {
    if (paid()) epicSlots.forEach(function (s) { s.hidden = true; });
  });

  /* --- Keep up with SPA-rendered content, throttled --- */
  var queued = false;
  function refresh() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      tuneImages(doc);
      tuneRows(doc);
    });
  }
  function init() {
    try {
      aurora();
      marquee();
      tuneImages(doc);
      tuneRows(doc);
      reveal();
      addSlots();
      fillSlots();
      if ("MutationObserver" in window && doc.body) {
        new MutationObserver(refresh).observe(doc.body, { childList: true, subtree: true });
      }
    } catch (e) { /* paint layer must never break the page */ }
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init);
  else init();
})();
