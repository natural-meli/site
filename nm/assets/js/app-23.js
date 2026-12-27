
(function(){
var P={home:'<path d="M3 11l9-8 9 8M5 10v11h14V10"/>',gallery:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.500" cy="9.500" r="1.500"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',videos:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9v6l5-3z"/>',stories:'<path d="M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1zm0 0v14"/>',lives:'<circle cx="12" cy="12" r="2.500"/><path d="M7 17a7 7 0 0 1 0-10M17 7a7 7 0 0 1 0 10"/>',account:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>'};
var bar=document.createElement('nav');bar.id='bnav';bar.setAttribute('aria-label','Main');
[['home','Home'],['gallery','Gallery'],['videos','Videos'],['stories','Stories'],['lives','Live'],['account','Account']].forEach(function(x){
var b=document.createElement('button');b.type='button';b.dataset.to=x[0];b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+P[x[0]]+'</svg>'+x[1];
b.onclick=function(){var o=document.querySelector('#nm nav [data-go='+x[0]+']');if(o)o.click()};bar.append(b)});
document.body.append(bar);
function mark(){bar.querySelectorAll('button').forEach(function(b){if(b.dataset.to===document.body.dataset.page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}
new MutationObserver(mark).observe(document.body,{attributes:true,attributeFilter:['data-page']});mark();
})();
