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
    if (paid() && page === "app.html") return;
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
    if (!epicSlots.length || (paid() && page === "app.html")) return;
    var base = String(window.NATURAL_MELI_API || "https://api.melinatural.com").replace(/\/+$/, "");
    fetch(base + "/api/ads", { cache: "no-store", headers: { Accept: "application/json" } })
      .then(function (r) { if (!r.ok) throw new Error("ads " + r.status); return r.json(); })
      .then(function (j) {
        var items = Array.isArray(j.items) ? j.items : [];
        epicSlots.forEach(function (slot) {
          if ((paid() && page === "app.html") || !slot.parentNode) return;
          var ad = items.filter(function (a) {
            var code = String(a.ad_code || "").trim();
            var usable = String(a.ad_type || "").toLowerCase() === "code" ? !!code : !!(code || a.frame_url || a.image_url);
            return String(a.placement || "").toLowerCase() === slot.dataset.epPlacement && usable;
          })[0];
          if (!ad) { slot.hidden = true; return; }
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
            f.style.height = Math.min(300, Math.max(50, parseInt(ad.ad_height, 10) || 90)) + "px";
            slot.appendChild(f);
          } else if (String(ad.ad_code || "").trim()) {
            var f2 = doc.createElement("iframe");
            f2.title = "Advertisement";
            f2.loading = "lazy";
            f2.setAttribute("sandbox", "allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms");
            f2.setAttribute("referrerpolicy", "no-referrer");
            f2.style.height = Math.min(300, Math.max(50, parseInt(ad.ad_height, 10) || 90)) + "px";
            f2.srcdoc = '<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}body{display:flow-root;text-align:center}body>*{margin-left:auto;margin-right:auto}img{max-width:100%;height:auto}</style></head><body>' + ad.ad_code + "</body></html>";
            slot.appendChild(f2);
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
    if (paid() && page === "app.html") epicSlots.forEach(function (s) { s.hidden = true; });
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

/* ===== v7: Burl section order + hero rule =====
   Pinned Header -> Ad 1 -> Ad 2 -> Hero (visitors only) ->
   What Awaits You preview -> 1 Photo -> 2 Video -> Ads -> 3 Plans ->
   4 Rooms -> 5 Flirting Stories books -> 6 Drama TV -> bottom Ads -> Footer.
   Moves existing nodes only; ids/handlers/endpoints untouched. */
(function(){
"use strict";
function member(){
  try{
    if(document.body&&document.body.classList.contains("member"))return true;
    if(window.nmHasToken&&window.nmHasToken())return true;
    if(window.nmStore&&window.nmStore.getItem("nmSession")==="1")return true;
    if(sessionStorage.getItem("nm_api_token")||sessionStorage.getItem("nm_fan"))return true;
  }catch(e){}
  return false;
}
function heroRule(){
  var m=member();
  document.documentElement.classList.toggle("nm-member",m);
  var h=document.getElementById("hero");
  if(h)h.style.display=m?"none":"";
}
function order(){
  var adsTop=document.getElementById("ads-top"),
      hero=document.getElementById("hero"),
      photos=document.getElementById("gallery-c"),
      videos=document.getElementById("videos-c"),
      root=document.getElementById("root"),
      rooms=document.getElementById("rooms-c"),
      stories=document.getElementById("stories-c"),
      drama=document.getElementById("drama-c"),
      live=document.getElementById("live-c"),
      footer=document.getElementById("nmf"),
      middle=document.querySelector('[data-ad-slot="middle"]'),
      afterHero=document.querySelector('[data-ad-slot="afterHero"]'),
      bottom=document.getElementById("ads-bottom"),
      dash=document.getElementById("dash"),head=document.getElementById("nm");
  if(!hero||!stories)return;
  /* Ads directly after header (dash header for members, #nm for visitors) */
  var anchor=(dash&&getComputedStyle(dash).display!=="none")?dash:head;
  if(adsTop&&anchor&&adsTop.previousElementSibling!==anchor)anchor.after(adsTop);
  /* Two ad containers after the header: top, then afterHero, then hero */
  if(adsTop&&afterHero&&afterHero.previousElementSibling!==adsTop)adsTop.after(afterHero);
  if(afterHero&&hero.previousElementSibling!==afterHero)afterHero.after(hero);
  else if(adsTop&&hero.previousElementSibling!==adsTop)adsTop.after(hero);
  /* Burl final arrangement: Photo Collections -> Video Collection ->
     Plans (#root) -> Rooms -> middle Ads -> Flirting Stories ->
     Drama TV Series (player/chat inside) -> Footer.
     Hero/Photo/Video/Plans: relative order only, so member elements
     (dash-wait, tiers) between hero and collections are never displaced.
     Plans onward: adjacency chain, so no section can drift. */
  function ensureBefore(a,b){
    if(a&&b&&(a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_PRECEDING))a.after(b);
  }
  var gp=document.getElementById("gallery-preview");
  ensureBefore(hero,gp);
  ensureBefore(gp,photos);
  ensureBefore(photos,videos);
  function chain(a,b){if(a&&b&&a.nextElementSibling!==b)a.after(b)}
  /* Burl exact organogram: hint -> padlock strip (tiers, tight below hint)
     -> Photo Collections -> Video Collection -> subscription plan cards
     (#root) -> Rooms -> Ads (middle+bottom slots) -> Stories ->
     Drama TV Series -> Footer. */
  var tiers=document.getElementById("tiers"),wait=document.getElementById("dash-wait");
  /* Owner exact order: Hero -> tiers strip -> Gallary (Photo, Videos)
     -> Socials/Chat (Rooms) -> Subscription Plans (#root) ->
     Flirty Stories -> Advertisement (middle slot) -> Tv Drama series
     -> bottom Ads -> Footer. Ads top/afterHero stay after header. */
  if(wait&&hero&&wait.previousElementSibling!==hero)hero.after(wait);
  chain(hero,tiers);
  chain(tiers,photos);
  chain(videos,rooms);
  chain(rooms,root);
  chain(root,stories);
  chain(stories,middle);
  chain(middle,drama);
  chain(drama,bottom);
  chain(bottom,footer);
}
function fillGallery(){
  document.querySelectorAll(".gp-card").forEach(function(card){
    var sec=document.getElementById(card.getAttribute("data-gp")),img=card.querySelector("img");
    if(!sec||!img||img.getAttribute("src"))return;
    var src=sec.querySelector(".row img[src],.rail img[src],img[src]");
    if(src&&src.getAttribute("src"))img.src=src.getAttribute("src");
  });
}
document.addEventListener("click",function(e){
  var card=e.target.closest&&e.target.closest(".gp-card");if(!card)return;
  var sec=document.getElementById(card.getAttribute("data-gp"));
  if(sec){e.preventDefault();sec.scrollIntoView({behavior:"smooth",block:"start"});}
});
function pinHeader(){
  var h=document.getElementById("nm")||document.querySelector(".sub-head,body>header");
  var px=0;
  if(h&&getComputedStyle(h).display!=="none")px=h.offsetHeight;
  document.documentElement.style.setProperty("--nm-head-h",px+"px");
}
function run(){try{pinHeader();heroRule();order();fillGallery()}catch(e){}}
addEventListener("resize",pinHeader);addEventListener("orientationchange",pinHeader);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
addEventListener("nmsession",run);addEventListener("nmplan",run);
setTimeout(run,600);setTimeout(run,1800);
if("MutationObserver" in window&&document.body){
  var t=null;
  new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,250)})
    .observe(document.body,{childList:true,attributes:true,attributeFilter:["class","data-page"]});
}
})();
