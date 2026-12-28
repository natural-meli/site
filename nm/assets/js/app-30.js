
/* Full-screen photos: swipe, arrows or keyboard move through the open collection. */
(function(){
var big=document.getElementById('big'),img=big.querySelector('img'),list=[],at=0,x=null,wheel=0;
img.className='main';var bg=document.createElement('div');bg.className='bg';big.prepend(bg);var th=document.createElement('div');th.className='th';
function add(c,t,l){var b=document.createElement('button');b.type='button';b.className=c;b.textContent=t;b.setAttribute('aria-label',l);big.appendChild(b);return b}
add('x','\u00D7','Close photo');var p=add('p','\u2039','Previous photo'),n=add('n','\u203A','Next photo'),count=document.createElement('div');count.className='c notranslate';big.appendChild(th);big.appendChild(count);
function paint(d){img.src=list[at];bg.style.backgroundImage='url("'+list[at]+'")';img.classList.remove('in-l','in-r');if(d){void img.offsetWidth;img.classList.add(d>0?'in-r':'in-l')}
count.textContent=(at+1)+' / '+list.length;p.hidden=n.hidden=th.hidden=list.length<2;[].forEach.call(th.children,function(b,i){b.classList.toggle('on',i===at);if(i===at)th.scrollLeft=b.offsetLeft-(th.clientWidth-b.offsetWidth)/2})}
function strip(){th.textContent='';list.forEach(function(u,i){var b=document.createElement('button');b.type='button';b.dataset.i=i;b.setAttribute('aria-label','Photo '+(i+1));var m=document.createElement('img');m.src=u;m.alt='';m.loading='lazy';b.appendChild(m);th.appendChild(b)})}
function step(d){if(list.length>1){at=(at+d+list.length)%list.length;paint(d)}}
new MutationObserver(function(){if(big.hidden)return;var src=img.getAttribute('src');list=[].map.call(document.querySelectorAll('#lib .grid .card:not(.lock) img'),function(i){return i.getAttribute('src')});at=list.indexOf(src);if(at<0){list=[src];at=0}strip();paint()}).observe(big,{attributes:true,attributeFilter:['hidden']});
big.addEventListener('click',function(e){e.stopImmediatePropagation();var t=e.target.closest('.th button');if(t){var i=+t.dataset.i,d=i-at;at=i;paint(d);return}var c=e.target.className;if(c==='x')big.hidden=true;else if(c==='p')step(-1);else if(c==='n')step(1)},true);
big.addEventListener('pointerdown',function(e){x=e.target.closest('button,.th')?null:e.clientX});
big.addEventListener('pointerup',function(e){if(x===null)return;var d=e.clientX-x;x=null;if(Math.abs(d)>40)step(d<0?1:-1)});
big.addEventListener('wheel',function(e){if(e.target.closest('.th'))return;e.preventDefault();var d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(d)>20&&Date.now()-wheel>450){wheel=Date.now();step(d>0?1:-1)}},{passive:false});
addEventListener('keydown',function(e){if(big.hidden)return;if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);if(e.key==='Escape')big.hidden=true});
})();
