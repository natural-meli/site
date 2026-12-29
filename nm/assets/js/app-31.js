
window.nmDress=function(room,r,say,priv){
if(['velvet','mirage','vault'].indexOf(r.id)<0)return;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(x,fn,c,l){var b=el('button',c,x);b.type='button';if(l)b.setAttribute('aria-label',l);b.onclick=fn||function(){say('Coming soon')};return b}
function box(c){var d=el('div',c);d.append.apply(d,[].slice.call(arguments,1));return d}
var q=function(s){return room.querySelector(s)},stage=q('.stage'),acts=q('.acts'),rule=q('.rule'),log=q('.log'),foot=q('.foot'),form=q('form'),inp=q('input'),send=form.querySelector('.go');
room.dataset.room=r.id;
var likes=0;function like(f){var b=btn(f(0),function(){likes=1-likes;b.textContent=f(likes)},'',"Like");return b}
var mute=btn('\u{1F507}',function(){mute.textContent=mute.textContent==='\u{1F507}'?'\u{1F50A}':'\u{1F507}'},'','Sound');
var full=btn('\u26F6',function(){if(stage.requestFullscreen)stage.requestFullscreen();else say('Full screen is not supported here')},'','Full screen');
function fav(){var k='nm_fav_'+r.id,on=false;try{on=localStorage.getItem(k)==='1'}catch(e){}
var b=btn(on?'\u2605':'\u2606',function(){on=!on;b.textContent=on?'\u2605':'\u2606';b.setAttribute('aria-pressed',on);try{localStorage.setItem(k,on?'1':'0')}catch(e){}say(on?'Added to favourites':'Removed from favourites')},'','Favourite');b.setAttribute('aria-pressed',on);return b}
var emo=btn('\u{1F60A}',function(){inp.value+='\u{1F60A}';inp.focus()},'','Add emoji');
send.setAttribute('aria-label','Send');
acts.textContent='';
if(r.id==='velvet'){
send.textContent='\u2191';
acts.append(like(function(n){return(n?'\u2665':'\u2661')+' M Love'}),btn('\u25C8 Leave a tip',null,'gold'),btn('\u2727 Send a gift'),btn('Private note \u2197',priv));
var extra=box('bar',el('span','','\u25C9 0'),mute,full);acts.after(extra);
var title=box('bar title',el('span','','CHAT & CHILL CONVERSATION'),el('span','','\u{1F534} 0 HERE'));
var note=el('div','note');note.hidden=true;var tabs=el('div','bar tabs');
['Everyone','Host notes','Activity'].forEach(function(x,k){var b=btn(x,function(){[].forEach.call(tabs.children,function(c){c.classList.toggle('on',c===b)});log.hidden=rule.hidden=k>0;note.hidden=!k;note.textContent=k===1?'No host notes yet.':'No activity yet.'},k?'':'on');tabs.append(b)});
extra.after(title,tabs);log.after(note);
foot.append(el('small','','Be kind. Be present. '),emo);
}else if(r.id==='mirage'){
acts.append(like(function(n){return(n?'\u2665 1':'\u2661 0')+' likes'}),btn('\u25CE Send Tip',null,'gold'),btn('Private \u25BE',priv),box('end',mute,full));
inp.placeholder='Say something nice\u2026';send.textContent='\u27A4';form.insertBefore(emo,send);
var rail=box('rail',btn('\u{1F4AC}',function(){inp.focus()},'','Chat'),like(function(n){return n?'\u2665':'\u2661'}),el('span','','\u{1F465} 0'),fav());
var lounge=box('lounge',rail,box('col2',foot,rule,log));room.append(lounge,box('bar pm',btn('\u2709 Send a private message',priv),btn('Buy TK',function(){window.nmCheckout('Tokens')},'gold')));
}else{
stage.before(el('div','fans','\u265B TOP FANS'));
stage.append(el('span','watch','\u{1F441} 0 watching'),box('av',mute,full));
var react=box('react',like(function(n){return(n?'\u2665\n1':'\u2661\n0')}),btn('\u2728\n3 TK'),(function(){var b=btn('\u{1F441}\n0',function(){say((b.textContent.replace(/\D/g,'')||'0')+' watching now')},'','Viewers');return b})(),btn('\u22EF\nMore'),btn('\u26A1\n10 TK'),btn('\u{1F381}\nGift'));
acts.className='big2';acts.append(btn('\u{1F4B8} Send Tip',null,'gold'),btn('\u{1F512} Private',priv));stage.after(react);react.after(acts);
inp.placeholder='Say something lovely\u2026';send.textContent='\u27A4';form.prepend(emo);form.insertBefore(btn('\u{1F512}',priv,'','Private message'),send);
var head=box('bar',el('h3','','VIP Hour'),el('b','vh-tag','LIVE CHAT'),el('span','','\u{1F441} 0'));
room.append(box('vcard',head,rule,log,foot));
}
};
