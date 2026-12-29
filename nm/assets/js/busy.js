/* 3 second spinner that covers the screen while the next view loads. */
(function(){
var box,t,keep=false,root=document.documentElement,pending=0,raw=window.fetch;
window.fetch=function(u){var api=String(u&&u.url||u).indexOf('api.melinatural.com')>-1,p=raw.apply(window,arguments);if(api){pending++;var end=function(){pending--};p.then(end,end)}return p};
function hint(){try{return !!(sessionStorage.getItem('nm_fan')||localStorage.getItem('nm_rank'))}catch(e){return false}}
function ready(){if(document.readyState!=='complete'||pending>0)return false;if(hint()&&window.nmTierReady===false)return false;
return ![].some.call(document.images,function(i){if(i.complete||!i.getAttribute('src'))return false;var r=i.getBoundingClientRect();return r.width>0&&r.top<innerHeight&&r.bottom>0})}
var css=document.createElement('style');
css.textContent='#nm-busy{position:fixed;inset:0;z-index:2147483100;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#07030a;color:#fff;font:600 20px Jost,system-ui,sans-serif}#nm-busy i{width:58px;height:58px;margin:0 0 18px;border-radius:50%;border:5px solid #ffffff26;border-top-color:var(--nm-a2,#c4a7ff);animation:nmbusy .8s linear infinite}@keyframes nmbusy{to{transform:rotate(1turn)}}';
root.appendChild(css);
window.nmBusy=function(label,strong){
if(!box){box=document.createElement('div');box.id='nm-busy';box.setAttribute('role','status');box.innerHTML='<i></i><span></span>';root.appendChild(box)}
if(strong||!keep){box.lastChild.textContent=label||'Loading\u2026';keep=!!strong}
clearInterval(t);var start=Date.now(),calm=0;t=setInterval(function(){var age=Date.now()-start;calm=ready()?calm+1:0;if((age>900&&calm>2)||age>8000){clearInterval(t);if(box)box.remove();box=null;keep=false}},150)};
var intro=false;try{intro=sessionStorage.getItem('nm_intro')==='1'}catch(e){}
if(!intro)window.nmBusy(); /* first load and refresh; the welcome intro has its own screen */
addEventListener('pageshow',function(e){if(e.persisted)window.nmBusy()}); /* coming Back from another page */
function member(){try{return window.nmStore.getItem('nmSession')==='1'}catch(e){return false}}
var was=false;
addEventListener('nmsession',function(){var now=member();if(was&&!now)window.nmBusy('Logging out\u2026',true);was=now});
document.addEventListener('DOMContentLoaded',function(){
var body=document.body,page=body.dataset.page||'home';
/* every page change, including Back and leaving or logging out of TV */
new MutationObserver(function(){var p=body.dataset.page||'home';if(p===page)return;
if(p==='stories'){page=p;return} /* Stories has its own book loader */
window.nmBusy(page==='lives'?'Leaving TV\u2026':p==='lives'?'Opening TV\u2026':'Loading\u2026');page=p}).observe(body,{attributes:true,attributeFilter:['data-page']});
/* opening and closing full screen views: collections, rooms, reader, account */
var shown={};
function views(){['lib','room','acct'].forEach(function(id){var e=document.getElementById(id),on=!!(e&&!e.hidden);if(on!==!!shown[id]){shown[id]=on;window.nmBusy()}})}
new MutationObserver(views).observe(body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
/* the TV PIN screen needs its own way out */
new MutationObserver(function(){var g=document.querySelector('#nm-tv-pin-gate section');if(!g||g.querySelector('.nm-leave'))return;
var b=document.createElement('button');b.type='button';b.className='nm-leave';b.textContent='Leave TV';
b.style.cssText='width:100%;margin-top:12px;padding:12px;border-radius:12px;border:1px solid #d9bd69;background:transparent;color:#f8e8b5;font:700 15px system-ui;cursor:pointer';
b.onclick=function(){window.nmGo('home')};g.appendChild(b)}).observe(body,{subtree:true,childList:true});
});
})();
