/* Regular is purple, Premium is green, VIP is rose-red. The colour pairs in tiermap.js come from the three approved design files. */
(function(){
var map=null,rx=null,cssDone=null,saved=new Map(),busy=new WeakMap(),ATTR=['style','fill','stroke','stop-color'];
function paint(s){return s.replace(rx,function(x){return map[x.toLowerCase()]||x})}
function esc(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+(k[0]==='#'||k[0]==='%'?'(?![0-9a-f])':'(?!\\d)')}
function remember(n,key,was){var o=saved.get(n);if(!o){o={};saved.set(n,o)}o[key]=was}
function text(n){if(n.id==='nm-tier-css')return;var v=n.textContent;if(busy.get(n)===v)return;var p=paint(v);if(p!==v){remember(n,'#text',v);busy.set(n,p);n.textContent=p}}
function attrs(n){ATTR.forEach(function(a){var v=n.getAttribute&&n.getAttribute(a);if(!v)return;var p=paint(v);if(p!==v){remember(n,a,v);n.setAttribute(a,p)}})}
function walk(n){if(!map||n.nodeType!==1)return;if(n.tagName==='STYLE')return text(n);attrs(n);n.querySelectorAll('style,[style],[fill],[stroke],[stop-color]').forEach(function(c){if(c.tagName==='STYLE')text(c);else attrs(c)})}
new MutationObserver(function(list){if(!map)return;list.forEach(function(m){
if(m.type==='attributes')return attrs(m.target);
if(m.target.tagName==='STYLE')return text(m.target);
m.addedNodes.forEach(walk)})}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:ATTR});
var links=[].slice.call(document.querySelectorAll('link[rel=stylesheet][href^="nm/"]')).filter(function(l){return !/tier-colors\.css(?:\?|$)/.test(l.href)});
function sheets(){return cssDone||(cssDone=Promise.all(links.map(function(l){return fetch(l.href).then(function(r){return r.text()})})))}
function reset(){map=null;saved.forEach(function(o,n){Object.keys(o).forEach(function(k){if(k==='#text'){busy.delete(n);n.textContent=o[k]}else n.setAttribute(k,o[k])})});saved.clear();
var t=document.getElementById('nm-tier-css');if(t)t.remove();links.forEach(function(l){l.disabled=false})}
function apply(){
var rank=window.nmRank||1,name=['Regular','Premium','VIP'][rank-1],av=document.querySelector('#yw .av');
document.documentElement.dataset.plan=name;if(document.body)document.body.dataset.view=name;if(av)av.textContent=['\u2B50','\uD83D\uDC51','\uD83D\uDC8E'][rank-1];
if(rank===1){reset();window.nmTierReady=true;return}
if(map&&document.getElementById('nm-tier-css')&&apply.rank===rank){window.nmTierReady=true;return}
window.nmTierReady=false;
sheets().then(function(css){
if((window.nmRank||1)!==rank)return;reset();
map=window.nmTierMap[name];rx=new RegExp('(?<!\\\\)(?:'+Object.keys(map).sort(function(a,b){return b.length-a.length}).map(esc).join('|')+')','gi');
var s=document.createElement('style');s.id='nm-tier-css';s.textContent=paint(css.join('\n'));
links[links.length-1].after(s);links.forEach(function(l){l.disabled=true});walk(document.documentElement);apply.rank=rank;window.nmTierReady=true}).catch(function(){window.nmTierReady=true})}
addEventListener('nmplan',apply);
apply();
})();
