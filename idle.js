/* Natural MELI: a member idle for 15+ minutes on a public page is signed out
   and sent to the home page. */
(function(){
"use strict";
var LIMIT=900000,KEY='nm_last_active',saved=0,gone=false;
function get(k){try{return sessionStorage.getItem(k);}catch(e){return null;}}
function check(){
  if(gone||!get('nm_fan'))return false;
  var last=Number(get(KEY)||0);
  if(!last||Date.now()-last<=LIMIT)return false;
  if([].some.call(document.querySelectorAll('video,audio'),function(v){return !v.paused&&!v.ended;})){touch(true);return false;}
  gone=true;
  try{var t=get('nm_api_token');if(t)fetch(String(window.NM_API_BASE||'https://api.melinatural.com').replace(/\/+$/,'')+'/api/auth/logout',{method:'POST',headers:{Authorization:'Bearer '+t},keepalive:true}).catch(function(){});
  sessionStorage.removeItem('nm_fan');sessionStorage.removeItem('nm_api_token');sessionStorage.setItem('nm_idle_out','1');}catch(e){}
  location.replace('index.html');return true;
}
function touch(force){
  if(gone||!get('nm_fan'))return;
  if(force!==true&&(check()||Date.now()-saved<1000))return;
  saved=Date.now();try{sessionStorage.setItem(KEY,String(saved));}catch(e){}
}
['pointerdown','keydown','touchstart','touchmove','wheel','scroll','mousemove'].forEach(function(ev){window.addEventListener(ev,function(){touch();},{capture:true,passive:true});});
document.addEventListener('visibilitychange',check);
window.addEventListener('pageshow',check);
setInterval(check,5000);
check();
})();
