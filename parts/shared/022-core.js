const KEY = "cms_db_v2",
  SESSION = "nm_fan",
  AGE = "nm_age",
  $ = (e, t = document) => t.querySelector(e),
  $$ = (e, t = document) => [...t.querySelectorAll(e)],
  esc = (e) =>
    String(e ?? "").replace(
      /[&<>"']/g,
      (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t],
    ),
  nf = (e) => (+e).toLocaleString(),
  nk = (e) =>
    new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(e),
  ago = (e) => {
    const t = (Date.now() - e) / 1e3;
    return t < 60
      ? "just now"
      : t < 3600
        ? Math.floor(t / 60) + " min ago"
        : t < 86400
          ? Math.floor(t / 3600) + " h ago"
          : new Date(e).toLocaleDateString(void 0, { day: "numeric", month: "short" });
  };
function hash(e, t) {
  let a = 3735928559 ^ t.length,
    s = 1103547991 ^ t.length;
  const n = t + "|" + e;
  for (let i = 0; i < n.length; i++) {
    const o = n.charCodeAt(i);
    ((a = Math.imul(a ^ o, 2654435761)), (s = Math.imul(s ^ o, 1597334677)));
  }
  return (
    (a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)),
    (s = Math.imul(s ^ (s >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909)),
    (4294967296 * (2097151 & s) + (a >>> 0)).toString(36)
  );
}
const P = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    wallet:
      '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14.5" r="1.2"/>',
    msg: '<path d="M4 5h16v11H9l-5 4z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
    gem: '<path d="M6 4h12l4 5-10 11L2 9z"/><path d="M2 9h20M9 4l3 5 3-5M12 9v11"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    castle:
      '<path d="M4 21V8h3v3h2V8h2v3h2V8h2v3h2V8h3v13zM10 21v-5a2 2 0 0 1 4 0v5M4 8V5M12 8V4M20 8V5"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    sliders:
      '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.2C14 8.4 13.2 8 12 8c-1.4 0-2.4.7-2.4 1.8 0 2.6 5 1.2 5 4 0 1.1-1 1.9-2.6 1.9-1.2 0-2.2-.5-2.7-1.4M12 6.5V8M12 16v1.5"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
    logout: '<path d="M9 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4M16 8l4 4-4 4M20 12H9"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
    phone:
      '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.7"/><path d="M21 16l-5-5-8 8"/>',
    type: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
  },
  BRAND = {
    facebook:
      '<path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21z"/>',
    instagram:
      '<path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM17.2 6.3a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z"/><path fill-rule="evenodd" d="M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3zm0 1.7A2.8 2.8 0 0 0 4.7 7.5v9a2.8 2.8 0 0 0 2.8 2.8h9a2.8 2.8 0 0 0 2.8-2.8v-9a2.8 2.8 0 0 0-2.8-2.8z"/>',
    x: '<path d="M17.8 3h3L14.2 10.5 22 21h-6.1l-4.8-6.3L5.6 21h-3l7-8L2.2 3h6.2l4.3 5.8zm-1.1 16.2h1.7L7.5 4.7H5.7z"/>',
    telegram:
      '<path d="M21.4 4.1 2.9 11.2c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.1.8.7.8.5 0 .7-.2 1-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8L22.9 5.5c.3-1.2-.5-1.8-1.5-1.4zM8.6 13.9l9.7-6.1c.5-.3.9-.1.5.2l-8.1 7.3-.3 3.4z"/>',
    youtube:
      '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/>',
  },
  SOCIAL = [
    { k: "facebook", name: "Facebook", url: "https://www.facebook.com/naturalmeli" },
    { k: "instagram", name: "Instagram", url: "https://www.instagram.com/naturalmeli" },
    { k: "x", name: "X (Twitter)", url: "https://x.com/naturalmeli" },
    { k: "telegram", name: "Telegram", url: "https://t.me/naturalmeli" },
    { k: "youtube", name: "YouTube", url: "https://www.youtube.com/@naturalmeli" },
  ],
  socialUrl = (e) => {
    const t = (DB && DB.site && DB.site.contact && DB.site.contact[e.k]) || "";
    return /^https?:\/\//i.test(t) ? t : e.url;
  },
  socials = () =>
    `<div class="soc">${SOCIAL.map((e) => `<a href="${esc(socialUrl(e))}" target="_blank" rel="noopener noreferrer" aria-label="${e.name}" title="${e.name}"><svg viewBox="0 0 24 24" aria-hidden="true">${BRAND[e.k]}</svg></a>`).join("")}</div>`,
  PH = {
    key: '<g transform="scale(.09375)" stroke-width="18"><circle cx="164" cy="92" r="52"/><path d="M127 129L36 220M72 184l28 28M96 160l24 24"/></g>',
    heart:
      '<g transform="scale(.09375)" stroke-width="18"><path d="M128 216S28 160 28 92a58 58 0 0 1 100-40 58 58 0 0 1 100 40c0 68-100 124-100 124Z"/></g>',
    gift: '<g transform="scale(.09375)" stroke-width="18"><rect x="32" y="84" width="192" height="52" rx="8"/><path d="M208 136v64a8 8 0 0 1-8 8H56a8 8 0 0 1-8-8v-64M128 84v124M128 84C100 84 80 76 76 56a26 26 0 0 1 44-18c8 8 8 46 8 46ZM128 84c28 0 48-8 52-28a26 26 0 0 0-44-18c-8 8-8 46-8 46Z"/></g>',
    compass:
      '<g transform="scale(.09375)" stroke-width="18"><circle cx="128" cy="128" r="96"/><path d="M168 88l-22 58-58 22 22-58Z"/></g>',
    user: '<g transform="scale(.09375)" stroke-width="18"><circle cx="128" cy="96" r="40"/><path d="M48 216c8-46 44-66 80-66s72 20 80 66"/></g>',
    home: '<g transform="scale(.09375)" stroke-width="18"><path d="M40 216V120l88-80 88 80v96a0 0 0 0 1 0 0h-56v-60H96v60Z"/></g>',
    bell: '<g transform="scale(.09375)" stroke-width="18"><path d="M56 104a72 72 0 0 1 144 0c0 64 24 88 24 88H32s24-24 24-88ZM104 216a24 24 0 0 0 48 0"/></g>',
  };
