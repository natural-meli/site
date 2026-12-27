/* Everything that depends on the signed-in member: plan, rooms, books, story categories, CMS media, wallet and shop. */
(function(){
var API='https://api.melinatural.com',RANK={Regular:1,Premium:2,VIP:3},NAMES=['Regular','Premium','VIP'];
window.nmRank=1;window.nmEnt=null;
function api(p,d,m){return window.nmApi(p,d,m)}
function get(p){return api(p,0,'GET')}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(x,fn,c){var b=el('button',c,x);b.type='button';b.onclick=fn;return b}
function say(x){var m=document.getElementById('nm-msg');m.textContent=x;clearTimeout(say.t);say.t=setTimeout(function(){m.textContent=''},3500)}
function signed(){return !!(window.nmHasToken&&window.nmHasToken())}
function dialog(title){var d=el('dialog','nmd');d.append(btn('Close',function(){d.close()}),el('h2','',title));d.addEventListener('close',function(){d.remove()});document.body.appendChild(d);d.showModal();return d}

/* ---------- plan and tokens: always from the server ---------- */
function setTokens(n){window.nmStore.setItem('nmTokens',n);document.querySelectorAll('.tk').forEach(function(t){t.textContent=n+' tokens'})}
function setRank(r){if(r===window.nmRank)return;window.nmRank=r;dispatchEvent(new Event('nmplan'));books();media()}
window.nmRefresh=function(){if(!signed())return Promise.resolve();return get('/api/member/entitlements').then(function(j){
window.nmEnt=j;setTokens(j.token_balance||0);setRank(j.rank==='vip'?3:j.rank==='premium'?2:1)}).catch(function(){})};
addEventListener('nmsession',function(){if(window.nmStore.getItem('nmSession')==='1')return;window.nmEnt=null;setTokens(0);['nmName','nmPhoto','nmEmail'].forEach(function(k){window.nmStore.removeItem(k)});setRank(1)});
setInterval(function(){if(!document.hidden)window.nmRefresh()},60000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)window.nmRefresh()});
window.nmSaveProfile=function(d){if(signed())api('/api/member/me',d,'PATCH').catch(function(x){say(x.message)})};

