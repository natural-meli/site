function dshPhoto(e, t) {
  const a = sectionOpen(e.sid, t),
    s = dshNeed(e.sid),
    n = !a && e.blur ? e.blur : e.tn || e.thumb;
  return `<div class="dsh-ph${a ? "" : " lk"}"><div class="dsh-pw"><button class="dsh-im" type="button" data-act="${a ? "item" : "rankbuy"}" data-id="${e.id}" data-rank="${s}" aria-label="${esc(e.title)}"><img decoding="async" src="${esc(n)}" alt="" loading="lazy" width="300" height="400">${a ? `<span class="dsh-ub">${I("unlock", 14)}</span>` : `<span class="dsh-pad">${I("lock", 24)}</span>`}</button>${a ? "" : dshUp(s)}</div><b>${esc(e.title)}</b>${dshStatus(a, s)}</div>`;
}
function dshSets(e) {
  const t = DB.content.items.filter((i) => i.type === "photo" && dshShow(i)),
    a = [];
  ["free", "premium", "vip"].forEach((i) => {
    const o = newestFirst(t.filter((r) => dshTier(r.sid) === i));
    o.length &&
      a.push({ t: i, count: o.length, cover: o[0], open: sectionOpen(o[0].sid, e), sid: o[0].sid });
  });
  const s = a.filter((i) => i.open),
    n = a.filter((i) => !i.open);
  return n.length ? [s[s.length - 1], n[0]].filter(Boolean) : s.slice(-2);
}
function dshSet(e) {
  const t = dshNeed(e.sid),
    a = !e.open && e.cover.blur ? e.cover.blur : e.cover.tn || e.cover.thumb;
  return `<div class="dsh-card${e.open ? "" : " lk"}"><img decoding="async" src="${esc(a)}" alt="" loading="lazy"><button class="dsh-hit" type="button" data-act="${e.open ? "all" : "rankbuy"}" data-k="set_${e.t}" data-rank="${t}" aria-label="${TIER_NAME[e.t]} collection"></button><div class="dsh-cov"><b>${TIER_NAME[e.t]} collection</b><small>${e.count} photo${e.count > 1 ? "s" : ""}</small>${dshStatus(e.open, t)}</div>${e.open ? "" : `<span class="dsh-padc">${I("lock", 20)}</span>${dshUp(t)}`}</div>`;
}
function dshDur(e) {
  if (e == null || e === "") return "";
  if (typeof e == "number" || /^\d+$/.test(String(e))) {
    const t = +e;
    return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
  }
  return String(e);
}
function dshVideo(e, t) {
  const a = sectionOpen(e.sid, t),
    s = dshNeed(e.sid),
    n = !a && e.blur ? e.blur : e.tn || e.thumb,
    i = dshDur(e.duration);
  return `<div class="dsh-card${a ? "" : " lk"}"><img decoding="async" src="${esc(n)}" alt="" loading="lazy"><button class="dsh-hit" type="button" data-act="${a ? "item" : "rankbuy"}" data-id="${e.id}" data-rank="${s}" aria-label="${esc(e.title)}"></button><div class="dsh-cov dsh-vc"><span class="dsh-play">${I("play", 20)}</span><b>${esc(e.title)}</b>${i ? `<small>${esc(i)}</small>` : ""}${dshStatus(a, s)}</div>${a ? "" : dshUp(s)}</div>`;
}
function dshStories() {
  return DB.site.posts
    .map((e, t) => ({ p: e, pi: t }))
    .filter((e) => (e.p.status === "live" || e.p.at <= Date.now()) && (e.p.title || e.p.caption))
    .sort((e, t) => t.p.at - e.p.at);
}
function dshStory(e, t) {
  const a = e.p,
    s = sectionOpen(a.sid, t),
    n = dshNeed(a.sid),
    i = Math.max(
      1,
      Math.ceil(((a.title || "") + " " + (a.caption || "")).trim().split(/\s+/).length / 200),
    );
  return `<div class="dsh-card dsh-st${s ? "" : " lk"}">${a.img ? `<img decoding="async" src="${esc(a.img)}" alt="" loading="lazy">` : ""}<button class="dsh-hit" type="button" data-act="story" data-pi="${e.pi}" data-rank="${n}" aria-label="${esc(a.title || "Story")}"></button><div class="dsh-cov"><span class="dsh-bk">${I("book", 18)}</span><b>${esc(a.title || String(a.caption).slice(0, 40))}</b><small>Read time: ${i} min</small>${dshStatus(s, n)}</div>${s ? "" : dshUp(n)}</div>`;
}
const dshSec = (e, t, a, s, n) =>
    `<section class="dsh-sec"><div class="dsh-hd"><span class="dsh-hi">${I(e, 20)}</span><div><h2>${t}</h2><p>${a}</p></div>${s ? `<button class="dsh-all" type="button" data-act="all" data-k="${s}">View all${I("chev", 14)}</button>` : ""}</div>${n}</section>`,
  dshEmpty = (e) => `<div class="emp">${e}</div>`;
function dshTabs(e) {
  const t = e.rank === "regular" ? "free" : e.rank || "free",
    a = ["free", "premium", "vip"],
    s = Math.max(0, a.indexOf(t));
  return `<div class="dsh-tabs" role="group" aria-label="Your membership level">${a
    .filter(
      (i, o) =>
        o === s ||
        ((DB.site.cmsTiers || []).find((r) => r.key === (i === "free" ? "regular" : i)) || {})
          .on !== !1,
    )
    .map((i) => {
      const o = a.indexOf(i),
        r = RANKS[i],
        l = o === s;
      return `<button type="button" class="${l ? "on" : ""}${o > s ? " up" : ""}" data-go="regular" data-t="${i}"${l ? ' aria-current="true"' : ""}>${I(o > s ? "lock" : r.icon, 16)}<span>${r.short}</span></button>`;
    })
    .join("")}</div>`;
}
function viewHome(e) {
  const t = dshPick(dshItems("photo"), e, 3),
    a = dshPick(dshItems("video"), e, 2),
    s = dshSets(e),
    n = dshStories().slice(0, 4);
  return `<main class="dsh"><div class="wrap">${banners(e)}${dashAd(e)}
  ${demoBar(e)}<p class="dsh-intro">Here's what's waiting for you.</p>${dshTabs(e)}
  ${dshSec("img", "Photos", "Exclusive photos, just for you.", "photos", t.length ? `<div class="dsh-g3">${t.map((i) => dshPhoto(i, e)).join("")}</div>` : dshEmpty("No photos yet. New photos appear here when MELI posts them."))}
  ${roomSection()}
  ${dshSec("video", "Full videos", "Full-length videos made for you.", "videos", a.length ? `<div class="dsh-g2">${a.map((i) => dshVideo(i, e)).join("")}</div>` : dshEmpty("No full videos yet. They appear here as soon as they are published."))}
  ${secOn("schedule") ? liveCard() : ""}
  ${dashAdMid(e)}
  ${storySection(e)}
  ${adSlot("content")}
  </div></main>`;
}