Object.assign(PH, {
  back: '<g transform="scale(.09375)" stroke-width="18"><path d="M112 48L32 128l80 80M208 48l-80 80 80 80"/></g>',
  chev: '<g transform="scale(.09375)" stroke-width="18"><path d="M48 48l80 80-80 80M128 48l80 80-80 80"/></g>',
  lock: '<g transform="scale(.09375)" stroke-width="18"><rect x="40" y="96" width="176" height="120" rx="14"/><path d="M88 96V64a40 40 0 0 1 80 0v32M128 144v24"/></g>',
  unlock:
    '<g transform="scale(.09375)" stroke-width="18"><rect x="40" y="96" width="176" height="120" rx="14"/><path d="M88 96V64a40 40 0 0 1 76-18M128 144v24"/></g>',
  msg: '<g transform="scale(.09375)" stroke-width="18"><path d="M216 64v96a16 16 0 0 1-16 16H100l-44 36V64a16 16 0 0 1 16-16h128a16 16 0 0 1 16 16Z"/></g>',
  plus: '<g transform="scale(.09375)" stroke-width="18"><path d="M40 128h176M128 40v176"/></g>',
  send: '<g transform="scale(.09375)" stroke-width="18"><path d="M224 32L32 112l80 32 32 80ZM224 32L112 144"/></g>',
  eye: '<g transform="scale(.09375)" stroke-width="18"><path d="M24 128S64 56 128 56s104 72 104 72-40 72-104 72S24 128 24 128Z"/><circle cx="128" cy="128" r="32"/></g>',
  camera:
    '<g transform="scale(.09375)" stroke-width="18"><path d="M208 208H48a16 16 0 0 1-16-16V88a16 16 0 0 1 16-16h28l16-24h72l16 24h28a16 16 0 0 1 16 16v104a16 16 0 0 1-16 16Z"/><circle cx="128" cy="136" r="38"/></g>',
  crown:
    '<g transform="scale(.09375)" stroke-width="18"><path d="M48 168L32 80l56 40 40-64 40 64 56-40-16 88ZM48 204h160"/></g>',
});
const PR = {
    key: '<g transform="scale(.09375)" stroke-width="22"><circle cx="160" cy="96" r="56" fill="currentColor" fill-opacity=".22"/><path d="M122 134L40 216M70 186l26 26M94 162l22 22"/></g>',
    heart:
      '<g transform="scale(.09375)" stroke-width="22"><path d="M128 216S28 160 28 92a58 58 0 0 1 100-40 58 58 0 0 1 100 40c0 68-100 124-100 124Z" fill="currentColor" fill-opacity=".22"/></g>',
    gift: '<g transform="scale(.09375)" stroke-width="22"><rect x="32" y="84" width="192" height="52" rx="10" fill="currentColor" fill-opacity=".22"/><path d="M208 136v64a8 8 0 0 1-8 8H56a8 8 0 0 1-8-8v-64M128 84v124"/><path d="M128 84C100 84 80 76 76 56a26 26 0 0 1 44-18c8 8 8 46 8 46ZM128 84c28 0 48-8 52-28a26 26 0 0 0-44-18c-8 8-8 46-8 46Z"/></g>',
    compass:
      '<g transform="scale(.09375)" stroke-width="22"><circle cx="128" cy="128" r="96" fill="currentColor" fill-opacity=".22"/><path d="M168 88l-22 58-58 22 22-58Z" fill="currentColor"/></g>',
    user: '<g transform="scale(.09375)" stroke-width="22"><circle cx="128" cy="96" r="44" fill="currentColor" fill-opacity=".22"/><path d="M48 216c8-46 44-66 80-66s72 20 80 66" fill="currentColor" fill-opacity=".22"/></g>',
    back: '<g transform="scale(.09375)" stroke-width="22"><path d="M216 128H40M104 64l-64 64 64 64"/></g>',
    chev: '<g transform="scale(.09375)" stroke-width="22"><path d="M40 128h176M152 64l64 64-64 64"/></g>',
    bell: '<g transform="scale(.09375)" stroke-width="22"><path d="M56 104a72 72 0 0 1 144 0c0 64 24 88 24 88H32s24-24 24-88Z" fill="currentColor" fill-opacity=".22"/><path d="M104 216a24 24 0 0 0 48 0"/></g>',
    home: '<g transform="scale(.09375)" stroke-width="22"><path d="M40 216V120l88-80 88 80v96h-56v-60H96v60Z" fill="currentColor" fill-opacity=".22"/></g>',
    lock: '<g transform="scale(.09375)" stroke-width="22"><rect x="40" y="96" width="176" height="120" rx="14" fill="currentColor" fill-opacity=".22"/><path d="M88 96V64a40 40 0 0 1 80 0v32"/></g>',
    unlock:
      '<g transform="scale(.09375)" stroke-width="22"><rect x="40" y="96" width="176" height="120" rx="14" fill="currentColor" fill-opacity=".22"/><path d="M88 96V64a40 40 0 0 1 76-18"/></g>',
    msg: '<g transform="scale(.09375)" stroke-width="22"><path d="M216 64v96a16 16 0 0 1-16 16H100l-44 36V64a16 16 0 0 1 16-16h128a16 16 0 0 1 16 16Z" fill="currentColor" fill-opacity=".22"/></g>',
    plus: '<g transform="scale(.09375)" stroke-width="22"><circle cx="128" cy="128" r="96" fill="currentColor" fill-opacity=".22"/><path d="M80 128h96M128 80v96"/></g>',
    send: '<g transform="scale(.09375)" stroke-width="22"><path d="M224 32L32 112l80 32 32 80Z" fill="currentColor" fill-opacity=".22"/><path d="M224 32L112 144"/></g>',
    eye: '<g transform="scale(.09375)" stroke-width="22"><path d="M24 128S64 56 128 56s104 72 104 72-40 72-104 72S24 128 24 128Z" fill="currentColor" fill-opacity=".22"/><circle cx="128" cy="128" r="30" fill="currentColor"/></g>',
    camera:
      '<g transform="scale(.09375)" stroke-width="22"><path d="M208 208H48a16 16 0 0 1-16-16V88a16 16 0 0 1 16-16h28l16-24h72l16 24h28a16 16 0 0 1 16 16v104a16 16 0 0 1-16 16Z" fill="currentColor" fill-opacity=".22"/><circle cx="128" cy="136" r="36"/></g>',
    crown:
      '<g transform="scale(.09375)" stroke-width="22"><path d="M48 168L32 80l56 40 40-64 40 64 56-40-16 88Z" fill="currentColor" fill-opacity=".22"/><path d="M48 204h160"/></g>',
  },
  I = (e, t) => {
    const a = document.documentElement.dataset.tier,
      s = a === "vip" ? PH[e] : a === "premium" ? PR[e] : "";
    return `<svg class="i" viewBox="0 0 24 24"${t ? ` style="font-size:${t}px"` : ""} aria-hidden="true">${s || P[e] || ""}</svg>`;
  },
  LOGO =
    '<span class="logo"><svg class="i hx" viewBox="0 0 24 24"><path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1z"/><path d="M12 8c-2 2.2-3 3.7-3 5a3 3 0 0 0 6 0c0-1.3-1-2.8-3-5z"/></svg>Natural <b>MELI</b></span>',
  SECTION_DEFAULTS = [
    {
      id: "home",
      name: "Home",
      subhead: "Welcome to my world",
      context:
        "Exclusive photos, videos, weekly live shows, and the real me. Join free and take a look around.",
    },
    {
      id: "about",
      name: "About",
      subhead: "Get to know me",
      context:
        "Hi, I'm MELI: natural, unfiltered and all me. This is where I share my favorite shoots, behind-the-scenes moments and the things I don't post anywhere else. New content lands every week, and I read every message.",
    },
    {
      id: "gallery",
      name: "Gallery",
      subhead: "Latest content",
      context:
        "Browse the newest photos and videos. Free members see a preview; subscribers unlock the full gallery.",
    },
    {
      id: "schedule",
      name: "Schedule",
      subhead: "When I'm online",
      context: "My weekly live shows. Add them to your calendar so you never miss one.",
    },
    {
      id: "subscription",
      name: "Subscription",
      subhead: "Join the community",
      context:
        "Pick a plan to unlock the full gallery, private messages and members-only live shows. Plans never renew automatically, so you stay in control.",
    },
    {
      id: "ppv",
      name: "Pay-per-view",
      subhead: "Unlock special content",
      context:
        "One-time purchases for special sets and videos. Pay once and the item unlocks on your account.",
    },
    {
      id: "vip",
      name: "VIP",
      subhead: "For my most loyal fans",
      context:
        "VIP perks: private photos and videos, the VIP Lounge live session and priority replies.",
    },
    {
      id: "contact",
      name: "Contact",
      subhead: "Get in touch",
      context:
        "Questions or support? Send a message from your Inbox or use the details below. The management team replies within 24 hours.",
    },
    {
      id: "faq",
      name: "FAQ",
      subhead: "Quick answers",
      context: "Everything you need to know about joining, paying and staying safe.",
    },
    {
      id: "rules",
      name: "Rules",
      subhead: "Community guidelines",
      context:
        "A friendly, respectful community keeps this space fun for everyone. Please read before you join in.",
    },
  ],
  OLD_CTX = [
    "Exclusive content, behind the scenes and more.",
    "Write a short story about yourself here.",
    "Browse the newest photos and videos.",
    "Pick a plan and unlock members-only content.",
    "Pay once to watch a single premium item.",
    "VIP and VIP perks live here.",
    "Reach out for bookings and questions.",
    "VIP members only.",
  ],
  defaultSite = () => ({
    contact: {
      phone: "",
      whatsapp: "",
      email: "hello@naturalmeli.com",
      address: "United States",
      website: "www.naturalmeli.com",
      instagram: "@naturalmeli",
      tiktok: "@naturalmeli",
      x: "@naturalmeli",
      hours: "Mon – Sat, 9am – 6pm ET",
    },
    payments: [
      {
        id: "p1",
        type: "Cash App",
        provider: "Fast and easy",
        accName: "Natural MELI",
        accNo: "$YourCashtag",
        note: "Put your Fan ID in the note.",
        on: !0,
      },
      {
        id: "p2",
        type: "Zelle",
        provider: "Bank to bank",
        accName: "Natural MELI",
        accNo: "you@example.com",
        note: "Put your Fan ID in the memo.",
        on: !0,
      },
    ],
    sections: SECTION_DEFAULTS.map((e) => ({ ...e, visible: !0 })),
    schedules: [],
    posts: [],
  });
