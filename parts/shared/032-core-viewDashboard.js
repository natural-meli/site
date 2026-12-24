const NM_DASH = {};
let NM_DASH_ACTIVE = null,
  NM_CLEAN = [];
function nmDashCleanup() {
  (NM_CLEAN.forEach((e) => {
    try {
      e();
    } catch {}
  }),
    (NM_CLEAN = []));
}
function nmSetTier(e) {
  nmDashCleanup();
  const t = document.documentElement;
  if (e) {
    const a = RANK_KEY(e);
    ((t.dataset.tier = a), (t.dataset.plan = a));
  } else (delete t.dataset.tier, delete t.dataset.plan);
}
function dashHelpers(e) {
  return {
    plan: RANK_KEY(e),
    member: e,
    esc,
    I,
    RANKS,
    TIER_NAME,
    avatar,
    rb,
    level,
    can: (a) => sectionOpen(a.sid, e),
    need: (a) => dshNeed(a.sid),
    data: {
      photos: dshItems("photo"),
      videos: dshItems("video"),
      sets: dshSets(e),
      stories: dshStories(),
      pick: { photos: dshPick(dshItems("photo"), e, 3), videos: dshPick(dshItems("video"), e, 2) },
      nextShow: nextShow(),
    },
    tiles: {
      photo: (a) => dshPhoto(a, e),
      video: (a) => dshVideo(a, e),
      set: (a) => dshSet(a),
      story: (a) => dshStory(a, e),
    },
    blocks: {
      banners: () => banners(e),
      adTop: () => dashAd(e),
      adMid: () => dashAdMid(e),
      adContent: () => adSlot("content"),
      demoBar: () => demoBar(e),
      tabs: () => dshTabs(e),
      rooms: () => roomSection(),
      live: () => (secOn("schedule") ? liveCard() : ""),
      stories: () => storySection(e),
      upsell: () => upsell(e),
    },
    section: dshSec,
    empty: dshEmpty,
    status: dshStatus,
    upgrade: dshUp,
  };
}
function viewDashboard(e) {
  const t = RANK_KEY(e),
    a = NM_DASH[t];
  if (((NM_DASH_ACTIVE = null), !a && t !== "free" && document.readyState === "loading"))
    return '<main class="nm-dash-boot" aria-busy="true"><div class="wrap"></div></main>';
  if (a && typeof a.render == "function")
    try {
      const s = a.render(e, dashHelpers(e));
      if (typeof s == "string" && s.trim()) return ((NM_DASH_ACTIVE = t), s);
    } catch (s) {
      console.error(
        "[NMDashboards] the " + t + " dashboard failed, showing the Regular dashboard instead.",
        s,
      );
    }
  return viewHome(e);
}
const TIER_GLYPH = { premium: "crown", vip: "diamond" };
function nmTierIcons(e) {
  const t = e && TIER_GLYPH[RANK_KEY(e)];
  !t ||
    !P[t] ||
    document.querySelectorAll("#app .logo svg.hx").forEach((a) => {
      a.innerHTML = P[t];
    });
}
function nmDashMount(e) {
  const t = $("#app");
  if ((t && t.classList.remove("pd-js"), !e || !NM_DASH_ACTIVE || NM_DASH_ACTIVE !== RANK_KEY(e)))
    return;
  const a = NM_DASH[NM_DASH_ACTIVE];
  if (a && typeof a.mount == "function") {
    const s = window.addEventListener;
    window.addEventListener = function (n, i, o) {
      return (NM_CLEAN.push(() => window.removeEventListener(n, i, o)), s.call(this, n, i, o));
    };
    try {
      a.mount(t, e, dashHelpers(e));
    } catch (n) {
      console.error("[NMDashboards] mount() failed", n);
    } finally {
      window.addEventListener = s;
    }
  }
}
(document.addEventListener("DOMContentLoaded", () => {
  try {
    document.querySelector(".nm-dash-boot") && render(!0);
  } catch {}
}),
  (window.NMDashboards = {
    plans: ["free", "premium", "vip"],
    has: (e) => !!NM_DASH[String(e).toLowerCase() === "regular" ? "free" : String(e).toLowerCase()],
    register(e, t) {
      if (
        ((e = String(e || "").toLowerCase()),
        e === "regular" && (e = "free"),
        !["free", "premium", "vip"].includes(e) || !t || typeof t.render != "function")
      )
        return (
          console.error(
            "[NMDashboards] register(plan, {render}) needs plan = regular | premium | vip and a render function.",
          ),
          !1
        );
      NM_DASH[e] = t;
      const a = "nm-dash-css-" + e;
      let s = document.getElementById(a);
      (s && s.remove(),
        t.css &&
          ((s = document.createElement("style")),
          (s.id = a),
          (s.textContent = t.css),
          (document.body || document.head).appendChild(s)));
      try {
        S.fanId && S.page === "home" && RANK_KEY(me()) === e && render(!0);
      } catch {}
      return !0;
    },
    unregister(e) {
      ((e = String(e || "").toLowerCase()), e === "regular" && (e = "free"), delete NM_DASH[e]);
      const t = document.getElementById("nm-dash-css-" + e);
      t && t.remove();
      try {
        S.fanId && S.page === "home" && render(!0);
      } catch {}
    },
  }));
