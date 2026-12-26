let SHOW_TZ = "America/New_York",
  TZ_LABEL = "Eastern Time (ET)",
  LIVE = { embed: "", tier: "free" },
  SHOWS = [
    {
      day: 1,
      at: "20:00",
      len: 60,
      title: "Chat & Chill",
      desc: "Casual live chat. Ask anything.",
      tier: "free",
    },
    {
      day: 3,
      at: "21:00",
      len: 60,
      title: "Members Night",
      desc: "Premium hangout with polls and Q&A.",
      tier: "premium",
    },
    {
      day: 5,
      at: "22:00",
      len: 90,
      title: "VIP Lounge",
      desc: "A smaller, private session for VIP and up.",
      tier: "vip",
    },
    {
      day: 0,
      at: "19:00",
      len: 60,
      title: "VIP Hour",
      desc: "My most exclusive weekly session.",
      tier: "vip",
    },
  ];
const TIERS = [
    {
      k: "free",
      name: "Regular",
      perks: [
        "Browse public previews and posts",
        "Like and comment on eligible content",
        "Join public community areas",
        "Create a fan account",
      ],
    },
    {
      k: "premium",
      name: "Premium",
      perks: [
        "Everything in Regular",
        "Premium photos and videos",
        "Members-only features",
        "Priority replies",
      ],
    },
    {
      k: "vip",
      name: "VIP",
      perks: [
        "Everything in Premium",
        "VIP-only photos and videos",
        "VIP live sessions",
        "Priority VIP support",
      ],
    },
  ],
  HOW = [
    ["Create your account", "Join free with your email. It takes about a minute."],
    ["Pick what you want", "Choose a plan, pay-per-view item or custom request and tap Request."],
    [
      "Pay and upload proof",
      "Payment details are sent to your Wallet. Pay, then upload a screenshot.",
    ],
    [
      "Your access unlocks",
      "Once the management team approves your proof, your content opens right away.",
    ],
  ],
  FAQ = [
    [
      "Is joining free?",
      "Yes. Creating an account is free. You can browse previews, like and comment on free posts and join free live shows. Paid levels unlock more.",
    ],
    [
      "How to pay",
      "Pick what you want and follow the procedure given to you. Pay, upload a screenshot of your proof, and your access opens as soon as the management team approves it.",
    ],
    [
      "How long does approval take?",
      "As long as you meet the terms and conditions, approval usually takes only a few minutes, as soon as the management team reviews your payment and verifies that everything is accurate.",
    ],
    [
      "Is my information private?",
      "Yes. Your details are only used to run your account. Private messages are visible only to you and the management, and fan details are never shared.",
    ],
    [
      "Do memberships renew automatically?",
      "No. Nothing renews on its own. When your time ends, access ends unless you renew.",
    ],
    [
      "Are refunds available?",
      "Content is digital, so payments are non-refundable once access is unlocked. If something is wrong, message the management and it will be made right.",
    ],
    [
      "Can custom content be requested?",
      "Yes. Open Features, choose Custom request and describe your idea. The management will confirm what can be done, and the price, before you pay.",
    ],
    [
      "How do live shows work?",
      "Open the Live tab to see the weekly schedule and a countdown to the next show. Some shows are free and others are for Premium or VIP members.",
    ],
    [
      "What happens if the rules are broken?",
      "You may get a warning first. Repeated or serious problems can lead to restrictions, suspension or deletion of your account.",
    ],
  ],
  RULES = [
    "Adults only. You must be 18 or older.",
    "Be respectful. No harassment, hate, threats or pressure on the management or other fans.",
    "Keep content private. Never copy, record, share or sell anything from this site.",
    "No spam, ads or links to other creators or sites.",
    "Do not ask for or share personal details such as home address, workplace or private accounts.",
    "Only pay using the details sent to your Wallet, and only after you have made a request.",
    "Keep private chats private. Do not post or share messages from them.",
  ],
  LEGAL = {
    s2257: {
      title: "18 U.S.C. § 2257 Compliance Statement",
      body: [
        "All models, actors and other persons who appear in any visual depiction on this website were at least eighteen (18) years of age at the time the depiction was created.",
        "Records required by 18 U.S.C. § 2257 and 28 C.F.R. Part 75 are kept by the Custodian of Records: [Full legal name], [Street address], [City, State ZIP].",
      ],
    },
    dmca: {
      title: "DMCA and Content Removal",
      body: [
        "If you believe content on this site infringes your copyright, or you want something removed, email {email} with: a description of the work, where it appears on this site, your contact details, a statement that you act in good faith, and a statement under penalty of perjury that your notice is accurate and that you own or represent the owner of the rights.",
        "To report leaked or redistributed Natural MELI content, use the same email address. Valid notices are acted on promptly.",
      ],
    },
  },
  DAYN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  fmtT = (e) => {
    const [t, a] = e.split(":").map(Number);
    return (t % 12 || 12) + ":" + String(a).padStart(2, "0") + " " + (t < 12 ? "AM" : "PM");
  };
