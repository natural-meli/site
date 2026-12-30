/* real accounts. The token stays in memory only, so a reload signs the member out. */
(function(){
var BASE='https://api.melinatural.com',KEY='6LeX_EQuAAAAACZlSoZxU8fGJkoLwoNknGSFlRQK',token='',cap=null;
function api(path,data,method){method=method||'POST';var h={'Content-Type':'application/json'};if(token)h.Authorization='Bearer '+token;
return fetch(BASE+path,{method:method,headers:h,body:method==='GET'?undefined:JSON.stringify(data||{}),cache:'no-store',credentials:/^\/api\/auth\/(login|google|session|logout)$/.test(path)?'include':'omit'}).then(function(r){return r.json().then(function(j){if(!r.ok||j.success===false)throw new Error(j.message||'Request failed.');return j})},function(){throw new Error('Could not reach the server.')})}
window.nmCapReady=function(){var n=document.getElementById('nmCap');if(n&&cap===null)cap=grecaptcha.render(n,{sitekey:KEY})};
var s=document.createElement('script');s.src='https://www.google.com/recaptcha/api.js?onload=nmCapReady&render=explicit';s.async=true;document.head.appendChild(s);
function signedIn(m){window.nmToken=token;try{sessionStorage.setItem('nm_api_token',token);sessionStorage.setItem('nm_fan',String(m.id||m.email||'1'));var nx=sessionStorage.getItem('nm_next')||'';if(/^stories\.html/.test(nx)){sessionStorage.removeItem('nm_next');location.href=nx;return}}catch(e){}try{if(sessionStorage.getItem('nm_tv_return')==='1'){sessionStorage.removeItem('nm_tv_return');location.replace('index.html?tv=1');return}}catch(e){}window.nmStore.setItem('nmName',m.full_name||m.name||m.username||'Member');window.nmStore.setItem('nmEmail',m.email||'');window.nmStore.setItem('nmSession','1');if(m.profile_image)window.nmStore.setItem('nmPhoto',m.profile_image);dispatchEvent(new Event('nmsession'));window.nmRefresh();
api('/api/member/notifications',0,'GET').then(function(j){window.nmNotes=(j.items||[]).map(function(n){return [n.title,n.message].filter(Boolean).join(': ')})}).catch(function(){})}
function verify(email,msg){var d=document.createElement('dialog');d.className='nmd';d.innerHTML='<h2>Verify your email</h2><form><label>6-digit code<input inputmode="numeric" pattern="[0-9]{6}" required></label><button>Verify</button></form><p role="status"></p>';
(msg.closest('dialog,[role=dialog]')||document.body).appendChild(d);d.showModal();var p=d.querySelector('p');
d.querySelector('form').addEventListener('submit',function(e){e.preventDefault();e.stopPropagation();api('/api/auth/verify-email',{email:email,code:d.querySelector('input').value}).then(function(j){msg.textContent=j.message;d.remove()},function(x){p.textContent=x.message})})}
document.addEventListener('submit',function(e){var f=e.target;if(f.id!=='f-login'&&f.id!=='f-signup')return;e.preventDefault();e.stopPropagation();
var q=f.elements,m=f.querySelector('.msg'),v=function(n){return q.namedItem(n)?q.namedItem(n).value:''};m.textContent='Please wait…';
var fail=function(x){m.textContent=x.message;if(f.id==='f-signup'&&cap!==null)grecaptcha.reset(cap)};
if(f.id==='f-login')return api('/api/auth/login',{email:v('email'),password:v('password')}).then(function(j){token=j.token;m.textContent='Welcome to Natural Meli.';window.nmBusy('Logging in\u2026');signedIn(j.member);setTimeout(function(){var x=document.querySelector('#f-login').closest('[role=dialog],div[id]');var c=x&&x.querySelector('.x');if(c)c.click()},800)},fail);
var c=cap===null?'':grecaptcha.getResponse(cap);if(!c){m.textContent='Please complete the CAPTCHA.';return}
if(v('password')!==v('confirm')){m.textContent='Passwords do not match.';return}
var email=v('email');api('/api/auth/register',{full_name:v('name'),username:v('username'),email:email,password:v('password'),country:v('country'),date_of_birth:v('dob'),captcha_token:c}).then(function(j){m.textContent=j.message;verify(email,m)},fail)},true);
addEventListener('nmsession',function(){if(token&&window.nmStore.getItem('nmSession')!=='1'){api('/api/auth/logout').catch(function(){});token=window.nmToken='';try{sessionStorage.removeItem('nm_api_token');sessionStorage.removeItem('nm_fan');sessionStorage.removeItem('nm_next')}catch(e){}}});

api('/api/auth/session',0,'GET').then(function(j){token=j.token;signedIn(j.member)}).catch(function(){if(window.nmForgetPlan)window.nmForgetPlan();if(location.hash==='#login')window.nmAuth('login')});
window.nmStories=function(){if(token){location.href='stories.html';return}try{sessionStorage.setItem('nm_next','stories.html')}catch(e){}window.nmAuth('signup')};
function el(t,x){var e=document.createElement(t);if(x)e.textContent=x;return e}
function btn(x,fn){var b=el('button',x);b.type='button';b.onclick=fn;return b}
var dlg=el('dialog');dlg.className='nmd';document.body.appendChild(dlg);
function show(title){dlg.textContent='';dlg.append(btn('Close',function(){dlg.close()}),el('h2',title));var p=el('p','Loading…');p.setAttribute('role','status');dlg.append(p);if(!dlg.open)dlg.showModal();return p}
/* private messages: see chat.js */
function chat(){window.nmChat()}
function member(){return !!token}
window.nmApi=api;window.nmHasToken=member;
window.nmMessages=function(){if(member())chat();else window.nmAuth('signup')};
addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!member())return;
if(b.getAttribute('aria-label')==='Messages'){e.stopPropagation();chat()}},true);
/* Google sign-in */
var g=document.createElement('script');g.src='https://accounts.google.com/gsi/client';g.async=true;g.onload=function(){
google.accounts.id.initialize({client_id:'235634259612-pdfqa2m3hv4r4m14856n5854aig4r2ok.apps.googleusercontent.com',callback:function(r){api('/api/auth/google',{credential:r.credential,age_confirmed:true,rules_accepted:true}).then(function(j){token=j.token;window.nmBusy('Logging in\u2026');signedIn(j.member);var x=document.querySelector('#f-login').closest('[role=dialog],div[id]');var c=x&&x.querySelector('.x');if(c)c.click()},function(x){show('Google sign-in').textContent=x.message})}});
document.querySelectorAll('.nmg').forEach(function(old){var d=el('div'),g=el('div');d.className='nm-google';d.appendChild(g);old.replaceWith(d);google.accounts.id.renderButton(g,{type:'standard',theme:'outline',size:'large',text:'continue_with',shape:'pill',logo_alignment:'center',width:199})})};
g.onerror=function(){document.querySelectorAll('.nmg').forEach(function(b){b.textContent='Google sign-in could not load. Use email below.';b.disabled=true})};setTimeout(function(){if(!(window.google&&google.accounts))document.querySelectorAll('.nmg').forEach(function(b){if(b.textContent.indexOf('Continue')===0){b.textContent='Google sign-in could not load. Use email below.';b.disabled=true}})},10000);document.head.appendChild(g);
})();
/* signed-in members get the dashboard header, so messages and notifications float above the tabs */
(function(){
var box=document.createElement('div');box.className='nmfab';
[['✉','Messages',function(){window.nmMessages()}],['🔔','Notifications',function(){window.nmNotifications()}]].forEach(function(a){var b=document.createElement('button');b.type='button';b.textContent=a[0];b.setAttribute('aria-label','Member '+a[1]);b.onclick=a[2];box.appendChild(b)});
document.body.appendChild(box);
})();
/* CMS adverts */
(function(){
var BASE='https://api.melinatural.com';
function get(p){return fetch(BASE+p,{cache:'no-store'}).then(function(r){return r.json()})}
function el(t){return document.createElement(t)}
var AD={top:['top','homepage_top','dashboard_top'],afterHero:['afterHero','homepage_after_hero','dashboard_mid'],middle:['middle','homepage_middle','content'],bottom:['bottom','homepage_bottom','footer']};
addEventListener('message',function(e){var d=e.data;if(e.origin!==BASE||!d||!d.nmHomeAd)return;var h=parseInt(d.h,10);if(!(h>0))return;document.querySelectorAll('[data-ad-slot] iframe').forEach(function(f){if(f.contentWindow===e.source)f.style.height=Math.min(h,1200)+'px'})});
function usable(a){var code=String(a.ad_code||'').trim(),img=String(a.image_url||'').trim(),frame=String(a.frame_url||'').trim(),type=String(a.ad_type||'').toLowerCase();if(type==='code')return !!code;return !!(code||img||frame)}
get('/api/ads').then(function(j){document.querySelectorAll('[data-ad-slot]').forEach(function(s){var list=(j.items||[]).filter(function(a){var pl=String(a.placement||'').toLowerCase();if(!pl||pl==='homepage')pl='homepage_top';return (AD[s.dataset.adSlot]||[]).indexOf(pl)>-1&&usable(a)});if(!list.length){s.hidden=true;return}s.textContent='';s.hidden=false;
list.forEach(function(a){var lab=el('span');lab.className='ep-ad-label';lab.textContent='ADVERTISEMENT';s.appendChild(lab);
if(a.frame_url){var f=el('iframe');f.src=a.frame_url;f.title='Advertisement';f.loading='lazy';f.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');f.style.cssText='width:100%;border:0;display:block;height:'+Math.min(900,Math.max(50,parseInt(a.ad_height,10)||90))+'px';s.appendChild(f)}
else if(a.ad_code){var f2=el('iframe');f2.title='Advertisement';f2.loading='lazy';f2.setAttribute('sandbox','allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms');f2.setAttribute('referrerpolicy','no-referrer');f2.style.cssText='width:100%;border:0;display:block;height:'+Math.min(900,Math.max(50,parseInt(a.ad_height,10)||100))+'px';f2.srcdoc='<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}body{display:flow-root;text-align:center}body>*{margin-left:auto;margin-right:auto}img{max-width:100%;height:auto}</style></head><body>'+a.ad_code+'</body></html>';s.appendChild(f2)}
else if(a.image_url){var l=el('a'),i=el('img');i.src=a.image_url;i.alt=a.title||'Advertisement';i.loading='lazy';i.style.cssText='max-width:100%;height:auto;display:block;margin-inline:auto'+(parseInt(a.ad_height,10)>0?';max-height:'+parseInt(a.ad_height,10)+'px':'');if(/^https?:/.test(a.destination_url||'')){l.href=a.destination_url;l.target='_blank';l.rel='noopener sponsored'}l.appendChild(i);s.appendChild(l)}})})}).catch(function(){document.querySelectorAll('[data-ad-slot]').forEach(function(s){if(!s.querySelector('iframe,img'))s.hidden=true})});
})();
/* words, pictures and sections edited in cms-design.html */
(function(){
var text={},img={},done=new WeakMap();
function file(u){return String(u||'').split('/').pop()}
function apply(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){if(/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)||done.get(n)===n.nodeValue)continue;var k=n.nodeValue.trim();if(Object.prototype.hasOwnProperty.call(text,k)){n.nodeValue=n.nodeValue.replace(k,function(){return text[k]});done.set(n,n.nodeValue)}}
(root.querySelectorAll?root.querySelectorAll('img'):[]).forEach(function(i){var to=img[file(i.getAttribute('src'))];if(to&&/^(https:\/\/|nm\/|images\/)/.test(to))i.src=to})}
window.nmApplyDesign=function(d){text=d.text||{};img=d.img||{};(d.hide||[]).forEach(function(id){var s=document.getElementById(id);if(s)s.style.setProperty('display','none','important')});apply(document.body)};
fetch('https://api.melinatural.com/api/settings',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){var v=j.settings&&j.settings.newsite_content;if(!v)return;window.nmDesign=typeof v==='string'?JSON.parse(v):v;window.nmApplyDesign(window.nmDesign);
new MutationObserver(function(m){m.forEach(function(x){apply(x.type==='characterData'?x.target.parentNode:x.target)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}).catch(function(){});
})();

/* Dashboard notification dropdown: live unread badge, expandable details and TV PIN recovery code. */
(function(){
var panel=null,anchor=null,refreshTimer=null,localItems=[];
function api(p,d,m){return window.nmApi(p,d,m)}
function isMember(){return !!(window.nmHasToken&&window.nmHasToken())}
function safeStore(k,v){try{window.nmStore.setItem(k,v)}catch(e){}}
function readStore(k){try{return window.nmStore.getItem(k)||''}catch(e){return''}}
function getBell(){return document.querySelector('#dash [data-d="bell"]')||document.querySelector('[data-d="bell"]')||document.querySelector('[aria-label="Notifications"]')}
function unread(items){return (items||[]).filter(function(n){return !Number(n.is_read)}).length}
function badge(n){var b=getBell();if(!b)return;if(n>0){b.setAttribute('data-n',n>99?'99+':String(n));b.setAttribute('aria-label','Notifications, '+n+' unread')}else{b.removeAttribute('data-n');b.setAttribute('aria-label','Notifications')}}
function fetchItems(){return api('/api/member/notifications',0,'GET').then(function(j){var items=j.items||[];badge(unread(items)+unread(localItems));return items})}
window.nmRefreshNotificationBadge=function(){if(!isMember())return Promise.resolve([]);return fetchItems().catch(function(){return []})};
window.nmAddLocalNotification=function(item){var x={id:item.id||('local-'+Date.now()),title:item.title||'TV reminder',message:item.message||'',notification_type:item.notification_type||'tv_reminder',is_read:0,created_at:new Date().toISOString(),local:true};localItems.unshift(x);localItems=localItems.slice(0,20);try{safeStore('nmLocalNotifications',JSON.stringify(localItems))}catch(e){};badge((Number((getBell()||{}).getAttribute&&getBell().getAttribute('data-n'))||0)+1);if(panel&&panel.isConnected)renderList()};
try{var stored=JSON.parse(readStore('nmLocalNotifications')||'[]');if(Array.isArray(stored))localItems=stored}catch(e){}
function close(){if(panel){panel.remove();panel=null}if(anchor)anchor.setAttribute('aria-expanded','false');document.removeEventListener('click',outside,true);document.removeEventListener('keydown',escapeKey)}
function outside(e){if(panel&&!panel.contains(e.target)&&anchor&&!anchor.contains(e.target))close()}
function escapeKey(e){if(e.key==='Escape')close()}
function copyCode(code,button){function fallback(){var t=document.createElement('textarea');t.value=code;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');button.textContent='Copied'}catch(e){button.textContent='Code: '+code}t.remove()}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(function(){button.textContent='Copied'}).catch(fallback);else fallback()}
function renderList(){if(!panel)return;panel.textContent='';var head=document.createElement('div');head.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid rgba(170,210,185,.2)';var title=document.createElement('strong');title.textContent='Notifications';title.style.cssText='font:700 17px Georgia,serif;color:#e9f5ec';var closeBtn=document.createElement('button');closeBtn.type='button';closeBtn.textContent='×';closeBtn.setAttribute('aria-label','Close notifications');closeBtn.style.cssText='border:0;background:transparent;color:#dcebe0;font-size:25px;line-height:1;cursor:pointer';closeBtn.onclick=close;head.append(title,closeBtn);panel.append(head);
var loading=document.createElement('p');loading.textContent='Loading notifications…';loading.style.cssText='padding:12px 16px;color:#c5d8ca;margin:0';panel.append(loading);
fetchItems().then(function(items){if(!panel||!panel.isConnected)return;loading.remove();var all=localItems.concat(items).sort(function(a,b){return Date.parse(b.created_at||0)-Date.parse(a.created_at||0)});if(!all.length){var empty=document.createElement('p');empty.textContent='You have no notifications yet.';empty.style.cssText='padding:18px 16px;margin:0;color:#c5d8ca';panel.append(empty);return}
all.forEach(function(n){var card=document.createElement('section');card.style.cssText='padding:12px 15px;border-bottom:1px solid rgba(170,210,185,.14)';var open=document.createElement('button');open.type='button';open.style.cssText='display:flex;align-items:flex-start;gap:9px;width:100%;text-align:left;border:0;background:transparent;color:#f0f7f1;font:600 14px/1.4 system-ui;cursor:pointer;padding:2px 0';var dot=document.createElement('span');dot.textContent=Number(n.is_read)?'':'●';dot.style.cssText='color:#f0445e;font-size:12px;flex:0 0 12px;padding-top:2px';var label=document.createElement('span');label.textContent=n.title||'Notification';label.style.flex='1';var chevron=document.createElement('span');chevron.textContent='⌄';chevron.style.color='#9fc9ae';open.append(dot,label,chevron);var detail=document.createElement('div');detail.hidden=true;detail.style.cssText='padding:9px 0 2px 21px;color:#c8d9ce;font:13px/1.55 system-ui;white-space:pre-wrap;overflow-wrap:anywhere';var msg=document.createElement('p');msg.textContent=n.message||'';msg.style.margin='0 0 8px';detail.append(msg);var match=String(n.message||'').match(/(?:code is|code:|code\s+)(\d{5})/i);if((n.notification_type==='tv_pin_recovery'||/TV PIN reset code/i.test(n.title||''))&&match){var code=document.createElement('strong');code.textContent='Your five-digit reset code: '+match[1];code.style.cssText='display:block;color:#fff;font-size:19px;letter-spacing:.16em;margin:8px 0';var cp=document.createElement('button');cp.type='button';cp.textContent='Copy five-digit code';cp.style.cssText='border:1px solid #67b98d;border-radius:9px;background:#164d35;color:#fff;padding:8px 11px;font-weight:700';cp.onclick=function(){copyCode(match[1],cp)};detail.append(code,cp)}
open.onclick=function(){detail.hidden=!detail.hidden;chevron.textContent=detail.hidden?'⌄':'⌃';dot.textContent='';if(n.local){n.is_read=1;safeStore('nmLocalNotifications',JSON.stringify(localItems))}else if(n.id){api('/api/member/notifications/read',{id:n.id}).then(function(){n.is_read=1;dot.textContent=''}).catch(function(){})}fetchItems().catch(function(){})};card.append(open,detail);panel.append(card)});
}).catch(function(err){if(loading.isConnected)loading.textContent=err.message||'Could not load notifications.'})}
window.nmNotifications=function(){if(!isMember())return window.nmAuth('signup');if(panel&&panel.isConnected){close();return}anchor=getBell();panel=document.createElement('aside');panel.id='nm-notification-dropdown';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Notifications');panel.style.cssText='position:fixed;z-index:1000000;top:90px;right:14px;width:min(390px,calc(100vw - 24px));max-height:min(72vh,620px);overflow:auto;background:linear-gradient(155deg,#092318,#102d20 72%,#071a12);border:1px solid rgba(111,194,145,.65);border-radius:17px;box-shadow:0 18px 55px #0009;color:#f3faf4;font-family:system-ui,sans-serif';if(anchor){var r=anchor.getBoundingClientRect();panel.style.top=Math.min(window.innerHeight-180,Math.max(12,r.bottom+9))+'px';panel.style.right=Math.max(12,window.innerWidth-r.right)+'px';anchor.setAttribute('aria-expanded','true')}document.body.append(panel);renderList();setTimeout(function(){document.addEventListener('click',outside,true);document.addEventListener('keydown',escapeKey)},0)};
if(isMember())window.nmRefreshNotificationBadge();addEventListener('nmsession',function(){if(isMember())window.nmRefreshNotificationBadge();else badge(0)});refreshTimer=setInterval(function(){if(isMember()&&!document.hidden)window.nmRefreshNotificationBadge()},30000);
})();
