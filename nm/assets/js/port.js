/* shop: filled from the server by member.js */
(function(){var s=document.createElement('section');s.id='buy-c';s.hidden=true;var h=document.createElement('h2');h.textContent='Membership and tokens';var g=document.createElement('div');g.className='bk';s.append(h,g);var at=document.getElementById('ads-bottom');if(at)at.before(s);
document.addEventListener('click',function(e){var b=e.target.closest('button');if(b&&b.textContent==='Buy TK'){e.preventDefault();e.stopPropagation();window.nmCheckout('Tokens')}},true)})();
/* give the added sections the same structure as the gallery */
['books-c','buy-c'].forEach(function(id){var s=document.getElementById(id);if(!s)return;var h=s.querySelector('h2'),r=s.querySelector('.bk'),w=el2('w'),d=el2('hd');d.append(h);w.append(d,r);r.className='row bk';s.append(w);s.className='col'});
function el2(c){var e=document.createElement('div');e.className=c;return e}
/* information pages (text from the main site) and exit screen */
(function(){
var L={"s2257":{"title":"18 U.S.C. § 2257 Compliance Statement","body":["All models, actors and other persons who appear in any visual depiction on this website were at least eighteen (18) years of age at the time the depiction was created.","Records required under 18 U.S.C. § 2257 and 28 C.F.R. Part 75 are maintained by the Custodian of Records. Custodian requests may be sent through: Email: allmelinatural@gmail.com · Telegram: @fluffymelina · WhatsApp: +1 (860) 689-8246."]},"dmca":{"title":"DMCA and Content Removal","body":["If you believe content on this site infringes your copyright, or you want something removed, email allmelinatural@gmail.com with: a description of the work, where it appears on this site, your contact details, a statement that you act in good faith, and a statement under penalty of perjury that your notice is accurate and that you own or represent the owner of the rights.","To report leaked or redistributed Natural MELI content, use the same email address. Valid notices are acted on promptly."]},"rules":{"title":"Community rules","body":["Adults only. You must be 18 or older.","Be respectful. No harassment, hate, threats or pressure on the management or other fans.","Keep content private. Never copy, record, share or sell anything from this site.","No spam, ads or links to other creators or sites.","Do not ask for or share personal details such as home address, workplace or private accounts.","Only pay using the details sent to your Wallet, and only after you have made a request.","Keep private chats private. Do not post or share messages from them."]}};
function el(t,x){var e=document.createElement(t);if(x)e.textContent=x;return e}
function btn(x,fn){var b=el('button',x);b.type='button';b.onclick=fn;return b}
var dlg=el('dialog');dlg.className='nmd';document.body.appendChild(dlg);var foot=el('footer');foot.className='nml';
Object.keys(L).forEach(function(k){var d=L[k];foot.append(btn(d.title,function(){dlg.textContent='';dlg.append(btn('Close',function(){dlg.close()}),el('h2',d.title));
(d.body||d.sections||[]).forEach(function(p){if(typeof p==='string')dlg.append(el('p',p));else Object.values(p).flat().forEach(function(t){dlg.append(el('p',String(t)))})});dlg.showModal()}))});
var at=document.getElementById('ads-bottom');if(at)at.after(foot);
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
var ask;addEventListener('beforeinstallprompt',function(e){e.preventDefault();ask=e});
var foot=document.querySelector('.nml');if(foot)foot.append(btn('Install app',function(){if(ask){ask.prompt();ask=null}else show('Install app',['Open your browser menu and choose "Add to Home Screen" or "Install app".'])}));
})();
