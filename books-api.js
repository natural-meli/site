(function(){var B=window.NM_API_BASE||'https://api.melinatural.com';
var workshop=location.pathname.indexOf('workshop')>-1;
function token(){try{if(workshop)return(JSON.parse(sessionStorage.getItem('nm_cms_session')||'null')||{}).token||'';return sessionStorage.getItem('nm_api_token')||''}catch(e){return''}}
function call(p,o){o=o||{};var h={Accept:'application/json'},t=token();if(t)h.Authorization='Bearer '+t;if(o.body)h['Content-Type']='application/json';return fetch(B+p,{method:o.method||'GET',headers:h,body:o.body,cache:'no-store'}).then(function(r){if(!r.ok)throw r.status;return r.json()})}
window.nmBooks={call:call,token:token,
catalog:function(){return call('/api/books')},
book:function(id){return call('/api/books/'+encodeURIComponent(id))},
load:function(){return call('/api/admin/workshop')},
save:function(d){return call('/api/admin/workshop',{method:'PUT',body:JSON.stringify(d)})}}})();