function occ(e) {
  if (e.iso) {
    const o = Date.parse(e.iso) - Date.now();
    return { s: e, ms: o, live: !!e.on || (o <= 0 && o > -(e.len || 60) * 6e4) };
  }
  const t = new Date(new Date().toLocaleString("en-US", { timeZone: SHOW_TZ })),
    [a, s] = e.at.split(":").map(Number),
    n = new Date(t);
  (n.setHours(a, s, 0, 0), n.setDate(n.getDate() + ((e.day - t.getDay() + 7) % 7)));
  let i = n - t;
  return (i <= 0 && (i += 7 * 864e5), { s: e, ms: i, live: i > 7 * 864e5 - (e.len || 60) * 6e4 });
}
function nextShow() {
  const e = SHOWS.map(occ);
  return e.find((t) => t.live) || e.reduce((t, a) => (a.ms < t.ms ? a : t));
}
const cdText = (e) => {
    const t = Math.max(0, Math.floor(e / 1e3)),
      a = Math.floor(t / 86400),
      s = Math.floor((t % 86400) / 3600),
      n = Math.floor((t % 3600) / 60),
      i = t % 60;
    return a ? `${a}d ${s}h ${n}m` : s ? `${s}h ${n}m ${i}s` : `${n}m ${i}s`;
  },
  cdLabel = (e) => (e.live ? "On air now" : "in " + cdText(e.ms)),
  tierOpen = (e, t) =>
    t === "free" ||
    t === "regular" ||
    (t === "premium" && has(e, "sub")) ||
    (t === "vip" && has(e, "vip")),
  TIER_FEAT = { premium: "sub", vip: "vip" },
  secOn = (e) => {
    const t = secOf(e);
    return !t || t.visible !== !1;
  },
  secHead = (e, t, a) => {
    const s = secOf(e);
    return `<div class="h-sec"><h2>${t}</h2>${a || ""}</div>${s && s.context ? `<p class="mut" style="margin:-6px 0 12px;font-size:14px">${esc(s.context)}</p>` : ""}`;
  };
function scheduleList(e) {
  return `<div class="stack">${SHOWS.map((t, a) => {
    const s = RANKS[t.tier] || RANKS.free,
      n = e && tierOpen(e, t.tier);
    return `<div class="show"><div class="dt"><b>${DAYN[t.day]}</b><small>${fmtT(t.at)}</small></div><div class="fn"><b>${esc(t.title)}</b><small>${esc(t.desc)}</small><span class="rb" style="--c:${s.color};justify-self:start;margin-top:4px">${I(s.icon, 12)}${t.tier === "free" ? "Free for all" : s.short + " and up"}</span></div>
    <div class="ac">${e ? (n ? `<button class="btn line sm" data-act="ics" data-i="${a}" aria-label="Add ${esc(t.title)} to calendar">${I("cal", 14)} Calendar</button>` : `<button class="btn gold sm" data-act="feat" data-k="${TIER_FEAT[t.tier] || "sub"}">${I("lock", 13)} Unlock</button>`) : ""}</div></div>`;
  }).join(
    "",
  )}</div><p class="mut" style="font-size:12.5px;margin-top:10px">All times are ${TZ_LABEL}.</p>`;
}
const termOf = (e) => {
    e = String(e || "");
    const t = /(\d+)\s*months?/i.exec(e);
    return t && +t[1] > 1
      ? t[1] + " Months"
      : /1\s*month|monthly|per month/i.test(e)
        ? "Monthly"
        : e.replace(/^[^·]*·\s*/, "");
  },
  tkOf = (e) => {
    if (!e) return 0;
    const t = Number(e.token_price);
    return t > 0
      ? t
      : e.token_price === void 0 && Number(e.price) > 0
        ? Math.round(Number(e.price) / TOKEN_USD)
        : 0;
  },
  tkTxt = (e) => {
    const t = tkOf(e);
    return t ? nf(t) + " TK" : "";
  };
