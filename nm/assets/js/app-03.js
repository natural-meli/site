
(function(){
var h=document.getElementById('nm'),m=document.getElementById('nm-msg'),t;
function say(x){m.textContent=x;clearTimeout(t);t=setTimeout(function(){m.textContent=''},2500)}
h.addEventListener('click',function(e){
var b=e.target.closest('button');if(!b)return;
if(b.classList.contains('lang'))return window.nmLang&&window.nmLang();
window.nmGo(b.dataset.go);
});
window.nmGo=function(g){
if(g==='account'&&!document.getElementById('account'))return window.nmAuth('login');

if(g==='account'&&!document.getElementById('account')){g='plans';say('Choose a plan to open your account')}
document.body.dataset.page=g;
h.querySelectorAll('nav button').forEach(function(n){n.classList.toggle('on',n.dataset.go===g)});
window.scrollTo(0,0);
};
h.querySelector('nav button').classList.add('on');
})();
