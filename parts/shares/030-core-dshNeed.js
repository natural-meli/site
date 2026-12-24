Object.assign(P, {
  diamond: '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 6 3-6M12 21L9 9M12 21l3-12"/>',
  unlock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.6-1.7"/>',
  gift: '<rect x="3.5" y="8.5" width="17" height="3.5" rx="1"/><path d="M5 12v8h14v-8M12 8.5V20M12 8.5C9.5 8.5 8 7.5 8 6.2 8 4.9 9 4 10.2 4 11.6 4 12 6 12 8.5zm0 0c2.5 0 4-1 4-2.3C16 4.9 15 4 13.8 4 12.4 4 12 6 12 8.5z"/>',
  book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z"/>',
});
const TIER_NAME = { free: "Regular", premium: "Premium", vip: "VIP" },
  dshNeed = (e) => (e === "vip" ? "vip" : "premium"),
  dshTier = (e) => (e === "vip" ? "vip" : e === "gallery" ? "premium" : "free"),
  dshShow = (e) => (e.sid === "vip" ? secOn("vip") : secOn("gallery")),
  dshItems = (e) => newestFirst(DB.content.items.filter((t) => t.type === e && dshShow(t))),
  dshStatus = (e, t) =>
    e
      ? `<small class="dsh-ok">${I("unlock", 12)} Unlocked</small>`
      : `<small class="dsh-lk">${I("lock", 12)} ${TIER_NAME[t]} only</small>`,
  dshUp = (e) =>
    `<button class="dsh-up" type="button" data-act="rankbuy" data-rank="${e}">${I("crown", 14)}<span>Upgrade to ${TIER_NAME[e]}</span></button>`;
Object.assign(LISTS, {
  set_free: { title: "Regular collection", sub: "Photos open to every member." },
  set_premium: { title: "Premium collection", sub: "Photos for Premium and VIP members." },
  set_vip: { title: "VIP collection", sub: "Private photos for VIP members." },
  stories: { title: "Stories", sub: "Short stories and notes from MELI." },
});
function dshPick(e, t, a) {
  const s = [],
    n = [];
  e.forEach((o) => (sectionOpen(o.sid, t) ? s : n).push(o));
  const i = s.slice(0, n.length ? a - 1 : a);
  return (
    n.length && i.push(n[0]),
    n.slice(1).forEach((o) => {
      i.length < a && i.push(o);
    }),
    i
  );
}