/* ---------- rooms ---------- */
var ROOM={velvet:'chat-and-chill',members:'members-night',mirage:'vip-lounge',vault:'vip-hour'},current=null;
function leave(){if(!current)return;var c=current;current=null;clearInterval(c.timer);if(c.video)c.video.pause();if(c.id&&signed())api('/api/rooms/'+c.id+'/leave').catch(function(){})}
function line(log,who,textv,mine){var d=el('div','m'+(mine?' me':''));d.append(el('small','',who),document.createTextNode(textv));log.append(d)}
function feed(log,rows,empty){var sig=rows.map(function(x){return x[3]}).join();if(log.dataset.sig===sig)return;var end=log.scrollHeight-log.scrollTop-log.clientHeight<80||!log.dataset.sig;log.dataset.sig=sig;log.textContent='';
if(!rows.length)log.append(el('div','empty',empty));rows.forEach(function(x){line(log,x[0],x[1],x[2])});if(end)log.scrollTop=log.scrollHeight}
window.nmConnect=function(room,r,warn,priv){
leave();
var id=ROOM[r.id],log=room.querySelector('.log'),form=room.querySelector('form'),input=form.querySelector('input'),c=current={id:id,video:null,media:''};
log.dataset.sig='';
function alive(){if(current!==c||room.hidden||!log.isConnected){if(current===c)leave();return false}return true}
if(!id){ /* Noir Suite and After Hours are private one-to-one chat */
var load=function(){if(!alive())return;get('/api/member/chat').then(function(j){if(current!==c)return;feed(log,j.messages.map(function(m){return[m.from==='fan'?'You':'Natural Meli',m.text||'[attachment]',m.from==='fan',m.id]}),'No messages yet.');if(j.unread)api('/api/member/chat/read').catch(function(){})}).catch(function(x){feed(log,[],x.message)})};
form.onsubmit=function(e){e.preventDefault();var v=input.value.trim();if(!v||v==='Custom request:')return;input.value='';api('/api/member/chat/messages',{message_body:v}).then(function(){log.dataset.sig='';load()},function(x){input.value=v;warn(x.message)})};
load();c.timer=setInterval(load,5000);return}
var tray=el('div','quick');tray.hidden=true;form.before(tray);var gifts=[];
function pay(what){api('/api/rooms/'+id+'/tip',what).then(function(j){setTokens(j.balance);tray.hidden=true;poll()},function(x){warn(x.message)})}
function open(kind){if(!tray.hidden&&tray.dataset.k===kind){tray.hidden=true;return}tray.dataset.k=kind;tray.textContent='';tray.hidden=false;
if(kind==='gift')gifts.forEach(function(g){tray.append(btn(g[0]+' '+g[1]+' \u00b7 '+g[2]+' TK',function(){pay({gift:g[1]})}))});
else [5,10,20,50,100,250].forEach(function(n){tray.append(btn(n+' TK',function(){pay({amount:n})}))});
tray.append(btn('Buy TK',null))}
var stage=room.querySelector('.stage'),badge=stage&&stage.querySelector('.off'),note=stage&&stage.querySelector('b'),bg=stage&&stage.style.backgroundImage;
room.querySelectorAll('button').forEach(function(b){var t=b.textContent,n=/(\d+) TK/.exec(t);
if(t==='Buy TK')return;
if(n)b.onclick=function(){pay({amount:+n[1]})};
else if(/gift/i.test(t))b.onclick=function(){open('gift')};
else if(/\btip\b/i.test(t))b.onclick=function(){open('tip')};
else if(/private/i.test(t)||b.getAttribute('aria-label')==='Private message')b.onclick=priv;
else if(b.getAttribute('aria-label')==='Sound')b.onclick=function(){if(!c.video)return warn('Nothing is playing yet.');c.video.muted=!c.video.muted;b.textContent=c.video.muted?'\uD83D\uDD07':'\uD83D\uDD0A';c.video.play().catch(function(){})};
else if(/More$/.test(t))b.remove()});
function screen(d){
if(!stage)return;var url=d.mode==='live'?d.stream_url:d.mode==='replay'?d.video_url:'',key=url?d.mode+url.split('?')[0]:'';
badge.textContent=d.mode==='live'?'\u25CF LIVE':d.mode==='replay'?'REPLAY':'OFFLINE';note.hidden=!!url;
if(key===c.media){if(c.video&&c.video.loop&&c.video.duration){var want=(d.position||0)%c.video.duration;if(Math.abs(c.video.currentTime-want)>6)c.video.currentTime=want}return}
c.media=key;stage.querySelectorAll('video,iframe').forEach(function(n){n.remove()});c.video=null;stage.style.backgroundImage=url?'none':bg;
if(!url)return;
stage.style.position='relative';
var css='position:absolute;inset:0;width:100%;height:100%;border:0;background:#000;object-fit:contain;z-index:0',hls=/\.m3u8(\?|$)/i.test(url);
if(d.mode==='live'&&!hls&&!/\.(mp4|webm)(\?|$)/i.test(url)){var f=el('iframe');f.src=url;f.allow='autoplay; fullscreen; encrypted-media';f.style.cssText=css;stage.prepend(f);badge.style.zIndex=2;return}
var v=c.video=el('video');v.muted=true;v.autoplay=true;v.playsInline=true;v.loop=d.mode==='replay';v.style.cssText=css;badge.style.zIndex=2;stage.prepend(v);
v.onloadedmetadata=function(){if(v.loop&&v.duration)v.currentTime=(d.position||0)%v.duration;v.play().catch(function(){})};v.onerror=function(){c.media=''};
v.onclick=function(){v.muted=!v.muted};
if(hls&&!v.canPlayType('application/vnd.apple.mpegurl')){var s=el('script');s.src='https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js';s.onload=function(){var h=new window.Hls();h.loadSource(url);h.attachMedia(v)};document.head.append(s)}else v.src=url}
function counts(n){var w=document.createTreeWalker(room,NodeFilter.SHOW_TEXT),x;while((x=w.nextNode())){if(log.contains(x))continue;x.nodeValue=x.nodeValue.replace(/^(\u25C9 |\uD83D\uDD34 |\uD83D\uDC65 |\uD83D\uDC41 |\uD83D\uDC41\n)\d+/,'$1'+n)}}
var busy=false;
function poll(){if(!alive()||busy)return;busy=true;get('/api/rooms/'+id).then(function(d){busy=false;if(current!==c)return;gifts=d.gifts||[];setTokens(d.balance);screen(d);counts(d.viewers);
feed(log,d.messages.map(function(m){return[m.name+(m.from==='host'?' \u00b7 host':''),m.text,false,m.id]}),'No messages yet. Say hello.')},function(x){busy=false;feed(log,[],x.message)})}
form.onsubmit=function(e){e.preventDefault();var v=input.value.trim();if(!v)return;input.value='';api('/api/rooms/'+id+'/messages',{text:v}).then(poll,function(x){input.value=v;warn(x.message)})};
poll();c.timer=setInterval(function(){if(!document.hidden)poll()},3000)};
setInterval(function(){var room=document.getElementById('room');if(current&&(!room||room.hidden))leave()},1000);
addEventListener('pagehide',leave);

