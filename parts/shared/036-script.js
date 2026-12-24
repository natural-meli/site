((window.MELI_CATEGORIES = {
  photo: [
    {
      id: "lifestyle",
      name: "Lifestyle / Daily Life",
      desc: "Outfits, selfies, gym, pool, travel",
    },
    { id: "photoshoot", name: "Photoshoots", desc: "Professional themed sets" },
    { id: "bts", name: "Behind The Scenes", desc: "Getting ready, raw, unedited" },
    { id: "exclusive", name: "Exclusive Sets", desc: "Not on Instagram / Twitter" },
    { id: "archive", name: "Throwback / Archive", desc: "Old sets fans missed" },
  ],
  video: [
    { id: "vlog", name: "Vlogs / Talk", desc: "Q&A, storytime, day in my life" },
    { id: "tease", name: "Tease / Short Clips", desc: "1-3 min previews" },
    { id: "full", name: "Full Videos", desc: "5-20 min full content" },
    { id: "bts", name: "Behind The Scenes", desc: "Filming BTS, funny moments" },
    { id: "custom", name: "Custom / Requested", desc: "Fan requested videos" },
    { id: "live-replay", name: "Live Replays", desc: "Saved lives for VIP+" },
  ],
}),
  (window.MELI_TIERS = {
    free: { label: "Free / Latest", unlock: "Preview only" },
    premium: { label: "Premium", unlock: "All Photo + Full Videos in HD" },
    vip: { label: "VIP", unlock: "Premium + VIP Exclusives + Monthly Live" },
    vip: { label: "VIP", unlock: "Premium + VIP exclusives and priority access" },
  }),
  (function () {
    var g = window.MELI_CATEGORIES,
      A = {
        photo: {
          lifestyle: ["Outfit", "Selfies", "Gym", "Pool", "Travel"],
          photoshoot: ["Professional themed sets"],
          bts: ["Getting ready", "Raw", "Unedited"],
          exclusive: ["Not on Instagram", "Not on Twitter"],
          archive: ["Old sets fans missed"],
        },
        video: {
          vlog: ["Q&A", "Storytime", "Day in my life"],
          tease: ["1-3 min previews"],
          full: ["5-20 min full content"],
          bts: ["Filming BTS", "Funny moments"],
          custom: ["Fan requested videos"],
          "live-replay": ["Saved lives for VIP+"],
        },
      },
      x = { photo: "gallery", video: "video" },
      C = { photo: "A look inside", video: "What you get" };
    function m(e) {
      return String(e).replace(/[&<>"]/g, function (t) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[t];
      });
    }
    function O(e, t) {
      return (
        (A[e] && A[e][t.id]) ||
        String(t.desc || "")
          .split(/,\s*/)
          .filter(Boolean)
      );
    }
    function M() {
      return document.documentElement.classList.contains("nm-pub");
    }
    function P(e, t, n) {
      var i = M() ? ' data-go="register"' : "";
      return O(e, t)
        .map(function (a) {
          return (
            '<button type="button" class="' +
            n +
            '"' +
            i +
            '><span class="md-t">' +
            x[e] +
            '</span><span class="md-d">&mdash;</span><span class="md-n">' +
            m(a) +
            "</span></button>"
          );
        })
        .join("");
    }
    var p = null,
      d = null;
    function o() {
      (p && p.remove(),
        d && (d.setAttribute("aria-expanded", "false"), d.classList.remove("open")),
        (p = null),
        (d = null));
    }
    function q(e, t, n) {
      o();
      var i = document.createElement("div");
      ((i.className = "meli-drop"),
        i.setAttribute("role", "menu"),
        (i.innerHTML = '<div class="md-h">' + m(t.name) + "</div>" + P(n, t, "md-o")),
        document.body.appendChild(i));
      var a = e.getBoundingClientRect(),
        c = document.documentElement.clientWidth,
        h = window.innerHeight,
        y = i.offsetWidth,
        s = i.offsetHeight,
        u = Math.min(Math.max(8, a.left), Math.max(8, c - y - 8)),
        r = a.bottom + 8;
      (r + s > h - 8 && a.top - s - 8 > 8 && (r = a.top - s - 8),
        (i.style.left = u + "px"),
        (i.style.top = r + "px"),
        e.setAttribute("aria-expanded", "true"),
        e.classList.add("open"),
        (p = i),
        (d = e),
        i.addEventListener("click", function (w) {
          w.target.closest(".md-o") && o();
        }));
    }
    (document.addEventListener(
      "click",
      function (e) {
        p && !e.target.closest(".meli-drop") && !e.target.closest(".meli-cat") && o();
      },
      !0,
    ),
      window.addEventListener("scroll", o, { passive: !0 }),
      window.addEventListener("resize", o));
    var l = null,
      f = !1;
    function v() {
      (l && (l.remove(), (l = null)), document.documentElement.classList.remove("meli-cat-open"));
    }
    function b() {
      if (history.state && history.state.nmCat) {
        ((f = !0), v());
        try {
          history.back();
        } catch {
          f = !1;
        }
      } else v();
    }
    function B(e) {
      if (!l) {
        o();
        var t = document.createElement("div");
        ((t.id = "melicatpage"),
          (t.className = "mcp"),
          t.setAttribute("role", "dialog"),
          t.setAttribute("aria-modal", "true"),
          t.setAttribute("aria-label", "All categories"),
          (t.innerHTML =
            '<div class="mcp-bar"><button type="button" class="mcp-back" aria-label="Back">&lsaquo;</button><div class="mcp-ttl"><h2>All categories</h2><small>' +
            m(C[e]) +
            '</small></div></div><div class="mcp-body">' +
            (g[e] || [])
              .map(function (i) {
                return (
                  '<section class="mcp-sec"><h3>' +
                  m(i.name) +
                  '</h3><div class="mcp-list">' +
                  P(e, i, "mcp-row") +
                  "</div></section>"
                );
              })
              .join("") +
            "</div>"),
          document.body.appendChild(t),
          (l = t),
          document.documentElement.classList.add("meli-cat-open"),
          (t.scrollTop = 0));
        var n = "landing";
        try {
          n = S.page || "landing";
        } catch {}
        try {
          (history.replaceState(
            Object.assign({}, history.state || {}, { nmPage: n, nmY: window.scrollY || 0 }),
            "",
            location.href,
          ),
            history.pushState(
              { nmPage: n, nmY: window.scrollY || 0, nmCat: 1 },
              "",
              location.href,
            ));
        } catch {}
        (t.querySelector(".mcp-back").addEventListener("click", b),
          t.addEventListener("click", function (i) {
            var a = i.target.closest(".mcp-row");
            a && (a.hasAttribute("data-go") ? v() : b());
          }),
          t.querySelector(".mcp-back").focus());
      }
    }
    (window.addEventListener(
      "popstate",
      function (e) {
        if (l) {
          (v(), e.stopImmediatePropagation());
          return;
        }
        f && ((f = !1), e.stopImmediatePropagation());
      },
      !0,
    ),
      document.addEventListener("keydown", function (e) {
        e.key === "Escape" && (l ? b() : o());
      }));
    function F(e, t) {
      e.querySelectorAll(".post, .tile, .card").forEach(function (n) {
        var i = (n.dataset.category || n.textContent || "").toLowerCase();
        n.style.display =
          t === "all" || i.indexOf(t) > -1 || n.dataset.category === t ? "" : "none";
      });
    }
    function V(e) {
      var t = document.getElementById("app");
      t &&
        t.querySelectorAll(".mgrid,.slider,.grid2").forEach(function (n, i) {
          if (!(!e && !n.closest("main.pub"))) {
            var a = n.previousElementSibling;
            if (!(a && a.hasAttribute("data-meli-cats"))) {
              var c = i === 0 ? "photo" : "video";
              if (n.closest("main.pub")) {
                var h = ((a && a.textContent) || "").toLowerCase();
                if (h.indexOf("look inside") > -1) c = "photo";
                else if (h.indexOf("what you get") > -1) c = "video";
                else return;
              }
              var y = g[c] || g.photo,
                s = document.createElement("div");
              (s.setAttribute("data-meli-cats", "1"),
                (s.innerHTML =
                  '<div class="meli-cats"><button type="button" class="meli-cat on" data-cat="all" aria-haspopup="dialog">All categories</button>' +
                  y
                    .map(function (u) {
                      return (
                        '<button type="button" class="meli-cat mc-has" data-cat="' +
                        u.id +
                        '" aria-haspopup="menu" aria-expanded="false">' +
                        m(u.name) +
                        "</button>"
                      );
                    })
                    .join("") +
                  "</div>"),
                n.parentNode.insertBefore(s, n),
                s.querySelector(".meli-cats").addEventListener("scroll", o, { passive: !0 }),
                s.addEventListener("click", function (u) {
                  var r = u.target.closest(".meli-cat");
                  if (r) {
                    var w = d === r;
                    (s.querySelectorAll(".meli-cat").forEach(function (L) {
                      L.classList.remove("on");
                    }),
                      r.classList.add("on"));
                    var E = r.dataset.cat;
                    if ((F(n, E), E === "all")) {
                      (o(), B(c));
                      return;
                    }
                    if (w) {
                      o();
                      return;
                    }
                    var I = y.filter(function (L) {
                      return L.id === E;
                    })[0];
                    I && q(r, I, c);
                  }
                }));
            }
          }
        });
    }
    var T = !0;
    function k() {
      (V(T), (T = !1));
    }
    (document.addEventListener("DOMContentLoaded", function () {
      k();
      var e = document.getElementById("app");
      e && new MutationObserver(k).observe(e, { childList: !0 });
    }),
      document.readyState);
  })());
