(function(){
var R='.dsh-g3,.dsh-g2,.vd-g3,.vd-g2,.pd-g3,.pd-g2,#roomTrack',busy;
function deco(){busy=0;var H=document.documentElement;if(H.dataset.plan&&H.dataset.mode!=='night')H.dataset.mode='night';var app=document.getElementById('app');if(!app)return;
 app.querySelectorAll(R).forEach(function(r){r.classList.add('lux-row','snap-x');if(/g2|roomTrack/.test(r.className+r.id))r.classList.add('lux-wide')});
 var s=app.querySelector('.stc-all');if(s)s.parentElement.classList.add('lux-row','snap-x');
 app.querySelectorAll('.ban').forEach(function(b){var a=b.parentElement;if(a.tagName!=='A'||a.classList.contains('lux-ad')||!b.querySelector('img'))return;a.classList.add('lux-ad');
  a.insertAdjacentHTML('beforeend','<span class="absolute top-3 right-3 z-10 bg-black/65 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full">AD</span>');
  b.lastElementChild.insertAdjacentHTML('beforeend','<span class="inline-block mt-3 rounded-full px-6 py-3 font-bold text-white" style="background:linear-gradient(90deg,var(--b),var(--c))">Join Now</span>')});
 // keep the bottom navigation on standalone pages
 if(document.documentElement.classList.contains('nm-standalone')&&!document.documentElement.classList.contains('nm-chatpage')&&!app.querySelector('.nav')&&typeof me==='function'&&me())app.insertAdjacentHTML('beforeend',navBar(me()));
 if(!document.querySelector('.ovl')&&/^#\/(photo|video|book|plan)\//.test(location.hash)&&!pending)history.replaceState(history.state,'',location.pathname+location.search);
 if(pending){var el=find(pending);if(el){pending='';el.click()}}
}
new MutationObserver(function(){if(!busy){busy=1;requestAnimationFrame(deco)}}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['data-mode','data-plan']});
function slug(t){return String(t||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function link(e){var d=e.dataset;if(d.act==='story')return'#/book/'+slug(e.getAttribute('aria-label'));if(d.act==='item')return'#/'+(e.closest('.dsh-card,.vd-g2,.pd-g2')?'video':'photo')+'/'+encodeURIComponent(d.id);if(d.act==='rankbuy')return'#/plan/'+d.rank;return''}
var pending=/^#\/(photo|video|book|plan)\//.test(location.hash)?location.hash:'';
function find(h){return[].find.call(document.querySelectorAll('#app [data-act]'),function(e){return link(e)===h})}
// drag to slide with a mouse (touch swipes natively); a drag never opens a card
var row,x,left,moved;
addEventListener('pointerdown',function(e){moved=false;if(e.pointerType!=='mouse')return;row=e.target.closest('.lux-row');if(row){x=e.clientX;left=row.scrollLeft}},true);
addEventListener('pointermove',function(e){if(!row)return;var d=e.clientX-x;if(Math.abs(d)>6){moved=true;row.classList.add('lux-drag')}if(moved)row.scrollLeft=left-d},true);
addEventListener('pointerup',function(){if(row)row.classList.remove('lux-drag');row=null},true);
addEventListener('click',function(e){
 if(moved){moved=false;e.preventDefault();e.stopPropagation();return}
 if(e.target.closest('.nav')){document.querySelectorAll('.ovl').forEach(function(o){o.remove()})}
 var t=e.target.closest('.dsh-tabs button');
 if(t){var tier=t.dataset.t,h=document.documentElement;if((h.dataset.lux||h.dataset.plan||'free')!==tier){h.dataset.lux=tier;e.preventDefault();e.stopPropagation();return}}
 var c=e.target.closest('#app [data-act]'),u=c&&link(c);
 if(u&&location.hash!==u)history.pushState(Object.assign({},history.state,{lux:1}),'',u);
},true);
addEventListener('popstate',function(){if(!location.hash.startsWith('#/'))document.querySelectorAll('.ovl').forEach(function(o){o.remove()})});
})();