/* ---------- books and story categories ---------- */
var shelf=null;
window.nmRead=function(b){
if(!signed())return window.nmAuth('signup');
if((RANK[b.tier]||3)>window.nmRank)return window.nmGo('plans');
var d=dialog(b.title),p=el('p','','Loading\u2026');d.append(p);
get('/api/books/'+encodeURIComponent(b.id)).then(function(j){var i=0,box=el('div'),next=btn('Next chapter',function(){i++;draw();d.scrollTop=0});
function draw(){var x=j.chapters[i];box.innerHTML=x?x.html:'<p>Chapters are coming soon.</p>';next.hidden=i>=j.chapters.length-1}
p.remove();d.append(box,next);draw()}).catch(function(x){p.textContent=x.message})};
function books(){
if(!shelf)return;var list=document.querySelector('#books-c .bk');if(!list)return;list.textContent='';
shelf.books.forEach(function(b){var a=el('article'),im=el('img'),soon=b.status!=='published',locked=(RANK[b.tier]||3)>window.nmRank;
im.src=b.cover||shelf.settings.defaultCover||'';im.alt='';im.loading='lazy';
var go=btn(soon?'Coming soon':locked?'Unlock with '+b.tier:'Read',function(){window.nmRead(b)});go.disabled=soon;
a.append(im,el('h3','',b.title),el('p','',b.hook||''),go);list.append(a)})}
fetch(API+'/api/books',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){if(!j.books)return;shelf=j;books();window.nmAlbums(function(D){if(!(j.categories||[]).length)return;D.stories=j.categories.map(function(cat){
var items=j.books.filter(function(b){return b.status==='published'&&(b.cats||[]).indexOf(cat.id)>-1}).map(function(b){return{id:b.id,title:b.title,tier:b.tier,cover:b.cover}});
return{name:cat.name,tier:RANK[cat.tier]?cat.tier:'Regular',cover:cat.cover,items:items}})})}).catch(function(){});

