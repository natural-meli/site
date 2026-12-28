
(function(){
var b=document.querySelector('#yw [data-v=bell]'),FIRST=Date.UTC(2026,11,26,20),DAY=864e5,on=false,sent='',t;
try{on=window.nmStore.getItem('nmBell')==='1';sent=window.nmStore.getItem('nmBellSent')||''}catch(e){}
function put(k,v){try{window.nmStore.setItem(k,v)}catch(e){}}
function say(x,ms){var m=document.getElementById('nm-msg');m.textContent=x;clearTimeout(t);t=setTimeout(function(){m.textContent=''},ms||4000)}
function check(){
if(!on)return;
var now=Date.now(),ep=nmALL.filter(function(e){return e.at.getTime()>now})[0];if(!ep||ep.need>(window.nmRank||1))return;var next=ep.at.getTime(),left=(next-now)/6e4,name=ep.title;
if(left<=0||left>15)return;
var step=left<=5?5:15,key=next+'-'+step;
if(sent===key)return;sent=key;put('nmBellSent',key);
var msg=name+' starts in '+Math.ceil(left)+' minutes';
if(window.nmAddLocalNotification)window.nmAddLocalNotification({title:'TV series reminder',message:msg,notification_type:'tv_reminder',id:'tv-'+key});
say(msg,15000);if(navigator.vibrate)navigator.vibrate([200,100,200]);
if(window.Notification&&Notification.permission==='granted'){try{new Notification('Natural Meli',{body:msg})}catch(e){}}
}
b.setAttribute('aria-pressed',on);
b.addEventListener('click',function(){on=!on;put('nmBell',on?'1':'0');b.setAttribute('aria-pressed',on);
say(on?'Reminder on: 15 and 5 minutes before the show, while this page is open':'Reminder off');
if(on&&window.Notification&&Notification.permission==='default')Notification.requestPermission();check()});
setInterval(check,20000);check();
})();
