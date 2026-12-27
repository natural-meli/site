
(function(){
var r=document.querySelector('#drama-c .rail'),x=null,s=0,moved=false;
r.addEventListener('pointerdown',function(e){moved=false;if(e.pointerType!=='mouse'||e.button)return;x=e.clientX;s=r.scrollLeft});
addEventListener('pointermove',function(e){if(x===null)return;if(Math.abs(e.clientX-x)>5){moved=true;r.classList.add('drag')}if(moved)r.scrollLeft=s-(e.clientX-x)});
function fit(){r.querySelectorAll('.about').forEach(function(p){if(!p.classList.contains('open')&&p.clientHeight)p.nextElementSibling.hidden=p.scrollHeight<=p.clientHeight+1})}
new ResizeObserver(fit).observe(r);
function end(){x=null;r.classList.remove('drag')}
addEventListener('pointerup',end);addEventListener('pointercancel',end);
r.addEventListener('click',function(e){var btn=e.target.closest('button');if(moved||!btn)return;
if(btn.classList.contains('more')){var o=btn.previousElementSibling.classList.toggle('open');btn.textContent=o?'Show less':'Read more';btn.setAttribute('aria-expanded',o);return}var need=[].indexOf.call(r.children,btn.closest('article'))+1;if((window.nmRank||1)<need){window.nmGo('plans');var m=document.getElementById('nm-msg');m.textContent=need===3?'This series is for VIP members.':'This series is for Premium and VIP members.';setTimeout(function(){m.textContent=''},3000);return}
var b=document.querySelector('#nm nav [data-go=lives]');if(b)b.click()});
})();
