(function () {
  var i = document.documentElement,
    o = "img,video,canvas,.hero-pic,.meli-protect";
  ["contextmenu", "dragstart"].forEach(function (t) {
    document.addEventListener(
      t,
      function (n) {
        n.target.closest && n.target.closest(o) && n.preventDefault();
      },
      !0,
    );
  });
  function e(t) {
    (i.classList.toggle("nm-hide", t),
      t &&
        document.querySelectorAll("video").forEach(function (n) {
          n.pause();
        }));
  }
  (document.addEventListener("visibilitychange", function () {
    e(document.hidden);
  }),
    window.addEventListener("blur", function () {
      setTimeout(function () {
        document.hasFocus() || e(!0);
      }, 150);
    }),
    window.addEventListener("focus", function () {
      e(!1);
    }),
    document.addEventListener(
      "pointerdown",
      function () {
        e(!1);
      },
      !0,
    ),
    document.addEventListener("keyup", function (t) {
      t.key === "PrintScreen" &&
        (e(!0),
        navigator.clipboard && navigator.clipboard.writeText("").catch(function () {}),
        setTimeout(function () {
          e(!1);
        }, 1500));
    }));
})();
