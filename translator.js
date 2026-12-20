/* Natural MELI translator: Google Translate engine with the dashboard-style language picker.
   The visitor's language is saved (nm_lang + googtrans cookie) and re-applied on every visit. */
(function(){
"use strict";
const CODES='en es fr de it pt ru zh-CN zh-TW ja ko ar hi af sq am hy as ay az bm eu be bn bho bs bg ca ceb ny co hr cs da dv doi nl eo et ee tl fi fy gl ka el gn gu ht ha haw iw hmn hu is ig ilo id ga jw kn kk km rw gom kri ku ckb ky lo la lv ln lt lg lb mk mai mg ms ml mt mi mr mni-Mtei lus mn my ne no or om ps fa pl pa qu ro sm sa gd nso sr st sn sd si sk sl so su sw sv tg ta tt te th ti ts tr tk ak uk ur ug uz vi cy xh yi yo zu'.split(' ');
const LNAME={'zh-CN':'Chinese (Simplified)','zh-TW':'Chinese (Traditional)',iw:'Hebrew',jw:'Javanese',gom:'Konkani',kri:'Krio','mni-Mtei':'Meiteilon (Manipuri)',hmn:'Hmong',tl:'Filipino'};
const MORE=[["ab","Abkhaz"],["ace","Acehnese","id"],["ach","Acholi","ug"],["aa","Afar","et"],["alz","Alur","ug"],["av","Avar","ru"],["awa","Awadhi","in"],["ban","Balinese","id"],["bal","Baluchi","pk"],["bci","Baoulé","ci"],["ba","Bashkir","ru"],["btx","Batak Karo","id"],["bts","Batak Simalungun","id"],["bbc","Batak Toba","id"],["bem","Bemba","zm"],["bew","Betawi","id"],["bik","Bikol","ph"],["br","Breton","fr"],["bua","Buryat","ru"],["yue","Cantonese","hk"],["ch","Chamorro","gu"],["ce","Chechen","ru"],["chk","Chuukese","fm"],["cv","Chuvash","ru"],["crh","Crimean Tatar","ua"],["fa-AF","Dari","af"],["din","Dinka","ss"],["dov","Dombe","zw"],["dyu","Dyula","ci"],["dz","Dzongkha","bt"],["fo","Faroese","fo"],["fj","Fijian","fj"],["fon","Fon","bj"],["fr-CA","French (Canada)","ca"],["fur","Friulian","it"],["ff","Fulani","sn"],["gaa","Ga","gh"],["cnh","Hakha Chin","mm"],["hil","Hiligaynon","ph"],["hrx","Hunsrik","br"],["iba","Iban","my"],["jam","Jamaican Patois","jm"],["kac","Jingpo","mm"],["kl","Kalaallisut","gl"],["kr","Kanuri","ng"],["pam","Kapampangan","ph"],["kha","Khasi","in"],["cgg","Kiga","ug"],["kg","Kikongo","cg"],["ktu","Kituba","cd"],["trp","Kokborok","in"],["kv","Komi","ru"],["ltg","Latgalian","lv"],["lij","Ligurian","it"],["li","Limburgish","nl"],["lmo","Lombard","it"],["luo","Luo","ke"],["mad","Madurese","id"],["mak","Makassar","id"],["ms-Arab","Malay (Jawi)","my"],["mam","Mam","gt"],["gv","Manx","im"],["mh","Marshallese","mh"],["mwr","Marwadi","in"],["mfe","Mauritian Creole","mu"],["chm","Meadow Mari","ru"],["min","Minang","id"],["nhe","Nahuatl (Eastern Huasteca)","mx"],["ndc-ZW","Ndau","zw"],["nr","Ndebele (South)","za"],["new","Nepalbhasa (Newari)","np"],["bm-Nkoo","NKo","gn"],["nus","Nuer","ss"],["oc","Occitan","fr"],["os","Ossetian","ge"],["pag","Pangasinan","ph"],["pap","Papiamento","cw"],["pt-PT","Portuguese (Portugal)","pt"],["pa-Arab","Punjabi (Shahmukhi)","pk"],["kek","Qʼeqchiʼ","gt"],["rom","Romani","ro"],["rn","Rundi","bi"],["se","Sami (North)","no"],["sg","Sango","cf"],["sat-Latn","Santali (Latin)","in"],["sat","Santali","in"],["crs","Seychellois Creole","sc"],["shn","Shan","mm"],["scn","Sicilian","it"],["szl","Silesian","pl"],["sus","Susu","gn"],["ss","Swati","sz"],["ty","Tahitian","pf"],["ber-Latn","Tamazight","ma"],["ber","Tamazight (Tifinagh)","ma"],["tet","Tetum","tl"],["bo","Tibetan"],["tiv","Tiv","ng"],["tpi","Tok Pisin","pg"],["to","Tongan","to"],["tn","Tswana","bw"],["tcy","Tulu","in"],["tum","Tumbuka","mw"],["tyv","Tuvan","ru"],["udm","Udmurt","ru"],["vec","Venetian","it"],["war","Waray","ph"],["wo","Wolof","sn"],["sah","Yakut","ru"],["yua","Yucatec Maya","mx"],["zap","Zapotec","mx"],["za","Zhuang","cn"]];
MORE.forEach(([c,n,k])=>{ CODES.push(c); LNAME[c]=n; });
const ALIAS={iw:'he',jw:'jv',tl:'fil'};
const ABBR=Object.fromEntries('en:ENG es:SPA fr:FRA de:DEU it:ITA pt:POR ru:RUS zh-CN:CHN zh-TW:CHT ja:JPN ko:KOR ar:ARA hi:HIN ml:MAL ms:MSA mt:MLT mg:MLG mn:MON mr:MAR mi:MRI mai:MAI mk:MKD sk:SLK sl:SLV sm:SMO sv:SWE sw:SWA su:SUN sr:SRP st:SOT sn:SNA sd:SND si:SIN so:SOM sa:SAN nl:NLD fa:FAS ro:RON cs:CES el:ELL cy:CYM eu:EUS is:ISL hy:HYE ka:KAT my:MYA sq:SQI iw:HEB jw:JAV'.split(' ').map(x=>x.split(':')));
const FLAG=Object.fromEntries('en:us es:es fr:fr de:de it:it pt:pt ru:ru zh-CN:cn zh-TW:tw ja:jp ko:kr ar:sa hi:in af:za sq:al am:et hy:am as:in ay:bo az:az bm:ml be:by bn:bd bho:in bs:ba bg:bg ca:ad ceb:ph ny:mw co:fr hr:hr cs:cz da:dk dv:mv doi:in nl:nl et:ee ee:gh tl:ph fi:fi fy:nl gl:es ka:ge el:gr gn:py gu:in ht:ht ha:ng haw:us iw:il hmn:cn hu:hu is:is ig:ng ilo:ph id:id ga:ie jw:id kn:in kk:kz km:kh rw:rw gom:in kri:sl ku:tr ckb:iq ky:kg lo:la la:va lv:lv ln:cd lt:lt lg:ug lb:lu mk:mk mai:in mg:mg ms:my ml:in mt:mt mi:nz mr:in mni-Mtei:in lus:in mn:mn my:mm ne:np no:no or:in om:et ps:af fa:ir pl:pl pa:in qu:pe ro:ro sm:ws sa:in gd:gb nso:za sr:rs st:ls sn:zw sd:pk si:lk sk:sk sl:si so:so su:id sw:ke sv:se tg:tj ta:in tt:ru te:in th:th ti:er ts:za tr:tr tk:tm ak:gh uk:ua ur:pk uz:uz vi:vn cy:gb xh:za yo:ng zu:za'.split(' ').map(x=>x.split(':')));
MORE.forEach(([c,n,k])=>{ if(k) FLAG[c]=k; });
const emojiFlag=k=>String.fromCodePoint(...[...k.toUpperCase()].map(ch=>127397+ch.charCodeAt(0)));

/* ---------- engine + picker (same look as the member dashboard) ---------- */
const abbr=c=>ABBR[c]||(c.length===3?c:langName(c).slice(0,3)).toUpperCase();
const BLOCK=new Set(["ha", "ig", "kr", "tiv", "yo"]);
const extra={};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const flag=c=>{const k=FLAG[c];return k?emojiFlag(k):'';};
function langName(c){ if(LNAME[c]) return LNAME[c]; try{const n=new Intl.DisplayNames(['en'],{type:'language'}).of(c); if(n&&n!==c) return n;}catch(e){} return extra[c]||c; }
function nativeName(c){ try{const n=new Intl.DisplayNames([c],{type:'language'}).of(c); return n&&n!==c&&n!==langName(c)?n:'';}catch(e){return '';} }
const unavailable=c=>{ const k=Object.keys(extra); return k.length>50&&c!=='en'&&!extra[c]&&!extra[ALIAS[c]]; };

/* remembered choice: localStorage + cookie (shared with the member dashboard) */
const OK=v=>/^[A-Za-z-]{2,10}$/.test(v||'');
function getLang(){
  try{const v=localStorage.getItem('nm_lang'); if(OK(v)) return v;}catch(e){}
  const m=document.cookie.match(/(?:^|; )nm_lang=([^;]*)/); if(m&&OK(decodeURIComponent(m[1]))) return decodeURIComponent(m[1]);
  return 'en';
}
function saveLang(c){
  try{localStorage.setItem('nm_lang',c);}catch(e){}
  document.cookie='nm_lang='+encodeURIComponent(c)+';max-age=31536000;path=/;SameSite=Lax';
}
/* Google reads this cookie on load, so a returning visitor is translated straight away */
function googCookie(c){
  const h=location.hostname, doms=[''].concat(h&&h.includes('.')?[';domain=.'+h.split('.').slice(-2).join('.'),';domain='+h]:[]);
  doms.forEach(d=>{ document.cookie=c==='en'?'googtrans=;max-age=0;path=/'+d:'googtrans=/en/'+c+';max-age=31536000;path=/'+d; });
}
const translated=()=>/translated-(ltr|rtl)/.test(document.documentElement.className);

/* Google's own widget lives off-screen; we only drive it */
function loadWidget(){
  if(window.__nmGT) return; window.__nmGT=1;
  if(!$('#nmGtBox')){ const b=document.createElement('div'); b.id='nmGtBox'; b.setAttribute('aria-hidden','true'); b.className='notranslate'; document.body.appendChild(b); }
  window.googleTranslateElementInit=function(){ try{ new google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false},'nmGtBox'); }catch(e){} };
  const s=document.createElement('script'); s.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'; s.async=true;
  s.onerror=()=>{ window.__nmGT=0; }; document.head.appendChild(s);
}
function whenCombo(cb,n){ n=n||0; const c=document.querySelector('.goog-te-combo');
  if(c&&c.options.length>1) return cb(c); if(n>300) return cb(null); setTimeout(()=>whenCombo(cb,n+1),60); }