/* ---------- every picture on the site is managed from CMS > Pictures & Videos ---------- */
var SAMPLES=['img-a33a84f0.webp','img-bac170fc.webp','img-d1f46a22.webp'].map(function(f){return 'nm/assets/img/'+f});
window.nmSlotDefaults={hero:SAMPLES[0],samples:SAMPLES,dramas:['img-5b6e61e4.jpg','img-e5a68bb3.jpg','img-7e4e3142.jpg'].map(function(f){return 'nm/assets/img/'+f})};
var M={},mediaReady=fetch(API+'/api/settings',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){M=JSON.parse((j.settings&&j.settings.newsite_media)||'{}')||{}}).catch(function(){});
function has(k){return Object.prototype.hasOwnProperty.call(M.swap||{},k)}
function file(u){return String(u).split('/').pop()}
function show(img,url){if(!img)return;img.style.visibility=url?'':'hidden';if(url&&img.getAttribute('src')!==url)img.src=url}
function slots(){
var S=window.nmSlotDefaults,w=M.swap||{};
if(has('hero')){var hero=document.querySelector('#hero img'),set=function(){show(hero,w.hero)};new MutationObserver(set).observe(hero,{attributes:true,attributeFilter:['src']});set()}
document.querySelectorAll('#drama-c article>img').forEach(function(img,i){if(has('drama:'+i))show(img,w['drama:'+i])});
Object.keys(window.nmRoomCovers||{}).forEach(function(id){if(!has('room:'+id))return;window.nmRoomCovers[id]=w['room:'+id];show(document.querySelector('#rooms-c [data-room="'+id+'"] img'),w['room:'+id])});
if(SAMPLES.some(function(x,i){return has('sample:'+i)})){window.nmImgs=S.samples.map(function(u,i){return has('sample:'+i)?w['sample:'+i]:u}).filter(Boolean);dispatchEvent(new Event('nmimgs'))}}
mediaReady.then(slots);
var asked=0;
function media(){
var n=++asked;
mediaReady.then(function(){return window.nmApi?get('/api/content?limit=100'):{}}).catch(function(){return {}}).then(function(j){if(n!==asked)return;window.nmAlbums(function(D){
var hidden=M.hidden||[],gone=M.gone||[],swap=M.swap||{};
['photos','videos'].forEach(function(kind){
D[kind]=D[kind].filter(function(a){return !a.extra});
(M.albums||[]).forEach(function(x){if(x.kind===kind&&!D[kind].some(function(a){return a.name===x.name}))D[kind].push({name:x.name,tier:x.tier,items:[]})});
D[kind].forEach(function(a){if(!a.base)a.base=a.items.slice();a.items=a.base.filter(function(u){return hidden.indexOf(file(u))<0});a.cover=''});
(j.items||[]).forEach(function(p){
if((/video/i.test(p.content_type)?'videos':'photos')!==kind||p.locked||!p.media_url)return;
var v=String(p.visibility||'public').toLowerCase(),tier=v==='vip'||v==='vvip'?'VIP':v==='premium'||v==='subscribers'?'Premium':'Regular';
var cat=String(p.category||'').trim().toLowerCase(),a=D[kind].filter(function(x){return x.name.toLowerCase()===cat})[0];
if(!a){var name=p.category||('Latest '+(kind==='videos'?'Videos':'Photos'));a=D[kind].filter(function(x){return x.extra&&x.name===name&&x.tier===tier})[0];
if(!a){a={name:name,tier:tier,items:[],base:[],extra:true};D[kind].unshift(a)}}
a.items.unshift(p.media_url);if(p.thumbnail_url)a.cover=p.thumbnail_url});
D[kind]=D[kind].filter(function(a){return gone.indexOf(kind+':'+a.name)<0});
D[kind].forEach(function(a){var k=kind+':'+a.name;if(has(k))a.cover=swap[k]||null})})})})}
media();

