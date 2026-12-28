/* Natural MELI loaders: stories book, photo/video, sign-in, quick taps; keeps your place on refresh. */
(function(){
var S=sessionStorage,d=document,C=['#8b4fe0','#1f9d5b','#c4102f'],box;
function get(k){try{return S.getItem(k)}catch(e){return null}}
function set(k,v){try{v===null?S.removeItem(k):S.setItem(k,v)}catch(e){}}
var signed=!!(get('nm_fan')&&get('nm_api_token'));
var nav=(performance.getEntriesByType('navigation')[0]||{}).type,file=location.pathname.split('/').pop().replace('.html','');
function plan(){var p=((d.body&&d.body.dataset.plan)||d.documentElement.dataset.plan||get('nm_plan')||'').toLowerCase();if(p)set('nm_plan',p);return /vip/.test(p)?C[2]:/prem/.test(p)?C[1]:C[0]}
var css=d.createElement('style');
css.textContent='#nml{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;gap:22px;align-items:center;justify-content:center;background:#07030a;color:#fff;font:600 17px Georgia,serif;transition:opacity .3s}#nml iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'+
'#nml img{width:min(38vw,170px);border-radius:24%;box-shadow:0 0 60px var(--c);animation:nmz 1.5s ease-in-out infinite}@keyframes nmz{50%{transform:scale(1.35)}}'+
'#nml i{width:64px;height:64px;border-radius:50%;border:5px solid #fff2;border-top-color:var(--c);animation:nms .8s linear infinite}@keyframes nms{to{transform:rotate(1turn)}}';
d.documentElement.appendChild(css);
function close(){if(!box)return;var b=box;box=null;b.style.opacity=0;setTimeout(function(){b.remove()},300)}
function show(kind,ms){
 if(box)return;
 box=d.createElement('div');box.id='nml';box.setAttribute('role','status');box.setAttribute('aria-label','Loading');
 box.style.setProperty('--c',kind==='auth'?C[0]:plan());
 if(kind==='book')box.innerHTML='<iframe src="/book-preloader.html" title="Loading stories"></iframe>';
 else if(kind==='auth')box.innerHTML='<img src="/images/icon-512.png" alt="">';
 else box.innerHTML='<i></i>'+(kind==='media'?'<span>Loading photos and videos</span>':'');
 d.documentElement.appendChild(box);
 var mine=box;
 if(kind==='auth')[1,2].forEach(function(n){setTimeout(function(){mine.style.setProperty('--c',C[n])},n*2000)});
 setTimeout(function(){if(box===mine)close()},ms);
}
addEventListener('message',function(e){if(e.origin===location.origin&&e.data==='nm-book-done')close()});
var fresh=nav!=='reload'&&nav!=='back_forward';
if(get('nm_load')==='auth'){set('nm_load',null);show('auth',6000)}
else if(signed&&fresh&&file==='stories')show('book',9600);
else if(signed&&fresh&&file==='gallery')show('media',7000);
/* fetch a page early, as soon as a finger lands on its link */
var got={};
d.addEventListener('pointerdown',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.origin!==location.origin||got[a.pathname])return;got[a.pathname]=1;var l=d.createElement('link');l.rel='prefetch';l.href=a.href;d.head.appendChild(l)},true);
addEventListener('load',function(){
 if(file&&file!=='index')return;
 var body=d.body,saved=get('nm_page'),last=body.dataset.page||'home',ready=false,lib=d.getElementById('lib');
 plan();
 setTimeout(function(){
  if(nav==='reload'&&signed&&saved&&saved!=='home'&&window.nmGo){window.nmGo(saved);var y=+get('nm_y')||0;setTimeout(function(){scrollTo(0,y)},200)}
  last=body.dataset.page||'home';set('nm_page',last);ready=true;
 },400);
 new MutationObserver(function(){var p=body.dataset.page||'home';if(!ready||p===last)return;last=p;set('nm_page',p);if(signed&&p!=='lives')show('quick',2000)}).observe(body,{attributes:true,attributeFilter:['data-page']});
 if(lib){var open=!lib.hidden;new MutationObserver(function(){if(lib.hidden===!open)return;open=!lib.hidden;if(open&&signed)show('media',7000)}).observe(lib,{attributes:true,attributeFilter:['hidden']})}
 addEventListener('pagehide',function(){set('nm_y',String(scrollY))});
});
})();
