
(function(){
var MINS=30,ACC=1;
/* DRAMA SERIES. All three air every Tuesday, Thursday and Sunday. need: 1 = Regular, 2 = Premium, 3 = VIP.
   To add a video, put its file name or link into videos:[] in episode order. */
var DRAMAS=[
{title:'Golden Hour',slot:0,need:1,videos:[],
tag:'One warm evening can change everything.',
hook:'One drink. One look. Zero self-control.',
about:'A seductive adult drama where stolen glances, slow flirtation and late evening chemistry turn ordinary lives upside down. Old flames return, new temptations arrive, and the softest light hides the boldest desires. Everyone says it was only one drink. Nobody goes home the same.',
line:'GOLDEN HOUR \u2013 Where the heat begins before the sun goes down. Only on Meli tv drama series.',
eps:[['The First Glance','A stranger at the rooftop bar holds her eyes a little too long.'],
['Sunset Invitation','One private message. One address. No explanation.'],
['Warm Hands','A harmless massage turns into a moment neither can forget.'],
['The Red Dress','She dresses to be noticed, and the wrong man notices.'],
['Room 208','A hotel key appears in his jacket pocket.'],
['Slow Dance','The music stops, but their bodies stay close.'],
['Lipstick Evidence','A mark on a collar starts a very long night.'],
['The Ex Returns','He knows exactly what she likes, and he has not forgotten.'],
['Poolside Whispers','Wet skin, bold words and someone watching from the balcony.'],
['Double Date','Two couples, one table, and a foot under it that strays.'],
['After the Second Glass','Honesty gets dangerous when the wine takes over.'],
['Choose Me','Two lovers want an answer before midnight.'],
['Golden Goodbye','One last kiss, or the start of something far bigger.']]},
{title:'After Dark',slot:1,need:2,videos:[],
tag:'When the sun goes down, secrets come alive.',
hook:'Lights off. Secrets out. Someone is lying.',
about:'A daring adult drama filled with forbidden passion, secret affairs, lust, temptation, jealousy and unexpected betrayals. Behind closed doors, hidden desires take control, relationships are tested, and innocent faces reveal their wildest secrets. Every night brings a new temptation, and every secret has a price.',
line:'AFTER DARK \u2013 Some stories are too hot to tell in daylight. Only on Meli tv drama series.',
eps:[['Lights Out','The power fails, and two people who should not touch do.'],
['The Night Shift','An empty office, a locked door and a very patient boss.'],
['Silk and Secrets','What she wears under the coat was not meant for her husband.'],
['Midnight Caller','His phone lights up at 12:01 with a name he swore was gone.'],
['Behind Room Four','Thin walls carry every sound.'],
['The Best Friend','Comfort goes much further than it should.'],
['Jealous Heat','She catches him looking, and decides to make him pay.'],
['Private Driver','The back seat has heard more than any diary.'],
['Masked Night','Behind the mask, desire has no name.'],
['Caught on Camera','Someone recorded the kiss, and they want something for it.'],
['Two Keys','One apartment, two lovers, and both arrive tonight.'],
['The Price','Silence is for sale, and it is not cheap.'],
['Betrayal in Satin','The one she trusted has been sharing her man.'],
['No More Lies','Every secret lands on the table at once.'],
['Until Sunrise','One final night to decide who stays in the bed.']]},
{title:'Panties on the Floor',slot:2,need:3,videos:[],
tag:'Where temptation has no rules!',
hook:'Clothes drop. Alibis crumble. Nobody is innocent!',
about:'Get ready for a scandalous adult drama packed with wild romances, irresistible attraction, secret hookups, bedroom scandals, cheating, lust and explosive relationship drama. From forbidden encounters to shocking confessions, everyone has a desire, everyone has a secret, and nobody is completely innocent.',
line:'PANTIES ON THE FLOOR \u2013 Clothes come off, secrets come out, and drama gets dirty! Shown only on Meli tv live drama.',
eps:[['The Morning After','Black lace on the floor, and it belongs to nobody he will admit to.'],
['Knock Twice','Her secret signal is answered by the wrong lover.'],
['Under the Sheets','He hides in the bedroom while her man makes himself comfortable.'],
['The Neighbour\u2019s Wife','Borrowing sugar has never taken three hours.'],
['Dirty Laundry','One small item in the wash exposes a big affair.'],
['Shower for Two','Steam, soap and footsteps on the stairs.'],
['The Confession','She tells him everything, in detail he did not expect.'],
['Three\u2019s a Scandal','A daring dare leaves three adults with no innocent story.'],
['Hotel Heat','A weekend away, two rooms booked and only one used.'],
['Wedding Night Secret','The bride has a past, and it is on the guest list.'],
['Nothing Left to Hide','Clothes, lies and alibis all come off.']]}];
addEventListener('nmplan',function(){ACC=window.nmRank;shown='';lastKey=''});
window.nmShows=DRAMAS;window.nmNight=function(k){return night(k)};
/* Night k (0, 1, 2 ...): the time the first episode starts, 20:00 GMT, on Tue, Thu, Sun. */
var NIGHTS=Math.max.apply(null,DRAMAS.map(function(d){return d.eps.length}));
function night(k){return Date.UTC(2026,11,29,20,0)+(Math.floor(k/3)*7+[0,2,5][k%3])*864e5}
var PLAN={1:'Open to everyone',2:'Premium and VIP',3:'VIP only'};
var ALL=[];DRAMAS.forEach(function(d){d.eps.forEach(function(x,i){var at=new Date(night(i)+d.slot*36e5);ALL.push({drama:d.title,d:d,n:i+1,name:x[0],text:x[1],title:d.title+', Episode '+(i+1),src:d.videos[i]||'',at:at,need:d.need,who:PLAN[d.need]})})});
ALL.sort(function(a,b){return a.at-b.at});window.nmALL=ALL;
/* TV text, episodes and adverts saved in the CMS (setting newsite_extra) replace the defaults above. */
window.nmSetTv=function(d){
var swap={};(d.dramas||[]).forEach(function(n,i){var s=DRAMAS[i];if(!s)return;['tag','hook','about'].forEach(function(k){if(n[k]&&n[k]!==s[k]){swap[s[k]]=n[k];s[k]=n[k]}});
if(n.eps&&n.eps.length){s.eps=n.eps.map(function(e){return[e[0],e[1]||'']});s.videos=n.eps.map(function(e){return e[2]||''})}});
NIGHTS=Math.max.apply(null,DRAMAS.map(function(x){return x.eps.length}));ALL.length=0;
DRAMAS.forEach(function(s){s.eps.forEach(function(x,i){var at=new Date(night(i)+s.slot*36e5);ALL.push({drama:s.title,d:s,n:i+1,name:x[0],text:x[1],title:s.title+', Episode '+(i+1),src:s.videos[i]||'',at:at,need:s.need,who:PLAN[s.need]})})});
ALL.sort(function(a,b){return a.at-b.at});
if(d.adverts&&d.adverts.length){ADS.length=0;d.adverts.forEach(function(a){ADS.push(a)})}
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),t;while((t=w.nextNode())){var k=t.nodeValue.trim();if(Object.prototype.hasOwnProperty.call(swap,k))t.nodeValue=t.nodeValue.replace(k,function(){return swap[k]})}
shown='';lastKey=''};
/* NATURAL MELI TV. A TV night in GMT: 19:30 live with banner and adverts, 20:00 Golden Hour,
   20:30 break, 21:00 After Dark, 21:30 break, 22:00 Panties on the Floor,
   22:30 next-night preview, 22:40 off air. Viewers see their own local time. */
var ADS=[ /* add {img:'file-or-link',text:'words'} to run your own adverts */ ];
var HOUSE=[{text:'Your advert here. Reach the Natural Meli audience.'},{text:'Go VIP and never meet a locked door again.'}];
function airing(t){
var M=60000;
for(var k=0;k<NIGHTS;k++){
var s=night(k),m=(t-s)/M;if(m<-30||m>=160)continue;
var on=ALL.filter(function(e){return e.at.getTime()>=s&&e.at.getTime()<s+3*36e5});
if(m>=150)return{phase:'trailer',k:k,start:s+150*M,end:s+160*M};
for(var i=0;i<on.length;i++){var a=on[i].at.getTime();
if(t<a)return{phase:i||m>=0?'break':'pre',k:k,ep:on[i],start:i?a-30*M:s-30*M,end:a};
if(t<a+30*M)return{phase:'show',k:k,ep:on[i],start:a,end:a+30*M}}
}
var n=0;while(n<NIGHTS&&night(n)-30*M<=t)n++;
return{phase:'off',open:n<NIGHTS?night(n)-30*M:0}}
function clockOf(t){return new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23'})}
function weekdayOf(t){return new Date(t).toLocaleDateString('en-US',{weekday:'long'})}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
/* Banner art: original silhouettes, drawn in code. */
function woman(x,y,z,rim){return '<g transform="translate('+x+' '+y+') scale('+z+' 1)" fill="#12040f" stroke="'+rim+'" stroke-width="1.2" stroke-linejoin="round"><path d="M-9 -114C-10 -130 12 -130 11 -112C11 -102 17 -96 14 -88C6 -92 2 -98 2 -102L-6 -102C-12 -104 -10 -108 -9 -114Z"/><path d="M-4 -103C-5 -98 -14 -96 -15 -88C-16 -80 -8 -74 -8 -66C-9 -58 -17 -52 -16 -40C-15 -24 -13 -14 -24 0L22 0C12 -16 12 -28 15 -44C17 -54 8 -60 8 -68C8 -76 15 -82 13 -90C12 -96 5 -98 4 -103Z"/><circle cx="0" cy="-112" r="9"/><path d="M-13 -90C-22 -76 -26 -68 -34 -74" fill="none" stroke="#12040f" stroke-width="5" stroke-linecap="round"/></g>'}
function man(x,y,z,rim){return '<g transform="translate('+x+' '+y+') scale('+z+' 1)" fill="#12040f" stroke="'+rim+'" stroke-width="1.2" stroke-linejoin="round"><path d="M-6 -112C-10 -110 -21 -108 -22 -100L-19 -58L-14 -56L-13 0L-3 0L0 -52L3 0L14 0L14 -56L19 -58L22 -100C21 -108 10 -110 6 -112Z"/><circle cx="0" cy="-123" r="10.5"/><path d="M-20 -98C-30 -82 -30 -76 -40 -80" fill="none" stroke="#12040f" stroke-width="6" stroke-linecap="round"/></g>'}
function glass(x,y,c){return '<g stroke="'+c+'" stroke-width="1.4" fill="none"><path d="M'+(x-5)+' '+(y-12)+'h10q0 10-5 10t-5-10M'+x+' '+(y-2)+'v9M'+(x-4)+' '+(y+7)+'h8"/></g>'}
function art(i){
var g=[['#ffc25c','#d6451f','#3a0a2c','#ffd27a'],['#1b1650','#3b1470','#090616','#b79cff'],['#8e0f2f','#4a0620','#12030a','#ff6b8f']][i],id='nmg'+i;
var s='<svg class="art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+g[0]+'"/><stop offset=".55" stop-color="'+g[1]+'"/><stop offset="1" stop-color="'+g[2]+'"/></linearGradient></defs><rect width="320" height="180" fill="url(#'+id+')"/>';
if(i===0)s+='<circle cx="252" cy="100" r="54" fill="#ffe39a" opacity=".9"/><path d="M0 150h20v-22h18v14h22v-30h16v38h30v-18h24v18h200v30H0Z" fill="#2a0820" opacity=".75"/><path d="M0 166h320v14H0Z" fill="#12040f"/>'+woman(228,170,1,g[3])+man(288,170,1,g[3])+glass(194,92,'#fff1c9')+glass(248,88,'#fff1c9');
if(i===1)s+='<circle cx="276" cy="40" r="22" fill="#eee7ff"/><circle cx="266" cy="34" r="20" fill="#2a1561"/><g fill="#fff"><circle cx="30" cy="20" r="1"/><circle cx="90" cy="36" r="1.4"/><circle cx="160" cy="16" r="1"/><circle cx="205" cy="52" r="1.2"/><circle cx="305" cy="84" r="1"/></g><g stroke="#b79cff" stroke-width="2" fill="#ffd98a22"><path d="M196 46h62v124h-62zM227 46v124M196 96h62"/></g><path d="M0 168h320v12H0Z" fill="#090616"/>'+man(268,172,1.05,g[3])+woman(228,172,-1,g[3]);
if(i===2)s+='<path d="M190 30h92v130h-92z" fill="#ff9db2" opacity=".35"/>'+man(248,162,1,g[3])+woman(222,162,-1,g[3])+'<path d="M0 156h320v24H0Z" fill="#16040b"/><path d="M286 156v-40q20-6 34 4v36Z" fill="#2b0713"/><path d="M168 176q6-2 9-12l5 1q2 8 20 9l-2 4h-18l-2-6-6 6Z" fill="#a855f7"/><path d="M272 166q14 5 30 0q-4 2-9 5q-4 3-6 8q-2-5-6-8q-5-3-9-5Z" fill="#ff8fab" stroke="#ffd1dc" stroke-width="1" stroke-dasharray="2 1.5"/>';
return s+'</svg>'}
function banner(e,top,foot,locked){
var i=e.d.slot;
return '<div class="bn">'+art(i)+'<div class="shade"></div><div class="txt"><small>'+esc(top)+'</small><h3>'+esc(e.drama)+'</h3><b>Episode '+e.n+': '+esc(e.name)+'</b><p>'+esc(e.d.hook)+'</p><span class="pl">'+(locked?'&#128274; ':'')+PLAN[e.need]+'</span></div><div class="ft">'+foot+'</div></div>'}
/* Returns what the screen should show; '' means leave the screen to the video. */
function screenFor(a,access,t){
if(a.phase==='off')return '<div class="nmc nmoff"><b>OFF AIR</b><span>'+(a.open?'Back '+weekdayOf(a.open)+' at '+clockOf(a.open):'A new season is coming')+'</span></div>';
if(a.phase==='trailer'){
var next=ALL.filter(function(e){var s=night(a.k+1);return e.at.getTime()>=s&&e.at.getTime()<s+3*36e5});
return '<div class="nmc nmlist"><small>'+(next.length?'NEXT ON '+weekdayOf(next[0].at).toUpperCase():'THAT IS A WRAP')+'</small>'+(next.length?next.map(function(e){return '<div><b>'+esc(e.drama)+'</b><span>Episode '+e.n+' &middot; '+clockOf(e.at)+'</span></div>'}).join(''):'<span>A new season is coming</span>')+'</div>'}
var e=a.ep,locked=e.need>access,left=Math.ceil((a.end-t)/60000);
if(a.phase==='show'){
if(!locked&&e.src)return '';
return banner(e,locked?'ON NOW':'NOW SHOWING',locked?'<button type="button" data-a="sub">Unlock to watch</button>':'Until '+clockOf(a.end),locked)}
if(Math.floor(t/1000)%30>=20){var list=ADS.length?ADS:HOUSE,ad=list[Math.floor(t/30000)%list.length];
return '<div class="nmc nmad">'+(ad.img?'<img src="'+esc(ad.img)+'" alt="">':'')+'<small>ADVERTISEMENT</small><b>'+esc(ad.text)+'</b><span>'+esc(e.drama)+' starts at '+clockOf(e.at)+'</span></div>'}
return banner(e,'UP NEXT \u00b7 '+clockOf(e.at),'Starts in '+left+' min',locked)}
var r=document.getElementById('live-c'),q=function(s){return r.querySelector(s)};
var cv=q('canvas.tv'),cx=cv.getContext('2d'),img=cx.createImageData(192,108),vid=q('video'),eps=q('.eps'),msgs=q('.msgs');
function get(k,d){try{return JSON.parse(window.nmStore.getItem(k))||d}catch(e){return d}}
function put(k,v){try{window.nmStore.setItem(k,JSON.stringify(v))}catch(e){}}
var alerts=get('nmAlerts',{}),toastT;
function say(x){var m=document.getElementById('nm-msg');m.textContent=x;clearTimeout(toastT);toastT=setTimeout(function(){m.textContent=''},2800)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function upcoming(){var now=Date.now();return ALL.filter(function(e){return e.at.getTime()+MINS*60000>now})}
function time(d){return clockOf(d)}
function day(d){var a=new Date(d).setHours(0,0,0,0),b=new Date().setHours(0,0,0,0),n=Math.round((a-b)/864e5);return n===0?'Tonight':n===1?'Tomorrow':d.toLocaleDateString('en',{weekday:'long'})}
function when(e){return day(e.at)+', '+time(e.at)}
function bellState(b,on){b.setAttribute('aria-pressed',on)}
var thumbs=[];
var shown='';
function paintTV(cur,a,now){
var box=q('.screen'),tv=box.querySelector('.nmtv');if(!tv){tv=el('div','nmtv');box.insertBefore(tv,box.querySelector('.tags'))}
var h=screenFor(a,ACC,now);if(h!==shown){shown=h;tv.innerHTML=h}
box.classList.toggle('banner',!!h&&a.phase!=='off')}
function guide(){
var now=Date.now(),a=airing(now),list=upcoming(),on=a.phase!=='off',cur=a.ep||list[0],playing=a.phase==='show'&&a.ep.need<=ACC&&!!a.ep.src,locked=a.phase==='show'&&a.ep.need>ACC,x=eps.scrollLeft;
thumbs=(window.nmImgs||[]).filter(Boolean);
eps.replaceChildren();q('.all').replaceChildren();
var rest=list.filter(function(u){return u!==cur});
rest.slice(0,6).forEach(function(u,i){
var c=el('div','ep'),d=el('div');if(thumbs.length){var m=el('img');m.alt='';m.src=thumbs[i%thumbs.length];c.append(m)}
d.append(el('small','',when(u)),el('strong','',u.title),el('span','',u.who));
var b=el('button','bell','\u{1F514}');b.type='button';b.dataset.ep=u.title;b.setAttribute('aria-label','Remind me about '+u.title);bellState(b,!!alerts[u.title]);
c.append(d,b);eps.append(c)});
list.forEach(function(u){var li=el('li');li.append(el('span','',u.title),el('span','',when(u)));q('.all').append(li)});
eps.scrollLeft=x;
var daily=(cur?cur.who+'. ':'')+'Tue, Thu and Sun. TV opens 19:30 GMT'+(cur?', this episode '+time(cur.at)+' your time.':'.');
q('.now-t').textContent=cur?cur.title:'A new season is coming';
q('.now-d').textContent=daily;
q('.tag').textContent=on?'LIVE':'OFF AIR';
q('.off').textContent=on?'On air':'Off air';
q('.off-t').textContent=cur?cur.title:'No programme yet';
q('.off-d').textContent='Natural Meli';
q('.tick span').textContent='Natural Meli TV \u2022 '+(cur?cur.title+' \u2022 '+when(cur)+' \u2022 '+cur.who:'New season coming soon');
lock(on&&!locked,locked?'for '+a.ep.who:a.open?weekdayOf(a.open)+', '+clockOf(a.open):'');show();
paintTV(cur,a,now);
vid.hidden=!playing;cv.hidden=playing;q('.none').hidden=true;
if(playing){if(vid.getAttribute('src')!==a.ep.src){vid.src=a.ep.src;vid.onloadedmetadata=function(){var t=(Date.now()-a.start)/1000;if(t<vid.duration)vid.currentTime=t};vid.play().catch(function(){})}}
else if(vid.getAttribute('src')){vid.pause();vid.removeAttribute('src');vid.load()}
}
var lastKey='';
setInterval(function(){var now=Date.now(),a=airing(now),k=a.phase+(a.ep?a.ep.title:'');
if(k!==lastKey){lastKey=k;guide()}else paintTV(a.ep,a,now)},1000);
/* time into the half hour, and the little sound meter */
var wv=q('.wave').getContext('2d');
function tick(){
var a=airing(Date.now()),t=a.phase==='show'?Math.floor((Date.now()-a.start)/1000):0;
q('.clock').textContent=Math.floor(t/60)+':'+('0'+t%60).slice(-2)+' / '+MINS+':00';
q('.bar i').style.width=Math.min(100,t/(MINS*60)*100)+'%';
wv.clearRect(0,0,90,20);for(var i=0;i<30;i++){var h=soundOn?2+Math.random()*16:1;wv.fillStyle='hsl('+i*12+',80%,60%)';wv.fillRect(i*3,(20-h)/2,2,h)}
}
/* TV static */
function snow(){var d=img.data;for(var i=0;i<d.length;i+=4){d[i]=d[i+1]=d[i+2]=Math.random()*210;d[i+3]=255}cx.putImageData(img,0,0)}
snow();
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(function(){if(document.body.dataset.page==='lives'&&!cv.hidden&&!document.hidden)snow()},66);
/* sound */
var ac,hiss,soundOn=false,sb=q('.mute');
function sound(on){
soundOn=on;sb.textContent=on?'Mute':'Unmute';sb.setAttribute('aria-pressed',on);q('.ctl [data-a=sound]').textContent=on?'\u{1F50A}':'\u{1F507}';q('.wait').textContent=on?(vid.hidden?'TV static':'Playing'):'Waiting for audio';vid.muted=!on;
if(on&&vid.hidden){var A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=ac||new A();ac.resume();var buf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),ch=buf.getChannelData(0);for(var i=0;i<ch.length;i++)ch[i]=(Math.random()*2-1)*.04;hiss=ac.createBufferSource();hiss.buffer=buf;hiss.loop=true;hiss.connect(ac.destination);hiss.start()}
else if(hiss){hiss.stop();hiss=null}
}
document.getElementById('nm').addEventListener('click',function(){if(soundOn)sound(false)});
r.addEventListener('click',function(e){
var b=e.target.closest('button');if(!b)return;var a=b.dataset.a;
if(b.dataset.ep){var k=b.dataset.ep;alerts[k]=!alerts[k];put('nmAlerts',alerts);bellState(b,alerts[k]);say(alerts[k]?'Saved. Alerts are sent once the site is online.':'Reminder removed')}
else if(a==='schedule'){var l=q('.all');l.hidden=!l.hidden;b.setAttribute('aria-expanded',!l.hidden)}
else if(a==='sound')sound(!soundOn);
else if(a==='full'){var s=q('.screen'),f=s.requestFullscreen||s.webkitRequestFullscreen;if(f)f.call(s);else say('Full screen is not supported here')}
else if(a==='pop'){var no2=function(){say('Pop out is not supported on this browser')};var v=vid;if(vid.hidden){v=document.createElement('video');v.muted=true;v.playsInline=true;if(cv.captureStream)v.srcObject=cv.captureStream(12)}if(!v.requestPictureInPicture)no2();else v.play().then(function(){return v.requestPictureInPicture()}).catch(no2)}
else if(a==='share'){var no=function(){say('Sharing works once the site is online')};if(!/^http/.test(location.protocol))no();else if(navigator.share)navigator.share({title:'Natural Meli Live',url:location.href}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(location.href).then(function(){say('Link copied')},no);else no()}
else if(a==='notify'){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);put('nmNotify',on);say(on?'Saved. Alerts are sent once the site is online.':'Alerts turned off')}
else if(a==='sub'||a==='signin'){sound(false);if(a==='sub')window.nmGo('plans');else window.nmAuth('signup')}
});
q('[data-a=notify]').setAttribute('aria-pressed',get('nmNotify',false));
/* chat */
var me=get('nmGuest','');if(!me){me='Guest'+(1000+Math.floor(Math.random()*9000));put('nmGuest',me)}
var KEEP=48*36e5,chat=get('nmChat',[]),open=false;
function prune(){var n=chat.length;chat=chat.filter(function(m){return m.at&&Date.now()-m.at<KEEP});if(chat.length!==n)put('nmChat',chat)}
function lock(on,next){open=on;var i=q('form input'),b=q('.send');i.disabled=b.disabled=!on;i.placeholder=on?'Chat as '+me:'Opens '+(next||'next show');b.textContent=on?'\u27A4':'\u{1F512}';b.setAttribute('aria-label',on?'Send':'Chat locked')}
q('.who').textContent=me;
function show(){prune();var top=msgs.scrollTop,list=chat.slice().reverse();if(window.nmSort!=='new')list.sort(function(x,y){return(y.l||0)-(x.l||0)});msgs.replaceChildren();if(!list.length)msgs.append(el('p','',open?'No comments yet. Say hello.':'Comments open when the show is on air.'));list.forEach(function(m){var row=el('div','m'),d=el('div'),k=el('button','lk','\u{1F44D} '+nmFmt(m.l||0));k.type='button';k.setAttribute('aria-pressed',!!m.mine);k.onclick=function(){m.mine=!m.mine;m.l=m.mine?1:0;put('nmChat',chat);show()};d.append(el('b','',m.n),el('span','',m.t),el('br'),k);row.append(el('i','',m.n.charAt(0)),d);msgs.append(row)});msgs.scrollTop=top}
function nmFmt(n){var u=[[1e9,'B'],[1e6,'M'],[1e3,'K']];for(var i=0;i<3;i++)if(n>=u[i][0])return Math.floor(n/(u[i][0]/10))/10+u[i][1];return String(n)}
window.nmFmt=nmFmt;addEventListener('nmsort',show);
q('form').addEventListener('submit',function(e){e.preventDefault();var i=q('input'),t=i.value.trim();if(!t)return;if(!open)return;chat.push({n:me,t:t,at:Date.now()});chat=chat.slice(-50);put('nmChat',chat);i.value='';show();msgs.scrollTop=0});
/* mouse drag for the episode row */
var x=null,start=0;
eps.onpointerdown=function(e){if(e.pointerType==='mouse'&&!e.target.closest('button')){x=e.clientX;start=eps.scrollLeft;eps.style.scrollSnapType='none'}};
eps.onpointermove=function(e){if(x!==null)eps.scrollLeft=start-(e.clientX-x)};
addEventListener('pointerup',function(){x=null;eps.style.scrollSnapType=''});
var hd=document.getElementById('nm');function hdh(){r.style.setProperty('--nmh',hd.offsetHeight+'px')}
if(window.ResizeObserver)new ResizeObserver(hdh).observe(hd);addEventListener('resize',hdh);hdh();
guide();tick();
hd.addEventListener('click',function(e){if(e.target.closest('[data-go=lives]'))setTimeout(function(){msgs.scrollTop=msgs.scrollHeight},0)});setInterval(guide,15000);setInterval(function(){if(document.body.dataset.page==='lives')tick()},500);addEventListener('nmimgs',guide);
})();
