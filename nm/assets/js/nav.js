/* Back button: the phone or browser Back returns to the previous screen inside the site.
   Every page change and every pop-up screen adds one history step; closing it any way removes that step. */
(function(){
var $=function(s){return document.querySelector(s)};
function tap(s){var b=$(s);if(b)b.click()}
function shown(id){var e=document.getElementById(id);return e&&!e.hidden?e:null}
function simple(key,id,close){return{key:key,level:function(){return shown(id)?1:0},close:close||function(){shown(id).hidden=true}}}
var LAYERS=[
{key:'lib',level:function(){return shown('lib')?(window.nmLibDepth?window.nmLibDepth():1):0},close:function(){tap('#back')}},
simple('photo','big'),
simple('story','story',function(){tap('#story .st-back')}),
simple('messages','nmchat',function(){tap('#nmchat .x')}),
{key:'drama',level:function(){var s=shown('dsheet');return s?(s.querySelector('.bk').hidden?1:2):0},close:function(){var b=$('#dsheet .bk');tap(b&&!b.hidden?'#dsheet .bk':'#dsheet .x')}},
simple('room','room',function(){tap('#room [aria-label="Back to rooms"]')}),
simple('account','acct'),
simple('info','nm-info'),
simple('languages','nm-langs'),
simple('login','auth',function(){tap('#auth .x')}),
{key:'menu',level:function(){return $('#dash-menu.open')?1:0},close:function(){$('#dash-menu').classList.remove('open')}},
{key:'comments',level:function(){return window.nmCommentsOpen&&window.nmCommentsOpen()?1:0},close:function(){window.nmCommentsClose()}}
];
var stack=[],ids=0,depth=0,waiting=false,timer,queued=false,y=0,page=document.body.dataset.page||'home';
function dialogs(){return [].slice.call(document.querySelectorAll('dialog[open]'))}
function count(key){return stack.filter(function(e){return e.key===key}).length}
function url(){var s=shown('story');return location.pathname+location.search+(s&&s.dataset.id?'#story='+encodeURIComponent(s.dataset.id):'')}
function jump(n){waiting=true;clearTimeout(timer);timer=setTimeout(function(){waiting=false;depth=stack.length;sync()},1000);history.go(n)}
function sync(){
queued=false;if(waiting)return;
var now=document.body.dataset.page||'home';
if(now!==page){(function(from,at){stack.push({key:'page',id:++ids,close:function(){window.nmGo(from);window.scrollTo(0,at)}})})(page,y);page=now}
LAYERS.forEach(function(l){var want=l.level(),have=count(l.key),i;
for(;have<want;have++)stack.push({key:l.key,id:++ids,close:l.close});
for(i=stack.length-1;have>want&&i>=0;i--)if(stack[i].key===l.key){stack.splice(i,1);have--}});
var open=dialogs();
stack=stack.filter(function(e){return !e.node||open.indexOf(e.node)>-1});
open.forEach(function(d){if(!stack.some(function(e){return e.node===d}))stack.push({key:'dialog',id:++ids,node:d,close:function(){d.close()}})});
if(stack.length>depth){while(depth<stack.length)history.pushState({nm:++depth},'',url())}
else if(stack.length<depth){var n=stack.length-depth;depth=stack.length;jump(n)}
}
function askTv(){
if(document.getElementById('nm-tv-exit'))return;
var w=document.createElement('div');w.id='nm-tv-exit';
w.style.cssText='position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;padding:20px;background:#000b';
var b='padding:11px 30px;border-radius:99px;border:1px solid #fff8;color:#fff;font:700 15px system-ui;cursor:pointer;';
w.innerHTML='<div role="dialog" aria-modal="true" aria-label="Log out of TV" style="width:min(100%,320px);padding:24px;border-radius:20px;background:#1b0c26;border:1px solid #b98cff;color:#fff;text-align:center;font:16px system-ui"><p style="margin:0 0 18px;font-weight:700">Log out of the TV page?</p><button style="'+b+'background:#c4102f;margin:4px">OK</button><button style="'+b+'background:transparent;margin:4px">Cancel</button></div>';
document.body.appendChild(w);
var k=w.querySelectorAll('button');
k[0].onclick=function(){w.remove();window.nmTvOk=true;history.back()};
k[1].onclick=function(){w.remove()};
}
function later(){if(!queued){queued=true;Promise.resolve().then(sync)}}
addEventListener('popstate',function(e){
var d=(e.state&&e.state.nm)||0;
if(waiting){waiting=false;clearTimeout(timer);depth=d;sync();return}
var top=stack[stack.length-1];
if(page==='lives'&&!window.nmTvOk&&d===stack.length-1&&top&&top.key==='page'&&!document.getElementById('nm-tv-pin-gate')){history.pushState({nm:stack.length},'',url());depth=stack.length;askTv();return}
window.nmTvOk=false;depth=d;
if(d>stack.length){depth=stack.length;jump(stack.length-d);return} /* Forward has nothing to reopen */
while(stack.length>d){var top=stack.pop();try{top.close()}catch(x){}
page=document.body.dataset.page||'home'}
later()});
addEventListener('scroll',function(){y=window.scrollY},{passive:true});
new MutationObserver(later).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','class','open','data-page']});
/* after a refresh, drop the steps left over from before it */
var old=history.state&&history.state.nm;
if(old){depth=0;jump(-old)}else later();
})();
