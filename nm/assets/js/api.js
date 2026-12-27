/* real accounts. The token stays in memory only, so a reload signs the member out. */
(function(){
var BASE='https://api.melinatural.com',KEY='6LeX_EQuAAAAACZlSoZxU8fGJkoLwoNknGSFlRQK',token='',cap=null;
function api(path,data,method){method=method||'POST';var h={'Content-Type':'application/json'};if(token)h.Authorization='Bearer '+token;
return fetch(BASE+path,{method:method,headers:h,body:method==='GET'?undefined:JSON.stringify(data||{}),cache:'no-store',credentials:/^\/api\/auth\/(login|google|session|logout)$/.test(path)?'include':'omit'}).then(function(r){return r.json().then(function(j){if(!r.ok||j.success===false)throw new Error(j.message||'Request failed.');return j})},function(){throw new Error('Could not reach the server.')})}
window.nmCapReady=function(){var n=document.getElementById('nmCap');if(n&&cap===null)cap=grecaptcha.render(n,{sitekey:KEY})};
var s=document.createElement('script');s.src='https://www.google.com/recaptcha/api.js?onload=nmCapReady&render=explicit';s.async=true;document.head.appendChild(s);
function signedIn(m){window.nmToken=token;window.nmStore.setItem('nmName',m.full_name||m.name||m.username||'Member');window.nmStore.setItem('nmEmail',m.email||'');window.nmStore.setItem('nmSession','1');if(m.profile_image)window.nmStore.setItem('nmPhoto',m.profile_image);dispatchEvent(new Event('nmsession'));window.nmRefresh();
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
/* private messages */
function chat(){var p=show('Messages'),log=el('div'),f=el('form'),i=el('input');i.required=true;i.setAttribute('aria-label','Message');f.append(i,el('button','Send'));
dlg.append(log,f,btn('Clear for me',function(){api('/api/member/chat/clear',{scope:'me'}).then(load,err)}));
function err(x){p.textContent=x.message}
function load(){return api('/api/member/chat',0,'GET').then(function(j){p.textContent=j.messages.length?'':'No messages yet.';log.textContent='';j.messages.forEach(function(m){log.append(el('p',(m.from==='fan'?'You: ':'Creator: ')+(m.text||'[attachment]')))});api('/api/member/chat/read').catch(function(){})},err)}
f.addEventListener('submit',function(e){e.preventDefault();e.stopPropagation();api('/api/member/chat/messages',{message_body:i.value}).then(function(){i.value='';return load()},err)});load()}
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
/* CMS content: plan access, gallery pictures and ads */
(function(){
var BASE='https://api.melinatural.com',rank=1,pics=[];
function get(p){return fetch(BASE+p,{cache:'no-store'}).then(function(r){return r.json()})}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
var sec=el('section','col'),w=el('div','w'),hd=el('div','hd'),row=el('div','row bk');sec.id='cms-gallery';sec.hidden=true;hd.appendChild(el('h2','','Latest pictures'));w.append(hd,row);sec.appendChild(w);
var at=document.getElementById('gallery-c');if(at)at.before(sec);
var need={Regular:1,Premium:2,VIP:3};
function draw(){row.textContent='';pics.forEach(function(x){var tier=need[x.tier]?x.tier:'VIP',a=el('article'),open=!!window.nmToken&&rank>=need[tier],b=el('button','',open?'View':window.nmToken?'Unlock with '+tier:'Sign up to view');b.type='button';
if(open||tier==='Regular'){var i=el('img');i.src=x.image;i.alt=x.caption||'';i.loading='lazy';a.appendChild(i)}
a.append(el('p','',(x.caption||'Picture')+' · '+tier),b);
b.onclick=function(){if(!window.nmToken)return window.nmAuth('signup');if(!open)return window.nmGo('plans');var d=el('dialog','nmd'),c=el('button','','Close'),i=el('img');c.onclick=function(){d.remove()};i.src=x.image;i.alt=x.caption||'';i.style.width='100%';d.append(c,i);document.body.appendChild(d);d.showModal()};row.appendChild(a)});sec.hidden=!pics.length}
addEventListener('nmplan',function(){rank=window.nmRank;draw()});
get('/api/public/site-content').then(function(j){var c=j.content||j.data||j.sections||j;pics=((c.gallery&&c.gallery.images)||[]).filter(function(x){return x.image&&x.visible!==false});draw()}).catch(function(){});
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

window.nmNotifications=function(){if(!window.nmToken)return window.nmAuth('signup');var d=document.createElement('dialog');d.className='nmd';var x=document.createElement('button');x.textContent='Close';x.onclick=function(){d.remove()};var h=document.createElement('h2');h.textContent='Notifications';d.append(x,h);var l=window.nmNotes||[];(l.length?l:['You have no notifications.']).forEach(function(t){var p=document.createElement('p');p.textContent=t;d.append(p)});document.body.appendChild(d);d.showModal();window.nmApi('/api/member/notifications/read').catch(function(){})};
