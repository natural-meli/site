
(function(){
var d=document.getElementById('dash'),menu=document.getElementById('dash-menu'),file=d.querySelector('input'),list=menu.firstChild;
var PLAN=['Regular','Premium','VIP'][1-1];d.dataset.plan=PLAN;
function get(k){try{return window.nmStore.getItem(k)||''}catch(e){return''}}
function put(k,v){try{window.nmStore.setItem(k,v)}catch(e){}}
function member(){return get('nmSession')==='1'}
function paint(){
document.body.classList.toggle('member',member());
var n=get('nmName')||'Member',ph=get('nmPhoto'),pic=d.querySelector('.pic'),pct=ph?100:75;
d.querySelector('.who strong').textContent=n;
pic.style.backgroundImage=ph?'url('+ph+')':'';pic.textContent=ph?'':n.charAt(0).toUpperCase();
d.querySelector('.badge').textContent=PLAN;d.querySelector('.lv2 span').textContent='LV1';
d.querySelector('.pct').textContent=pct+'%';d.querySelector('.bar2 i').style.width=pct+'%';
}
function logout(){menu.classList.remove('open');put('nmSession','0');dispatchEvent(new Event('nmsession'));window.nmGo('home')}
['home:Home','gallery:Gallery','videos:Videos','stories:Stories','lives:Live','plans:Plans','out:Log out'].forEach(function(x){
var p=x.split(':'),b=document.createElement('button');b.type='button';b.textContent=p[1];
b.onclick=function(){menu.classList.remove('open');if(p[0]==='out')logout();else window.nmGo(p[0])};list.appendChild(b)});
menu.onclick=function(e){if(e.target===menu)menu.classList.remove('open')};
d.addEventListener('click',function(e){
var b=e.target.closest('[data-d]');if(!b)return;var a=b.dataset.d;
if(a==='home')window.nmGo('home');
else if(a==='theme')document.querySelector('#nm .theme').click();
else if(a==='out')logout();
else if(a==='menu')menu.classList.add('open');
else if(a==='lang')window.nmLang(b);
else if(a==='star')window.nmGo('plans');
else if(a==='cam')file.click();
else if(a==='chat')window.nmGo('lives');
else if(a==='bell'){
var box=document.getElementById('nm-info'),next=(window.nmALL||[]).filter(function(s){return s.at.getTime()>Date.now()}).slice(0,3);
box.querySelector('h2').textContent='Notifications';
box.querySelector('p').textContent=next.length?'Coming up: '+next.map(function(s){return s.title+', '+s.at.toLocaleString([],{weekday:'short',hour:'2-digit',minute:'2-digit'})}).join('. ')+'.':'No new notifications.';
box.hidden=false;}
});
file.onchange=function(){
var f=file.files[0];if(!f)return;var img=new Image(),u=URL.createObjectURL(f);
img.onload=function(){var c=document.createElement('canvas'),s=Math.min(img.width,img.height);c.width=c.height=240;
c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,240,240);var ph=c.toDataURL('image/jpeg',.85);put('nmPhoto',ph);if(window.nmSaveProfile)window.nmSaveProfile({profile_image:ph});URL.revokeObjectURL(u);paint()};
img.src=u;file.value='';
};
/* Remember who signed in, so the profile card can greet them. */
document.querySelectorAll('#auth form').forEach(function(f){f.addEventListener('submit',function(){
var v=function(k){var i=f.elements.namedItem(k);return i?i.value.trim():''};
var mail=v('email').toLowerCase(),name=v('name');
if(name)put('nmName',name);else if(mail!==get('nmEmail'))put('nmName',mail.split('@')[0]);
if(mail!==get('nmEmail'))put('nmPhoto','');
put('nmEmail',mail);paint();
})});
/* For members, "Account" is the dashboard on the home page. */
var go=window.nmGo;window.nmGo=function(g){go(g==='account'&&member()?'home':g)};
addEventListener('nmsession',paint);addEventListener('nmplan',function(){PLAN=['Regular','Premium','VIP'][window.nmRank-1];d.dataset.plan=PLAN;paint()});paint();
})();