function planList(e) {
  const t = DB.prices || {},
    a = t.sub || [],
    s = t.vip || [];
  return e === "premium"
    ? { k: "sub", a: a.filter((n) => !/plus/i.test(n.label)) }
    : e === "vip"
      ? { k: "vip", a: s.filter((n) => !/diamond/i.test(n.label)) }
      : { k: "sub", a: [] };
}
function pickTerm(e) {
  const t = planList(e.rank);
  if (!t.a.length) {
    toast("Subscription price is not configured yet.");
    return;
  }
  if (t.a.length === 1) {
    ACTS.ask({ k: t.k, id: t.a[0].id });
    return;
  }
  modal(
    `<button class="x" data-act="close" aria-label="Close">${I("x")}</button><h3>${esc((RANKS[e.rank] || {}).name || "Membership")}</h3><p class="mut">Choose how long you want to subscribe.</p><div class="stack" style="margin:12px 0 76px">${t.a.map((s) => `<button class="row" data-tp="${esc(s.id)}" style="display:flex;justify-content:space-between;align-items:center;gap:10px;text-align:left;padding:10px 14px"><span class="fn" style="text-align:left"><b>${esc(termOf(s.label))}</b>${tkOf(s) ? `<br><small class="mut">or ${nf(tkOf(s))} tokens</small>` : ""}</span><span class="price">${money(s.price)}</span></button>`).join("")}</div>`,
  )
    .querySelectorAll("[data-tp]")
    .forEach(
      (s) =>
        (s.onclick = () => {
          (closeModal(), ACTS.ask({ k: t.k, id: s.dataset.tp }));
        }),
    );
}
function tierPrice(e) {
  if (e === "free") return { main: "Free", lines: ["No payment needed"] };
  const t = planList(e).a,
    a = t[0];
  return e === "vip"
    ? {
        main: a ? money(a.price) + "/mo" : "",
        lines: a && tkOf(a) ? ["or " + nf(tkOf(a)) + " TK / month"] : [],
      }
    : {
        main: a ? "from " + money(a.price) + "/mo" : "",
        lines: t.map(
          (s) =>
            termOf(s.label) + " · " + money(s.price) + (tkOf(s) ? " · " + nf(tkOf(s)) + " TK" : ""),
        ),
      };
}
const tierCard = (e, t) => {
    const a = tierPrice(e.k),
      s = RANKS[e.k],
      n = (DB.site.cmsTiers || []).find((r) => r.key === (e.k === "free" ? "regular" : e.k)),
      i = n?.name || e.name,
      o = n?.benefits?.length ? n.benefits : e.perks;
    return `<div class="card tier ${t ? "cur" : ""}" style="--c:${s.color}"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="tn">${esc(i)}</span>${t ? '<span class="chip g">Your level</span>' : ""}</div><div class="pr">${esc(a.main)}</div>${a.lines.length ? `<div class="pl">${a.lines.map((r) => esc(r)).join("<br>")}</div>` : ""}<ul class="tl">${o.map((r) => `<li>${I("check", 14)}<span>${esc(r)}</span></li>`).join("")}</ul></div>`;
  },
  tiersBlock = (e) =>
    `<div class="tiers">${TIERS.filter((t) => {
      const a = (DB.site.cmsTiers || []).find((s) => s.key === (t.k === "free" ? "regular" : t.k));
      return !a || a.on !== !1;
    })
      .map((t) => tierCard(t, e && e.rank === t.k))
      .join(
        "",
      )}</div><p class="mut" style="font-size:12.5px;margin-top:10px">Token equivalents are calculated from the current membership prices.</p>`,
  collapse = (e, t) =>
    `<details class="cx"><summary class="h-sec" role="button"><h2>${e}</h2><span class="cx-ch">${I("chev", 22)}</span></summary><div class="cx-body">${t}</div></details>`,
  faqBlock = () =>
    `<div class="stack">${FAQ.map((e) => `<details class="faq"><summary>${esc(e[0])}${I("chev", 18)}</summary><p>${esc(e[1])}</p></details>`).join("")}</div>`,
  rulesBlock = () =>
    `<ul class="rules">${RULES.map((e) => `<li><span>${esc(e)}</span></li>`).join("")}</ul><p class="mut" style="font-size:13px;margin-top:10px">Breaking the rules can lead to a warning, feature restrictions, suspension or account deletion.</p>`,
  factsBlock = () =>
    `<div class="facts">${[
      ["pin", "Based in", "United States"],
      ["clock", "New content", "Every week"],
      ["video", "Live shows", SHOWS.length + " a week"],
      ["msg", "Replies", "Within 24 hours"],
    ]
      .map(
        (e) => `<div class="fact">${I(e[0])}<span><small>${e[1]}</small>${esc(e[2])}</span></div>`,
      )
      .join("")}</div>`;
