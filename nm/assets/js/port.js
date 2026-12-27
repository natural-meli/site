/* age gate: the Exit button */
(function(){
function el(t,x){var e=document.createElement(t);if(x)e.textContent=x;return e}
function btn(x,fn){var b=el('button',x);b.type='button';b.onclick=fn;return b}
var no=document.getElementById('ag-no');if(no)no.onclick=function(){var x=el('div');x.className='nmx';x.setAttribute('role','alertdialog');
x.append(el('h2','You have chosen not to enter Natural MELI.'),el('p','We respect your decision. This website is for adults 18+ only.'),btn('Leave website',function(){location.replace('https://www.google.com')}));
var gate=document.getElementById('ag');gate.textContent='';gate.append(x)};
})();
/* notifications, Google sign-in and install: the backend fills window.nmNotes */
(function(){
function el(t,x){var e=document.createElement(t);if(x)e.textContent=x;return e}
function btn(x,fn){var b=el('button',x);b.type='button';b.onclick=fn;return b}
var dlg=el('dialog');dlg.className='nmd';document.body.appendChild(dlg);
function show(title,lines){dlg.textContent='';dlg.append(btn('Close',function(){dlg.close()}),el('h2',title));lines.forEach(function(t){dlg.append(el('p',t))});if(!dlg.open)dlg.showModal()}
var bar=document.querySelector('#nm .theme');
if(bar){var env=btn('✉',function(){window.nmMessages()});env.className='theme';env.setAttribute('aria-label','Messages');bar.before(env);var n=btn('🔔',function(){window.nmNotifications()});n.className='theme';n.setAttribute('aria-label','Notifications');bar.before(n)}
['f-login','f-signup'].forEach(function(id){var f=document.getElementById(id);if(!f)return;var p=el('p');p.setAttribute('role','status');var g=btn('Continue with Google',function(){p.textContent='Google sign-in is not connected yet.'});g.className='nmg';f.append(g,p)});
})();
