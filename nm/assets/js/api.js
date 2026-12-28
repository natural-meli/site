/* real accounts. The token stays in memory only, so a reload signs the member out. */
(function(){
var BASE='https://api.melinatural.com',KEY='6LeX_EQuAAAAACZlSoZxU8fGJkoLwoNknGSFlRQK',token='',cap=null;
function api(path,data,method){method=method||'POST';var h={'Content-Type':'application/json'};if(token)h.Authorization='Bearer '+token;
return fetch(BASE+path,{method:method,headers:h,body:method==='GET'?undefined:JSON.stringify(data||{}),cache:'no-store',credentials:/^\/api\/auth\/(login|google|session|logout)$/.test(path)?'include':'omit'}).then(function(r){return r.json().then(function(j){if(!r.ok||j.success===false)throw new Error(j.message||'Request failed.');return j})},function(){throw new Error('Could not reach the server.')})}
window.nmCapReady=function(){var n=document.getElementById('nmCap');if(n&&cap===null)cap=grecaptcha.render(n,{sitekey:KEY})};
var s=document.createElement('script');s.src='https://www.google.com/recaptcha/api.js?onload=nmCapReady&render=explicit';s.async=true;document.head.appendChild(s);
function signedIn(m){window.nmToken=token;try{if(sessionStorage.getItem('nm_tv_return')==='1'){sessionStorage.removeItem('nm_tv_return');location.replace('index.html?tv=1');return}}catch(e){}window.nmStore.setItem('nmName',m.full_name||m.name||m.username||'Member');window.nmStore.setItem('nmEmail',m.email||'');window.nmStore.setItem('nmSession','1');if(m.profile_image)window.nmStore.setItem('nmPhoto',m.profile_image);dispatchEvent(new Event('nmsession'));window.nmRefresh();
api('/api/member/notifications',0,'GET').then(function(j){window.nmNotes=(j.items||[]).map(function(n){return [n.title,n.message].filter(Boolean).join(': ')})}).catch(function(){})}
function verify(email,msg){var d=document.createElement('dialog');d.className='nmd';d.innerHTML='<h2>Verify your email</h2><form><label>6-digit code<input inputmode="numeric" pattern="[0-9]{6}" required></label><button>Verify</button></form><p role="status"></p>';
(msg.closest('dialog,[role=dialog]')||document.body).appendChild(d);d.showModal();var p=d.querySelector('p');
d.querySelector('form').addEventListener('submit',function(e){e.preventDefault();e.stopPropagation();api('/api/auth/verify-email',{email:email,code:d.querySelector('input').value}).then(function(j){msg.textContent=j.message;d.remove()},function(x){p.textContent=x.message})})}
document.addEventListener('submit',function(e){var f=e.target;if(f.id!=='f-login'&&f.id!=='f-signup')return;e.preventDefault();e.stopPropagation();
var q=f.elements,m=f.querySelector('.msg'),v=function(n){return q.namedItem(n)?q.namedItem(n).value:''};m.textContent='Please wait…';
var fail=function(x){m.textContent=x.message;if(f.id==='f-signup'&&cap!==null)grecaptcha.reset(cap)};
if(f.id==='f-login')return api('/api/auth/login',{email:v('email'),password:v('password')}).then(function(j){token=j.token;m.textContent='Welcome to Natural Meli.';signedIn(j.member);setTimeout(function(){var x=document.querySelector('#f-login').closest('[role=dialog],div[id]');var c=x&&x.querySelector('.x');if(c)c.click()},800)},fail);
var c=cap===null?'':grecaptcha.getResponse(cap);if(!c){m.textContent='Please complete the CAPTCHA.';return}
if(v('password')!==v('confirm')){m.textContent='Passwords do not match.';return}
var email=v('email');api('/api/auth/register',{full_name:v('name'),username:v('username'),email:email,password:v('password'),country:v('country'),date_of_birth:v('dob'),captcha_token:c}).then(function(j){m.textContent=j.message;verify(email,m)},fail)},true);
addEventListener('nmsession',function(){if(token&&window.nmStore.getItem('nmSession')!=='1'){api('/api/auth/logout').catch(function(){});token=window.nmToken=''}});

api('/api/auth/session',0,'GET').then(function(j){token=j.token;signedIn(j.member)}).catch(function(){});
function el(t,x){var e=document.createElement(t);if(x)e.textContent=x;return e}
function btn(x,fn){var b=el('button',x);b.type='button';b.onclick=fn;return b}
var dlg=el('dialog');dlg.className='nmd';document.body.appendChild(dlg);
function show(title){dlg.textContent='';dlg.append(btn('Close',function(){dlg.close()}),el('h2',title));var p=el('p','Loading…');p.setAttribute('role','status');dlg.append(p);if(!dlg.open)dlg.showModal();return p}
/* checkout */
function checkout(name,isTok){var p=show(name),tok=isTok||/tokens/i.test(name);
Promise.all([api(tok?'/api/token-packages':'/api/plans',0,'GET'),api('/api/member/checkout/options',0,'GET')]).then(function(r){
var items=(tok?r[0].packages:r[0].plans).filter(function(x){return Number(x.price)>0}),o=r[1],f=el('form'),it=el('select'),me=el('select'),brand=el('input');
items.forEach(function(x){it.add(new Option(x.name+' – '+x.price+' '+(x.currency||''),x.id))});var num=parseInt(name,10),exact=items.map(function(x){return String(x.name)}).indexOf(name);if(exact>-1)it.selectedIndex=exact;else items.forEach(function(x,k){if(tok?String(x.name+' '+x.tokens+' '+x.token_amount).indexOf(num)>-1:x.name.toLowerCase().indexOf(name.toLowerCase())>-1)it.selectedIndex=k});
[['card','Card'],['crypto','Crypto'],['gift','Gift card']].forEach(function(m){if(o[m[0]])me.add(new Option(m[1],m[0]))});
if(!items.length||!me.length){p.textContent='Nothing is available to buy right now.';return}
brand.placeholder='Note (for gift cards, say which card)';f.append(it,me,brand,el('button','Continue'));p.textContent='';dlg.append(f);
f.addEventListener('submit',function(e){e.preventDefault();e.stopPropagation();p.textContent='Please wait…';api('/api/member/checkout',{purchase_type:tok?'tokens':'subscription',purchase_reference:it.value,method:me.value,request_note:brand.value}).then(function(j){
p.textContent='Request created. You can follow it in your Wallet.';if(j.url&&/^https:/.test(j.url)){var a=el('a','Open secure payment page');a.href=j.url;a.target='_blank';a.rel='noopener';p.append(' ',a)}},function(x){p.textContent=x.message})})}).catch(function(x){p.textContent=x.message})}
/* private messages: see chat.js */
function chat(){window.nmChat()}
function member(){return !!token}
window.nmApi=api;window.nmHasToken=member;
window.nmCheckout=function(n,t){if(member())checkout(n,t);else window.nmAuth('signup')};
window.nmMessages=function(){if(member())chat();else window.nmAuth('signup')};
addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!member())return;
if(b.getAttribute('aria-label')==='Messages'){e.stopPropagation();chat()}},true);
/* Google sign-in */
var g=document.createElement('script');g.src='https://accounts.google.com/gsi/client';g.async=true;g.onload=function(){
google.accounts.id.initialize({client_id:'235634259612-pdfqa2m3hv4r4m14856n5854aig4r2ok.apps.googleusercontent.com',callback:function(r){api('/api/auth/google',{credential:r.credential}).then(function(j){token=j.token;signedIn(j.member);var x=document.querySelector('#f-login').closest('[role=dialog],div[id]');var c=x&&x.querySelector('.x');if(c)c.click()},function(x){show('Google sign-in').textContent=x.message})}});
document.querySelectorAll('.nmg').forEach(function(old){var d=el('div');old.replaceWith(d);google.accounts.id.renderButton(d,{theme:'outline',size:'large',width:280})})};
document.head.appendChild(g);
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
get('/api/ads').then(function(j){document.querySelectorAll('[data-ad-slot]').forEach(function(s){var list=(j.items||[]).filter(function(a){return (AD[s.dataset.adSlot]||[]).indexOf(a.placement)>-1});if(!list.length){s.hidden=true;return}s.textContent='';
list.forEach(function(a){if(a.frame_url){var f=el('iframe');f.src=a.frame_url;f.title='Advertisement';f.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');f.style.cssText='width:100%;border:0;height:'+(parseInt(a.ad_height,10)||120)+'px';s.appendChild(f)}
else if(a.image_url){var l=el('a'),i=el('img');i.src=a.image_url;i.alt=a.title||'Advertisement';i.style.maxWidth='100%';if(/^https?:/.test(a.destination_url||'')){l.href=a.destination_url;l.target='_blank';l.rel='noopener sponsored'}l.appendChild(i);s.appendChild(l)}})})}).catch(function(){});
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

window.nmNotifications=function(){
if(!window.nmToken)return window.nmAuth('signup');
var d=document.createElement('dialog');d.className='nmd';d.style.cssText='width:min(92vw,560px);max-height:82vh;overflow:auto';
var close=document.createElement('button');close.type='button';close.textContent='Close';close.onclick=function(){d.close();d.remove()};
var h=document.createElement('h2');h.textContent='Notifications';var status=document.createElement('p');status.textContent='Loading your notifications…';status.setAttribute('role','status');
d.append(close,h,status);document.body.appendChild(d);d.showModal();
window.nmApi('/api/member/notifications',0,'GET').then(function(j){status.remove();var items=j.items||[];if(!items.length){var empty=document.createElement('p');empty.textContent='You have no notifications.';d.append(empty);return}
items.forEach(function(n){var card=document.createElement('section');card.style.cssText='margin:12px 0;padding:13px;border:1px solid rgba(160,130,90,.35);border-radius:13px;background:rgba(120,100,80,.07)';
var open=document.createElement('button');open.type='button';open.style.cssText='display:block;width:100%;text-align:left;border:0;background:transparent;color:inherit;font:inherit;font-weight:700;padding:4px 0';open.textContent=(n.is_read?'':'● ')+(n.title||'Notification');
var detail=document.createElement('div');detail.hidden=true;detail.style.cssText='padding-top:10px;white-space:pre-wrap;overflow-wrap:anywhere';var message=document.createElement('p');message.textContent=n.message||'';detail.append(message);
var match=String(n.message||'').match(/(?:code is|code:|code\s+)(\d{5})/i);
if((n.notification_type==='tv_pin_recovery'||/TV PIN reset code/i.test(n.title||''))&&match){var code=document.createElement('strong');code.textContent='Reset code: '+match[1];code.style.cssText='display:block;font-size:22px;letter-spacing:.18em;margin:10px 0';var copy=document.createElement('button');copy.type='button';copy.textContent='Copy five-digit code';copy.onclick=function(){if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(match[1]).then(function(){copy.textContent='Copied'}).catch(function(){copy.textContent='Select and copy: '+match[1]});else copy.textContent='Your code: '+match[1]};detail.append(code,copy)}
open.onclick=function(){detail.hidden=!detail.hidden;if(n.id)window.nmApi('/api/member/notifications/read',{id:n.id}).catch(function(){});open.textContent=(detail.hidden?'':'▾ ')+(n.title||'Notification')};card.append(open,detail);d.append(card)});
}).catch(function(e){status.textContent=e.message||'Could not load notifications.'});
};
