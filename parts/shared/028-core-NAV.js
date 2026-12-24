const NAV = [
  ["rooms", "Room", "key"],
  ["favorites", "Favorites", "heart"],
  ["rewards", "Rewards", "gift"],
  ["explore", "Explore", "compass"],
  ["profile", "Profile", "user"],
];
function unreadMsgs(e) {
  return (typeof NM_CHAT < "u" && NM_CHAT.unread) || 0;
}
function navBar(e) {
  const t = DB.wallet.filter((s) => s.fanId === e.id && s.status === "sent").length,
    a = unreadMsgs(e);
  return `<nav class="nav" aria-label="Main"><div class="wrap">${NAV.map((s) => `<button class="${S.page === s[0] || (s[0] === "features" && S.page === "feat") || (s[0] === "rooms" && S.page === "room") ? "on" : ""}" data-go="${s[0]}">${document.documentElement.dataset.tier === "vip" ? `<span class="ph-orb">${I(s[2])}</span>` : document.documentElement.dataset.tier === "premium" ? `<span class="pm-tile">${I(s[2])}</span>` : I(s[2])}${s[1]}${s[0] === "rewards" && t ? `<span class="dot">${t}</span>` : ""}${s[0] === "messages" && a ? `<span class="dot">${a}</span>` : ""}</button>`).join("")}</div></nav>`;
}
function featStatus(e, t) {
  return blockedFeat(e, t)
    ? '<span class="chip r">Restricted</span>'
    : t === "token"
      ? `<span class="chip n">${nf(tokens(e))} tokens</span>`
      : t === "custom"
        ? has(e, t)
          ? '<span class="chip g">Approved</span>'
          : ""
        : (t === "sub" || t === "ppv" || t === "vip" || t === "visit" || t === "cloud9") &&
            has(e, t)
          ? '<span class="chip g">Unlocked</span>'
          : "";
}
const LISTS = {
    feats: { title: "Features", sub: "Everything you can unlock on Natural MELI." },
    latest: { title: "Latest Post", sub: "The newest posts, photos and videos." },
    photos: { title: "Photos", sub: "All photos." },
    videos: { title: "Videos", sub: "All videos." },
    vip: { title: "VIP Content", sub: "Private content for VIP members.", sid: "vip" },
  },
  newestFirst = (e) => e.slice().sort((t, a) => (a.created || 0) - (t.created || 0));
