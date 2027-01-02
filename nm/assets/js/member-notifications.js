/* Member-only notification centre. It is mounted inside the dashboard and never on the public homepage. */
(function(){
  var panel=null, timer=null, items=[], busy=false;
  function signed(){return !!(window.nmHasToken&&window.nmHasToken()) && !!document.getElementById('dash');}
  function esc(s){return String(s==null?'':s)}
  function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;}
  function bell(){return document.querySelector('#dash [data-d=bell]');}
  function count(){return items.filter(function(x){return !Number(x.is_read)}).length;}
  function paintBadge(){var b=bell();if(!b)return;var n=count();if(n){b.setAttribute('data-n',n>99?'99+':String(n));}else b.removeAttribute('data-n');}
  function close(){if(panel)panel.hidden=true;}
  function open(){if(!signed()){close();return;}if(!panel)build();position();panel.hidden=false;load();}
  function position(){if(!panel)return;var b=bell();if(!b)return;var r=b.getBoundingClientRect(),w=Math.min(420,window.innerWidth-24);panel.style.width=w+'px';panel.style.left=Math.max(12,Math.min(window.innerWidth-w-12,r.right-w))+'px';panel.style.top=Math.min(window.innerHeight-120,r.bottom+10)+'px';panel.style.maxHeight=Math.max(220,window.innerHeight-panel.getBoundingClientRect().top-24)+'px';}
  function destination(n){var t=String(n.related_type||'').toLowerCase(),m=String(n.message||'').toLowerCase();if(t==='story'||/story|book/i.test(n.title||''))return '/stories.html';if(t==='media'||/photo|gallery/i.test(n.title||''))return '/index.html#gallery-c';if(/video/i.test(n.title||'')||/video/i.test(m))return '/index.html#gallery-c';if(/tv|drama|programme/i.test(n.title||''))return '/index.html#drama-c';return '';}

  function isTvPinRecovery(n){return String(n.related_type||'').toLowerCase()==='tv_pin_recovery';}
  function resetCode(n){var m=String(n.message||'').match(/\b(\d{5})\b/);return m?m[1]:'';}
  function continueTvPinReset(n,button){var code=resetCode(n);if(!code){button.textContent='Reset link unavailable';button.disabled=true;return;}if(!window.nmApi){button.textContent='Please refresh and try again';return;}button.disabled=true;button.textContent='Verifying reset…';window.nmApi('/api/member/tv-pin/recovery/verify',{code:code},'POST').then(function(){try{sessionStorage.setItem('nm_tv_verified_recovery_code',code)}catch(e){}if(n.id)window.nmApi('/api/member/notifications/read',{id:n.id},'POST').catch(function(){});if(window.nmNotifications)window.nmNotifications();window.dispatchEvent(new Event('nmtvpinrecoveryverified'));if(document.body.dataset.page!=='lives'){if(window.nmGo)window.nmGo('lives');else location.href='/index.html?tv=1#lives';}}).catch(function(err){button.disabled=false;button.textContent='Continue PIN Reset';var msg=err&&err.message?err.message:'This reset request has expired. Request a new code from Drama TV Series.';var note=button.closest('.nm-notice-item');if(note){var p=note.querySelector('.nm-notice-reset-error');if(!p){p=el('p','nm-notice-reset-error');note.append(p);}p.textContent=msg;}});}
  function build(){
    panel=el('section','nm-notice-panel');panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Member notifications');
    var head=el('header','nm-notice-head');head.append(el('h2','', 'Notifications'));var closeBtn=el('button','nm-notice-close','×');closeBtn.type='button';closeBtn.setAttribute('aria-label','Close notifications');closeBtn.onclick=close;head.append(closeBtn);
    var actions=el('div','nm-notice-actions');var all=el('button','','Mark all as read');all.type='button';all.onclick=function(){if(!window.nmApi)return;window.nmApi('/api/member/notifications/read',{},'POST').then(load).catch(function(){});};actions.append(all);
    var list=el('div','nm-notice-list');list.setAttribute('aria-live','polite');panel.append(head,actions,list);document.body.append(panel);
    document.addEventListener('click',function(e){if(panel&&!panel.hidden&&!panel.contains(e.target)&&!(bell()&&bell().contains(e.target)))close();});
    window.addEventListener('resize',position);window.addEventListener('scroll',position,true);
  }
  function render(){if(!panel)return;var list=panel.querySelector('.nm-notice-list');list.textContent='';if(!items.length){list.append(el('p','nm-notice-empty','You’re all caught up. New stories, photos, videos, messages and account updates will appear here.'));paintBadge();return;}
    items.forEach(function(n){var tvReset=isTvPinRecovery(n);var card=el('article','nm-notice-item'+(!Number(n.is_read)?' unread':''));var title=el('h3','',tvReset?'🔐 TV PIN recovery':esc(n.title||'Natural Meli update'));var msg=el('p','',tvReset?'Your TV PIN reset request is ready. Continue to Drama TV Series to create a new four-digit access PIN. This secure request expires 10 minutes after it was sent.':esc(n.message||''));var meta=el('small','',n.created_at?new Date(String(n.created_at).replace(' ','T')+'Z').toLocaleString(): '');card.append(title,msg,meta);
      var actions=el('div','nm-notice-item-actions');
      if(tvReset){var reset=el('button','nm-notice-tv-reset','Continue PIN Reset');reset.type='button';reset.style.cssText='border:1px solid #e2c76e;border-radius:999px;padding:10px 16px;background:linear-gradient(135deg,#176344,#0b3827);color:#fff;font-weight:800;letter-spacing:.01em;box-shadow:0 6px 18px #0004';reset.onclick=function(){continueTvPinReset(n,reset)};actions.append(reset);}
      else{var view=el('button','','View details');view.type='button';view.onclick=function(){card.classList.toggle('expanded');if(n.id&&!Number(n.is_read)){window.nmApi('/api/member/notifications/read',{id:n.id},'POST').then(function(){n.is_read=1;card.classList.remove('unread');paintBadge();}).catch(function(){});}};actions.append(view);var url=destination(n);if(url){var go=el('a','','Open');go.href=url;actions.append(go);}}
      card.append(actions);list.append(card);
    });paintBadge();
  }
  function load(){if(!signed()||busy||!window.nmApi)return;busy=true;window.nmApi('/api/member/notifications?limit=50',null,'GET').then(function(j){items=j.items||[];render();}).catch(function(){if(panel){var l=panel.querySelector('.nm-notice-list');if(l&&!items.length){l.textContent='Notifications are temporarily unavailable. Please try again.';}}}).finally(function(){busy=false;});}
  window.nmNotifications=function(){if(!signed())return; if(panel&&!panel.hidden){close();return;}open();};
  function session(){if(signed()){if(!timer){load();timer=setInterval(load,25000);}}else{close();items=[];paintBadge();if(timer){clearInterval(timer);timer=null;}}}
  document.addEventListener('DOMContentLoaded',session);window.addEventListener('nmsession',session);window.addEventListener('nmplan',function(){if(panel)position();});session();
})();
