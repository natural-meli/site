
(function(){
/* Replace this wording with your own, and add your social page links. */
var TEXT=window.nmText={Terms:'Natural Meli is for adults aged 18 and over. Your account is for your own use. Please do not copy, record or share content from this site.',
Privacy:'The details you give when you sign up are used for your account. Please do not share your password with anyone.',
About:'Natural Meli is a private home for exclusive intimate content, sensual stories and adult drama series.'};
var LINKS=window.nmLinks={Telegram:'https://t.me/+w0ImB4T7uUJjNDg6',Instagram:'',Facebook:'',TikTok:'',LinkedIn:''};
var box=document.getElementById('nm-info');
box.addEventListener('click',function(e){if(e.target===box||e.target.closest('button'))box.hidden=true});
document.addEventListener('click',function(e){
var b=e.target.closest('#nmf button');
if(b){
var k=b.dataset.k||(b.dataset.k=b.textContent.trim());
if(k==='Terms'||k==='Privacy'){e.stopPropagation();window.open('/'+k.toLowerCase()+'.html','_blank','noopener')}
else if(TEXT[k]){e.stopPropagation();box.querySelector('h2').textContent=k;box.querySelector('p').textContent=TEXT[k];box.hidden=false}
else if(LINKS[k]){e.stopPropagation();window.open(LINKS[k],'_blank','noopener')}
return;
}
b=e.target.closest('#account button');
if(b&&/log ?in/i.test(b.textContent)){e.stopPropagation();window.nmAuth('login')}
},true);
/* Keep the footer names in English so each button still knows what it is. */
document.querySelectorAll('#nmf button').forEach(function(b){b.dataset.k=b.textContent.trim()});
})();
