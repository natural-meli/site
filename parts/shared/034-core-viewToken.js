function viewToken(e) {
  return `<main><div class="wrap token-page">${banners(e)}<button class="btn line sm" data-go="home" style="justify-self:start">${I("back", 14)} Dashboard</button><div class="rank-hero"><div class="eyebrow">Fan token wallet</div><h2 style="font-size:28px;margin:5px 0">Your token balance</h2><div style="font:800 42px var(--serif);color:var(--acct)">${nf(tokens(e))} <small style="font:700 15px var(--sans)">TK</small></div><p class="mut">Use tokens for eligible premium features and content.</p></div><div class="card"><h3 style="font-size:21px;margin-bottom:6px">Buy tokens</h3><p class="mut" style="font-size:13px;margin-bottom:14px">Choose a package or enter a custom amount. 1 token = $${tokenRate().toFixed(2)} (10 tokens = $${(tokenRate() * 10).toFixed(2)}).</p><div class="token-options">${TOKEN_PACKS.map((t) => `<button class="token-option" data-act="tokenpick" data-n="${t}"><b>${nf(t)} TK</b><small>≈ $${tokenPrice(t).toFixed(2)}</small></button>`).join("")}</div><div class="fr" style="margin-top:14px"><label for="customTokens">Enter token amount</label><input id="customTokens" type="number" min="1" step="1" placeholder="e.g. 750"></div><div class="token-quote" style="margin-top:12px"><div id="tokenCalc" class="mut">Select a package or enter an amount to calculate.</div><div id="tokenStatement" style="font-weight:800;margin-top:7px"></div><button id="tokenContinue" class="btn gold full" style="margin-top:12px" data-act="tokenpay" disabled>Continue to payment options</button></div></div><div class="card"><b>How token purchase works</b><p class="mut" style="font-size:13px;margin-top:5px">Choose an amount, review its estimated dollar value, then select a payment option. Tokens are credited after payment review and approval.</p></div></div></main>`;
}
function viewUnlocks(e) {
  const t = unlockedItems(e);
  return `<main><div class="wrap">${banners(e)}<button class="btn line sm" data-go="home" style="margin-bottom:12px">${I("back", 14)} Dashboard</button><div class="h-sec" style="margin-top:0"><h2>Unlocked content</h2><span class="chip g">${t.length} items</span></div><p class="mut" style="margin-bottom:14px">All content currently available to your fan account.</p>${t.length ? `<div class="mgrid">${t.map((a) => mediaTile(a, e)).join("")}</div>` : '<div class="emp">No content has been unlocked yet. Subscribe or unlock content to see it here.</div>'}</div></main>`;
}
function viewProfile(e) {
  const t = [
    ["Fan ID", e.fid],
    ["Full name", e.name],
    ["Username", "@" + e.username],
    ["Email", e.email],
    ["Phone", e.phone],
    ["Location", (e.state ? e.state + ", " : "") + (e.country || "United States")],
    ["Member since", e.joined],
    ["Level", RANKS[e.rank].name],
  ];
  return `<main><div class="wrap">${banners(e)}<div class="card" style="text-align:center">${avatar(e, 76)}<h2 style="font-size:26px;margin-top:10px">${esc(e.name)}</h2><div style="margin-top:8px">${rb(e)}</div></div>
  ${badgeShowcase(e)}
  ${profileEditor(e)}
  <div class="h-sec"><h2>My details</h2></div><div class="card dl">${t.map((a) => `<div><span>${a[0]}</span><b>${esc(a[1])}</b></div>`).join("")}</div>
  <div class="h-sec"><h2>Unlocked</h2><button data-go="unlocks">View all</button></div><div class="card"><b>${unlockedCount(e)} content items available</b><p class="mut" style="font-size:13px;margin-top:4px">${
    acc(e).length
      ? acc(e)
          .map((a) => `<span class="chip g" style="margin:3px">${esc(a)}</span>`)
          .join("")
      : "No individual purchases yet."
  }</p><button class="btn line sm" data-go="unlocks" style="margin-top:10px">Open unlocked content</button></div>
  <div class="h-sec"><h2>Help</h2></div><div class="stack"><button class="btn line full" data-act="legal" data-k="faq">${I("msg", 18)} FAQ</button><button class="btn line full" data-act="legal" data-k="rules">${I("shield", 18)} Community rules</button><button class="btn line full" data-act="legal" data-k="terms">Terms & Conditions</button><button class="btn line full" data-act="legal" data-k="privacy">Privacy Policy</button><button class="btn line full" data-act="legal" data-k="s2257">18 U.S.C. § 2257</button><button class="btn line full" data-act="legal" data-k="dmca">DMCA</button></div>
  <div class="h-sec"><h2>Account</h2></div><div class="stack"><button class="btn line full" data-act="logout">${I("logout", 18)} Log out</button></div></div></main>`;
}
const NM_VIEW_KEY = "nm_view_state_v1";
let NM_RESTORING_VIEW = !0,
  NM_RESTORE_VIEW = null;
function nmReadView() {
  try {
    const e = JSON.parse(sessionStorage.getItem(NM_VIEW_KEY) || "null");
    return e && typeof e == "object" ? e : null;
  } catch {
    return null;
  }
}
function nmWriteView(e) {
  if (!NM_RESTORING_VIEW)
    try {
      const t = nmReadView() || {},
        a = Object.assign(
          t,
          {
            page: S.page,
            sec: S.sec || "home",
            feat: S.feat || null,
            list: S.list || null,
            tab: S.tab || "pub",
            y: Math.max(0, window.scrollY || document.documentElement.scrollTop || 0),
            savedAt: Date.now(),
          },
          e || {},
        );
      sessionStorage.setItem(NM_VIEW_KEY, JSON.stringify(a));
    } catch {}
}
function nmRestoreView() {
  const e = nmReadView();
  if (!e) return;
  ([
    "landing",
    "login",
    "register",
    "gjoin",
    "home",
    "live",
    "explore",
    "features",
    "feat",
    "all",
    "wallet",
    "messages",
    "profile",
    "regular",
    "favorites",
    "rewards",
    "token",
    "unlocks",
    "room",
    "rooms",
    "cloud9",
    "cloud9inside",
  ].includes(e.page) && (S.page = e.page),
    e.sec && (S.sec = e.sec),
    e.feat && (S.feat = e.feat),
    e.list && (S.list = e.list),
    e.tab && (S.tab = e.tab),
    (NM_RESTORE_VIEW = e));
}
function nmReapplyView(e) {
  if (!e || !e.page) return;
  const t = ["landing", "login", "register", "gjoin"],
    a = [
      "home",
      "live",
      "explore",
      "features",
      "feat",
      "all",
      "wallet",
      "messages",
      "profile",
      "regular",
      "favorites",
      "rewards",
      "token",
      "unlocks",
      "room",
      "rooms",
      "cloud9",
      "cloud9inside",
    ];
  if (!!(S.fanId && me())) {
    if (!a.includes(e.page)) return;
  } else if ((!S.fanId && !t.includes(S.page) && render(), !t.includes(e.page))) return;
  (S.page === e.page && (!e.sec || S.sec === e.sec)) ||
    ((S.page = e.page),
    e.sec && (S.sec = e.sec),
    e.feat && (S.feat = e.feat),
    e.list && (S.list = e.list),
    e.tab && (S.tab = e.tab),
    render(!0));
}
function nmRestoreScroll(e) {
  if (((e = +e), !Number.isFinite(e) || e <= 0)) return;
  let t = 0,
    a = !1;
  const s = () => {
    a = !0;
  };
  ["wheel", "touchstart", "keydown", "mousedown"].forEach((i) =>
    window.addEventListener(i, s, { once: !0, passive: !0 }),
  );
  const n = () => {
    a ||
      t++ > 14 ||
      (Math.abs((window.scrollY || 0) - e) > 2 && window.scrollTo(0, e), setTimeout(n, 120));
  };
  n();
}
function nmFinishRestore(e) {
  const t = NM_RESTORE_VIEW;
  Promise.race([Promise.resolve(e).catch(() => {}), new Promise((s) => setTimeout(s, 4e3))]).then(
    () =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          try {
            nmReapplyView(t);
          } catch {}
          (t && nmRestoreScroll(t.y), (NM_RESTORING_VIEW = !1), nmWriteView());
        }),
      ),
  );
}
let nmScrollSaveTimer = 0;
(window.addEventListener(
  "scroll",
  () => {
    NM_RESTORING_VIEW ||
      (clearTimeout(nmScrollSaveTimer), (nmScrollSaveTimer = setTimeout(() => nmWriteView(), 180)));
  },
  { passive: !0 },
),
  window.addEventListener("pagehide", () => nmWriteView()),
  window.addEventListener("beforeunload", () => nmWriteView()));
const NAVST = [];
let NAVLAST = null,
  NAV_BACKING = !1;
const NAV_KEEP = ["sec", "feat", "list", "tab", "room"];
function nmTrack(e) {
  if (!S.fanId) {
    ((NAVST.length = 0), (NAVLAST = null));
    return;
  }
  const t = { page: S.page };
  (NAV_KEEP.forEach((s) => {
    t[s] = S[s];
  }),
    S.page === "home"
      ? (NAVST.length = 0)
      : NAVLAST &&
        NAVLAST.page !== t.page &&
        !NAV_BACKING &&
        ((NAVLAST.y = e), NAVST.push(NAVLAST), NAVST.length > 40 && NAVST.shift()));
  const a = NAVLAST && NAVLAST.page === t.page;
  ((NAVLAST = t), nmSaveView(Object.assign({}, t, { y: a ? e : 0 })));
}
function render(e) {
  const t = window.scrollY;
  (nmTrack(t), load(), applyTheme(), applyCmsExperience());
  const a = $("#app"),
    s = S.fanId ? me() : null;
  if (S.fanId && !s) {
    S.fanId = null;
    try {
      sessionStorage.removeItem(SESSION);
    } catch {}
    ((S.page = "login"), setTimeout(() => toast(FAN_MSG.invalid), 50));
  } else if (s && s.suspended) {
    S.fanId = null;
    try {
      sessionStorage.removeItem(SESSION);
    } catch {}
    ((S.page = "login"), setTimeout(() => toast(FAN_MSG.suspended), 50));
  }
  let n = S.fanId ? me() : null;
  if (
    (n && (track(n), (n = me()), (lastRaw = readRaw())),
    nmSetTier(n),
    S.page === "register" && (window.NM_FLAGS || {}).signups === !1)
  ) {
    ((a.innerHTML =
      '<main class="pub"><div class="wrap"><div class="authbox card"><h2>Registration is closed</h2><p class="mut">New member registration is temporarily unavailable.</p><button class="btn line full" data-go="login">Back to sign in</button></div></div></main>'),
      document.documentElement.classList.add("nm-pub"),
      chatWidget(!1));
    return;
  }
  if ((window.NM_FLAGS || {}).maintenance) {
    ((a.innerHTML =
      '<main class="pub"><div class="wrap"><div class="card" style="margin:15vh auto;text-align:center;max-width:520px"><h2>We will be back shortly</h2><p class="mut" style="margin-top:8px">The site is temporarily unavailable while the management team carries out maintenance.</p></div></div></main>'),
      document.documentElement.classList.add("nm-pub"),
      chatWidget(!1));
    return;
  }
  if (n) {
    const o = DB.wallet.filter(
      (r) =>
        r.fanId === n.id &&
        r.kind === "cloud9-key" &&
        r.status === "declined" &&
        !r.tokenRefunded &&
        Number(r.tokenDeducted) > 0,
    );
    o.length &&
      mutate((r) => {
        const l = r.fans.find((c) => c.id === n.id);
        if (l) {
          l.access = l.access || [];
          for (const c of o)
            (l.access.push(Number(c.tokenDeducted) + " tokens"),
              (c.tokenRefunded = !0),
              (c.refundDate = Date.now()));
        }
      });
  }
  if (!n)
    (["login", "register", "verify"].includes(S.page) || (S.page = "login"),
      (a.dataset.authPage === S.page && a.querySelector("main.gl-solo")) ||
        ((a.innerHTML =
          S.page === "login"
            ? viewLogin()
            : S.page === "register"
              ? viewRegister()
              : S.page === "verify"
                ? viewVerifyEmail()
                : viewLogin()),
        (a.dataset.authPage = S.page),
        initGoogle(),
        initCaptcha()));
  else {
    ((a.dataset.authPage = ""),
      ["landing", "login", "register", "verify"].includes(S.page) && (S.page = "home"));
    const o =
        {
          home: viewDashboard,
          live: nmViewLive,
          explore: viewExplore,
          features: viewFeatures,
          feat: viewFeat,
          all: viewAll,
          wallet: viewWallet,
          messages: viewMessages,
          profile: viewProfile,
          regular: viewRegular,
          favorites: viewFavorites,
          rewards: viewRewards,
          token: viewToken,
          unlocks: viewUnlocks,
          room: viewRoom,
          rooms: viewRooms,
          cloud9: viewCloud9,
          cloud9inside: viewCloud9Inside,
        }[S.page] || viewHome,
      r = S.page !== "home";
    if (
      ((a.innerHTML = r ? standaloneBar(n) + o(n) : topMember(n) + o(n) + navBar(n)),
      nmTierIcons(n),
      r || nmDashMount(n),
      document.documentElement.classList.toggle("nm-standalone", r),
      document.documentElement.classList.toggle("nm-chatpage", S.page === "messages"),
      S.page === "messages")
    ) {
      try {
        nmChatMarkRead();
      } catch {}
      const l = $("#chat");
      l &&
        ((l.scrollTop = l.scrollHeight),
        requestAnimationFrame(() => {
          l.scrollTop = l.scrollHeight;
        }));
    }
  }
  const i =
    !n &&
    (S.page === "login" || S.page === "register" || S.page === "gjoin" || S.page === "verify");
  (document.documentElement.classList.toggle("nm-solo", i),
    document.documentElement.classList.toggle("nm-pub", !n),
    n ||
      (document.documentElement.classList.remove("nm-standalone"),
      document.documentElement.classList.remove("nm-chatpage")),
    n && void 0,
    closePop(),
    chatWidget(!n && !i),
    window.scrollTo(0, e ? t : 0),
    NM_RESTORING_VIEW || nmWriteView({ page: S.page, y: e ? t : 0 }),
    lpHead());
}
const MSG_KEEP = ["sec", "feat", "list", "tab", "room"];
function openChat() {
  S.page !== "messages" && (closeModal(), go("messages"));
}
function closeChat() {
  if (S.page !== "messages") return;
  const e = S.msgReturn || { page: "home", y: 0 };
  ((S.msgReturn = null),
    MSG_KEEP.forEach((s) => {
      s in e && (S[s] = e[s]);
    }));
  const t = e.page && e.page !== "messages" ? e.page : "home",
    a = Math.max(0, +e.y || 0);
  try {
    history.replaceState({ nmPage: t, nmY: a }, "", location.href);
  } catch {}
  ((S.page = t),
    render(!0),
    requestAnimationFrame(() => window.scrollTo(0, a)),
    nmWriteView({ page: S.page, y: a }));
}
function go(e) {
  if ((e === "register" && (S.glOpen = !1), e === "landing")) {
    try {
      parent.postMessage({ type: "natural-meli-navigate", page: "home" }, "*");
    } catch {}
    return;
  }
  if (e !== S.page) {
    if (e === "messages" && S.page !== "messages") {
      const t = { page: S.page, y: window.scrollY || 0 };
      (MSG_KEEP.forEach((a) => {
        t[a] = S[a];
      }),
        (S.msgReturn = t));
    }
    try {
      (history.replaceState(
        Object.assign({}, history.state || {}, { nmPage: S.page, nmY: window.scrollY || 0 }),
        "",
        location.href,
      ),
        history.pushState({ nmPage: e, nmY: 0 }, "", location.href),
        (S.hasPrev = !0));
    } catch {}
    ((S.page = e), render());
  }
}
window.addEventListener("popstate", (e) => {
  const t = e.state;
  if (!t || !t.nmPage) return;
  const a = NAVST[NAVST.length - 1];
  (a &&
    a.page === t.nmPage &&
    (NAV_KEEP.forEach((s) => {
      S[s] = a[s];
    }),
    NAVST.pop()),
    (S.page = t.nmPage),
    (NAV_BACKING = !0));
  try {
    render(!0);
  } finally {
    NAV_BACKING = !1;
  }
  (requestAnimationFrame(() => window.scrollTo(0, Math.max(0, +t.nmY || 0))),
    nmWriteView({ page: S.page, y: Math.max(0, +t.nmY || 0) }));
});
let nmWasHome = !1,
  nmAsking = !1;
