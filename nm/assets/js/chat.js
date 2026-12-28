/* Private messages between a member and the model. Replies are written in CMS > Messages. */
(function(){
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(x,c,l){var b=el('button',c,x);b.type='button';if(l)b.setAttribute('aria-label',l);return b}
var box=el('div');box.id='nmchat';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Messages with Natural Meli');
var panel=el('section'),head=el('header'),who=el('div','who'),log=el('div','log'),note=el('p','note'),form=el('form'),input=el('textarea'),send=btn('\u27A4','send','Send');
who.append(el('b','notranslate','Natural Meli'),el('small','','Private messages'));
var clear=btn('Clear','clr'),close=btn('\u00D7','x','Close messages');
head.append(el('span','av','\uD83C\uDF38'),who,clear,close);
input.rows=1;input.placeholder='Write a message\u2026';input.maxLength=2000;input.setAttribute('aria-label','Message');send.type='submit';note.setAttribute('role','status');
log.setAttribute('aria-live','polite');form.append(input,send);panel.append(head,log,note,form);box.append(panel);document.body.appendChild(box);
var timer=null,sig='',busy=false;
function badge(n){document.querySelectorAll('#dash [data-d=chat],#nm button[aria-label="Messages"],.nmfab button[aria-label="Member Messages"]').forEach(function(b){if(n>0)b.setAttribute('data-n',n>9?'9+':n);else b.removeAttribute('data-n')})}
function time(v){var d=new Date(v);return v&&!isNaN(d)?d.toLocaleString([], {day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):''}
function draw(list){
var s=list.map(function(m){return m.id}).join();if(s===sig&&log.childNodes.length)return;sig=s;log.textContent='';
if(!list.length)log.append(el('p','empty','No messages yet. Say hello \uD83D\uDC4B'));
list.forEach(function(m){var mine=m.from==='fan',d=el('div','msg'+(mine?' me':''));d.append(el('p','',m.text||'[attachment]'),el('small','',[mine?'You':'Natural Meli',time(m.created_at||m.sent_at)].filter(Boolean).join(' \u00B7 ')));log.append(d)});
log.scrollTop=log.scrollHeight}
function load(){return window.nmApi('/api/member/chat',0,'GET').then(function(j){if(box.hidden)return;note.textContent='';draw(j.messages||[]);badge(0);if(j.unread)window.nmApi('/api/member/chat/read').catch(function(){})},function(x){note.textContent=x.message})}
function shut(){box.hidden=true;clearInterval(timer);document.documentElement.style.overflow=''}
window.nmChat=function(){box.hidden=false;sig='';log.textContent='';log.append(el('p','empty','Loading\u2026'));note.textContent='';document.documentElement.style.overflow='hidden';load();clearInterval(timer);timer=setInterval(function(){if(!document.hidden)load()},5000);setTimeout(function(){input.focus()},50)};
close.onclick=shut;box.addEventListener('click',function(e){e.stopPropagation();if(e.target===box)shut()});
addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden)shut()});
clear.onclick=function(){if(confirm('Clear this conversation from your screen?'))window.nmApi('/api/member/chat/clear',{scope:'me'}).then(function(){sig='';load()},function(x){note.textContent=x.message})};
input.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit()}});
form.addEventListener('submit',function(e){e.preventDefault();e.stopPropagation();var v=input.value.trim();if(!v||busy)return;busy=true;send.disabled=true;
window.nmApi('/api/member/chat/messages',{message_body:v}).then(function(){input.value='';sig='';return load()},function(x){note.textContent=x.message}).then(function(){busy=false;send.disabled=false})});
addEventListener('nmsession',function(){if(window.nmStore.getItem('nmSession')!=='1'){shut();badge(0)}});
function peek(){if(box.hidden&&!document.hidden&&window.nmHasToken&&window.nmHasToken())window.nmApi('/api/member/chat',0,'GET').then(function(j){badge(Number(j.unread)||0)}).catch(function(){})}
setTimeout(peek,2500);setInterval(peek,30000);
})();