function openLegal(e) {
  if (DOCS[e]) {
    openLegalPage(e);
    return;
  }
  let t, a;
  const s = DB.site.contact || {};
  if (e === "faq") ((t = "Frequently asked questions"), (a = faqBlock()));
  else if (e === "rules") ((t = "Community rules"), (a = rulesBlock()));
  else if (LEGAL[e])
    ((t = LEGAL[e].title),
      (a = `<div class="legal">${LEGAL[e].body.map((n) => `<p>${esc(n).replace("{email}", esc(s.email || "[your email]"))}</p>`).join("")}</div>`));
  else return;
  modal(
    `<button class="x" data-act="close" aria-label="Close">${I("x")}</button><h3>${t}</h3><div style="margin-top:10px">${a}</div>`,
  );
}
const NEXT_TIER = { free: ["premium", "sub"], premium: ["vip"], vip: null };
function upsell(e) {
  const t = NEXT_TIER[e.rank];
  if (!t) return "";
  const a = (DB.site.cmsTiers || []).find((n) => n.key === t[0]);
  if (a && a.on === !1) return "";
  const s = TIERS.find((n) => n.k === t[0]);
  return `<div class="card upsell" style="margin-top:12px"><h3 style="font-size:20px;margin-bottom:10px">Upgrade to ${esc(s.name)}</h3><ul class="tl" style="margin-bottom:14px">${s.perks
    .slice(0, 4)
    .map((n) => `<li>${I("check", 14)}<span>${esc(n)}</span></li>`)
    .join(
      "",
    )}</ul><button class="btn gold sm" data-act="feat" data-k="${t[1]}">See options</button></div>`;
}
function liveCard() {
  const e = nextShow();
  return `<div class="card live-card" style="margin:12px 0 14px;display:flex;gap:12px;align-items:center"><span class="tile" style="padding:0;border:0;background:none"><span class="ic">${I("video")}</span></span><div style="flex:1;min-width:0"><div class="mut" style="font-size:12.5px">${e.live ? "On the schedule now" : "Next live show"}</div><b class="nst">${esc(e.s.title)}</b><div class="mut" style="font-size:13px"><span class="nsw">${DAYN[e.s.day]} ${fmtT(e.s.at)}</span> · <span class="cdv notranslate">${cdLabel(e)}</span></div></div><button class="btn gold sm" data-go="live">Open</button></div>`;
}
function tick() {
  const e = $$(".cdv");
  if (!e.length) return;
  const t = nextShow();
  (e.forEach((a) => {
    a.textContent = cdLabel(t);
  }),
    $$(".nst").forEach((a) => {
      a.textContent = t.s.title;
    }),
    $$(".nsw").forEach((a) => {
      a.textContent = DAYN[t.s.day] + " " + fmtT(t.s.at);
    }));
}
setInterval(tick, 1e3);
let NM_ADS = null,
  NM_ADS_AT = 0;
