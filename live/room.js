/* Connects a room page to the backend: video or stream, group chat, tips, gifts.
   Usage: <script src="room.js" data-room="vip-lounge"></script> */
(() => {
  const ROOM = document.currentScript.dataset.room;
  const API = String(window.NATURAL_MELI_API || window.NM_API_BASE || 'https://api.melinatural.com').replace(/\/+$/, '');
  let token = ''; try { token = sessionStorage.getItem('nm_api_token') || ''; } catch (e) {}
  if (!token) { location.replace('../app.html'); return; }

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
  const button = (cls, text, fn) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };

  // Shown when this member's plan does not include the room.
  function upgrade(message) {
    if (document.getElementById('rm-lock')) return;
    const box = el('div'); box.id = 'rm-lock';
    box.style.cssText = 'position:fixed;inset:0;z-index:3000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;background:#0b0d1a;color:#fff;font:15px system-ui,sans-serif';
    const link = (text, href, bg) => { const a = el('a', '', text); a.href = href; a.style.cssText = 'min-width:220px;padding:13px 22px;border-radius:99px;color:#fff;text-decoration:none;font-weight:800;background:' + bg; return a; };
    const icon = el('div', '', '🔒'); icon.style.fontSize = '46px';
    const h = el('b', '', 'Upgrade to join this room'); h.style.fontSize = '21px';
    box.append(icon, h, el('div', '', message), link('Upgrade my plan', '../app.html#upgrade', 'linear-gradient(110deg,#db2777,#7c3aed)'), link('Back', '../app.html', '#ffffff1c'));
    document.body.append(box);
  }

  async function api(path, method = 'GET', data, keepalive) {
    const r = await fetch(API + '/api/rooms/' + ROOM + path, { method, keepalive, cache: 'no-store',
      headers: { Authorization: 'Bearer ' + token, ...(data ? { 'Content-Type': 'application/json' } : {}) }, body: data ? JSON.stringify(data) : undefined });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) location.replace('../app.html');
    if (r.status === 403 && method === 'GET') upgrade(j.message);
    if (!r.ok) throw new Error(j.message || 'Something went wrong.');
    return j;
  }

  const css = el('style'); css.textContent = `
  #liveVideo+.rm-screen+.tv-idle{background:none!important}#intro,#countdownPill,.tv-idle>*:not(.rm-screen),.tv-idle:after,#stage:before,#idle,#idleSignal,.vh-scene~div.relative{display:none!important}
  footer{display:none!important}
  .rm-screen{position:absolute;inset:0;overflow:hidden;background:#05060d;color:#fff;font:600 14px system-ui,sans-serif;display:grid;place-items:center;text-align:center}
  .rm-screen video,.rm-screen iframe{display:block!important;position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:contain;background:#000}
  .rm-badge{position:absolute;left:10px;top:10px;z-index:2;padding:4px 9px;border-radius:6px;font-size:10px;font-weight:900;letter-spacing:.1em;background:#475569}
  .rm-badge.live{background:#dc2626}.rm-badge.replay{background:#b45309}
  .rm-chatting{position:absolute;left:10px;bottom:10px;z-index:2;padding:5px 10px;border-radius:99px;background:#dc2626;font-size:11px;font-weight:800}.rm-chatting[hidden]{display:none}
  .rm-sound{position:absolute;right:10px;top:8px;z-index:2;border:0;border-radius:99px;padding:6px 12px;background:#000a;color:#fff;font-weight:700}
  .rm-off{padding:16px;opacity:.85}
  #rm-panel{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;background:#0b0d1a;color:#eef2ff;font:14px system-ui,sans-serif}
  #rm-panel[hidden]{display:none}
  #rm-panel button{cursor:pointer;color:inherit;font:inherit}
  .rm-head{display:flex;align-items:center;gap:10px;padding:max(10px,env(safe-area-inset-top)) 12px 10px;border-bottom:1px solid #ffffff1c}
  .rm-head b{font-size:15px}.rm-head small{opacity:.65}.rm-head button{margin-left:auto;border:0;background:#ffffff14;border-radius:99px;padding:7px 12px}
  .rm-body{flex:1;min-height:0;display:flex;flex-direction:column}
  .rm-stage{position:relative;flex:none;height:min(56.25vw,40dvh)}
  .rm-chat{flex:1;min-height:0;display:flex;flex-direction:column}
  .rm-feed{flex:1;min-height:0;overflow-y:auto;padding:10px 12px;display:flex;flex-direction:column;gap:6px;overflow-wrap:anywhere}
  .rm-msg b{color:#7dd3fc;margin-right:6px}.rm-msg.host{background:#7c3aed33;border:1px solid #a78bfa66;border-radius:12px;padding:7px 10px}
  .rm-msg.host b{color:#f9a8d4}.rm-msg.gift,.rm-msg.tip{color:#fde68a}
  .rm-live{display:flex;flex-direction:column;gap:6px;margin-top:6px;overflow-wrap:anywhere}.rm-live p{margin:0}
  .rm-tray{display:flex;gap:6px;overflow-x:auto;padding:6px 12px;flex:none}
  .rm-tray button{flex:none;border:1px solid #ffffff2a;background:#ffffff0d;border-radius:12px;padding:6px 10px}
  .rm-form{display:flex;gap:6px;padding:8px 12px max(10px,env(safe-area-inset-bottom));flex:none}
  .rm-form input{flex:1;min-width:0;border:1px solid #ffffff2a;border-radius:99px;background:#ffffff10;color:#fff;padding:11px 15px;font-size:16px}
  .rm-form button{border:0;border-radius:99px;padding:0 10px;min-width:40px;background:#ffffff18;font-weight:700}.rm-form .rm-send{background:linear-gradient(110deg,#db2777,#7c3aed)}
  .rm-note{min-height:18px;padding:0 14px;font-size:12px;color:#fda4af}
  @media(min-width:900px){.rm-body{flex-direction:row}.rm-stage{flex:1;height:auto}.rm-chat{width:380px;flex:none;border-left:1px solid #ffffff1c}}`;
  document.head.append(css);

  // ---- screen (moves between the page and the chat panel) ----
  const screen = el('div', 'rm-screen'), badge = el('span', 'rm-badge', 'OFFLINE'), chatting = el('span', 'rm-chatting'), off = el('div', 'rm-off', 'No live show right now.');
  const sound = button('rm-sound', '🔇 Tap for sound', () => { if (video) { video.muted = !video.muted; drawSound(); video.play().catch(() => {}); } });
  screen.append(off, badge, chatting, sound); chatting.hidden = true; sound.hidden = true;
  let video = null, media = '', position = 0, positionAt = 0;
  const drawSound = () => { sound.textContent = video && video.muted ? '🔇 Tap for sound' : '🔊 Sound on'; };
  const expected = () => position + (Date.now() - positionAt) / 1000;
  let live = null;
  function label() {
    if (!live) return;
    const first = !(video && video.duration > 0) || expected() < video.duration;
    badge.textContent = live.mode === 'live' ? '● LIVE' : live.mode === 'replay' ? (first ? '★ PREMIERE' : 'REPLAY') : 'OFFLINE';
    badge.className = 'rm-badge ' + live.mode;
    chatting.hidden = !(live.mode === 'replay' && live.host_chatting);
    chatting.textContent = '● ' + live.host + ' is live in chat';
  }
  function sync() {
    if (!video || !video.loop || !(video.duration > 0)) return;
    const want = expected() % video.duration;
    if (Math.abs(video.currentTime - want) > 6) video.currentTime = want;
  }
  function show(d) {
    const url = d.mode === 'live' ? d.stream_url : d.mode === 'replay' ? d.video_url : '';
    const key = url ? d.mode + url.split('?')[0] : '';
    live = d; label();
    off.hidden = !!url;
    position = d.position || 0; positionAt = Date.now();
    if (key === media) return sync();
    media = key; screen.querySelectorAll('video,iframe').forEach(n => n.remove()); video = null; sound.hidden = true;
    if (!url) return;
    const hls = d.mode === 'live' && /\.m3u8(\?|$)/i.test(url);
    if (d.mode === 'live' && !hls && !/\.(mp4|webm)(\?|$)/i.test(url)) {
      const f = el('iframe'); f.src = url; f.allow = 'autoplay; fullscreen; encrypted-media'; screen.prepend(f); return;
    }
    video = el('video'); video.muted = true; video.autoplay = true; video.playsInline = true; video.loop = d.mode === 'replay';
    video.onloadedmetadata = () => { sync(); label(); video.play().catch(() => {}); };
    video.onerror = () => { media = ''; };            // expired link: the next poll supplies a new one
    screen.prepend(video); sound.hidden = false; drawSound();
    if (hls && !video.canPlayType('application/vnd.apple.mpegurl')) {
      const v = video, s = el('script'); s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js';
      s.onload = () => { const h = new window.Hls(); h.loadSource(url); h.attachMedia(v); }; document.head.append(s);
    } else video.src = url;
  }

  // ---- chat panel ----
  const panel = el('div'); panel.id = 'rm-panel'; panel.hidden = true;
  const title = el('b'), count = el('small'), wallet = el('small');
  const head = el('div', 'rm-head'); head.append(title, count, wallet, button('', '✕ Close', () => open(false)));
  const stage = el('div', 'rm-stage'), feed = el('div', 'rm-feed'), tray = el('div', 'rm-tray'), note = el('div', 'rm-note'), form = el('form', 'rm-form'), input = el('input');
  const chat = el('div', 'rm-chat'), inner = el('div', 'rm-body');
  input.maxLength = 240; input.autocomplete = 'off';
  let secret = false, gifts = [], balance = 0, trayKind = '';
  const setSecret = on => { secret = on; input.placeholder = on ? 'Private message to the host…' : 'Say something to the room…'; priv.textContent = on ? '💬' : '✉️'; };
  const priv = button('', '✉️', () => { setSecret(!secret); input.focus(); }); priv.title = 'Private message';
  const send = el('button', 'rm-send', 'Send'); send.type = 'submit';
  form.append(priv, button('', '🎁', () => drawTray('gift')), button('', '🪙', () => drawTray('tip')), input, send);
  chat.append(feed, note, tray, form); inner.append(stage, chat); panel.append(head, inner);
  setSecret(false);
  
  document.body.append(panel);

  const say = text => { note.textContent = text; clearTimeout(say.t); say.t = setTimeout(() => { note.textContent = ''; }, 4000); };
  async function pay(what) {
    if (pay.busy) return; pay.busy = true;
    try { const r = await api('/tip', 'POST', what); setBalance(r.balance); await poll(); }
    catch (e) { say(e.message); }
    pay.busy = false;
  }
  function drawTray(kind) {
    trayKind = trayKind === kind ? '' : kind;
    tray.replaceChildren(...(trayKind === 'gift' ? gifts.map(g => button('', `${g[0]} ${g[1]} · ${g[2]} tk`, () => pay({ gift: g[1] })))
      : trayKind === 'tip' ? [5, 10, 20, 50, 100, 250, 500].map(n => button('', n + ' tk', () => pay({ amount: n }))) : []));
  }
  form.onsubmit = async e => {
    e.preventDefault();
    const text = input.value.trim(); if (!text) return;
    input.value = '';
    try {
      if (secret) {
        const r = await fetch(API + '/api/member/chat/messages', { method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, body: JSON.stringify({ message_body: text }) });
        if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || 'Not sent.');
        setSecret(false); say('Private message sent.');
      } else { await api('/messages', 'POST', { text }); await poll(); }
    } catch (err) { input.value = text; say(err.message); }
  };

  let lastFeed = null;
  function drawFeed(list) {
    const sig = list.map(m => m.id).join();
    if (sig === lastFeed) return;
    lastFeed = sig;
    const atEnd = feed.scrollHeight - feed.scrollTop - feed.clientHeight < 80;
    feed.replaceChildren(...(list.length ? list.map(m => {
      const row = el('div', `rm-msg ${m.from} ${m.kind}`);
      row.append(el('b', '', m.name + (m.from === 'host' ? ' · host' : '')), document.createTextNode(m.text));
      return row;
    }) : [el('div', 'rm-msg', 'No messages yet. Say hello.')]));
    if (atEnd) feed.scrollTop = feed.scrollHeight;
  }
  // The same messages in the page's own chat box, so they show without opening the panel.
  const NATIVE = { 'chat-and-chill': 'chatFeed', 'members-night': 'chat', 'vip-lounge': 'feed', 'vip-hour': 'chatMessages' }[ROOM];
  let mirrored = null, mirrorSig = '', clearedAt = 0, newest = 0;
  function mirror(list) {
    const box = document.getElementById(NATIVE);
    if (!box) return;
    // "Clear my chat view" removes our block: from then on show only newer messages.
    if (mirrored && !mirrored.isConnected) { clearedAt = newest; mirrored = null; }
    const shown = list.filter(m => m.id > clearedAt), sig = shown.map(m => m.id).join();
    if (mirrored && sig === mirrorSig) return;
    const atEnd = !mirrored || box.scrollHeight - box.scrollTop - box.clientHeight < 80;
    if (!mirrored) { mirrored = el('div', 'rm-live'); box.append(mirrored); }
    mirrorSig = sig; newest = list.reduce((n, m) => Math.max(n, m.id), newest);
    mirrored.replaceChildren(...shown.map(m => {
      const name = m.name + (m.from === 'host' ? ' · host' : '');
      // members-night already styles <p><b>name</b> text</p> as chat bubbles
      const row = ROOM === 'members-night' ? el('p') : el('div', `rm-msg ${m.from} ${m.kind}`);
      row.append(el('b', '', name + ' '), document.createTextNode(m.text));
      return row;
    }));
    if (atEnd) box.scrollTop = box.scrollHeight;
  }
  function setText(ids, value) { for (const id of ids) { const n = document.getElementById(id); if (n) n.textContent = value; } }
  function setBalance(n) { balance = n; wallet.textContent = '🪙 ' + n + ' tk'; setText(['balance', 'walletBalance'], n); if (window.NM && window.NM.setWallet) window.NM.setWallet(n); }

  // ---- placing and polling ----
  function place() {
    const native = document.getElementById('liveVideo');
    const top = panel.hidden && ROOM === 'members-night' ? 62 : 10;
    badge.style.top = top + 'px'; sound.style.top = (top - 2) + 'px';
    if (!panel.hidden) { if (screen.parentNode !== stage) { stage.append(screen); video && video.play().catch(() => {}); } }
    else if (native && screen.previousSibling !== native) { native.after(screen); native.style.display = 'none'; video && video.play().catch(() => {}); }
  }
  function open(yes) { panel.hidden = !yes; place(); if (yes) feed.scrollTop = feed.scrollHeight; }

  let polling = false;
  async function poll() {
    if (polling || document.getElementById('rm-lock')) return; polling = true;
    try {
      const d = await api('');
      gifts = d.gifts; title.textContent = d.title; count.textContent = '👥 ' + d.viewers; setText(['viewers', 'viewerCount', 'viewersCount', 'onlineCount'], d.viewers);
      setBalance(d.balance); show(d); drawFeed(d.messages); mirror(d.messages); place();
    } catch (e) { if (!panel.hidden) say(e.message); }
    polling = false;
  }

  // The page's own chat, tip and gift controls open the connected panel.
  const OWN = '#chatForm,#chatInput,#dock,#compose,#composeBar,#tipBtn,#giftBtn,#chatGiftBtn,#tipOpen,#giftOpen,[onclick="tip()"],#love1,#love2,#sparkleLoveBtn,#loveQuakeBtn,#privateBtn,#privateToggleBtn,#pmOpen';
  addEventListener('click', e => {
    const hit = e.target.closest && e.target.closest(OWN);
    if (!hit || panel.contains(hit)) return;
    e.preventDefault(); e.stopImmediatePropagation(); open(true);
    if (e.target.closest('#giftBtn,#chatGiftBtn,#giftOpen') && trayKind !== 'gift') drawTray('gift');
    if (e.target.closest('#tipBtn,#tipOpen,[onclick="tip()"]') && trayKind !== 'tip') drawTray('tip');
    if (e.target.closest('#privateBtn,#privateToggleBtn,#pmOpen,#pm')) setSecret(true);
  }, true);

  addEventListener('pagehide', () => { api('/leave', 'POST', {}, true).catch(() => {}); });
  if (location.hash === '#chat') open(true);
  poll();
  setInterval(() => { if (!document.hidden) poll(); }, 3000);
  setInterval(place, 500);
})();
