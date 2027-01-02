/* CMS > Design & Home Page, and TV & Links. Part of the control centre: same sign-in, same styling. */
(() => {
  let owner = null, design = null, tv = null, pics = null;
  const fresh = () => { if (owner !== token) { owner = token; design = tv = pics = null; } };
  const mount = (id, node) => queueMicrotask(() => { const h = document.getElementById(id); if (h) h.replaceWith(node); });
  const box = html => { const d = document.createElement('div'); d.innerHTML = html; return d; };

  /* ---------- design: tap words or pictures on the real website ---------- */
  function buildDesign() {
    const node = box(`<div class="card" style="margin-bottom:16px">
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
        <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" data-d="mode" style="width:auto"> Edit mode: tap words to change them</label>
        <span style="flex:1"></span>
        <button type="button" class="btn ghost sm" data-d="reset">Undo all design edits</button>
        <button type="button" class="btn pri" data-d="save" disabled>Save changes</button>
      </div>
      <div data-d="secs" style="display:flex;flex-wrap:wrap;gap:12px;margin-top:12px"></div></div>
      <div class="card" style="padding:0;overflow:hidden"><iframe title="Website preview" style="display:block;width:100%;height:75vh;border:0;background:#000"></iframe></div>`);
    const q = n => node.querySelector(`[data-d="${n}"]`), frame = node.querySelector('iframe');
    let data = {text: {}, img: {}, hide: []};
    const original = (map, v) => Object.keys(map).find(k => map[k] === v) || v;
    frame.onload = () => {
      const d = frame.contentDocument; if (!d || !d.body || frame.contentWindow.location.href === 'about:blank') return;
      const secs = q('secs'); secs.innerHTML = '<b>Show on the website:</b>';
      const SECTIONS = {hero: 'Main picture', 'gallery-c': 'Photo Collections', 'videos-c': 'Video Collections', 'rooms-c': 'Rooms', plans: 'Membership', 'stories-c': 'Story Categories', 'live-c': 'Drama TV Series player', 'drama-c': 'Drama TV Series'};
      Object.keys(SECTIONS).map(id => d.getElementById(id)).filter(Boolean).forEach(s => {
        const l = document.createElement('label'), c = document.createElement('input');
        l.style.cssText = 'display:flex;gap:6px;align-items:center'; c.type = 'checkbox'; c.style.width = 'auto'; c.checked = !data.hide.includes(s.id);
        c.onchange = () => { data.hide = data.hide.filter(x => x !== s.id); if (!c.checked) data.hide.push(s.id); s.style.setProperty('display', c.checked ? '' : 'none', c.checked ? '' : 'important'); };
        l.append(c, SECTIONS[s.id]); secs.appendChild(l);
      });
      d.addEventListener('click', e => {
        if (!q('mode').checked) return;
        e.preventDefault(); e.stopImmediatePropagation();
                const caret = d.caretRangeFromPoint && d.caretRangeFromPoint(e.clientX, e.clientY);
        let n = caret && caret.startContainer;
        if (!(n && n.nodeType === 3 && n.nodeValue.trim() && n.parentNode === e.target)) n = [...e.target.childNodes].find(c => c.nodeType === 3 && c.nodeValue.trim());
        if (!n) return toast('Tap directly on words. Pictures are changed in Pictures & Videos.');
        const old = n.nodeValue.trim();
        modal('Change these words', buildForm([{n: 'v', l: 'Words', area: 1, rows: 3, req: 1}], {v: old}), 'Change', async fd => {
          const v = String(fd.get('v') || '').trim(); if (!v || v === old) return;
          data.text[original(data.text, old)] = v; n.nodeValue = n.nodeValue.replace(old, () => v); toast('Changed. Press Save changes.');
        });
      }, true);
    };
    q('save').onclick = () => saveSettings({newsite_content: data}).then(() => toast('Saved. It is live on the website.'), e => toast(e.message));
    q('reset').onclick = () => {
      if (!confirm('Remove all design edits?')) return;
      data = {text: {}, img: {}, hide: []};
      saveSettings({newsite_content: data}).then(() => { frame.contentWindow.location.reload(); toast('Removed.'); }, e => toast(e.message));
    };
    loadSettings().then(() => { data = Object.assign(data, jget('newsite_content', {})); q('save').disabled = false; frame.src = 'index.html'; })
      .catch(e => { design = null; toast('Settings: ' + e.message); });
    return node;
  }

  /* ---------- TV drama, TV adverts, social links, terms and privacy ---------- */
  function buildTv() {
    const node = box('<div class="card"><p class="mut">Loading from the server…</p></div>');
    const fail = m => { tv = null; node.innerHTML = `<div class="card"><p class="mut">${esc(m)}</p></div>`; };
    const site = document.createElement('iframe'); site.hidden = true; document.body.appendChild(site);
    site.onload = () => {
      let tries = 0; const w = site.contentWindow;
      const wait = setInterval(() => {
        if (w.nmExtraLoaded) { clearInterval(wait); loadSettings().then(() => { fill(w); site.remove(); }).catch(e => { site.remove(); fail(e.message); }); }
        else if (++tries > 60) { clearInterval(wait); site.remove(); fail('Could not load the website content. Open this page again to retry.'); }
      }, 250);
    };
    site.src = 'index.html';
    function fill(w) {
      const links = w.nmLinks, text = w.nmText, shows = w.nmShows, saved = jget('newsite_extra', {});
      const card = (title, body) => `<div class="card" style="margin-bottom:16px"><div class="sec-h"><h3>${title}</h3></div>${body}</div>`;
      node.innerHTML = '<form>' +
        shows.map((s, i) => card(esc(s.title), buildForm([{n: 'g' + i, l: 'Tag line', half: 1}, {n: 'h' + i, l: 'Hook', half: 1}, {n: 'a' + i, l: 'About', area: 1},
          {n: 'e' + i, l: 'Episodes, one per line: name | description | video link', area: 1, rows: 9}],
          {['g' + i]: s.tag, ['h' + i]: s.hook, ['a' + i]: s.about, ['e' + i]: s.eps.map((e, n) => [e[0], e[1], s.videos[n] || ''].join(' | ')).join('\n')}))).join('') +
        card('TV adverts', buildForm([{n: 'ads', l: 'One per line: words | picture link (empty = the standard ones)', area: 1}], {ads: (saved.adverts || []).map(a => a.text + ' | ' + (a.img || '')).join('\n')})) +
        card('Social links', buildForm(Object.keys(links).map(k => ({n: 'l' + k, l: k + ' (https://…)', half: 1})), Object.fromEntries(Object.keys(links).map(k => ['l' + k, links[k]])))) +
        card('Terms, privacy, about', buildForm(Object.keys(text).map(k => ({n: 't' + k, l: k, area: 1})), Object.fromEntries(Object.keys(text).map(k => ['t' + k, text[k]])))) +
        `<button class="btn pri">${I('check')} Save changes</button></form>`;
      node.querySelector('form').onsubmit = ev => {
        ev.preventDefault();
        const fd = new FormData(ev.target), val = n => String(fd.get(n) || '').trim(), lines = n => val(n).split('\n').filter(x => x.trim());
        const d = {links: {}, text: {}, dramas: [], adverts: []};
        Object.keys(links).forEach(k => { d.links[k] = val('l' + k); });
        Object.keys(text).forEach(k => { d.text[k] = val('t' + k); });
        shows.forEach((s, i) => d.dramas.push({tag: val('g' + i), hook: val('h' + i), about: val('a' + i), eps: lines('e' + i).map(x => x.split('|').map(p => p.trim()))}));
        d.adverts = lines('ads').map(x => { const p = x.split('|'); return {text: p[0].trim(), img: (p[1] || '').trim()}; });
        saveSettings({newsite_extra: d}).then(() => toast('Saved. It is live on the website.'), e => toast(e.message));
      };
    }
    return node;
  }


  /* ---------- every picture and video on the website: add, replace, delete ---------- */
  function buildPictures() {
    const node = box('<div class="card"><p class="mut">Loading from the server…</p></div>');
    let M, base, posts;
    const fail = m => { pics = null; node.innerHTML = `<div class="card"><p class="mut">${esc(m)}</p></div>`; };
    const file = u => String(u).split('/').pop();
    const tierName = v => { v = String(v || '').toLowerCase(); return v.includes('vip') ? 'VIP' : v === 'premium' || v === 'subscribers' ? 'Premium' : 'Regular'; };
    const save = () => saveSettings({newsite_media: M});
    const reload = async () => { posts = listOf(await api('/api/admin/content?limit=200')); };
    function pick(accept, multiple, done) {
      const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.multiple = multiple; i.hidden = true;
      i.onchange = async () => { const files = [...i.files]; i.remove(); try { await done(files); } catch (e) { toast(e.message); } draw(); };
      node.appendChild(i); i.click();
    }
    const btn = (label, fn, cls = 'ghost') => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sm ' + cls; b.textContent = label;
      b.onclick = async () => { b.disabled = true; try { await fn(); } catch (e) { toast(e.message); } b.disabled = false; }; return b; };
    function tile(url, label, video, buttons) {
      const t = document.createElement('div'); t.style.cssText = 'display:flex;flex-direction:column;gap:6px;min-width:0';
      const media = document.createElement(url ? (video ? 'video' : 'img') : 'div');
      media.style.cssText = 'width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:10px;border:1px solid var(--line);background:#0004';
      if (url) { media.src = PREVIEW[url] || url; if (video) { media.controls = true; media.preload = 'metadata'; } else { media.loading = 'lazy'; media.alt = label; } }
      else { media.textContent = 'No picture'; media.className = 'mut sm'; media.style.display = 'grid'; media.style.placeItems = 'center'; }
      const n = document.createElement('small'); n.className = 'mut'; n.textContent = label; n.style.overflowWrap = 'anywhere';
      const row = document.createElement('div'); row.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px'; row.append(...buttons);
      t.append(media, n, row); return t;
    }
    const grid = () => { const g = document.createElement('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:14px;margin-top:12px'; return g; };
    function card(title, buttons = []) {
      const c = document.createElement('div'); c.className = 'card'; c.style.marginBottom = '16px';
      const h = document.createElement('div'); h.className = 'sec-h'; h.style.cssText = 'flex-wrap:wrap;gap:8px';
      const t = document.createElement('h3'); t.textContent = title; const r = document.createElement('div'); r.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px'; r.append(...buttons);
      h.append(t, r); c.appendChild(h); node.appendChild(c); return c;
    }
    function slot(key, label, def) {
      const changed = Object.prototype.hasOwnProperty.call(M.swap, key), url = changed ? M.swap[key] : def;
      const set = async v => { if (v === undefined) delete M.swap[key]; else M.swap[key] = v; await save(); draw(); toast('Saved'); };
      const buttons = [btn(url ? 'Replace' : 'Add', () => pick('image/*', false, async f => { M.swap[key] = await upload(f[0]); await save(); toast('Saved'); }), 'pri')];
      if (url) buttons.push(btn('Delete', () => confirm('Remove this picture from the website?') && set('')));
      if (changed && def) buttons.push(btn('Original', () => set(undefined)));
      return tile(url, label, false, buttons);
    }
    function addFiles(kind, name, tier) {
      pick(kind === 'videos' ? 'video/*' : 'image/*', true, async files => {
        for (const f of files) {
          const url = await upload(f);
          await api('/api/admin/content', 'POST', shape('content', {title: f.name.replace(/\.[^.]*$/, ''), type: kind === 'videos' ? 'video' : 'photo', category: name, visibility: tier.toLowerCase(), status: 'published', media_url: url, thumbnail_url: '', body: ''}));
        }
        await reload(); delete D.content; toast('Added. It is live on the website.');
      });
    }
    function newAlbum(kind) {
      modal('New ' + (kind === 'videos' ? 'video' : 'photo') + ' collection', buildForm([{n: 'name', l: 'Name', req: 1}, {n: 'tier', l: 'Who can see it', opts: [['Regular', 'Regular'], ['Premium', 'Premium'], ['VIP', 'VIP']]}]), 'Create', async fd => {
        const name = String(fd.get('name') || '').trim(), tier = fd.get('tier'); if (!name) throw new Error('Give it a name.');
        if (albums(kind).some(a => a.name.toLowerCase() === name.toLowerCase())) throw new Error('That collection already exists.');
        M.gone = M.gone.filter(x => x !== kind + ':' + name);
        M.albums = M.albums.filter(x => !(x.kind === kind && x.name === name)).concat({kind, name, tier});
        await save(); draw(); toast('Created. Now add files to it.');
      });
    }
    const postsOf = kind => posts.filter(p => (/video/i.test(p.content_type) ? 'videos' : 'photos') === kind && p.media_url);
    function albums(kind) {
      const list = base[kind].map(a => ({name: a.name, tier: a.tier, built: a.items}));
      const add = (name, tier) => { if (!list.some(a => a.name.toLowerCase() === name.toLowerCase())) list.push({name, tier, built: []}); };
      M.albums.filter(a => a.kind === kind).forEach(a => add(a.name, a.tier));
      postsOf(kind).forEach(p => add(String(p.category || '').trim() || 'Latest ' + (kind === 'videos' ? 'Videos' : 'Photos'), tierName(p.visibility)));
      return list.filter(a => !M.gone.includes(kind + ':' + a.name));
    }
    function draw() {
      node.innerHTML = '';
      const S = base.slots;
      const main = card('Page pictures'), g = grid(); main.appendChild(g);
      g.append(slot('hero', 'Main picture, top of home page', S.hero));
      S.dramas.forEach((u, i) => g.append(slot('drama:' + i, 'Drama series ' + (i + 1), u)));
      Object.entries(base.rooms).forEach(([id, u]) => g.append(slot('room:' + id, 'Room: ' + pretty(id.replace(/-/g, ' ')), u)));
      S.samples.forEach((u, i) => g.append(slot('sample:' + i, 'Episode and cover picture ' + (i + 1), u)));
      ['photos', 'videos'].forEach(kind => {
        const video = kind === 'videos', word = video ? 'videos' : 'pictures';
        card(video ? 'Video Collections' : 'Photo Collections', [btn('New collection', () => newAlbum(kind), 'pri')]);
        albums(kind).forEach(a => {
          const key = kind + ':' + a.name, mine = postsOf(kind).filter(p => (String(p.category || '').trim() || 'Latest ' + (video ? 'Videos' : 'Photos')).toLowerCase() === a.name.toLowerCase());
          const removed = a.built.filter(u => M.hidden.includes(file(u)));
          const buttons = [btn('Add ' + word, () => addFiles(kind, a.name, a.tier), 'pri'),
            btn('Change cover', () => pick('image/*', false, async f => { M.swap[key] = await upload(f[0]); await save(); toast('Saved'); }))];
          if (M.swap[key]) buttons.push(btn('Remove cover', async () => { delete M.swap[key]; await save(); draw(); }));
          if (removed.length) buttons.push(btn('Restore deleted (' + removed.length + ')', async () => { M.hidden = M.hidden.filter(x => !removed.map(file).includes(x)); await save(); draw(); }));
          buttons.push(btn('Delete collection', async () => {
            if (!confirm(`Delete “${a.name}” and everything in it?`)) return;
            for (const p of mine) await api('/api/admin/content/' + p.id, 'DELETE');
            M.gone.push(key); M.albums = M.albums.filter(x => !(x.kind === kind && x.name === a.name)); delete M.swap[key];
            await save(); await reload(); delete D.content; draw(); toast('Deleted');
          }));
          const c = card(a.name + ' · ' + a.tier, buttons), list = grid(); c.appendChild(list);
          if (M.swap[key]) list.append(tile(M.swap[key], 'Cover', false, []));
          a.built.filter(u => !M.hidden.includes(file(u))).forEach(u => list.append(tile(u, 'Original picture', false, [btn('Delete', async () => {
            if (!confirm('Delete this picture from the website?')) return; M.hidden.push(file(u)); await save(); draw(); toast('Deleted'); })])));
          mine.forEach(p => list.append(tile(p.media_url, (p.title || 'Upload') + (p.status === 'published' ? '' : ' (draft)'), video, [btn('Delete', async () => {
            if (!confirm('Delete this for good?')) return; await api('/api/admin/content/' + p.id, 'DELETE'); await reload(); delete D.content; draw(); toast('Deleted'); })])));
          if (!list.children.length) list.innerHTML = '<p class="mut sm">Empty. The website shows “coming soon”.</p>';
        });
      });
      const note = card('Story pictures'); note.insertAdjacentHTML('beforeend', '<p class="mut sm">Story category and book covers are added and deleted in the E-book Workshop.</p>');
    }
    const site = document.createElement('iframe'); site.hidden = true; document.body.appendChild(site);
    site.onload = () => {
      let tries = 0; const w = site.contentWindow;
      const wait = setInterval(async () => {
        if (w.nmDefaultAlbums && w.nmRoomDefaults && w.nmSlotDefaults) {
          clearInterval(wait);
          base = JSON.parse(JSON.stringify({photos: w.nmDefaultAlbums.photos, videos: w.nmDefaultAlbums.videos, rooms: w.nmRoomDefaults, slots: w.nmSlotDefaults})); site.remove();
          try { await loadSettings(); await reload(); M = Object.assign({swap: {}, hidden: [], gone: [], albums: []}, jget('newsite_media', {})); draw(); } catch (e) { fail(e.message); }
        } else if (++tries > 60) { clearInterval(wait); site.remove(); fail('Could not load the website. Open this page again to retry.'); }
      }, 250);
    };
    site.src = 'index.html';
    return node;
  }

  views.pictures = () => { fresh(); pics = pics || buildPictures(); mount('picsHost', pics);
    return head('Pictures & Videos', 'Every picture and video on the website. Add, replace or delete them here.') + '<div id="picsHost"></div>'; };
  views.design = () => { fresh(); design = design || buildDesign(); mount('designHost', design);
    return head('Design & Home Page', 'Change words on the real website, and show or hide sections.') + '<div id="designHost"></div>'; };
  views.tv = () => { fresh(); tv = tv || buildTv(); mount('tvHost', tv);
    return head('TV & Links', 'Drama text and episodes, TV adverts, social links, terms and privacy.') + '<div id="tvHost"></div>'; };
})();
