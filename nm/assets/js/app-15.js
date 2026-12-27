
(function(){
/* BASE = likes from everyone else; stays 0 until the backend sends the real total */
var BASE=0,h=document.getElementById('yw'),b=h.querySelector('[data-v=up]');
function paint(){b.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 10v11H3V10zM7 10l4-8a3 3 0 0 1 3 3v4h5a2 2 0 0 1 2 2.3l-1.4 8a2 2 0 0 1-2 1.7H7"/></svg>'+nmFmt(BASE+(b.getAttribute('aria-pressed')==='true'?1:0))}
h.addEventListener('click',paint);paint();
})();
