(function () {
  "use strict";
  const q = () => {
      const e = document.activeElement;
      return (
        (e && /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)) ||
        document.querySelector(".ovl") ||
        !!popFor
      );
    },
    M = (e) => {
      if (!e) return 0;
      const n = String(e);
      return Date.parse(n.includes("T") ? n : n.replace(" ", "T") + "Z") || 0;
    },
    m = () => {
      if (!(!S.fanId || q()))
        try {
          render(!0);
        } catch {}
    };
  ((window.nmResetServerState = function () {
    ((NM_CHAT = {
      msgs: [],
      settings: { disappearing: !1, by: null },
      unread: 0,
      cid: null,
      sig: "",
    }),
      (NM_WALLET = []),
      (NM_CAT = null),
      (NM_NS = { seen: new Set(), del: new Set() }),
      (y = ""),
      (g = ""));
  }),
    (window.nmOnUnauthorized = function () {
      if (S.fanId) {
        try {
          (sessionStorage.removeItem("nm_api_token"), sessionStorage.removeItem(SESSION));
        } catch {}
        (nmResetEnt(), nmResetServerState(), (NM_MEM = null), (S.fanId = null), (S.page = "login"));
        try {
          (render(), toast("Your session ended. Please sign in again."));
        } catch {}
      }
    }));
  let f = !1,
    k = 0,
    v = 0;
  ((window.nmChatMarkRead = function () {
    NM_CHAT.unread = 0;
    const e = Date.now();
    e - k < 3e3 || !nmToken() || ((k = e), nmApi("/api/member/chat/read", {}).catch(() => {}));
  }),
    (window.nmChatPull = async function (e) {
      if (!(!S.fanId || f || !nmToken())) {
        ((f = !0), (v = Date.now()));
        try {
          const n = await nmApi("/api/member/chat", null, "GET");
          if (!S.fanId) return;
          const r = (n.messages || []).map((o) => ({
              id: o.id,
              from: o.from,
              k: o.kind || "text",
              text: o.text || "",
              t: o.t,
              read: !!o.read,
              exp: o.exp || 0,
              mid: o.has_media ? o.id : "",
              mime: o.mime || "",
              dur: o.dur || 0,
            })),
            i = S.page === "messages" || popFor === "chat" || !!document.querySelector(".cmf"),
            t = i ? 0 : n.unread || 0,
            s = JSON.stringify([r.map((o) => o.id + ":" + o.exp), n.settings, t]),
            a = e || s !== NM_CHAT.sig,
            c = t !== NM_CHAT.unread;
          ((NM_CHAT.msgs = r),
            (NM_CHAT.settings = n.settings || {}),
            (NM_CHAT.cid = n.conversation_id),
            (NM_CHAT.unread = t),
            (NM_CHAT.sig = s),
            i && (n.unread || 0) > 0 && nmChatMarkRead(),
            a && (load(), i && window.NMChat ? NMChat.refresh() : c && m()));
        } catch {
        } finally {
          f = !1;
        }
      }
    }),
    setInterval(() => {
      if (!S.fanId || document.hidden) return;
      (S.page === "messages" ||
        popFor === "chat" ||
        document.querySelector(".cmf") ||
        Date.now() - v > 2e4) &&
        nmChatPull(!1);
    }, 4e3),
    document.addEventListener("visibilitychange", () => {
      !document.hidden && S.fanId && nmChatPull(!1);
    }),
    (window.nmLoadNotifState = async function () {
      try {
        const e = await nmApi("/api/member/notification-state", null, "GET");
        ((NM_NS = { seen: new Set(e.seen || []), del: new Set(e.deleted || []) }), m());
      } catch {}
    }));
  const E = {
    pending: "requested",
    awaiting_payment: "sent",
    under_review: "proof",
    approved: "approved",
    rejected: "declined",
    completed: "approved",
  };
  let y = "";
  window.nmLoadWallet = async function (e) {
    if (!(!S.fanId || !nmToken()))
      try {
        const n = await nmApi("/api/member/payment-requests", null, "GET");
        if (!S.fanId) return;
        const r = new Map(NM_WALLET.map((a) => [a.id, a.status])),
          i = (n.items || [])
            .filter((a) => a.status !== "cancelled")
            .map((a) => {
              const c = a.payment_mode === "tokens";
              return {
                id: a.id,
                fanId: S.fanId,
                activity:
                  (a.item_title || "Request") +
                  (c
                    ? " · " + nf(a.token_cost) + " tokens"
                    : a.amount
                      ? " · " + a.currency + " " + nf(a.amount)
                      : ""),
                feature: a.item_title || "",
                status: E[a.status] || a.status,
                date: M(a.created_at),
                amount: c
                  ? nf(a.token_cost) + " tokens"
                  : a.amount
                    ? a.currency + " " + nf(a.amount)
                    : "",
                wallet: a.admin_instructions || "",
                paymentMode: a.payment_mode,
                requestNote: a.request_note || "",
                adminResponse: a.admin_response || "",
                kind: a.feature_key === "cloud9" ? "cloud9-key" : void 0,
              };
            }),
          t = JSON.stringify(i),
          s = e || t !== y;
        ((y = t),
          (NM_WALLET = i),
          i.some((a) => a.status === "approved" && r.has(a.id) && r.get(a.id) !== "approved") &&
            nmLoadEntitlements(),
          s && (load(), (S.page === "wallet" || S.page === "home") && m()));
      } catch {}
  };
  let w = 0;
  const L = window.nmLoadWallet;
  ((window.nmLoadWallet = async function (e) {
    return ((w = Date.now()), L(e));
  }),
    setInterval(() => {
      S.fanId &&
        !document.hidden &&
        (S.page === "wallet" || Date.now() - w > 3e4) &&
        nmLoadWallet(!1);
    }, 8e3));
  let g = "";
  ((window.nmLoadCatalogue = async function () {
    if (!S.fanId || !nmToken()) return;
    const e = (c) => nmApi(c, null, "GET").catch(() => null),
      [n, r, i, t] = await Promise.all([
        e("/api/plans"),
        e("/api/token-packages"),
        e("/api/member/feature-prices"),
        e("/api/member/payment-methods"),
      ]);
    if (!S.fanId) return;
    const s = {
        rate: n && n.token_value,
        plans: (n && n.plans) || [],
        packs: (r && r.packages) || [],
        feats: (i && i.items) || [],
        methods: (t && t.items) || [],
      },
      a = JSON.stringify(s);
    ((NM_CAT = s), a !== g && ((g = a), load(), m()));
  }),
    (window.nmApplyCatalogue = function (e) {
      const n = window.NM_CAT;
      if (!n) return;
      const r = (t) => Math.max(1, Math.round((Number(t.duration_days) || 30) / 30)),
        i = (t) => ({
          id: t.id,
          label: t.name + " · " + r(t) + " month" + (r(t) > 1 ? "s" : ""),
          price: Number(t.price) || 0,
          token_price: Number(t.token_price) || 0,
        });
      (n.plans.length
        ? ((e.prices.currency = n.plans[0].currency || e.prices.currency),
          (e.prices.sub = n.plans.filter((t) => !/vip/i.test(t.name)).map(i)),
          (e.prices.vip = n.plans.filter((t) => /vip/i.test(t.name)).map(i)))
        : ((e.prices.sub = []), (e.prices.vip = [])),
        (e.prices.token = n.packs.map((t) => ({
          id: t.id,
          label: nf(Number(t.token_amount) + Number(t.bonus_tokens || 0)) + " tokens",
          price: Number(t.price) || 0,
        }))),
        (TOKEN_PACKS.length = 0),
        n.packs.forEach((t) =>
          TOKEN_PACKS.push(Number(t.token_amount) + Number(t.bonus_tokens || 0)),
        ),
        ["tip", "shout", "ppv", "custom", "visit", "cloud9"].forEach((t) => {
          e.prices[t] = n.feats
            .filter((s) => s.feature_key === t)
            .map((s) => ({
              id: s.id,
              label: s.title,
              price: Number(s.cash_price) || 0,
              token_price: Number(s.token_price) || 0,
              item_key: s.item_key,
            }));
        }),
        (e.site.payments = n.methods.map((t) => ({
          id: t.id,
          type: t.method_name,
          provider: t.method_type || "",
          accName: t.account_name || "",
          accNo: t.account_number || t.payment_details || "",
          note: t.instructions || "",
          on: !0,
        }))),
        n.feats.find((t) => t.feature_key === "cloud9") &&
          (e.site.cloud9KeyTokenPrice =
            Number(n.feats.find((t) => t.feature_key === "cloud9").token_price) || void 0));
    }));
  async function N(e) {
    let n;
    try {
      n = await nmApi("/api/member/checkout/options", null, "GET");
    } catch (l) {
      toast(l.message || "Payments are unavailable right now.");
      return;
    }
    const r = [
      ["crypto", "Crypto"],
      ["gift", "Gift card"],
      ["card", "Card"],
    ].filter((l) => n[l[0]]);
    e.type === "subscription" &&
      e.tk &&
      n.tokens &&
      r.push(["tokens", `Tokens: ${nf(e.tk)} TK (you have ${nf(n.token_balance || 0)})`]);
    const i =
        modal(`<button class="x" data-act="close" aria-label="Close">${I("x")}</button><h3>${esc(e.title)}</h3><p class="mut">${esc(e.sub)}</p>
    ${e.note ? `<div class="fr" style="margin-top:12px"><label for="rnote">${e.note}</label><textarea id="rnote" maxlength="300"></textarea></div>` : ""}
    ${r.length ? `<div class="fr" style="margin-top:12px"><label for="rpm">Pay with</label><select id="rpm">${r.map((l) => `<option value="${l[0]}">${l[1]}</option>`).join("")}</select></div>` : '<p class="mut" style="margin-top:12px">No payment options are available yet.</p>'}
    <div id="giftBox" hidden><p class="mut" style="margin-top:12px">${esc(n.gift_brands ? "Accepted: " + n.gift_brands + ". " : "")}${esc(n.gift_note || "")}</p>
      <div class="fr"><label for="gcode">Gift card code</label><input id="gcode" autocomplete="off" maxlength="190"></div>
      <div class="fr"><label for="gfile">Photo of the card</label><input id="gfile" type="file" accept="image/*"></div></div>
    <div class="err" id="rerr2"></div>
    <div class="acts"><button class="btn line" data-act="close">Cancel</button>${e.tk && e.type !== "subscription" ? `<button class="btn line" id="okTk">Pay ${nf(e.tk)} TK</button>` : ""}<button class="btn gold" id="okAsk" ${r.length ? "" : "disabled"}>Continue</button></div>`),
      t = i.querySelector("#rpm"),
      s = i.querySelector("#giftBox"),
      a = () => {
        s.hidden = !t || t.value !== "gift";
      };
    (t && (t.onchange = a), a());
    const c = async (l) => {
      const h = i.querySelector("#rerr2"),
        _ = e.note ? (i.querySelector("#rnote").value || "").trim() : "";
      if (e.needNote && !_) {
        h.textContent = "Please fill this in.";
        return;
      }
      const p = t && t.value,
        C = i.querySelector("#gcode").value.trim(),
        A = i.querySelector("#gfile").files[0];
      if (l === "cash" && p === "gift" && (!C || !A)) {
        h.textContent = "Add both the code and a photo of the card.";
        return;
      }
      const T = i.querySelectorAll("button");
      T.forEach((d) => (d.disabled = !0));
      try {
        let d = "Request sent. Your tokens are reserved.";
        if (l === "tokens") {
          const u = await e.submit(l, void 0, _);
          e.type === "subscription" && (d = (u && u.message) || d);
        } else {
          const u = p === "gift" ? await shrink(A, 1400) : "",
            b = await nmApi("/api/member/checkout", {
              method: p,
              purchase_type: e.type,
              purchase_reference: e.ref,
              request_note: _,
            });
          if (p === "gift")
            (await nmApi("/api/member/payment-requests/" + encodeURIComponent(b.id) + "/receipt", {
              receipt_file_url: u,
              transaction_reference: C,
            }),
              (d = "Gift card sent. Waiting for approval."));
          else {
            if (b.url) {
              location.href = b.url;
              return;
            }
            d = "Order saved. See your Wallet.";
          }
        }
        (await nmLoadWallet(!0),
          l === "tokens" && nmLoadEntitlements(),
          closeModal(),
          (S.page = "wallet"),
          render(),
          toast(d));
      } catch (d) {
        (T.forEach((u) => (u.disabled = !1)),
          (h.textContent = d.message || "Could not send your request."));
      }
    };
    i.querySelector("#okAsk").onclick = () => c(t && t.value === "tokens" ? "tokens" : "cash");
    const o = i.querySelector("#okTk");
    o && (o.onclick = () => c("tokens"));
  }
  (Object.assign(ACTS, {
    ask(e) {
      const n = me(),
        r = e.k,
        i = FEATS[r],
        t = (DB.prices[r] || []).find((a) => a.id === e.id);
      if (!t || !n) return;
      if (blockedFeat(n, r)) {
        toast("This feature is restricted on your account");
        return;
      }
      if (
        DB.wallet.some(
          (a) =>
            a.fanId === n.id &&
            a.feature &&
            t.label.indexOf(a.feature) === 0 &&
            ["requested", "sent", "proof"].includes(a.status),
        )
      ) {
        (toast("You already have a pending request for this"), (S.page = "wallet"), render());
        return;
      }
      const s = r === "sub" || r === "vip";
      N({
        type: s ? "subscription" : "feature",
        ref: t.id,
        title: i.name,
        sub: t.label + " · " + money(t.price),
        note: i.note,
        needNote: i.needNote,
        tk: r === "token" ? 0 : tkOf(t),
        submit: (a, c, o) =>
          s
            ? nmApi("/api/member/payment-requests", {
                purchase_type: "subscription",
                purchase_reference: t.id,
                payment_mode: a,
                payment_method_id: c,
              })
            : nmApi("/api/member/feature-requests", {
                purchase_reference: t.id,
                payment_mode: a,
                payment_method_id: c,
                request_note: o,
              }),
      });
    },
    tokenpay() {
      const e = +(S.tokenAmount || 0);
      if (!Number.isInteger(e) || e < 1) {
        toast("Choose a valid token amount.");
        return;
      }
      const n = ((NM_CAT && NM_CAT.packs) || []).find(
        (r) => Number(r.token_amount) + Number(r.bonus_tokens || 0) === e,
      );
      if (!n) {
        toast("Choose one of the available token packages.");
        return;
      }
      N({
        type: "tokens",
        ref: n.id,
        title: "Buy tokens",
        sub: nf(e) + " tokens · " + money(Number(n.price)),
        submit: (r, i) =>
          nmApi("/api/member/payment-requests", {
            purchase_type: "tokens",
            purchase_reference: n.id,
            payment_mode: "cash",
            payment_method_id: i,
          }),
      });
    },
    proceedc9() {
      const e = me(),
        n = (DB.prices.cloud9 || [])[0];
      if (!["vip"].includes(String(e.rank || "").toLowerCase())) {
        toast("VIP membership is required.");
        return;
      }
      if (!n) {
        toast("Cloud9 keys are issued by management. Send MELI a message to request yours.");
        return;
      }
      nmApi("/api/member/feature-requests", {
        purchase_reference: n.id,
        payment_mode: "tokens",
        request_note: "Cloud9 key request",
      })
        .then(async () => {
          (await nmLoadWallet(!0),
            nmLoadEntitlements(),
            (S.cloud9Step = 0),
            render(),
            toast("Your request was sent. Tokens are reserved until it is approved."));
        })
        .catch((r) => toast(r.message || "Request failed"));
    },
  }),
    (window.nmAfterLogin = function () {
      !S.fanId ||
        !nmToken() ||
        (nmChatPull(!0), nmLoadNotifState(), nmLoadWallet(!0), nmLoadCatalogue());
    }),
    setInterval(() => {
      S.fanId && !document.hidden && nmLoadCatalogue();
    }, 3e5),
    S.fanId && nmAfterLogin());
})();
