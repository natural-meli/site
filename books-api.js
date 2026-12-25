(function(){var B=(window.NM_API_BASE||'https://api.melinatural.com').replace(/\/$/,'');
function token(){try{for(var i=0;i<sessionStorage.length;i++){var v=sessionStorage.getItem(sessionStorage.key(i));if(location.pathname.indexOf('workshop')>-1&&v&&v.indexOf('"token"')>-1)return JSON.parse(v).token}return sessionStorage.getItem('nm_api_token')||''}catch(e){return''}}
function call(p,o){o=o||{};var h={Accept:'application/json'},t=token();if(t)h.Authorization='Bearer '+t;if(o.body)h['Content-Type']='application/json';return fetch(B+p,{method:o.method||'GET',headers:h,body:o.body,cache:'no-store'}).then(function(r){if(!r.ok)throw r.status;return r.json()})}
// Set to true once the back end is connected. Until then the page shows books-seed.json.
var LIVE=true;
function seed(){return fetch('/books-seed.json',{cache:'no-store'}).then(function(r){return r.json()})}
function pub(d){return{categories:d.cats,settings:d.settings,books:d.books.map(function(b){return{id:b.id,title:b.title,hook:b.hook,teaser:b.teaser,quote:b.quote,tier:b.tier,cover:b.cover,cats:b.cats,eps:b.eps,status:'published'}})}}
window.nmBooks={call:call,seed:seed,
catalog:function(){return LIVE?call('/api/books'):seed().then(pub)},
book:function(id){return LIVE?call('/api/books/'+encodeURIComponent(id)):seed().then(function(d){return d.books.filter(function(b){return b.id===id})[0]||{chapters:[]}})},
load:function(){return call('/api/admin/workshop')},
save:function(d){return call('/api/admin/workshop',{method:'PUT',body:JSON.stringify(d)})}}})();
