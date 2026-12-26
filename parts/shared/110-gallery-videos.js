/* Member Gallery (photos) and Videos pages. Uses the same access rules as the rest of the app. */
(function () {
  "use strict";
  const base = viewAll,
    st = { tier: "all", tab: "new", sort: "latest" },
    TIER = { free: "Free", premium: "Premium", vip: "VIP" },
    KIND = { free: "Free Preview", premium: "Premium Photo", vip: "VIP Exclusive" },
    ICON = { free: "gift", premium: "crown", vip: "diamond" };
  const isOpen = (x, m) => !x.srvLocked && sectionOpen(x.sid, m),
    src = (x, open) => (!open && x.blur ? x.blur : x.tn || x.thumb),
    img = (x, open) => `<img decoding="async" loading="lazy" alt="" src="${esc(src(x, open))}">`,
    buy = (x) => `data-act="rankbuy" data-rank="${dshNeed(x.sid)}"`,
    act = (x, open) => (open ? `data-act="item" data-id="${esc(x.id)}"` : buy(x));
  const tabs = (key, list) =>
    `<div class="gx-tabs" role="group">${list.map(([v, l]) => `<button type="button" class="gx-tab${st[key] === v ? " on" : ""}" aria-pressed="${st[key] === v}" data-gx="${key}" data-v="${v}">${l}</button>`).join("")}</div>`;
  const head = (title, sub, extra) =>
    `<div class="gx-head"><div><h1>${title}</h1><p class="gx-sub">${sub}</p></div>${extra || ""}</div>`;

  function photoCard(x, m) {
    const t = dshTier(x.sid),
      open = isOpen(x, m);
    return `<article class="gx-card${open ? "" : " gx-lk"}"><button type="button" class="gx-hit" ${act(x, open)} aria-label="${esc(x.title)}${open ? "" : ", locked"}"><span class="gx-img">${img(x, open)}<span class="gx-badge ${t}">${I(ICON[t], 15)} ${TIER[t]}</span>${open ? "" : `<span class="gx-pill"><i>${I("lock", 14)}</i>${t === "vip" ? "VIP Exclusive" : "Premium Content"}</span>`}</span><span class="gx-foot"><span class="gx-txt"><b>${esc(x.title)}</b><small>${KIND[t]}</small></span><span class="gx-round">${I(open ? "unlock" : "lock", 17)}</span></span></button></article>`;
  }
  function gallery(m) {
    const all = dshItems("photo"),
      list = st.tier === "all" ? all : all.filter((x) => dshTier(x.sid) === st.tier);
    return (
      head("Gallery", "Curated exclusive photos for members.") +
      tabs("tier", [["all", "All"], ["premium", "Premium"], ["vip", "VIP"], ["free", "Free"]]) +
      (list.length
        ? `<div class="gx-grid">${list.map((x) => photoCard(x, m)).join("")}</div>`
        : '<div class="gx-empty">No photos here yet. New photos appear after the creator posts them.</div>')
    );
  }

  const when = (x) =>
      x.created ? new Date(x.created).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "",
    time = (x) => (dshDur(x.duration) ? `<span class="gx-time">${esc(dshDur(x.duration))}</span>` : "");
  /* A video the member can watch: big play button. */
  function playCard(x) {
    const t = dshTier(x.sid),
      text = x.caption || "";
    return `<article class="gx-card"><button type="button" class="gx-hit" data-act="item" data-id="${esc(x.id)}" aria-label="Play ${esc(x.title)}"><span class="gx-img">${img(x, true)}<span class="gx-tag">${t === "free" ? "Preview" : TIER[t]}</span><span class="gx-play">${I("play", 24)}</span>${time(x)}</span><span class="gx-foot"><span class="gx-txt"><b>${esc(x.title)}</b>${text ? `<span class="gx-desc">${esc(text)}</span>` : ""}<small>${when(x)}</small></span></span></button></article>`;
  }
  /* A locked video: tall card on phones, compact card on wide screens. */
  function lockCard(x) {
    const t = dshTier(x.sid),
      vip = dshNeed(x.sid) === "vip",
      tag = `<span class="gx-tag paid ${t}">${vip ? "VIP" : "Premium"}</span>`,
      need = vip ? "VIP" : "Premium";
    return `<article class="gx-card gx-lk"><span class="gx-img">${img(x, false)}${tag}</span><div class="gx-cta"><span class="gx-round">${I(vip ? "diamond" : "lock", 26)}</span><b>${esc(x.title)}</b><p>${vip ? "This video is for VIP members only." : "Unlock this video and more with Premium."}</p><button type="button" class="gx-unlock" ${buy(x)}>${vip ? "Unlock VIP Access" : "Unlock Now"} &rsaquo;</button></div><div class="gx-wide"><span class="gx-img">${img(x, false)}${tag}<span class="gx-mid">${I("lock", 30)}</span>${time(x)}</span><span class="gx-foot"><span class="gx-txt"><b>${esc(x.title)}</b><small>Unlock with ${need}</small></span></span><button type="button" class="gx-unlock-s" ${buy(x)}>Unlock Now</button></div></article>`;
  }
  function videos(m) {
    let list = dshItems("video");
    if (st.tab === "fav") list = list.filter((x) => (x.likedBy || []).includes(m.id));
    if (st.sort !== "latest") list = list.slice().sort((a, b) => (b[st.sort] || 0) - (a[st.sort] || 0));
    const previews = list.filter((x) => dshTier(x.sid) === "free" && isOpen(x, m)),
      full = list.filter((x) => !previews.includes(x));
    const sort = `<select class="gx-sort" data-gxsort aria-label="Sort videos">${[["latest", "Latest uploads"], ["views", "Most viewed"], ["likes", "Most liked"]].map(([v, l]) => `<option value="${v}"${st.sort === v ? " selected" : ""}>${l}</option>`).join("")}</select>`;
    const sec = (title, cls, html) =>
      `<section class="gx-sec"><div class="gx-h"><h2>${title}</h2></div><div class="${cls}">${html}</div></section>`;
    return (
      head("Videos", "Explore the latest videos.", sort) +
      tabs("tab", [["new", "Newest"], ["fav", "Favorites"]]) +
      (previews.length ? sec("Preview Videos", "gx-grid", previews.map(playCard).join("")) : "") +
      (full.length
        ? sec("Full Videos", "gx-full", full.map((x) => (isOpen(x, m) ? playCard(x) : lockCard(x))).join(""))
        : "") +
      (list.length
        ? ""
        : `<div class="gx-empty">${st.tab === "fav" ? "No favorite videos yet. Tap the heart on a video to keep it here." : "No videos here yet. New videos appear after the creator posts them."}</div>`)
    );
  }

  viewAll = function (m) {
    const k = S.list;
    if (k !== "photos" && k !== "videos" && !/^set_/.test(k || "")) return base(m);
    if (/^set_/.test(k)) {
      st.tier = k.slice(4);
      S.list = "photos";
    }
    const top = banners(m).trim();
    return `<main>${top ? `<div class="wrap">${top}</div>` : ""}<div class="gx">${S.list === "videos" ? videos(m) : gallery(m)}</div></main>`;
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-gx]");
    if (b) {
      st[b.dataset.gx] = b.dataset.v;
      render(!0);
    }
  });
  document.addEventListener("change", (e) => {
    if (e.target.matches && e.target.matches("[data-gxsort]")) {
      st.sort = e.target.value;
      render(!0);
    }
  });
})();
