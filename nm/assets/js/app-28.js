
(function(){
var d=document.getElementById('dash');if(!d)return;var $=function(s){return d.querySelector(s)},P=d.dataset.plan;
function get(k){try{return window.nmStore.getItem(k)||''}catch(e){return''}}
function put(k,v){try{window.nmStore.setItem(k,v)}catch(e){}}
var r2=$('.r2'),lang=$('[data-d=lang]');r2.insertBefore($('.av'),lang);r2.insertBefore($('.who'),lang);
$('.brand').lastChild.textContent='';$('.brand').insertAdjacentHTML('beforeend','<span>Natural <b>MELI</b></span>');
$('[data-d=theme] svg').innerHTML='<path class="moon" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/></g>';
var ic=document.createElement('div');ic.className='ic';ic.appendChild($('[data-d=bell]'));ic.appendChild($('[data-d=chat]'));$('.who').appendChild(ic);$('.bar2 i').appendChild($('.pct'));
window.nmBadge=function(n,m){[['bell',n],['chat',m]].forEach(function(x){var b=$('[data-d='+x[0]+']');if(x[1]>0)b.setAttribute('data-n',x[1]>99?'99+':x[1]);else b.removeAttribute('data-n')})};
['bell','chat'].forEach(function(k){$('[data-d='+k+']').addEventListener('click',function(){this.removeAttribute('data-n')})});
$('[data-d=bell]').addEventListener('click',function(e){e.stopPropagation();window.nmNotifications()});
$('[data-d=chat]').addEventListener('click',function(e){e.stopPropagation();window.nmMessages()});
var menu=document.querySelector('#dash-menu>div');
[['Account',function(){open()}],['Notifications',function(){$('[data-d=bell]').click()}],['Live chat',function(){$('[data-d=chat]').click()}]].forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x[0];b.onclick=function(){document.getElementById('dash-menu').classList.remove('open');x[1]()};menu.insertBefore(b,menu.lastChild)});
var a=document.createElement('div');a.id='acct';a.hidden=true;a.className='notranslate';document.body.appendChild(a);
var price={Regular:'$0, forever',Premium:'$14.99 / month',VIP:'$49.99 / month'}[P];
function btn(t,k,c){return '<button type="button" class="'+(c||'')+'" data-k="'+k+'">'+t+'</button>'}
function row(t,k){return btn('<span>'+t+'</span><span>\u203A</span>',k,'row2')}
function open(){
P=d.dataset.plan;price={Regular:'$0, forever',Premium:'Premium membership',VIP:'VIP membership'}[P];var ex=window.nmEnt&&window.nmEnt.expires_at;
if(!get('nmSince'))put('nmSince',new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}));
a.innerHTML='<nav>'+btn('Account','top','on')+btn('Profile','edit')+btn('Subscription','plans')+btn('Wallet & payments','wallet')+btn('Notifications','bell')+btn('Watch history','hist')+btn('Log out','out')+btn('Close \u2715','close')+'</nav><main><div class="full"><h1>Account</h1><p>Manage your profile, subscription and preferences.</p></div>'
+'<section class="who2"><button type="button" class="ph" data-k="cam" aria-label="Change photo"></button><div><h2></h2><p>Member since '+get('nmSince')+'</p><p>Level 1, '+$('.pct').textContent+' complete</p></div></section>'
+'<section><p>Membership status</p><div class="plan">'+P+'</div><dl><dt>Plan</dt><dd>'+P+'</dd><dt>Amount</dt><dd>'+price+'</dd><dt>Renewal date</dt><dd>'+(ex?new Date(ex).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'No renewal')+'</dd></dl>'+btn('Manage subscription','plans','cta')+'</section>'
+'<section id="acct-h"><h2>Recent activity</h2><p>No activity yet. Videos you watch will show here.</p></section>'
+'<section><h2>Settings & preferences</h2>'+row('Edit profile','edit')+row('Notification settings','bell')+row('Wallet & payments','wallet')+'</section><p class="full" role="status"></p></main>';
var n=get('nmName')||'Member',ph=get('nmPhoto'),p=a.querySelector('.ph');a.querySelector('.who2 h2').textContent=n;
if(ph)p.style.backgroundImage='url('+ph+')';else p.textContent=n.charAt(0).toUpperCase();a.hidden=false}
a.onclick=function(e){var b=e.target.closest('[data-k]');if(!b)return;var k=b.dataset.k;
if(k==='cam'){$('input').click()}
else if(k==='edit'){var n=prompt('Your display name',get('nmName'));if(n&&n.trim()){put('nmName',n.trim());if(window.nmSaveProfile)window.nmSaveProfile({full_name:n.trim()});dispatchEvent(new Event('nmsession'));open()}}
else if(k==='wallet'){a.hidden=true;window.nmWallet()}
else if(k==='plans'){a.hidden=true;window.nmCheckout?window.nmCheckout(''):window.nmGo('plans')}
else if(k==='bell'){a.hidden=true;$('[data-d=bell]').click()}
else if(k==='out'){a.hidden=true;$('[data-d=out]').click()}
else if(k==='close'){a.hidden=true}
else if(k==='top'){a.scrollTop=0}
else if(k==='hist'){a.querySelector('#acct-h').scrollIntoView()}
else{var s=a.querySelector('[role=status]');s.textContent='This needs a server connection and is not set up yet.';s.scrollIntoView()}};
$('.pic').setAttribute('role','button');$('.pic').setAttribute('aria-label','Open account');$('.pic').tabIndex=0;
$('.pic').onclick=open;$('.pic').onkeydown=function(e){if(e.key==='Enter')open()};
new MutationObserver(function(){if(!a.hidden)setTimeout(open,0)}).observe($('.pic'),{attributes:true,attributeFilter:['style']});
})();
