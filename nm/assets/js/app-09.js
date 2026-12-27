
(function(){
/* Add your own files to photos:[] and videos:[] for each collection (file names or links). */
var P=['Doggy Style Solo','POV Intimate Moments','Bedroom Roleplay Clips','Shower or Wet Content','Custom Request Style Demos','VIP Private / Early Access Drops','Slow Tease & Strip'];
var T=['Premium','Premium','Regular','Premium','VIP','VIP','Regular'];
function mk(n,t){return n.map(function(x,i){return{name:x,tier:t[i],items:[]}})}
/* Put your files or stories in items:[] */
var D={photos:mk(['Doggy Pose Sets','POV / Close-Up Body Details','Mirror & Selfie Series','Lingerie Collections','Lifestyle','Bedroom Morning Glow','Natural Curves Tease','Outfit Transitions','VIP Exclusive Angles','Bathroom Exclusive'],['Premium','Premium','Regular','Premium','Regular','Regular','Premium','Regular','VIP','VIP']),
videos:mk(P,T),
stories:mk(['Slow Burn','Forbidden Flirt','Billionaire','Dark Romance','Midnight Romance','Teasing & Banter','Secret Crush','Enemies to Lovers','Office Romance','Masquerade'],['Regular','Premium','VIP','VIP','Regular','Premium','Regular','VIP','Premium','VIP'])};
var TT={photos:'Photo Collections',videos:'Video Collections',stories:'Story Categories'};
var IC={photos:'<svg viewBox="0 0 24 24"><rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12M3 18l4-4 3 3 2-2 5 5"/></svg>',videos:'<svg viewBox="0 0 24 24"><rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12M8 11l5 3-5 3z"/></svg>',stories:'<svg viewBox="0 0 24 24"><path d="M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1zm0 0v14"/></svg>'};
(function(G){Object.keys(G).forEach(function(t){var a=D.photos.filter(function(x){return x.tier===t});G[t].forEach(function(f,i){if(a.length)a[i%a.length].items.push(window.nmThemeUri+'/assets/img/'+f)})})})({"Regular": ["app-free-07.webp", "app-free-08.webp", "app-free-09.webp", "app-free-10.webp", "app-free-11.webp", "app-free-12.webp", "app-free-13.webp", "app-free-14.webp", "app-public-01.webp", "app-public-02.webp", "app-public-03.webp", "app-public-04.webp", "app-public-05.webp", "app-public-06.webp"], "Premium": ["app-premium-15-blurred.webp", "app-premium-16-blurred.webp", "app-premium-17-blurred.webp"], "VIP": ["app-vip-18-blurred.webp", "app-vip-19-blurred.webp", "app-vip-20-blurred.webp"]});
window.nmDefaultAlbums=JSON.parse(JSON.stringify(D));
var ACCESS=1; /* 1 = Regular, 2 = Premium, 3 = VIP */
var RANK={Regular:1,Premium:2,VIP:3},view='Regular';
function lockIcon(open){return '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="'+(open?'M8 11V7a4 4 0 0 1 7.5-2':'M8 11V7a4 4 0 0 1 8 0v4')+'"/></svg>'}
var sample=[],lib=document.getElementById('lib'),grid=lib.querySelector('.grid'),title=lib.querySelector('h2'),big=document.getElementById('big'),back=null;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function card(src,label,tag,fn,kind){var b=el('button','card');if(D.photos.some(function(c){return c.tier===tag}))b.dataset.tier=tag;if(kind){var q=el('u');q.innerHTML=IC[kind];b.append(q)}b.type='button';var locked=RANK[tag]>ACCESS;if(locked){b.classList.add('lock');var lk=el('s');lk.innerHTML=lockIcon(false)+'<span>'+tag+' only</span>';b.append(lk);b.setAttribute('aria-label',label+', locked')}if(src){var m=el('img');m.loading='lazy';m.decoding='async';m.src=src;m.alt=label;b.append(m)}b.append(el('b','',label));if(tag)b.append(el('i','',tag));b.onclick=locked?function(){shut();window.nmGo('plans')}:fn;return b}
function cover(c,k,i){if(c.cover===null)return'';if(c.cover)return c.cover;if(k==='photos'&&c.items[0])return c.items[0];return sample[i%(sample.length||1)]||''}
function show(t){delete lib.dataset.tier;delete lib.dataset.mode;title.textContent=t;grid.replaceChildren();lib.hidden=false;lib.scrollTop=0;document.documentElement.style.overflow='hidden'}
function shut(){lib.hidden=true;big.hidden=true;document.documentElement.style.overflow=''}
function ordered(k,f){return D[k].map(function(c,i){return[c,i]}).sort(function(a,b){return(b[0].tier===f)-(a[0].tier===f)||a[1]-b[1]})}
function all(k){show(TT[k]);if(k!=='stories')lib.dataset.mode='all';lib.dataset.tier=view;back=null;ordered(k,view).forEach(function(p){var c=p[0],i=p[1];if(k!=='stories'){grid.append(tile(c,k,i,function(){all(k)}));return}grid.append(card(cover(c,k,i),c.name,c.tier,function(){one(c,k,i,function(){all(k)})},k))})}
function one(c,k,i,prev){
show(c.name);lib.dataset.tier=c.tier;if(k==='photos')lib.dataset.mode='one';back=prev||null;
if(c.items.length)c.items.forEach(function(f,n){
if(k==='videos'){var v=el('video');v.src=f;v.controls=true;v.preload='none';v.style.width='100%';grid.append(v)}
else if(k==='stories')grid.append(card(f.cover||cover(c,k,i),f.title,f.tier,function(){window.nmRead(f)}));
else grid.append(card(f,'Photo '+(n+1),'',function(){big.querySelector('img').src=f;big.hidden=false}))});
else [0,1,2].forEach(function(n){var src=sample[(i+n)%(sample.length||1)]||'';var label={photos:'Sample photo ',videos:'Video ',stories:'Story '}[k];grid.append(card(src,label+(n+1),k==='photos'?'':'Coming soon',function(){if(k==='photos'&&src){big.querySelector('img').src=src;big.hidden=false}}))});
}
/* Gallery and Videos layout */
var LX={lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
Regular:'<path d="M12 3l2.800 5.700 6.200.900-4.500 4.400 1.100 6.200L12 17.300l-5.600 2.900 1.100-6.200L3 9.600l6.200-.900z"/>',
photos:'<rect x="3" y="7" width="14" height="14" rx="2.500"/><path d="M7 3h11a3 3 0 0 1 3 3v11M3 18l4-4 3 3 2-2 5 5"/><circle cx="12.500" cy="11.500" r="1"/>',
videos:'<rect x="3" y="7" width="14" height="14" rx="2.500"/><path d="M7 3h11a3 3 0 0 1 3 3v11M8 11v6l5-3z"/>',
Premium:'<path d="M3 7l5 4 4-7 4 7 5-4-2 11H5zM5 21h14"/>',
VIP:'<path d="M6 3h12l4 6-10 12L2 9zM2 9h20M9 3 7 9l5 12 5-12-2-6"/>'};
function ico(n){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+LX[n]+'</svg>'}
function tile(c,k,i,prev){
var locked=RANK[c.tier]>ACCESS,n=c.items.length,video=k==='videos',count=n?n+(video?' video':' photo')+(n>1?'s':''):(video?'Videos':'Photos')+' coming soon';
var b=el('button','lx');b.type='button';b.dataset.x=c.tier;if(locked)b.classList.add('lk');
b.setAttribute('aria-label',c.name+' album, '+c.tier+(locked?', locked':''));
var pic=el('span','lx-pic'),src=cover(c,k,i);if(src){var m=el('img');m.alt='';m.loading='lazy';m.src=src;pic.append(m)}
var tag=el('span','lx-tag');tag.innerHTML=ico(c.tier)+'<span>'+c.tier+'</span>';pic.append(tag);
if(locked){var mid=el('span','lx-lock');mid.innerHTML='<i>'+ico('lock')+'</i><strong>'+(c.tier==='VIP'?'VIP Exclusive':'Premium Content')+'</strong>'+(video?'<em>Unlock Now</em>':'');pic.append(mid)}
else if(video){var p=el('span','lx-play');p.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';pic.append(p)}
var info=el('span','lx-info'),t=el('span','lx-text');t.append(el('strong','',c.name),el('small','',c.tier+' \u2022 '+count));info.append(t);
var side=el('span','lx-side');side.title='Album';side.innerHTML=ico(k);info.append(side);
b.append(pic,info);b.onclick=locked?function(){shut();window.nmGo('plans')}:function(){one(c,k,i,prev)};return b}
function lux(sec,k,row,f){
sec.classList.add('lux');row.replaceChildren();
var hd=sec.querySelector('.hd');hd.querySelector('h2').textContent=TT[k];
if(!sec.querySelector('.lx-sub'))hd.after(el('p','lx-sub',k==='videos'?'Watch your collections, or unlock the full library.':'Curated exclusive photos for those who appreciate beauty.'));
ordered(k,f).forEach(function(p){row.append(tile(p[0],k,p[1]))});
row.scrollLeft=0}
function draw(sec,f){
var k=sec.dataset.kind,row=sec.querySelector('.row');row.replaceChildren();sec.dataset.tier=f;if(k!=='stories'){lux(sec,k,row,f);return}
ordered(k,f).forEach(function(p){var c=p[0],i=p[1];row.append(card(cover(c,k,i),c.name,c.tier,function(){one(c,k,i)},k))});
row.scrollLeft=0;
}
var secs=[].slice.call(document.querySelectorAll('.col'));
secs.forEach(function(sec){
var row=sec.querySelector('.row'),x=null,start=0,moved=false;
sec.querySelector('[data-all]').onclick=function(){all(sec.dataset.kind)};
row.onpointerdown=function(e){moved=false;if(e.pointerType==='mouse'){x=e.clientX;start=row.scrollLeft}};
row.onpointermove=function(e){if(x!==null){if(Math.abs(e.clientX-x)>5)moved=true;row.scrollLeft=start-(e.clientX-x)}};
addEventListener('pointerup',function(){x=null});
row.addEventListener('click',function(e){if(moved){e.stopPropagation();e.preventDefault()}},true);
draw(sec,view);
});
var bar=document.getElementById('tiers');
function setView(v){view=v;document.body.dataset.view=v;shut();
bar.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.tier===v)});
secs.forEach(function(s){draw(s,v)})}
function tiers(){bar.replaceChildren();['Regular','Premium','VIP'].forEach(function(t){var b=el('button');b.type='button';b.dataset.tier=t;var open=RANK[t]<=ACCESS;b.innerHTML='<span>'+t+'</span>'+lockIcon(open);b.setAttribute('aria-label',t+(open?', unlocked':', locked'));b.onclick=function(){setView(t)};bar.append(b)})}
tiers();
addEventListener('nmplan',function(){ACCESS=window.nmRank;tiers();setView(Object.keys(RANK)[ACCESS-1])});
window.nmAlbums=function(fn){fn(D,mk);secs.forEach(function(s){draw(s,view)})};
setView(Object.keys(RANK)[ACCESS-1]);
document.getElementById('back').onclick=function(){if(back){var b=back;back=null;b()}else shut()};
big.onclick=function(){big.hidden=true};
document.getElementById('nm').addEventListener('click',shut);
function fill(){if(!window.nmImgs)return;sample=window.nmImgs.filter(Boolean);secs.forEach(function(s){draw(s,view)})}
addEventListener('nmimgs',fill);fill();
})();
