
(function(){
var a=document.getElementById('auth'),cur=null,width=0;
var names=new Intl.DisplayNames(['en'],{type:'region'});
"AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG KP MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW".split(' ').map(function(c){return names.of(c)}).sort().forEach(function(n){a.querySelector('[name=country]').add(new Option(n))});
function fit(){
if(!cur)return;
var w=innerWidth,h=innerHeight,k=Math.min((w-20)/cur.offsetWidth,(h-90)/cur.offsetHeight,1.7);
cur.style.transform='translate(-50%,-50%) scale('+k+')';width=w;
}
function open(n){
a.hidden=false;document.documentElement.style.overflow='hidden';
a.querySelectorAll('form').forEach(function(f){f.hidden=f.id!=='f-'+n;f.querySelector('.msg').textContent=''});
cur=document.getElementById('f-'+n);fit();
}
function close(){a.hidden=true;cur=null;document.documentElement.style.overflow='';a.querySelectorAll('form').forEach(function(f){f.reset()})}
window.nmAuth=open;
a.querySelector('.x').onclick=close;
a.addEventListener('click',function(e){var b=e.target.closest('[data-auth]');if(b)open(b.dataset.auth)});
addEventListener('keydown',function(e){if(e.key==='Escape'&&cur)close()});
addEventListener('resize',function(){if(innerWidth!==width||!/INPUT|SELECT/.test(document.activeElement.tagName))fit()});
a.querySelectorAll('form').forEach(function(f){
f.addEventListener('input',function(){if(f.confirm)f.confirm.setCustomValidity(f.confirm.value===f.password.value?'':'Passwords do not match')});
f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('.msg').textContent=f.id==='f-login'?'Login is not connected yet, so you have not been signed in.':'Details look good. Accounts are not live yet, so nothing was saved.'});
});
})();