function learn(){ document.querySelectorAll('.goog-te-combo option').forEach(o=>{ if(o.value) extra[o.value]=o.textContent; }); if(!pop.hidden) draw($('#nmLq').value); }
function reloadOnce(){ try{ if(sessionStorage.getItem('nm_tr_once')==='1'){ sessionStorage.removeItem('nm_tr_once'); return; } sessionStorage.setItem('nm_tr_once','1'); }catch(e){} location.reload(); }

function applyCombo(c){
  whenCombo(combo=>{
    if(!combo){ reloadOnce(); return; }
    learn();
    const opt=[...combo.options].find(o=>o.value&&(o.value===c||o.value===(ALIAS[c]||c)));
    if(!opt){ reloadOnce(); return; }
    combo.value=opt.value; combo.dispatchEvent(new Event('change',{bubbles:true}));
    const t0=Date.now(), chk=setInterval(()=>{
      if(translated()){ clearInterval(chk); try{sessionStorage.removeItem('nm_tr_once')}catch(e){} }
      else if(Date.now()-t0>9000){ clearInterval(chk); if(!translated()) reloadOnce(); }
    },80);
  });
}
function setLang(c){
  saveLang(c); googCookie(c); label(c); closePop();
  if(c==='en'){ if(translated()) location.reload(); return; }
  loadWidget(); applyCombo(c);
}

