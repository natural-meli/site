(() => {
  const API = String(window.NM_API_BASE || "https://api.melinatural.com").replace(/\/+$/, "");
  let busy = false,
    last = 0,
    rooms = [];
  const paint = () =>
    document.querySelectorAll("[data-room-status]").forEach((n) => {
      const r = rooms.find((x) => x.id === n.dataset.roomStatus),
        t = !r
          ? "Offline"
          : r.mode === "live"
            ? "● Live now"
            : r.mode === "replay"
              ? "Premiere on"
              : "Offline";
      if (n.textContent !== t) n.textContent = t;
    });
  async function load() {
    if (!document.querySelector("[data-room-status]")) return;
    if (!busy && Date.now() - last > 10000) {
      busy = true;
      try {
        rooms = (await (await fetch(API + "/api/rooms", { cache: "no-store" })).json()).items || [];
      } catch (e) {}
      last = Date.now();
      busy = false;
    }
    if (last) paint();
  }
  const openChat = (e) => {
    const b = e.target.closest && e.target.closest("[data-room-chat]");
    if (!b || (e.type === "keydown" && e.key !== "Enter")) return;
    e.preventDefault();
    e.stopPropagation();
    location.href = "live/" + b.dataset.roomChat + ".html#chat";
  };
  addEventListener("click", openChat, true);
  addEventListener("keydown", openChat, true);
  setInterval(load, 1000);
  if (location.hash === "#upgrade") {
    let n = 0;
    const t = setInterval(() => {
      if (++n > 40) return clearInterval(t);
      try {
        if (S.fanId && n > 3) {
          go("regular");
          history.replaceState(null, "", location.pathname);
          clearInterval(t);
        }
      } catch (e) {}
    }, 300);
  }
})();
