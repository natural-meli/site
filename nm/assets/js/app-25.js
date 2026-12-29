
/* LANGUAGES: translation is done by Google Translate, so it needs the internet. */
(function(){
/* The translator wraps text in new tags; this stops that from crashing the plans area. */
var rc=Node.prototype.removeChild,ib=Node.prototype.insertBefore;
Node.prototype.removeChild=function(c){return c.parentNode===this?rc.call(this,c):c};
Node.prototype.insertBefore=function(n,r){return r&&r.parentNode!==this?ib.call(this,n,null):ib.call(this,n,r)};
var LIST='en:English,ab:Abkhaz,ace:Acehnese,ach:Acholi,aa:Afar,af:Afrikaans,sq:Albanian,alz:Alur,am:Amharic,ar:Arabic,hy:Armenian,as:Assamese,av:Avar,awa:Awadhi,ay:Aymara,az:Azerbaijani,ban:Balinese,bal:Baluchi,bm:Bambara,bci:Baoulé,ba:Bashkir,eu:Basque,btx:Batak Karo,bts:Batak Simalungun,bbc:Batak Toba,be:Belarusian,bem:Bemba,bn:Bengali,bew:Betawi,bho:Bhojpuri,bik:Bikol,bs:Bosnian,br:Breton,bg:Bulgarian,bua:Buryat,yue:Cantonese,ca:Catalan,ceb:Cebuano,ch:Chamorro,ce:Chechen,ny:Chichewa,zh-CN:Chinese (Simplified),zh-TW:Chinese (Traditional),chk:Chuukese,cv:Chuvash,co:Corsican,crh:Crimean Tatar,hr:Croatian,cs:Czech,da:Danish,fa-AF:Dari,dv:Dhivehi,din:Dinka,doi:Dogri,dov:Dombe,nl:Dutch,dyu:Dyula,dz:Dzongkha,eo:Esperanto,et:Estonian,ee:Ewe,fo:Faroese,fj:Fijian,tl:Filipino,fi:Finnish,fon:Fon,fr:French,fy:Frisian,fur:Friulian,ff:Fulani,gaa:Ga,gl:Galician,ka:Georgian,de:German,el:Greek,gn:Guarani,gu:Gujarati,ht:Haitian Creole,cnh:Hakha Chin,ha:Hausa,haw:Hawaiian,iw:Hebrew,hil:Hiligaynon,hi:Hindi,hmn:Hmong,hu:Hungarian,hrx:Hunsrik,iba:Iban,is:Icelandic,ig:Igbo,ilo:Ilocano,id:Indonesian,ga:Irish,it:Italian,jam:Jamaican Patois,ja:Japanese,jw:Javanese,kac:Jingpo,kl:Kalaallisut,kn:Kannada,kr:Kanuri,pam:Kapampangan,kk:Kazakh,kha:Khasi,km:Khmer,cgg:Kiga,kg:Kikongo,rw:Kinyarwanda,ktu:Kituba,trp:Kokborok,kv:Komi,gom:Konkani,ko:Korean,kri:Krio,ku:Kurdish (Kurmanji),ckb:Kurdish (Sorani),ky:Kyrgyz,lo:Lao,ltg:Latgalian,la:Latin,lv:Latvian,lij:Ligurian,li:Limburgish,ln:Lingala,lt:Lithuanian,lmo:Lombard,lg:Luganda,luo:Luo,lb:Luxembourgish,mk:Macedonian,mad:Madurese,mai:Maithili,mak:Makassar,mg:Malagasy,ms:Malay,ml:Malayalam,mt:Maltese,mam:Mam,gv:Manx,mi:Maori,mr:Marathi,mh:Marshallese,mwr:Marwadi,mfe:Mauritian Creole,chm:Meadow Mari,mni-Mtei:Meiteilon (Manipuri),min:Minang,lus:Mizo,mn:Mongolian,my:Burmese,nhe:Nahuatl,ndc-ZW:Ndau,nr:Ndebele (South),new:Newar,ne:Nepali,bm-Nkoo:NKo,no:Norwegian,nus:Nuer,oc:Occitan,or:Odia,om:Oromo,os:Ossetian,pag:Pangasinan,pap:Papiamento,ps:Pashto,fa:Persian,pl:Polish,pt:Portuguese (Brazil),pt-PT:Portuguese (Portugal),pa:Punjabi,pa-Arab:Punjabi (Shahmukhi),qu:Quechua,kek:Qʼeqchiʼ,rom:Romani,ro:Romanian,rn:Rundi,ru:Russian,se:Sami (North),sm:Samoan,sg:Sango,sa:Sanskrit,sat-Latn:Santali,gd:Scots Gaelic,nso:Sepedi,sr:Serbian,st:Sesotho,crs:Seychellois Creole,shn:Shan,sn:Shona,scn:Sicilian,szl:Silesian,sd:Sindhi,si:Sinhala,sk:Slovak,sl:Slovenian,so:Somali,es:Spanish,su:Sundanese,sus:Susu,sw:Swahili,ss:Swati,sv:Swedish,ty:Tahitian,tg:Tajik,ber-Latn:Tamazight,ber:Tamazight (Tifinagh),ta:Tamil,tt:Tatar,te:Telugu,tet:Tetum,th:Thai,bo:Tibetan,ti:Tigrinya,tiv:Tiv,tpi:Tok Pisin,to:Tongan,ts:Tsonga,tn:Tswana,tcy:Tulu,tum:Tumbuka,tr:Turkish,tk:Turkmen,tyv:Tuvan,ak:Twi,udm:Udmurt,uk:Ukrainian,ur:Urdu,ug:Uyghur,uz:Uzbek,ve:Venda,vec:Venetian,vi:Vietnamese,war:Waray,cy:Welsh,wo:Wolof,xh:Xhosa,sah:Yakut,yi:Yiddish,yo:Yoruba,yua:Yucatec Maya,zap:Zapotec,zu:Zulu'.split(',').map(function(x){return x.split(':')});
var p=document.getElementById('nm-langs'),btn=document.querySelector('#nm .lang'),msg=document.getElementById('nm-msg'),loading=false,cur='en';
try{cur=window.nmStore.getItem('nmLang')||'en'}catch(e){}
btn.setAttribute('translate','no');btn.classList.add('notranslate','nm-lang-btn');
var logo=document.querySelector('#nm .logo');if(logo)logo.classList.add('notranslate');
function flag(c){var r={en:'US',ar:'SA',yi:'IL',ber:'MA','ber-Latn':'MA',eo:''}[c];if(r===undefined){try{r=new Intl.Locale(c).maximize().region}catch(e){}}return r&&r.length===2?String.fromCodePoint(127397+r.charCodeAt(0),127397+r.charCodeAt(1)):'\uD83C\uDF10'}
function label(){var t=(cur==='en'?'ENG':cur.split('-')[0].toUpperCase())+' '+flag(cur);btn.textContent=t;var m=document.querySelector('#dash .nm-lang-btn span');if(m)m.textContent=t}
function tell(t){msg.textContent=t;setTimeout(function(){msg.textContent=''},3500)}
function load(){
if(loading)return;loading=true;
window.nmGT=function(){window.nmGTI=new google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false},'nm-gt')};
var s=document.createElement('script');s.src='https://translate.google.com/translate_a/element.js?cb=nmGT';
s.onerror=function(){loading=false;s.remove();tell('Connect to the internet to translate')};
document.head.appendChild(s);
}
function apply(code,tries){
var c=document.querySelector('.goog-te-combo');
if(c&&c.options.length>1){c.value=code;if(c.value!==code)return tell('That language is not available yet');c.dispatchEvent(new Event('change'));return}
if(tries<40)setTimeout(function(){if(cur===code)apply(code,tries+1)},250);else tell('Translation did not load. Check your internet');
}
function pick(code){
cur=code;p.hidden=true;
try{window.nmStore.setItem('nmLang',code)}catch(e){}
if(code==='en'){
var clear=function(){var past='=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';document.cookie='googtrans'+past;if(location.hostname)document.cookie='googtrans'+past+';domain=.'+location.hostname.replace(/^www\./,'')};
label();clear();
try{(window.nmGTI||google.translate.TranslateElement.getInstance()).restore()}catch(e){}
setTimeout(function(){if(cur!=='en')return;clear();if(/translated-(ltr|rtl)/.test(document.documentElement.className))location.reload()},800);
return;
}
label();load();apply(code,0);
}
LIST.forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=flag(x[0])+'  '+x[1];b.dataset.code=x[0];b.onclick=function(){pick(x[0])};p.appendChild(b)});
window.nmLang=function(anchor){
if(!p.hidden){p.hidden=true;return}
var r=(anchor||btn).getBoundingClientRect();
p.style.top=(r.bottom+8)+'px';p.style.left=Math.max(8,Math.min(innerWidth-198,r.right-190))+'px';
p.querySelectorAll('button').forEach(function(b){if(b.dataset.code===cur)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
p.hidden=false;load();
};
document.addEventListener('click',function(e){if(!p.contains(e.target)&&!e.target.closest('.nm-lang-btn'))p.hidden=true},true);
addEventListener('keydown',function(e){if(e.key==='Escape')p.hidden=true});
if(cur!=='en'){setTimeout(label,0);load();apply(cur,0)}
})();
