/* CMS > Live Rooms: go live, play a video as a replay, and chat as the host. */
(() => {
  let rooms = null, loading = false, busy = false;

  const state = r => r.mode === 'live' ? chip('LIVE', 's-ok') : r.mode === 'replay' ? chip('VIDEO', 's-mute') : chip('Offline', 's-mute');
  const lines = r => r.messages.map(m => `<div style="display:flex;gap:8px;padding:3px 0"><span style="flex:1;overflow-wrap:anywhere"><b>${esc(m.name)}${m.from === 'host' ? ' (you)' : ''}</b> ${esc(m.text)}</span><button type="button" class="btn ghost sm" data-rm="del" data-room="${r.id}" data-id="${m.id}">✕</button></div>`).join('') || '<p class="mut sm">No messages yet.</p>';
  const card = r => `<div class="card" style="margin-bottom:16px" data-card="${r.id}">
    <div class="sec-h"><h3>${esc(r.title)} <span data-state>${state(r)}</span></h3><span class="mut sm">${esc(r.access)} · <span data-viewers>${r.viewers}</span> watching</span></div>
    <label class="fl"><span>Your name in chat</span><input data-f="host" value="${esc(r.host)}" maxlength="30"></label>
    <label class="fl"><span>Live stream link from your streaming service (https)</span><input data-f="stream" type="url" value="${esc(r.stream_url || '')}"></label>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0">
      <button type="button" class="btn pri sm" data-rm="live" data-room="${r.id}">Go live</button>
      <label class="btn sm">Upload video and play<input type="file" accept="video/mp4,video/webm,video/quicktime,.m4v" data-upload="${r.id}" hidden></label>
      ${r.video_url ? `<button type="button" class="btn sm" data-rm="replay" data-room="${r.id}">Play last video</button>` : ''}
      <button type="button" class="btn ghost sm" data-rm="off" data-room="${r.id}">Stop</button>
      <button type="button" class="btn ghost sm" data-rm="clear" data-room="${r.id}">Clear chat</button>
    </div>
    <p class="mut sm">Members see the video as a Premiere (Replay after it ends). While you are chatting they also see “live in chat”.</p>
    <div data-feed style="max-height:220px;overflow:auto;margin:8px 0">${lines(r)}</div>
    <div style="display:flex;gap:8px"><input data-f="msg" placeholder="Reply to the room as yourself" maxlength="500" style="flex:1"><button type="button" class="btn pri sm" data-rm="say" data-room="${r.id}">Send</button></div>
  </div>`;

  async function load(redraw) {
    if (loading) return; loading = true;
    try {
      rooms = (await api('/api/admin/rooms')).items;
      if (route !== 'live-rooms') { /* left the page */ }
      else if (redraw || !document.querySelector('[data-card]')) render();
      else for (const r of rooms) {   // update in place so typing is never lost
        const c = document.querySelector(`[data-card="${r.id}"]`); if (!c) continue;
        c.querySelector('[data-state]').innerHTML = state(r);
        c.querySelector('[data-viewers]').textContent = r.viewers;
        const f = c.querySelector('[data-feed]'), html = lines(r);
        if (f.dataset.sig !== html) { const end = f.scrollHeight - f.scrollTop - f.clientHeight < 40; f.innerHTML = html; f.dataset.sig = html; if (end) f.scrollTop = f.scrollHeight; }
      }
    } catch (e) { toast(e.message); if (!rooms) rooms = []; }
    loading = false;
  }

  views['live-rooms'] = () => {
    if (!rooms) load(true);
    return head('Live Rooms', 'Go live, play a video, and chat with members in each room.') + (rooms ? rooms.map(card).join('') : '<div class="card"><p class="mut">Loading…</p></div>');
  };

  const field = (id, name) => document.querySelector(`[data-card="${id}"] [data-f="${name}"]`);
  const set = (id, data) => api('/api/admin/rooms/' + id, 'PUT', { host_name: field(id, 'host').value.trim(), ...data });

  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-rm]'); if (!b || busy) return;
    const { rm, room, id } = b.dataset; busy = true;
    try {
      if (rm === 'live') await set(room, { mode: 'live', stream_url: field(room, 'stream').value.trim() });
      if (rm === 'replay') await set(room, { mode: 'replay', video_url: rooms.find(r => r.id === room).video_url });
      if (rm === 'off') await set(room, { mode: 'off' });
      if (rm === 'del') await api(`/api/admin/rooms/${room}/messages/${id}`, 'DELETE');
      if (rm === 'clear' && confirm('Clear this room’s chat?')) await api(`/api/admin/rooms/${room}/messages`, 'DELETE');
      if (rm === 'say') { const i = field(room, 'msg'), t = i.value.trim(); if (t) { await set(room, {}); await api(`/api/admin/rooms/${room}/messages`, 'POST', { text: t }); i.value = ''; } }
      await load(rm === 'replay' || rm === 'live');
    } catch (err) { toast(err.message); }
    busy = false;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.matches('[data-f="msg"]')) e.target.closest('[data-card]').querySelector('[data-rm="say"]').click();
  });
  document.addEventListener('change', async e => {
    const i = e.target.closest('[data-upload]'); if (!i || !i.files[0]) return;
    const room = i.dataset.upload;
    try { const url = await uploadVideo(i.files[0]); await set(room, { mode: 'replay', video_url: url }); toast('Premiere started'); await load(true); }
    catch (err) { toast(err.message); }
    i.value = '';
  });
  setInterval(() => { if (authed && route === 'live-rooms' && !document.hidden) load(false); }, 4000);
})();
