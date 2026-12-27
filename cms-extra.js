/* Loads the social links, legal text and TV content saved in the CMS. */
(function(){
fetch('https://api.melinatural.com/api/settings',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
var s=j.settings||{},d={};try{d=JSON.parse(s.newsite_extra||'{}')||{}}catch(e){}
var L=window.nmLinks||{},T=window.nmText||{};
Object.keys(L).forEach(function(k){var v=(d.links&&d.links[k])||s[k.toLowerCase()+'_url'];if(/^https:\/\//i.test(v||''))L[k]=v});
Object.keys(T).forEach(function(k){if(d.text&&d.text[k])T[k]=d.text[k]});
if(window.nmSetTv)window.nmSetTv(d);
window.nmExtraLoaded=true}).catch(function(){});
})();