function migrateUS(e) {
  const t = (n) => /nigeria|lagos|\+234|naira|first bank|₦|ngn/i.test(String(n ?? "")),
    a = defaultSite().contact,
    s = e.site.contact || (e.site.contact = {});
  (["phone", "whatsapp", "address", "hours", "website"].forEach((n) => {
    t(s[n]) && (s[n] = a[n]);
  }),
    (e.site.payments = (e.site.payments || []).filter((n) => !t(JSON.stringify(n)))),
    e.site.payments.length || (e.site.payments = defaultSite().payments),
    e.prices && t(e.prices.currency) && (e.prices = defaultPrices()),
    SECTION_DEFAULTS.forEach((n) => {
      const i = e.site.sections.find((o) => o.id === n.id);
      i
        ? OLD_CTX.includes(i.context) && (i.context = n.context)
        : e.site.sections.push({ ...n, visible: !0 });
    }));
}
const TOKEN_USD = 0.1,
  defaultPrices = () => {
    const e = (t, a = !0) =>
      t.map((s, n) => ({
        id: "i" + n,
        label: s[0],
        price: s[1],
        ...(a ? { token_price: Math.round(s[1] / TOKEN_USD) } : {}),
      }));
    return {
      currency: "$",
      sub: e([
        ["Premium · 1 month", 12],
        ["Premium · 3 months", 30],
        ["Premium · 6 months", 55],
        ["Premium · 12 months", 99],
      ]),
      token: e(
        [
          ["100 tokens", 10],
          ["500 tokens", 45],
          ["1000 tokens", 85],
        ],
        !1,
      ),
      ppv: e([
        ["Photo set", 5],
        ["Short video", 10],
        ["Full video", 20],
      ]),
      custom: e([
        ["Custom photo", 50],
        ["Custom video", 100],
        ["Personal message", 20],
      ]),
      vip: e([
        ["VIP · 1 month", 59],
        ["VIP · 3 months", 150],
        ["VIP · 6 months", 280],
        ["VIP · 12 months", 499],
      ]),
      visit: e([
        ["Visit · 1 hour", 250],
        ["Visit · half day", 500],
        ["Visit · full day", 900],
      ]),
      cloud9: e([
        ["Gate key · single entry", 150],
        ["Castle service · per month", 400],
      ]),
      tip: e([
        ["Say thanks", 5],
        ["Show some love", 10],
        ["Big love", 25],
        ["Superfan", 50],
      ]),
      shout: e([
        ["Name shoutout on a live show", 15],
        ["Personal thank-you message", 20],
      ]),
    };
  },
  IMG_ITEMS = [
    {
      id: "img-07",
      title: "Blue wall",
      caption: "",
      thumb: "images/app-free-07.webp",
      tn: "images/app-free-07-small.webp",
      type: "photo",
      category: "home",
      sid: "home",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "free",
      body: "",
      created: 17954816e5,
    },
    {
      id: "img-08",
      title: "Cozy corner",
      caption: "",
      thumb: "images/app-free-08.webp",
      tn: "images/app-free-08-small.webp",
      type: "photo",
      category: "home",
      sid: "home",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "free",
      body: "",
      created: 17953952e5,
    },
    {
      id: "img-09",
      title: "Lazy afternoon",
      caption: "",
      thumb: "images/app-free-09.webp",
      tn: "images/app-free-09-small.webp",
      type: "photo",
      category: "home",
      sid: "home",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "free",
      body: "",
      created: 17953088e5,
    },
    {
      id: "img-10",
      title: "Pink ruffles close-up",
      caption: "",
      thumb: "images/app-free-10.webp",
      tn: "images/app-free-10-small.webp",
      type: "photo",
      category: "home",
      sid: "home",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "free",
      body: "",
      created: 17952224e5,
    },
    {
      id: "img-11",
      title: "Drive time",
      caption: "",
      thumb: "images/app-free-11.webp",
      tn: "images/app-free-11-small.webp",
      type: "photo",
      category: "home",
      sid: "home",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "free",
      body: "",
      created: 1795136e6,
    },
    {
      id: "img-12",
      title: "Pink ruffles selfie",
      caption: "",
      thumb: "images/app-free-12.webp",
      tn: "images/app-free-12-small.webp",
      type: "photo",
      category: "home",
      sid: "home",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "free",
      body: "",
      created: 17950496e5,
    },
    {
      id: "img-13",
      title: "Easter corner",
      caption: "",
      thumb: "images/app-free-13.webp",
      tn: "images/app-free-13-small.webp",
      type: "photo",
      category: "home",
      sid: "home",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "free",
      body: "",
      created: 17949632e5,
    },
    {
      id: "img-14",
      title: "Sweet treat",
      caption: "",
      thumb: "images/app-free-14.webp",
      tn: "images/app-free-14-small.webp",
      type: "photo",
      category: "home",
      sid: "home",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "free",
      body: "",
      created: 17948768e5,
    },
    {
      id: "img-15",
      title: "Hot pink set",
      caption: "",
      thumb: "images/app-premium-15.webp",
      tn: "images/app-premium-15-small.webp",
      type: "photo",
      category: "gallery",
      sid: "gallery",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "premium",
      body: "",
      created: 17947904e5,
      blur: "images/app-premium-15-blurred.webp",
    },
    {
      id: "img-16",
      title: "Hot pink set II",
      caption: "",
      thumb: "images/app-premium-16.webp",
      tn: "images/app-premium-16-small.webp",
      type: "photo",
      category: "gallery",
      sid: "gallery",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "premium",
      body: "",
      created: 1794704e6,
      blur: "images/app-premium-16-blurred.webp",
    },
    {
      id: "img-17",
      title: "Stars and stripes",
      caption: "",
      thumb: "images/app-premium-17.webp",
      tn: "images/app-premium-17-small.webp",
      type: "photo",
      category: "gallery",
      sid: "gallery",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "premium",
      body: "",
      created: 17946176e5,
      blur: "images/app-premium-17-blurred.webp",
    },
    {
      id: "img-18",
      title: "Stars and stripes, boots on",
      caption: "",
      thumb: "images/app-vip-18.webp",
      tn: "images/app-vip-18-small.webp",
      type: "photo",
      category: "vip",
      sid: "vip",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "vip",
      body: "",
      created: 17945312e5,
      blur: "images/app-vip-18-blurred.webp",
    },
    {
      id: "img-19",
      title: "Towel time",
      caption: "",
      thumb: "images/app-vip-19.webp",
      tn: "images/app-vip-19-small.webp",
      type: "photo",
      category: "vip",
      sid: "vip",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "vip",
      body: "",
      created: 17944448e5,
      blur: "images/app-vip-19-blurred.webp",
    },
    {
      id: "img-20",
      title: "Cloud9 exclusive",
      caption: "",
      thumb: "images/app-vip-20.webp",
      tn: "images/app-vip-20-small.webp",
      type: "photo",
      category: "vip",
      sid: "vip",
      views: 0,
      likes: 0,
      locked: !1,
      visibility: "vip",
      body: "",
      created: 17943584e5,
      blur: "images/app-vip-20-blurred.webp",
    },
  ],
  IMG_PUBLIC = [
    { id: "img-01", title: "Road day", tn: "images/app-public-01-small.webp", w: 947, h: 1200 },
    { id: "img-02", title: "Cap on", tn: "images/app-public-02-small.webp", w: 939, h: 1200 },
    { id: "img-03", title: "Post-workout", tn: "images/app-public-03-small.webp", w: 951, h: 1200 },
    { id: "img-04", title: "Mirror check", tn: "images/app-public-04-small.webp", w: 941, h: 1200 },
    {
      id: "img-05",
      title: "Checkered dress",
      tn: "images/app-public-05-small.webp",
      w: 658,
      h: 863,
    },
    { id: "img-06", title: "Pink ruffles", tn: "images/app-public-06-small.webp", w: 868, h: 1200 },
  ],
  IMG_TEASE = [
    { title: "Members gallery", tn: "images/app-premium-15-blurred.webp" },
    { title: "Members gallery", tn: "images/app-premium-16-blurred.webp" },
    { title: "Members gallery", tn: "images/app-premium-17-blurred.webp" },
  ],
  seedItems = () => IMG_ITEMS.map((e) => ({ ...e }));
