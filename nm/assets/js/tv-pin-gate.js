/* Separate member TV access PIN. Unlock is deliberately cleared whenever the member leaves Lives. */
(function(){
  var page='', unlocked=false, busy=false, gate=null, serial=0;
  function api(path,data,method){return window.nmApi(path,data,method||'POST')}
  function member(){return !!(window.nmHasToken&&window.nmHasToken())}
  function rememberReturn(){
    try{sessionStorage.setItem('nm_tv_return','1')}catch(e){}
    location.replace('login.html#login');
  }
  var priorGo=window.nmGo;
  window.nmGo=function(target){
    if(target==='lives'&&!member()){rememberReturn();return}
    return priorGo&&priorGo(target);
  };
  function build(){
    if(gate&&gate.isConnected)return gate;
    gate=document.createElement('div');
    gate.id='nm-tv-pin-gate';
    gate.style.cssText='position:fixed;inset:0;z-index:999999;display:grid;place-items:center;padding:18px;background:radial-gradient(circle at 80% 10%,#1b5b43 0,transparent 42%),linear-gradient(145deg,#06170f,#0c2b20 65%,#07140e);color:#f4f5ee;font-family:Inter,system-ui,sans-serif';
    gate.innerHTML='<section style="width:min(100%,430px);padding:30px 24px;border:1px solid #d9bd69;border-radius:22px;background:rgba(9,30,21,.96);box-shadow:0 24px 80px #0009;text-align:center"><div style="font-size:30px;margin-bottom:8px">🔐</div><p style="margin:0 0 7px;color:#d9bd69;font-size:11px;letter-spacing:.2em;font-weight:800">NATURAL MELI TV</p><h1 style="margin:0 0 8px;font:700 30px Georgia,serif;color:#f7e8b3" id="nm-tv-pin-title">Private TV access</h1><p id="nm-tv-pin-note" style="margin:0 0 22px;color:#c4d4c9;font-size:14px;line-height:1.5">Enter your four-digit access PIN to continue.</p><form id="nm-tv-pin-form" style="display:grid;gap:12px"><input id="nm-tv-pin" type="password" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{4}" maxlength="4" minlength="4" placeholder="••••" aria-label="Four-digit TV access PIN" required style="width:100%;box-sizing:border-box;text-align:center;letter-spacing:.55em;font-size:26px;font-weight:800;padding:15px;border-radius:12px;border:1px solid #c9b15f;background:#10271d;color:#fff"><input id="nm-tv-pin-confirm" type="password" inputmode="numeric" autocomplete="off" pattern="[0-9]{4}" maxlength="4" minlength="4" placeholder="Confirm four-digit PIN" aria-label="Confirm four-digit TV access PIN" style="display:none;width:100%;box-sizing:border-box;text-align:center;letter-spacing:.45em;font-size:20px;padding:13px;border-radius:12px;border:1px solid #c9b15f;background:#10271d;color:#fff"><button id="nm-tv-pin-submit" type="submit" style="border:1px solid #e5cc79;border-radius:12px;padding:13px 18px;background:linear-gradient(135deg,#176344,#0b3827);color:#fff;font-weight:800;font-size:15px">Continue to TV</button><p id="nm-tv-pin-error" role="status" style="min-height:20px;margin:0;color:#ffb6a8;font-size:13px"></p></form><p style="margin:14px 0 0;color:#9eb7a7;font-size:11px">Your TV access PIN is separate from your sign-in password.</p></section>';
    document.body.appendChild(gate);
    return gate;
  }
  function showSetup(){
    var g=build(),title=g.querySelector('#nm-tv-pin-title'),note=g.querySelector('#nm-tv-pin-note'),form=g.querySelector('form'),confirm=g.querySelector('#nm-tv-pin-confirm'),submit=g.querySelector('button'),pin=g.querySelector('#nm-tv-pin'),err=g.querySelector('#nm-tv-pin-error');
    title.textContent='Create your TV access PIN';note.textContent='Create a private four-digit PIN. You will use it each time you enter the TV page.';confirm.style.display='block';confirm.required=true;submit.textContent='Create PIN';pin.value='';confirm.value='';err.textContent='';
    form.onsubmit=function(e){e.preventDefault();if(busy)return;var a=pin.value,b=confirm.value;if(!/^\d{4}$/.test(a)){err.textContent='Use exactly four digits.';return}if(a!==b){err.textContent='The two PIN entries do not match.';return}busy=true;submit.disabled=true;api('/api/member/tv-pin/setup',{pin:a}).then(function(){unlock()},function(x){err.textContent=x.message||'Could not create your PIN.'}).finally(function(){busy=false;submit.disabled=false})};
  }
  function showVerify(){
    var g=build(),title=g.querySelector('#nm-tv-pin-title'),note=g.querySelector('#nm-tv-pin-note'),form=g.querySelector('form'),confirm=g.querySelector('#nm-tv-pin-confirm'),submit=g.querySelector('button'),pin=g.querySelector('#nm-tv-pin'),err=g.querySelector('#nm-tv-pin-error');
    title.textContent='Enter your TV access PIN';note.textContent='Enter the four-digit PIN you created for Natural Meli TV.';confirm.style.display='none';confirm.required=false;submit.textContent='Unlock TV';pin.value='';err.textContent='';
    form.onsubmit=function(e){e.preventDefault();if(busy)return;var a=pin.value;if(!/^\d{4}$/.test(a)){err.textContent='Enter exactly four digits.';return}busy=true;submit.disabled=true;api('/api/member/tv-pin/verify',{pin:a}).then(function(){unlock()},function(x){err.textContent=x.message||'PIN verification failed.'}).finally(function(){busy=false;submit.disabled=false})};
  }
  function unlock(){unlocked=true;if(gate){gate.remove();gate=null}}
  function lock(){unlocked=false;if(gate){gate.remove();gate=null}}
  function enter(){
    if(unlocked||busy)return;
    if(!member()){rememberReturn();return}
    var n=++serial;
    build();
    api('/api/member/tv-pin',null,'GET').then(function(j){if(n!==serial||document.body.dataset.page!=='lives')return;if(j.configured)showVerify();else showSetup()},function(x){if(gate)gate.querySelector('#nm-tv-pin-error').textContent=x.message||'TV access could not be checked. Please try again.'});
  }
  function sync(){
    var next=document.body.dataset.page||'home';
    if(next!==page){if(page==='lives')lock();page=next}
    if(page==='lives'&&!unlocked)enter();
  }
  new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-page']});
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-go="lives"]');
    if(b){setTimeout(sync,0)}
  },true);
  addEventListener('pagehide',lock);
  addEventListener('nmsession',function(){if(page==='lives'&&!unlocked)enter()});
  var returnToTv=false;try{returnToTv=new URLSearchParams(location.search).get('tv')==='1'}catch(e){}
  if(returnToTv){
    var resume=function(){if(!member())return;removeEventListener('nmsession',resume);window.nmGo('lives')};
    if(member())resume();else addEventListener('nmsession',resume);
  }
  sync();
})();
