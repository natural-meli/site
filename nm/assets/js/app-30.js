
/* Full-screen photos: swipe, arrows or keyboard move through the open collection. */
(function(){
var big=document.getElementById('big'),img=big.querySelector('img'),list=[],at=0,x=null;
function add(c,t,l){var b=document.createElement('button');b.type='button';b.className=c;b.textContent=t;b.setAttribute('aria-label',l);big.appendChild(b);return b}
add('x','\u00D7','Close photo');var p=add('p','\u2039','Previous photo'),n=add('n','\u203A','Next photo'),count=document.createElement('div');count.className='c notranslate';big.appendChild(count);
function paint(){img.src=list[at];count.textContent=(at+1)+' / '+list.length;p.hidden=n.hidden=list.length<2}
function step(d){if(list.length>1){at=(at+d+list.length)%list.length;paint()}}
new MutationObserver(function(){if(big.hidden)return;var src=img.getAttribute('src');list=[].map.call(document.querySelectorAll('#lib .grid .card:not(.lock) img'),function(i){return i.getAttribute('src')});at=list.indexOf(src);if(at<0){list=[src];at=0}paint()}).observe(big,{attributes:true,attributeFilter:['hidden']});
big.addEventListener('click',function(e){e.stopImmediatePropagation();var c=e.target.className;if(c==='x')big.hidden=true;else if(c==='p')step(-1);else if(c==='n')step(1)},true);
big.addEventListener('pointerdown',function(e){x=e.target.tagName==='BUTTON'?null:e.clientX});
big.addEventListener('pointerup',function(e){if(x===null)return;var d=e.clientX-x;x=null;if(Math.abs(d)>40)step(d<0?1:-1)});
addEventListener('keydown',function(e){if(big.hidden)return;if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);if(e.key==='Escape')big.hidden=true});
})();
