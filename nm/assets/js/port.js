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
['f-login','f-signup'].forEach(function(id){var f=document.getElementById(id);if(!f)return;var p=el('p');p.setAttribute('role','status');var g=btn('',function(){p.textContent='Google sign-in is not connected yet.'});g.className='nmg';g.innerHTML='<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571.001-.001.002-.001.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/></svg><span>Continue with Google</span>';var note=el('p','By continuing with Google you confirm you are 18 or older and accept the community rules and Terms.');note.className='alt nm-google-note';f.append(g,note,p)});
})();
