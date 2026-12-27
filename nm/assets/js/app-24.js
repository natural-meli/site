
/* MEMBERS ONLY: visitors can look, but opening anything needs a login. */
(function(){
var a=document.getElementById('auth'),open=window.nmAuth,go=window.nmGo,next=null,px=0,py=0;
var h={login:a.querySelector('#f-login h2'),signup:a.querySelector('#f-signup h2')};
var was={login:h.login.textContent,signup:h.signup.textContent};
function member(){try{return window.nmStore.getItem('nmSession')==='1'}catch(e){return false}}
function ask(then){next=then;open('signup');h.login.textContent='Log in to continue';h.signup.textContent='Sign up to continue'}
window.nmAuth=function(n){next=null;h.login.textContent=was.login;h.signup.textContent=was.signup;open(n)};
window.nmGo=function(g){if(g==='lives'&&!member())return ask(function(){go('lives')});go(g)};
var LOCKED='.bk button,.col .card,.col button.lx,.col [data-all],#lib button:not(#back),#drama-c .ft button,#plans article button,#nm [data-go=lives],#bnav [data-to=lives]';
addEventListener('pointerdown',function(e){px=e.clientX;py=e.clientY},true);
document.addEventListener('click',function(e){
var t=e.target.closest(LOCKED);if(!t||member())return;
if(e.detail&&Math.abs(e.clientX-px)+Math.abs(e.clientY-py)>8)return; /* that was a drag */
e.preventDefault();e.stopPropagation();
ask(function(){if(t.isConnected)t.click()});
},true);
a.querySelectorAll('form').forEach(function(f){f.addEventListener('submit',function(){
var then=next;next=null;
try{window.nmStore.setItem('nmSession','1')}catch(e){}
dispatchEvent(new Event('nmsession'));
f.querySelector('.msg').textContent='Welcome to Natural Meli.';
setTimeout(function(){a.querySelector('.x').click();if(then&&member())then()},1500);
})});
a.querySelector('.x').addEventListener('click',function(){next=null});
addEventListener('nmsession',function(){if(!member()&&document.body.dataset.page==='lives')go('home')});
})();
