/* Logo, icon, site name and tagline from CMS > Site Settings. */
(function(){
"use strict";
var API=String(window.NATURAL_MELI_API||"https://api.melinatural.com").replace(/\/+$/,"");
function ok(u){return /^https:\/\//i.test(String(u||""));}
function icon(rel,href){var l=document.querySelector('link[rel="'+rel+'"]');if(!l){l=document.createElement("link");l.rel=rel;document.head.appendChild(l);}l.removeAttribute("type");l.href=href;}
function apply(b){
  if(!b)return;
  if(ok(b.favicon)){icon("icon",b.favicon);icon("apple-touch-icon",b.favicon);}
  var head=document.querySelector("header");
  var link=head&&(head.querySelector(".nm-brand")||head.querySelector('a[href^="index.html"],a[href="#home"]'));
  if(link&&ok(b.logo)){
    var img=new Image();img.alt=b.name||"Logo";img.style.cssText="height:34px;max-width:150px;object-fit:contain;vertical-align:middle;margin-right:8px";
    img.onload=function(){var m=link.querySelector(".nm-brand-mark,svg");if(m)m.replaceWith(img);else link.prepend(img);};
    img.src=b.logo;
  }
  if(link&&b.name){var n=link.querySelector(".nm-brand-mark ~ span, img ~ span");if(n)n.textContent=b.name;}
  var foot=document.querySelector("footer");
  if(foot&&b.tagline&&!foot.querySelector(".nm-tagline")){var p=document.createElement("p");p.className="nm-tagline";p.textContent=b.tagline;foot.prepend(p);}
}
function extras(c){
  var m=c.meta||{},l=c.links||{},f=c.flags||{},foot=document.querySelector("footer");
  if(m.title)document.title=m.title;
  if(m.description){var d=document.querySelector('meta[name="description"]');if(!d){d=document.createElement("meta");d.name="description";document.head.appendChild(d);}d.content=m.description;}
  if(m.announce){var bar=document.createElement("div");bar.textContent=m.announce;bar.style.cssText="padding:8px 14px;text-align:center;background:#c9a66b;color:#160d12;font-size:14px";document.body.prepend(bar);}
  if(foot){
    var row=document.createElement("p");row.style.cssText="display:flex;flex-wrap:wrap;gap:12px;justify-content:center";
    [["whatsapp_url","WhatsApp"],["telegram_url","Telegram"],["instagram_url","Instagram"],["facebook_url","Facebook"],["x_url","X"],["tiktok_url","TikTok"],["youtube_url","YouTube"],["telegram_channel_url","Telegram channel"],["contact_email","Email"]].forEach(function(k){
      var v=l[k[0]];if(!v)return;var href=k[0]==="contact_email"?"mailto:"+v:v;if(!/^(https:|mailto:)/i.test(href))return;
      var x=document.createElement("a");x.href=href;x.textContent=k[1];x.rel="noopener";x.style.color="inherit";row.appendChild(x);});
    if(l.contact_hours){var h=document.createElement("span");h.textContent=l.contact_hours;row.appendChild(h);}
    if(row.children.length)foot.appendChild(row);
  }
  if(f.ageGate===false){var g=document.getElementById("ageGate");if(g)g.style.display="none";}
  if(/^G-[A-Z0-9]{4,20}$/i.test(m.analytics||"")){var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+m.analytics;document.head.appendChild(s);window.dataLayer=window.dataLayer||[];var gt=function(){window.dataLayer.push(arguments);};gt("js",new Date());gt("config",m.analytics);}
  if(f.maintenance){var w=document.createElement("div");w.textContent="We will be back shortly.";w.style.cssText="position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:#160d12;color:#fff;font-size:20px";document.body.appendChild(w);}
}
function start(){
  fetch(API+"/api/public/site-content",{headers:{Accept:"application/json"},cache:"no-store"})
    .then(function(r){return r.ok?r.json():null;}).then(function(j){if(j&&j.content){apply(j.content.brand);extras(j.content);}}).catch(function(){});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