/* ---------- wallet ---------- */
window.nmWallet=function(){
if(!signed())return window.nmAuth('signup');
var d=dialog('Wallet & payments'),body=el('div');d.append(body);
function load(){body.textContent='Loading\u2026';Promise.all([get('/api/member/wallet'),get('/api/member/payment-requests')]).then(function(r){
body.textContent='';setTokens(r[0].token_balance);body.append(el('h3','',r[0].token_balance+' tokens'),btn('Buy tokens',function(){d.close();window.nmCheckout('Tokens')}));
body.append(el('h3','','Payment requests'));if(!r[1].items.length)body.append(el('p','','No requests yet.'));
r[1].items.forEach(function(q){var box=el('div');box.style.cssText='border-top:1px solid #ffffff26;padding:8px 0';
box.append(el('p','',(q.item_title||q.purchase_type)+' \u00b7 '+(q.amount||q.token_cost||'')+' '+(q.currency||'')+' \u00b7 '+String(q.status).replace(/_/g,' ')));
if(q.admin_instructions){var i=el('p','',q.admin_instructions);i.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere';box.append(i)}
if(q.admin_response)box.append(el('p','',q.admin_response));
if(['pending','under_review','awaiting_payment'].indexOf(q.status)>-1){
var f=el('form'),ref=el('input'),file=el('input'),msg=el('p');ref.placeholder='Transaction reference';ref.setAttribute('aria-label','Transaction reference');file.type='file';file.accept='image/*';file.setAttribute('aria-label','Receipt picture');
f.append(ref,file,el('button','','Send proof'));
f.onsubmit=function(e){e.preventDefault();var pic=file.files[0];if(pic&&pic.size>1048576){msg.textContent='Choose a picture smaller than 1 MB.';return}
function send(data){api('/api/member/payment-requests/'+q.id+'/receipt',{transaction_reference:ref.value,receipt_file_url:data}).then(load,function(x){msg.textContent=x.message})}
if(!pic)return send('');var rd=new FileReader();rd.onload=function(){send(rd.result)};rd.readAsDataURL(pic)};
box.append(f,msg);if(q.status!=='awaiting_payment')box.append(btn('Cancel request',function(){api('/api/member/payment-requests/'+q.id+'/cancel').then(load,function(x){msg.textContent=x.message})}))}
body.append(box)});
body.append(el('h3','','Token history'));if(!r[0].transactions.length)body.append(el('p','','No transactions yet.'));
r[0].transactions.forEach(function(t){body.append(el('p','',String(t.created_at).slice(0,10)+' \u00b7 '+(t.description||t.transaction_type)+' \u00b7 '+t.token_amount+' TK'))})
}).catch(function(x){body.textContent=x.message})}
load()};

/* ---------- shop and membership cards: prices come from the server ---------- */
var price={};
function prices(){var root=document.getElementById('root');if(!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;
while((n=w.nextNode())){var k=n.nodeValue.trim();if(k==='$14.99'&&price.premium&&price.premium!==k)n.nodeValue=price.premium;else if(k==='$49.99'&&price.vip&&price.vip!==k)n.nodeValue=price.vip}}
function money(x){return (!x.currency||x.currency==='USD'?'$':x.currency+' ')+x.price}
function pub(p){return fetch(API+p).then(function(r){return r.json()})}
Promise.all([pub('/api/plans'),pub('/api/token-packages')]).then(function(r){
var plans=(r[0].plans||[]).filter(function(p){return Number(p.price)>0}),packs=r[1].packages||[],sec=document.getElementById('buy-c'),list=sec&&sec.querySelector('.bk');
['premium','vip'].forEach(function(k){var m=plans.filter(function(p){return p.name.toLowerCase().indexOf(k)>-1}).sort(function(a,b){return a.price-b.price})[0];if(m)price[k]=money(m)});
var root=document.getElementById('root');if(root){prices();new MutationObserver(prices).observe(root,{childList:true,subtree:true,characterData:true})}
if(!list)return;list.textContent='';
packs.forEach(function(x){var a=el('article');a.append(el('h3','',x.name),el('p','',money(x)),btn('Buy',function(){window.nmCheckout(x.name,true)}));list.append(a)});
sec.hidden=!list.children.length}).catch(function(){});
document.addEventListener('click',function(e){var b=e.target.closest('#root button');if(!b)return;var t=b.textContent.trim().toUpperCase();
var name=t==='SUBSCRIBE NOW'?'Premium':t==='BECOME VIP'?'VIP':t==='START FREE'?'':null;if(name===null)return;
e.preventDefault();e.stopPropagation();
if(!signed())return window.nmAuth('signup');if(name)window.nmCheckout(name);else window.nmGo('home')},true);
})();
