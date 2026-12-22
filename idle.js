/* Natural MELI: a member idle for 15+ minutes on a public page is sent to the login form.
   app.html sees the stale timestamp, ends the session and shows the form. */
(function(){
"use strict";
var LIMIT=900000,KEY='nm_last_active',saved=0,gone=false;
function get(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function check(){
  if(gone||!get('nm_fan'))return false;
  var last=Number(get(KEY)||0);
  if(!last||Date.now()-last<=LIMIT)return false;
  if([].some.call(document.querySelectorAll('video,audio'),function(v){return !v.paused&&!v.ended;})){touch(true);return false;}
  gone=true;location.replace('app.html?start=login');return true;
}
function touch(force){
  if(gone||!get('nm_fan'))return;
  if(force!==true&&(check()||Date.now()-saved<1000))return;
  saved=Date.now();try{localStorage.setItem(KEY,String(saved));}catch(e){}
}
['pointerdown','keydown','touchstart','touchmove','wheel','scroll','mousemove'].forEach(function(ev){window.addEventListener(ev,function(){touch();},{capture:true,passive:true});});
document.addEventListener('visibilitychange',check);
window.addEventListener('pageshow',check);
setInterval(check,5000);
check();
})();