/* ---------- UI ---------- */
const pill=$('#nmLangPill'), pop=$('#nmLangPop'), list=$('#nmLlist');
function label(c){
  pill.querySelector('.lp-c').textContent=abbr(c);
  pill.querySelector('.lp-f').textContent=flag(c);
  pill.setAttribute('aria-label','Translate, current language '+langName(c));
}
const TOP=['en','es','fr','de','pt','ar','zh-CN','hi','ru','it','ja','ko'];
function draw(q){
  q=(q||'').toLowerCase(); const now=getLang();
  const ids=[...new Set([...CODES,...Object.keys(extra).filter(c=>!Object.values(ALIAS).includes(c))])];
  list.innerHTML=ids.filter(c=>!BLOCK.has(c)&&!unavailable(c))
    .sort((a,b)=>{const ra=TOP.indexOf(a),rb=TOP.indexOf(b);return (ra<0?99:ra)-(rb<0?99:rb)||langName(a).localeCompare(langName(b));})
    .filter(c=>(langName(c)+' '+nativeName(c)+' '+c).toLowerCase().includes(q))
    .map(c=>'<button type="button" class="it" data-c="'+esc(c)+'" aria-pressed="'+(c===now)+'"><span class="fl">'+flag(c)+'</span><span class="nm">'+esc(langName(c))+'<small>'+esc(nativeName(c))+'</small></span></button>').join('')
    ||'<p class="none">No language found</p>';
}
function openPop(){ document.getElementById('nmMenuDropdown').hidden=true; pop.hidden=false; pill.setAttribute('aria-expanded','true'); loadWidget(); $('#nmLq').value=''; draw(''); whenCombo(c=>{ if(c) learn(); }); }
function closePop(){ pop.hidden=true; pill.setAttribute('aria-expanded','false'); }
pill.addEventListener('click',e=>{ e.stopPropagation(); pop.hidden?openPop():closePop(); });
list.addEventListener('click',e=>{ const b=e.target.closest('button[data-c]'); if(b) setLang(b.dataset.c); });
$('#nmLq').addEventListener('input',e=>draw(e.target.value));
document.addEventListener('click',e=>{ if(!e.target.closest('#nmLangPop,#nmLangPill')) closePop(); });
document.getElementById('nmMenuTrigger').addEventListener('click',closePop);
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closePop(); });

/* ---------- first load: remember the visitor's language ---------- */
const saved=getLang(); label(saved);
if(saved!=='en'){
  googCookie(saved); loadWidget();
  whenCombo(combo=>{ if(!combo){ return; } learn(); setTimeout(()=>{ if(!translated()) applyCombo(saved); else { try{sessionStorage.removeItem('nm_tr_once')}catch(e){} } },1200); });
}

})();
