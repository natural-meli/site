function viewRegular(e) {
  const t = [...(DB.prices.sub || []), ...(DB.prices.vip || [])],
    a = (o) => tierPrice(o).main || "Contact admin",
    s = (DB.site.cmsTiers || []).reduce(
      (o, r) => ((o[r.key === "regular" ? "free" : r.key] = r.benefits || []), o),
      { free: [], premium: [], vip: [] },
    ),
    n = {
      free: s.free.length
        ? s.free
        : ["Browse public previews and posts", "Like and comment on eligible content"],
      premium: s.premium.length
        ? s.premium
        : ["Everything in Regular", "Premium photos and videos"],
      vip: s.vip.length ? s.vip : ["Everything in Premium", "VIP-only photos and videos"],
    },
    i = {
      free: [
        "Public content only",
        "Premium and VIP areas locked",
        "Paid features require purchase",
      ],
      premium: ["Premium content included", "VIP areas remain locked", "No automatic renewal"],
      vip: ["VIP content included", "Subject to account restrictions", "No automatic renewal"],
    };
  return `<main><div class="wrap rank-page">${banners(e)}<button class="btn line sm" data-go="home" style="justify-self:start">${I("back", 14)} Dashboard</button><div class="rank-hero"><div class="eyebrow">Fan ranking centre</div><h2 style="font-size:29px;margin:5px 0 8px">Your level. Your privileges.</h2><p class="mut">Compare every fan level, subscription price, benefits and access limits.</p><div style="display:flex;align-items:center;gap:12px;margin-top:16px">${avatar(e, 52)}<div><b>${esc(e.name)}</b><div style="margin-top:4px">${rb(e)} <span class="chip y">Current level</span></div></div></div></div>${TIERS.filter(
    (o) => {
      const r = (DB.site.cmsTiers || []).find((l) => l.key === (o.k === "free" ? "regular" : o.k));
      return !r || r.on !== !1;
    },
  )
    .map((o) => {
      const r = RANKS[o.k],
        l = o.k === e.rank;
      return `<section class="card rank-card ${l ? "current" : ""}"><div class="rank-top"><span class="rank-badge" style="--c:${r.color}">${I(r.icon, 22)}</span><div style="flex:1"><div style="font:700 20px var(--serif);color:color-mix(in srgb,${r.color} 40%,var(--tx))">${esc(o.name)}</div><small class="mut">${l ? "Your current ranking" : "Fan subscription level"}</small></div>${l ? '<span class="chip g">CURRENT</span>' : ""}</div><div class="rank-price" style="margin:12px 0">${o.k === "free" ? "Free" : a(o.k)}</div>${
        o.k !== "free" && tierPrice(o.k).lines.length
          ? `<div class="pl" style="margin:-6px 0 12px">${tierPrice(o.k)
              .lines.map((c) => esc(c))
              .join("<br>")}</div>`
          : ""
      }<b>Benefits</b><ul class="tl" style="margin:8px 0 12px">${n[o.k].map((c) => `<li>${I("check", 14)}<span>${esc(c)}</span></li>`).join("")}</ul><b>Limits</b><div class="rank-limits">${i[o.k].map((c) => `<div>• ${esc(c)}</div>`).join("")}</div>${o.k !== "free" && !l ? `<button class="btn gold full" style="margin-top:14px" data-act="rankbuy" data-rank="${o.k}">Subscribe to ${esc(o.name)}</button>` : l ? '<div class="chip g" style="margin-top:14px">Active on your profile</div>' : ""}</section>`;
    })
    .join("")}</div></main>`;
}
