
(function(){
var r=document.getElementById('live-c'),pin=r.querySelector('.pin'),chat=pin.querySelector('.chat'),msgs=chat.querySelector('.msgs'),nm=document.getElementById('nm');
function mk(h){var d=document.createElement('div');d.innerHTML=h;return d.firstElementChild}
var head=mk('<div id="yw" style="--pc:#a855f7"><h1>Watch <span class="lv-red">Live</span></h1><strong class="ep-t"></strong><p></p><div class="acts"><span class="av" aria-hidden="true">&#11088;</span><span class="plan">Regular</span><button type="button" data-v="home" aria-label="Home"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/></svg></button><button type="button" data-v="up" aria-label="Like">&#128077;</button><button type="button" data-v="down" aria-label="Dislike">&#128078;</button><button type="button" data-v="bell" aria-label="Remind me 15 and 5 minutes before the show" aria-pressed="false">&#128276;</button></div></div>');
var peek=mk('<div id="peek"><button type="button" aria-expanded="false"><strong></strong><span></span></button></div>');
pin.after(head,peek,chat);
chat.classList.add('sheet');chat.setAttribute('aria-label','Comments');
chat.querySelector('.hd').innerHTML='<strong>Comments</strong><span class="eye who" hidden></span><button type="button" class="x" aria-label="Close comments">&#10005;</button>';
chat.querySelector('.hd').after(mk('<div class="tabs"><button type="button" data-s="top" aria-pressed="true">Top</button><button type="button" data-s="new" aria-pressed="false">Newest</button></div>'));
function sync(){var t=r.querySelector('.now-t').textContent;head.querySelector('.ep-t').textContent='Natural Meli \u00b7 '+t;head.querySelector('p').textContent=r.querySelector('.now-d').textContent;
var list=[];try{list=JSON.parse(window.nmStore.getItem('nmChat'))||[]}catch(e){}
list=list.filter(function(m){return Date.now()-m.at<1728e5}).reverse().sort(function(a,b){return(b.l||0)-(a.l||0)});
peek.querySelector('strong').textContent='Comments '+list.length;
peek.querySelector('span').textContent=list.length?list[0].n+': '+list[0].t:'No comments yet. Tap to open.'}
new MutationObserver(sync).observe(msgs,{childList:true});
new MutationObserver(sync).observe(r.querySelector('.now-t'),{childList:true});
function place(){var h=nm.offsetHeight;r.style.setProperty('--nmh',h+'px');r.style.setProperty('--cbt',h+pin.offsetHeight+'px');
if(chat.classList.contains('open')){var v=window.visualViewport;var t=pin.getBoundingClientRect().bottom;
if(innerWidth>=900)t=Math.min(t,innerHeight-420);
chat.style.top=Math.max(0,t)+'px';chat.style.bottom=(v?Math.max(0,innerHeight-v.height-v.offsetTop):0)+'px'}}
function toggle(on){if(on===chat.classList.contains('open'))return;chat.classList.toggle('open',on);document.documentElement.style.overflow=on?'hidden':'';peek.firstChild.setAttribute('aria-expanded',on);place()}
peek.onclick=function(){toggle(true)};
window.nmCommentsOpen=function(){return chat.classList.contains('open')};window.nmCommentsClose=function(){toggle(false)};
chat.querySelector('.x').onclick=function(){toggle(false)};
nm.addEventListener('click',function(){toggle(false);setTimeout(place,0)});
addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false)});
chat.querySelector('.tabs').onclick=function(e){var b=e.target.closest('button');if(!b)return;window.nmSort=b.dataset.s;this.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});dispatchEvent(new Event('nmsort'));msgs.scrollTop=0};
var vote='';try{vote=window.nmStore.getItem('nmVote')||''}catch(e){}
function paint(){head.querySelectorAll('[data-v=up],[data-v=down]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===vote)})}
head.onclick=function(e){var b=e.target.closest('button');if(!b)return;var v=b.dataset.v;if(v==='home'){window.nmGo('home');return}if(v==='bell')return;vote=vote===v?'':v;try{window.nmStore.setItem('nmVote',vote)}catch(x){}paint()};
addEventListener('resize',place);if(window.visualViewport)visualViewport.addEventListener('resize',place);
if(window.ResizeObserver){var o=new ResizeObserver(place);o.observe(nm);o.observe(pin)}
paint();sync();place();
})();