function viewFavorites(e) {
  const t = newestFirst(DB.content.items.filter((a) => (a.likedBy || []).includes(e.id)));
  return `<main><div class="wrap">${banners(e)}<h2 style="font-size:28px;margin-bottom:4px">Favorites</h2><p class="mut" style="margin-bottom:14px">Everything you have liked, in one place.</p>${t.length ? `<div class="mgrid">${t.map((a) => mediaTile(a, e)).join("")}</div>` : '<div class="emp">Nothing saved yet. Open a photo or video and tap the heart to keep it here.</div><button class="btn gold full" style="margin-top:12px" data-go="home">Browse the dashboard</button>'}</div></main>`;
}
function viewRewards(e) {
  const t = level(e),
    a = RANKS[e.rank] || RANKS.free,
    s = DB.wallet.filter((i) => i.fanId === e.id && i.status === "sent").length,
    n = [
      ["Like a photo or video", "+2"],
      ["Comment on a post (up to 3 per post)", "+5"],
      ["Message MELI (up to 10 a day)", "+3"],
      ["Visit once a day", "+5"],
      ["Add a profile photo", "+10"],
      ["Get a purchase approved", "+25"],
    ];
  return `<main><div class="wrap">${banners(e)}<h2 style="font-size:28px;margin-bottom:4px">Rewards</h2><p class="mut" style="margin-bottom:14px">Earn points, level up and manage your tokens.</p>
  <div class="card dsh-rw"><div style="display:flex;align-items:center;gap:12px">${avatar(e, 52)}<div style="flex:1;min-width:0"><b class="notranslate">${esc(e.name)}</b><div style="margin-top:4px">${rb(e)}</div></div><div class="dsh-lv"><b>Level ${t.n}</b><small class="mut">of 10</small></div></div>
  <div class="dsh-bar" role="progressbar" aria-label="Level progress" aria-valuenow="${t.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${t.pct}%"></i></div>
  <p class="mut" style="font-size:13px">${t.n === 10 ? "You reached the top level." : t.left + " more points to reach Level " + (t.n + 1) + "."}</p></div>
  <div class="stats" style="margin-top:12px"><button class="gc" data-go="token"><b class="gc-t">Balance</b><span class="gc-m">${nk(tokens(e))} <small>tk</small></span><span class="gc-f"><b></b><b>Buy tokens</b></span></button><button class="gc" data-go="wallet"><b class="gc-t">Wallet</b><span class="gc-m">${s || "0"}</span><span class="gc-f"><b></b><b>Open</b></span></button><button class="gc" data-go="unlocks"><b class="gc-t">Unlocked</b><span class="gc-m">${unlockedCount(e)}</span><span class="gc-f"><b></b><b>View</b></span></button></div>
  <div class="h-sec"><h2>Ways to earn points</h2></div><div class="card dl">${n.map((i) => `<div><span>${i[0]}</span><b>${i[1]}</b></div>`).join("")}</div>
  ${NEXT_TIER[e.rank] ? `<div class="h-sec"><h2>Next level</h2></div><div class="card upsell"><b>${TIER_NAME[NEXT_TIER[e.rank][0]]}</b><p class="mut" style="font-size:13.5px;margin:4px 0 12px">Compare what each level includes and upgrade when you are ready.</p><button class="btn gold sm" data-go="regular">${I("crown", 14)} Compare levels</button></div>` : ""}
  </div></main>`;
}
function viewAll(e) {
  if (S.list === "stories") return viewStories(e);
  const t = S.list || "latest",
    a = LISTS[t] || LISTS.latest;
  let s;
  if (t === "feats") s = `<div class="grid2">${FEAT_ORDER.map((n) => tileOf(e, n)).join("")}</div>`;
  else {
    const n = listData(t);
    if (n.mixed)
      s = n.mixed.length
        ? `<div class="mgrid">${n.mixed
            .filter((i) => i.t === "i")
            .map((i) => mediaTile(i.x, e))
            .join("")}</div>${
            n.mixed.some((i) => i.t === "p")
              ? `<div class="stack" style="margin-top:12px">${n.mixed
                  .filter((i) => i.t === "p")
                  .map((i) => postCard(i.x, e))
                  .join("")}</div>`
              : ""
          }`
        : '<div class="emp">Nothing here yet.</div>';
    else {
      const i = a.sid,
        o = i ? sectionOpen(i, e) : !0,
        r = i && LOCK[i];
      s =
        (!o && r
          ? `<div class="card" style="margin-bottom:12px;text-align:center"><p class="mut" style="font-size:14px">This section is locked.</p><button class="btn gold sm" style="margin-top:10px" data-act="feat" data-k="${r}">${I("lock", 14)} Unlock this section</button></div>`
          : "") +
        (n.items.length
          ? `<div class="mgrid">${n.items.map((l) => mediaTile(l, e)).join("")}</div>`
          : "") +
        ((n.posts || []).length
          ? `<div class="stack" style="margin-top:12px">${n.posts.map((l) => postCard(l, e)).join("")}</div>`
          : "") +
        (!n.items.length && !(n.posts || []).length
          ? '<div class="emp">No content has been published here yet. New photos and videos will appear after the creator posts them.</div>'
          : "");
    }
  }
  return `<main><div class="wrap"><button class="btn line sm" data-go="home" style="margin-bottom:12px">${I("back", 14)} Home</button>${banners(e)}<h2 style="font-size:28px;margin-bottom:4px">${a.title}</h2><p class="mut" style="margin-bottom:14px">${a.sub}</p>${s}</div></main>`;
}
function viewExplore(e) {
  const t = sections();
  t.some((n) => n.id === S.sec) || (S.sec = t[0] ? t[0].id : null);
  const a = secOf(S.sec);
  let s = "";
  if (a) {
    const n = sectionOpen(a.id, e),
      i = LOCK[a.id],
      o = itemsOf(a.id),
      r = postsOf(a.id);
    if (
      ((s += `<div class="card" style="margin:6px 0 14px"><div class="eyebrow">${esc(a.name)}</div><h2 style="font-size:24px;margin:4px 0">${esc(a.subhead)}</h2><p class="mut" style="font-size:14.5px">${esc(a.context)}</p>${!n && i ? `<button class="btn gold sm" style="margin-top:12px" data-act="feat" data-k="${i}">${I("lock", 14)} Unlock this section</button>` : ""}</div>`),
      a.id === "contact")
    ) {
      const l = DB.site.contact;
      s += `<div class="card dl notranslate">${[
        ["mail", "Email", l.email],
        ["phone", "Phone", l.phone],
        ["phone", "WhatsApp", l.whatsapp],
        ["pin", "Address", l.address],
        ["clock", "Hours", l.hours],
        ["user", "Website", l.website],
        ["heart", "Instagram", l.instagram],
        ["heart", "TikTok", l.tiktok],
        ["heart", "X", l.x],
      ]
        .filter((c) => c[2])
        .map((c) => `<div><span>${c[1]}</span><b>${esc(c[2])}</b></div>`)
        .join("")}</div>`;
    }
    (a.id === "schedule" && (s += scheduleList(e)),
      a.id === "subscription" && (s += tiersBlock(e)),
      a.id === "faq" && (s += faqBlock()),
      a.id === "rules" && (s += rulesBlock()),
      o.length && (s += `<div class="mgrid">${o.map((l) => mediaTile(l, e)).join("")}</div>`),
      r.length &&
        (s += `<div class="stack" style="margin-top:12px">${r.map((l) => postCard(l, e)).join("")}</div>`),
      (o.length || r.length) && (s += adSlot("content")),
      !o.length &&
        !r.length &&
        !["contact", "schedule", "subscription", "faq", "rules"].includes(a.id) &&
        (s +=
          '<p class="mut" style="padding:10px 2px">No content has been published here yet. New photos and videos will appear after the creator posts them.</p>'));
  }
  return `<main><div class="wrap">${banners(e)}<div class="pills" role="tablist">${t.map((n) => `<button class="pill ${n.id === S.sec ? "on" : ""}" data-act="sec" data-id="${n.id}">${esc(n.name)}</button>`).join("")}</div>${s}</div></main>`;
}
const NM_ROOMS = [
  ["chat-and-chill", "Chat & Chill", "free"],
  ["members-night", "Members Night", "premium"],
  ["vip-lounge", "VIP Lounge", "vip"],
  ["vip-hour", "VIP Hour", "vip"],
];
function nmViewLive(u) {
  const pass = {},
    cards = NM_ROOMS.map(([f, name, tier]) => {
      const show = SHOWS.find((x) => x.title.toLowerCase() === name.toLowerCase()),
        o = show && occ(show),
        ok = tierOpen(u, tier),
        first = NM_ROOMS.find((x) => x[2] === tier)[0] === f,
        url = ok ? (show && show.url) || (first && LIVE.tier === tier && LIVE.embed) || "" : "",
        live = !!(o && o.live) || !!url,
        when = show ? `${DAYN[show.day]} ${fmtT(show.at)} ${TZ_LABEL}` : "Date to be announced";
      pass[f + ".html"] = { ok, title: name, when, live, url };
      return `<${ok ? `a href="live/${f}.html"` : "div"} class="card" style="display:flex;gap:12px;align-items:center;margin-top:12px;padding:18px;text-decoration:none;color:inherit"><span class="ic">${I(ok ? "video" : "lock", 22)}</span><span style="flex:1;min-width:0"><b style="font-size:18px;display:block">${name}</b><span class="mut" style="font-size:13px;display:block">${when}</span><span class="mut" style="font-size:13px"><span data-room-status="${f}">Checking…</span> · ${tier === "free" ? "Everyone" : tier === "vip" ? "VIP" : "Premium"}</span></span>${ok ? `<span class="btn line sm" role="button" tabindex="0" data-room-chat="${f}">💬 Chat</span>` : ""}${ok ? '<span class="btn gold sm">Enter</span>' : `<button class="btn line sm" data-act="feat" data-k="${TIER_FEAT[tier]}">Unlock</button>`}</${ok ? "a" : "div"}>`;
    }).join("");
  try {
    sessionStorage.setItem("nm_live", JSON.stringify(pass));
  } catch {}
  return `<main><div class="wrap">${banners(u)}<h2 style="font-size:26px;margin-bottom:4px">Live</h2><p class="mut">Tap a room to enter.</p>${cards}</div></main>`;
}
function viewLive(e) {
  const t = nextShow(),
    a = /^https:\/\//i.test(LIVE.embed || ""),
    s = tierOpen(e, LIVE.tier || "free"),
    n =
      a && s
        ? `<div class="player"><iframe src="${esc(LIVE.embed)}" allow="autoplay; fullscreen" allowfullscreen title="Live stream"></iframe></div>`
        : `<div class="player player-empty"><div class="pv"><span class="chip n">${I(a ? "lock" : "video", 13)} ${a ? "Members only" : "Offline"}</span><h3 style="font-size:24px">${a ? "Unlock to watch live" : "The stream opens here when the show goes live"}</h3>${a ? `<button class="btn gold sm" data-act="feat" data-k="${TIER_FEAT[LIVE.tier] || "sub"}">Unlock access</button>` : `<span class="mut" style="font-size:14px">Next up: <b class="nst">${esc(t.s.title)}</b> <span class="cdv notranslate">${cdLabel(t)}</span></span>`}</div></div>`;
  return `<main><div class="wrap">${banners(e)}<h2 style="font-size:26px;margin-bottom:4px">Live</h2><p class="mut" style="margin-bottom:14px">Watch live shows and never miss a session.</p>${n}
  <div class="card" style="margin-top:12px;display:flex;gap:12px;align-items:center;justify-content:space-between"><div style="min-width:0"><div class="mut" style="font-size:12.5px">${t.live ? "On the schedule now" : "Next show"}</div><b class="nst" style="font-size:16px">${esc(t.s.title)}</b><div class="mut" style="font-size:13px"><span class="nsw">${DAYN[t.s.day]} ${fmtT(t.s.at)}</span> · <span class="cdv notranslate">${cdLabel(t)}</span></div></div><button class="btn rose sm" data-go="messages">${I("msg", 14)} Say hi</button></div>
  <div class="card" style="margin-top:12px;display:flex;gap:12px;align-items:center;justify-content:space-between"><div><b>Enjoying the show?</b><div class="mut" style="font-size:13px">Send a tip to show some love.</div></div><button class="btn gold sm" data-act="feat" data-k="tip">${I("heart", 14)} Tip</button></div>
  ${secHead("schedule", "Weekly schedule")}${scheduleList(e)}</div></main>`;
}
function viewFeatures(e) {
  return `<main><div class="wrap">${banners(e)}<h2 style="font-size:26px;margin-bottom:4px">Features</h2><p class="mut" style="margin-bottom:14px">Everything you can unlock on Natural MELI.</p><div class="grid2">${FEAT_ORDER.map(
    (t) => {
      const a = FEATS[t];
      return `<button class="tile" data-act="feat" data-k="${t}"><span class="st">${featStatus(e, t)}</span><span class="ic">${I(a.icon)}</span><b>${a.name}</b><small>${a.blurb}</small></button>`;
    },
  ).join("")}</div><div class="h-sec"><h2>Compare levels</h2></div>${tiersBlock(e)}</div></main>`;
}
function viewFeat(e) {
  const t = S.feat,
    a = FEATS[t],
    s = DB.prices[t] || [],
    n = blockedFeat(e, t);
  return `<main><div class="wrap"><button class="btn line sm" data-go="features" style="margin-bottom:12px">${I("back", 14)} Features</button>${banners(e)}
  <div style="display:flex;align-items:center;gap:12px;margin-bottom:6px"><span class="tile" style="padding:0;border:0;background:none"><span class="ic">${I(a.icon)}</span></span><h2 style="font-size:28px">${a.name}</h2></div><p class="mut" style="margin-bottom:12px">${a.blurb}</p>
  ${t !== "token" && has(e, t) ? `<div class="ban" style="background:rgba(46,182,125,.12);border-color:var(--green);color:#9DEFC8">${I("check")}<div><b>${t === "custom" ? "You have an approved request" : "Unlocked"}</b><p>This feature is open on your account.</p></div></div>` : ""}
  ${n ? `<div class="ban rest">${I("lock")}<div><b>Restricted</b><p>This feature is restricted on your account until management lifts it.</p></div></div>` : ""}
  <div class="stack">${s.map((i) => `<div class="row"><span class="fn"><b>${esc(i.label)}</b></span><span class="price">${money(i.price)}${t !== "token" && tkTxt(i) ? `<small class="mut" style="display:block;font-size:11.5px;font-weight:600">or ${tkTxt(i)}</small>` : ""}</span><button class="btn gold sm" data-act="ask" data-k="${t}" data-id="${i.id}" ${n ? "disabled" : ""}>Request</button></div>`).join("") || '<p class="mut">No prices set yet.</p>'}</div>
  <p class="mut" style="font-size:13px;margin-top:14px">After you request, the creator sends you wallet details to pay. Upload your payment proof in <b>Wallet</b> and access opens as soon as it is approved.</p></div></main>`;
}
const STEP = { requested: 1, sent: 2, proof: 3, approved: 4, declined: 3 };
function viewWallet(e) {
  const t = DB.wallet.filter((n) => n.fanId === e.id).sort((n, i) => i.date - n.date),
    a = DB.site.payments.filter((n) => n.on),
    s = (n) => {
      const i = STEP[n.status] || 1,
        o = {
          requested: ["y", "Waiting for wallet"],
          sent: ["y", "Pay & upload proof"],
          proof: ["y", "Proof under review"],
          approved: ["g", "Approved"],
          declined: ["r", "Declined"],
        }[n.status] || ["n", n.status];
      return `<div class="card stack"><div style="display:flex;gap:10px;align-items:flex-start;justify-content:space-between"><div><b>${esc(n.activity)}</b><div class="mut" style="font-size:12.5px">${ago(n.date)}</div></div><span class="chip ${o[0]}">${o[1]}</span></div>
    <div class="steps">${[1, 2, 3, 4].map((r) => `<span class="${n.status === "declined" && r === 4 ? "" : r <= i ? "on" : ""}"></span>`).join("")}</div>
    ${n.status === "requested" ? `<p class="mut" style="font-size:13.5px">${n.paymentMode === "tokens" ? "Your token payment request is with management for approval. The tokens are reserved and will be returned if declined." : "Your request has been received. Management will send your payment details here."}</p>${n.requestNote ? `<p class="mut">Your note: ${esc(n.requestNote)}</p>` : ""}` : ""}
    ${n.status === "declined" ? `<p style="color:var(--bad);font-size:13.5px;font-weight:600">This request was declined.${n.adminResponse ? " " + esc(n.adminResponse) : ""} You can make a new request any time.</p>` : ""}
    ${n.status === "sent" ? `<div><div class="mut" style="font-size:12.5px;margin-bottom:4px">Amount to pay: <b style="color:var(--acct);font-size:16px">${esc(n.amount || "")}</b></div><div class="pbox">${esc(n.wallet || "")}</div></div><button class="btn gold" data-act="proofpick" data-id="${n.id}">${I("upload", 16)} Upload payment proof</button>` : ""}
    ${n.status === "proof" ? `<p class="mut" style="font-size:13.5px">Thanks! The creator is checking your payment proof.</p>${n.proof ? `<img decoding="async" src="${n.proof}" alt="Your payment proof" style="border-radius:12px;max-height:200px;object-fit:cover">` : ""}` : ""}
    ${n.status === "approved" ? `<p style="color:var(--ok);font-size:13.5px;font-weight:600">${I("check", 14)} Approved. <b>${esc(n.feature || "")}</b> is now open on your account.</p>` : ""}${n.kind === "cloud9-key" && n.cloud9Key ? `<div class="c9-key">${esc(n.cloud9Key)}</div><p class="mut" style="font-size:12px">${esc(n.cloud9Instructions || "Copy your key and enter it at the Cloud9 entrance.")}</p><button class="btn gold sm" data-go="cloud9">Open Cloud9 entrance</button>` : ""}</div>`;
    };
  return `<main><div class="wrap">${banners(e)}<h2 style="font-size:26px;margin-bottom:4px">Wallet</h2><p class="mut" style="margin-bottom:14px">Your payment requests and proofs.</p>
  <input type="file" id="proofFile" accept="image/*" hidden>
  <div class="stack">${t.map(s).join("") || '<div class="card" style="text-align:center"><p class="mut">No payment requests yet.</p><button class="btn gold sm" style="margin-top:10px" data-go="features">Browse features</button></div>'}</div>
  ${a.length ? `<div class="h-sec"><h2>Payment options</h2></div><div class="stack">${a.map((n) => `<div class="card"><b>${esc(n.type)}</b> <span class="mut">· ${esc(n.provider || "")}</span><div class="mut" style="font-size:13px;margin-top:4px">Request a wallet first so the creator can confirm the amount.</div></div>`).join("")}</div>` : ""}</div></main>`;
}
function viewMessages(e) {
  const t = (DB.msgs[e.id] || []).slice().sort((s, n) => s.t - n.t),
    a = isRestricted(e, "Send messages");
  return `<main><div class="wrap">${banners(e)}<h2 style="font-size:26px;margin-bottom:4px">Inbox</h2><p class="mut" style="margin-bottom:12px">Direct messages with the creator.</p>
  <div class="chat notranslate" id="chat">${t.map((s) => `<div class="b ${s.from === "fan" ? "out" : "in"}">${esc(s.text)}<small>${ago(s.t)}</small></div>`).join("") || '<p class="mut">Say hello 👋</p>'}</div>
  <div class="send" style="margin-top:12px"><input id="msgIn" placeholder="${a ? "Messaging is restricted" : "Type a message…"}" maxlength="600" ${a ? "disabled" : ""}><button class="btn gold" data-act="sendmsg" aria-label="Send" ${a ? "disabled" : ""}>${I("send", 18)}</button></div></div></main>`;
}
const TOKEN_PACKS = [50, 100, 200, 500, 800, 1200, 2e3, 3500, 5e3],
  tokenRate = () => Number(window.NM_CAT && NM_CAT.rate) || TOKEN_USD,
  tokenPrice = (e) => {
    const t = ((window.NM_CAT && NM_CAT.packs) || []).find(
      (a) => Number(a.token_amount) + Number(a.bonus_tokens || 0) === Number(e),
    );
    return t ? Number(t.price) : e * tokenRate();
  },
  unlockedItems = (e) =>
    DB.content.items.filter(
      (t) =>
        sectionOpen(t.sid, e) ||
        (e.access || []).some((a) => a === `Pay-per-view: ${t.title}`) ||
        (DB.site.serverFeatureAccess || []).some(
          (a) => a.feature_key === "ppv" && (a.item_key === t.id || a.item_title === t.title),
        ),
    ),
  unlockedCount = (e) => unlockedItems(e).length;
