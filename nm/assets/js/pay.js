/* One payment screen for the whole site: plan / tokens -> method -> pay -> status, plus the wallet. */
(function(){
var dlg,run=0;
function api(p,d,m){return window.nmApi(p,d,m)}
function get(p){return api(p,0,'GET')}
function signed(){return !!(window.nmHasToken&&window.nmHasToken())}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(x,fn,c){var b=el('button',c||'pbtn',x);b.type='button';b.onclick=fn;return b}
function money(x){return (!x.currency||x.currency==='USD'?'$':x.currency+' ')+x.price}
var OPEN=['pending','under_review','awaiting_payment'];
var METHODS={
crypto:['\u20bf','Crypto','NOWPayments. Confirms automatically.',['Invoice','Pay with crypto','Confirmation','Access']],
gift:['\ud83c\udf81','Gift card','Send a photo and the code. Checked by hand.',['Buy card','Upload photo + code','We verify','Access']],
card:['\ud83d\udcb3','Card','Secure checkout page.',['Checkout','Payment','Confirmation','Access']],
tokens:['\ud83e\ude99','Tokens','Use your token balance.',['Confirm','Tokens used','Access']]};

/* methods added in CMS > Payment Methods, if the server sends them to members */
function extras(o){
var sent=o.methods||o.payment_methods;
var from=Array.isArray(sent)?Promise.resolve(sent):get('/api/member/payment-methods').then(function(j){return j.items||j.methods||[]});
return from.catch(function(){return []}).then(function(list){return list.filter(function(x){
if(!x||!x.method_name||String(x.is_active)==='0'||x.is_active===false)return false;
return !((x.method_type==='giftcard'&&o.gift)||(x.method_type==='paygate'&&o.card))})})}

function sheet(title,back){
var my=++run;
if(!dlg){dlg=el('dialog','nmpay');dlg.setAttribute('aria-label','Payments');document.body.appendChild(dlg);
dlg.addEventListener('close',function(){run++;dlg.remove();dlg=null})}
dlg.textContent='';
var h=el('header'),x=btn('\u2715',function(){dlg.close()},'pico');x.setAttribute('aria-label','Close');
var b=el('button','pico','\u2190');b.type='button';b.setAttribute('aria-label','Back');b.onclick=back||null;b.style.visibility=back?'':'hidden';
h.append(b,el('h2','',title),x);
var body=el('div','pbody');dlg.append(h,body);if(!dlg.open)dlg.showModal();
body.live=function(){return my===run&&!!dlg};return body}
function loading(body){var s=el('div','pspin');s.setAttribute('role','status');s.setAttribute('aria-label','Loading');body.append(s);return s}
function note(body,text,kind){var p=el('p','pnote'+(kind?' '+kind:''),text);p.setAttribute('role','status');body.append(p);return p}
function fail(body,x,retry){body.textContent='';note(body,x.message||'Something went wrong.','bad');body.append(btn('Try again',retry))}

/* step 1: choose what to buy */
function shop(tok,want){
var body=sheet(tok?'Buy tokens':'Choose your plan');loading(body);
var again=function(){shop(tok,want)};
Promise.all([get(tok?'/api/token-packages':'/api/plans'),get('/api/member/checkout/options'),get('/api/member/wallet').catch(function(){return {}})]).then(function(r){
return extras(r[1]||{}).then(function(more){
if(!body.live())return;body.textContent='';
var items=((tok?r[0].packages:r[0].plans)||[]).filter(function(x){return Number(x.price)>0}),o=r[1]||{},bal=Number(r[2].token_balance||0);
var tabs=el('div','ptabs');tabs.append(btn('Membership',function(){upgrade('')},tok?'':'on'),btn('Tokens',function(){shop(true)},tok?'on':''),btn('My wallet',wallet,''));
body.append(tabs,el('p','pbal','Balance: '+bal+' tokens'));
if(!items.length)return note(body,'Nothing is available to buy right now.');
var w=String(want||'').toLowerCase(),list=el('div','pgrid');
items.forEach(function(x){
var c=el('button','pcard'+(w&&String(x.name).toLowerCase().indexOf(w)>-1?' on':''));c.type='button';
c.append(el('strong','',x.name),el('span','pprice',money(x)));
if(tok&&x.token_amount)c.append(el('small','',x.token_amount+' tokens'+(Number(x.bonus_tokens)?' + '+x.bonus_tokens+' bonus':'')));
else if(x.duration_days)c.append(el('small','',x.duration_days+' days'));
c.onclick=function(){methods({tok:tok,item:x,o:o,bal:bal,want:want,more:more})};list.append(c)});
body.append(list)})}).catch(function(x){if(body.live())fail(body,x,again)})}

function cost(s){var i=s.item,v=Number(s.o.token_value);return Number(i.token_price)||(v>0?Math.ceil(Number(i.price)/v):0)}
function summary(body,s){var d=el('div','psum');d.append(el('span','',s.item.name),el('strong','',money(s.item)));body.append(d)}

/* upgrade / extend: opens over the current page */
var TIERS=['Regular','Premium','VIP'],FEATURES={Premium:['All premium photos','Full videos','All stories','Early access'],VIP:['Everything in Premium','Private sessions','Daily new content','24/7 access']};
function upgrade(want){
var body=sheet('Upgrade plan');loading(body);
Promise.all([get('/api/plans'),get('/api/member/checkout/options'),get('/api/member/wallet').catch(function(){return {}}),get('/api/member/entitlements').catch(function(){return window.nmEnt||{}})]).then(function(r){
return extras(r[1]||{}).then(function(more){
if(!body.live())return;body.textContent='';
var o=r[1]||{},bal=Number(r[2].token_balance||0),ent=r[3]||{},rank=ent.rank==='vip'?3:ent.rank==='premium'?2:ent.rank?1:(window.nmRank||1);
var end=ent.expires_at&&new Date(ent.expires_at);if(end&&end<new Date())rank=1;
var plans=(r[0].plans||[]).filter(function(x){return Number(x.price)>0});
var tabs=el('div','ptabs');tabs.append(btn('Membership',function(){upgrade(want)},'on'),btn('Tokens',function(){shop(true)},''),btn('My wallet',wallet,''));
body.append(tabs,el('p','pnow','Your plan: '+TIERS[rank-1]+(rank>1&&end?' \u00b7 active until '+end.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):'')));
var shown=0,grid=el('div','ptiers');
[2,3].forEach(function(n){if(n<rank)return;var name=TIERS[n-1],mine=plans.filter(function(x){return String(x.name).toLowerCase().indexOf(name.toLowerCase())>-1}).sort(function(a,b){return a.price-b.price});
if(!mine.length)return;shown++;
var box=el('section','ptier'+(String(want).toLowerCase()===name.toLowerCase()?' on':''));box.dataset.t=name;
box.append(el('h3','',n===rank?'Extend your '+name+' plan':'Upgrade to '+name));
var ul=el('ul');var f=mine[0].features;if(typeof f==='string'){try{f=JSON.parse(f)}catch(e){f=f.split(/\n|,/)}}
(f&&f.length?f:FEATURES[name]).forEach(function(x){ul.append(el('li','',String(x)))});box.append(ul);
mine.forEach(function(x){var days=x.duration_days?x.duration_days+' days':'';var c=btn('',function(){methods({tok:false,item:x,o:o,bal:bal,want:name,more:more,up:true})},'pbtn');
c.textContent=(n===rank?'Add ':'Get ')+(days||x.name)+' \u00b7 '+money(x);box.append(c)});
grid.append(box)});
body.append(grid);if(!shown)note(body,'Nothing is available to buy right now.')})}).catch(function(x){if(body.live())fail(body,x,function(){upgrade(want)})})}

/* step 2: choose how to pay */
function methods(s){
var body=sheet('How do you want to pay?',function(){s.up?upgrade(s.want):shop(s.tok,s.want)});summary(body,s);
var list=el('div','plist'),any=false;
['crypto','gift','card','tokens'].forEach(function(k){
var on=k==='tokens'?!s.tok&&!!(s.o.tokens||s.o.tokens_on):!!s.o[k];if(!on)return;any=true;
var m=METHODS[k],c=el('button','prow');c.type='button';var t=el('span');
var sub=k==='tokens'&&cost(s)?cost(s)+' tokens (you have '+s.bal+')':m[2];
t.append(el('strong','',m[1]),el('small','',sub));c.append(el('i','',m[0]),t,el('b','','\u203a'));
c.onclick=function(){confirmStep(s,k)};list.append(c)});
(s.more||[]).forEach(function(x){any=true;
var c=el('button','prow'),t=el('span'),i=el('i','','\ud83d\udcb5');c.type='button';
if(/^(https:\/\/|data:image\/)/.test(x.logo_url||'')){var im=el('img');im.src=x.logo_url;im.alt='';i.textContent='';i.append(im)}
t.append(el('strong','',x.method_name),el('small','',String(x.instructions||'').slice(0,70)));c.append(i,t,el('b','','\u203a'));
c.onclick=function(){confirmStep(s,String(x.id),x)};list.append(c)});
body.append(list);if(!any)note(body,'No payment method is switched on right now. Please try again later.')}

/* step 3: explain the flow, then create the request */
function confirmStep(s,k,x){
var m=x?['',x.method_name,'',['Pay','Send proof','We verify','Access']]:METHODS[k],body=sheet(m[1],function(){methods(s)});summary(body,s);
var ol=el('ol','psteps');m[3].forEach(function(x){ol.append(el('li','',x))});body.append(ol);
var tip=x?[x.payment_details,x.instructions].filter(Boolean).join('\n\n'):s.o[k+'_note'];if(tip)note(body,tip);
var need=cost(s);
if(k==='tokens'&&need&&s.bal<need){note(body,'You need '+need+' tokens and have '+s.bal+'.','bad');body.append(btn('Buy tokens',function(){shop(true)}));return}
var brand;
if(k==='gift'){var lab=el('label','','Which gift card are you sending?');brand=el('input');brand.maxLength=120;brand.placeholder=String(s.o.gift_brands||'Card name');lab.append(brand);body.append(lab)}
var msg=el('p','pnote bad');msg.hidden=true;
var label=x?'I\u2019m ready to send proof':k==='tokens'?'Pay '+(need?need+' ':'with ')+'tokens':k==='gift'?'Continue to upload':k==='crypto'?'Generate invoice':'Continue to checkout';
var go=btn(label,function(){
if(brand&&!brand.value.trim()){msg.hidden=false;msg.textContent='Tell us which gift card it is.';brand.focus();return}
go.disabled=true;msg.hidden=true;go.textContent='Please wait\u2026';
var before={};
get('/api/member/payment-requests').then(function(j){(j.items||[]).forEach(function(q){before[q.id]=1})}).catch(function(){before=null}).then(function(){
return api('/api/member/checkout',{purchase_type:s.tok?'tokens':'subscription',purchase_reference:String(s.item.id),method:k,payment_method_id:x?x.id:undefined,request_note:brand?brand.value.trim():''})}).then(function(j){
var id=j.id||j.request_id||j.payment_request_id||(j.request&&j.request.id);
return get('/api/member/payment-requests').then(function(l){
var q=(l.items||[]).filter(function(x){return id?String(x.id)===String(id):before&&!before[x.id]})[0];done(s,k,j,q,x)},function(){done(s,k,j,null,x)})
}).catch(function(x){go.disabled=false;go.textContent=label;msg.hidden=false;msg.textContent=x.message})},'pbtn');
body.append(msg,go)}

/* step 4: pay, send proof, follow the status */
function done(s,k,j,q,x){
if(window.nmRefresh)window.nmRefresh();
if(!dlg)return;
var body=sheet(k==='gift'?'Upload your gift card':'Almost done',null);summary(body,s);
var st=q&&q.status;
if(st==='approved'||st==='completed'){note(body,'Payment confirmed. Your access is unlocked.','good');body.append(btn('Done',function(){dlg.close()}));return}
if(j.url&&/^https:/.test(j.url)){var a=el('a','pbtn','Open secure payment page');a.href=j.url;a.target='_blank';a.rel='noopener';body.append(a);
note(body,k==='crypto'?'Pay on the page that opens, then come back here. Access unlocks once the payment is confirmed.':'Complete payment on the page that opens, then come back here.')}
else if(k!=='gift'&&!x)note(body,'Your request was created. Follow it in your wallet.','good');
if(q&&q.admin_instructions)note(body,q.admin_instructions);
if(x){var g=x.method_type==='giftcard';if(q)body.append(proof(q,g,function(){done(s,'sent',j,null)}));else note(body,'Request created. Open your wallet to send proof.')}
if(k==='gift'){if(q)body.append(proof(q,true,function(){done(s,'sent',j,null)}));else note(body,'Request created. Open your wallet to upload the photo and code.')}
if(k==='sent'){body.textContent='';summary(body,s);note(body,'Sent. We will check it and unlock your access once it is approved.','good')}
body.append(btn('View payment status',wallet,'pbtn ghost'))}

function shrink(file){return new Promise(function(ok,no){
var u=URL.createObjectURL(file),i=new Image();
i.onload=function(){var max=1600,q=.85,out;URL.revokeObjectURL(u);
do{var k=Math.min(1,max/Math.max(i.width,i.height)),c=el('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);
var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);max*=.8;q-=.07}
while(out.length>1300000&&max>400);ok(out)};
i.onerror=function(){URL.revokeObjectURL(u);no(new Error('That file is not a picture we can read.'))};i.src=u})}

function proof(q,gift,after){
var f=el('form','pform'),a=el('label','',gift?'Gift card code':'Transaction reference'),ref=el('input'),b=el('label','',gift?'Photo of the card':'Receipt picture'),file=el('input'),msg=el('p','pnote bad'),send=el('button','pbtn','Send proof');
ref.autocomplete='off';file.type='file';file.accept='image/*';msg.hidden=true;a.append(ref);b.append(file);f.append(a,b,msg,send);
f.onsubmit=function(e){e.preventDefault();e.stopPropagation();
var pic=file.files[0],code=ref.value.trim();
function bad(t){msg.hidden=false;msg.textContent=t;send.disabled=false}
if(gift&&(!pic||!code))return bad('Add both the photo and the code.');
if(!pic&&!code)return bad('Add a reference or a picture.');
send.disabled=true;msg.hidden=true;
(pic?shrink(pic):Promise.resolve('')).then(function(data){return api('/api/member/payment-requests/'+q.id+'/receipt',{transaction_reference:code,receipt_file_url:data})}).then(after,function(x){bad(x.message)})};
return f}

/* wallet: balance, requests, history */
function wallet(){
var body=sheet('Wallet & payments',function(){shop(false)});loading(body);
Promise.all([get('/api/member/wallet'),get('/api/member/payment-requests')]).then(function(r){
if(!body.live())return;body.textContent='';if(window.nmRefresh)window.nmRefresh();
var top=el('div','psum');top.append(el('span','','Token balance'),el('strong','',r[0].token_balance+' tokens'));
var two=el('div','ptabs');two.append(btn('Buy tokens',function(){shop(true)},''),btn('Upgrade plan',function(){upgrade('')},''),btn('Refresh',wallet,''));
body.append(top,two,el('h3','','Payment requests'));
var rows=r[1].items||[];if(!rows.length)note(body,'No requests yet.');
rows.forEach(function(q){
var box=el('article','pitem'),h=el('div');h.append(el('strong','',q.item_title||q.purchase_type||'Payment'),el('em','s-'+q.status,String(q.status).replace(/_/g,' ')));
box.append(h,el('small','',q.payment_mode==='tokens'?q.token_cost+' tokens':q.amount?money({price:q.amount,currency:q.currency}):''));
if(q.admin_instructions)box.append(el('p','',q.admin_instructions));
if(q.admin_response)box.append(el('p','',q.admin_response));
if(OPEN.indexOf(q.status)>-1){
var gift=/gift/i.test((q.payment_method_id||'')+' '+(q.method_name||'')),d=el('details');
d.append(el('summary','',gift?'Upload photo + code':'Send proof of payment'),proof(q,gift,wallet));box.append(d);
if(q.status!=='awaiting_payment')box.append(btn('Cancel request',function(){api('/api/member/payment-requests/'+q.id+'/cancel').then(wallet,function(x){note(box,x.message,'bad')})},'pbtn ghost'))}
body.append(box)});
var tx=r[0].transactions||[];body.append(el('h3','','Token history'));if(!tx.length)note(body,'No transactions yet.');
tx.forEach(function(t){var p=el('div','ptx');p.append(el('span','',String(t.created_at).slice(0,10)+' \u00b7 '+(t.description||t.transaction_type)),el('b','',t.token_amount+' TK'));body.append(p)})
}).catch(function(x){if(body.live())fail(body,x,wallet)})}

/* entry points used by the rest of the site */
window.nmCheckout=function(name,isTok){
if(!signed())return window.nmAuth('signup');
var tok=isTok||/token|\btk\b/i.test(name||'');if(tok)shop(true,'');else upgrade(/^plans?$/i.test(name||'')?'':name||'')};
window.nmWallet=function(){if(!signed())return window.nmAuth('signup');wallet()};
addEventListener('nmsession',function(){if(!signed()&&dlg)dlg.close()});
/* links such as index.html#pay=VIP (from the stories page) open checkout once signed in */
var m=/^#pay(?:=(\w+))?$/.exec(location.hash);
if(m){var tries=0,t=setInterval(function(){if(signed()){clearInterval(t);history.replaceState(history.state,'',location.pathname);window.nmCheckout(m[1]||'')}else if(++tries>40){clearInterval(t);window.nmAuth('login')}},250)}
})();
/* signed-in home: always-visible way to upgrade, buy tokens and see payments */
(function(){
var at=document.getElementById('tiers');if(!at)return;
var bar=document.createElement('div');bar.id='nm-paybar';
[['Upgrade plan',function(){window.nmCheckout('')}],['Buy tokens',function(){window.nmCheckout('Tokens')}],['Wallet',function(){window.nmWallet()}]].forEach(function(a){var b=document.createElement('button');b.type='button';b.textContent=a[0];b.onclick=a[1];bar.appendChild(b)});
at.before(bar);
})();
/* every "plans" link: a signed-in member gets the pop-up where they are */
addEventListener('load',function(){
var go=window.nmGo;window.nmGo=function(g){if(g==='plans'&&window.nmHasToken&&window.nmHasToken())return window.nmCheckout('');return go&&go.apply(this,arguments)};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-go="plans"],[data-to="plans"]');if(b&&window.nmHasToken&&window.nmHasToken()){e.preventDefault();e.stopImmediatePropagation();window.nmCheckout('')}},true);
if(window.nmRank>1)dispatchEvent(new Event('nmplan'));
});
