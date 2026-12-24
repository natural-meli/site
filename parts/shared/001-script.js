((window.nmBlocked = function () {
  try {
    if (localStorage.getItem("nm_age_blocked") === "yes") return !0;
  } catch {}
  try {
    if (sessionStorage.getItem("nm_age_blocked") === "yes") return !0;
  } catch {}
  return /(?:^|;\s*)nm_age_blocked=yes/.test(document.cookie);
}),
  (window.nmBlock = function () {
    try {
      (localStorage.setItem("nm_age_blocked", "yes"), localStorage.removeItem("nm_age_confirmed"));
    } catch {}
    try {
      (sessionStorage.setItem("nm_age_blocked", "yes"),
        sessionStorage.removeItem("nm_age_confirmed"));
    } catch {}
    try {
      ((document.cookie = "nm_age_blocked=yes; max-age=31536000; path=/; SameSite=Lax"),
        (document.cookie = "nm_age_confirmed=; max-age=0; path=/"));
    } catch {}
  }),
  window.nmBlocked() && !/exit(\.html)?$/.test(location.pathname) && location.replace("exit.html"),
  addEventListener("pageshow", function (e) {
    e.persisted && window.nmBlocked() && location.replace("exit.html");
  }),
  (window.nmAgeOk = function () {
    if (window.nmBlocked()) return !1;
    try {
      if (localStorage.getItem("nm_age_confirmed") === "yes") return !0;
    } catch {}
    try {
      if (sessionStorage.getItem("nm_age_confirmed") === "yes") return !0;
    } catch {}
    return /(?:^|;\s*)nm_age_confirmed=yes/.test(document.cookie);
  }),
  (window.nmAgeSet = function () {
    if (!window.nmBlocked()) {
      try {
        localStorage.setItem("nm_age_confirmed", "yes");
      } catch {}
      try {
        sessionStorage.setItem("nm_age_confirmed", "yes");
      } catch {}
      try {
        document.cookie = "nm_age_confirmed=yes; max-age=31536000; path=/; SameSite=Lax";
      } catch {}
    }
  }),
  (window.nmNext = function () {
    return "index.html";
  }),
  (window.nmGate = function () {
    if (!window.nmAgeOk()) {
      var e = location.pathname.split("/").pop() || "index.html";
      location.replace("consent.html");
    }
  }),
  (function () {
    var e = {
        home: "index.html",
        consent: "consent.html",
        login: "app.html?start=login",
        register: "app.html?start=register",
        terms: "app.html?start=terms",
        privacy: "app.html?start=privacy",
      },
      n = new URLSearchParams(location.search);
    (n.get("start") && (window.NM_START = n.get("start")),
      window.addEventListener("message", function (a) {
        var t = a.data || {};
        (t.type === "natural-meli-navigate" && e[t.page] && (location.href = e[t.page]),
          t.type === "natural-meli-age-confirmed" &&
            (window.nmAgeSet(),
            /consent(\.html)?$/.test(location.pathname) && (location.href = window.nmNext())),
          t.type === "natural-meli-leave" && (window.nmBlock(), location.replace("exit.html")));
      }));
    var o = location.pathname.split("/").pop();
    /consent(\.html)?$/.test(location.pathname) || window.nmGate();
  })());