const nmOnDash = () => !!S.fanId && S.page === "home" && !LP.k;
function nmArmBack() {
  const e = history.state || {};
  if (!(!nmOnDash() || nmAsking || e.nmCat || e.nmLp || e.nmGuard === 2))
    try {
      (e.nmGuard !== 1 &&
        (history.replaceState({ nmPage: "home", nmY: 0, nmGuard: 0 }, "", location.href),
        history.pushState({ nmPage: "home", nmY: 0, nmGuard: 1 }, "", location.href)),
        history.pushState({ nmPage: "home", nmY: 0, nmGuard: 2 }, "", location.href));
    } catch {}
}
["click", "touchend", "keyup"].forEach((e) =>
  window.addEventListener(e, () => setTimeout(nmArmBack, 0), !0),
);
function nmAskLogout() {
  ((nmAsking = !0), closePop());
  const e = modal(
    '<div id="nmAsk" style="text-align:center"><h2>Log out?</h2><p class="mut" style="margin:10px 0 18px">You are about to log out. Press OK to log out.</p><div style="display:flex;gap:10px"><button type="button" class="btn line full" data-k="no">Cancel</button><button type="button" class="btn gold full" data-k="yes">OK</button></div></div>',
  );
  e.addEventListener("click", (t) => {
    const a = t.target.closest("[data-k]");
    (!a && t.target !== e) ||
      ((nmAsking = !1),
      closeModal(),
      a &&
        a.dataset.k === "yes" &&
        ((document.documentElement.style.visibility = "hidden"),
        logout(),
        location.replace("index.html")));
  });
}
(window.addEventListener("popstate", () => {
  nmWasHome = nmOnDash();
}),
  window.addEventListener("popstate", (e) => {
    const t = e.state;
    if (!(!nmWasHome || !S.fanId)) {
      if (nmAsking) {
        try {
          history.pushState({ nmPage: "home", nmY: 0, nmGuard: 0 }, "", location.href);
        } catch {}
        return;
      }
      if (t && t.nmGuard === 0) {
        nmAskLogout();
        try {
          history.pushState({ nmPage: "home", nmY: 0, nmGuard: 0 }, "", location.href);
        } catch {}
      }
    }
  }));