let NM_ENT = { fid: "", rank: "free", access: [], features: [], matrix: [], expires: 0 };
function nmResetEnt() {
  NM_ENT = { fid: "", rank: "free", access: [], features: [], matrix: [], expires: 0 };
}
let DB = null,
  NM_MEM = null;
((window.NM_CHAT = {
  msgs: [],
  settings: { disappearing: !1, by: null },
  unread: 0,
  cid: null,
  sig: "",
}),
  (window.NM_WALLET = []),
  (window.NM_CAT = null));
function readRaw() {
  return NM_MEM;
}
function ensure(e) {
  ((e.notifications = e.notifications || { sub: 0, token: 0, ppv: 0, custom: 0, visit: 0, vip: 0 }),
    (e.fans = e.fans || []),
    (e.msgs = e.msgs || {}),
    (e.wallet = e.wallet || []),
    (e.requests = e.requests || []),
    (e.site = e.site && e.site.contact ? e.site : defaultSite()),
    (e.site.payments = e.site.payments || []),
    (e.site.posts = e.site.posts || []),
    (e.site.schedules = e.site.schedules || []),
    (e.prices = e.prices || defaultPrices()),
    (e.content = e.content || { items: [], comments: [] }),
    (e.content.items = Array.isArray(e.content.items) ? e.content.items : []),
    (e.content.comments = Array.isArray(e.content.comments) ? e.content.comments : []),
    e.mediaResetV1 ||
      ((e.content.items = []),
      (e.content.comments = []),
      (e.site.posts = []),
      (e.mediaResetV1 = !0)));
  {
    const s = new Set(e.content.items.map((n) => n.id));
    seedItems().forEach((n) => {
      s.has(n.id) || e.content.items.push(n);
    });
  }
  (e.fans.forEach((s) => {
    (s.rank === "vvip"
      ? (s.rank = "vip")
      : s.rank === "plus"
        ? (s.rank = "premium")
        : s.rank === "regular" && (s.rank = "free"),
      ["free", "regular", "premium", "vip"].includes(s.rank) || (s.rank = "free"));
  }),
    e.content.items.forEach((s) => {
      (s.sid === "vvip" || s.visibility === "vvip") && ((s.sid = "vip"), (s.visibility = "vip"));
    }),
    (e.site.sections = (e.site.sections || []).filter((s) => s.id !== "vvip")),
    e.site.sections.forEach((s) => {
      s.id === "vip" &&
        ((s.name = "VIP"),
        (s.subhead = "VIP membership"),
        (s.context = "VIP members receive the highest membership access."));
    }));
  const t = defaultPrices();
  if (
    (["tip", "shout"].forEach((s) => {
      e.prices[s] || (e.prices[s] = t[s]);
    }),
    e.usV1 || (migrateUS(e), (e.usV1 = !0)),
    !e.planPriceV2)
  ) {
    const s = defaultPrices();
    ((e.prices.sub = s.sub), (e.prices.vip = s.vip), (e.planPriceV2 = !0));
  }
  {
    const s = e.site.sections.find((n) => n.id === "home");
    s &&
      s.context ===
        "My private corner of the internet: exclusive photos and videos, behind-the-scenes moments, weekly live shows and a community of fans who get the real me. Join free and take a look around." &&
      (s.context =
        "Exclusive photos, videos, weekly live shows, and the real me. Join free and take a look around.");
  }
  Array.isArray(e.fans) &&
    (e.fans = e.fans.filter(
      (s) => !(s && (s.demo === !0 || ["mike-local", "fred-demo"].includes(String(s.id)))),
    ));
  try {
    let s = window.NM_SRV;
    if (Array.isArray(s)) {
      const n = {};
      (e.content.items.forEach((i) => {
        n[i.id] = i;
      }),
        (e.content.items = e.content.items
          .filter((i) => !String(i.id).startsWith("cms-media-"))
          .concat(
            s.map((i) => {
              const o = n[i.id] || {};
              return Object.assign({}, i, {
                likedBy: o.likedBy || [],
                addViews: o.addViews || 0,
                addLikes: o.addLikes || 0,
              });
            }),
          )));
    }
  } catch {}
  const a = NM_ENT.fid && (!NM_ENT.expires || NM_ENT.expires > Date.now());
  return (
    e.fans.forEach((s) => {
      (a && String(s.id) === NM_ENT.fid
        ? ((s.rank = NM_ENT.rank), (s.access = NM_ENT.access.slice()))
        : ((s.rank = "free"), (s.access = [])),
        (s.demo = !1));
    }),
    (e.msgs = {}),
    (e.chatCfg = {}),
    (e.wallet = []),
    S.fanId &&
      window.NM_CHAT &&
      ((e.msgs[S.fanId] = NM_CHAT.msgs.slice()),
      (e.chatCfg[S.fanId] = {
        dis: !!NM_CHAT.settings.disappearing,
        by: NM_CHAT.settings.by === "member" ? "fan" : "creator",
        since: 0,
      })),
    S.fanId &&
      window.NM_WALLET &&
      (e.wallet = NM_WALLET.map((s) => Object.assign({}, s, { fanId: S.fanId }))),
    typeof nmApplyCatalogue == "function" && nmApplyCatalogue(e),
    (e.site.serverFeatureAccess = a ? NM_ENT.features.slice() : []),
    (e.site.cmsAccess = NM_ENT.matrix.slice()),
    e
  );
}
function parse() {
  try {
    return NM_MEM ? JSON.parse(NM_MEM) : null;
  } catch {
    return null;
  }
}
function load() {
  return ((DB = ensure(parse() || {})), DB);
}
function slimDB(e) {
  return Object.assign({}, e, {
    fans: (e.fans || []).map((t) => Object.assign({}, t, { rank: "free", access: [], demo: !1 })),
    site: Object.assign({}, e.site, { serverFeatureAccess: [], cmsAccess: [] }),
    content: Object.assign({}, e.content, {
      items: e.content.items.map((t) =>
        String(t.id).startsWith("cms-media-")
          ? Object.assign({}, t, { thumb: "", tn: "", video: "" })
          : t,
      ),
    }),
  });
}
function mutate(e) {
  const t = ensure(parse() || {}),
    a = e(t);
  try {
    NM_MEM = JSON.stringify(slimDB(t));
  } catch {}
  return ((DB = t), a);
}
const FAN_MSG = {
    suspended: "Your account is suspended for violations. Kindly appeal to the management.",
    invalid: "Invalid ID",
  },
  RANKS = {
    free: { name: "Regular", short: "Regular", color: "#B8B1C2", icon: "star" },
    regular: { name: "Regular", short: "Regular", color: "#B8B1C2", icon: "star" },
    premium: { name: "Premium", short: "Premium", color: "#A66BFF", icon: "crown" },
    vip: { name: "VIP", short: "VIP", color: "#E6B54A", icon: "diamond" },
  },
  RANK_ORDER = ["free", "premium", "vip"],
  S = {
    fanId: null,
    page: "login",
    sec: "home",
    feat: null,
    list: null,
    tab: "pub",
    openItem: null,
    room: null,
    cloud9Step: 0,
    cloud9DoorOpen: !1,
  };