function listData(e) {
  const t = DB.content.items;
  return String(e).indexOf("set_") === 0
    ? {
        items: newestFirst(
          t.filter((a) => a.type === "photo" && dshShow(a) && dshTier(a.sid) === e.slice(4)),
        ),
        posts: [],
      }
    : e === "stories"
      ? { items: [], posts: dshStories().map((a) => a.p) }
      : e === "photos"
        ? { items: newestFirst(t.filter((a) => a.type === "photo")), posts: [] }
        : e === "videos"
          ? { items: newestFirst(t.filter((a) => a.type === "video")), posts: [] }
          : e === "vip"
            ? {
                items: newestFirst(t.filter((a) => a.sid === LISTS[e].sid)),
                posts: postsOf(LISTS[e].sid),
              }
            : e === "latest"
              ? {
                  mixed: [
                    ...t.map((s) => ({ t: "i", x: s, at: s.created || 0 })),
                    ...DB.site.posts
                      .filter((s) => s.status === "live" || s.at <= Date.now())
                      .map((s) => ({ t: "p", x: s, at: s.at })),
                  ].sort((s, n) => n.at - s.at),
                }
              : { items: [], posts: [] };
}
const tileOf = (e, t) => {
  const a = FEATS[t];
  return `<button class="tile" data-act="feat" data-k="${t}"><span class="st">${featStatus(e, t)}</span><span class="ic">${I(a.icon)}</span><b>${a.name}</b><small>${a.blurb}</small></button>`;
};
function slideSection(e, t) {
  const a = LISTS[t],
    s = listData(t);
  let n;
  return (
    s.mixed
      ? (n = s.mixed.slice(0, 10).map((i) => (i.t === "i" ? mediaTile(i.x, e) : postCard(i.x, e))))
      : (n = [
          ...s.items.slice(0, 10).map((i) => mediaTile(i, e)),
          ...(s.posts || []).slice(0, 4).map((i) => postCard(i, e)),
        ]),
    `<div class="h-sec"><h2>${a.title}</h2><button data-act="all" data-k="${t}">View all</button></div>${n.length ? `<div class="slider" aria-label="${a.title} – swipe sideways">${n.join("")}</div>` : '<div class="emp">No content has been published here yet. New photos and videos will appear after the creator posts them.</div>'}`
  );
}
let ROOMS = [
  {
    id: "velvet",
    name: "Velvet Lounge",
    icon: "✦",
    tag: "OPEN · PUBLIC",
    desc: "Your public / free chat room — soft, premium, everyone enters here first.",
    detail: "A relaxed public space to say hello, meet the community and join the conversation.",
    perks: [
      "Open entry for every signed-in fan",
      "Public community conversation",
      "The welcoming starting point",
    ],
    action: "messages",
    cta: "Enter the lounge",
    base: "rgba(199,133,92,.28)",
    glow: "rgba(244,179,125,.42)",
  },
  {
    id: "noir",
    name: "Noir Suite",
    icon: "♛",
    tag: "PRIVATE · 1-ON-1",
    desc: "Private 1-on-1 room — sounds exclusive, high-paying.",
    detail:
      "A private one-to-one experience. Requests can be sent to the creator for review and scheduling.",
    perks: [
      "Private one-to-one request",
      "Subject to creator availability",
      "Any fee or booking is confirmed before access",
    ],
    action: "features",
    cta: "View private options",
    base: "rgba(102,85,160,.30)",
    glow: "rgba(166,107,255,.45)",
  },
  {
    id: "mirage",
    name: "Mirage Room",
    icon: "✧",
    tag: "GROUP · TICKET SHOW",
    desc: "Group / Ticket Show room — limited access, disappears after.",
    detail:
      "A limited-time group show space. Ticketed sessions appear when scheduled by the creator.",
    perks: ["Group show and event access", "Limited ticket availability", "Time-limited sessions"],
    action: "live",
    cta: "View show schedule",
    base: "rgba(113,49,134,.28)",
    glow: "rgba(176,89,205,.4)",
  },
  {
    id: "afterhours",
    name: "After Hours",
    icon: "☾",
    tag: "PPV · EXCLUSIVE",
    desc: "PPV / Late-night exclusive content, customs and locked videos.",
    detail:
      "A late-night collection for pay-per-view releases, custom requests and locked video content.",
    perks: [
      "Pay-per-view content",
      "Custom content requests",
      "Locked videos unlock after approval",
    ],
    action: "features",
    cta: "Explore PPV content",
    base: "rgba(145,49,91,.30)",
    glow: "rgba(239,72,133,.42)",
  },
  {
    id: "vault",
    name: "The Vault",
    icon: "⬡",
    tag: "FAN CLUB · ARCHIVE",
    desc: "Fan club / subscription archive — all past content, VIPs only.",
    detail:
      "A members-only archive for past releases and fan-club exclusives. Access depends on your active subscription level.",
    perks: ["Past content archive", "Subscription-based access", "VIP members-only collection"],
    action: "unlocks",
    cta: "View unlocked archive",
    base: "rgba(177,133,43,.27)",
    glow: "rgba(230,181,74,.42)",
  },
];
function applyCmsExperience() {
  const e = DB?.site || {};
  (Array.isArray(e.cmsShows) && (SHOWS = e.cmsShows),
    e.cmsLive &&
      ((LIVE = Object.assign({}, LIVE, e.cmsLive)),
      e.cmsLive.timezone && (SHOW_TZ = e.cmsLive.timezone),
      e.cmsLive.timezoneLabel && (TZ_LABEL = e.cmsLive.timezoneLabel)),
    Array.isArray(e.cmsRooms) && e.cmsRooms.length && (ROOMS = e.cmsRooms),
    e.cmsFeatures &&
      Object.keys(e.cmsFeatures).forEach((t) => {
        FEATS[t] && Object.assign(FEATS[t], e.cmsFeatures[t]);
      }),
    e.cmsThemes &&
      typeof e.cmsThemes == "object" &&
      Object.keys(e.cmsThemes).length &&
      (e.cmsThemes.moods && (MOODS = e.cmsThemes.moods),
      Array.isArray(e.cmsThemes.themes) && (THEMES = e.cmsThemes.themes),
      e.cmsThemes.swatches && (SWATCH = e.cmsThemes.swatches)));
}
function roomSection() {
  return `<section class="room-section" id="roomSection"><button class="room-toggle" type="button" data-act="roomtoggle" aria-expanded="false"><span><strong>Room</strong><small>Choose your space · ${ROOMS.length} experiences</small></span><span class="chev">⌄</span></button><div class="room-drop"><div class="room-controls"><span>Slide to explore rooms</span><div class="room-arrows"><button type="button" data-act="roomscroll" data-dir="-1" aria-label="Previous rooms">‹</button><button type="button" data-act="roomscroll" data-dir="1" aria-label="Next rooms">›</button></div></div><div class="room-track" id="roomTrack">${ROOMS.map((e, t) => `<button class="room-card" type="button" data-room="${e.id}" style="--room-base:${e.base};--room-glow:${e.glow}"><span class="room-no">ROOM 0${t + 1} · ${e.tag}</span><span class="room-icon">${e.icon}</span><h3>${e.name}</h3><p>${e.desc}</p><span class="room-enter">EXPLORE ROOM <b>↗</b></span></button>`).join("")}</div></div></section>`;
}
function viewRooms(e) {
  return `<main><div class="wrap">${banners(e)}<h2 style="font-size:28px;margin-bottom:4px">Room</h2><p class="mut" style="margin-bottom:14px">Choose your space · ${ROOMS.length} experiences</p><div class="room-section open rm-page" id="roomSection"><div class="room-drop"><div class="room-track rm-stack" id="roomTrack">${ROOMS.map((t, a) => `<button class="room-card" type="button" data-room="${t.id}" style="--room-base:${t.base};--room-glow:${t.glow}"><span class="room-no">ROOM 0${a + 1} · ${t.tag}</span><span class="room-icon">${t.icon}</span><h3>${t.name}</h3><p>${t.desc}</p><span class="room-enter">EXPLORE ROOM <b>↗</b></span></button><a class="btn line full" style="text-decoration:none" href="room-chat.html?room=${t.id}">💬 Chat · ${t.name}</a>`).join("")}</div></div></div></div></main>`;
}
function viewRoom(e) {
  const t = ROOMS.find((a) => a.id === S.room) || ROOMS[0];
  return `<main><div class="wrap">${banners(e)}<button class="btn line sm" data-go="rooms" style="margin-bottom:13px">← Back to rooms</button><section class="room-detail" style="--room-base:${t.base};background:radial-gradient(circle at 90% 5%,${t.glow},transparent 48%),linear-gradient(145deg,rgba(255,255,255,.13),rgba(255,255,255,.035))"><div class="eyebrow">${t.tag}</div><div class="room-icon">${t.icon}</div><h2>${t.name}</h2><p>${t.detail}</p><a class="btn gold full" style="margin-bottom:12px;text-decoration:none" href="room-chat.html?room=${t.id}">💬 Open room chat</a><div class="room-perks">${t.perks.map((a) => `<div>✦ &nbsp;${a}</div>`).join("")}</div><button class="btn gold full" data-go="${t.action}">${t.cta} &nbsp; →</button></section></div></main>`;
}
