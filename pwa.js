/* Natural MELI: makes the site installable and shows a small "get the app" card. */
(function(){
"use strict";
if('serviceWorker' in navigator) window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});
var KEY='nm_install_later',WEEK=6048e5,deferred=null,box=null;
var ua=navigator.userAgent;
var ios=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
function installed(){return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}
function snoozed(){try{return Date.now()-Number(localStorage.getItem(KEY)||0)<WEEK;}catch(e){return false;}}
function hide(remember){if(box){box.remove();box=null;}if(remember){try{localStorage.setItem(KEY,String(Date.now()));}catch(e){}}}
function help(){
  if(ios)return 'Tap the Share button, then \u201cAdd to Home Screen\u201d.';
  if(/android/i.test(ua))return 'Open the browser menu, then tap \u201cInstall app\u201d or \u201cAdd to Home screen\u201d.';
  if(/Macintosh/.test(ua)&&!/Chrome|Edg/.test(ua))return 'In Safari, choose File, then \u201cAdd to Dock\u201d.';
  return 'Open the browser menu and look for \u201cInstall\u201d. Chrome and Edge support it.';
}
function show(){
  if(box||installed()||snoozed()||!document.body)return;
  box=document.createElement('div');box.id='nm-get-app';box.setAttribute('role','dialog');box.setAttribute('aria-label','Install the app');
  box.innerHTML='<style>#nm-get-app{position:fixed;z-index:2147483000;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));max-width:360px;margin-left:auto;display:flex;gap:10px;align-items:center;padding:12px;border-radius:16px;background:#210713;color:#fff;border:1px solid #f36aa5;box-shadow:0 10px 30px rgba(0,0,0,.5);font:13px/1.4 system-ui,sans-serif}#nm-get-app img{width:40px;height:40px;border-radius:10px}#nm-get-app p{margin:0;flex:1}#nm-get-app b{display:block}#nm-get-app button{border:0;border-radius:10px;min-height:40px;padding:0 12px;font:700 13px system-ui,sans-serif;cursor:pointer;background:#e0306a;color:#fff}#nm-get-app button.x{background:transparent;padding:0 6px;font-size:20px}</style>'+
    '<img src="/images/icon-192.png" alt=""><p><b>Get the Natural MELI app</b><span>Add it to your device for quick access.</span></p><button type="button" class="go">Install</button><button type="button" class="x" aria-label="Not now">\u00d7</button>';
  box.querySelector('.x').onclick=function(){hide(true);};
  box.querySelector('.go').onclick=function(){
    if(deferred){var d=deferred;deferred=null;d.prompt();d.userChoice.then(function(){hide(true);});return;}
    box.querySelector('span').textContent=help();this.remove();
  };
  document.body.appendChild(box);
}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;});
window.addEventListener('appinstalled',function(){hide(true);});
window.addEventListener('load',function(){setTimeout(show,2500);});
})();
