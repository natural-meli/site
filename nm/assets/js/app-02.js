
(function(){
var d=document.documentElement,b=document.querySelector('#nm .theme');
function set(day){d.classList.toggle('day',day);b.setAttribute('aria-label',day?'Switch to night theme':'Switch to day theme')}
try{set(window.nmStore.getItem('nmTheme')==='day')}catch(e){}
b.onclick=function(e){e.stopPropagation();var day=!d.classList.contains('day');set(day);try{window.nmStore.setItem('nmTheme',day?'day':'night')}catch(e){}};
})();
