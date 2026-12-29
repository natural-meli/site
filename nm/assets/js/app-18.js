
(function(){
var h=document.getElementById('yw'),d=h.querySelector('[data-v=down]'),icon=d.innerHTML;
function count(){d.innerHTML=icon+' '+nmFmt(d.getAttribute('aria-pressed')==='true'?1:0)}
h.addEventListener('click',count);count();
var r=document.getElementById('live-c'),ACC=1,PLANS={1:'Open to everyone',2:'Premium and VIP',3:'VIP only'};
var bar=document.createElement('div');bar.id='dbar';bar.innerHTML='<button type="button" aria-haspopup="dialog" aria-expanded="false"><span>&#127916; Natural Meli Drama Series</span><b aria-hidden="true">&#9650;</b></button>';r.append(bar);
var btn=bar.querySelector('button');
addEventListener('nmplan',function(){ACC=window.nmRank;if(window.nmShut)window.nmShut()});
var sh=document.createElement('div');sh.id='dsheet';sh.hidden=true;sh.innerHTML='<div class="pane" role="dialog" aria-modal="true" aria-labelledby="ds-h"><div class="hd"><button type="button" class="bk" aria-label="Back to all series">&#8592;</button><h2 id="ds-h"></h2><button type="button" class="x" aria-label="Close">&#10005;</button></div><div class="body"></div></div>';r.append(sh);
var head=sh.querySelector('h2'),body=sh.querySelector('.body'),bk=sh.querySelector('.bk');
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function hm(d){return d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23'})}
var LABEL={1:'Regular',2:'Premium & VIP',3:'VIP'};
function lock(open){return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="'+(open?'M8 11V7a4 4 0 0 1 7.5-2':'M8 11V7a4 4 0 0 1 8 0v4')+'"/></svg>'}
function zone(d){var p=new Intl.DateTimeFormat('en-US',{timeZoneName:'short'}).formatToParts(d).filter(function(x){return x.type==='timeZoneName'})[0];return p?p.value:''}
function date(d){return d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}
function eps(title){return nmALL.filter(function(e){return e.drama===title})}
function home(){
head.textContent='Natural Meli Drama Series';bk.hidden=true;body.replaceChildren();
nmShows.forEach(function(d){var row=el('div','show'),ok=d.need<=ACC,b=el('button','go',LABEL[d.need]);b.type='button';b.insertAdjacentHTML('beforeend',lock(ok));b.setAttribute('aria-label',d.title+', '+LABEL[d.need]+(ok?', unlocked':', locked'));b.onclick=function(){detail(d)};row.append(el('strong','',d.title),b);body.append(row)});
body.scrollTop=0}
function detail(d){
var list=eps(d.title),now=Date.now(),next=list.filter(function(e){return e.at.getTime()+18e5>now})[0],ref=(next||list[list.length-1]).at,end=new Date(ref.getTime()+18e5),locked=d.need>ACC;
head.textContent=d.title;bk.hidden=false;body.replaceChildren();
body.append(el('span','plan',(locked?'\uD83D\uDD12 ':'')+PLANS[d.need]),el('p','ds-tag',d.tag),el('p','',d.about),el('p','line',d.line));
var t=el('div','when'),days=[0,1,2].map(function(k){return new Date(nmNight(k)+d.slot*36e5).toLocaleDateString('en-US',{weekday:'long'})});
t.append(el('small','','SHOW TIME'),el('strong','','Tuesday, Thursday and Sunday'),el('strong','',(20+d.slot)+':00 to '+(20+d.slot)+':30 GMT'),el('small','','YOUR LOCAL TIME'),el('strong','',days[0]+', '+days[1]+' and '+days[2]),el('strong','',hm(ref)+' to '+hm(end)+' '+zone(ref)),el('span','',next?'Next: Episode '+next.n+', '+date(next.at)+' at '+hm(next.at):'This series has ended.'));body.append(t);
if(locked){var u=el('button','go unlock','Unlock with '+(d.need===3?'VIP':'Premium'));u.type='button';u.onclick=function(){if(window.nmHasToken&&window.nmHasToken())return window.nmCheckout('');shut();window.nmGo('plans')};body.append(u)}
body.append(el('h3','',list.length+' Episodes'));
var ol=el('ol',locked?'locked':'');list.forEach(function(e){var li=el('li'),p=el('p','',locked?'Subscribe to read what happens in this episode.':e.text);if(locked)p.setAttribute('aria-hidden','true');li.append(el('strong','',e.n+'. '+e.name),el('small','',date(e.at)+', '+hm(e.at)),p);ol.append(li)});body.append(ol);
body.scrollTop=0;bk.focus()}
var was='';
function show(){was=document.documentElement.style.overflow;home();sh.hidden=false;btn.setAttribute('aria-expanded','true');document.documentElement.style.overflow='hidden';sh.querySelector('.x').focus()}
function shut(){if(sh.hidden)return;sh.hidden=true;btn.setAttribute('aria-expanded','false');document.documentElement.style.overflow=was}
window.nmShut=shut;btn.addEventListener('click',show);bk.onclick=home;sh.querySelector('.x').onclick=shut;
sh.addEventListener('click',function(e){if(e.target===sh)shut()});
addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
document.getElementById('nm').addEventListener('click',shut);
})();