function modal(e) {
  $$(".ovl").forEach((a) => a.remove());
  const t = document.createElement("div");
  return (
    (t.className = "ovl"),
    (t.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${e}</div>`),
    document.body.appendChild(t),
    t.addEventListener("mousedown", (a) => {
      a.target === t && closeModal();
    }),
    t
  );
}
function closeModal() {
  ($$(".ovl").forEach((e) => e.remove()), (S.openItem = null));
}
async function openItem(e) {
  if ((load(), !!me())) {
    if (String(e).indexOf("img-") === 0) {
      ((S.openItem = e), (S.tab = "pub"), drawItem());
      return;
    }
    try {
      const a = String(e).replace(/^cms-media-/, ""),
        n = (await nmApi("/api/content/" + encodeURIComponent(a), null, "GET")).item || {},
        i = DB.content.items.find((c) => c.id === e) || {},
        o = {
          ...i,
          id: e,
          title: n.title,
          caption: n.excerpt || "",
          body: n.body || "",
          thumb: n.cover_image_url || i.thumb || "",
          type: n.content_type === "video" ? "video" : "photo",
          category: n.category || "",
          views: Number(n.views || 0),
          likes: Number(n.likes || 0),
          locked: !!n.locked,
          visibility: n.visibility || "public",
        };
      mutate((c) => {
        const d = c.content.items.findIndex((u) => u.id === e);
        d >= 0 ? (c.content.items[d] = { ...c.content.items[d], ...o }) : c.content.items.push(o);
      });
      const r = await nmApi(
        "/api/content/" + encodeURIComponent(a) + "/comments?limit=50",
        null,
        "GET",
      );
      (mutate((c) => {
        ((c.content.comments = c.content.comments.filter((d) => d.cid !== e)),
          (r.items || []).forEach((d) => {
            c.content.comments.push({
              id: d.id,
              cid: e,
              fanId: "api-" + (d.username || d.full_name),
              text: d.comment_text,
              date: Date.parse(d.created_at) || Date.now(),
              pm: !1,
              author: d.full_name || d.username || "Member",
            });
          }));
      }),
        (S.openItem = e),
        (S.tab = "pub"));
      const l = JSON.parse(sessionStorage.getItem("nm_seen") || "[]");
      (l.includes(e) ||
        (l.push(e),
        sessionStorage.setItem("nm_seen", JSON.stringify(l)),
        nmApi("/api/content/" + encodeURIComponent(a) + "/engagement", {
          event_type: "view",
          visitor_id: "nm-" + (S.fanId || "guest"),
        }).catch(() => {})),
        drawItem());
    } catch (a) {
      toast(a.message || "Content could not be loaded.");
    }
  }
}
function drawItem() {
  const e = me(),
    t = DB.content.items.find((u) => u.id === S.openItem);
  if (!t || !e) {
    closeModal();
    return;
  }
  const a = (t.likedBy || []).includes(e.id),
    s = e.rank !== "free" || acc(e).includes("Monthly subscription"),
    n = isRestricted(e, "Post comments"),
    i = pubComments(t.id),
    o = DB.content.comments
      .filter((u) => u.pm && u.cid === t.id && u.fanId === e.id)
      .sort((u, p) => u.date - p.date);
  let r = S.tab;
  r === "pm" && !s && (r = "pub");
  const l = $(".sheet"),
    c = l ? l.scrollTop : 0,
    d = modal(`<button class="x" data-act="close" aria-label="Close">${I("x")}</button>
  <div class="big"><img decoding="async" src="${t.thumb}" alt="${esc(t.title)}">${t.type === "video" ? `<button class="ov pl" style="position:absolute;inset:0;display:grid;place-items:center;font-size:56px;color:#fff;background:rgba(0,0,0,.25)" data-act="play" aria-label="Play video">${I("play")}</button>` : ""}</div>
  <h3>${esc(t.title)}</h3>${t.caption ? `<p class="mut" style="font-size:14.5px">${esc(t.caption)}</p>` : ""}
  <div class="cnt" style="margin:10px 0;gap:14px;font-size:13px"><span>${I("eye")}${nf(shown(t, "views"))} views</span><button class="like ${a ? "on" : ""}" data-act="like" aria-pressed="${a}">${I("heart", 16)}${a ? "Liked" : "Like"}</button></div>
  <div class="seg"><button class="${r === "pub" ? "on" : ""}" data-act="ctab" data-t="pub">Comments (${i.length})</button><button class="${r === "pm" ? "on" : ""}" data-act="ctab" data-t="pm">${I("lock", 13)} Private message</button></div>
  ${
    r === "pub"
      ? `<div class="cm notranslate">${
          i
            .map((u) => {
              const p = DB.fans.find((m) => m.id === u.fanId);
              return `<div class="cmi ${u.fanId === e.id ? "me" : ""}"><small>${esc(u.author || p?.name || "Member")} · ${ago(u.date)}</small>${esc(u.text)}</div>`;
            })
            .join("") || '<p class="mut" style="font-size:14px">No comments yet. Be the first.</p>'
        }</div>
    ${t.locked ? `<p class="mut" style="font-size:13.5px">${I("lock", 13)} Comments are turned off for this content.</p>` : n ? `<p class="mut" style="font-size:13.5px">${I("lock", 13)} Commenting is restricted on your account.</p>` : `<div class="send"><input id="cin" placeholder="Write a comment…" maxlength="300"><button class="btn gold" data-act="comment" aria-label="Post comment">${I("send", 18)}</button></div>`}`
      : s
        ? `<p class="mut" style="font-size:13px;margin-bottom:8px">${I("lock", 13)} Only you and the creator can see this conversation.</p>
    <div class="cm notranslate">${o.map((u) => `<div class="cmi me"><small>You · ${ago(u.date)}</small>${esc(u.text)}</div>${(u.replies || []).map((p) => `<div class="cmi ${p.from === "admin" ? "" : "me"}"><small>${p.from === "admin" ? "Creator" : "You"} · ${ago(p.date)}</small>${esc(p.text)}</div>`).join("")}`).join("") || '<p class="mut" style="font-size:14px">Send a private message about this content.</p>'}</div>
    ${n ? '<p class="mut" style="font-size:13.5px">Messaging is restricted on your account.</p>' : `<div class="send"><input id="pin" placeholder="Private message to creator…" maxlength="400"><button class="btn gold" data-act="pm" aria-label="Send private message">${I("send", 18)}</button></div>`}`
        : '<div class="card" style="text-align:center"><p class="mut" style="font-size:14px">Private messages are for subscribers.</p><button class="btn gold sm" style="margin-top:10px" data-act="feat" data-k="sub">Subscribe</button></div>'
  }`);
  d.querySelector(".sheet").scrollTop = c;
}
let pendingProof = null;
const DASH_AD_CODE = "",
  DASH_AD_HEIGHT = 90;
function dashAd(e) {
  let t = adSlot("dashboard_top");
  return (
    !t &&
      DASH_AD_CODE.trim() &&
      (adFlush(),
      (t = `<div class="adspace" data-adspace="dashboard_top" aria-label="Advertisement">${adCard({ id: "dash-local", placement: "dashboard_top", ad_code: DASH_AD_CODE, ad_height: DASH_AD_HEIGHT })}</div>`)),
    !t &&
      e &&
      e.demo &&
      (t =
        '<div class="adslot adph"><small class="adlbl">ADVERTISEMENT</small><b>Ad banner space</b></div>'),
    t ? `<div class="dash-ad">${t}</div>` : ""
  );
}
const DASH_AD2_CODE = "",
  DASH_AD2_HEIGHT = 90;
function dashAdMid(e) {
  let t = adSlot("dashboard_mid");
  return (
    !t &&
      DASH_AD2_CODE.trim() &&
      (adFlush(),
      (t = `<div class="adspace" data-adspace="dashboard_mid" aria-label="Advertisement">${adCard({ id: "dash-local-mid", placement: "dashboard_mid", ad_code: DASH_AD2_CODE, ad_height: DASH_AD2_HEIGHT })}</div>`)),
    !t &&
      e &&
      e.demo &&
      (t =
        '<div class="adslot adph"><small class="adlbl">ADVERTISEMENT</small><b>Ad banner space</b></div>'),
    t ? `<div class="dash-ad">${t}</div>` : ""
  );
}
const RANK_IX = { free: 0, premium: 1, vip: 2 },
  DIAMOND_NOTE = "Regular = silver star · Premium = purple crown · VIP = gold diamond",
  STORY_TIER = {
    free: { pill: "Free teaser", sub: "Free teasers for every member" },
    premium: { pill: "Premium", sub: "Full stories for Premium and VIP" },
    vip: { pill: "VIP Exclusive", sub: "Exclusive stories for VIP only" },
  },
  STORIES = [
    {
      id: "s-midnight",
      tier: "free",
      ic: "key",
      title: "Midnight Whispers",
      tag: "Some desires are only spoken in the dark.",
      teaser:
        "The house was quiet except for the clock and her own pulse. At 11:58 his message lit the dark: four words, no punctuation. Are you still awake? She told herself to ignore it. Instead she turned the phone face-down on the pillow, smiled at the ceiling, and let the silence answer for her…",
      rest: `

He called instead of texting, which was so like him. His voice came low and unhurried, the way it did when he already knew her answer. “Tell me what you’re wearing,” he said, and she laughed, because it was such a cliché, and because her heart was doing something foolish anyway.

“Your shirt,” she admitted. “The grey one you left here.”

The line went quiet. She could hear him smiling. “Then I’m coming over,” he said. “Leave the porch light off.”

She set the phone down and listened to the dark for the sound of his car, her whole body turned toward the door like a flower toward morning. Some desires are only ever spoken in the dark. Tonight, hers had finally found a voice.`,
    },
    {
      id: "s-letters",
      tier: "free",
      ic: "letter",
      title: "Letters to a Lover",
      tag: "Words he never sent. Until now.",
      teaser:
        "Dear you, I have written this letter eleven times and burned ten of them. This is the one that survived, which means it is the one that is true. I am not good at saying what I feel across a table, so let me say it here, on paper, where my hands stay steady and my heart does not…",
      rest: `

I think about the way you tuck your hair behind your ear when you’re about to disagree with me. I think about the evening on the balcony when neither of us spoke for an hour and it felt like the most honest conversation we ever had. I think about your mouth more than I should admit in ink.

If you are reading this, it means I was brave for exactly as long as it took to find a stamp. So here it is, plainly: I want you. Not for a night. Not for the thrill. I want the slow mornings and the late arguments and the way you look at me when you think I’m not watching.

Come find me. I’ll leave the door unlocked and the kettle warm.

Yours, always, and now finally in writing.`,
    },
    {
      id: "s-mask",
      tier: "premium",
      ic: "mask",
      title: "Behind the Mask",
      tag: "He’s charming. Mysterious. And he wants you.",
      teaser:
        "The masquerade filled the old ballroom with candlelight and velvet. Everyone there was someone else for one night…",
      rest: `

Elena had chosen to be nobody at all: a plain black mask, a green dress, a glass of champagne she wasn’t drinking.

He found her anyway. Gold mask, dark eyes, a voice like a held breath. “You’re the only one in this room who isn’t performing,” he said.

“How would you know? I can’t see your face.”

“I don’t need to see your face to know you’re lying about not wanting to dance.”

She took his hand before she could think better of it. The waltz was slow, his palm warm at the small of her back, every turn bringing her a little closer than the music required. He never asked her name. He never offered his.

At midnight the bells began to chime and he leaned in, lips almost at her ear. “When the mask comes off, I’ll still want you,” he murmured. “Will you still want me?”

Elena didn’t answer. She simply reached up and, with trembling fingers, untied the ribbon of his mask.`,
    },
    {
      id: "s-surrender",
      tier: "premium",
      ic: "flower",
      title: "Slow Surrender",
      tag: "He doesn’t rush. He seduces.",
      teaser: "He never rushed. That was what undid her…",
      rest: `

Other men arrived like weather, loud and certain, wanting everything at once. Daniel arrived like evening: gradually, and then completely.

It began with the smallest things. His fingertips brushing her wrist as he handed her a glass. His gaze lingering a heartbeat past polite. A low “Stay,” when she reached for her coat, not a request and not a command, just a door held open.

She stayed.

He took his time with the lamp, with the wine, with the buttons of her cuff, one patient inch at a time, as if she were a letter he meant to read slowly and savor line by line. Each pause asked a quiet question, and each time her breath answered yes.

“Tell me when,” he whispered.

She laughed, soft and shaky. “You’ve been making me wait all night.”

“Good things,” he said against her skin, “are worth the wait.”

And somewhere between one breath and the next, she stopped pretending she wanted to leave.`,
    },
    {
      id: "s-touch",
      tier: "vip",
      ic: "heart",
      title: "Touch of Temptation",
      tag: "One touch. One night. No regrets.",
      teaser: "One touch. That was the rule she set on the elevator ride up…",
      rest: `

One touch, one night, and then they would go back to being strangers who had shared a very good conversation at the hotel bar.

His hand found her cheek at the door of the suite, thumb tracing the edge of her jaw. It was barely anything. It was everything.

“That’s one,” he said, and his voice had gone rough.

She stepped closer. “Then you’d better make it count.”

The city glittered beyond the glass, forty floors of other people’s lives, and none of it mattered. His fingers slid into her hair; hers curled into his collar; the space between them, so carefully kept all evening, simply ceased to exist. Their kiss was unhurried at first, then not at all.

Somewhere in the dark she lost count of the rules, and of the touches, and of every sensible reason she had ever given herself.

In the morning there would be sunlight and consequences. Tonight there was only this, and she had never been less sorry for anything in her life.`,
    },
    {
      id: "s-after",
      tier: "vip",
      ic: "moon",
      title: "After Hours",
      tag: "What happens after dark stays between us.",
      teaser:
        "The restaurant had emptied an hour ago, and Mara was still lingering over the last glass…",
      rest: `

Chairs upturned on tables, the kitchen humming its last, a bottle she’d claimed she didn’t want.

“We’re closed,” Julian said from the doorway, though he made no move to send her away.

“Then why are you still here?”

He crossed the room slowly and took the seat across from her, sleeves rolled to the elbow, smelling of rosemary and smoke. For a long minute neither spoke. The city lights painted the window in gold and violet, and the moon hung low over the water as if it, too, were waiting to see what they’d do.

“I’ve watched you every Friday for months,” he admitted. “I told myself it was the wine list that kept you coming back.”

“And what do you tell yourself now?”

He reached across the table and laced his fingers through hers. “That what happens after dark stays between us.”

She turned off the last lamp herself.`,
    },
  ];
(STORIES.forEach((e) => {
  e.body = e.teaser + e.rest;
}),
  Object.assign(P, {
    key: '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M15 12v2"/>',
    letter: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    mask: '<path d="M3 8c3-2 6-2 9-1 3-1 6-1 9 1-.5 5-3 8-6 8-1.3 0-2-.8-3-.8s-1.7.8-3 .8c-3 0-5.5-3-6-8z"/><circle cx="8.5" cy="11" r="1.3"/><circle cx="15.5" cy="11" r="1.3"/>',
    flower:
      '<circle cx="12" cy="12" r="2.2"/><path d="M12 9.8C10.5 8 10.5 5 12 3c1.5 2 1.5 5 0 6.8zM14.2 12c1.8-1.5 4.8-1.5 6.8 0-2 1.5-5 1.5-6.8 0zM12 14.2c1.5 1.8 1.5 4.8 0 6.8-1.5-2-1.5-5 0-6.8zM9.8 12C8 13.5 5 13.5 3 12c2-1.5 5-1.5 6.8 0z"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  }));
function storyList() {
  const e = (DB.site.posts || [])
    .map((t, a) => ({ p: t, pi: a }))
    .filter((t) => (t.p.status === "live" || t.p.at <= Date.now()) && (t.p.title || t.p.caption))
    .map((t) => ({
      id: "p" + t.pi,
      tier: t.p.sid === "vip" ? "vip" : t.p.sid === "gallery" ? "premium" : "free",
      ic: "book",
      title: t.p.title || String(t.p.caption).slice(0, 40),
      tag: "",
      teaser: String(t.p.caption || "").slice(0, 220),
      body: String(t.p.caption || ""),
      img: t.p.img || "",
    }));
  return STORIES.concat(e);
}
const storyOpen = (e, t) => t.tier === "free" || tierOpen(e, t.tier);
function storyCard(e, t, a) {
  const s = storyOpen(t, e),
    n = RANKS[e.tier],
    i = STORY_TIER[e.tier];
  return `<div class="stc t-${e.tier}${s ? "" : " lk"}${a ? " sm" : ""}"><button type="button" class="stc-hit" data-act="storyread" data-id="${esc(e.id)}" aria-label="${esc(e.title)}"></button>${e.img ? `<img class="stc-img" decoding="async" src="${esc(e.img)}" alt="" loading="lazy">` : ""}
   ${s ? "" : `<span class="stc-lock">${I("lock", 15)}</span>`}
   <span class="stc-art">${I(e.ic, a ? 30 : 44)}</span>
   <div class="stc-b"><h3>${esc(e.title)}</h3>${e.tag && !a ? `<p>${esc(e.tag)}</p>` : ""}</div>
   <div class="stc-f"><span class="stc-pill">${I(n.icon, 13)}${i.pill}</span></div>
   </div>`;
}
function storySection(e) {
  const t = storyList(),
    a = `<div class="stc stc-all sm"><button type="button" class="stc-hit" data-act="all" data-k="stories" aria-label="View all stories"></button><span class="stc-art">${I("book", 30)}</span><div class="stc-b"><h3>All stories</h3></div><div class="stc-f"><span class="stc-pill">${I("chev", 13)}View all</span></div></div>`;
  return dshSec(
    "book",
    "Flirty book stories",
    "Short, sensual stories to read &amp; feel.",
    "stories",
    t.length
      ? `<div class="stsl" aria-label="Stories – swipe sideways">${t.map((s) => storyCard(s, e, !0)).join("")}${a}</div>`
      : dshEmpty("No stories yet."),
  );
}
function viewStories(e) {
  const t = storyList(),
    a = S.storyTier || "all",
    s = [
      ["all", "All"],
      ["free", "Regular"],
      ["premium", "Premium"],
      ["vip", "VIP"],
    ],
    n = ["free", "premium", "vip"]
      .filter((i) => a === "all" || a === i)
      .map((i) => {
        const o = t.filter((r) => r.tier === i);
        return o.length
          ? `<section class="stb-sec t-${i}"><div class="stb-th"><span class="stb-ti">${I(RANKS[i].icon, 16)}</span><div><b>${TIER_NAME[i]}</b><small>${STORY_TIER[i].sub}</small></div></div><div class="stb-g">${o.map((r) => storyCard(r, e)).join("")}</div></section>`
          : "";
      })
      .join("");
  return `<main><div class="wrap stb">${banners(e)}<button class="btn line sm" data-go="home" style="margin-bottom:12px">${I("back", 14)} Home</button>
  <header class="stb-h"><span class="stb-mono">M</span><div><h2>Natural Meli</h2><small>Stories that stay with you</small></div></header>
  <p class="stb-sub">Flirty. Intimate. Unforgettable.</p>
  <div class="stb-rule"><span>Choose your story</span></div>
  <div class="pills" role="group" aria-label="Story categories">${s.map((i) => `<button type="button" class="pill${a === i[0] ? " on" : ""}" data-act="storytier" data-t="${i[0]}">${i[1]}</button>`).join("")}</div>
  ${n || '<div class="emp">No stories yet.</div>'}
  <p class="stb-q">“Every story is a secret meant to be savored.”</p></div></main>`;
}
function badgeShowcase(e) {
  const t = RANK_KEY(e),
    a = !1;
  return `<div class="h-sec"><h2>Membership badge</h2></div><div class="card tbs">${[
    "free",
    "premium",
    "vip",
  ]
    .map((s) => {
      const n = RANKS[s],
        i = s === t,
        o = RANK_IX[s] > RANK_IX[t];
      return `<button type="button" class="tb t-${s}${i ? " on" : ""}${o ? " up" : ""}" style="--c:${n.color}" ${a ? `data-act="demotier" data-t="${s}"` : 'data-go="regular"'}>${avatar(Object.assign({}, e, { rank: s }), 64)}<b>${n.name}</b><small>${i ? "Your badge" : a ? "Tap to preview" : o ? "Upgrade to unlock" : "Included"}</small></button>`;
    })
    .join("")}</div>`;
}
function demoBar(e) {
  return "";
}
const nmHapticsOn = () => {
  try {
    return localStorage.getItem("nm_haptics") !== "off";
  } catch {
    return !0;
  }
};
function nmHaptic(e) {
  try {
    if (!nmHapticsOn() || !navigator.vibrate) return;
    navigator.vibrate(e === "toggle" ? [12, 50, 20] : [8, 42, 14]);
  } catch {}
}
const nmVibRow = () => {
  const e = nmHapticsOn();
  return `<button class="it vib" data-act="vibtoggle" role="switch" aria-checked="${e}">${I("vib", 18)}<span>Vibration</span><em>${e ? "On" : "Off"}</em><b class="vb-sw" aria-hidden="true"><i></i></b></button>`;
};
Object.assign(P, {
  vib: '<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.5 8v8M19.5 8v8M2 10.5v3M22 10.5v3"/>',
});
const ACTS = {
  async login() {
    const e = $("[data-act=login]");
    e && (e.disabled = !0);
    try {
      const t = await doLogin($("#lid").value, $("#lpw").value);
      ((S.page = "home"), render(), toTop(), restorePrefs(t.fan));
    } catch (t) {
      $("#lerr").textContent = t.message;
    } finally {
      e && (e.disabled = !1);
    }
  },
  async register() {
    const e = {
        name: $("#rn").value.trim(),
        username: $("#ru").value.trim(),
        dob: $("#rd").value,
        email: $("#re").value.trim(),
        state: $("#rs").value.trim(),
        country: $("#rc").value,
        phone: $("#rp").value.trim(),
        pw: $("#rw").value,
        pw2: $("#rw2").value,
        a18: $("#ra").checked,
        rules: $("#rr").checked,
      },
      t = await doRegister(e);
    if (t) {
      $("#rerr").textContent = t;
      return;
    }
    render();
  },
  glgoogle() {
    try {
      if (nmGsiReady()) {
        google.accounts.id.prompt();
        return;
      }
    } catch {}
    (toast("Google sign-in could not load. Check your connection, or continue with email."),
      ACTS.glemail());
  },
  glemail() {
    const e = $(".gl-card");
    if (!e) return;
    ((S.glOpen = !0), e.classList.add("is-open"));
    const t = e.querySelector("#rn") || e.querySelector("#lid");
    t &&
      setTimeout(() => {
        try {
          t.focus({ preventScroll: !0 });
        } catch {
          t.focus();
        }
      }, 80);
  },
  rback() {
    const e = $(".gl-card.gl-reg.is-open");
    if (e) {
      ((S.glOpen = !1), e.classList.remove("is-open"));
      return;
    }
    try {
      parent.postMessage({ type: "natural-meli-navigate", page: "home" }, "*");
    } catch {}
  },
  googlesetup() {
    toast("Use the Continue with Google button above.");
  },
  pweye(e, t) {
    t = t || e;
    const a = t && t.closest && t.closest(".pwf");
    if (!a) return;
    const s = a.querySelector("input"),
      n = s.type === "password";
    ((s.type = n ? "text" : "password"),
      t.setAttribute("aria-pressed", String(n)),
      t.setAttribute("aria-label", n ? "Hide password" : "Show password"));
  },
  async verifyemail() {
    const e = $("#vcode"),
      t = $("[data-act=verifyemail]"),
      a = $("#verr"),
      s = String((e && e.value) || "").replace(/\D/g, "");
    if (s.length !== 6) {
      a && (a.textContent = "Enter the 6-digit code from your email.");
      return;
    }
    (t && (t.disabled = !0), a && (a.textContent = ""));
    try {
      (await nmApi("/local/auth/verify-email", { email: S.pendingEmail, code: s }),
        (S.page = "login"),
        render());
    } catch (n) {
      a && (a.textContent = n.message || "That code did not work. Check it and try again.");
    } finally {
      t && (t.disabled = !1);
    }
  },
  logout() {
    ((document.documentElement.style.visibility = "hidden"),
      logout(),
      location.replace("index.html"));
  },
  legal(e) {
    openLegal(e.k);
  },
  ics(e) {
    const t = SHOWS[+e.i];
    if (!t) return;
    const a = occ(t),
      s = new Date(Date.now() + a.ms),
      n = new Date(+s + (t.len || 60) * 6e4),
      i = (l) => l.toISOString().replace(/[-:]|\.\d{3}/g, ""),
      o = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Natural MELI//Live//EN",
        "BEGIN:VEVENT",
        "UID:nm-show-" + e.i + "@naturalmeli",
        "DTSTAMP:" + i(new Date()),
        "DTSTART:" + i(s),
        "DTEND:" + i(n),
        "RRULE:FREQ=WEEKLY",
        "SUMMARY:Natural MELI: " + t.title,
        "DESCRIPTION:" + t.desc,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join(`\r
`),
      r = document.createElement("a");
    ((r.href = URL.createObjectURL(new Blob([o], { type: "text/calendar" }))),
      (r.download = "natural-meli-" + t.title.toLowerCase().replace(/\W+/g, "-") + ".ics"),
      document.body.appendChild(r),
      r.click(),
      r.remove(),
      toast("Open the downloaded file to add it to your calendar"));
  },
  sec(e) {
    ((S.sec = e.id), render(!0));
  },
  feat(e) {
    if ((closeModal(), e.k === "cloud9")) {
      if (!["vip"].includes(String(me()?.rank || "").toLowerCase())) {
        toast("Cloud9 is available to VIP members only.");
        return;
      }
      ((S.cloud9Step = 0), (S.cloud9DoorOpen = !1), (S.page = "cloud9"), render());
      return;
    }
    ((S.feat = e.k), (S.page = "feat"), render());
  },
  item(e) {
    openItem(e.id);
  },
  all(e) {
    ((S.list = e.k), (S.page = "all"), render());
  },
  unlock(e) {
    const t = LOCK[e.sid];
    t && (toast("Unlock this section to view it"), (S.feat = t), (S.page = "feat"), render());
  },
  close() {
    (closeModal(), render(!0));
  },
  play() {
    const e = DB.content.items.find((n) => n.id === S.openItem),
      t =
        e && e.video && /^https?:\/\//i.test(e.video)
          ? [e.video]
          : String(e?.body || "").match(
              /https:\/\/[^\s"'<>]+\.(?:mp4|webm|m4v|mov)(?:\?[^\s"'<>]*)?/i,
            ),
      a = $(".sheet .big");
    if (!t || !a) {
      toast("This video is not available yet.");
      return;
    }
    const s = document.createElement("video");
    ((s.src = t[0]),
      (s.controls = !0),
      (s.autoplay = !0),
      (s.playsInline = !0),
      s.setAttribute("controlslist", "nodownload"),
      (s.style.width = "100%"),
      (s.preload = "auto"),
      (s.onerror = () =>
        toast("The video could not be loaded. Close it and open it again to refresh your access.")),
      a.replaceChildren(s));
  },
  ctab(e) {
    ((S.tab = e.t), drawItem());
  },
  like() {
    const e = me(),
      t = S.openItem,
      a = String(t).replace(/^cms-media-/, "");
    let s = !1;
    (mutate((n) => {
      const i = n.content.items.find((r) => r.id === t);
      if (!i) return;
      i.likedBy = i.likedBy || [];
      const o = i.likedBy.indexOf(e.id);
      o >= 0
        ? (i.likedBy.splice(o, 1), (i.likes = Math.max(0, i.likes - 1)))
        : (i.likedBy.push(e.id), i.likes++, (s = !0));
    }),
      drawItem(),
      String(t).indexOf("img-") !== 0 &&
        (s
          ? nmApi("/api/content/" + encodeURIComponent(a) + "/engagement", { event_type: "like" })
          : nmApi("/api/content/" + encodeURIComponent(a) + "/like", null, "DELETE")
        ).catch((n) => toast(n.message)));
  },
  comment() {
    const e = me(),
      t = $("#cin").value.trim();
    if (!t) return;
    if (isRestricted(e, "Post comments")) {
      toast("Commenting is restricted on your account");
      return;
    }
    const a = DB.content.items.find((i) => i.id === S.openItem);
    if (a && a.locked) {
      toast("Comments are turned off");
      return;
    }
    const s = S.openItem,
      n = String(s).replace(/^cms-media-/, "");
    (($("#cin").value = ""),
      nmApi("/api/content/" + encodeURIComponent(n) + "/comments", { comment_text: t })
        .then(() => {
          (mutate((i) =>
            i.content.comments.push({
              id: "m" + Date.now(),
              cid: s,
              fanId: "api-" + (e.username || e.name),
              text: t,
              date: Date.now(),
              pm: !1,
              author: e.name,
            }),
          ),
            S.openItem === s && drawItem());
        })
        .catch((i) => {
          toast(i.message || "Comment could not be posted");
        }));
  },
  pm() {
    const e = me(),
      t = $("#pin").value.trim();
    if (!t) return;
    if (isRestricted(e, "Post comments") || isRestricted(e, "Send messages")) {
      toast("Messaging is restricted on your account");
      return;
    }
    const a = DB.content.items.find((n) => n.id === S.openItem),
      s = S.openItem;
    (($("#pin").value = ""),
      nmApi("/api/member/chat/messages", {
        kind: "text",
        message_body: ('Private comment on "' + ((a && a.title) || "a post") + '": ' + t).slice(
          0,
          600,
        ),
      })
        .then(() => {
          (mutate((n) => {
            const i = n.content.comments.filter((o) => o.pm && o.cid === s && o.fanId === e.id);
            if (i.length) {
              const o = i[i.length - 1];
              ((o.replies = o.replies || []),
                o.replies.push({ from: "fan", text: t, date: Date.now() }));
            } else
              n.content.comments.push({
                id: "p" + Date.now(),
                cid: s,
                fanId: e.id,
                text: t,
                date: Date.now(),
                pm: !0,
                replies: [],
              });
          }),
            (S.tab = "pm"),
            S.openItem === s && drawItem(),
            nmChatPull(!0));
        })
        .catch((n) => toast(n.message || "Message not sent")));
  },
  ask(e) {
    const t = me(),
      a = e.k,
      s = FEATS[a],
      n = (DB.prices[a] || []).find((r) => r.id === e.id);
    if (!n) return;
    if (blockedFeat(t, a)) {
      toast("This feature is restricted on your account");
      return;
    }
    const i = s.feature(n.label);
    if (
      DB.wallet.some(
        (r) =>
          r.fanId === t.id && r.feature === i && ["requested", "sent", "proof"].includes(r.status),
      )
    ) {
      (toast("You already have a pending request for this"), (S.page = "wallet"), render());
      return;
    }
    const o =
      modal(`<button class="x" data-act="close" aria-label="Close">${I("x")}</button><h3>${esc(s.name)}</h3><p class="mut">${esc(n.label)} · <b style="color:var(--acct)">${money(n.price)}</b></p>
      ${s.note ? `<div class="fr" style="margin-top:12px"><label for="rnote">${s.note}</label><textarea id="rnote" maxlength="300"></textarea></div>` : ""}
      <p class="mut" style="font-size:13px;margin-top:12px">We will send you the wallet details to complete the payment.</p><div class="err" id="rerr2"></div>
      <div class="acts"><button class="btn line" data-act="close">Cancel</button><button class="btn gold" id="okAsk">Request wallet</button></div>`);
    o.querySelector("#okAsk").onclick = () => {
      const r = s.note ? $("#rnote").value.trim() : "";
      if (s.needNote && !r) {
        $("#rerr2").textContent = "Please fill this in.";
        return;
      }
      (mutate((l) =>
        l.wallet.push({
          id: "w" + Date.now(),
          fanId: t.id,
          activity: s.name + " · " + n.label + " (" + money(n.price) + ")" + (r ? " — " + r : ""),
          feature: i,
          rank: s.rank ? s.rank(n.label) : void 0,
          status: "requested",
          date: Date.now(),
        }),
      ),
        closeModal(),
        (S.page = "wallet"),
        render(),
        toast("Wallet requested. The creator will reply soon."));
    };
  },
  rankbuy(e) {
    pickTerm(e);
  },
  story(e) {
    const t = me(),
      a = DB.site.posts[+e.pi];
    if (!(!a || !t)) {
      if (!sectionOpen(a.sid, t)) {
        pickTerm({ rank: dshNeed(a.sid) });
        return;
      }
      modal(
        `<button class="x" data-act="close" aria-label="Close">${I("x")}</button><h3>${esc(a.title || "Story")}</h3>${a.img ? `<img decoding="async" src="${esc(a.img)}" alt="" style="width:100%;border-radius:12px;margin:10px 0">` : ""}<p class="dsh-story">${esc(a.caption || "")}</p><small class="mut">${ago(a.at)}</small>`,
      );
    }
  },
  tokenpick(e) {
    const t = +e.n;
    (($("#customTokens").value = ""),
      $$(".token-option").forEach((a) => a.classList.toggle("on", +a.dataset.n === t)),
      updateTokenCalc(t));
  },
  tokenpay() {
    const e = +(S.tokenAmount || 0);
    if (!Number.isInteger(e) || e < 1) {
      toast("Choose a valid token amount.");
      return;
    }
    const t = me(),
      a = tokenPrice(e),
      s = `${nf(e)} tokens`,
      n = DB.site.payments.filter((o) => o.on);
    if (!n.length) {
      toast("No payment options are currently available.");
      return;
    }
    modal(
      `<button class="x" data-act="close">${I("x")}</button><h3>Choose payment option</h3><p class="mut">You agree to pay <b style="color:var(--acct)">$${a.toFixed(2)}</b> for <b>${s}</b>.</p><div class="stack" style="margin-top:14px">${n.map((o) => `<button class="row" data-payment="${esc(o.id)}"><span class="fn"><b>${esc(o.type)}</b><small>${esc(o.provider || "Payment option")}</small></span><span class="price">Choose</span></button>`).join("")}</div><p class="mut" style="font-size:12px;margin-top:12px">Payment details will be sent to your Wallet after your request.</p>`,
    )
      .querySelectorAll("[data-payment]")
      .forEach(
        (o) =>
          (o.onclick = () => {
            const r = n.find((l) => l.id === o.dataset.payment);
            (mutate((l) =>
              l.wallet.push({
                id: "w" + Date.now(),
                fanId: t.id,
                activity: `Token purchase · ${s} ($${a.toFixed(2)}) · ${r.type}`,
                feature: s,
                status: "requested",
                date: Date.now(),
                tokenAmount: e,
                amount: `$${a.toFixed(2)}`,
                paymentType: r.type,
              }),
            ),
              closeModal(),
              (S.page = "wallet"),
              render(),
              toast("Token payment request sent to your Wallet."));
          }),
      );
  },
  getc9() {
    const e = me();
    if (!["vip"].includes(String(e.rank || "").toLowerCase())) {
      toast("VIP membership is required.");
      return;
    }
    if (cloud9Requests(e).find((s) => ["requested", "processing"].includes(s.status))) {
      toast("You already have a Cloud9 key request pending.");
      return;
    }
    const a = $("#c9AccessPanel");
    a &&
      ((a.innerHTML =
        '<h2><span class="c9-spin"></span>Preparing your key request…</h2><p>Checking your token balance and the current Cloud9 key price.</p>'),
      setTimeout(() => {
        if (!$("#c9AccessPanel")) return;
        const s = cloud9Price(),
          n = tokens(me());
        $("#c9AccessPanel").innerHTML =
          `<h2>Your Cloud9 key</h2><p>Key price: <b style="color:#f5d88d">${nf(s)} TK</b><br>Your token balance: <b style="color:#f5d88d">${nf(n)} TK</b></p><p style="margin-top:8px">When you proceed, ${nf(s)} TK will be deducted immediately and your request will be sent to the creator. If the request is declined, the tokens will be returned.</p><button class="btn gold c9-action" data-act="proceedc9" ${n < s ? "disabled" : ""}>Proceed · ${nf(s)} TK</button>${n < s ? '<button class="btn line c9-action" data-go="token">Buy more tokens</button>' : ""}<button class="btn line c9-action" data-act="backc9">Cancel</button>`;
      }, 2e3));
  },
  backc9() {
    ((S.cloud9Step = 0), render(!0));
  },
  proceedc9() {
    const e = me(),
      t = cloud9Price(),
      a = tokens(e);
    if (!["vip"].includes(String(e.rank || "").toLowerCase())) {
      toast("VIP membership is required.");
      return;
    }
    if (a < t) {
      toast("Your token balance is too low.");
      return;
    }
    if (cloud9Requests(e).some((n) => ["requested", "processing"].includes(n.status))) {
      toast("A Cloud9 key request is already pending.");
      return;
    }
    const s = "c9-" + e.id + "-" + Date.now();
    (mutate((n) => {
      const i = n.fans.find((r) => r.id === e.id);
      if (!i) return;
      i.access = i.access || [];
      let o = t;
      for (let r = i.access.length - 1; r >= 0; r--) {
        const l = /^(\d[\d,]*)\s*tokens?$/i.exec(String(i.access[r]));
        if (l) {
          const c = parseInt(l[1].replace(/,/g, "")),
            d = Math.min(c, o);
          o -= d;
          const u = c - d;
          if ((u > 0 ? (i.access[r] = u + " tokens") : i.access.splice(r, 1), o <= 0)) break;
        }
      }
      n.wallet.push({
        id: s,
        fanId: e.id,
        kind: "cloud9-key",
        activity: "Cloud9 Royal Castle key request · " + nf(t) + " TK",
        feature: "Cloud9 Key",
        status: "requested",
        date: Date.now(),
        keyPriceTK: t,
        tokenDeducted: t,
        cloud9Key: "",
        cloud9Instructions: "Copy this key and enter it at the Cloud9 Royal Castle door.",
      });
    }),
      (S.cloud9Step = 0),
      render(),
      toast("Your quest has been sent. " + nf(t) + " TK deducted."));
  },
  copyc9() {
    const e = $("#c9IssuedKey")?.textContent || "";
    e &&
      navigator.clipboard
        ?.writeText(e)
        .then(() => toast("Cloud9 key copied."))
        .catch(() => toast("Select and copy the key manually."));
  },
  async openc9() {
    const e = me(),
      t = ($("#c9KeyInput")?.value || "").trim();
    if (!t) {
      toast("Enter your Cloud9 key first.");
      return;
    }
    if (!["vip"].includes(String(e.rank || "").toLowerCase())) {
      toast("VIP membership is required.");
      return;
    }
    const a = $("[data-act=openc9]");
    a && ((a.disabled = !0), (a.textContent = "Validating key…"));
    try {
      if (!(await nmApi("/local/member/cloud9/validate", { access_key: t })).access)
        throw new Error("Access denied.");
      S.cloud9DoorOpen = !0;
      const n = $("#c9Door");
      (n && n.classList.add("open"),
        toast("Cloud9 key verified."),
        setTimeout(() => {
          ((S.page = "cloud9inside"), render());
        }, 750));
    } catch (s) {
      (toast(s.message || "That key is not valid for your account."),
        a && ((a.disabled = !1), (a.textContent = "Unlock the door")));
    }
  },
  proofpick(e) {
    ((pendingProof = e.id), $("#proofFile").click());
  },
  sendmsg() {
    const e = me(),
      t = $("#msgIn").value.trim();
    if (!t) return;
    if (isRestricted(e, "Send messages")) {
      toast("Messaging is restricted");
      return;
    }
    (mutate((s) => {
      (s.msgs[e.id] = s.msgs[e.id] || []).push({ from: "fan", text: t, t: Date.now(), read: !1 });
    }),
      render(!0));
    const a = $("#chat");
    (a && (a.scrollTop = a.scrollHeight), $("#msgIn").focus());
  },
};
function shrink(e, t = 900) {
  return new Promise((a, s) => {
    const n = new FileReader();
    ((n.onerror = s),
      (n.onload = () => {
        const i = new Image();
        ((i.onerror = s),
          (i.onload = () => {
            const o = Math.min(1, t / Math.max(i.width, i.height)),
              r = document.createElement("canvas");
            ((r.width = Math.round(i.width * o)),
              (r.height = Math.round(i.height * o)),
              r.getContext("2d").drawImage(i, 0, 0, r.width, r.height),
              a(r.toDataURL("image/jpeg", 0.75)));
          }),
          (i.src = n.result));
      }),
      n.readAsDataURL(e));
  });
}
function updateTokenCalc(e) {
  const t = Number.isInteger(+e) && +e > 0;
  S.tokenAmount = t ? +e : 0;
  const a = $("#tokenCalc"),
    s = $("#tokenStatement"),
    n = $("#tokenContinue");
  a &&
    ((a.innerHTML = t ? "Calculating…" : "Enter a valid token amount."),
    t
      ? setTimeout(() => {
          $("#tokenCalc") &&
            (($("#tokenCalc").textContent = `Estimated value: $${tokenPrice(e).toFixed(2)}`),
            (s.textContent = `I agree to pay $${tokenPrice(e).toFixed(2)} for ${nf(e)} tokens.`),
            (n.disabled = !1));
        }, 350)
      : ((s.textContent = ""), (n.disabled = !0)));
}
(document.addEventListener("input", (e) => {
  e.target.id === "customTokens" &&
    ($$(".token-option").forEach((t) => t.classList.remove("on")),
    updateTokenCalc(+e.target.value));
}),
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-go]");
    if (t) {
      (closeModal(), go(t.dataset.go));
      return;
    }
    const a = e.target.closest("[data-room]");
    if (a) {
      ((S.room = a.dataset.room), go("room"));
      return;
    }
    const s = e.target.closest("[data-act]");
    if (s && s.dataset.act === "roomtoggle") {
      const n = $("#roomSection");
      if (n) {
        const i = n.classList.toggle("open");
        s.setAttribute("aria-expanded", String(i));
      }
      return;
    }
    if (s && s.dataset.act === "roomscroll") {
      const n = $("#roomTrack");
      n && n.scrollBy({ left: Number(s.dataset.dir) * n.clientWidth * 0.82, behavior: "auto" });
      return;
    }
    s && ACTS[s.dataset.act] && ACTS[s.dataset.act](s.dataset, s);
  }),
  document.addEventListener("change", async (e) => {
    if (e.target.id !== "proofFile") return;
    const t = e.target.files[0];
    if (((e.target.value = ""), !(!t || !pendingProof)))
      try {
        const a = await shrink(t),
          s = pendingProof;
        ((pendingProof = null),
          await nmApi("/api/member/payment-requests/" + encodeURIComponent(s) + "/receipt", {
            receipt_file_url: a,
          }),
          await nmLoadWallet(!0),
          render(!0),
          toast("Proof sent. Waiting for approval."));
      } catch (a) {
        toast(a && a.message ? a.message : "Could not send that image");
      }
  }),
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const t = e.target.id;
      t === "msgIn"
        ? ACTS.sendmsg()
        : t === "cin"
          ? ACTS.comment()
          : t === "pin"
            ? ACTS.pm()
            : (t === "lpw" || t === "lid") && ACTS.login();
    }
    e.key === "Escape" && $(".ovl") && (closeModal(), render(!0));
  }));
let lastRaw = readRaw();
function sync() {
  const e = readRaw();
  if (e === lastRaw) return;
  if (window.NMChat && NMChat.live()) {
    (load(), popFor || (lastRaw = e), NMChat.refresh());
    return;
  }
  if (popFor) return;
  lastRaw = e;
  const t = document.activeElement,
    a = t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
  if (S.openItem) {
    (load(), a || drawItem());
    return;
  }
  if (a && S.fanId && !$(".authbox,.gl-card")) {
    load();
    return;
  }
  if ($(".ovl") || popFor) {
    load();
    return;
  }
  render(!0);
}
(window.addEventListener("nm-cms-updated", () => {
  (load(), render(!0));
}),
  Object.assign(P, {
    cloud: '<path d="M7 18a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17.2 8.6 4.7 4.7 0 0 1 17 18z"/>',
    flame:
      '<path d="M12 2c.8 3.6 5 5.4 5 10.4a5 5 0 0 1-10 0c0-1.9.9-3.2 2-4.2.1 1.7.9 2.8 2 3 .4-3.6-.4-6 1-9.2z"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    moon: '<path d="M20 15A8.5 8.5 0 0 1 9 4a8.5 8.5 0 1 0 11 11z"/>',
    globe:
      '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    camera: '<path d="M4 8h4l2-3h4l2 3h4v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    logout: '<path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10"/>',
    login: '<path d="M14 4h5v16h-5M10 8l4 4-4 4M4 12h10"/>',
  }));
function setPref(e, t) {
  document.cookie = `${e}=${encodeURIComponent(t)};max-age=31536000;path=/;SameSite=Lax`;
  try {
    localStorage.setItem(e, t);
  } catch {}
}
function getPref(e) {
  try {
    const a = localStorage.getItem(e);
    if (a !== null && a !== "") return a;
  } catch {}
  const t = document.cookie.match(new RegExp("(?:^|; )" + e + "=([^;]*)"));
  if (t)
    try {
      return decodeURIComponent(t[1]);
    } catch {
      return t[1];
    }
  return null;
}
let MOODS = {
    hell: [
      ["satan", "Satan"],
      ["lust", "Lust"],
    ],
    heaven: [["glory", "Glory"]],
    night: [["romantic", "Romantic"]],
  },
  THEMES = [
    ["hell", "satan", "Satan"],
    ["heaven", "glory", "Glory"],
    ["hell", "lust", "Lust"],
    ["night", "romantic", "Romantic"],
  ],
  SWATCH = {
    "hell.satan": ["#0C0303", "#E10600", "#FF6A00", "#FFC400"],
    "heaven.glory": ["#FFF8EE", "#F6B73C", "#F2762E", "#E8548A"],
    "hell.lust": ["#17030C", "#FF2E7E", "#E11D48", "#FF9BC2"],
    "night.romantic": ["#1a0d18", "#ffc0d8"],
  };
const TIER_THEMES = {
    premium: [
      ["premium", "velvet", "Midnight Velvet"],
      ["premium", "tokyo", "Neon Tokyo"],
      ["premium", "ivory", "Ivory Elegance"],
      ["premium", "sunset", "Sunset Desire"],
    ],
    vip: [
      ["vip", "blackdiamond", "Black Diamond"],
      ["vip", "royalgold", "Royal Gold"],
      ["vip", "redroom", "Red Room Private"],
      ["vip", "platinum", "Platinum Elite"],
    ],
  },
  TIER_SWATCH = {
    "premium.velvet": ["#0B0716", "#8B5CF6", "#C084FC", "#E8B4B8"],
    "premium.tokyo": ["#07060F", "#FF2BD6", "#7C3AED", "#22E4FF"],
    "premium.ivory": ["#FAF6EE", "#E8C77A", "#B8862D", "#8A5A12"],
    "premium.sunset": ["#170810", "#FFB347", "#FF5E7E", "#9B2D8F"],
    "vip.blackdiamond": ["#050507", "#EAF0FF", "#8FA3D6", "#A78BFA"],
    "vip.royalgold": ["#0A0703", "#FFE08A", "#E5B53B", "#8C5A00"],
    "vip.redroom": ["#080204", "#FF2D4D", "#B3122D", "#3A0610"],
    "vip.platinum": ["#0B0D11", "#F1F4FA", "#9AA6BC", "#5E6B85"],
  };
function themeTier() {
  try {
    const e = DB && S.fanId ? DB.fans.find((t) => t.id === S.fanId) : null;
    return e ? RANK_KEY(e) : "free";
  } catch {
    return "free";
  }
}
const themeList = () => {
    const e = themeTier();
    return e === "free" ? THEMES : TIER_THEMES[e] || THEMES;
  },
  themeAllowed = (e, t) => themeList().some((a) => a[0] === e && a[1] === t),
  swatchOf = (e) => SWATCH[e] || TIER_SWATCH[e] || ["#0D0A10", "#E6B54A"],
  curMode = () => getPref("nm_mode") || (themeTier() === "vip" ? "night" : "day"),
  curTheme = () => {
    const [e, t] = String(getPref("nm_theme") || "").split("."),
      a = themeTier();
    if (a === "free")
      return MOODS[e] && MOODS[e].some((n) => n[0] === t) ? [e, t] : ["hell", "satan"];
    const s = TIER_THEMES[a];
    return s.some((n) => n[0] === e && n[1] === t) ? [e, t] : [s[0][0], s[0][1]];
  },
  THEME_FONTS = {
    "hell.satan": "family=Pirata+One&family=Oswald:wght@500;600;700&family=Rubik:wght@400;500;700",
    "heaven.glory": "family=Rozha+One&family=Work+Sans:wght@400;500;700",
    "hell.lust":
      "family=Italiana&family=Raleway:wght@400;500;700&family=Playfair+Display:wght@600;700",
    "night.romantic": "family=Cormorant+Garamond:wght@600;700&family=Jost:wght@400;500;600",
  };
function loadThemeFonts() {}
function applyTheme() {
  const [e, t] = curTheme(),
    a = document.documentElement;
  ((a.dataset.theme = e), (a.dataset.mood = t), (a.dataset.mode = curMode()));
  const s = $("meta[name=theme-color]");
  s && (s.content = swatchOf(e + "." + t)[0]);
}
const NM_PROFILE_MAP = {
  name: "full_name",
  phone: "phone",
  country: "country",
  state: "state",
  photo: "profile_image",
};
let nmSaveT = 0,
  nmSaveQ = { prof: {}, prefs: {} };
function saveFan(e) {
  if (!S.fanId) return;
  ((e = Object.assign({}, e)),
    ["rank", "access", "demo", "suspended", "restrictions", "flagged"].forEach((a) => delete e[a]),
    mutate((a) => {
      const s = a.fans.find((n) => n.id === S.fanId);
      s && Object.assign(s, e);
    }));
  const t = ["id", "fid", "email", "username", "dob", "age18", "joined", "pw", "countryCode"];
  (Object.keys(e).forEach((a) => {
    t.includes(a) ||
      (NM_PROFILE_MAP[a] ? (nmSaveQ.prof[NM_PROFILE_MAP[a]] = e[a]) : (nmSaveQ.prefs[a] = e[a]));
  }),
    clearTimeout(nmSaveT),
    (nmSaveT = setTimeout(() => {
      const a = Object.assign({}, nmSaveQ.prof);
      (Object.keys(nmSaveQ.prefs).length && (a.prefs = nmSaveQ.prefs),
        (nmSaveQ = { prof: {}, prefs: {} }),
        !(!Object.keys(a).length || !nmToken()) &&
          nmApi("/api/member/me", a, "PATCH").catch(() => {}));
    }, 600)));
}
let popFor = null;
function closePop() {
  const e = $("#pop");
  (e && e.remove(), (popFor = null));
}
function openPop(e, t, a) {
  if (popFor === e) return (closePop(), null);
  (closePop(), (popFor = e));
  const s = document.createElement("div");
  ((s.id = "pop"), (s.innerHTML = a), (s.dataset.name = e), document.body.appendChild(s));
  const n = () => {
    const i = (window.visualViewport && visualViewport.height) || innerHeight,
      o = innerWidth,
      r = t.getBoundingClientRect();
    s.style.maxHeight = "none";
    const l = s.scrollHeight,
      c = Math.min(i - 20, e === "lang" ? 340 : e === "menu" ? 360 : i - 20),
      d = Math.min(l, c),
      u = Math.max(10, Math.min(r.bottom + 6, i - d - 10));
    ((s.style.top = u + "px"),
      (s.style.maxHeight = Math.min(i - u - 10, c) + "px"),
      (s.style.left =
        Math.max(10, Math.min(r.right - s.offsetWidth, o - s.offsetWidth - 10)) + "px"));
  };
  if ((n(), (s._place = n), !window._nmPopFit)) {
    window._nmPopFit = 1;
    const i = () => {
      const o = document.getElementById("pop");
      o && o._place && o._place();
    };
    (addEventListener("resize", i),
      window.visualViewport && visualViewport.addEventListener("resize", i));
  }
  return s;
}
const swatchBg = (e) =>
  e.length > 2
    ? `linear-gradient(135deg,${e[1]} 33%,${e[2]} 33% 66%,${e[3]} 66%)`
    : `linear-gradient(135deg,${e[0]} 50%,${e[1]} 50%)`;
function themeHtml() {
  const [e, t] = curTheme(),
    a = themeTier();
  return (
    `<div class="nm-mode">${["day", "night"].map((m) => `<button type="button" data-act="setmode" data-v="${m}" data-m="${m}" aria-pressed="${curMode() === m}">${m === "day" ? "☀ Day" : "☾ Night"}</button>`).join("")}</div>` +
    (a === "free"
      ? ""
      : `<small style="padding:4px 10px 6px;letter-spacing:.14em;text-transform:uppercase;font-weight:800">${TIER_NAME[a]} themes</small>`) +
    themeList()
      .map(
        ([n, i, o]) =>
          `<button class="it" data-act="setmood" data-t="${n}" data-m="${i}" aria-pressed="${e === n && t === i}"><span class="sw" style="background:${swatchBg(swatchOf(n + "." + i))}"></span>${o}</button>`,
      )
      .join("")
  );
}
const CODES =
    "en es fr de it pt ru zh-CN zh-TW ja ko ar hi af sq am hy as ay az bm eu be bn bho bs bg ca ceb ny co hr cs da dv doi nl eo et ee tl fi fy gl ka el gn gu ht ha haw iw hmn hu is ig ilo id ga jw kn kk km rw gom kri ku ckb ky lo la lv ln lt lg lb mk mai mg ms ml mt mi mr mni-Mtei lus mn my ne no or om ps fa pl pa qu ro sm sa gd nso sr st sn sd si sk sl so su sw sv tg ta tt te th ti ts tr tk ak uk ur ug uz vi cy xh yi yo zu".split(
      " ",
    ),
  LNAME = {
    "zh-CN": "Chinese (Simplified)",
    "zh-TW": "Chinese (Traditional)",
    iw: "Hebrew",
    jw: "Javanese",
    gom: "Konkani",
    kri: "Krio",
    "mni-Mtei": "Meiteilon (Manipuri)",
    hmn: "Hmong",
    tl: "Filipino",
  },
  extraLangs = {},
  MORE = [
    ["ab", "Abkhaz"],
    ["ace", "Acehnese", "id"],
    ["ach", "Acholi", "ug"],
    ["aa", "Afar", "et"],
    ["alz", "Alur", "ug"],
    ["av", "Avar", "ru"],
    ["awa", "Awadhi", "in"],
    ["ban", "Balinese", "id"],
    ["bal", "Baluchi", "pk"],
    ["bci", "Baoulé", "ci"],
    ["ba", "Bashkir", "ru"],
    ["btx", "Batak Karo", "id"],
    ["bts", "Batak Simalungun", "id"],
    ["bbc", "Batak Toba", "id"],
    ["bem", "Bemba", "zm"],
    ["bew", "Betawi", "id"],
    ["bik", "Bikol", "ph"],
    ["br", "Breton", "fr"],
    ["bua", "Buryat", "ru"],
    ["yue", "Cantonese", "hk"],
    ["ch", "Chamorro", "gu"],
    ["ce", "Chechen", "ru"],
    ["chk", "Chuukese", "fm"],
    ["cv", "Chuvash", "ru"],
    ["crh", "Crimean Tatar", "ua"],
    ["fa-AF", "Dari", "af"],
    ["din", "Dinka", "ss"],
    ["dov", "Dombe", "zw"],
    ["dyu", "Dyula", "ci"],
    ["dz", "Dzongkha", "bt"],
    ["fo", "Faroese", "fo"],
    ["fj", "Fijian", "fj"],
    ["fon", "Fon", "bj"],
    ["fr-CA", "French (Canada)", "ca"],
    ["fur", "Friulian", "it"],
    ["ff", "Fulani", "sn"],
    ["gaa", "Ga", "gh"],
    ["cnh", "Hakha Chin", "mm"],
    ["hil", "Hiligaynon", "ph"],
    ["hrx", "Hunsrik", "br"],
    ["iba", "Iban", "my"],
    ["jam", "Jamaican Patois", "jm"],
    ["kac", "Jingpo", "mm"],
    ["kl", "Kalaallisut", "gl"],
    ["kr", "Kanuri", "ng"],
    ["pam", "Kapampangan", "ph"],
    ["kha", "Khasi", "in"],
    ["cgg", "Kiga", "ug"],
    ["kg", "Kikongo", "cg"],
    ["ktu", "Kituba", "cd"],
    ["trp", "Kokborok", "in"],
    ["kv", "Komi", "ru"],
    ["ltg", "Latgalian", "lv"],
    ["lij", "Ligurian", "it"],
    ["li", "Limburgish", "nl"],
    ["lmo", "Lombard", "it"],
    ["luo", "Luo", "ke"],
    ["mad", "Madurese", "id"],
    ["mak", "Makassar", "id"],
    ["ms-Arab", "Malay (Jawi)", "my"],
    ["mam", "Mam", "gt"],
    ["gv", "Manx", "im"],
    ["mh", "Marshallese", "mh"],
    ["mwr", "Marwadi", "in"],
    ["mfe", "Mauritian Creole", "mu"],
    ["chm", "Meadow Mari", "ru"],
    ["min", "Minang", "id"],
    ["nhe", "Nahuatl (Eastern Huasteca)", "mx"],
    ["ndc-ZW", "Ndau", "zw"],
    ["nr", "Ndebele (South)", "za"],
    ["new", "Nepalbhasa (Newari)", "np"],
    ["bm-Nkoo", "NKo", "gn"],
    ["nus", "Nuer", "ss"],
    ["oc", "Occitan", "fr"],
    ["os", "Ossetian", "ge"],
    ["pag", "Pangasinan", "ph"],
    ["pap", "Papiamento", "cw"],
    ["pt-PT", "Portuguese (Portugal)", "pt"],
    ["pa-Arab", "Punjabi (Shahmukhi)", "pk"],
    ["kek", "Qʼeqchiʼ", "gt"],
    ["rom", "Romani", "ro"],
    ["rn", "Rundi", "bi"],
    ["se", "Sami (North)", "no"],
    ["sg", "Sango", "cf"],
    ["sat-Latn", "Santali (Latin)", "in"],
    ["sat", "Santali", "in"],
    ["crs", "Seychellois Creole", "sc"],
    ["shn", "Shan", "mm"],
    ["scn", "Sicilian", "it"],
    ["szl", "Silesian", "pl"],
    ["sus", "Susu", "gn"],
    ["ss", "Swati", "sz"],
    ["ty", "Tahitian", "pf"],
    ["ber-Latn", "Tamazight", "ma"],
    ["ber", "Tamazight (Tifinagh)", "ma"],
    ["tet", "Tetum", "tl"],
    ["bo", "Tibetan"],
    ["tiv", "Tiv", "ng"],
    ["tpi", "Tok Pisin", "pg"],
    ["to", "Tongan", "to"],
    ["tn", "Tswana", "bw"],
    ["tcy", "Tulu", "in"],
    ["tum", "Tumbuka", "mw"],
    ["tyv", "Tuvan", "ru"],
    ["udm", "Udmurt", "ru"],
    ["vec", "Venetian", "it"],
    ["war", "Waray", "ph"],
    ["wo", "Wolof", "sn"],
    ["sah", "Yakut", "ru"],
    ["yua", "Yucatec Maya", "mx"],
    ["zap", "Zapotec", "mx"],
    ["za", "Zhuang", "cn"],
  ];
MORE.forEach(([e, t, a]) => {
  (CODES.push(e), (LNAME[e] = t));
});
const ALIAS = { iw: "he", jw: "jv", tl: "fil" },
  unavailable = (e) =>
    Object.keys(extraLangs).length > 50 && e !== "en" && !extraLangs[e] && !extraLangs[ALIAS[e]];
function cmsLanguages() {
  const e = DB?.site?.cmsTranslator;
  return e && Array.isArray(e.languages) && e.languages.length ? e.languages : CODES;
}
function langName(e) {
  if (LNAME[e]) return LNAME[e];
  try {
    const t = new Intl.DisplayNames(["en"], { type: "language" }).of(e);
    if (t && t !== e) return t;
  } catch {}
  return extraLangs[e] || e;
}
function nativeName(e) {
  try {
    const t = new Intl.DisplayNames([e], { type: "language" }).of(e);
    return t && t !== e && t !== langName(e) ? t : "";
  } catch {
    return "";
  }
}
const curLang = () => {
  const e = getPref("nm_lang");
  return /^[A-Za-z-]{2,10}$/.test(e || "") ? e : "en";
};
function googCookie(e) {
  const t = location.hostname;
  [""]
    .concat(
      t && t.includes(".") ? [";domain=." + t.split(".").slice(-2).join("."), ";domain=" + t] : [],
    )
    .forEach((s) => {
      document.cookie =
        e === "en" ? `googtrans=;max-age=0;path=/${s}` : `googtrans=/en/${e};path=/${s}`;
    });
}
window.nmTranslateAfter = () => {
  ($$(".goog-te-combo option").forEach((e) => {
    e.value && (extraLangs[e.value] = e.textContent);
  }),
    popFor === "lang" && drawLangs($("#lq").value));
};
function loadTranslator() {
  if (window.__nmGT) return;
  ((window.__nmGT = 1),
    (window.googleTranslateElementInit = function () {
      try {
        new google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: !1 }, "gtbox");
      } catch {}
      setTimeout(() => {
        try {
          window.nmTranslateAfter();
        } catch {}
      }, 900);
    }));
  const e = document.createElement("script");
  ((e.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"),
    (e.async = !0),
    (e.onerror = () => {
      window.__nmGT = 0;
    }),
    document.head.appendChild(e));
}
function nmTransReload() {
  try {
    if (sessionStorage.getItem("nm_tr_once") === "1") {
      sessionStorage.removeItem("nm_tr_once");
      return;
    }
    sessionStorage.setItem("nm_tr_once", "1");
  } catch {}
  location.reload();
}
function whenCombo(e, t = 0) {
  const a = document.querySelector(".goog-te-combo");
  if (a && a.options.length > 1) return e(a);
  if (t > 100) return e(null);
  setTimeout(() => whenCombo(e, t + 1), 60);
}
function setLang(e) {
  (setPref("nm_lang", e),
    googCookie(e),
    saveFan({ lang: e }),
    closePop(),
    $$(".lang-pill").forEach((a) => {
      ((a.querySelector(".lp-c").textContent = abbr(e)),
        (a.querySelector(".lp-f").innerHTML = flag(e)),
        a.setAttribute("aria-label", "Translate, current language " + langName(e)));
    }));
  const t = document.documentElement;
  if (e === "en") {
    setTimeout(() => location.reload(), 200);
    return;
  }
  (loadTranslator(),
    whenCombo((a) => {
      if (!a) {
        (t.classList.remove("nm-translating"), nmTransReload());
        return;
      }
      const s = e === ALIAS[e] ? e : ALIAS[e] || e,
        n = [...a.options].find((r) => r.value && (r.value === e || r.value === s));
      if (!n) {
        nmTransReload();
        return;
      }
      (t.classList.add("nm-translating"),
        (a.value = n.value),
        a.dispatchEvent(new Event("change", { bubbles: !0 })),
        setTimeout(() => {
          curLang() === e &&
            !/translated-(ltr|rtl)/.test(t.className) &&
            a.dispatchEvent(new Event("change", { bubbles: !0 }));
        }, 900));
      const i = Date.now(),
        o = setInterval(() => {
          if (/translated-(ltr|rtl)/.test(t.className)) {
            (clearInterval(o), t.classList.remove("nm-translating"));
            try {
              sessionStorage.removeItem("nm_tr_once");
            } catch {}
          } else
            Date.now() - i > 4e3 &&
              (clearInterval(o),
              t.classList.remove("nm-translating"),
              /translated-(ltr|rtl)/.test(t.className) || nmTransReload());
        }, 60);
    }));
}
const NM_BLOCK = new Set(["ha", "ig", "kr", "tiv", "yo"]);
function drawLangs(e = "") {
  const t = $("#llist");
  if (!t) return;
  e = e.toLowerCase();
  const a = curLang();
  t.innerHTML =
    [
      ...new Set([
        ...cmsLanguages(),
        ...Object.keys(extraLangs).filter((s) => !Object.values(ALIAS).includes(s)),
      ]),
    ]
      .filter((s) => !NM_BLOCK.has(s))
      .sort((s, n) => {
        const i = ["en", "es", "fr", "de", "pt", "ar", "zh-CN", "hi", "ru", "it", "ja", "ko"],
          o = i.indexOf(s),
          r = i.indexOf(n);
        return (o < 0 ? 99 : o) - (r < 0 ? 99 : r) || langName(s).localeCompare(langName(n));
      })
      .filter((s) => (langName(s) + " " + nativeName(s) + " " + s).toLowerCase().includes(e))
      .map(
        (s) =>
          `<button class="it" data-act="setlang" data-c="${esc(s)}" aria-pressed="${s === a}">${flag(s)}<span>${esc(langName(s))}<small>${unavailable(s) ? "Not available on websites yet" : esc(nativeName(s))}</small></span></button>`,
      )
      .join("") || '<p class="it">No language found</p>';
}
function restorePrefs(e) {
  e.theme && (setPref("nm_theme", e.theme), applyTheme());
  const t = getPref("nm_lang");
  if (t && /^[A-Za-z-]{2,10}$/.test(t)) {
    e.lang !== t && saveFan({ lang: t });
    return;
  }
  e.lang &&
    e.lang !== "en" &&
    (setPref("nm_lang", e.lang), googCookie(e.lang), setTimeout(() => location.reload(), 50));
}
function notifsAll(e) {
  const t = [],
    a = (i, o, r, l = 0, c = "") => t.push({ id: i, t: o, go: r, at: l, d: c }),
    s = String(e.rank || "free").toLowerCase();
  ((NM_NOTES || []).forEach((i) => {
    const o = String(i.audience || "all").toLowerCase();
    (o === "all" ||
      o === s ||
      ((o === "free" || o === "regular") && (s === "free" || s === "regular")) ||
      (o === "subscribers" && s !== "free" && s !== "regular")) &&
      a(
        "n" + i.id,
        i.title,
        "home",
        Date.parse(
          String(i.created_at).replace(" ", "T") +
            (/[zZ]|[+-]\d\d:?\d\d$/.test(i.created_at) ? "" : "Z"),
        ) || 0,
        i.message || "",
      );
  }),
    DB.site.cmsNotifications?.welcome &&
      a("welcome-" + e.id, DB.site.cmsNotifications.welcome, "home", Date.parse(e.joined) || 0),
    DB.wallet
      .filter((i) => i.fanId === e.id && ["sent", "approved", "declined"].includes(i.status))
      .forEach((i) =>
        a(
          i.id + i.status,
          {
            sent: DB.site.cmsNotifications?.paymentSent || "Payment details are ready: ",
            approved: DB.site.cmsNotifications?.paymentApproved || "Approved: ",
            declined: DB.site.cmsNotifications?.paymentDeclined || "Declined: ",
          }[i.status] + (i.feature || "your request"),
          "wallet",
          i.date,
        ),
      ));
  const n = Date.parse(e.joined) || 0;
  if (
    (DB.site.posts
      .filter((i) => (i.status === "live" || i.at <= Date.now()) && i.at >= n)
      .forEach((i) =>
        a(
          "p" + i.id,
          (DB.site.cmsNotifications?.newPost || "New post: ") + (i.title || "from MELI"),
          "home",
          i.at,
          i.caption || "",
        ),
      ),
    DB.content.items
      .filter((i) => (i.created || 0) >= n)
      .forEach((i) =>
        a(
          "i" + i.id,
          (DB.site.cmsNotifications?.newContent || "New content: ") + i.title,
          "explore",
          i.created,
          i.caption || "",
        ),
      ),
    DB.content.comments
      .filter((i) => i.pm && i.fanId === e.id)
      .forEach((i) =>
        (i.replies || [])
          .filter((o) => o.from === "admin")
          .forEach((o) =>
            a(
              "r" + o.date,
              "MELI replied to your private comment",
              "explore",
              o.date,
              o.text || o.msg || o.message || "",
            ),
          ),
      ),
    e.demo)
  ) {
    const i = Date.now();
    [
      [
        "demo-1",
        "Welcome to Natural MELI, " + e.name + "!",
        "home",
        i - 6e4 * 3,
        "Your account is ready. Explore the dashboard, open a room, and read your free story teasers. New content from MELI lands here every week.",
      ],
      [
        "demo-2",
        "New story: Slow Surrender",
        "home",
        i - 36e5,
        "A brand new Premium story just dropped. Upgrade to Premium to read the full story, or open Stories to browse every title.",
      ],
      [
        "demo-3",
        "Payment approved: Premium · 1 month",
        "wallet",
        i - 5 * 36e5,
        "Your Premium plan payment was approved and your level has been updated. Thank you for supporting MELI.",
      ],
      [
        "demo-4",
        "MELI replied to your private comment",
        "explore",
        i - 26 * 36e5,
        "Thank you so much for the sweet message! I loved reading it and I can’t wait to share the next set with you.",
      ],
      [
        "demo-5",
        "Live show tonight: VIP Hour",
        "live",
        i - 50 * 36e5,
        "VIP Hour starts Sunday at 7:00 PM. Add it to your calendar from the Live page so you never miss it.",
      ],
    ].forEach((o) => a(...o));
  }
  return (
    e.flagged && a("flag", "Warning from management on your account", "home"),
    (e.restrictions || []).forEach((i) => a("x" + i, "Restricted: " + i, "home")),
    t.sort((i, o) => (o.at || 0) - (i.at || 0))
  );
}
window.NM_NS = { seen: new Set(), del: new Set() };
function seenSet(e) {
  return NM_NS.seen;
}
function nmSeenSave(e) {
  const t = e.filter((a) => !NM_NS.seen.has(a));
  (t.forEach((a) => NM_NS.seen.add(a)),
    t.length &&
      nmToken() &&
      nmApi("/api/member/notification-state", { seen: t.slice(0, 200) }).catch(() => {}));
}
const badge = (e) => (e ? `<em class="notranslate">${e > 99 ? "99+" : e}</em>` : "");
Object.assign(P, {
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
  xmark: '<path d="M6 6l12 12M18 6L6 18"/>',
});
function delSet(e) {
  return new Set(NM_NS.del);
}
function delSave(e, t) {
  const a = [...t].filter((n) => !NM_NS.del.has(n)),
    s = NM_NS.del.size > 0 && t.size === 0;
  ((NM_NS.del = new Set(t)),
    nmToken() &&
      (s
        ? nmApi("/api/member/notification-state", { reset_deleted: !0 }).catch(() => {})
        : a.length &&
          nmApi("/api/member/notification-state", { deleted: a.slice(0, 200) }).catch(() => {})));
}
function notifs(e) {
  const t = delSet(e);
  return notifsAll(e).filter((a) => !t.has(a.id));
}
const nfIcon = (e) =>
  e.go === "wallet"
    ? "wallet"
    : e.go === "live"
      ? "video"
      : /^r/.test(e.id)
        ? "msg"
        : e.id === "flag" || /^x/.test(e.id)
          ? "shield"
          : /^i/.test(e.id)
            ? "img"
            : /^p/.test(e.id)
              ? "book"
              : "star";
let nfT = 0;
function nfHtml(e) {
  const t = notifs(e).slice(0, 50),
    a = S.notifNew || new Set(),
    s = S.notifOpen,
    n = `<div class="nf-h"><div><b>Notifications</b><small>${t.length ? t.length + " in your history" : "All caught up"}</small></div><div class="nf-hb">${t.length ? `<button type="button" class="nf-clear${S.notifClr ? " ask" : ""}" data-act="notifclear">${S.notifClr ? "Confirm?" : I("trash", 14) + " Clear all"}</button>` : ""}<button type="button" class="nf-close" data-act="notifclose" aria-label="Close notifications">${I("xmark", 16)}</button></div></div>`,
    i = t.length
      ? `<div class="nf-list">${t
          .map((o) => {
            const r = s === o.id,
              l = a.has(o.id);
            return `<div class="nf-it${r ? " open" : ""}${l ? " new" : ""}"><button type="button" class="nf-row" data-act="notifopen" data-id="${esc(o.id)}" aria-expanded="${r}"><span class="nf-ic">${I(nfIcon(o), 18)}</span><span class="nf-tx"><span class="nf-t">${esc(o.t)}</span><small>${o.at ? ago(o.at) : ""}</small></span>${l ? '<i class="nf-dot"></i>' : ""}</button>${r ? `<div class="nf-full"><p>${esc(o.t)}</p>${o.d ? `<p class="nf-d">${esc(o.d)}</p>` : ""}${o.at ? `<small>${esc(new Date(o.at).toLocaleString())}</small>` : ""}<div class="nf-acts"><button type="button" class="btn gold sm" data-go="${esc(o.go)}">${I("eye", 14)} Open</button><button type="button" class="btn line sm" data-act="notifdel" data-id="${esc(o.id)}">${I("trash", 14)} Delete</button></div></div>` : `<button class="nf-x" type="button" data-act="notifdel" data-id="${esc(o.id)}" aria-label="Delete notification">${I("trash", 14)}</button>`}</div>`;
          })
          .join("")}</div>`
      : `<div class="nf-empty"><span>${I("bell", 26)}</span><b>No notifications</b><small>${esc(DB?.site?.cmsNotifications?.empty || "Updates about your requests and new content show up here.")}</small>${e.demo ? '<button type="button" class="btn line sm" data-act="notifreset">Restore demo notifications</button>' : ""}</div>`;
  return n + i;
}
function nfDraw() {
  const e = $("#pop[data-name=notifs]"),
    t = me();
  e && t && ((e.innerHTML = nfHtml(t)), e._place && e._place());
}
const LV_STEP = { free: 20, premium: 30, vip: 40 };
function points(e) {
  const t = DB.content.items.filter((i) => (i.likedBy || []).includes(e.id)).length,
    a = {};
  DB.content.comments
    .filter((i) => i.fanId === e.id)
    .forEach((i) => (a[i.cid] = Math.min(3, (a[i.cid] || 0) + 1)));
  const s = {};
  (DB.msgs[e.id] || [])
    .filter((i) => i.from === "fan")
    .forEach((i) => {
      const o = new Date(i.t).toDateString();
      s[o] = Math.min(10, (s[o] || 0) + 1);
    });
  const n = (i) => Object.values(i).reduce((o, r) => o + r, 0);
  return (
    t * 2 +
    n(a) * 5 +
    n(s) * 3 +
    DB.wallet.filter((i) => i.fanId === e.id && i.status === "approved").length * 25 +
    (e.photo ? 10 : 0) +
    (e.visits || []).length * 5
  );
}
function level(e) {
  const t = LV_STEP[e.rank] || 20,
    a = Math.max(0, points(e) - ((e.lvl && e.lvl.base) || 0)),
    s = Math.min(10, 1 + Math.floor(a / t));
  return {
    n: s,
    step: t,
    pct: s === 10 ? 100 : Math.round(((a % t) / t) * 100),
    left: s === 10 ? 0 : t - (a % t),
  };
}
function track(e) {
  const t = new Date().toISOString().slice(0, 10),
    a = !(e.visits || []).includes(t),
    s = !e.lvl || e.lvl.rank !== e.rank;
  if (!a && !s) return;
  let n = {};
  (mutate((i) => {
    const o = i.fans.find((r) => r.id === e.id);
    o &&
      (s && ((o.lvl = { rank: o.rank, base: o.lvl ? points(o) : 0 }), (n.lvl = o.lvl)),
      a && ((o.visits = [...(o.visits || []), t].slice(-120)), (n.visits = o.visits)));
  }),
    Object.keys(n).length && nmToken() && NM_ENT.fid === e.id && saveFan(n));
}
const themeBtn = () =>
    `<button class="hbtn tw-w-[38px] !tw-p-0" data-act="thememenu" data-pop aria-label="Theme: Satan, Glory, Lust or Romantic">${I({ night: "moon", heaven: "cloud", hell: "flame" }[curTheme()[0]] || "flame")}</button>`,
  ABBR = Object.fromEntries(
    "en:ENG es:SPA fr:FRA de:DEU it:ITA pt:POR ru:RUS zh-CN:CHN zh-TW:CHT ja:JPN ko:KOR ar:ARA hi:HIN ml:MAL ms:MSA mt:MLT mg:MLG mn:MON mr:MAR mi:MRI mai:MAI mk:MKD sk:SLK sl:SLV sm:SMO sv:SWE sw:SWA su:SUN sr:SRP st:SOT sn:SNA sd:SND si:SIN so:SOM sa:SAN nl:NLD fa:FAS ro:RON cs:CES el:ELL cy:CYM eu:EUS is:ISL hy:HYE ka:KAT my:MYA sq:SQI iw:HEB jw:JAV"
      .split(" ")
      .map((e) => e.split(":")),
  ),
  abbr = (e) => ABBR[e] || (e.length === 3 ? e : langName(e).slice(0, 3)).toUpperCase(),
  FLAG = Object.fromEntries(
    "en:us es:es fr:fr de:de it:it pt:pt ru:ru zh-CN:cn zh-TW:tw ja:jp ko:kr ar:sa hi:in af:za sq:al am:et hy:am as:in ay:bo az:az bm:ml be:by bn:bd bho:in bs:ba bg:bg ca:ad ceb:ph ny:mw co:fr hr:hr cs:cz da:dk dv:mv doi:in nl:nl et:ee ee:gh tl:ph fi:fi fy:nl gl:es ka:ge el:gr gn:py gu:in ht:ht ha:ng haw:us iw:il hmn:cn hu:hu is:is ig:ng ilo:ph id:id ga:ie jw:id kn:in kk:kz km:kh rw:rw gom:in kri:sl ku:tr ckb:iq ky:kg lo:la la:va lv:lv ln:cd lt:lt lg:ug lb:lu mk:mk mai:in mg:mg ms:my ml:in mt:mt mi:nz mr:in mni-Mtei:in lus:in mn:mn my:mm ne:np no:no or:in om:et ps:af fa:ir pl:pl pa:in qu:pe ro:ro sm:ws sa:in gd:gb nso:za sr:rs st:ls sn:zw sd:pk si:lk sk:sk sl:si so:so su:id sw:ke sv:se tg:tj ta:in tt:ru te:in th:th ti:er ts:za tr:tr tk:tm ak:gh uk:ua ur:pk uz:uz vi:vn cy:gb xh:za yo:ng zu:za"
      .split(" ")
      .map((e) => e.split(":")),
  );
MORE.forEach(([e, t, a]) => {
  a && (FLAG[e] = a);
});
const emojiFlag = (e) =>
    String.fromCodePoint(...[...e.toUpperCase()].map((t) => 127397 + t.charCodeAt(0))),
  flag = (e) => {
    const t = FLAG[e];
    return t ? "<span>" + emojiFlag(t) + "</span>" : "";
  },
  langBtn = () => {
    if (DB?.site?.cmsTranslator?.enabled === !1) return "";
    const e = curLang();
    return `<button class="hbtn sm notranslate lang-pill" data-act="langmenu" data-pop aria-label="Translate, current language ${esc(langName(e))}"><span class="lp-g">${I("globe", 13)}</span><span class="lp-c">${esc(abbr(e))}</span><span class="lp-f">${flag(e)}</span></button>`;
  },
  MENU_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="currentColor"><path d="M2 3q2.500 0 4 1.800Q12 8 18 4.800Q19.500 3 22 3v4.500Q12 10.500 2 7.500z"/><rect x="2" y="10.600" width="20" height="2.800" rx="1.400"/><path d="M2 21q2.500 0 4-1.800Q12 16 18 19.200Q19.500 21 22 21v-4.500Q12 13.500 2 16.500z"/></svg>',
  menuBtn = () =>
    `<button class="hbtn sm menu" data-act="menu" data-pop aria-label="Menu">${MENU_ICON}</button>`,
  row1 = (e, t) =>
    `<div class="tw-flex tw-items-center tw-justify-between tw-gap-2"><button class="notranslate tw-min-w-0" data-go="${e}" aria-label="Home">${LOGO}</button><div class="tw-flex tw-items-center tw-gap-2">${themeBtn()}${t}</div></div>`;
function topPublic() {
  return `<header class="top"><div class="wrap">${row1("landing", `<button class="hbtn main" data-go="login">${I("login")}Log in</button>`)}
  <div class="tw-flex tw-items-center tw-justify-between tw-mt-2">${menuBtn()}<div class="tw-flex tw-gap-2"><button class="hbtn sm" data-go="register">Join free</button>${langBtn()}</div></div></div></header>`;
}
const PAGE_TITLES = {
  live: "Live",
  explore: "Explore",
  features: "Features",
  feat: "Features",
  all: "All content",
  wallet: "Wallet",
  messages: "Inbox",
  profile: "My profile",
  regular: "My level",
  token: "Tokens",
  unlocks: "Unlocked",
  room: "Room",
  rooms: "Room",
  cloud9: "Cloud9",
  cloud9inside: "Cloud9",
};
function standaloneBar(e) {
  return `<div class="sbar"><div class="wrap"><button type="button" class="btn line sm" data-act="pageback" aria-label="Go back">${I("back", 14)} Back</button><b class="sbt">${esc((S.page === "all" && S.list === "stories" ? "Stories" : PAGE_TITLES[S.page]) || "")}</b><button type="button" class="btn gold sm" data-go="home" aria-label="Go to dashboard">${I("home", 14)} Dashboard</button></div></div>`;
}
function topMember(e) {
  const t = RANKS[e.rank] || RANKS.free,
    a = level(e),
    s = seenSet(e),
    n = notifs(e).filter((o) => !s.has(o.id)).length,
    i = S.page === "messages" ? 0 : unreadMsgs(e);
  return `<header class="top member-pinned"><div class="wrap">${row1("home", `<button class="hbtn main" data-act="logout">${I("logout")}Log out</button>`)}
  <div class="tw-flex tw-items-center tw-justify-between tw-mt-2">${menuBtn()}${langBtn()}</div>
  <div class="idc tw-flex tw-items-center tw-gap-3">
   <button class="pf" data-go="profile" aria-label="Edit profile and photo">${avatar(e, 56)}<span class="edit">${I("camera")}</span></button>
   <div class="tw-flex-1 tw-min-w-0"><div class="mut" style="font-size:12px">Welcome back</div><h2 class="notranslate">${esc(e.name)}</h2>
     <button class="lvl" data-act="lvlinfo" data-pop><span><b>${t.short} · Level ${a.n}</b><b>${a.n === 10 ? "Max" : a.pct + "%"}</b></span><i role="progressbar" aria-label="Level progress" aria-valuenow="${a.pct}" aria-valuemin="0" aria-valuemax="100"><u style="width:${a.pct}%"></u></i></button></div>
   <button class="ib bell" data-act="notifs" data-pop aria-label="Notifications, ${n} new">${I("bell")}${badge(n)}</button>
   <button class="ib mail${S.page === "messages" ? " on" : ""}" data-act="togglechat" data-pop aria-pressed="${S.page === "messages"}" aria-label="${S.page === "messages" ? "Close messages" : "Open messages, " + i + " new"}">${I("msg")}${badge(i)}</button>
  </div></div></header>`;
}
function profileEditor(e) {
  const t = (a, s, n, i = "text") =>
    `<div class="fr"><label for="${a}">${s}</label><input id="${a}" type="${i}" class="notranslate" value="${esc(n || "")}"></div>`;
  return `<div class="h-sec"><h2>Edit profile</h2></div><div class="card f">
   <div class="tw-flex tw-items-center tw-gap-4">${avatar(e, 76)}<div class="tw-flex tw-flex-wrap tw-gap-2"><button class="btn gold sm" data-act="pickphoto">${I("camera")}${e.photo ? "Change photo" : "Upload photo"}</button>${e.photo ? '<button class="btn line sm" data-act="delphoto">Remove</button>' : ""}</div></div>
   <input type="file" id="photoFile" accept="image/*" hidden>
   ${t("pn", "Full name", e.name)}${t("pu", "Username", e.username)}${t("pe", "Email", e.email, "email")}${t("pp", "Phone", e.phone, "tel")}
   <div class="fr"><label for="ps">State / region</label><input id="ps" value="${esc(e.state || "")}"></div>
   <div class="err" id="perr"></div><button class="btn gold full" data-act="saveprofile">Save changes</button></div>`;
}
(document.addEventListener("change", async (e) => {
  if (e.target.id !== "photoFile") return;
  const t = e.target.files[0];
  if (t)
    try {
      (saveFan({ photo: await shrink(t, 360) }), render(!0));
    } catch {
      toast("Could not read that image");
    }
}),
  Object.assign(ACTS, {
    storytier(e) {
      ((S.storyTier = e.t || "all"), render(!0));
    },
    storyread(e) {
      const t = me();
      if (!t) return;
      const a = storyList().find((i) => i.id === e.id);
      if (!a) return;
      if (!storyOpen(t, a)) {
        const i = RANKS[a.tier],
          o = TIER_NAME[a.tier];
        modal(
          `<button class="x" data-act="close" aria-label="Close">${I("x")}</button><div class="upg t-${a.tier}"><span class="upg-ic">${I(i.icon, 30)}</span><span class="stc-pill">${I("lock", 13)}${STORY_TIER[a.tier].pill}</span><h3>Unlock “${esc(a.title)}”</h3><p>Upgrade to <b>${o}</b> in order to have access to this book.</p><button class="btn gold full" data-act="rankbuy" data-rank="${a.tier}">${I("crown", 16)} Upgrade to ${o}</button><button class="btn line full" data-act="close">Maybe later</button></div>`,
        );
        return;
      }
      const s = a.tier !== "free" || tierOpen(t, "premium"),
        n = RANKS[a.tier];
      modal(
        `<button class="x" data-act="close" aria-label="Close">${I("x")}</button><div class="rd t-${a.tier}"><span class="stc-pill">${I(n.icon, 13)}${STORY_TIER[a.tier].pill}</span><h3>${esc(a.title)}</h3>${a.tag ? `<p class="rd-tag">${esc(a.tag)}</p>` : ""}${a.img ? `<img decoding="async" src="${esc(a.img)}" alt="" style="width:100%;border-radius:12px;margin:10px 0">` : ""}<div class="dsh-story${s ? "" : " rd-cut"}">${esc(s ? a.body : a.teaser)}</div>${s ? '<p class="mut rd-end">The end</p>' : `<button class="btn gold full" data-act="rankbuy" data-rank="premium">${I("crown", 16)} Continue reading with Premium</button>`}</div>`,
      );
    },
  }),
  Object.assign(ACTS, {
    menu(e, t) {
      const a = S.fanId ? me() : null,
        s = (r, l, c) => `<button class="it" data-go="${r}">${I(l, 18)}${c}</button>`,
        n = (r, l) =>
          `<button class="it" data-act="legal" data-k="${r}">${I("shield", 18)}${l}</button>`,
        i = a
          ? `<div class="mn-pin"><button class="it" data-go="home">${I("home", 18)}Home</button><button class="it wl" data-go="token" aria-label="Wallet, ${nf(tokens(a))} tokens">${I("wallet", 18)}<span class="wl-s"><small>Wallet</small><b class="notranslate">${nf(tokens(a))} <i>tk</i></b></span></button></div>`
          : "",
        o = a
          ? NAV.map((r) => s(r[0], r[2], r[1])).join("") +
            s("features", "grid", "Features") +
            s("regular", "star", "Rankings") +
            s("unlocks", "eye", "Unlocked content")
          : s("landing", "home", "Home") +
            s("login", "login", "Log in") +
            s("register", "user", "Join free");
      openPop(
        "menu",
        t,
        i +
          o +
          nmVibRow() +
          n("faq", "FAQ") +
          n("rules", "Community rules") +
          n("terms", "Terms & Conditions") +
          n("privacy", "Privacy Policy"),
      );
    },
    thememenu(e, t) {
      openPop("theme", t, themeHtml());
    },
    vibtoggle(e, t) {
      const a = !nmHapticsOn();
      try {
        localStorage.setItem("nm_haptics", a ? "on" : "off");
      } catch {}
      const s = t.closest(".vib") || t;
      s.setAttribute("aria-checked", a);
      const n = s.querySelector("em");
      (n && (n.textContent = a ? "On" : "Off"), a && nmHaptic("toggle"));
    },
    setmode(e) {
      (setPref("nm_mode", e.m), applyTheme(), closePop(), render(!0));
    },
    setmood(e) {
      themeAllowed(e.t, e.m) &&
        (setPref("nm_theme", e.t + "." + e.m),
        applyTheme(),
        saveFan({ theme: e.t + "." + e.m }),
        closePop(),
        nmWriteView(),
        render(!0));
    },
    langmenu(e, t) {
      (loadTranslator(),
        openPop(
          "lang",
          t,
          '<div class="notranslate"><input id="lq" placeholder="Search language" aria-label="Search language"><div id="llist"></div><small style="padding:8px">Powered by Google Translate</small></div>',
        ) && (drawLangs(), loadTranslator()));
    },
    setlang(e) {
      if (unavailable(e.c)) {
        toast(langName(e.c) + " is not available on websites yet");
        return;
      }
      setLang(e.c);
    },
    notifs(e, t) {
      const a = me();
      if (!a) return;
      const s = seenSet(a);
      if (
        ((S.notifNew = new Set(
          notifs(a)
            .filter((i) => !s.has(i.id))
            .map((i) => i.id),
        )),
        (S.notifOpen = null),
        (S.notifClr = 0),
        !openPop("notifs", t, nfHtml(a)))
      )
        return;
      try {
        nmSeenSave(notifsAll(a).map((i) => i.id));
      } catch {}
      const n = t.querySelector("em");
      n && n.remove();
    },
    pageback() {
      const e = NAVST.pop();
      if (!e) {
        go("home");
        return;
      }
      (S.page === "messages" && (S.msgReturn = null),
        NAV_KEEP.forEach((a) => {
          S[a] = e[a];
        }),
        (S.page = e.page));
      try {
        history.replaceState({ nmPage: e.page, nmY: e.y || 0 }, "", location.href);
      } catch {}
      NAV_BACKING = !0;
      try {
        render(!0);
      } finally {
        NAV_BACKING = !1;
      }
      const t = Math.max(0, +e.y || 0);
      (requestAnimationFrame(() => window.scrollTo(0, t)), nmWriteView({ page: S.page, y: t }));
    },
    notifclose() {
      ((S.notifClr = 0), clearTimeout(nfT), closePop());
      const e = document.querySelector("[data-act=notifs]");
      e && e.focus({ preventScroll: !0 });
    },
    notifopen(e) {
      ((S.notifOpen = S.notifOpen === e.id ? null : e.id), nfDraw());
    },
    notifdel(e) {
      const t = me();
      if (!t) return;
      const a = delSet(t);
      (a.add(e.id), delSave(t, a), S.notifOpen === e.id && (S.notifOpen = null), nfDraw());
    },
    notifclear() {
      const e = me();
      if (!e) return;
      if ((clearTimeout(nfT), !S.notifClr)) {
        ((S.notifClr = 1),
          nfDraw(),
          (nfT = setTimeout(() => {
            ((S.notifClr = 0), nfDraw());
          }, 3500)));
        return;
      }
      const t = delSet(e);
      (notifsAll(e).forEach((a) => t.add(a.id)),
        delSave(e, t),
        (S.notifClr = 0),
        (S.notifOpen = null),
        nfDraw(),
        toast("Notification history cleared"));
    },
    notifreset() {
      const e = me();
      e && (delSave(e, new Set()), nfDraw());
    },
    lvlinfo(e, t) {
      const a = me(),
        s = level(a);
      openPop(
        "lvl",
        t,
        `<div class="it"><span>${s.n === 10 ? "You reached Level 10 in this rank." : s.left + " points to Level " + (s.n + 1)}<small>Visit daily +5 · Like +2 · Comment +5 (3 per post) · Message +3 (10 a day) · Approved purchase +25 · Profile photo +10</small></span></div>`,
      );
    },
    pickphoto() {
      $("#photoFile").click();
    },
    delphoto() {
      (saveFan({ photo: "" }), render(!0));
    },
    saveprofile() {
      const e = me(),
        t = {
          name: $("#pn").value.trim(),
          username: $("#pu").value.trim(),
          email: $("#pe").value.trim(),
          phone: $("#pp").value.trim(),
          state: $("#ps").value.trim(),
        },
        a = (n) => {
          $("#perr").textContent = n;
        },
        s = (n) =>
          DB.fans.some((i) => i.id !== e.id && String(i[n]).toLowerCase() === t[n].toLowerCase());
      if (t.name.length < 2) return a("Enter your full name.");
      if (!/^[a-z0-9_]{3,20}$/i.test(t.username))
        return a("Username: 3–20 letters, numbers or underscore.");
      if (s("username")) return a("That username is taken.");
      if (!/^\S+@\S+\.\S+$/.test(t.email)) return a("Enter a valid email address.");
      if (s("email")) return a("That email is already registered.");
      (saveFan(t), render(!0));
    },
  }),
  document.addEventListener(
    "click",
    (e) => {
      (popFor && !e.target.closest("#pop,[data-pop]") && closePop(),
        e.target.closest("#pop [data-go],#pop [data-act=legal]") && closePop());
    },
    !0,
  ),
  document.addEventListener("change", (e) => {
    e.target.id === "rc" && $("#rp") && ($("#rp").placeholder = "+" + DIAL[e.target.value] + " …");
  }),
  document.addEventListener("input", (e) => {
    e.target.id === "lq" && drawLangs(e.target.value);
  }),
  document.addEventListener("keydown", (e) => {
    e.key === "Escape" && closePop();
  }));
function chatOpen(e) {
  ($("#cw").classList.toggle("open", e), $("#cwBtn").setAttribute("aria-expanded", String(e)));
}
function chatWidget(e) {
  const t = $("#cw");
  ((t.hidden = !e), e || chatOpen(!1));
}
($("#cwBtn").addEventListener("click", () => chatOpen(!$("#cw").classList.contains("open"))),
  document.addEventListener("click", (e) => {
    e.target.closest("#cwBtn") || chatOpen(!1);
  }),
  document.addEventListener("keydown", (e) => {
    e.key === "Escape" && chatOpen(!1);
  }));
const DOCS = {
    terms: {
      title: "Terms & Conditions",
      kicker: "Legal Agreement",
      intro:
        'Natural MELI · <a href="https://www.melinatural.com" target="_blank" rel="noopener noreferrer"><strong>www.melinatural.com</strong></a> · Last Updated: <strong>December 9, 2026</strong>',
      s: [
        {
          id: "eligibility",
          t: "Eligibility — 18+ Only",
          b: "<p>You must be at least 18 years old to access or use Natural MELI. By using this site, you represent and warrant that you are 18 or older, that you are not located in a jurisdiction where adult content or this service is prohibited, and that your use complies with all applicable laws.</p><p>Age verification may be required before access to certain content or features. No minors are permitted to access, register for, or use this service. If we learn that a person under 18 has accessed the service, we will terminate access and take appropriate action.</p>",
        },
        {
          id: "account",
          t: "Account Registration",
          b: '<p>You must provide accurate, complete, and current information when creating an account. You are responsible for maintaining the confidentiality of your password and for all activity that occurs under your account.</p><p>Notify us promptly at <a href="mailto:allmelinatural@gmail.com">allmelinatural@gmail.com</a> if you believe your account has been accessed without authorization. You may not transfer, sell, or share your account with another person.</p>',
        },
        {
          id: "acceptable-use",
          t: "Acceptable Use",
          b: "<p>You agree not to use Natural MELI for any unlawful purpose or in violation of these Terms. Prohibited conduct includes:</p><ul><li>Any content or conduct involving minors.</li><li>Non-consensual content or activity.</li><li>Illegal activity, harassment, doxing, or impersonation.</li><li>Recording, copying, or redistributing content.</li><li>Uploading malware or attempting to interfere with the service.</li><li>Scraping, automated collection, or unauthorized access.</li><li>Prostitution, sex trafficking, or exploitation.</li></ul><p>We may remove content and suspend or terminate accounts that violate this section.</p>",
        },
        {
          id: "user-content",
          t: "User-Generated Content",
          b: "<p>If you upload or submit content, you grant Natural MELI a worldwide, non-exclusive, royalty-free license to host, display, reproduce, and distribute that content in connection with the service.</p><p>You represent that every person depicted in your content is at least 18 years old, has consented to the recording and use of the content, and that the content does not violate any law or third-party right. We may review, remove, or restrict content at any time.</p>",
        },
        {
          id: "ip",
          t: "Performer Content & Intellectual Property",
          b: '<p>All content on Natural MELI is owned by Natural MELI, its performers, or its licensors and is protected by copyright and other intellectual property laws. Your use is limited to a personal, non-commercial, revocable license to view content through the service.</p><p>You may not copy, download, record, distribute, publicly display, or create derivative works from content without written permission.</p><div class="callout"><div><p class="callout-title">DMCA notices</p><div class="callout-text">Send copyright notices to <a href="mailto:allmelinatural@gmail.com">allmelinatural@gmail.com</a>. Include identification of the work, the material at issue, your contact information, and a good-faith statement.</div></div></div>',
        },
        {
          id: "payments",
          t: "Subscriptions, Payments & Refunds",
          b: '<p>Prices are shown in USD. Subscriptions automatically renew at the then-current price until you cancel. You may cancel anytime in your account settings; cancellation takes effect at the end of the current billing period.</p><p>All sales are final except where a billing error is confirmed. Billing statements use the discreet descriptor <strong>MELI MEDIA LLC</strong>.</p><div class="callout"><div><p class="callout-title">Chargebacks</p><div class="callout-text">Filing a chargeback for a valid charge may result in account termination and a ban from future purchases. For billing questions, contact us first at <a href="mailto:allmelinatural@gmail.com">allmelinatural@gmail.com</a>.</div></div></div>',
        },
        {
          id: "2257",
          t: "18 U.S.C. §2257 Compliance Statement",
          b: '<p>All models, actors, actresses, and other persons who appear in any visual depiction of actual sexually explicit conduct appearing on or contained in this site were over the age of eighteen years at the time of the creation of such depictions.</p><p>Records required under 18 U.S.C. §2257 and 28 C.F.R. Part 75 are maintained by the Custodian of Records. Custodian requests may be sent through:</p><p>Email: <a href="mailto:allmelinatural@gmail.com">allmelinatural@gmail.com</a> · Telegram: <a href="https://t.me/fluffymelina" target="_blank" rel="noopener noreferrer">@fluffymelina</a> · WhatsApp: <a href="https://wa.me/18606898246" target="_blank" rel="noopener noreferrer">+1 (860) 689-8246</a></p>',
        },
        {
          id: "disclaimers",
          t: "Disclaimers & Limitation of Liability",
          b: "<p>The service is provided “AS IS” and “AS AVAILABLE” without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, and non-infringement.</p><p>To the fullest extent permitted by law, Natural MELI’s total liability for any claim arising from these Terms or the service is capped at the amount you paid to Natural MELI in the six (6) months immediately before the event giving rise to the claim.</p>",
        },
        {
          id: "indemnification",
          t: "Indemnification",
          b: "<p>You agree to defend, indemnify, and hold harmless Natural MELI and its owners, performers, employees, and service providers from claims, damages, liabilities, and expenses arising from your use of the service, your content, or your violation of these Terms or applicable law.</p>",
        },
        {
          id: "termination",
          t: "Termination",
          b: "<p>We may suspend or terminate your access at any time if you violate these Terms, engage in fraud or abuse, or if required by law. You may close your account at any time in settings or by contacting us. Sections that by their nature should survive termination will survive, including intellectual property, payments, disclaimers, indemnification, and governing law.</p>",
        },
        {
          id: "governing-law",
          t: "Governing Law",
          b: '<p>These Terms are governed by the laws of the United States and the State of Connecticut, without regard to conflict-of-laws principles.</p><div class="callout"><div><p class="callout-title">Connecticut law applies</p><div class="callout-text">Any dispute arising from these Terms or the service is governed by United States and Connecticut law, subject to applicable federal law.</div></div></div>',
        },
        {
          id: "changes-terms",
          t: "Changes to Terms",
          b: "<p>We may update these Terms from time to time. Material changes will be reflected by updating the “Last Updated” date above. Continued use of the service after changes become effective means you accept the updated Terms.</p>",
        },
        {
          id: "contact-terms",
          t: "Contact Us",
          b: '<p>Questions about these Terms? Reach us through any channel below.</p><div class="contact-grid compact"><a class="contact-card" href="mailto:allmelinatural@gmail.com" rel="noopener noreferrer"><span class="contact-label">Email</span><span translate="no" class="contact-value notranslate">allmelinatural@gmail.com</span><span class="contact-note">General, DMCA &amp; privacy requests</span><span class="contact-action">Open Email</span></a><a class="contact-card" href="https://t.me/fluffymelina" target="_blank" rel="noopener noreferrer"><span class="contact-label">Telegram</span><span translate="no" class="contact-value notranslate">@fluffymelina</span><span class="contact-note">Direct messages</span><span class="contact-action">Open Telegram</span></a><a class="contact-card" href="https://wa.me/18606898246" target="_blank" rel="noopener noreferrer"><span class="contact-label">WhatsApp</span><span translate="no" class="contact-value notranslate">+1 (860) 689-8246</span><span class="contact-note">Direct messages</span><span class="contact-action">Open WhatsApp</span></a></div>',
        },
      ],
    },
    privacy: {
      title: "Privacy Policy",
      kicker: "Legal Agreement",
      intro:
        'Natural MELI · <a href="https://www.melinatural.com" target="_blank" rel="noopener noreferrer"><strong>www.melinatural.com</strong></a> · Last Updated: <strong>December 9, 2026</strong>',
      s: [
        {
          id: "collect",
          t: "Information We Collect",
          b: "<p><strong>Information you provide:</strong> name, email, username, date of birth, payment details handled through a payment processor, and identification when required for age verification.</p><p><strong>Automatic information:</strong> IP address, device and browser information, pages viewed, and interactions with the service.</p><p><strong>Third parties:</strong> information from payment, age-verification, hosting, and other service providers needed to operate the service.</p>",
        },
        {
          id: "use",
          t: "How We Use Your Information",
          b: '<p>We use information to verify that you are 18 or older, manage your account, process payments, prevent fraud and abuse, personalize and improve the service, provide support, and comply with legal obligations.</p><div class="callout"><div><p class="callout-title">What we do not do</p><div class="callout-text">We do <strong>not</strong> sell your personal information. We do <strong>not</strong> disclose your viewing history or preferences except as described in “How We Share.”</div></div></div>',
        },
        {
          id: "share",
          t: "How We Share",
          b: "<p>We share information only with:</p><ul><li><strong>Service providers</strong> that process payments, verify age, host the service, or provide support.</li><li><strong>Legal and safety recipients</strong> when required by law, to protect safety, or to investigate illegal activity — including reports to the National Center for Missing &amp; Exploited Children (NCMEC) where required.</li><li><strong>Business transferees</strong> in connection with a merger, sale, or transfer of assets.</li></ul><p>Payment statements use the discreet billing name <strong>MELI MEDIA LLC</strong>.</p>",
        },
        {
          id: "retention",
          t: "Data Retention",
          b: "<p>We retain account information while your account is active and for up to two (2) years after closure, unless a longer period is required by law. Payment records are retained as required by tax and financial law. Records required under 18 U.S.C. §2257 are retained as required by law.</p>",
        },
        {
          id: "cookies",
          t: "Cookies & Tracking",
          b: "<p>We use necessary cookies to keep you signed in and operate the service, preference cookies to remember settings, and analytics with IP anonymization to understand aggregate use.</p><p>We do not use cross-site adult advertising tracking. You can control cookies in your browser settings; some features may not work if necessary cookies are disabled.</p>",
        },
        {
          id: "rights",
          t: "Your Rights (US Privacy Laws)",
          b: '<p>Depending on your state of residence, you may have rights under laws such as the California Consumer Privacy Act / California Privacy Rights Act, including the right to know, access, delete, correct, and opt out of certain processing, and the right to non-discrimination for exercising your rights.</p><p>To submit a request, email <a href="mailto:allmelinatural@gmail.com">allmelinatural@gmail.com</a>. We may verify your identity before responding.</p>',
        },
        {
          id: "security",
          t: "Data Security",
          b: "<p>We use SSL/TLS encryption in transit, secure servers, and limited access controls. No method of transmission or storage is completely secure, so we cannot guarantee absolute security. Protect your account by using a strong, unique password.</p>",
        },
        {
          id: "children",
          t: "Children’s Privacy",
          b: '<p>Natural MELI is intended only for adults 18 or older. We do not knowingly collect personal information from minors. If you believe a minor has provided information, contact us at <a href="mailto:allmelinatural@gmail.com">allmelinatural@gmail.com</a> so we can delete it and take appropriate action.</p>',
        },
        {
          id: "international",
          t: "International Users",
          b: "<p>Natural MELI is operated in the United States and is intended for users in the United States. If you access the service from outside the United States, your information may be transferred to and processed in the United States.</p>",
        },
        {
          id: "changes-privacy",
          t: "Changes to Policy",
          b: "<p>We may update this Privacy Policy from time to time. Material changes will be reflected by updating the “Last Updated” date above. Continued use of the service after changes become effective means you accept the updated Policy.</p>",
        },
        {
          id: "contact-privacy",
          t: "Contact Us",
          b: '<p>Questions about privacy, or want to exercise a privacy right? Reach us through any channel below.</p><div class="contact-grid compact"><a class="contact-card" href="mailto:allmelinatural@gmail.com" rel="noopener noreferrer"><span class="contact-label">Email</span><span translate="no" class="contact-value notranslate">allmelinatural@gmail.com</span><span class="contact-note">General, DMCA &amp; privacy requests</span><span class="contact-action">Open Email</span></a><a class="contact-card" href="https://t.me/fluffymelina" target="_blank" rel="noopener noreferrer"><span class="contact-label">Telegram</span><span translate="no" class="contact-value notranslate">@fluffymelina</span><span class="contact-note">Direct messages</span><span class="contact-action">Open Telegram</span></a><a class="contact-card" href="https://wa.me/18606898246" target="_blank" rel="noopener noreferrer"><span class="contact-label">WhatsApp</span><span translate="no" class="contact-value notranslate">+1 (860) 689-8246</span><span class="contact-note">Direct messages</span><span class="contact-action">Open WhatsApp</span></a></div>',
        },
      ],
    },
  },
  LP = { k: null, i: 0, pushed: !1 };
function lpEl() {
  let e = $("#legalPage");
  return (
    e ||
      ((e = document.createElement("div")),
      (e.id = "legalPage"),
      (e.hidden = !0),
      e.setAttribute("role", "dialog"),
      e.setAttribute("aria-modal", "true"),
      document.body.appendChild(e)),
    e
  );
}
function lpHead() {
  const e = $("#lpHead");
  e &&
    LP.k &&
    (e.innerHTML = `<div class="lp-wrap lp-row"><button class="btn line sm" data-lp="back" aria-label="Back">${I("back", 18)}</button><span class="notranslate lp-logo">${LOGO}</span><span class="lp-row">${themeBtn()}${langBtn()}</span></div>`);
}
function lpUrl(e, t) {
  try {
    const a = location.pathname + location.search + (e ? "#" + e : "");
    (history[t ? "pushState" : "replaceState"](t ? { nmLp: 1 } : history.state, "", a),
      t && (LP.pushed = !0));
  } catch {}
}
function lpDraw() {
  const e = DOCS[LP.k],
    t = e.s.length,
    a = lpEl(),
    s = DOCS.terms.s[t && DOCS.terms.s.length - 1].b.replace(/^<p>.*?<\/p>/, "");
  (a.setAttribute("aria-label", e.title),
    (a.innerHTML = `<header class="lp-head" id="lpHead"></header><div class="lp-wrap">
  <div class="lp-tabs" role="tablist">${["terms", "privacy"].map((n) => `<button role="tab" data-lp="tab" data-k="${n}" aria-selected="${n === LP.k}">${esc(DOCS[n].title)}</button>`).join("")}</div>
  <h1>${esc(e.title)}</h1><p class="lp-meta">${e.intro}</p>
  <details class="lp-toc"><summary>On this page</summary><div><input id="lpq" type="search" placeholder="Search sections" aria-label="Search sections"><nav>${e.s.map((n, i) => `<button data-lp="go" data-i="${i}">${esc(n.t)}</button>`).join("")}</nav></div></details>
  ${e.s.map((n, i) => `<article class="lp-card" data-s="${i}"><h2>${esc(n.t)}</h2><p class="lp-pos">Section ${i + 1} of ${t}</p>${n.b}</article>`).join("")}
  <div class="lp-pager"><button class="btn line sm" data-lp="prev">Previous</button><b class="notranslate" id="lpCount"></b><button class="btn line sm" data-lp="next">Next section</button></div>
  <section class="lp-help"><h2>Contact <span class="notranslate">Natural MELI</span></h2><p class="lp-meta">Choose the channel that works best for you.</p>${s}</section></div>`),
    lpHead(),
    lpShow(0),
    (a.scrollTop = 0));
}
function lpShow(e, t) {
  const a = lpEl(),
    s = $$(".lp-card", a);
  ((LP.i = Math.max(0, Math.min(e, s.length - 1))),
    s.forEach((n, i) => {
      n.hidden = i !== LP.i;
    }),
    $$(".lp-toc nav button", a).forEach((n, i) =>
      n.setAttribute("aria-current", String(i === LP.i)),
    ),
    ($("#lpCount").textContent = LP.i + 1 + " / " + s.length),
    ($("[data-lp=prev]", a).disabled = !LP.i),
    ($("[data-lp=next]", a).disabled = LP.i === s.length - 1),
    t && s[LP.i].scrollIntoView({ block: "start" }));
}
function openLegalPage(e, t) {
  const a = lpEl(),
    s = !!LP.k;
  (closePop(),
    closeModal(),
    (LP.k = e),
    t || lpUrl(e, !s),
    (a.hidden = !1),
    document.documentElement.classList.add("lp-open"),
    lpDraw());
}
function hideLegalPage() {
  LP.k &&
    ((LP.k = null),
    (LP.pushed = !1),
    (lpEl().hidden = !0),
    document.documentElement.classList.remove("lp-open"),
    closePop());
}
function leaveLegalPage() {
  if (LP.pushed) {
    history.back();
    return;
  }
  (lpUrl("", !1), hideLegalPage());
}
function lpFromUrl() {
  const e = location.hash.slice(1);
  DOCS[e] ? e !== LP.k && openLegalPage(e, !0) : hideLegalPage();
}
(window.addEventListener("popstate", lpFromUrl),
  window.addEventListener("hashchange", lpFromUrl),
  document.addEventListener(
    "click",
    (e) => {
      if (LP.k && e.target.closest("[data-go]")) {
        (lpUrl("", !1), hideLegalPage());
        return;
      }
      const t = e.target.closest("[data-lp]");
      if (!t) return;
      const a = t.dataset.lp;
      a === "back"
        ? leaveLegalPage()
        : a === "tab"
          ? openLegalPage(t.dataset.k)
          : a === "prev"
            ? lpShow(LP.i - 1, !0)
            : a === "next"
              ? lpShow(LP.i + 1, !0)
              : a === "go" && (($(".lp-toc").open = !1), lpShow(+t.dataset.i, !0));
    },
    !0,
  ),
  document.addEventListener("input", (e) => {
    if (e.target.id !== "lpq") return;
    const t = e.target.value.toLowerCase(),
      a = $$("#legalPage .lp-card");
    $$(".lp-toc nav button").forEach((s, n) => {
      s.hidden = !(s.textContent + " " + a[n].textContent).toLowerCase().includes(t);
    });
  }),
  document.addEventListener(
    "keydown",
    (e) => {
      e.key === "Escape" && LP.k && !popFor && leaveLegalPage();
    },
    !0,
  ));
function start() {
  try {
    history.scrollRestoration = "manual";
  } catch {}
  (load(),
    nmRestoreView(),
    (window.NM_START === "login" || window.NM_START === "register") &&
      (S.fanId || (NM_RESTORE_VIEW = null)),
    mutate(() => {}),
    (lastRaw = readRaw()),
    applyTheme(),
    curLang() !== "en" && (googCookie(curLang()), loadTranslator()));
  try {
    history.replaceState(
      { nmPage: S.page, nmY: NM_RESTORE_VIEW ? NM_RESTORE_VIEW.y : 0 },
      "",
      location.href,
    );
  } catch {}
  ((location.hash === "#register" || window.NM_START === "register") && !S.fanId
    ? (S.page = "register")
    : S.fanId
      ? ["login", "register", "gjoin", "verify"].includes(S.page) && (S.page = "home")
      : (S.page = "login"),
    S.fanId && nmApplyView());
  try {
    navigator.storage && navigator.storage.persist && navigator.storage.persist();
  } catch {}
  if (S.fanId) {
    const t = $("#app");
    t &&
      (t.innerHTML =
        '<main class="pub"><div class="wrap"><p class="mut" style="text-align:center;margin-top:30vh">Loading…</p></div></main>');
  } else render();
  (nmRestoreScroll(),
    window.NM_IDLE_NOTICE &&
      setTimeout(
        () => toast("You were signed out after 15 minutes of inactivity. Please log in again."),
        400,
      ));
  const e = nmRestoreSession();
  if (
    (nmLoadAds(),
    nmLoadNotes(),
    nmLoadSite(),
    nmLoadContent(),
    lpFromUrl(),
    window.NM_START === "terms" || window.NM_START === "privacy")
  )
    try {
      openLegalPage(window.NM_START, !0);
    } catch {}
  nmFinishRestore(e);
}
start();
