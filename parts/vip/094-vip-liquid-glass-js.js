(function () {
  const w = document.documentElement,
    h = () => w.dataset.tier === "vip",
    l = (e, t) => e + Math.random() * (t - e);
  function f(e, t, n, i) {
    const o = document.createElement("span");
    o.className = "nm-drops";
    for (let p = 0; p < t; p++) {
      const m = document.createElement("i"),
        d = l(n, i);
      ((m.style.cssText = `width:${d}px;height:${d}px;left:${l(4, 92)}%;top:${l(6, 78)}%;--t:${l(5, 10)}s;--d:${-l(0, 9)}s;--sx:${l(-2, 2)}px;--sy:${l(8, 20)}px`),
        o.appendChild(m));
    }
    (e.appendChild(o), (e.dataset.d = 1));
  }
  let u = 0;
  function x() {
    ((u = 0),
      h() &&
        (document.querySelectorAll(".ph-orb:not([data-d])").forEach((e) => f(e, 5, 3, 8)),
        document
          .querySelectorAll("header.top.member-pinned .idc:not([data-d])")
          .forEach((e) => f(e, 10, 4, 13))));
  }
  (new MutationObserver(() => {
    u || (u = requestAnimationFrame(x));
  }).observe(document.body, { childList: !0, subtree: !0 }),
    x());
  const _ =
      ".nav button,header.top.member-pinned .idc,.btn,.hbtn,.ib,.cm-ic,.cm-chip,.cm-send,.c9-action,.room-toggle,.room-arrows button,.token-option,.vd-all,.dsh-all,.pd-all,.h-sec button,.vd-sh-a button",
    L = ".nav button,.idc",
    y = (e, t, n) => Math.max(t, Math.min(n, e)),
    b = (e, t) => Math.sign(e) * t * (1 - Math.exp(-Math.abs(e) / t));
  function v(e, t) {
    e.style.transform = `perspective(520px) translate3d(${t.x}px,${t.y}px,0) rotateX(${t.rx}deg) rotateY(${t.ry}deg) scale(${1 + t.s})`;
  }
  let r = null;
  addEventListener(
    "pointerdown",
    (e) => {
      if (!h() || e.button > 0) return;
      const t = e.target.closest && e.target.closest(_);
      if (!t) return;
      t.__raf && (cancelAnimationFrame(t.__raf), (t.__raf = 0));
      const n = t.getBoundingClientRect(),
        i = t.matches(L);
      ((r = {
        el: t,
        id: e.pointerId,
        x0: e.clientX,
        y0: e.clientY,
        r: n,
        big: i,
        moved: !1,
        st: { x: 0, y: 0, rx: 0, ry: 0, s: 0 },
      }),
        (t.style.willChange = "transform"),
        (t.style.transition = "transform .14s cubic-bezier(.2,.8,.3,1)"),
        g(e),
        setTimeout(() => {
          r && r.el === t && (t.style.transition = "none");
        }, 150));
    },
    { passive: !0 },
  );
  function g(e) {
    const t = r,
      n = t.r,
      i = t.big ? 28 : 9,
      o = e.clientX - t.x0,
      p = e.clientY - t.y0;
    Math.hypot(o, p) > 8 && (t.moved = !0);
    const m = y((t.x0 - (n.left + n.width / 2)) / (n.width / 2), -1, 1),
      d = y((t.y0 - (n.top + n.height / 2)) / (n.height / 2), -1, 1),
      s = b(o, i),
      a = b(p, i);
    ((t.st = {
      x: +s.toFixed(2),
      y: +a.toFixed(2),
      rx: +(-d * 7 - (a / i) * 10).toFixed(2),
      ry: +(m * 7 + (s / i) * 10).toFixed(2),
      s: -(t.big ? 0.08 : 0.06) - Math.min(Math.hypot(s, a) / i, 1) * 0.03,
    }),
      v(t.el, t.st));
  }
  addEventListener(
    "pointermove",
    (e) => {
      r && e.pointerId === r.id && g(e);
    },
    { passive: !0 },
  );
  function M(e) {
    if (!r || (e && e.pointerId !== r.id)) return;
    const { el: t, st: n, moved: i } = r;
    if (((r = null), i)) {
      const s = (a) => {
        (a.stopPropagation(), a.preventDefault());
      };
      (addEventListener("click", s, !0), setTimeout(() => removeEventListener("click", s, !0), 60));
    }
    const o = { x: 0, y: 0, rx: 0, ry: 0, s: 0 };
    for (const s in o) o[s] = 0;
    o.s = 0.5;
    const p = 170,
      m = 10;
    let d = performance.now();
    ((t.style.transition = "none"),
      (function s(a) {
        const $ = Math.min(0.032, (a - d) / 1e3);
        d = a;
        let E = 0;
        for (const c in n)
          ((o[c] += (-p * n[c] - m * o[c]) * $),
            (n[c] += o[c] * $),
            (E +=
              Math.abs(n[c]) * (c === "s" ? 100 : 1) + Math.abs(o[c]) * (c === "s" ? 20 : 0.1)));
        (v(t, n),
          E > 0.06
            ? (t.__raf = requestAnimationFrame(s))
            : ((t.style.transform = ""), (t.style.willChange = ""), (t.__raf = 0)));
      })(d));
  }
  (addEventListener("pointerup", M), addEventListener("pointercancel", M));
})();
