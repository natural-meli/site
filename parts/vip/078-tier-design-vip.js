(function () {
  NMDashboards.register("vip", {
    css: `
html[data-plan=vip] .vd{
  --vd-r:var(--rad,18px);
  --vd-t2:color-mix(in srgb,var(--tx) 78%,transparent);
  --vd-hair:color-mix(in srgb,var(--gold) 40%,transparent);
  --vd-soft:color-mix(in srgb,var(--gold) 16%,transparent);
  --vd-gold:linear-gradient(135deg,var(--bA),var(--bC));
  --vd-scrim:linear-gradient(to top,color-mix(in srgb,var(--bg) 96%,transparent) 0,color-mix(in srgb,var(--bg) 88%,transparent) 62%,transparent 100%);
  --vd-pad:clamp(16px,3.2vw,36px);position:relative;padding:12px 0 calc(120px + env(safe-area-inset-bottom));overflow-x:clip;color:var(--tx);font-family:var(--sans);font-size:15px;line-height:1.55;
  background:
    radial-gradient(900px 460px at 85% -60px,color-mix(in srgb,var(--c1) 13%,transparent),transparent 70%),
    radial-gradient(700px 420px at -5% 240px,color-mix(in srgb,var(--c3) 12%,transparent),transparent 70%);
}
html[data-plan=vip] .vd *,html[data-plan=vip] .vd *::before,html[data-plan=vip] .vd *::after{box-sizing:border-box}
html[data-plan=vip] .vd-wrap{width:100%;max-width:1440px;margin:0 auto;padding:0 var(--vd-pad)}
html[data-plan=vip] .vd :focus-visible{outline:3px solid var(--acct);outline-offset:3px}
html[data-plan=vip] .vd button{cursor:pointer}
html[data-plan=vip] .vd h1,html[data-plan=vip] .vd h2,html[data-plan=vip] .vd h3{font-family:var(--serif);font-weight:500;color:var(--tx);text-wrap:balance}

/* ---------- hero ---------- */
html[data-plan=vip] .vd-hero{position:relative;isolation:isolate;overflow:hidden;container-type:inline-size;
  border:1px solid transparent;border-radius:calc(var(--vd-r)*1.5);
  background:linear-gradient(var(--s1),var(--s1)) padding-box,linear-gradient(135deg,var(--gold),color-mix(in srgb,var(--gold) 6%,transparent) 40%,var(--gold2)) border-box}
html[data-plan=vip] .vd-hero::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(620px 340px at 100% 0%,color-mix(in srgb,var(--a2) 30%,transparent),transparent 70%),radial-gradient(420px 260px at 0% 100%,color-mix(in srgb,var(--c3) 22%,transparent),transparent 70%)}
html[data-plan=vip] .vd-hero-in{display:grid;grid-template-columns:minmax(0,1fr)}
html[data-plan=vip] .vd-hero-vis{order:-1;min-width:0}
html[data-plan=vip] .vd-hero-vis .vd-t{aspect-ratio:16/10;border-radius:0}
html[data-plan=vip] .vd-hero-tx{padding:22px 20px 26px;display:grid;gap:14px;align-content:center;min-width:0}
html[data-plan=vip] .vd-id{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
html[data-plan=vip] .vd-ring{--vd-av:84px;display:inline-grid;padding:3px;border-radius:50%;flex:none;
  background:conic-gradient(from 200deg,var(--gold),var(--gold2),var(--acct),var(--gold))}
html[data-plan=vip] .vd-ring-in{display:grid;padding:4px;border-radius:50%;background:var(--s1)}
html[data-plan=vip] .vd-ring .av{width:var(--vd-av)!important;height:var(--vd-av)!important;font-family:var(--serif);font-size:calc(var(--vd-av)*.42);font-weight:600;background:var(--vd-gold);color:var(--bT)}
html[data-plan=vip] .vd-badges{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
html[data-plan=vip] .vd-lv{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:700;background:var(--s3);border:1px solid var(--line);color:var(--tx)}
html[data-plan=vip] .vd-h1{font-size:clamp(30px,8.6vw,56px);line-height:1.04;letter-spacing:-.01em;overflow-wrap:anywhere}
html[data-plan=vip] .vd-lede{max-width:46ch;color:var(--vd-t2);font-size:16px}
html[data-plan=vip] .vd-cta-row{display:flex;gap:10px 18px;flex-wrap:wrap;align-items:center;margin-top:4px}
html[data-plan=vip] .vd-cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:99px;border:0;
  background:var(--vd-gold);color:var(--bT);font:700 16px/1.2 var(--sans);box-shadow:0 12px 30px -12px color-mix(in srgb,var(--gold) 60%,transparent)}
html[data-plan=vip] .vd-cta:hover{transform:translateY(-1px)}
html[data-plan=vip] .vd-ghost{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 6px;background:none;border:0;border-bottom:1px solid var(--vd-hair);border-radius:0;color:var(--tx);font:600 15px/1.2 var(--sans)}
html[data-plan=vip] .vd-ghost:hover{border-bottom-color:var(--acct);color:var(--acct)}
@container (min-width:720px){
  html[data-plan=vip] .vd-hero-in{grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);align-items:center}
  html[data-plan=vip] .vd-hero-vis{order:1;padding:24px 28px 24px 0}
  html[data-plan=vip] .vd-hero-vis .vd-t{aspect-ratio:4/5;border-radius:999px 999px calc(var(--vd-r)*1.2) calc(var(--vd-r)*1.2)}
  html[data-plan=vip] .vd-hero-tx{padding:40px 24px 40px 40px;gap:18px}
  html[data-plan=vip] .vd-ring{--vd-av:112px}
  html[data-plan=vip] .vd-h1{font-size:clamp(40px,5.6cqi,62px)}
}

/* ---------- frames for the two ad spaces ---------- */
html[data-plan=vip] .vd-ad{position:relative;margin:clamp(22px,5vw,40px) auto;max-width:880px;padding:12px;border-radius:var(--vd-r);border:1px solid var(--line);
  background:linear-gradient(180deg,color-mix(in srgb,var(--s2) 70%,transparent),color-mix(in srgb,var(--s1) 70%,transparent));overflow-x:clip}
html[data-plan=vip] .vd-ad::before,html[data-plan=vip] .vd-ad::after{content:"";position:absolute;width:22px;height:22px;pointer-events:none;border:1px solid var(--gold)}
html[data-plan=vip] .vd-ad::before{top:-1px;left:-1px;border-right:0;border-bottom:0;border-top-left-radius:var(--vd-r)}
html[data-plan=vip] .vd-ad::after{bottom:-1px;right:-1px;border-left:0;border-top:0;border-bottom-right-radius:var(--vd-r)}
html[data-plan=vip] .vd-ad-in{min-height:96px;display:grid;align-content:center;justify-items:center;min-width:0}
html[data-plan=vip] .vd-ad-in>*{width:100%;max-width:100%;margin:0}
html[data-plan=vip] .vd-ad .dash-ad,html[data-plan=vip] .vd-ad .adslot{margin:0}
html[data-plan=vip] .vd-ad img,html[data-plan=vip] .vd-ad iframe,html[data-plan=vip] .vd-ad ins{max-width:100%}

/* ---------- section scaffolding ---------- */
html[data-plan=vip] .vd-sec{margin:clamp(30px,6vw,56px) 0}
html[data-plan=vip] .vd-sh{display:flex;align-items:flex-end;justify-content:space-between;gap:12px 16px;flex-wrap:wrap;margin-bottom:16px;padding-bottom:12px;position:relative}
html[data-plan=vip] .vd-sh::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,var(--gold),color-mix(in srgb,var(--gold) 0%,transparent))}
html[data-plan=vip] .vd-sh-t{min-width:0;flex:1 1 220px}
html[data-plan=vip] .vd-sh h2{font-size:clamp(24px,5.4vw,36px);line-height:1.1}
html[data-plan=vip] .vd-sh p{margin-top:4px;color:var(--vd-t2);font-size:14px}
html[data-plan=vip] .vd-sh-a{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
html[data-plan=vip] .vd-all{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 4px;background:none;border:0;color:var(--acct);font:700 14px/1 var(--sans)}
html[data-plan=vip] .vd-all:hover{text-decoration:underline;text-underline-offset:4px}
html[data-plan=vip] .vd-all .i{transform:rotate(-90deg)}
html[data-plan=vip] .vd-arrows{display:none;gap:8px}
html[data-plan=vip] .vd-arrow{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:var(--s2);border:1px solid var(--line);color:var(--tx);font-size:18px}
html[data-plan=vip] .vd-arrow:hover{border-color:var(--acct);color:var(--acct)}
html[data-plan=vip] .vd-arrow[data-vd-dir="-1"] .i{transform:rotate(90deg)}
html[data-plan=vip] .vd-arrow[data-vd-dir="1"] .i{transform:rotate(-90deg)}
@media (min-width:720px) and (hover:hover){html[data-plan=vip] .vd-arrows{display:flex}}
html[data-plan=vip] .vd-empty{padding:22px;border:1px dashed var(--vd-hair);border-radius:var(--vd-r);color:var(--vd-t2);text-align:center;background:var(--s1)}

/* ---------- media tile (own markup, same hooks as the site tiles) ---------- */
html[data-plan=vip] .vd-t{position:relative;isolation:isolate;overflow:hidden;border-radius:var(--vd-r);background:var(--s2);border:1px solid var(--line);min-width:0}
html[data-plan=vip] .vd-t-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 22%;transition:transform .6s ease}
html[data-plan=vip] .vd-t.is-lk .vd-t-img{filter:blur(16px) brightness(.7);transform:scale(1.15)}
html[data-plan=vip] .vd-t-hit{position:absolute;inset:0;z-index:1;width:100%;height:100%;background:none;border:0;border-radius:inherit}
html[data-plan=vip] .vd-t:has(.vd-t-hit:focus-visible){outline:3px solid var(--acct);outline-offset:3px}
html[data-plan=vip] .vd-t-hit:focus-visible{outline:0}
@media (hover:hover){html[data-plan=vip] .vd-t:not(.is-lk):hover .vd-t-img{transform:scale(1.05)}html[data-plan=vip] .vd-t:not(.is-lk):hover{border-color:var(--acct)}}
html[data-plan=vip] .vd-t-cap{position:absolute;left:0;right:0;bottom:0;z-index:2;pointer-events:none;display:grid;gap:2px;padding:44px 12px 12px;background:var(--vd-scrim);color:var(--tx)}
html[data-plan=vip] .vd-t-cap b{font:500 15px/1.25 var(--serif);color:var(--tx);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
html[data-plan=vip] .vd-t-cap small{font-size:12px;color:var(--vd-t2)}
html[data-plan=vip] .vd-tag{position:absolute;top:10px;left:10px;z-index:2;pointer-events:none;display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:99px;font-size:12px;font-weight:700;color:var(--tx);background:color-mix(in srgb,var(--bg) 86%,transparent);border:1px solid var(--line)}
html[data-plan=vip] .vd-lock{position:absolute;inset:0 0 58px 0;z-index:3;pointer-events:none;display:grid;place-content:center;justify-items:center;gap:8px;padding:8px}
html[data-plan=vip] .vd-lock-i{width:40px;height:40px;display:grid;place-items:center;border-radius:50%;font-size:20px;color:var(--tx);background:color-mix(in srgb,var(--bg) 84%,transparent);border:1px solid var(--vd-hair)}
html[data-plan=vip] .vd-up{pointer-events:auto;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:6px 14px;border-radius:99px;border:0;background:var(--vd-gold);color:var(--bT);font:700 13px/1.15 var(--sans);text-align:center}
html[data-plan=vip] .vd-up:hover{transform:translateY(-1px)}
html[data-plan=vip] .vd-t--feat .vd-t-cap{padding:70px clamp(14px,3vw,24px) clamp(14px,3vw,22px)}
html[data-plan=vip] .vd-t--feat .vd-t-cap b{font-size:clamp(20px,4.4vw,32px);line-height:1.12}
html[data-plan=vip] .vd-t--feat .vd-t-cap small{font-size:13px}
html[data-plan=vip] .vd-hero-vis .vd-lock{inset:0 0 90px 0}

/* ---------- live stage ---------- */
html[data-plan=vip] .vd-stage{position:relative;isolation:isolate;overflow:hidden;margin:clamp(24px,5vw,44px) 0;padding:clamp(20px,5vw,44px);border-radius:calc(var(--vd-r)*1.5);border:1px solid var(--vd-hair);background:var(--s1)}
html[data-plan=vip] .vd-stage::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(700px 360px at 0% 0%,color-mix(in srgb,var(--a2) 28%,transparent),transparent 70%),
  repeating-radial-gradient(circle at 100% 0%,transparent 0 30px,color-mix(in srgb,var(--gold) 9%,transparent) 30px 31px)}
html[data-plan=vip] .vd-stage-h{display:flex;align-items:center;gap:12px;margin-bottom:6px}
html[data-plan=vip] .vd-stage-h h2{font-size:clamp(24px,5.6vw,38px);line-height:1.1}
html[data-plan=vip] .vd-lamp{width:12px;height:12px;border-radius:50%;flex:none;background:var(--acct);box-shadow:0 0 0 4px var(--vd-soft)}
html[data-plan=vip] .vd-lamp.is-on{box-shadow:0 0 0 4px var(--vd-soft),0 0 16px var(--acct)}
html[data-plan=vip] .vd-stage-sub{color:var(--vd-t2);margin-bottom:18px;max-width:52ch}
html[data-plan=vip] .vd-stage .card{background:transparent;border:0;padding:0;box-shadow:none;margin:0!important}
html[data-plan=vip] .vd-stage .live-card{flex-wrap:wrap;gap:16px!important}
html[data-plan=vip] .vd-stage .tile{background:none;border:0;padding:0}
html[data-plan=vip] .vd-stage .tile .ic{width:60px;height:60px;border-radius:50%;font-size:26px;color:var(--acct);background:var(--s3);border:1px solid var(--vd-hair)}
html[data-plan=vip] .vd-stage .nst{display:block;font:500 clamp(22px,6vw,38px)/1.12 var(--serif);color:var(--tx);overflow-wrap:anywhere}
html[data-plan=vip] .vd-stage .nsw{color:var(--tx);font-weight:600}
html[data-plan=vip] .vd-stage .cdv{display:inline-block;white-space:nowrap;min-height:1.1em;font:600 clamp(28px,8.6vw,60px)/1.1 var(--serif);color:var(--acct)}
html[data-plan=vip] .vd-stage .mut{color:var(--vd-t2)}

/* ---------- just added rail ---------- */
html[data-plan=vip] .vd-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x proximity;margin:0 calc(var(--vd-pad)*-1);padding:4px var(--vd-pad) 14px;scroll-padding-inline:var(--vd-pad);scrollbar-width:none;overscroll-behavior-x:contain}
html[data-plan=vip] .vd-rail::-webkit-scrollbar{display:none}
html[data-plan=vip] .vd-rail>.vd-t{flex:0 0 clamp(142px,38vw,250px);aspect-ratio:3/4;scroll-snap-align:start}

/* ---------- VIP bento ---------- */
html[data-plan=vip] .vd-bento{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:clamp(150px,44vw,210px);grid-auto-flow:dense}
html[data-plan=vip] .vd-bento>.vd-t{height:100%}
html[data-plan=vip] .vd-bento>:first-child{grid-column:span 2;grid-row:span 2}
html[data-plan=vip] .vd-bento[data-n="2"]>:nth-child(2),html[data-plan=vip] .vd-bento[data-n="4"]>:nth-child(4){grid-column:span 2}
@media (min-width:760px){
  html[data-plan=vip] .vd-bento{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:clamp(170px,17vw,300px);gap:14px}
  html[data-plan=vip] .vd-bento[data-n="1"]>:first-child{grid-column:1/-1}
  html[data-plan=vip] .vd-bento[data-n="2"]>:nth-child(2){grid-column:span 2;grid-row:span 2}
  html[data-plan=vip] .vd-bento[data-n="3"]>:nth-child(2),html[data-plan=vip] .vd-bento[data-n="3"]>:nth-child(3){grid-column:span 2}
}

/* ---------- stories (editorial strip) + concierge ---------- */
html[data-plan=vip] .vd-duo{display:grid;gap:clamp(30px,6vw,56px);margin:clamp(30px,6vw,56px) 0}
html[data-plan=vip] .vd-duo>*{min-width:0}
html[data-plan=vip] .vd-duo .vd-sec{margin:0}
@media (min-width:1000px){html[data-plan=vip] .vd-duo{grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);align-items:start}}
html[data-plan=vip] .vd-edit{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 calc(var(--vd-pad)*-1);padding:4px var(--vd-pad) 14px;scroll-padding-inline:var(--vd-pad);scrollbar-width:none;overscroll-behavior-x:contain;cursor:grab;touch-action:pan-x pan-y}
html[data-plan=vip] .vd-edit::-webkit-scrollbar{display:none}
html[data-plan=vip] .vd-edit.is-drag{cursor:grabbing;scroll-snap-type:none;user-select:none}
html[data-plan=vip] .vd-edit.is-drag *{pointer-events:none}
html[data-plan=vip] .vd-ed{flex:0 0 clamp(240px,78%,340px);scroll-snap-align:start;display:flex;flex-direction:column;gap:12px;padding:12px;border-radius:calc(var(--vd-r)*1.2);background:var(--s1);border:1px solid var(--line);min-width:0}
html[data-plan=vip] .vd-ed-img{position:relative;aspect-ratio:4/5;border-radius:calc(var(--vd-r)*.8);overflow:hidden;background:var(--s2);border:1px solid var(--line)}
html[data-plan=vip] .vd-ed-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;-webkit-user-drag:none;user-select:none}
html[data-plan=vip] .vd-ed.is-lk .vd-ed-img img{filter:blur(14px) brightness(.7);transform:scale(1.15)}
html[data-plan=vip] .vd-ed-lk{position:absolute;inset:0;display:grid;place-items:center;font-size:26px;color:var(--tx);background:color-mix(in srgb,var(--bg) 55%,transparent)}
html[data-plan=vip] .vd-ed-tx{display:grid;gap:6px;align-content:start;min-width:0}
html[data-plan=vip] .vd-ed h3{font-size:clamp(18px,4.6vw,22px);line-height:1.18;overflow-wrap:anywhere}
html[data-plan=vip] .vd-ed p{color:var(--vd-t2);font-size:14px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
html[data-plan=vip] .vd-ed small{color:var(--vd-t2);font-size:12.5px}
html[data-plan=vip] .vd-read{justify-self:start;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0;background:none;border:0;color:var(--acct);font:700 14px/1 var(--sans)}
html[data-plan=vip] .vd-read:hover{text-decoration:underline;text-underline-offset:4px}
html[data-plan=vip] .vd-read .i{transform:rotate(-90deg)}
html[data-plan=vip] .vd-ed .vd-up{justify-self:start}
html[data-plan=vip] .vd-conc{border:1px solid var(--vd-hair);border-radius:calc(var(--vd-r)*1.3);background:var(--s1);overflow:hidden}
@supports (backdrop-filter:blur(1px)){html[data-plan=vip] .vd-conc{background:color-mix(in srgb,var(--s1) 80%,transparent);backdrop-filter:blur(14px)}}
html[data-plan=vip] .vd-cb{padding:18px;display:grid;gap:12px;min-width:0}
html[data-plan=vip] .vd-cb+.vd-cb{border-top:1px solid var(--line)}
html[data-plan=vip] .vd-cb h3{font-size:20px;line-height:1.2}
html[data-plan=vip] .vd-cb-h{display:flex;align-items:center;gap:12px}
html[data-plan=vip] .vd-cb-i{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:20px;color:var(--acct);background:var(--s3);border:1px solid var(--vd-hair)}
html[data-plan=vip] .vd-cb p{color:var(--vd-t2);font-size:14px}
html[data-plan=vip] .vd-chip{margin-left:auto;display:inline-flex;align-items:center;gap:5px;padding:3px 11px;border-radius:99px;font-size:12px;font-weight:700;color:var(--ok);background:var(--s3);border:1px solid var(--line)}
html[data-plan=vip] .vd-conc .nm-stub{margin:0}
html[data-plan=vip] .vd-conc .room-section{margin:0}
html[data-plan=vip] .vd-ladder{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
html[data-plan=vip] .vd-step{display:grid;justify-items:center;gap:4px;min-height:60px;padding:8px 4px;border-radius:calc(var(--vd-r)*.8);background:var(--s2);border:1px solid var(--line);color:var(--tx);font:600 13px/1.2 var(--sans)}
html[data-plan=vip] .vd-step .i{font-size:18px;color:var(--acct)}
html[data-plan=vip] .vd-step:hover{border-color:var(--acct)}
html[data-plan=vip] .vd-step[aria-current=true]{background:var(--vd-gold);border-color:transparent;color:var(--bT)}
html[data-plan=vip] .vd-step[aria-current=true] .i{color:var(--bT)}
html[data-plan=vip] .vd-facts{display:grid;margin:0}
html[data-plan=vip] .vd-facts div{display:flex;justify-content:space-between;gap:14px;padding:9px 0;border-bottom:1px solid var(--line);font-size:14px}
html[data-plan=vip] .vd-facts div:last-child{border:0}
html[data-plan=vip] .vd-facts dt{color:var(--vd-t2)}
html[data-plan=vip] .vd-facts dd{margin:0;font-weight:700;color:var(--tx);text-align:right}
html[data-plan=vip] .vd-upsell{margin:24px 0}

/* ---------- device fit: phone, iPad portrait/landscape, laptop, large desktop ---------- */
html[data-plan=vip] .vd-stage{container-type:inline-size}
@media (min-width:900px){
  html[data-plan=vip] .vd-stage{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);column-gap:clamp(24px,4vw,64px);align-items:center}
  html[data-plan=vip] .vd-stage>.vd-stage-h{grid-column:1;grid-row:1;align-self:end}
  html[data-plan=vip] .vd-stage>.vd-stage-sub{grid-column:1;grid-row:2;align-self:start;margin-bottom:0}
  html[data-plan=vip] .vd-stage>:nth-child(n+3){grid-column:2;grid-row:1/span 2}
}
@media (min-width:640px) and (max-width:999px){
  html[data-plan=vip] .vd-conc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
  html[data-plan=vip] .vd-conc>.vd-cb+.vd-cb{border-top:0;border-left:1px solid var(--line)}
  html[data-plan=vip] .vd-conc>.vd-cb:nth-child(3){grid-column:1/-1;border-left:0;border-top:1px solid var(--line)}
}
@media (min-width:1500px){
  html[data-plan=vip] .vd{font-size:16px}
  html[data-plan=vip] .vd-lede{font-size:18px;max-width:50ch}
  html[data-plan=vip] .vd-bento{grid-auto-rows:clamp(220px,15vw,320px)}
}
@media (max-height:480px) and (orientation:landscape){
  html[data-plan=vip] .vd-hero-vis .vd-t{aspect-ratio:21/9}
  html[data-plan=vip] .vd-sec,html[data-plan=vip] .vd-stage{margin-block:24px}
}
@media (max-width:359px){
  html[data-plan=vip] .vd-h1{font-size:28px}
  html[data-plan=vip] .vd-cta{width:100%}
  html[data-plan=vip] .vd-ladder{grid-template-columns:1fr}
}

/* ---------- motion (all of it removable) ---------- */
@media (prefers-reduced-motion:no-preference){
  html[data-plan=vip] .vd-rv{transition:opacity .6s ease,transform .6s ease}
  html[data-plan=vip] .vd.vd-js .vd-rv:not(.vd-in){opacity:0;transform:translateY(10px)}
  html[data-plan=vip] .vd-lamp.is-on{animation:vd-pulse 2.2s ease-in-out infinite}
  html[data-plan=vip] .vd-cta,html[data-plan=vip] .vd-up{transition:transform .2s ease}
  @keyframes vd-pulse{0%,100%{opacity:1}50%{opacity:.35}}
  @supports (animation-timeline:view()){
    html[data-plan=vip] .vd-hero-vis .vd-t-img{animation:vd-drift linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
    @keyframes vd-drift{from{transform:scale(1.12) translateY(-3%)}to{transform:scale(1.03) translateY(3%)}}
  }
}
@media (prefers-reduced-motion:reduce){
  html[data-plan=vip] .vd *,html[data-plan=vip] .vd *::before,html[data-plan=vip] .vd *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
/* ---- same-order layout: intro, grids, site blocks (auto-fit: phone / iPad / laptop / desktop) ---- */
html[data-plan=vip] .vd-wrap{min-width:0}
html[data-plan=vip] .vd-intro{margin:14px 0 6px;display:grid;gap:12px}
html[data-plan=vip] .vd-intro .vd-lede{max-width:none;font:500 clamp(20px,4.6vw,30px)/1.2 var(--serif);color:var(--tx)}
html[data-plan=vip] .vd-g3,html[data-plan=vip] .vd-g2{display:grid;gap:clamp(8px,1.8vw,20px);min-width:0}
html[data-plan=vip] .vd-g3{grid-template-columns:repeat(3,minmax(0,1fr))}
html[data-plan=vip] .vd-g2{grid-template-columns:repeat(2,minmax(0,1fr))}
html[data-plan=vip] .vd-g3>.vd-t{aspect-ratio:3/4;container-type:inline-size}
html[data-plan=vip] .vd-g2>.vd-t{aspect-ratio:16/10;container-type:inline-size}
@container (max-width:170px){
  html[data-plan=vip] .vd-t-cap{padding:30px 8px 8px}
  html[data-plan=vip] .vd-t-cap b{font-size:12.5px}
  html[data-plan=vip] .vd-t-cap small{display:none}
  html[data-plan=vip] .vd-lock{inset:0 0 34px 0;gap:6px}
  html[data-plan=vip] .vd-lock-i{width:30px;height:30px;font-size:15px}
  html[data-plan=vip] .vd-up{min-height:34px;padding:4px 8px;font-size:11px}
  html[data-plan=vip] .vd-tag{top:6px;left:6px;padding:3px 7px;font-size:10px}
}
@media (max-width:520px){ html[data-plan=vip] .vd-g2>.vd-t{aspect-ratio:4/3} }
html[data-plan=vip] .vd-block{margin:clamp(22px,4.5vw,44px) 0}
html[data-plan=vip] .vd-block .room-section,html[data-plan=vip] .vd-block .dsh-sec{margin:0}
html[data-plan=vip] .vd-block .dsh-hd h2{font-family:var(--serif);font-weight:500}
html[data-plan=vip] .vd-stage{margin:clamp(22px,4.5vw,44px) 0;padding:clamp(12px,2.4vw,24px)}
html[data-plan=vip] .vd-ad{margin:clamp(18px,3.5vw,34px) 0}
@media (min-width:1000px){ html[data-plan=vip] .vd-g3>.vd-t{aspect-ratio:4/5} html[data-plan=vip] .vd-g2>.vd-t{aspect-ratio:16/9} }
html[data-plan=vip] .vd-stage .nst{font-size:clamp(18px,3.6vw,26px)}
html[data-plan=vip] .vd-stage .cdv{font-size:clamp(16px,3vw,24px)}

`,
    render(f, p) {
      const e = p.esc,
        l = p.data,
        r = p.blocks,
        v = p.I,
        g = (a) => (p.TIER_NAME && p.TIER_NAME[a]) || a,
        t = (a) => {
          const i = +a;
          return !isFinite(i) || i <= 0
            ? ""
            : Math.floor(i / 60) + ":" + String(Math.floor(i % 60)).padStart(2, "0");
        },
        d = (a) => {
          const i = p.can(a),
            h = p.need(a),
            x = g(h),
            b = a.type === "video",
            w = i ? a.tn || a.thumb : a.blur || a.tn || a.thumb,
            u = b ? t(a.duration) : "",
            y = i ? (b ? "Play " : "Open ") + a.title : "Locked: " + a.title + ". Upgrade to " + x;
          return `<article class="vd-t${i ? "" : " is-lk"}">
  <img class="vd-t-img" src="${e(w)}" alt="" loading="lazy" decoding="async" width="300" height="400">
  <button class="vd-t-hit" type="button" data-act="${i ? "item" : "rankbuy"}" data-id="${e(a.id)}" data-rank="${e(h)}" aria-label="${e(y)}"${i ? "" : ' tabindex="-1" aria-hidden="true"'}></button>
  ${b && i ? `<span class="vd-tag">${v("play", 12)}<span>Video${u ? " " + u : ""}</span></span>` : ""}
  <div class="vd-t-cap"><b>${e(a.title)}</b><small>${b ? "Video" : "Photo"}${i ? "" : " · " + e(x) + " only"}</small></div>
  ${i ? "" : `<div class="vd-lock"><span class="vd-lock-i">${v("lock", 20)}</span><button class="vd-up" type="button" data-act="rankbuy" data-rank="${e(h)}">Upgrade to ${e(x)}</button></div>`}
</article>`;
        },
        c = (a, i, h, x) =>
          `<header class="vd-sh"><div class="vd-sh-t"><h2 id="${a}">${i}</h2><p>${h}</p></div><div class="vd-sh-a"><button class="vd-all" type="button" data-act="all" data-k="${x}">View all${v("chev", 14)}</button></div></header>`,
        s = (a, i) =>
          i
            ? `<aside class="vd-ad ${a}" aria-label="Sponsored space"><div class="vd-ad-in">${i}</div></aside>`
            : "",
        n = l.pick.photos || [],
        m = l.pick.videos || [],
        o = r.live();
      return `<main class="nm-dash nm-dash--vip vd"><div class="wrap">
  ${r.banners()}${s("vd-ad--top", r.adTop())}${r.demoBar()}
  <section class="vd-intro" aria-label="Welcome"><p class="vd-lede">Here's what's waiting for you.</p>${r.tabs()}</section>
  <section class="vd-sec vd-rv" aria-labelledby="vd-h-ph">
    ${c("vd-h-ph", "Photos", "Exclusive photos, just for you.", "photos")}
    ${n.length ? `<div class="vd-g3">${n.map(d).join("")}</div>` : p.empty("No photos yet. New photos appear here when MELI posts them.")}
  </section>
  <div class="vd-block vd-rv">${r.rooms()}</div>
  <section class="vd-sec vd-rv" aria-labelledby="vd-h-vi">
    ${c("vd-h-vi", "Full videos", "Full-length videos made for you.", "videos")}
    ${m.length ? `<div class="vd-g2">${m.map(d).join("")}</div>` : p.empty("No full videos yet. They appear here as soon as they are published.")}
  </section>
  ${o ? `<section class="vd-stage vd-rv" aria-label="Live show">${o}</section>` : ""}
  ${s("vd-ad--mid", r.adMid())}
  <div class="vd-block vd-rv">${r.stories()}</div>
  ${s("vd-ad--end", r.adContent())}
  </div></main>`;
    },
    mount(f, p, e) {
      const l = f.querySelector(".vd");
      if (!l) return;
      const r = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      (l.querySelectorAll("[data-vd-dir]").forEach((t) =>
        t.addEventListener("click", () => {
          const d = t.closest("section").querySelector("[data-vd-rail]");
          d &&
            d.scrollBy({
              left: Math.max(160, d.clientWidth * 0.8) * +t.getAttribute("data-vd-dir"),
              behavior: r ? "auto" : "smooth",
            });
        }),
      ),
        l.querySelectorAll("[data-vd-rail]").forEach((t) => {
          let d = !1,
            c = 0,
            s = 0,
            n = !1;
          t.addEventListener("pointerdown", (a) => {
            a.pointerType !== "mouse" ||
              a.button !== 0 ||
              ((d = !0), (n = !1), (c = a.clientX), (s = t.scrollLeft));
          });
          const m = (a) => {
            if (!t.isConnected) {
              (window.removeEventListener("pointermove", m),
                window.removeEventListener("pointerup", o),
                window.removeEventListener("pointercancel", o));
              return;
            }
            if (!d) return;
            const i = a.clientX - c;
            (!n && Math.abs(i) > 5 && ((n = !0), t.classList.add("is-drag")),
              n && (t.scrollLeft = s - i));
          };
          window.addEventListener("pointermove", m);
          const o = () => {
            d && ((d = !1), n && t.classList.remove("is-drag"));
          };
          (window.addEventListener("pointerup", o),
            window.addEventListener("pointercancel", o),
            t.addEventListener(
              "click",
              (a) => {
                n && (a.preventDefault(), a.stopPropagation(), (n = !1));
              },
              !0,
            ),
            t.addEventListener("dragstart", (a) => a.preventDefault()));
        }));
      const v = [].slice.call(l.querySelectorAll(".vd-rv"));
      if (r || !("IntersectionObserver" in window)) return;
      (v.forEach((t) => {
        t.getBoundingClientRect().top < window.innerHeight * 0.92 && t.classList.add("vd-in");
      }),
        l.classList.add("vd-js"));
      const g = new IntersectionObserver(
        (t) =>
          t.forEach((d) => {
            d.isIntersecting && (d.target.classList.add("vd-in"), g.unobserve(d.target));
          }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
      );
      v.forEach((t) => {
        t.classList.contains("vd-in") || g.observe(t);
      });
    },
  });
})();
