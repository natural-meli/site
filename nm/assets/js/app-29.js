
(function(){
function get(k){try{return window.nmStore.getItem(k)||''}catch(e){return''}}
function put(k,v){try{window.nmStore.setItem(k,v)}catch(e){}}
var PLAN=document.getElementById('dash').dataset.plan,passed={};
var NEED={velvet:1,members:2,noir:3,mirage:3,after:3,vault:3},TIER=[,'Regular','Premium','VIP'],COL=[,'#b266c9','#b266c9','#b266c9'],HAVE=TIER.indexOf(PLAN);
function lock(open){return '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="'+(open?'M8 11V7a4 4 0 0 1 7.5-2':'M8 11V7a4 4 0 0 1 8 0v4')+'"/></svg>'}
var COVER={"members": (window.nmThemeUri+'/assets/img/img-71fa4376.jpg'), "velvet": (window.nmThemeUri+'/assets/img/img-72afefcd.jpg'), "noir": (window.nmThemeUri+'/assets/img/img-c65d40c6.jpg'), "mirage": (window.nmThemeUri+'/assets/img/img-71fa4376.jpg'), "after": (window.nmThemeUri+'/assets/img/img-00688648.jpg'), "vault": (window.nmThemeUri+'/assets/img/img-04be7660.jpg')};
var R=[
{id:'velvet',c:'#f2a97e',i:'\u2726',n:'Chat & Chill',s:'Public room',d:'Write to the creator. Everyone can read it.',a:'Free for members',rule:'Open to every member. Say hello and keep it respectful.',ph:'Add to the conversation\u2026',q:['Hello \u{1F44B}','\u{1F496}','\u{1F525}']},
{id:'members',c:'#b266c9',i:'\u2726',n:'Members Night',s:'Premium and VIP',d:'Premium and VIP room.',a:'',rule:'Premium and VIP members chat together.',ph:'Join the conversation\u2026',q:['\u{1F44B}','\u{1F496}','\u{1F525}']},
{id:'noir',c:'#b69cff',i:'\u265B',n:'Noir Suite',s:'Private, one to one',d:'A closed conversation with the creator.',a:'Private',rule:'Only you and the creator see this chat.',ph:'Write privately\u2026',q:['I would like to book a private session']},
{id:'mirage',c:'#5fe0d2',i:'\u2727',n:'VIP Lounge',s:'Live lounge',d:'VIP live show and lounge chat.',a:'',temp:1,rule:'Members chat together. Messages disappear when you leave.',ph:'Join the show chat\u2026',q:['\u{1F44F}','\u{1F389}']},
{id:'after',c:'#ff6f91',i:'\u263E',n:'After Hours',s:'One to one requests',d:'Ask for custom content and locked videos.',a:'',rule:'One to one: only you and the creator. Ask for the content you want.',ph:'Describe your custom request\u2026',q:['Custom request: ']},
{id:'vault',c:'#e8c28a',i:'\u2B21',n:'VIP Hour',s:'Live chat',d:'VIP live show with tips and private chat.',a:'VIP members only',vip:1,rule:'VIP members see each other\u2019s messages.',ph:'Share with the club\u2026',q:[]}];
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function tokens(){return +get('nmTokens')||0}
function paintT(){document.querySelectorAll('.tk').forEach(function(t){t.textContent=tokens()+' tokens'})}
window.nmRoomCovers=COVER;window.nmRoomDefaults=Object.assign({},COVER);
var sec=el('section','col');sec.id='rooms-c';sec.innerHTML='<div class="w"><div class="top"><h2>Rooms</h2></div><p class="hint">Swipe or drag to explore the rooms</p><div class="doors"></div><div class="dots" aria-hidden="true"></div></div>';
document.getElementById('videos-c').after(sec);
var track=sec.querySelector('.doors'),dots=sec.querySelector('.dots'),sx=null,sl=0,moved=false;
R.forEach(function(){dots.appendChild(el('i'))});
function mark(){var max=track.scrollWidth-track.clientWidth,n=max>0?Math.round(track.scrollLeft/max*(R.length-1)):0;[].forEach.call(dots.children,function(d,k){d.className=k===n?'on':''})}
track.addEventListener('scroll',mark,{passive:true});
track.addEventListener('pointerdown',function(e){moved=false;if(e.pointerType==='mouse'&&e.button===0){sx=e.clientX;sl=track.scrollLeft}});
addEventListener('pointermove',function(e){if(sx===null)return;var dx=e.clientX-sx;if(Math.abs(dx)>6){moved=true;track.classList.add('drag');track.scrollLeft=sl-dx}});
addEventListener('pointerup',function(){sx=null;track.classList.remove('drag')});
track.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
function doors(){R.forEach(function(r){if(r.u)r.u.innerHTML=lock(HAVE>=r.need)+(r.need===1?'Public':TIER[r.need])})}
var room=el('div');room.id='room';room.hidden=true;document.body.appendChild(room);
R.forEach(function(r){r.need=NEED[r.id];r.c=COL[r.need];var b=el('button','door');b.type='button';b.dataset.room=r.id;b.style.setProperty('--c',r.c);var im=el('img');im.src=COVER[r.id];im.alt='';im.draggable=false;var u=el('u');r.u=u;var t=el('span');t.append(el('b','notranslate',r.n),el('small','',r.s));b.append(im,u,t);b.onclick=function(){if(get('nmSession')!=='1')return window.nmAuth('login');open(r)};sec.querySelector('.doors').appendChild(b)});
function open(r){
room.style.setProperty('--c',r.c);delete room.dataset.room;room.innerHTML='';room.hidden=false;
var h=el('header'),back=el('button','','\u2039'),t=el('div');back.setAttribute('aria-label','Back to rooms');back.onclick=function(){room.hidden=true;};
t.append(el('b','notranslate',r.i+' '+r.n),el('small','',r.s));h.append(back,t);room.append(h);
if(HAVE>=r.need&&r.id!=='noir'&&r.id!=='after'){var st=el('div','stage');st.style.backgroundImage='linear-gradient(#0b0710aa,#0b0710aa),url('+COVER[r.id]+')';st.append(el('span','off','OFFLINE'),el('b','','No live show right now.'));
var bar=el('div','acts'),like=el('button','','\u2661 0');like.setAttribute('aria-label','Like');like.onclick=function(){var on=like.classList.toggle('on');like.textContent=on?'\u2665 1':'\u2661 0'};bar.append(like);
['Send tip','Send a gift','Private'].forEach(function(x){var b=el('button','',x);b.onclick=function(){say('Coming soon')};bar.append(b)});room.append(st,bar)}
room.append(el('div','rule',r.rule));
var log=el('div','log'),foot=el('div','foot');room.append(log,foot);paintT();
function gate(text,label,fn){log.append(el('div','empty',text));var b=el('button','go',label);b.onclick=fn;foot.append(b)}
if(HAVE<r.need)return gate(r.n+' is for '+TIER[r.need]+(r.need===2?' and VIP':'')+' members.','See plans',function(){room.hidden=true;window.nmGo('plans')});
var q=el('div','quick'),f=el('form'),i=el('input'),s=el('button','go','Send');i.placeholder=r.ph;i.maxLength=240;i.setAttribute('aria-label',r.ph);
log.append(el('div','empty','Connecting\u2026'));
r.q.forEach(function(x){var b=el('button','',x);b.type='button';b.onclick=function(){i.value=x;i.focus()};q.append(b)});
f.append(i,s);foot.append(q,f);
var priv=function(){open(R.filter(function(x){return x.id==='noir'})[0])};
nmDress(room,r,say,priv);window.nmConnect(room,r,say,priv);
}
function say(x){var m=document.getElementById('nm-msg');m.textContent=x;setTimeout(function(){m.textContent=''},3000)}
function spend(n){if(tokens()<n){say('You need '+(n-tokens())+' more tokens. Buying tokens is coming soon.');return false}put('nmTokens',tokens()-n);paintT();return true}
doors();paintT();mark();addEventListener('nmsession',function(){room.hidden=true;passed={};doors();paintT()});addEventListener('nmplan',function(){HAVE=window.nmRank;room.hidden=true;doors();paintT()});
function before(box,sel,b){box.insertBefore(b,box.querySelector(sel))}
var n=el('button','','Rooms');n.type='button';n.dataset.go='rooms';before(document.querySelector('#nm nav'),'[data-go=stories]',n);
var bn=document.getElementById('bnav'),x=el('button');x.type='button';x.dataset.to='rooms';x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V8a7 7 0 0 1 14 0v13M3 21h18M15 13v1"/></svg>Rooms';x.onclick=function(){n.click()};before(bn,'[data-to=stories]',x);
var menu=document.querySelector('#dash-menu>div'),mb=el('button','','Rooms');mb.type='button';mb.onclick=function(){document.getElementById('dash-menu').classList.remove('open');window.nmGo('rooms')};
menu.insertBefore(mb,[].filter.call(menu.children,function(c){return c.textContent==='Stories'})[0]||null);
})();
