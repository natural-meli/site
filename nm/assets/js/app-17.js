
(function(){
var old=document.querySelector('#yw .plan'),b=document.createElement('button'),f=document.getElementById('f-login'),on=false;
try{on=window.nmStore.getItem('nmSession')==='1'}catch(e){}
b.type='button';b.className='plan';old.replaceWith(b);
function set(v){on=v;try{window.nmStore.setItem('nmSession',v?'1':'0')}catch(e){}b.textContent=v?'Log out':'Log in'}
b.addEventListener('click',function(e){e.stopPropagation();if(on){set(false);dispatchEvent(new Event('nmsession'))}else window.nmAuth('login')});
addEventListener('nmsession',function(){try{if(window.nmStore.getItem('nmSession')==='1')set(true)}catch(e){}});
f.addEventListener('submit',function(){set(true);f.querySelector('.msg').textContent='Welcome to Natural Meli.';setTimeout(function(){document.querySelector('#auth .x').click()},1500)});
set(on);
})();