function nmVisitorId() {
  try {
    let e = sessionStorage.getItem("nm_vid");
    return (
      e ||
        ((e = "nm-" + Math.random().toString(36).slice(2) + Date.now().toString(36)),
        sessionStorage.setItem("nm_vid", e)),
      e
    );
  } catch {
    return "nm-" + Date.now().toString(36);
  }
}
function nmAdEvent(e, t) {
  if (!(!e || /^dash-local/.test(String(e))))
    try {
      fetch(NM_API_BASE + "/api/ads/" + encodeURIComponent(e) + "/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event_type: t, visitor_id: nmVisitorId() }),
        keepalive: !0,
      }).catch(() => {});
    } catch {}
}
async function nmLoadAds() {
  try {
    const e = await fetch(NM_API_BASE + "/api/ads", {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!e.ok) throw new Error("ads " + e.status);
    const t = await e.json(),
      a = (Array.isArray(t.items) ? t.items : [])
        .slice()
        .sort((o, r) => String(o.id).localeCompare(String(r.id))),
      s = JSON.stringify(a) !== JSON.stringify(NM_ADS);
    ((NM_ADS = a), (NM_ADS_AT = Date.now()));
    const n = document.activeElement,
      i =
        (n && /^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName)) ||
        document.querySelector(".ovl") ||
        S.page === "messages";
    if (s && !i)
      try {
        render(!0);
      } catch {}
  } catch {}
}
document.addEventListener("visibilitychange", () => {
  !document.hidden && Date.now() - NM_ADS_AT > 3e5 && nmLoadAds();
});
function nmSetHero(e) {
  try {
    e &&
      /^https?:\/\//i.test(e) &&
      document.documentElement.style.setProperty(
        "--heroimg",
        'url("' + e.replace(/["\\]/g, "") + '")',
      );
  } catch {}
}
try {
  nmSetHero(sessionStorage.getItem("nm_hero_img") || "");
} catch {}
async function nmLoadSite() {
  try {
    const e = await fetch(NM_API_BASE + "/api/public/site-content", {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!e.ok) return;
    const t = await e.json(),
      a = t.content || t,
      s = a && a.site && a.site.hero && a.site.hero.image;
    if (s) {
      nmSetHero(s);
      try {
        sessionStorage.setItem("nm_hero_img", s);
      } catch {}
    }
  } catch {}
}
const NM_CONTENT_ROUTES = [
  "/api/content",
  "/api/public/content",
  "/api/gallery",
  "/api/public/gallery",
];
let NM_CT_AT = 0;
const NM_NOFILE =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"><rect width="16" height="9" fill="#2a1420"/></svg>',
  );
function nmMapContent(e) {
  const t = String(e.visibility || e.tier || e.access || "regular").toLowerCase(),
    a =
      t === "plus"
        ? "premium"
        : t === "vvip"
          ? "vip"
          : t === "premium" || t === "vip"
            ? t
            : "regular",
    s = a === "vip" ? "vip" : a === "premium" ? "gallery" : "home",
    n = String(e.type || e.content_type || "photo").toLowerCase() === "video" ? "video" : "photo",
    i = String(e.media_url || e.video_url || e.image_url || e.cover_image_url || "").trim(),
    o = String(e.thumbnail_url || e.cover_image_url || (n === "photo" ? i : "") || "").trim(),
    r = (n === "photo" ? i || o : o || i) || (e.locked ? NM_NOFILE : ""),
    l = String(e.body || e.description || "");
  return {
    id: "cms-media-" + e.id,
    title: String(e.title || "Untitled"),
    caption: String(e.excerpt || ""),
    body: l,
    thumb: r,
    tn: o || r,
    srvLocked: !!e.locked && !i && !o,
    blur: "",
    video: n === "video" ? i : "",
    type: n,
    category: String(e.category || e.category_name || ""),
    sid: s,
    views: Number(e.views || 0),
    likes: Number(e.likes || 0),
    locked: !1,
    visibility: a === "regular" ? "free" : a,
    created: Date.parse(e.published_at || e.created_at) || Date.now(),
    price: Number(e.price || 0),
    duration: e.duration,
  };
}
async function nmLoadContent() {
  let e = window.NM_SRV_ROUTE || "";
  const t = e ? [e].concat(NM_CONTENT_ROUTES.filter((a) => a !== e)) : NM_CONTENT_ROUTES;
  for (const a of t)
    try {
      const s = await fetch(NM_API_BASE + a + (a.indexOf("?") < 0 ? "?limit=200" : ""), {
        headers: Object.assign(
          { Accept: "application/json" },
          nmToken() ? { Authorization: "Bearer " + nmToken() } : {},
        ),
        cache: "no-store",
      });
      if (!s.ok) continue;
      const n = await s.json(),
        i = (d) => (Array.isArray(d) ? d : null),
        o =
          i(n) ||
          i(n.items) ||
          i(n.data) ||
          i(n.content) ||
          i(n.rows) ||
          (n.data && (i(n.data.items) || i(n.data.rows))) ||
          null;
      if (!o) continue;
      const r = o
          .filter(
            (d) =>
              d &&
              d.id != null &&
              !/^(draft|archived|inactive|hidden)$/i.test(String(d.status || "")) &&
              !(d.is_published === !1 || d.is_published === 0 || d.is_published === "0") &&
              (d.locked || d.media_url || d.thumbnail_url || d.cover_image_url || d.image_url || d.video_url),
          )
          .map(nmMapContent),
        l = window.NM_SRV_SIG || "",
        c = JSON.stringify(r);
      if (
        ((window.NM_SRV_SIG = c),
        (window.NM_SRV = r),
        (window.NM_SRV_ROUTE = a),
        (NM_CT_AT = Date.now()),
        c !== l)
      ) {
        const d = document.activeElement,
          u =
            (d && /^(INPUT|TEXTAREA|SELECT)$/.test(d.tagName)) ||
            document.querySelector(".ovl") ||
            S.page === "messages";
        if ((load(), !u))
          try {
            render(!0);
          } catch {}
      }
      return;
    } catch {}
}
const NM_SHOWS_BUILTIN = SHOWS;
async function nmLoadShows() {
  try {
    const e = await fetch(NM_API_BASE + "/api/live-shows", {
      headers: Object.assign(
        { Accept: "application/json" },
        nmToken() ? { Authorization: "Bearer " + nmToken() } : {},
      ),
      cache: "no-store",
    });
    if (!e.ok) return;
    const t = ((await e.json()).items || []).filter(
        (n) =>
          n.scheduled_at &&
          (n.status === "live" ||
            Date.parse(n.scheduled_at) + (n.duration_minutes || 60) * 6e4 > Date.now()),
      ),
      a = t.map((n) => {
        const i = new Date(new Date(n.scheduled_at).toLocaleString("en-US", { timeZone: SHOW_TZ })),
          o = String(n.visibility || "").toLowerCase();
        return {
          url: n.status === "live" ? n.streaming_url || "" : "",
          iso: n.scheduled_at,
          on: n.status === "live",
          day: i.getDay(),
          at: String(i.getHours()).padStart(2, "0") + ":" + String(i.getMinutes()).padStart(2, "0"),
          len: n.duration_minutes || 60,
          title: n.title,
          desc: n.description || "",
          tier: o === "vip" ? "vip" : o === "premium" || o === "subscribers" ? "premium" : "free",
        };
      });
    SHOWS = a.length ? a : NM_SHOWS_BUILTIN;
    const s = t.find(
      (n) => n.streaming_url && /^https:/i.test(n.streaming_url) && n.status === "live",
    );
    s && ((LIVE.embed = s.streaming_url), (LIVE.tier = a[t.indexOf(s)].tier));
  } catch {}
}
(nmLoadShows(),
  setInterval(() => {
    document.hidden || nmLoadShows();
  }, 3e5),
  document.addEventListener("visibilitychange", () => {
    !document.hidden && Date.now() - NM_CT_AT > 12e4 && (nmLoadContent(), nmLoadAds());
  }),
  setInterval(() => {
    document.hidden || (nmLoadContent(), nmLoadAds());
  }, 3e5));
const NM_ENT_PATH = String(window.NM_ENTITLEMENTS_PATH || "/api/member/entitlements");
let NM_ENT_AT = 0,
  NM_ENT_DIRTY = !1;
function nmEntDowngrade() {
  const e = NM_ENT.fid && (NM_ENT.rank !== "free" || NM_ENT.access.length);
  if ((nmResetEnt(), e && S.fanId)) {
    load();
    try {
      render(!0);
    } catch {}
  }
}
async function nmLoadEntitlements() {
  const e = S.fanId;
  if (!e) return;
  let t = "";
  try {
    t = sessionStorage.getItem("nm_api_token") || "";
  } catch {}
  if (!t || t === "local-session") {
    nmEntDowngrade();
    return;
  }
  try {
    const a = await fetch(NM_API_BASE + NM_ENT_PATH, {
      headers: { Accept: "application/json", Authorization: "Bearer " + t },
      cache: "no-store",
    });
    if (a.status === 401 || a.status === 403) {
      nmEntDowngrade();
      return;
    }
    if (!a.ok) return;
    const s = await a.json(),
      n = (s && s.entitlements) || s || {};
    if (S.fanId !== e) return;
    let i = String(n.rank || n.tier || "free").toLowerCase();
    ((i = i === "vvip" ? "vip" : i === "plus" ? "premium" : i),
      ["free", "premium", "vip"].includes(i) || (i = "free"));
    const o = n.expires_at ? Date.parse(n.expires_at) : 0;
    o && o < Date.now() && (i = "free");
    const r = {
        fid: String(e),
        rank: i,
        access: Array.isArray(n.access)
          ? n.access.filter((p) => typeof p == "string").slice(0, 200)
          : [],
        features: Array.isArray(n.features)
          ? n.features.filter((p) => p && typeof p.feature_key == "string").slice(0, 200)
          : [],
        matrix: Array.isArray(n.access_matrix)
          ? n.access_matrix
              .filter((p) => p && typeof p.name == "string" && Array.isArray(p.levels))
              .slice(0, 50)
          : [],
        expires: o || 0,
      },
      l = (p) =>
        (p || []).reduce((m, h) => {
          const g = /^(\d[\d,]*)\s*tokens?$/i.exec(h);
          return m + (g ? parseInt(g[1].replace(/,/g, "")) : 0);
        }, 0),
      c = NM_ENT.fid === String(e) ? l(NM_ENT.access) : null,
      d = l(r.access),
      u = JSON.stringify(r) !== JSON.stringify(NM_ENT) || NM_ENT_DIRTY;
    if (((NM_ENT = r), (NM_ENT_AT = Date.now()), u)) {
      load();
      const p = document.activeElement;
      if (
        (p && /^(INPUT|TEXTAREA|SELECT)$/.test(p.tagName)) ||
        document.querySelector(".ovl") ||
        S.page === "messages"
      )
        NM_ENT_DIRTY = !0;
      else {
        NM_ENT_DIRTY = !1;
        try {
          render(!0);
        } catch {}
      }
    }
    if (c !== null && d > c)
      try {
        toast("🎁 " + (d - c).toLocaleString("en-US") + " tokens were added to your wallet");
      } catch {}
  } catch {}
}
(document.addEventListener("visibilitychange", () => {
  !document.hidden && Date.now() - NM_ENT_AT > 2e3 && nmLoadEntitlements();
}),
  window.addEventListener("focus", () => {
    S.fanId && Date.now() - NM_ENT_AT > 2e3 && nmLoadEntitlements();
  }),
  setInterval(() => {
    !document.hidden && S.fanId && nmLoadEntitlements();
  }, 5e3));
let NM_NOTES = [],
  NM_NOTES_AT = 0;
async function nmLoadNotes() {
  try {
    const e = await fetch(NM_API_BASE + "/api/notifications?limit=50", {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!e.ok) throw new Error("notifications " + e.status);
    const t = await e.json(),
      a = Array.isArray(t.items) ? t.items : [],
      s = JSON.stringify(a) !== JSON.stringify(NM_NOTES);
    if (((NM_NOTES = a), (NM_NOTES_AT = Date.now()), s)) {
      const n = document.activeElement,
        i =
          (n && /^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName)) ||
          document.querySelector(".ovl") ||
          S.page === "messages";
      if (S.notifOpen === void 0 || !document.querySelector("#pop[data-name=notifs]")) {
        if (!i)
          try {
            render(!0);
          } catch {}
      } else
        try {
          nfDraw();
        } catch {}
    }
  } catch {}
}
(document.addEventListener("visibilitychange", () => {
  !document.hidden && Date.now() - NM_NOTES_AT > 6e4 && nmLoadNotes();
}),
  setInterval(() => {
    document.hidden || nmLoadNotes();
  }, 9e4),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target && e.target.closest ? e.target.closest("[data-ad-click]") : null;
      t && nmAdEvent(t.getAttribute("data-ad-click"), "click");
    },
    !0,
  ));
