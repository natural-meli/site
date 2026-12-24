(function () {
  NMDashboards.register("premium", {
    css: `
@property --pd-a{syntax:'<angle>';initial-value:0deg;inherits:false}
html[data-plan=premium] .pd{--pd-mut:color-mix(in srgb,var(--tx) 74%,var(--s1));--pd-line:color-mix(in srgb,var(--line) 80%,var(--tx) 10%);color:var(--tx);font-family:var(--sans);position:relative;isolation:isolate}
html[data-plan=premium] .pd-wrap{max-width:1220px;padding-inline:clamp(12px,3vw,30px);position:relative;z-index:1}
html[data-plan=premium] .pd *{min-width:0}
html[data-plan=premium] .pd :focus-visible{outline:3px solid var(--acct,var(--gold));outline-offset:3px}
/* ambient aurora field BEHIND panels only */
html[data-plan=premium] .pd-amb{position:absolute;inset:-40px 0 auto;height:720px;z-index:0;pointer-events:none;overflow:hidden}
html[data-plan=premium] .pd-amb i{position:absolute;border-radius:50%;filter:blur(70px);opacity:.5;animation:pd-drift 16s ease-in-out infinite alternate}
html[data-plan=premium] .pd-amb i:nth-child(1){width:420px;height:420px;left:-120px;top:-160px;background:var(--c1)}
html[data-plan=premium] .pd-amb i:nth-child(2){width:380px;height:380px;right:-100px;top:-80px;background:var(--c2);animation-delay:-6s}
html[data-plan=premium] .pd-amb i:nth-child(3){width:300px;height:300px;left:42%;top:180px;background:var(--c3);opacity:.32;animation-delay:-11s}
@keyframes pd-drift{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(50px,36px,0) scale(1.14)}}
@keyframes pd-spin{to{--pd-a:360deg}}
@keyframes pd-orbit{to{transform:rotate(360deg)}}
@keyframes pd-pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.7);opacity:.35}}
@keyframes pd-tick{to{transform:translateX(-50%)}}
@keyframes pd-sheen{from{transform:translateX(-130%) skewX(-18deg)}to{transform:translateX(230%) skewX(-18deg)}}
@keyframes pd-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
/* reveal choreography (mount adds .pd-in; no-JS = visible) */
html[data-plan=premium] .pd-rv{opacity:1}
html[data-plan=premium] .pd-js .pd-rv{opacity:0;transform:translateY(34px) scale(.985);transition:opacity .8s cubic-bezier(.16,1,.3,1),transform .8s cubic-bezier(.16,1,.3,1)}
html[data-plan=premium] .pd-js .pd-rv.pd-in{opacity:1;transform:none}
/* HERO bento with rotating conic border */
html[data-plan=premium] .pd-hero{display:grid;gap:14px;margin:10px 0 14px;perspective:1200px}
html[data-plan=premium] .pd-hero-main{position:relative;border-radius:calc(var(--rad,22px) + 6px);padding:2px;background:conic-gradient(from var(--pd-a),var(--c1),var(--c2),var(--c3),var(--c1));animation:pd-spin 7s linear infinite;box-shadow:0 30px 70px -28px color-mix(in srgb,var(--c2) 80%,transparent);transform-style:preserve-3d;will-change:transform}
html[data-plan=premium] .pd-hero-in{position:relative;overflow:hidden;height:100%;background:var(--s1);border-radius:var(--rad,22px);padding:clamp(20px,4.5vw,38px)}
html[data-plan=premium] .pd-hero-in:after{content:"";position:absolute;top:0;bottom:0;width:38%;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--tx) 9%,transparent),transparent);animation:pd-sheen 5.5s ease-in-out infinite;pointer-events:none}
html[data-plan=premium] .pd-ghost{position:absolute;right:-8px;bottom:-34px;font-family:var(--serif);font-size:clamp(90px,17vw,190px);line-height:1;font-weight:700;color:transparent;-webkit-text-stroke:1.5px color-mix(in srgb,var(--c2) 42%,transparent);opacity:.55;pointer-events:none;user-select:none}
html[data-plan=premium] .pd-id{display:flex;align-items:center;gap:18px;flex-wrap:wrap;position:relative;z-index:1}
html[data-plan=premium] .pd-orb{position:relative;flex:none;width:104px;height:104px;display:grid;place-items:center}
html[data-plan=premium] .pd-orb:before,html[data-plan=premium] .pd-orb:after{content:"";position:absolute;border-radius:50%;border:1.5px dashed color-mix(in srgb,var(--c2) 75%,transparent)}
html[data-plan=premium] .pd-orb:before{inset:0;animation:pd-orbit 14s linear infinite}
html[data-plan=premium] .pd-orb:after{inset:9px;border-style:solid;border-color:transparent;border-top-color:var(--c1);border-bottom-color:var(--c3);animation:pd-orbit 5s linear infinite reverse}
html[data-plan=premium] .pd-orb b{position:absolute;top:2px;left:50%;width:9px;height:9px;margin-left:-4px;border-radius:50%;background:var(--c1);box-shadow:0 0 14px var(--c1);animation:pd-orbit 14s linear infinite;transform-origin:4px 50px}
html[data-plan=premium] .pd-av{line-height:0;padding:3px;border-radius:50%;background:linear-gradient(135deg,var(--c1),var(--c2),var(--c3));animation:pd-float 5s ease-in-out infinite}
html[data-plan=premium] .pd-av>*{border:3px solid var(--s1);border-radius:50%}
html[data-plan=premium] .pd-live{display:inline-flex;align-items:center;gap:7px;padding:5px 12px;border-radius:99px;background:var(--s2);border:1.5px solid var(--pd-line);font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--tx)}
html[data-plan=premium] .pd-live i{width:8px;height:8px;border-radius:50%;background:var(--ok);animation:pd-pulse 1.8s ease-in-out infinite}
html[data-plan=premium] .pd-kicker{font-size:11px;font-weight:800;letter-spacing:.26em;text-transform:uppercase;color:var(--acct,var(--gold))}
html[data-plan=premium] .pd-title{font-family:var(--serif);font-weight:700;font-size:clamp(32px,7vw,58px);line-height:.98;color:var(--tx);overflow-wrap:anywhere}
html[data-plan=premium] .pd-title em{font-style:italic;background:linear-gradient(92deg,var(--c1),var(--c2),var(--c3));-webkit-background-clip:text;background-clip:text;color:transparent}
html[data-plan=premium] .pd-sub{position:relative;z-index:1;margin-top:14px;max-width:54ch;font-size:15.5px;line-height:1.6;color:var(--pd-mut)}
html[data-plan=premium] .pd-cta{position:relative;z-index:1;display:flex;gap:11px;flex-wrap:wrap;margin-top:22px}
html[data-plan=premium] .pd-btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:13px 24px;border-radius:16px;font-weight:800;font-size:15px;border:1.5px solid var(--pd-line);background:var(--s2);color:var(--tx);cursor:pointer;transition:transform .2s cubic-bezier(.16,1,.3,1),border-color .2s,box-shadow .2s}
html[data-plan=premium] .pd-btn:hover{transform:translateY(-3px);border-color:var(--acct,var(--gold));box-shadow:0 16px 34px -16px color-mix(in srgb,var(--c2) 85%,transparent)}
html[data-plan=premium] .pd-btn:active{transform:scale(.96)}
html[data-plan=premium] .pd-btn--go{background:linear-gradient(120deg,var(--bA),var(--bC,var(--bA)),var(--bB));color:var(--bT);border-color:transparent;background-size:180% 100%}
html[data-plan=premium] .pd-btn--go:hover{background-position:90% 0}
/* side: stats as stacked glass-diamond cards */
html[data-plan=premium] .pd-side{display:grid;gap:12px}
html[data-plan=premium] .pd-stat{position:relative;display:flex;align-items:center;gap:16px;padding:18px 20px;background:var(--s1);border:1.5px solid var(--pd-line);border-radius:20px;overflow:hidden;transition:transform .25s cubic-bezier(.16,1,.3,1),border-color .25s}
html[data-plan=premium] .pd-stat:hover{transform:translateX(6px);border-color:var(--c2)}
html[data-plan=premium] .pd-stat:before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:linear-gradient(var(--c1),var(--c2),var(--c3))}
html[data-plan=premium] .pd-stat b{font-family:var(--serif);font-size:clamp(30px,4.5vw,42px);line-height:1;color:var(--tx)}
html[data-plan=premium] .pd-stat span{display:block;font-size:11px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--pd-mut)}
html[data-plan=premium] .pd-stat .pd-qi{margin-left:auto}
/* ticker */
html[data-plan=premium] .pd-tick{overflow:hidden;margin:16px 0 4px;padding:11px 0;background:var(--s1);border-block:1.5px solid var(--pd-line);-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
html[data-plan=premium] .pd-tick-in{display:flex;gap:0;width:max-content;animation:pd-tick 26s linear infinite}
html[data-plan=premium] .pd-tick span{display:inline-flex;align-items:center;gap:14px;padding-right:14px;font-family:var(--serif);font-style:italic;font-size:16px;color:var(--tx);white-space:nowrap}
html[data-plan=premium] .pd-tick i{width:7px;height:7px;transform:rotate(45deg);background:var(--c2);flex:none}
/* quick portals */
html[data-plan=premium] .pd-quick{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin:14px 0 6px}
html[data-plan=premium] .pd-q{position:relative;overflow:hidden;display:grid;gap:12px;text-align:left;padding:20px 18px;border-radius:22px;background:var(--s1);border:1.5px solid var(--pd-line);color:var(--tx);cursor:pointer;transition:transform .25s cubic-bezier(.16,1,.3,1),border-color .25s,box-shadow .25s}
html[data-plan=premium] .pd-q:before{content:"";position:absolute;inset:auto -30% -70% auto;width:150px;height:150px;border-radius:50%;background:var(--c2);opacity:.16;filter:blur(34px);transition:opacity .25s}
html[data-plan=premium] .pd-q:hover{transform:translateY(-6px) rotate(-.6deg);border-color:var(--c2);box-shadow:0 24px 44px -22px color-mix(in srgb,var(--c2) 85%,transparent)}
html[data-plan=premium] .pd-q:hover:before{opacity:.4}
html[data-plan=premium] .pd-qi{flex:none;width:50px;height:50px;display:grid;place-items:center;border-radius:16px 16px 16px 4px;font-size:23px;background:linear-gradient(135deg,var(--s3),var(--s2));color:var(--acct,var(--gold));border:1.5px solid var(--pd-line);transform:rotate(-4deg)}
html[data-plan=premium] .pd-q b{display:block;font-family:var(--serif);font-size:19px;line-height:1.1}
html[data-plan=premium] .pd-q small{display:block;margin-top:3px;font-size:12.5px;color:var(--pd-mut)}
html[data-plan=premium] .pd-q .pd-go{position:absolute;top:16px;right:16px;font-size:18px;color:var(--acct,var(--gold));transition:transform .25s}
html[data-plan=premium] .pd-q:hover .pd-go{transform:translate(3px,-3px)}
/* sections */
html[data-plan=premium] .pd-sec{margin:38px 0 6px}
html[data-plan=premium] .pd-sec-h{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:16px}
html[data-plan=premium] .pd-num{font-family:var(--serif);font-style:italic;font-size:15px;color:var(--acct,var(--gold))}
html[data-plan=premium] .pd-sec h2{font-family:var(--serif);font-size:clamp(26px,4.5vw,38px);line-height:1;color:var(--tx)}
html[data-plan=premium] .pd-sec h2 em{font-style:italic;color:var(--acct,var(--gold))}
html[data-plan=premium] .pd-sec p{font-size:13.5px;color:var(--pd-mut);margin-top:5px}
html[data-plan=premium] .pd-rule{height:2px;margin-top:14px;border-radius:99px;background:linear-gradient(90deg,var(--c1),var(--c2),transparent 72%)}
html[data-plan=premium] .pd-all{flex:none;min-height:44px;padding:10px 18px;border-radius:99px;background:var(--s2);border:1.5px solid var(--pd-line);color:var(--tx);font-weight:800;font-size:13px;cursor:pointer;transition:transform .2s,border-color .2s}
html[data-plan=premium] .pd-all:hover{transform:translateY(-2px);border-color:var(--c2)}
html[data-plan=premium] .pd-rail{display:grid;grid-auto-flow:column;grid-auto-columns:min(70vw,252px);gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 2px 16px;scrollbar-width:none;overscroll-behavior-x:contain}
html[data-plan=premium] .pd-rail::-webkit-scrollbar{display:none}
html[data-plan=premium] .pd-rail>*{scroll-snap-align:start;transition:transform .3s cubic-bezier(.16,1,.3,1)}
html[data-plan=premium] .pd-rail>*:hover{transform:translateY(-7px) rotate(-.5deg)}
html[data-plan=premium] .pd-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
html[data-plan=premium] .pd-grid>*{transition:transform .3s cubic-bezier(.16,1,.3,1)}
html[data-plan=premium] .pd-grid>*:hover{transform:translateY(-6px) scale(1.015)}
html[data-plan=premium] .pd-prog{height:4px;border-radius:99px;background:var(--s3);overflow:hidden;margin-top:-6px}
html[data-plan=premium] .pd-prog i{display:block;height:100%;width:18%;border-radius:99px;background:linear-gradient(90deg,var(--c1),var(--c2),var(--c3));transition:transform .15s linear}
/* VIP vault */
html[data-plan=premium] .pd-vip{position:relative;margin:40px 0 8px;border-radius:calc(var(--rad,22px) + 6px);padding:2px;background:conic-gradient(from var(--pd-a),var(--c3),var(--c2),var(--c1),var(--c3));animation:pd-spin 9s linear infinite reverse}
html[data-plan=premium] .pd-vip-in{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;padding:clamp(22px,4.5vw,34px);background:var(--s1);border-radius:var(--rad,22px)}
html[data-plan=premium] .pd-vip h2{font-family:var(--serif);font-size:clamp(24px,4vw,34px);line-height:1.05;color:var(--tx)}
html[data-plan=premium] .pd-vip h2 em{font-style:italic;background:linear-gradient(92deg,var(--c1),var(--c2));-webkit-background-clip:text;background-clip:text;color:transparent}
html[data-plan=premium] .pd-vip p{margin-top:7px;font-size:14.5px;line-height:1.55;color:var(--pd-mut);max-width:56ch}
@media(min-width:700px){
 html[data-plan=premium] .pd-hero{grid-template-columns:minmax(0,1.75fr) minmax(250px,1fr)}
 html[data-plan=premium] .pd-quick{grid-template-columns:repeat(4,1fr)}
 html[data-plan=premium] .pd-grid{grid-template-columns:repeat(3,1fr)}
 html[data-plan=premium] .pd-rail{grid-auto-columns:252px}
}
@media(min-width:1024px){html[data-plan=premium] .pd-grid{grid-template-columns:repeat(4,1fr)}}
@media(max-width:420px){html[data-plan=premium] .pd-cta .pd-btn{flex:1 1 100%}html[data-plan=premium] .pd-orb{width:88px;height:88px}}
@media(prefers-reduced-motion:reduce){html[data-plan=premium] .pd *,html[data-plan=premium] .pd *:before,html[data-plan=premium] .pd *:after{animation:none!important;transition:none!important}html[data-plan=premium] .pd-js .pd-rv{opacity:1;transform:none}}

/* ===== v3 ATOMIC ===== */
html[data-plan=premium] .pd-stars{position:absolute;inset:0;width:100%;height:100%}
html[data-plan=premium] .pd-comet{position:fixed;z-index:5;width:340px;height:340px;margin:-170px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,color-mix(in srgb,var(--c2) 26%,transparent),transparent 65%);opacity:0;transition:opacity .4s}
html[data-plan=premium] .pd-verse{position:relative;z-index:1;margin-top:18px;padding-left:16px;border-left:3px solid var(--c2);display:grid;gap:2px}
html[data-plan=premium] .pd-verse span{font-family:var(--serif);font-style:italic;font-size:clamp(16px,2.6vw,20px);color:var(--tx);opacity:0;animation:pd-verse 1s cubic-bezier(.16,1,.3,1) forwards}
html[data-plan=premium] .pd-verse span:nth-child(2){animation-delay:.35s;color:var(--pd-mut)}
html[data-plan=premium] .pd-verse span:nth-child(3){animation-delay:.7s}
html[data-plan=premium] .pd-verse b{color:var(--acct,var(--gold));font-weight:700}
@keyframes pd-verse{from{opacity:0;transform:translateX(-18px);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
html[data-plan=premium] .pd-side-word{position:absolute;right:2px;top:340px;writing-mode:vertical-rl;font-size:11px;font-weight:800;letter-spacing:.5em;text-transform:uppercase;color:var(--pd-mut);opacity:.7;z-index:1}
html[data-plan=premium] .pd-mosaic{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;grid-auto-flow:dense}
html[data-plan=premium] .pd-mosaic>*{transition:transform .35s cubic-bezier(.16,1,.3,1)}
html[data-plan=premium] .pd-mosaic>*:hover{transform:scale(1.025) rotate(-.4deg);z-index:2}
html[data-plan=premium] .pd-mosaic>*:first-child{grid-column:span 2}
html[data-plan=premium] .pd-title em{background-size:220% 100%;animation:pd-flow 5s ease-in-out infinite alternate}
@keyframes pd-flow{from{background-position:0 0}to{background-position:100% 0}}
html[data-plan=premium] .pd-btn{will-change:transform}
@media(min-width:700px){html[data-plan=premium] .pd-mosaic{grid-template-columns:repeat(4,1fr)}html[data-plan=premium] .pd-mosaic>*:first-child{grid-column:span 2;grid-row:span 2}}
@media(max-width:700px){html[data-plan=premium] .pd-side-word{display:none}}

/* ===== AUTO-FIT: mobile / iPad / laptop / desktop ===== */
html[data-plan=premium] .pd{overflow-x:clip;width:100%}
html[data-plan=premium] .pd-wrap{width:min(1220px,100%);margin-inline:auto;padding-inline:clamp(12px,3.5vw,32px)}
html[data-plan=premium] .pd img,html[data-plan=premium] .pd video{max-width:100%;height:auto}
html[data-plan=premium] .pd-hero,html[data-plan=premium] .pd-quick,html[data-plan=premium] .pd-grid,html[data-plan=premium] .pd-mosaic{width:100%}
/* small phones 320-479 */
@media(max-width:479px){
 html[data-plan=premium] .pd-hero{grid-template-columns:1fr}
 html[data-plan=premium] .pd-id{flex-direction:column;align-items:flex-start;gap:12px}
 html[data-plan=premium] .pd-title{font-size:clamp(30px,10vw,40px)}
 html[data-plan=premium] .pd-side{grid-template-columns:1fr}
 html[data-plan=premium] .pd-stat{padding:14px 16px}
 html[data-plan=premium] .pd-quick{grid-template-columns:repeat(2,1fr);gap:10px}
 html[data-plan=premium] .pd-q{padding:16px 14px}
 html[data-plan=premium] .pd-grid,html[data-plan=premium] .pd-mosaic{grid-template-columns:repeat(2,1fr);gap:10px}
 html[data-plan=premium] .pd-mosaic>*:first-child{grid-column:span 2}
 html[data-plan=premium] .pd-rail{grid-auto-columns:min(74vw,240px)}
 html[data-plan=premium] .pd-sec-h{align-items:flex-start}
 html[data-plan=premium] .pd-vip-in{flex-direction:column;align-items:stretch}
 html[data-plan=premium] .pd-vip .pd-btn{width:100%}
}
/* large phones / small tablets 480-767 */
@media(min-width:480px) and (max-width:767px){
 html[data-plan=premium] .pd-hero{grid-template-columns:1fr}
 html[data-plan=premium] .pd-side{grid-template-columns:repeat(3,1fr)}
 html[data-plan=premium] .pd-stat{flex-direction:column;align-items:flex-start;gap:8px}
 html[data-plan=premium] .pd-stat .pd-qi{margin-left:0}
 html[data-plan=premium] .pd-quick{grid-template-columns:repeat(4,1fr)}
 html[data-plan=premium] .pd-grid{grid-template-columns:repeat(3,1fr)}
 html[data-plan=premium] .pd-mosaic{grid-template-columns:repeat(3,1fr)}
 html[data-plan=premium] .pd-mosaic>*:first-child{grid-column:span 2;grid-row:span 2}
}
/* iPad portrait 768-1023 */
@media(min-width:768px) and (max-width:1023px){
 html[data-plan=premium] .pd-wrap{max-width:960px}
 html[data-plan=premium] .pd-hero{grid-template-columns:minmax(0,1.55fr) minmax(230px,1fr)}
 html[data-plan=premium] .pd-quick{grid-template-columns:repeat(4,1fr)}
 html[data-plan=premium] .pd-grid{grid-template-columns:repeat(3,1fr)}
 html[data-plan=premium] .pd-mosaic{grid-template-columns:repeat(4,1fr)}
 html[data-plan=premium] .pd-mosaic>*:first-child{grid-column:span 2;grid-row:span 2}
 html[data-plan=premium] .pd-rail{grid-auto-columns:238px}
}
/* iPad landscape / laptop 1024-1439 */
@media(min-width:1024px) and (max-width:1439px){
 html[data-plan=premium] .pd-wrap{max-width:1180px}
 html[data-plan=premium] .pd-hero{grid-template-columns:minmax(0,1.75fr) minmax(260px,1fr)}
 html[data-plan=premium] .pd-quick{grid-template-columns:repeat(4,1fr)}
 html[data-plan=premium] .pd-grid{grid-template-columns:repeat(4,1fr)}
 html[data-plan=premium] .pd-mosaic{grid-template-columns:repeat(4,1fr)}
}
/* desktop 1440+ */
@media(min-width:1440px){
 html[data-plan=premium] .pd-wrap{max-width:1320px}
 html[data-plan=premium] .pd-grid{grid-template-columns:repeat(4,1fr)}
 html[data-plan=premium] .pd-mosaic{grid-template-columns:repeat(5,1fr)}
 html[data-plan=premium] .pd-mosaic>*:first-child{grid-column:span 2;grid-row:span 2}
 html[data-plan=premium] .pd-rail{grid-auto-columns:268px}
}
/* short landscape screens: keep hero compact, no giant empty space */
@media(max-height:500px) and (orientation:landscape){
 html[data-plan=premium] .pd-hero-in{padding:18px 22px}
 html[data-plan=premium] .pd-orb{width:76px;height:76px}
 html[data-plan=premium] .pd-title{font-size:clamp(26px,5vw,38px)}
}

/* ===== AUTO-FIT FINAL: every device, no exceptions ===== */
html[data-plan=premium] .pd,html[data-plan=premium] .pd *{box-sizing:border-box}
html[data-plan=premium] .pd{width:100%;max-width:100vw;overflow-x:clip}
html[data-plan=premium] .pd-wrap{width:min(1320px,100%);margin-inline:auto;padding-left:max(clamp(12px,3.5vw,32px),env(safe-area-inset-left));padding-right:max(clamp(12px,3.5vw,32px),env(safe-area-inset-right))}
html[data-plan=premium] .pd-hero,html[data-plan=premium] .pd-side,html[data-plan=premium] .pd-quick,html[data-plan=premium] .pd-grid,html[data-plan=premium] .pd-mosaic{grid-template-columns:repeat(var(--pd-cols,2),minmax(0,1fr))}
html[data-plan=premium] .pd-hero{--pd-cols:1}
html[data-plan=premium] .pd-side{--pd-cols:1}
html[data-plan=premium] .pd img,html[data-plan=premium] .pd video,html[data-plan=premium] .pd canvas{max-width:100%}
html[data-plan=premium] .pd-rail{max-width:100%}
@media(max-width:359px){html[data-plan=premium] .pd{--pd-cols:1}html[data-plan=premium] .pd-quick,html[data-plan=premium] .pd-grid,html[data-plan=premium] .pd-mosaic{--pd-cols:1}html[data-plan=premium] .pd-mosaic>*:first-child{grid-column:span 1}}
@media(min-width:360px) and (max-width:479px){html[data-plan=premium] .pd-quick,html[data-plan=premium] .pd-grid,html[data-plan=premium] .pd-mosaic{--pd-cols:2}}
@media(min-width:480px) and (max-width:767px){html[data-plan=premium] .pd-side{--pd-cols:3}html[data-plan=premium] .pd-quick{--pd-cols:4}html[data-plan=premium] .pd-grid,html[data-plan=premium] .pd-mosaic{--pd-cols:3}}
@media(min-width:768px) and (max-width:1023px){html[data-plan=premium] .pd-hero{grid-template-columns:minmax(0,1.55fr) minmax(0,1fr)}html[data-plan=premium] .pd-quick{--pd-cols:4}html[data-plan=premium] .pd-grid{--pd-cols:3}html[data-plan=premium] .pd-mosaic{--pd-cols:4}}
@media(min-width:1024px){html[data-plan=premium] .pd-hero{grid-template-columns:minmax(0,1.75fr) minmax(0,1fr)}html[data-plan=premium] .pd-side{--pd-cols:1}html[data-plan=premium] .pd-quick{--pd-cols:4}html[data-plan=premium] .pd-grid,html[data-plan=premium] .pd-mosaic{--pd-cols:4}}
@media(min-width:1440px){html[data-plan=premium] .pd-mosaic{--pd-cols:5}}
@media(hover:none){html[data-plan=premium] .pd-btn,html[data-plan=premium] .pd-all,html[data-plan=premium] .pd-q{min-height:48px}}

/* ===== DRAG + SWIPE SLIDE VIEW ===== */
html[data-plan=premium] .pd-slide{grid-auto-columns:min(72vw,260px);cursor:grab;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;user-select:none}
html[data-plan=premium] .pd-slide--wide{grid-auto-columns:min(84vw,340px)}
html[data-plan=premium] .pd-slide.pd-dragging{cursor:grabbing;scroll-snap-type:none;scroll-behavior:auto}
html[data-plan=premium] .pd-slide.pd-dragging>*{pointer-events:none;transform:scale(.985)}
html[data-plan=premium] .pd-slide img{-webkit-user-drag:none;user-select:none;pointer-events:none}
@media(min-width:768px){html[data-plan=premium] .pd-slide{grid-auto-columns:260px}html[data-plan=premium] .pd-slide--wide{grid-auto-columns:340px}}
@media(min-width:1280px){html[data-plan=premium] .pd-slide{grid-auto-columns:280px}html[data-plan=premium] .pd-slide--wide{grid-auto-columns:380px}}
/* ---- same-order layout: intro, grids (auto-fit: phone / iPad / laptop / desktop) ---- */
html[data-plan=premium] .pd-z{position:relative;z-index:1;min-width:0}
html[data-plan=premium] .pd-intro{margin:14px 0 4px;display:grid;gap:12px}
html[data-plan=premium] .pd-lede{font:italic 500 clamp(20px,4.6vw,30px)/1.2 var(--serif);color:var(--tx)}
html[data-plan=premium] .pd-g3,html[data-plan=premium] .pd-g2{display:grid;gap:clamp(8px,1.8vw,20px);min-width:0}
html[data-plan=premium] .pd-g3{grid-template-columns:repeat(3,minmax(0,1fr))}
html[data-plan=premium] .pd-g2{grid-template-columns:repeat(2,minmax(0,1fr))}
html[data-plan=premium] .pd-g3>*,html[data-plan=premium] .pd-g2>*{min-width:0}
html[data-plan=premium] .pd-g3 :is(.dsh-ph .dsh-pw,.dsh-im),html[data-plan=premium] .pd-g2 .dsh-card{border-radius:clamp(12px,2vw,20px);overflow:hidden}
html[data-plan=premium] .pd-g3 .dsh-pw,html[data-plan=premium] .pd-g2 .dsh-card{border:1.5px solid var(--pd-line,var(--line));box-shadow:0 10px 28px -14px color-mix(in srgb,var(--gold) 55%,transparent)}
html[data-plan=premium] .pd .dsh-sec{margin:0}
html[data-plan=premium] .pd-sec{margin:clamp(22px,4.5vw,40px) 0 6px}

`,
    render(l, o) {
      const s = o.data || {},
        r = o.blocks,
        u = o.tiles,
        a = o.esc,
        t = s.pick.photos || [],
        n = s.pick.videos || [],
        e = (m, h, p, c, i) =>
          `<section class="pd-sec pd-rv"><div class="pd-sec-h"><div><span class="pd-num">${m}</span><h2>${h}</h2><p>${p}</p></div><button type="button" class="pd-all" data-act="all" data-k="${c}">View all →</button></div><div class="pd-rule"></div>${i}</section>`,
        d = r.live();
      return `<main class="nm-dash nm-dash--premium pd"><div class="pd-amb" aria-hidden="true"><canvas class="pd-stars"></canvas><i></i><i></i><i></i></div><div class="pd-comet" aria-hidden="true"></div><div class="wrap pd-z">
  ${r.banners()}${r.adTop()}${r.demoBar()}
  <section class="pd-intro pd-rv" aria-label="Welcome"><p class="pd-lede">Here's what's waiting for you.</p>${r.tabs()}</section>
  ${e("01 ·", "<em>Photos</em>", "Exclusive photos, just for you.", "photos", t.length ? `<div class="pd-g3">${t.map((m) => u.photo(m)).join("")}</div>` : o.empty("No photos yet. New photos appear here when MELI posts them."))}
  <div class="pd-rv">${r.rooms()}</div>
  ${e("02 ·", "Full <em>videos</em>", "Full-length videos made for you.", "videos", n.length ? `<div class="pd-g2">${n.map((m) => u.video(m)).join("")}</div>` : o.empty("No full videos yet. They appear here as soon as they are published."))}
  ${d ? `<div class="pd-rv">${d}</div>` : ""}${r.adMid()}
  <div class="pd-rv">${r.stories()}</div>
  ${r.adContent()}
  </div></main>`;
    },
    mount(l) {
      try {
        l.classList.add("pd-js");
        const o = new IntersectionObserver(
          (a) =>
            a.forEach((t) => {
              t.isIntersecting && (t.target.classList.add("pd-in"), o.unobserve(t.target));
            }),
          { threshold: 0.12 },
        );
        l.querySelectorAll(".pd-rv").forEach((a) => o.observe(a));
        const s = l.querySelector(".pd-tilt");
        (s &&
          matchMedia("(hover:hover)").matches &&
          (s.addEventListener("pointermove", (a) => {
            const t = s.getBoundingClientRect(),
              n = (a.clientX - t.left) / t.width - 0.5,
              e = (a.clientY - t.top) / t.height - 0.5;
            s.style.transform = `rotateY(${n * 7}deg) rotateX(${-e * 7}deg)`;
          }),
          s.addEventListener("pointerleave", () => {
            s.style.transform = "";
          })),
          l.querySelectorAll(".pd-rail").forEach((a) => {
            const t = a.parentElement.querySelector(".pd-prog i");
            if (!t) return;
            const n = () => {
              const e = a.scrollWidth - a.clientWidth,
                d = e > 0 ? a.scrollLeft / e : 0;
              t.style.transform = `translateX(${d * 455}%)`;
            };
            (a.addEventListener("scroll", n, { passive: !0 }), n());
          }));
        const r = l.querySelector(".pd-stars");
        if (r && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const a = r.getContext("2d"),
            t = getComputedStyle(document.documentElement),
            n = ["--c1", "--c2", "--c3"].map((p) => t.getPropertyValue(p).trim() || "#fff");
          let e,
            d,
            m = [];
          const h = () => {
            if (!r.isConnected) {
              removeEventListener("resize", h);
              return;
            }
            ((e = r.width = r.offsetWidth),
              (d = r.height = r.offsetHeight),
              (m = Array.from({ length: Math.min(110, e / 9) }, () => ({
                x: Math.random() * e,
                y: Math.random() * d,
                r: Math.random() * 1.9 + 0.4,
                s: Math.random() * 0.35 + 0.06,
                c: n[(Math.random() * 3) | 0],
                p: Math.random() * 6.28,
              }))));
          };
          (h(),
            addEventListener("resize", h, { passive: !0 }),
            (function p(c) {
              r.isConnected &&
                (a.clearRect(0, 0, e, d),
                m.forEach((i) => {
                  ((i.y -= i.s),
                    (i.x += Math.sin(c / 1400 + i.p) * 0.18),
                    i.y < -4 && ((i.y = d + 4), (i.x = Math.random() * e)),
                    (a.globalAlpha = 0.35 + 0.6 * Math.abs(Math.sin(c / 900 + i.p))),
                    (a.fillStyle = i.c),
                    a.beginPath(),
                    a.arc(i.x, i.y, i.r, 0, 6.29),
                    a.fill());
                }),
                (a.globalAlpha = 1),
                requestAnimationFrame(p));
            })(0));
        }
        const u = l.querySelector(".pd-comet");
        if (u && matchMedia("(hover:hover)").matches) {
          const a = (t) => {
            if (!u.isConnected) {
              removeEventListener("pointermove", a);
              return;
            }
            ((u.style.opacity = 1),
              (u.style.transform = `translate(${t.clientX}px,${t.clientY}px)`));
          };
          (addEventListener("pointermove", a, { passive: !0 }),
            l.querySelectorAll(".pd-btn,.pd-all").forEach((t) => {
              (t.addEventListener("pointermove", (n) => {
                const e = t.getBoundingClientRect();
                t.style.transform = `translate(${(n.clientX - e.left - e.width / 2) * 0.22}px,${(n.clientY - e.top - e.height / 2) * 0.32 - 3}px)`;
              }),
                t.addEventListener("pointerleave", () => {
                  t.style.transform = "";
                }));
            }));
        }
        l.querySelectorAll(".pd-slide").forEach((a) => {
          let t = !1,
            n = 0,
            e = 0,
            d = 0,
            m = !1;
          (a.addEventListener("pointerdown", (p) => {
            p.pointerType !== "touch" && ((t = !0), (d = 0), (n = p.clientX), (e = a.scrollLeft));
          }),
            a.addEventListener("pointermove", (p) => {
              if (!t) return;
              const c = p.clientX - n;
              if (((d = Math.max(d, Math.abs(c))), d > 6 && !m)) {
                ((m = !0), a.classList.add("pd-dragging"));
                try {
                  a.setPointerCapture(p.pointerId);
                } catch {}
              }
              a.scrollLeft = e - c;
            }));
          const h = () => {
            ((t = !1), (m = !1), a.classList.remove("pd-dragging"));
          };
          (a.addEventListener("pointerup", h),
            a.addEventListener("pointercancel", h),
            a.addEventListener(
              "click",
              (p) => {
                d > 8 && (p.preventDefault(), p.stopPropagation(), (d = 0));
              },
              !0,
            ),
            a.addEventListener(
              "wheel",
              (p) => {
                if (Math.abs(p.deltaY) > Math.abs(p.deltaX) && a.scrollWidth > a.clientWidth) {
                  const c = a.scrollLeft <= 0 && p.deltaY < 0,
                    i = a.scrollLeft >= a.scrollWidth - a.clientWidth - 1 && p.deltaY > 0;
                  !c && !i && (p.preventDefault(), (a.scrollLeft += p.deltaY));
                }
              },
              { passive: !1 },
            ));
        });
      } catch {
        l.classList.remove("pd-js");
      }
    },
  });
})();