try {
  ((S.fanId = sessionStorage.getItem(SESSION) || null),
    S.fanId &&
      ["mike-local", "fred-demo"].includes(S.fanId) &&
      ((S.fanId = null), sessionStorage.removeItem(SESSION)));
  const e = Number(sessionStorage.getItem("nm_last_active") || 0);
  S.fanId &&
    e &&
    Date.now() - e > 9e5 &&
    ((S.fanId = null),
    sessionStorage.removeItem(SESSION),
    sessionStorage.removeItem("nm_api_token"),
    sessionStorage.setItem("nm_idle_out", "1"),
    location.replace("index.html"));
} catch {}
const me = () => DB.fans.find((e) => e.id === S.fanId) || null,
  cur = () =>
    ({ USD: "$", NGN: "₦", GBP: "£", EUR: "€", CAD: "C$", AUD: "A$" })[
      String(DB.prices.currency || "USD").toUpperCase()
    ] || String(DB.prices.currency || "$") + " ",
  money = (e) => cur() + nf(e),
  sections = () => DB.site.sections.filter((e) => e.visible !== !1),
  secOf = (e) => DB.site.sections.find((t) => t.id === e),
  TOAST_NOISE =
    /translat|sign(ed)?[ -]?(in|out)|log(ged)?[ -]?(in|out)|welcome|session|saved|copied|loading|connected|updated|ready|switch/i,
  TOAST_ERR =
    /fail|could not|couldn't|cannot|can't|unable|error|invalid|denied|restrict|required|not available|suspend|already|choose|enter|please/i;