const AD_SEEN = new Set();
let adFlushT = 0;
/* Use the ad server's page only if it really returns a web page; otherwise show the saved ad code. */
function adLoadFrames() {
  document.querySelectorAll("iframe.adframe[data-own]").forEach(async (f) => {
    const url = f.getAttribute("data-own");
    f.removeAttribute("data-own");
    try {
      const r = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) });
      if (r.ok && /text\/html/i.test(r.headers.get("content-type") || "")) return void (f.src = url);
    } catch {}
    f.setAttribute("sandbox", "allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms");
    f.setAttribute("referrerpolicy", "no-referrer");
    f.srcdoc = f.getAttribute("data-fallback");
  });
}
function adFlush() {
  setTimeout(adLoadFrames, 0);
  (clearTimeout(adFlushT),
    (adFlushT = setTimeout(() => {
      $$("[data-ad-id]").forEach((e) => {
        const t = e.getAttribute("data-ad-id");
        !t || AD_SEEN.has(t) || (AD_SEEN.add(t), nmAdEvent(t, "impression"));
      });
    }, 600)));
}
function adFrameDoc(e) {
  const t = String(e.id).replace(/[^a-zA-Z0-9-]/g, "");
  return (
    '<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}body{display:flow-root;text-align:center}body>*{margin-left:auto;margin-right:auto}img{max-width:100%;height:auto}</style></head><body>' +
    String(e.ad_code || "") +
    '<script>(function(){function s(){var b=document.body,w=innerWidth,m;b.style.zoom=1;m=b.scrollWidth;if(w&&m>w)b.style.zoom=w/m;try{parent.postMessage({nmAd:"'+t+'",h:Math.ceil(b.getBoundingClientRect().height)},"*")}catch(e){}}addEventListener("load",s);addEventListener("resize",s);setTimeout(s,700);setTimeout(s,2500);setTimeout(s,6000);})();<\/script></body></html>'
  );
}
function adCodeOf(e) {
  for (const t of [e.ad_code, e.image_url, e.title]) {
    let a = String(t || "").trim();
    if (
      (/^&lt;/i.test(a) &&
        (a = a
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&quot;/g, '"')
          .replace(/&#0?39;/g, "'")
          .replace(/&amp;/g, "&")),
      /<\/?(script|iframe|ins|div|a|img)\b|<!--/i.test(a))
    )
      return a.replace(/[\u201C\u201D]/g, '"').replace(/[\u2018\u2019]/g, "'");
  }
  return String(e.ad_code || "").trim();
}
/* Use the ad's own page only when it is on a different origin from the website: that keeps it away from sign-ins. */
function adOwnPage(e) {
  try {
    const u = new URL(e.frame_url);
    return /^https?:$/.test(u.protocol) && u.origin !== location.origin ? u.href : "";
  } catch {
    return "";
  }
}
function adCard(e) {
  const t = adCodeOf(e);
  if (t) {
    e = Object.assign({}, e, { ad_code: t });
    const s = Math.min(900, Math.max(50, parseInt(e.ad_height, 10) || 250));
    return `<div class="adslot" data-ad-id="${esc(e.id)}"><small class="adlbl">ADVERTISEMENT</small><iframe class="adframe" data-adframe="${esc(String(e.id).replace(/[^a-zA-Z0-9-]/g, ""))}" title="Advertisement" loading="lazy" ${adOwnPage(e) ? `referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms allow-same-origin allow-top-navigation-by-user-activation" style="height:${s}px" data-own="${esc(adOwnPage(e))}" data-fallback="${esc(adFrameDoc(e))}"` : `referrerpolicy="no-referrer" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms" style="height:${s}px" srcdoc="${esc(adFrameDoc(e))}"`}></iframe></div>`;
  }
  if (!e.image_url && !e.title) return "";
  const a = `<div class="adslot" data-ad-id="${esc(e.id)}"><small class="adlbl">SPONSORED</small>${e.image_url ? `<img decoding="async" src="${esc(e.image_url)}" alt="${esc(e.title || "Sponsored")}" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px;margin-top:6px">` : ""}${e.title && !e.image_url ? `<div><b>${esc(e.title)}</b></div>` : ""}</div>`;
  return e.destination_url
    ? `<a href="${esc(e.destination_url)}" target="_blank" rel="noopener noreferrer sponsored" data-ad-click="${esc(e.id)}" style="display:block;text-decoration:none;color:inherit">${a}</a>`
    : a;
}
function adSlot(e) {
  const t = String(e).toLowerCase(),
    a = (NM_ADS !== null ? NM_ADS : DB.site.remoteAds || []).filter((s) => {
      const n = String(s.placement || "").toLowerCase();
      return t === "homepage"
        ? !n || /home|front|banner/.test(n)
        : n === t ||
            (t === "dashboard_top" && /^(dashboard[-_ ]?top|dashboard|top)$/.test(n)) ||
            (t === "dashboard_mid" && /^(dashboard[-_ ]?(mid|middle)|mid|middle)$/.test(n));
    });
  return a.length
    ? (adFlush(),
      `<div class="adspace" data-adspace="${esc(t)}" aria-label="Advertisement">${a.map(adCard).join("")}</div>`)
    : "";
}
window.addEventListener("message", (e) => {
  const t = e.data;
  if (!t || typeof t != "object" || !t.nmAd) return;
  const a = [...document.querySelectorAll("iframe.adframe")].find(
    (n) => n.contentWindow === e.source,
  );
  if (!a) return;
  const s = Math.round(Number(t.h));
  s >= 30 && (a.style.height = Math.min(900, s) + "px");
});
function banners(e) {
  let t = "";
  return (
    e.flagged &&
      (t += `<div class="ban warn" role="alert">${I("alert")}<div><b>Warning from management</b><p>Your account has been flagged for violating the committee rules. Please be careful to avoid further action such as suspension.</p></div></div>`),
    (e.restrictions || []).length &&
      (t += `<div class="ban rest">${I("lock")}<div><b>Some features are restricted on your account</b><p>${e.restrictions.map(esc).join(" · ")}</p><small>Until the restriction is lifted by management.</small></div></div>`),
    (DB.site.remoteBanners || []).forEach((a) => {
      const s = `<div class="ban" style="margin:10px 0;overflow:hidden">${a.image_url ? `<img decoding="async" src="${esc(a.image_url)}" alt="" style="width:100%;max-height:180px;object-fit:cover;border-radius:12px;margin-bottom:8px">` : ""}<div><b>${esc(a.title || "Announcement")}</b>${a.message ? `<p>${esc(a.message)}</p>` : ""}</div></div>`;
      t += a.destination_url
        ? `<a href="${esc(a.destination_url)}" target="_blank" rel="noopener noreferrer">${s}</a>`
        : s;
    }),
    (DB.site.remoteInstructions || []).forEach((a) => {
      t += `<div class="ban" style="margin:10px 0"><div><b>${esc(a.title || "Management update")}</b><p>${esc(a.instruction_text || "")}</p></div></div>`;
    }),
    (t += adSlot("homepage")),
    t
  );
}
function mediaTile(e, t) {
  const a = sectionOpen(e.sid, t),
    s = !a;
  return `<button class="mt ${s ? "lk" : ""}" data-act="${s ? "unlock" : "item"}" data-id="${e.id}" data-sid="${e.sid}" aria-label="${esc(e.title)}"><div class="im"><img decoding="async" src="${s && e.blur ? e.blur : e.tn || e.thumb}" alt="" loading="lazy" width="420" height="540">${e.type === "video" ? `<span class="tagv">${I("play", 11)} Video</span>` : ""}${s ? `<span class="lkb">${I("lock")}Unlock</span>` : e.type === "video" ? `<span class="ov pl">${I("play")}</span>` : ""}</div>
  <div class="meta"><b>${esc(e.title)}</b></div></button>`;
}
function postCard(e, t) {
  return `<div class="post ${sectionOpen(e.sid, t) ? "" : "lk"}">${e.img ? `<img decoding="async" src="${e.img}" alt="" loading="lazy">` : ""}<div>${e.title ? `<b>${esc(e.title)}</b>` : ""}${e.caption ? `<p class="mut" style="font-size:14px">${esc(e.caption)}</p>` : ""}<small class="mut">${ago(e.at)}</small></div></div>`;
}
const footer = () => {
    const e = DB.site.contact;
    return (
      adSlot("footer") +
      `<footer class="foot"><div class="wrap"><div class="fglass"><div class="cols"><div>${LOGO}<p style="margin-top:8px">${esc(DB.site.cmsText?.footer || "Adults only (18+). Please respect the community rules.")}</p></div>
  <div><b>Contact</b>${e.email ? `<div>${esc(e.email)}</div>` : ""}${e.phone ? `<div>${esc(e.phone)}</div>` : ""}${e.address ? `<div>${esc(e.address)}</div>` : ""}${e.hours ? `<div>${esc(e.hours)}</div>` : ""}</div>
  <div><b>Follow</b>${socials()}</div></div>
  <div class="flinks">${[
    ["terms", "Terms & Conditions"],
    ["privacy", "Privacy Policy"],
    ["rules", "Community Rules"],
    ["faq", "FAQ"],
    ["s2257", "18 U.S.C. § 2257"],
    ["dmca", "DMCA"],
  ]
    .map((t) => `<button data-act="legal" data-k="${t[0]}">${t[1]}</button>`)
    .join("")}</div>
  <p style="margin-bottom:6px">Natural MELI is an adult website intended for viewers 18 and older. Do not copy or redistribute any content.</p>© ${new Date().getFullYear()} Natural MELI. All rights reserved.</div></div></footer>`
    );
  },
  perks = (e) =>
    `<ul class="perks">${e.map(([t, a]) => `<li><span class="pk-i">${I(t, 17)}</span><span>${a}</span></li>`).join("")}</ul>`,
  PERK = {
    fav: ["heart", "Save favorites"],
    chat: ["msg", "Comment &amp; chat"],
    media: ["img", "Exclusive photos &amp; videos"],
    live: ["video", "Live shows"],
    bell: ["bell", "Get updates"],
    req: ["send", "Content requests"],
  };
