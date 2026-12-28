/* Standalone story reader. Books and episodes come from CMS > E-book Workshop. */
(function(){
var RANK={Regular:1,Premium:2,VIP:3};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(x,fn,c,l){var b=el('button',c,x);b.type='button';b.onclick=fn;if(l)b.setAttribute('aria-label',l);return b}
function signed(){return !!(window.nmHasToken&&window.nmHasToken())}
function load(id){try{return JSON.parse(localStorage.getItem('nmStory:'+id))||{}}catch(e){return{}}}
function keep(){try{localStorage.setItem('nmStory:'+S.book.id,JSON.stringify(S.st))}catch(e){}}
function clean(h){var t=document.createElement('template');t.innerHTML=h||'';t.content.querySelectorAll('script,style,iframe,object,embed,form,link,meta').forEach(function(n){n.remove()});
t.content.querySelectorAll('*').forEach(function(n){[].slice.call(n.attributes).forEach(function(a){if(/^on/i.test(a.name)||/^\s*javascript:/i.test(a.value))n.removeAttribute(a.name)})});return t.content}
var root=el('div');root.id='story';root.hidden=true;root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');document.body.appendChild(root);
root.addEventListener('click',function(e){e.stopPropagation()});
var S=null,pushed=false;
function hide(){root.hidden=true;root.textContent='';S=null;document.documentElement.style.overflow=''}
function close(){if(pushed){pushed=false;history.back()}else{history.replaceState(null,'',location.pathname+location.search)}hide()}
addEventListener('popstate',function(){if(!root.hidden){pushed=false;hide()}});
addEventListener('keydown',function(e){if(e.key==='Escape'&&!root.hidden)close()});
function toast(x){var t=el('div','st-toast',x);t.setAttribute('role','status');root.appendChild(t);setTimeout(function(){t.remove()},2200)}
function upgrade(){var seen=signed();close();setTimeout(function(){var l=document.getElementById('lib');if(l)l.hidden=true;if(!seen)window.nmAuth('signup');else window.nmGo('plans')},60)}
function count(b){var c=b.chapters;return +b.eps||(Array.isArray(c)?Math.max.apply(null,[0].concat(c.map(function(h){return +h.ep||1}))):+c||0)}
function episodes(chapters,total){
var list=[],n=total||0,i;(chapters||[]).forEach(function(c){n=Math.max(n,+c.ep||1)});
for(i=1;i<=n;i++){var mine=(chapters||[]).filter(function(c){return (+c.ep||1)===i&&c.status!=='draft'});
list.push({n:i,title:mine[0]&&mine[0].title||'',banner:mine[0]&&mine[0].banner||'',chapters:mine,soon:!!chapters&&!mine.length})}
return list}
window.nmRead=function(b){
var shelf=window.nmShelf||{books:[]},full=(shelf.books||[]).filter(function(x){return String(x.id)===String(b.id)})[0]||{};
var book={};[full,b].forEach(function(o){for(var k in o)if(o[k]!=null&&o[k]!=='')book[k]=o[k]});
var allowed=signed()&&(RANK[book.tier]||3)<=window.nmRank;
S={book:book,allowed:allowed,eps:allowed?[]:episodes(null,count(book)),st:load(book.id),at:0,open:false};
if(root.hidden){history.pushState({nmStory:book.id},'','#story='+encodeURIComponent(book.id));pushed=true}
root.hidden=false;root.scrollTop=0;document.documentElement.style.overflow='hidden';draw(allowed?'Loading\u2026':'');
if(!allowed)return;
var mine=S;window.nmApi('/api/books/'+encodeURIComponent(book.id),0,'GET').then(function(j){if(S!==mine)return;
S.eps=episodes(j.chapters||[],count(book));S.st.reached=Math.min(S.st.reached||0,Math.max(S.eps.length-1,0));S.at=Math.min(S.st.cur||0,S.st.reached);draw('')},function(x){if(S===mine)draw(x.message)})};
function can(i){return S.allowed&&i<=(S.st.reached||0)&&S.eps[i]&&!S.eps[i].soon}
function go(i){if(!S.allowed)return upgrade();if(!S.eps[i]||S.eps[i].soon)return toast('This episode is coming soon.');if(i>(S.st.reached||0)+1)return toast('Finish the earlier episode first.');
S.at=i;S.st.cur=i;S.st.reached=Math.max(S.st.reached||0,i);keep();S.open=false;draw('');root.scrollTop=0;var t=root.querySelector('.st-read');if(t)t.scrollTop=0}
function mark(k,label){S.st[k]=!S.st[k];keep();toast(S.st[k]?label:'Removed');draw('');}
function item(e,i){
var on=S.allowed&&i===S.at,ok=can(i),b=btn('',function(){if(ok)go(i);else if(!S.allowed)upgrade();else toast(e.soon?'This episode is coming soon.':'Press Next Episode to unlock it.')},'st-ep'+(on?' on':'')+(ok?'':' locked'));
var t=el('span','t');t.append(el('b','','Episode '+e.n),el('i',e.title||e.soon?'':'same',e.soon?'Coming soon':e.title||'Episode '+e.n));
b.append(el('span','ic',on?'\u25B6':ok?String(e.n):'\uD83D\uDD12'),el('span','num',String(e.n)),t);
if(S.book.tier&&S.book.tier!=='Regular')b.append(el('span','badge '+S.book.tier.toLowerCase(),'\u265B MEMBERS ONLY'));
b.append(el('span','state',ok&&i<(S.st.reached||0)?'\u2713':ok?'\u203A':'\uD83D\uDD12'));return b}
function card(e,i){var on=S.allowed&&i===S.at,ok=can(i),b=btn('',function(){if(ok)go(i);else if(!S.allowed)upgrade();else toast(e.soon?'This episode is coming soon.':'Press Next Episode to unlock it.')},'st-card'+(on?' on':'')+(ok?'':' locked'));
var pic=e.banner||S.book.cover;if(pic){var m=el('img');m.alt='';m.loading='lazy';m.src=pic;b.append(m)}
var t=el('span','t');t.append(el('b','','Episode '+e.n),el('i','',e.soon?'Coming soon':e.title));b.append(t,el('span','state',ok?'\u2713':'\uD83D\uDD12'));return b}
function draw(message){
var b=S.book,n=S.eps.length,cur=S.eps[S.at],pct=n&&S.allowed?Math.round((S.at+1)/n*100):0;
var scroll=root.scrollTop;root.textContent='';
var top=el('header','st-top'),brand=el('div','st-brand'),name=el('div','st-name'),acts=el('div','st-acts');
brand.append(el('b','notranslate','Natural Meli'),el('small','','Stories for the soul'));
var h=el('h1');h.append(el('span','',b.title),btn(S.st.fav?'\u2665':'\u2661',function(){mark('fav','Added to favourites')},'heart','Favourite'));
var prog=el('div','st-prog');if(n){var bar=el('span','bar'),fill=el('i');fill.style.width=pct+'%';bar.append(fill);prog.append(el('small','',(S.allowed?'Episode '+(S.at+1)+' of '+n:n+' episodes')),bar,el('small','pct',S.allowed?pct+'%':''))}
name.append(h,prog);
var save=btn('',function(){mark('saved','Saved on this device')},'act save'+(S.st.saved?' on':''),'Save');save.append(el('span','i','\uD83D\uDD16\uFE0E'),el('span','l',S.st.saved?'Saved':'Save'));
var fav=btn('',function(){mark('fav','Added to favourites')},'act fav'+(S.st.fav?' on':''),'Favourite');fav.append(el('span','i',S.st.fav?'\u2665':'\u2661'),el('span','l','Favorite'));
var more=btn('',function(){menu.hidden=!menu.hidden},'act more','More');more.append(el('span','i','\u2022\u2022\u2022'),el('span','l','More'));
var menu=el('div','st-menu');menu.hidden=true;
function size(d){var v=Math.min(26,Math.max(15,(+localStorage.getItem('nmStorySize')||18)+d));try{localStorage.setItem('nmStorySize',v)}catch(e){}root.style.setProperty('--size',v+'px')}
menu.append(btn('Bigger text',function(){size(2)}),btn('Smaller text',function(){size(-2)}),btn('Membership',upgrade),btn('Close story',close));
acts.append(save,fav,more,menu);
top.append(btn('\u2039',close,'st-back','Back'),brand,name,acts);
var main=el('main','st-read');
main.append(el('div','orn','\u2766'));
if(!S.allowed){
main.append(el('div','label','TEASER'));
var tx=el('div','st-text');String(b.teaser||b.hook||'This story is for members.').split(/\n{2,}/).forEach(function(p){tx.append(el('p','',p))});main.append(tx,el('div','orn heart2','\u2665'));
var u=btn(signed()?'Unlock all episodes \u2192':'Join to read \u2192',upgrade,'st-next');var nav=el('div','st-nav');nav.append(u);main.append(nav,el('p','st-hint','\uD83D\uDD12 '+(b.tier||'Members')+' story'));
}else if(message){main.append(el('p','st-wait',message))}
else if(!cur){main.append(el('p','st-wait','Episodes are coming soon.'))}
else{
main.append(el('h2','','Episode '+cur.n+(cur.title?': '+cur.title:'')));if(b.quote||b.hook)main.append(el('p','sub',b.quote||b.hook));
var text=el('div','st-text');cur.chapters.forEach(function(c,i){if(i)text.append(el('h3','',c.title));text.append(clean(c.html))});
if(cur.soon)text.append(el('p','','This episode is coming soon.'));main.append(text,el('div','orn heart2','\u2665'));
var nv=el('div','st-nav'),prev=btn('\u2039  Previous',function(){go(S.at-1)},'st-prev');prev.hidden=S.at===0;nv.append(prev);
var nx=S.eps[S.at+1];if(nx){var nb=btn(nx.soon?'Next episode coming soon':'Next Episode \u2192',function(){go(S.at+1)},'st-next');nb.disabled=nx.soon;nv.append(nb);
main.append(nv,el('p','st-hint',nx.soon?'':S.at+1>(S.st.reached||0)?'\uD83D\uDD13 Unlocks Episode '+nx.n:'Unlock deeper stories \u265B'))}
else{main.append(nv,el('p','st-hint','You have reached the latest episode.'))}}
var side=el('aside','st-side'+(S.open?' open':''));
var sh=btn('',function(){S.open=!S.open;side.classList.toggle('open',S.open)},'st-shead');sh.append(el('b','','Episodes'),el('small','',n?n+' Episodes':''),el('span','chev','\u2304'));
var ul=el('div','st-list');S.eps.forEach(function(e,i){ul.append(item(e,i))});side.append(sh,ul);
if(!S.allowed)side.append(btn('\u265B Unlock all episodes',upgrade,'st-all'));
var strip=el('nav','st-journey');strip.setAttribute('aria-label','Episode journey');
var row=el('div','row');S.eps.forEach(function(e,i){row.append(card(e,i))});
function slide(d){row.scrollBy({left:d*row.clientWidth*.8,behavior:'smooth'})}
var wrap=el('div','wrap');wrap.append(btn('\u2039',function(){slide(-1)},'arr','Earlier episodes'),row,btn('\u203A',function(){slide(1)},'arr','Later episodes'));
strip.append(el('div','label','EPISODE JOURNEY'),wrap);strip.hidden=!n;
var foot=el('footer','st-foot');foot.append(el('span','','\uD83D\uDD12 Exclusive episodes require membership.'),btn('View Membership \u2197',upgrade));
var body=el('div','st-body');body.append(main,side);if(!n)side.hidden=true;
root.append(top,body,strip,foot);root.style.setProperty('--size',(+localStorage.getItem('nmStorySize')||18)+'px');root.scrollTop=scroll;
var on=row.querySelector('.on');if(on)row.scrollLeft=on.offsetLeft-row.offsetLeft-(row.clientWidth-on.offsetWidth)/2}
/* a shared link to a story opens it once the books have loaded */
var wanted=/^#story=(.+)$/.exec(location.hash);
if(wanted){var tries=0,t=setInterval(function(){var f=window.nmShelf&&window.nmShelf.books.filter(function(x){return String(x.id)===decodeURIComponent(wanted[1])})[0];
if(f&&(signed()||tries>8)){clearInterval(t);history.replaceState(null,'',location.pathname+location.search);window.nmRead(f)}else if(++tries>40)clearInterval(t)},250)}
})();