function toast(e) {
  if (!e || ((e = String(e)), /translat/i.test(e)) || (TOAST_NOISE.test(e) && !TOAST_ERR.test(e)))
    return;
  const t = $("#toast");
  ((t.textContent = e),
    t.classList.add("show"),
    clearTimeout(toast.t),
    (toast.t = setTimeout(() => t.classList.remove("show"), 2200)));
}
const FEATS = {
    tip: {
      name: "Tips",
      icon: "heart",
      blurb: "Show some love with a tip.",
      restrict: "Send tips",
      feature: (e) => "Tip: " + e,
      note: "Add a message (optional)",
    },
    shout: {
      name: "Shoutout",
      icon: "msg",
      blurb: "Get a shoutout or a personal thank-you.",
      restrict: "Request a shoutout",
      feature: (e) => "Shoutout: " + e,
      note: "Who is it for, and what should I say?",
      needNote: !0,
    },
    sub: {
      name: "Subscription",
      icon: "tag",
      blurb: "Unlock Premium membership content.",
      restrict: "Subscribe or renew",
      feature: () => "Monthly subscription",
      rank: () => "premium",
    },
    token: {
      name: "Tokens",
      icon: "coin",
      blurb: "Top up tokens to spend on the platform.",
      restrict: "Buy tokens",
      feature: (e) => e,
    },
    ppv: {
      name: "Pay-per-view",
      icon: "eye",
      blurb: "Pay once to unlock special premium content.",
      restrict: "Buy pay-per-view",
      feature: (e) => "Pay-per-view: " + e,
    },
    custom: {
      name: "Custom request",
      icon: "sliders",
      blurb: "Ask for something made just for you.",
      restrict: "Request custom content",
      feature: () => "Custom request",
      note: "Describe what you would like",
      needNote: !0,
    },
    vip: {
      name: "VIP",
      icon: "crown",
      blurb: "VIP membership access for loyal fans.",
      restrict: "VIP access",
      feature: () => "VIP access",
      rank: () => "vip",
    },
    visit: {
      name: "Visitation",
      icon: "cal",
      blurb: "Request an in-person visit.",
      restrict: "Visitation requests",
      feature: () => "Visitation",
      note: "Preferred date and time",
      needNote: !0,
    },
    cloud9: {
      name: "Cloud9 Castle",
      icon: "castle",
      blurb: "Castle services and gate access.",
      restrict: "Cloud9 Castle",
      feature: () => "Cloud9 Castle",
    },
  },
  FEAT_ORDER = ["sub", "token", "tip", "ppv", "custom", "shout", "vip", "visit", "cloud9"],
  acc = (e) => e.access || [],
  isRestricted = (e, t) => (e.restrictions || []).includes(t),
  blockedFeat = (e, t) =>
    isRestricted(e, FEATS[t].restrict) || isRestricted(e, "Request wallet / make payments");
