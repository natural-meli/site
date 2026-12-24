(function () {
  "use strict";
  Object.assign(P, {
    plus: '<path d="M12 5v14M5 12h14"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    expand: '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>',
    gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    dots: '<path d="M12 5.5h.01M12 12h.01M12 18.5h.01"/>',
  });
  const _ = 864e5,
    et = 40 * 1024 * 1024,
    k = 6,
    at = (t) => {
      const e = mutate(t);
      try {
        lastRaw = readRaw();
      } catch {}
      return e;
    },
    h = (t) => (DB.chatCfg && DB.chatCfg[t]) || { dis: !1 },
    st = () => "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    N = (t) => new Date(t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    x = (t) => (
      (t = Math.max(0, Math.round(t || 0))),
      Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0")
    ),
    O = (t) => {
      const e = Math.ceil((t - Date.now()) / 36e5);
      return e > 1 ? e + "h" : "<1h";
    };
  function j(t) {
    const e = new Date(t),
      a = new Date(),
      s = (n) => n.toDateString();
    return s(e) === s(a)
      ? "Today"
      : s(e) === s(new Date(a - _))
        ? "Yesterday"
        : e.toLocaleDateString(void 0, {
            day: "numeric",
            month: "short",
            year: e.getFullYear() === a.getFullYear() ? void 0 : "numeric",
          });
  }
  const p = () => {
      const t = me();
      return !!(t && isRestricted(t, "Send messages"));
    },
    y = () => {
      try {
        nmChatMarkRead();
      } catch {}
    },
    m = new Map();
  function B(t) {
    const e = t.indexOf(","),
      a = t.slice(5, t.indexOf(";")),
      s = atob(t.slice(e + 1)),
      n = new Uint8Array(s.length);
    for (let c = 0; c < s.length; c++) n[c] = s.charCodeAt(c);
    return new Blob([n], { type: a });
  }
  function V(t) {
    return new Promise((e, a) => {
      const s = new FileReader();
      ((s.onload = () => e(s.result)),
        (s.onerror = () => a(new Error("read"))),
        s.readAsDataURL(t));
    });
  }
  function D(t) {
    return t
      ? m.has(t)
        ? Promise.resolve(m.get(t))
        : nmApi("/api/member/chat/messages/" + encodeURIComponent(t) + "/attachment", null, "GET")
            .then((e) => {
              const a = URL.createObjectURL(B(e.attachment_url));
              return (m.set(t, a), a);
            })
            .catch(() => null)
      : Promise.resolve(null);
  }
  function w(t) {
    t.forEach((e) => {
      if (e.mid) {
        const a = m.get(e.mid);
        if (a) {
          try {
            URL.revokeObjectURL(a);
          } catch {}
          m.delete(e.mid);
        }
      }
    });
  }
  function Y(t) {
    t &&
      $$("[data-mid]", t).forEach((e) => {
        e.dataset.ok ||
          !e.dataset.mid ||
          ((e.dataset.ok = "1"),
          D(e.dataset.mid).then((a) => {
            if (a) e.src = a;
            else {
              const s = document.createElement("span");
              ((s.className = "cm-chip"),
                (s.textContent = "Media not available"),
                (e.closest(".cm-img") || e).replaceWith(s));
            }
          }));
      });
  }
  function z(t) {
    const e = Date.now();
    return NM_CHAT.msgs.some((a) => a.exp && a.exp <= e);
  }
  function f() {
    if (!S.fanId || !z(S.fanId)) return !1;
    const t = Date.now(),
      e = NM_CHAT.msgs.filter((a) => a.exp && a.exp <= t);
    return ((NM_CHAT.msgs = NM_CHAT.msgs.filter((a) => !(a.exp && a.exp <= t))), w(e), load(), !0);
  }
  const X = (t) =>
    (DB.msgs[t] || [])
      .filter((e) => !e.hf)
      .slice()
      .sort((e, a) => e.t - a.t);
  function q(t, e) {
    return t.k === "image"
      ? e
        ? `<button type="button" class="cm-img" data-act="chatview" data-id="${esc(t.id)}" aria-label="Open photo"><img data-mid="${esc(t.mid || "")}" ${t.src ? `src="${esc(t.src)}"` : ""} alt="Photo"></button>`
        : `<button type="button" class="cm-chip" data-act="chatfull">${I("img", 15)} Photo · view in Full</button>`
      : t.k === "video"
        ? e
          ? `<video class="cm-vid" data-mid="${esc(t.mid || "")}" controls playsinline preload="metadata"></video>`
          : `<button type="button" class="cm-chip" data-act="chatfull">${I("video", 15)} Video · watch in Full</button>`
        : t.k === "audio"
          ? e
            ? `<div class="cm-aud"><audio data-mid="${esc(t.mid || "")}" controls preload="metadata"></audio></div>`
            : `<button type="button" class="cm-chip" data-act="chatfull">${I("mic", 15)} Voice note ${x(t.dur)} · play in Full</button>`
          : "";
  }
  function G(t, e) {
    const a = t.from === "fan",
      s = S.cmSel === t.id,
      n = esc(t.id),
      c = t.text ? `<span class="cm-t">${esc(t.text)}</span>` : "",
      o = t.exp
        ? `<span class="cm-v" title="Disappears automatically">${I("clock", 11)} ${O(t.exp)}</span>`
        : "";
    return `<div class="cm-row ${a ? "out" : "in"}"><div class="cm-bw"><div class="cm-b">${q(t, e)}${c}<small>${N(t.t)}${o}</small></div><button type="button" class="cm-dots" data-act="chatsel" data-id="${n}" aria-label="Message options" aria-expanded="${s}">${I("dots", 16)}</button></div>${s ? `<div class="cm-acts"><button type="button" data-act="chatdelme" data-id="${n}">${I("trash", 13)} Delete for me</button>${a ? `<button type="button" class="dg" data-act="chatdelall" data-id="${n}">${I("trash", 13)} Delete for everyone</button>` : ""}</div>` : ""}</div>`;
  }
  function M(t) {
    const e = S.fanId,
      a = X(e),
      s = h(e),
      n = s.dis
        ? `<div class="cm-pill">${I("clock", 12)} Disappearing messages on · 24 h · set by ${s.by === "creator" ? "MELI" : "you"}</div>`
        : "";
    if (!a.length)
      return (
        n +
        `<div class="cm-empty">${I("msg", 26)}<b>No messages yet</b><small>Say hello 👋</small></div>`
      );
    let c = n,
      o = "";
    return (
      a.forEach((d) => {
        if (t) {
          const u = j(d.t);
          u !== o && ((c += `<div class="cm-day">${u}</div>`), (o = u));
        }
        c += G(d, t);
      }),
      c
    );
  }
  const L = (t) =>
      `<button type="button" class="cm-sw" role="switch" aria-checked="${!!t.dis}" data-act="chatdis" aria-label="Disappearing messages after 24 hours"><i></i></button>`,
    T = (t, e) =>
      `<div class="cm-h"><span class="cm-av">${I("flame", 20)}</span><div class="cm-ht"><b class="notranslate">MELI</b><small class="cm-stat">${e.dis ? "Disappearing messages · 24 h" : "Direct messages"}</small></div><div class="cm-hb">${t ? `<button type="button" class="cm-ic" data-act="chatset" aria-label="Chat settings">${I("gear", 18)}</button>` : `<button type="button" class="cm-ic" data-act="chatmset" aria-label="Chat settings" aria-expanded="false">${I("gear", 18)}</button><button type="button" class="cm-full" data-act="chatfull">${I("expand", 14)} Full</button><button type="button" class="cm-ic cm-close" data-act="chatmclose" aria-label="Close chat">${I("xmark", 16)}</button>`}</div></div>`;
  function W() {
    const t = h(S.fanId),
      e = p();
    return (
      T(!1, t) +
      `<div class="cm-set" hidden><div class="cm-srow"><span class="cm-sl">${I("clock", 16)}<span><b>Disappear after 24 hours</b><small>Applies to both of you. Either of you can switch it off.</small></span></span>${L(t)}</div>
    <button type="button" class="cm-srow" data-act="chatfull"><span class="cm-sl">${I("trash", 16)}<span><b>Clear chat · Delete for both</b><small>Available in Full view</small></span></span>${I("expand", 15)}</button></div><div class="cm-list notranslate" id="cmList">${M(!1)}</div><div class="cm-ft"><div class="cm-in"><button type="button" class="cm-ic lk" data-act="chatlock" aria-label="Add photo or video (Full view)">${I("plus", 18)}</button><input id="cmIn" placeholder="${e ? "Messaging is restricted" : "Type a message…"}" maxlength="600" autocomplete="off" ${e ? "disabled" : ""}><button type="button" class="cm-ic lk" data-act="chatlock" aria-label="Voice note (Full view)">${I("mic", 18)}</button><button type="button" class="cm-send" data-act="chatmsend" aria-label="Send" ${e ? "disabled" : ""}>${I("send", 18)}</button></div></div>`
    );
  }
  function J(t) {
    f();
    const e = h(t.id),
      a = isRestricted(t, "Send messages");
    return `<main class="cm-main"><div class="wrap"><section class="cmf" id="cmf" aria-label="Chat with MELI">${T(!0, e)}
  <div class="cm-menu" hidden><div class="cm-srow"><span class="cm-sl">${I("clock", 16)}<span><b>Disappear after 24 hours</b><small>Applies to both of you. Either of you can switch it off.</small></span></span>${L(e)}</div>
   <button type="button" class="cm-srow" data-act="chatclear"><span class="cm-sl">${I("trash", 16)}<span><b>Clear chat</b><small>Removes the messages from your side only</small></span></span></button>
   <button type="button" class="cm-srow dg" data-act="chatdelboth"><span class="cm-sl">${I("trash", 16)}<span><b>Delete chat for both</b><small>Removes everything from both of your chats</small></span></span></button></div>
  <div class="cm-list full notranslate" id="chat">${M(!0)}</div>
  <div class="cm-tray" id="cmTray" hidden></div>
  <div class="cm-ft" id="cmFt"><div class="cm-in"><button type="button" class="cm-ic" data-act="chatpick" aria-label="Add photos or videos from your gallery" ${a ? "disabled" : ""}>${I("plus", 20)}</button><input id="msgIn" placeholder="${a ? "Messaging is restricted" : "Type a message…"}" maxlength="600" autocomplete="off" ${a ? "disabled" : ""}><button type="button" class="cm-ic" id="cmMic" data-act="chatrec" aria-label="Record a voice note" ${a ? "disabled" : ""}>${I("mic", 20)}</button><button type="button" class="cm-send" data-act="sendmsg" aria-label="Send" ${a ? "disabled" : ""}>${I("send", 18)}</button></div>
   <div class="cm-rec" hidden><button type="button" class="cm-ic dg" data-act="chatreccancel" aria-label="Cancel recording">${I("trash", 18)}</button><span class="cm-dot"></span><b id="cmTime">0:00</b><span class="cm-hint">Recording…</span><button type="button" class="cm-send" data-act="chatrecsend" aria-label="Send voice note">${I("send", 18)}</button></div>
   <input type="file" id="cmFile" accept="image/*" multiple hidden></div></section></div></main>`;
  }
  ((viewMessages = J),
    (unreadMsgs = function (t) {
      return NM_CHAT.unread || 0;
    }));
  function l(t) {
    if (!S.fanId || !me()) return;
    $$(".cm-list").forEach((s) => {
      const n = s.scrollHeight - s.scrollTop - s.clientHeight < 80,
        c = s.scrollTop;
      ((s.innerHTML = M(s.classList.contains("full"))),
        Y(s),
        (s.scrollTop = t || n ? s.scrollHeight : c));
    });
    const e = h(S.fanId);
    ($$(".cm-sw").forEach((s) => s.setAttribute("aria-checked", String(!!e.dis))),
      $$(".cm-stat").forEach((s) => {
        s.textContent = e.dis ? "Disappearing messages · 24 h" : "Direct messages";
      }),
      (popFor === "chat" || $(".cmf")) && y());
    const a = $("#pop");
    popFor === "chat" && a && a._place && a._place();
  }
  const K = () => popFor === "chat" || !!$(".cmf");
  async function b(t) {
    const e = { kind: t.k || "text", message_body: t.text || "" };
    t.blob &&
      ((e.attachment_url = await V(t.blob)), t.dur && (e.duration_seconds = Math.round(t.dur)));
    const a = await nmApi("/api/member/chat/messages", e);
    if (t.blob && a.id)
      try {
        m.set(a.id, URL.createObjectURL(t.blob));
      } catch {}
    return (await nmChatPull(!0), a);
  }
  async function Q(t) {
    try {
      (await nmApi("/api/member/chat/settings", { disappearing: !!t }),
        await nmChatPull(!0),
        f(),
        l(!1),
        toast(
          t
            ? "Disappearing messages are ON for both of you"
            : "Disappearing messages are OFF for both of you",
        ));
    } catch (e) {
      (toast(e.message || "Could not change the setting"), l(!1));
    }
  }
  function E(t, e, a, s) {
    modal(
      `<h3>${esc(t)}</h3><p class="mut" style="margin:8px 0 14px">${esc(e)}</p><div class="cm-conf"><button type="button" class="btn line sm" data-act="chatlbclose">Cancel</button><button type="button" class="btn rose sm" data-act="${a}">${esc(s)}</button></div>`,
    );
  }
  let r = [];
  function R(t, e) {
    return new Promise((a, s) => {
      const n = URL.createObjectURL(t),
        c = new Image();
      ((c.onload = () => {
        const o = Math.min(1, e / Math.max(c.width, c.height)),
          d = document.createElement("canvas");
        ((d.width = Math.max(1, Math.round(c.width * o))),
          (d.height = Math.max(1, Math.round(c.height * o))),
          d.getContext("2d").drawImage(c, 0, 0, d.width, d.height),
          URL.revokeObjectURL(n),
          d.toBlob((u) => (u ? a(u) : s(new Error("blob"))), "image/jpeg", 0.84));
      }),
        (c.onerror = () => {
          (URL.revokeObjectURL(n), s(new Error("img")));
        }),
        (c.src = n));
    });
  }
  function C() {
    const t = $("#cmTray");
    if (!t) return;
    ((t.hidden = !r.length),
      (t.innerHTML = r
        .map(
          (a, s) =>
            `<div class="cm-pv">${a.kind === "image" ? `<img src="${a.url}" alt="">` : `<video src="${a.url}" muted playsinline preload="metadata"></video><span class="cm-pvk">${I("play", 12)}</span>`}<button type="button" data-act="chatpvx" data-i="${s}" aria-label="Remove">${I("xmark", 12)}</button></div>`,
        )
        .join("")));
    const e = $("#msgIn");
    (e && (e.placeholder = r.length ? "Add a caption…" : "Type a message…"), g());
  }
  function g() {
    const t = $(".cmf .cm-in"),
      e = $("#msgIn");
    t && t.classList.toggle("has", !!((e && e.value.trim()) || r.length));
  }
  function A() {
    (r.forEach((t) => {
      try {
        URL.revokeObjectURL(t.url);
      } catch {}
    }),
      (r = []));
  }
  async function Z() {
    const t = me();
    if (!t) return;
    if (isRestricted(t, "Send messages")) {
      toast("Messaging is restricted");
      return;
    }
    const e = $("#msgIn"),
      a = (e ? e.value : "").trim();
    if (!r.length && !a) return;
    const s = r.slice(),
      n = $(".cmf .cm-in");
    n && n.classList.add("busy");
    try {
      if (s.length) {
        for (let c = 0; c < s.length; c++) {
          const o = s[c];
          await b({ k: o.kind, blob: o.blob, text: c === 0 ? a : "" });
        }
        (A(), C());
      } else await b({ text: a });
      (e && ((e.value = ""), e.focus()), g(), l(!0));
    } catch (c) {
      toast(c.message || "Message not sent. Try again.");
    } finally {
      n && n.classList.remove("busy");
    }
  }
  const i = { mr: null, ch: [], t0: 0, iv: 0, stream: null, keep: !1 };
  function U(t) {
    const e = $(".cmf .cm-in"),
      a = $(".cmf .cm-rec");
    (e && (e.hidden = t), a && (a.hidden = !t));
    const s = $("#cmTime");
    s && (s.textContent = "0:00");
  }
  async function tt() {
    if (p()) {
      toast("Messaging is restricted");
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      toast("Voice notes are not supported in this browser or page");
      return;
    }
    try {
      const t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
      ((i.stream = t), (i.ch = []), (i.keep = !1));
      const e = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"].find(
          (s) => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(s),
        ),
        a = new MediaRecorder(t, e ? { mimeType: e } : void 0);
      ((i.mr = a),
        (a.ondataavailable = (s) => {
          s.data && s.data.size && i.ch.push(s.data);
        }),
        (a.onstop = H),
        a.start(),
        (i.t0 = Date.now()),
        U(!0),
        (i.iv = setInterval(() => {
          const s = (Date.now() - i.t0) / 1e3,
            n = $("#cmTime");
          (n && (n.textContent = x(s)), s >= 60 && v(!0));
        }, 250)));
    } catch (t) {
      toast(
        /NotAllowed|denied|Permission/i.test(String((t && t.name) || t))
          ? "Microphone permission was denied"
          : "Could not start recording",
      );
    }
  }
  function v(t) {
    ((i.keep = t), clearInterval(i.iv));
    try {
      i.mr && i.mr.state !== "inactive" ? i.mr.stop() : H();
    } catch {}
  }
  async function H() {
    const t = (Date.now() - i.t0) / 1e3;
    (i.stream && i.stream.getTracks().forEach((n) => n.stop()), (i.stream = null), U(!1));
    const e = i.keep,
      a = i.ch;
    if (((i.ch = []), (i.mr = null), !e || !a.length)) return;
    if (t < 1) {
      toast("Voice note too short");
      return;
    }
    const s = new Blob(a, { type: (a[0] && a[0].type) || "audio/webm" });
    try {
      (await b({ k: "audio", blob: s, dur: t }), l(!0));
    } catch (n) {
      toast(n.message || "Could not send the voice note");
    }
  }
  (Object.assign(ACTS, {
    togglechat(t, e) {
      if (!me()) return;
      (f(), (S.cmSel = null));
      const s = openPop("chat", e, W());
      if (!s) return;
      y();
      const n = e.querySelector("em");
      n && n.remove();
      const c = $("#cmList", s);
      c && (c.scrollTop = c.scrollHeight);
    },
    chatmclose() {
      closePop();
      const t = $("[data-act=togglechat]");
      t && t.focus({ preventScroll: !0 });
    },
    chatfull() {
      (closePop(), closeModal(), y(), go("messages"));
    },
    chatmset(t, e) {
      const a = $("#pop .cm-set");
      if (!a) return;
      ((a.hidden = !a.hidden), e.setAttribute("aria-expanded", String(!a.hidden)));
      const s = $("#pop");
      s && s._place && s._place();
    },
    chatset() {
      const t = $(".cmf .cm-menu");
      t && (t.hidden = !t.hidden);
    },
    chatdis() {
      Q(!h(S.fanId).dis);
    },
    async chatmsend() {
      const t = $("#cmIn");
      if (!t) return;
      const e = t.value.trim();
      if (e) {
        if (p()) {
          toast("Messaging is restricted");
          return;
        }
        t.value = "";
        try {
          (await b({ text: e }), l(!0));
        } catch (a) {
          ((t.value = e), toast(a.message || "Message not sent. Try again."));
        }
        t.focus();
      }
    },
    sendmsg() {
      Z();
    },
    chatlock() {
      (toast("Photos, videos & voice notes are in Full view — opening it"),
        setTimeout(() => ACTS.chatfull(), 500));
    },
    chatsel(t) {
      ((S.cmSel = S.cmSel === t.id ? null : t.id), l(!1));
    },
    chatdelme(t) {
      ((NM_CHAT.msgs = NM_CHAT.msgs.filter((e) => e.id !== t.id)),
        load(),
        (S.cmSel = null),
        l(!1),
        toast("Deleted for you"),
        nmApi("/api/member/chat/messages/" + encodeURIComponent(t.id) + "/hide", {}).catch(() =>
          nmChatPull(!0),
        ));
    },
    chatdelall(t) {
      const e = NM_CHAT.msgs.find((a) => a.id === t.id && a.from === "fan");
      if (((S.cmSel = null), !e)) {
        (l(!1), toast("You can only delete your own messages for everyone"));
        return;
      }
      ((NM_CHAT.msgs = NM_CHAT.msgs.filter((a) => a.id !== t.id)),
        w([e]),
        load(),
        l(!1),
        toast("Deleted for everyone"),
        nmApi("/api/member/chat/messages/" + encodeURIComponent(t.id), null, "DELETE").catch(() =>
          nmChatPull(!0),
        ));
    },
    chatclear() {
      const t = $(".cmf .cm-menu");
      (t && (t.hidden = !0),
        E(
          "Clear this chat?",
          "All messages will be removed from your side only. MELI will still see them.",
          "chatclearme",
          "Clear chat",
        ));
    },
    chatclearme() {
      ((NM_CHAT.msgs = []),
        load(),
        closeModal(),
        (S.cmSel = null),
        l(!1),
        toast("Chat cleared on your side"),
        nmApi("/api/member/chat/clear", { scope: "me" }).catch(() => nmChatPull(!0)));
    },
    chatdelboth() {
      const t = $(".cmf .cm-menu");
      (t && (t.hidden = !0),
        E(
          "Delete chat for both?",
          "Every message, photo, video and voice note will be permanently removed from both your chat and MELI’s chat.",
          "chatdelbothgo",
          "Delete for both",
        ));
    },
    chatdelbothgo() {
      (w(NM_CHAT.msgs),
        (NM_CHAT.msgs = []),
        load(),
        closeModal(),
        (S.cmSel = null),
        l(!1),
        toast("Chat deleted for both of you"),
        nmApi("/api/member/chat/clear", { scope: "both" }).catch(() => nmChatPull(!0)));
    },
    chatlbclose() {
      closeModal();
    },
    chatpick() {
      if (p()) {
        toast("Messaging is restricted");
        return;
      }
      const t = $("#cmFile");
      t && t.click();
    },
    chatpvx(t) {
      const e = r.splice(+t.i, 1)[0];
      if (e)
        try {
          URL.revokeObjectURL(e.url);
        } catch {}
      C();
    },
    chatview(t) {
      const e = (DB.msgs[S.fanId] || []).find((a) => a.id === t.id);
      e &&
        D(e.mid).then((a) => {
          a &&
            modal(
              `<button class="x" data-act="chatlbclose" aria-label="Close">${I("xmark")}</button><div class="cm-lb"><img src="${a}" alt="Photo"></div>`,
            );
        });
    },
    chatrec() {
      tt();
    },
    chatreccancel() {
      v(!1);
    },
    chatrecsend() {
      v(!0);
    },
  }),
    document.addEventListener("change", async (t) => {
      if (t.target.id !== "cmFile") return;
      const e = [...t.target.files];
      if (((t.target.value = ""), !e.length)) return;
      for (const s of e) {
        if (r.length >= k) {
          toast("You can add up to " + k + " files at once");
          break;
        }
        const n = /^image\//.test(s.type),
          c = /^video\//.test(s.type) || /\.(mp4|mov|webm|3gp|m4v)$/i.test(s.name);
        try {
          if (n) {
            let o = await R(s, 1280);
            (o.size > 95e4 && (o = await R(s, 800)),
              r.push({ kind: "image", blob: o, url: URL.createObjectURL(o) }));
          } else if (c) {
            toast("Videos cannot be sent in chat yet. Send a photo or a voice note.");
            continue;
          }
        } catch {
          toast("Could not read that file");
        }
      }
      C();
      const a = $("#msgIn");
      a && a.focus();
    }),
    document.addEventListener("input", (t) => {
      t.target.id === "msgIn" && g();
    }),
    document.addEventListener("keydown", (t) => {
      t.key === "Enter" && t.target.id === "cmIn" && (t.preventDefault(), ACTS.chatmsend());
    }),
    document.addEventListener("click", (t) => {
      const e = $(".cmf .cm-menu");
      e && !e.hidden && !t.target.closest(".cm-menu,[data-act=chatset],.ovl") && (e.hidden = !0);
    }));
  const F = $("#app");
  if (
    (F &&
      window.MutationObserver &&
      new MutationObserver(() => {
        $(".cmf") ? g() : (i.mr && v(!1), r.length && A());
      }).observe(F, { childList: !0 }),
    setInterval(() => {
      S.fanId && f() && l(!1);
    }, 2e4),
    (window.NMChat = {
      live: K,
      refresh: () => {
        (load(), f(), l(!1));
      },
    }),
    (function () {
      const t = window.visualViewport;
      if (!t) return;
      const e = () => {
        const a = document.documentElement.classList.contains("nm-chatpage");
        if (
          (document.documentElement.style.setProperty(
            "--nm-vh",
            a ? Math.round(t.height) + "px" : "",
          ),
          a)
        ) {
          window.scrollTo(0, 0);
          const s = document.getElementById("chat");
          s &&
            document.activeElement &&
            document.activeElement.id === "msgIn" &&
            (s.scrollTop = s.scrollHeight);
        }
      };
      (t.addEventListener("resize", e),
        t.addEventListener("scroll", e),
        addEventListener("orientationchange", () => setTimeout(e, 250)),
        new MutationObserver(e).observe(document.documentElement, {
          attributes: !0,
          attributeFilter: ["class"],
        }),
        e());
    })(),
    S.page === "messages" && S.fanId && $("#app main"))
  )
    try {
      render(!0);
    } catch {}
})();
