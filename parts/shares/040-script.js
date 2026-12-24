(function () {
  const r = (t, e) => {
    !t ||
      !t.classList ||
      e
        .trim()
        .split(/\s+/)
        .forEach((o) => t.classList.add(o));
  };
  function l(t) {
    !t ||
      t.nodeType !== 1 ||
      (r(document.documentElement, "!tw-overflow-x-hidden"),
      r(document.body, "!tw-overflow-x-hidden !tw-w-full"),
      t
        .querySelectorAll(".btn,.hbtn,.pill,.like,.ib,.room-arrows button,.seg button")
        .forEach((e) => {
          r(e, "!tw-border !tw-border-white/20");
        }),
      t.querySelectorAll("input,select,textarea,.send input,.c9-input").forEach((e) => {
        r(e, "!tw-rounded-xl");
      }),
      t.querySelectorAll(".mgrid").forEach((e) => {
        (r(
          e,
          "!tw-flex !tw-flex-nowrap !tw-overflow-x-auto !tw-overflow-y-hidden !tw-snap-x !tw-snap-mandatory !tw-scroll-smooth !tw-overscroll-x-contain !tw-pb-4 !tw-max-w-full",
        ),
          (e.style.webkitOverflowScrolling = "touch"),
          (e.style.scrollbarWidth = "none"),
          e.querySelectorAll(":scope > *").forEach((o) => {
            (r(o, "!tw-flex-none !tw-snap-start"),
              (o.style.width = "min(78%, 290px)"),
              (o.style.maxWidth = "290px"));
          }));
      }),
      t.querySelectorAll(".slider,.room-track,.pills").forEach((e) => {
        (r(e, "!tw-max-w-full !tw-overscroll-x-contain !tw-scroll-smooth"),
          (e.style.webkitOverflowScrolling = "touch"),
          (e.style.scrollbarWidth = "none"));
      }),
      t.querySelectorAll(".slider > *, .room-track > *, .pills > *").forEach((e) => {
        r(e, "!tw-snap-start");
      }),
      t
        .querySelectorAll(".wrap,main,header,footer,.card,.sheet,.rank-page,.token-page")
        .forEach((e) => {
          r(e, "!tw-min-w-0 !tw-max-w-full");
        }),
      t.querySelectorAll("img,video,iframe").forEach((e) => {
        r(e, "!tw-max-w-full");
      }),
      t.querySelectorAll("p,b,strong,small,span,a,button,label").forEach((e) => {
        r(e, "!tw-break-words");
      }));
  }
  const n = () => {
    (l(document.body),
      new MutationObserver((e) => {
        for (const o of e)
          o.addedNodes.forEach((a) => {
            a.nodeType === 1 && l(a);
          });
      }).observe(document.body, { childList: !0, subtree: !0 }));
  };
  document.readyState === "loading"
    ? document.addEventListener("DOMContentLoaded", n, { once: !0 })
    : n();
})();