function has(e, t) {
  const a = acc(e);
  return (DB.site.serverFeatureAccess || []).some((n) => n.feature_key === t)
    ? !0
    : t === "sub"
      ? !["free", "regular"].includes(e.rank) || a.includes("Monthly subscription")
      : t === "ppv"
        ? a.some((n) => n.startsWith("Pay-per-view")) || e.rank === "vip"
        : t === "vip"
          ? e.rank === "vip" || a.includes("VIP access")
          : t === "visit"
            ? a.includes("Visitation")
            : t === "cloud9"
              ? e.rank === "vip" || a.includes("Cloud9 Castle")
              : t === "custom"
                ? a.includes("Custom request")
                : !1;
}
const tokens = (e) =>
    acc(e).reduce((t, a) => {
      const s = /^(\d[\d,]*)\s*tokens?$/i.exec(a);
      return t + (s ? parseInt(s[1].replace(/,/g, "")) : 0);
    }, 0),
  LOCK = { gallery: "sub", ppv: "ppv", vip: "vip" },
  sectionOpen = (e, t) => {
    if (!t) return !1;
    const a = String(t.rank || "free").toLowerCase(),
      s = a === "vip" ? 2 : a === "premium" ? 1 : 0,
      n = e === "gallery" ? "Premium exclusives" : e === "vip" ? "VIP bespoke content" : "",
      i = (DB.site.cmsAccess || []).find((r) => r.name === n);
    if (i && Array.isArray(i.levels)) return !!i.levels[s];
    const o = LOCK[e];
    return o
      ? o === "vip" && isRestricted(t, "VIP access")
        ? !1
        : has(t, o) || (o === "sub" && a !== "free" && a !== "regular")
      : !0;
  },
  shown = (e, t) => (t === "views" ? e.views + (e.addViews || 0) : e.likes + (e.addLikes || 0)),
  pubComments = (e) =>
    DB.content.comments.filter((t) => t.cid === e && !t.pm).sort((t, a) => t.date - a.date),
  postsOf = (e) =>
    DB.site.posts
      .filter((t) => t.sid === e && (t.status === "live" || t.at <= Date.now()))
      .sort((t, a) => a.at - t.at),
  itemsOf = (e) => DB.content.items.filter((t) => t.sid === e),
  rb = (e) => {
    const t = RANKS[e.rank] || RANKS.free;
    return `<span class="rb" style="--c:${t.color}">${I(t.icon, 14)}${t.short}</span>`;
  },
  RANK_KEY = (e) => ({ regular: "free" })[e && e.rank] || (RANKS[e && e.rank] ? e.rank : "free"),
  avatar = (e, t = 40) => {
    const a = RANK_KEY(e),
      s = RANKS[a],
      n = t >= 44,
      i = t >= 52,
      o = Math.max(9, Math.round(t * 0.2));
    return `<span class="av-wrap tier-${a}" style="--c:${s.color};--sz:${t}px"><i class="tw-ring"></i><span class="av" style="--c:${s.color};width:${t}px;height:${t}px;font-size:${Math.round(t * 0.5)}px">${e.photo ? `<img decoding="async" src="${esc(e.photo)}" alt="">` : I("user")}</span>${n ? `<span class="tw-emb" title="${esc(s.name)}">${I(s.icon, o)}</span>` : `<span class="profile-rank" style="--c:${s.color}" title="${esc(s.name)}">${I(s.icon, 11)}</span>`}${i ? `<span class="tw-rib">${s.short}</span>` : ""}</span>`;
  },
  NM_API_BASE = String(window.NM_API_BASE || "https://api.melinatural.com").replace(/\/+$/, "");
