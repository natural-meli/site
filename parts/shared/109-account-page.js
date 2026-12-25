/* Account page: replaces the old profile view on every plan */
(() => {
  const KEY = (f) => "nm_watch_" + f.id;
  const read = (f) => { try { return JSON.parse(localStorage.getItem(KEY(f))) || []; } catch { return []; } };
  document.addEventListener("click", (ev) => {
    const b = ev.target.closest('[data-act="play"]'), f = me();
    if (!b || !f) return;
    const card = b.closest("article,figure,.card,li") || b.parentElement.parentElement;
    const name = (card.innerText || "").trim().split("\n")[0] || "Video";
    try { localStorage.setItem(KEY(f), JSON.stringify([{ name, at: Date.now() }, ...read(f).filter((x) => x.name !== name)].slice(0, 20))); } catch {}
  }, true);
  const day = (t) => new Date(t).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const row = (label, attrs, right = "›") => `<button class="ac-row" type="button" ${attrs}><span>${label}</span><span>${right}</span></button>`;
  const tab = (k) => `data-act="accttab" data-k="${k}"`;
  const box = (title, body, full) => `<section class="ac-box${full ? " ac-full" : ""}"><h3>${title}</h3>${body}</section>`;
  const TABS = [["account", "Account", "user"], ["edit", "Profile", "camera"], ["plan", "Subscription", "heart"], ["pay", "Payment methods", "gift"], ["privacy", "Privacy and safety", "shield"], ["history", "Watch history", "play"]];

  window.viewProfile = function (f) {
    const cur = S.acctTab || "account";
    const until = typeof NM_ENT !== "undefined" && NM_ENT.expires;
    const msgs = (DB.msgs[f.id] || []).length, seen = read(f);
    const methods = (DB.site.payments || []).filter((p) => p.on);
    const name = (p) => esc(p.name || p.label || p.id);
    const plan = box("Membership", `<h2 style="color:var(--acct);margin:0 0 8px">${esc(RANKS[f.rank].name)}</h2>
      ${row("Access until", tab("plan"), until ? day(until) : "No end date on file")}${row("Renews automatically", tab("plan"), "No")}
      <button class="btn gold full" style="margin-top:12px" ${tab("plan")}>Manage subscription</button>`);
    const history = box("Watch history", seen.length ? seen.map((x) => row(esc(x.name), "", day(x.at))).join("") : "<p class='mut'>Videos you play on this device show up here.</p>", true);
    const pages = {
      account: () => `<section class="ac-box ac-full"><div class="ac-me">${avatar(f, 76)}<div><h2>${esc(f.name)}</h2><div class="mut">Member since ${esc(f.joined)}</div>${rb(f)}</div></div>
          <div class="ac-stats"><button data-go="unlocks"><b>${unlockedCount(f)}</b>Unlocked</button><button data-go="messages"><b>${msgs}</b>Messages</button><button data-go="token"><b>${nf(tokens(f))}</b>Token balance</button></div></section>
        ${plan}${box("Settings", row("Edit profile", tab("edit")) + row("Payment methods", tab("pay")) + row("Notifications", 'data-act="notifs"') + row("Privacy and safety", tab("privacy")) + row("Watch history", tab("history")))}
        ${box("Recent activity", seen.length ? seen.slice(0, 3).map((x) => row("Watched " + esc(x.name), tab("history"), day(x.at))).join("") : "<p class='mut'>Nothing yet. Play a video and it appears here.</p>", true)}`,
      edit: () => `<div class="ac-full">${profileEditor(f)}</div>`,
      plan: () => plan + box("Change plan", row("See plans and upgrade", 'data-go="home"') + row("Buy tokens", 'data-go="token"')),
      pay: () => box("Preferred payment method", (methods.length ? methods.map((p) => row(name(p), `data-act="acctpay" data-k="${esc(p.id || p.name)}"`, f.payPref === (p.id || p.name) ? "✓ Selected" : "Choose")).join("") : "<p class='mut'>No payment methods are switched on yet.</p>") + row("Payment history and wallet", 'data-go="wallet"'), true),
      privacy: () => box("Privacy and safety", ["privacy|Privacy Policy", "terms|Terms and Conditions", "rules|Community rules", "s2257|18 U.S.C. § 2257", "faq|FAQ"].map((s) => { const [k, l] = s.split("|"); return row(l, `data-act="legal" data-k="${k}"`); }).join(""), true),
      history: () => history,
    };
    return `<main><div class="wrap ac">${banners(f)}<h1>Account</h1>
      <nav class="ac-nav" aria-label="Account sections">${TABS.map(([k, l, i]) => `<button type="button" ${tab(k)} ${cur === k ? 'aria-current="page"' : ""}>${I(i, 16)}${l}</button>`).join("")}<button type="button" data-act="logout">Log out</button></nav>
      ${(pages[cur] || pages.account)()}
      <p class="mut ac-full">Need help? <button class="btn line sm" data-go="messages">Contact support</button></p></div></main>`;
  };
  Object.assign(ACTS, {
    accttab(d) { S.acctTab = d.k; render(!0); },
    acctpay(d) { saveFan({ payPref: d.k }); toast("Payment method saved"); render(!0); },
  });
})();
