function cloud9Price() {
  const e = Number(DB.site.cloud9KeyTokenPrice);
  return Number.isFinite(e) && e > 0 ? Math.floor(e) : 150;
}
function cloud9Requests(e) {
  return DB.wallet
    .filter((t) => t.fanId === e.id && t.kind === "cloud9-key")
    .sort((t, a) => a.date - t.date);
}
function viewCloud9(e) {
  if (!["vip"].includes(String(e.rank || "").toLowerCase()))
    return '<main class="cloud9-page"><div class="wrap"><div class="c9-panel"><h2>Cloud9 is reserved</h2><p>Only VIP members can enter this private castle.</p><button class="btn gold c9-action" data-go="regular">View membership levels</button></div></div></main>';
  const t = cloud9Requests(e),
    a = t[0],
    s = a && a.cloud9Key && a.status === "approved";
  return `<main class="cloud9-page"><div class="wrap"><button class="btn line sm" data-go="home">← Dashboard</button><header class="c9-hero"><div class="c9-crest">♛</div><div class="eyebrow">VIP · PRIVATE ACCESS</div><h1>Cloud9 Royal Castle</h1><p>A private, members-only experience. Your entry key is issued by the creator after your request is received.</p></header>
 <section class="c9-castle"><div class="eyebrow" style="text-align:center">THE ROYAL ENTRANCE</div><div class="c9-door-wrap"><div class="c9-door ${S.cloud9DoorOpen ? "open" : ""}" id="c9Door"><span style="font-size:35px;color:#f4d58c;margin-bottom:16px">♛</span><div class="door-title">I’m wet…<br>come to me, baby.</div><div class="door-sub">CLOUD9 · PRIVATE CHAMBER</div><span class="knob"></span></div></div>
 <div class="c9-panel" id="c9AccessPanel">
 ${s ? `<h2>Your Cloud9 key is ready</h2><p>Copy the key below, insert it into the entrance box and unlock your private room.</p><div class="c9-key" id="c9IssuedKey">${esc(a.cloud9Key)}</div><button class="btn line c9-action" data-act="copyc9">Copy key</button>` : "<h2>Insert your Cloud9 key</h2><p>Already received a key? Enter it below. If you need one, request a key from the creator.</p>"}
 <input class="c9-input" id="c9KeyInput" autocomplete="off" placeholder="INSERT CLOUD9 KEY" aria-label="Insert Cloud9 key">
 <button class="btn gold c9-action" data-act="openc9">Unlock the door</button>
 <div style="height:1px;background:#ffffff18;margin:18px 0"></div>
 ${a && a.status !== "declined" && !s ? `<h2>Cloud9 key request</h2><p>Your request is ${a.status === "approved" ? "approved — key being prepared" : "with the creator for processing"}. Your key will appear here when it is issued.</p><span class="chip y">${esc(a.status || "requested")}</span>` : '<h2>Need a Cloud9 key?</h2><p>Request your private entrance key. The token cost is deducted from your balance when you confirm.</p><button class="btn rose c9-action" data-act="getc9">Get Cloud9 Key</button>'}
 </div></section></div></main>`;
}
function viewCloud9Inside(e) {
  return !S.cloud9DoorOpen || !["vip"].includes(String(e.rank || "").toLowerCase())
    ? ((S.page = "cloud9"), viewCloud9(e))
    : '<main class="cloud9-page"><div class="wrap c9-wait"><section class="c9-wait-card"><div class="c9-orbit">♛</div><div class="eyebrow">WELCOME TO CLOUD9</div><h1 style="font-size:clamp(30px,7vw,42px);color:#f5d88d;margin:10px 0">The door is open</h1><p style="color:#e0d2e4;font-size:14px;line-height:1.8">Please wait a few minutes. Your host will be here to welcome you shortly.</p><div class="mut" style="font-size:11px;margin-top:18px;letter-spacing:1px">PRIVATE CHAMBER · 18+ MEMBERS</div><button class="btn line sm" style="margin-top:20px" data-go="home">Return to dashboard</button></section></div></main>';
}