function nmToken() {
  try {
    return sessionStorage.getItem("nm_api_token") || "";
  } catch {
    return "";
  }
}
async function nmApi(e, t, a = "POST") {
  const s = NM_API_BASE + String(e).replace(/^\/local\//, "/api/"),
    n = { Accept: "application/json" },
    i = nmToken();
  i && (n.Authorization = "Bearer " + i);
  const o = { method: a, headers: n, cache: "no-store" };
  a !== "GET" &&
    a !== "HEAD" &&
    a !== "DELETE" &&
    ((n["Content-Type"] = "application/json"), (o.body = JSON.stringify(t || {})));
  let r;
  try {
    r = await fetch(s, o);
  } catch {
    const d = new Error("Could not reach the server. Check your connection and try again.");
    throw ((d.offline = !0), d);
  }
  let l = null;
  try {
    l = await r.json();
  } catch {}
  if (!r.ok || (l && l.success === !1)) {
    const c = new Error((l && l.message) || "Request failed (" + r.status + ").");
    throw (
      (c.status = r.status),
      r.status === 401 &&
        i &&
        !/\/auth\/(login|google|register|verify-email)/.test(String(e)) &&
        typeof window.nmOnUnauthorized == "function" &&
        window.nmOnUnauthorized(),
      c
    );
  }
  return l || { success: !0 };
}
const NM_IDLE_MS = 9e5,
  NM_LASTKEY = "nm_last_active";
let nmLastSave = 0;
function nmTouch(e) {
  if (!S.fanId) return;
  const t = Date.now();
  if (!e) {
    let a = 0;
    try {
      a = Number(sessionStorage.getItem(NM_LASTKEY) || 0);
    } catch {}
    if (a && t - a > NM_IDLE_MS) {
      nmIdleCheck();
      return;
    }
  }
  if (e || t - nmLastSave > 1e3) {
    nmLastSave = t;
    try {
      sessionStorage.setItem(NM_LASTKEY, String(t));
    } catch {}
  }
}
["pointerdown", "keydown", "touchstart", "touchmove", "wheel", "scroll", "mousemove"].forEach((e) =>
  window.addEventListener(e, () => nmTouch(!1), { capture: !0, passive: !0 }),
);
function nmIdleCheck() {
  if (!S.fanId) return;
  try {
    if (
      [...document.querySelectorAll("video,audio")].some(
        (t) => !t.paused && !t.ended && t.readyState > 2,
      ) ||
      (window.REC && REC.mr && REC.mr.state === "recording")
    ) {
      nmTouch(!0);
      return;
    }
  } catch {}
  let e = 0;
  try {
    e = Number(sessionStorage.getItem(NM_LASTKEY) || 0);
  } catch {}
  e &&
    Date.now() - e > NM_IDLE_MS &&
    ((document.documentElement.style.visibility = "hidden"),
    logout("idle"),
    sessionStorage.setItem("nm_idle_out", "1"),
    location.replace("index.html"));
}
(setInterval(nmIdleCheck, 5e3), document.addEventListener("visibilitychange", nmIdleCheck));
const NM_VIEW = "nm_view",
  NM_VIEW_OK = [
    "home",
    "live",
    "explore",
    "features",
    "feat",
    "all",
    "wallet",
    "messages",
    "profile",
    "regular",
    "favorites",
    "rewards",
    "token",
    "unlocks",
    "rooms",
  ];
function nmSaveView(e) {
  if (!S.fanId) return;
  let t = {};
  try {
    t = JSON.parse(sessionStorage.getItem(NM_VIEW) || "{}") || {};
  } catch {}
  (t.fan !== S.fanId && (t = { fan: S.fanId }), Object.assign(t, e || {}));
  try {
    sessionStorage.setItem(NM_VIEW, JSON.stringify(t));
  } catch {}
}
function nmApplyView() {
  let e = {};
  try {
    e = JSON.parse(sessionStorage.getItem(NM_VIEW) || "{}") || {};
  } catch {}
  !e ||
    e.fan !== S.fanId ||
    !NM_VIEW_OK.includes(e.page) ||
    (e.page === "feat" && !e.feat) ||
    (["page", "sec", "feat", "list", "tab", "room"].forEach((t) => {
      e[t] !== void 0 && e[t] !== null && (S[t] = e[t]);
    }),
    (window.NM_SCROLL_Y = Number(e.y) || 0));
}
let nmVT = 0;
window.addEventListener(
  "scroll",
  () => {
    if (!S.fanId) return;
    const e = Date.now();
    e - nmVT > 500 && ((nmVT = e), nmSaveView({ y: Math.round(window.scrollY) }));
  },
  { passive: !0 },
);
async function nmRestoreSession() {
  let e = "",
    t = "";
  try {
    ((e = sessionStorage.getItem("nm_api_token") || ""),
      (t = sessionStorage.getItem(SESSION) || ""));
  } catch {}
  if (!t) {
    S.fanId = null;
    return;
  }
  if (!e) {
    S.fanId = null;
    return;
  }
  try {
    const a = await nmApi("/local/auth/me", null, "GET");
    if ((acceptApiMember(a.member, e), !me())) {
      ((S.fanId = null), render());
      return;
    }
    render(!0);
  } catch (a) {
    if (a && (a.status === 401 || a.status === 403)) {
      try {
        (sessionStorage.removeItem("nm_api_token"), sessionStorage.removeItem(SESSION));
      } catch {}
      ((S.fanId = null), (S.page = "login"), render());
    } else
      S.fanId && me()
        ? render(!0)
        : ((S.fanId = null),
          (S.page = "login"),
          render(),
          toast("Could not reach the server. Please try again."));
  }
}
function acceptApiMember(e, t) {
  load();
  const a = String(e.id),
    s = String(e.email || "").toLowerCase(),
    n = e.prefs && typeof e.prefs == "object" ? e.prefs : {},
    i =
      e.username ||
      s
        .split("@")[0]
        .replace(/[^a-z0-9_]/gi, "")
        .slice(0, 20) ||
      "member" + a.slice(0, 6),
    o = String(e.joined || "").slice(0, 10) || new Date().toISOString().slice(0, 10),
    r = Object.assign({}, n, {
      id: a,
      fid: "NM-" + a.slice(0, 8).toUpperCase(),
      name: e.full_name || "Natural MELI Member",
      username: i,
      email: s,
      phone: e.phone || "",
      country: e.country || "",
      countryCode: "",
      state: e.state || "",
      dob: e.date_of_birth || "",
      age18: !0,
      joined: o,
      rank: "free",
      flagged: !1,
      suspended: !1,
      restrictions: [],
      access: [],
      photo: e.profile_image || "",
      pw: "",
      demo: !1,
    });
  mutate((l) => {
    l.fans = l.fans.filter((d) => d.id === a);
    const c = l.fans.findIndex((d) => d.id === a);
    c >= 0
      ? (l.fans[c] = Object.assign({}, l.fans[c], r, { rank: "free", access: [] }))
      : l.fans.push(r);
  });
  try {
    (sessionStorage.setItem("nm_api_token", t || nmToken()),
      sessionStorage.setItem(SESSION, a),
      sessionStorage.setItem("nm_last_active", String(Date.now())));
  } catch {}
  return (
    NM_ENT.fid && NM_ENT.fid !== a && nmResetEnt(),
    typeof nmResetServerState == "function" && String(S.fanId || "") !== a && nmResetServerState(),
    (S.fanId = a),
    setTimeout(() => {
      try {
        nmLoadEntitlements();
      } catch {}
      try {
        nmAfterLogin();
      } catch {}
    }, 0),
    me()
  );
}
