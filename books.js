/* Natural MELI — books: default shelf, card builder, drag-to-scroll and the droplet press effect.
   Photo books (the woman's pictures) can be replaced from the CMS (stories.items); artwork books always stay in between. */
(function(){
"use strict";
var DEFAULTS=[
 {id:"midnight-whispers",kind:"photo",title:"Midnight Whispers",sub:"Some desires are only spoken in the dark.",img:"pics/story-1.webp",pos:"14% 30%",tier:"Regular",access:"FREE TEASER"},
 {id:"masked-desires",kind:"art",title:"Masked Desires",sub:"A masquerade, a stranger, a secret kept.",img:"pics/book-masked-desires.webp",tier:"Premium",access:"FULL STORY"},
 {id:"behind-the-mask",kind:"photo",title:"Behind The Mask",sub:"A night of candlelight. A secret waiting to unfold.",img:"pics/story-2.webp",pos:"14% 30%",tier:"VIP",access:"FULL STORY"},
 {id:"forbidden-flirts",kind:"art",title:"Forbidden Flirts",sub:"Some rules were made to be bent.",img:"pics/book-forbidden-flirts.webp",tier:"Regular",access:"FREE TEASER"},
 {id:"touch-of-temptation",kind:"photo",title:"Touch Of Temptation",sub:"One journey. One night. A memory that lingers.",img:"pics/story-3.webp",pos:"14% 30%",tier:"VIP",access:"EXCLUSIVE"},
 {id:"velvet-secrets",kind:"art",title:"Velvet Secrets",sub:"Behind the lace, every secret has a pulse.",img:"pics/book-velvet-secrets.webp",tier:"VIP",access:"FULL STORY"}
];
var shelf=DEFAULTS.slice();
var ICON={Regular:"♧",Premium:"❖",VIP:"♛"};
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function safeImg(u){u=String(u||"").trim();if(!u||/^(javascript|vbscript):/i.test(u))return"";if(/^data:/i.test(u)&&!/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(u))return"";return u;}
function go(){ if(typeof window.nav==="function") window.nav("login"); else location.href="app.html?start=login"; }

function build(b){
  var tier=ICON[b.tier]?b.tier:"Regular",cls=tier.toLowerCase();
  var el=document.createElement("article");
  el.className="nm-book "+(b.kind==="art"?"art":"photo");
  el.tabIndex=0;el.setAttribute("role","link");el.setAttribute("data-tier",cls);
  el.setAttribute("aria-label",esc(b.title)+" — "+tier+" "+esc(b.access));
  var parts=String(b.title||"").toUpperCase().split(" "),first=parts.shift(),title=esc(first)+(parts.length?"<br>"+esc(parts.join(" ")):"");
  el.innerHTML=
   '<div class="nm-book-cover">'+
     '<img src="'+esc(safeImg(b.img))+'" alt="'+(b.kind==="art"?esc(b.title)+" book cover":"")+'" draggable="false" loading="lazy" decoding="async"'+(b.pos?' style="object-position:'+esc(b.pos)+'"':"")+'>'+
     (b.kind==="art"?"":'<div class="nm-grade"></div><div class="nm-title"><h3>'+title+'</h3><span class="rule">──── ♥ ────</span><p>'+esc(b.sub)+'</p></div>')+
     '<span class="nm-chip '+cls+'">'+ICON[tier]+' '+esc(tier.toUpperCase())+'</span>'+
   '</div>'+
   '<div class="nm-cap"><b>'+ICON[tier]+' '+esc(tier.toUpperCase())+' · '+esc(b.access)+'</b>'+(b.kind==="art"?'<small>'+esc(b.sub)+'</small>':'')+'<span class="go">READ NOW →</span></div>';
  return el;
}

/* press = shrink to a droplet, release = spring back; tap (not drag) opens the book */
function wire(track,opts){
  opts=opts||{};
  var down=false,sx=0,sl=0,moved=false,cur=null,drag=!!opts.drag;
  function press(card){cur=card;card.classList.remove("released");card.classList.add("pressed");}
  function release(){
    if(!cur)return;var c=cur;cur=null;
    c.classList.remove("pressed");c.classList.add("released");
    setTimeout(function(){c.classList.remove("released");},800);
  }
  track.addEventListener("pointerdown",function(e){
    var card=e.target.closest(".nm-book");if(!card||(e.pointerType==="mouse"&&e.button!==0))return;
    down=true;moved=false;sx=e.clientX;sl=track.scrollLeft;press(card);
  });
  window.addEventListener("pointermove",function(e){
    if(!down||!drag||e.pointerType!=="mouse")return;
    var dx=e.clientX-sx;if(Math.abs(dx)>6){moved=true;track.classList.add("dragging");}
    if(moved)track.scrollLeft=sl-dx;
  });
  function up(){down=false;track.classList.remove("dragging");release();}
  window.addEventListener("pointerup",up);
  window.addEventListener("pointercancel",up);   /* touch swipe starts a native scroll → pointercancel → springs back */
  track.addEventListener("scroll",function(){if(down&&Math.abs(track.scrollLeft-sl)>8){moved=true;}},{passive:true});
  track.addEventListener("click",function(e){
    var card=e.target.closest(".nm-book");if(!card)return;
    if(moved){moved=false;e.preventDefault();return;}
    setTimeout(go,230);                         /* let the droplet spring play first */
  });
  track.addEventListener("keydown",function(e){
    if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("nm-book")){e.preventDefault();go();}
  });
  track.addEventListener("dragstart",function(e){e.preventDefault();});
  track.addEventListener("contextmenu",function(e){if(e.pointerType==="touch")e.preventDefault();});
}

function dots(track){
  var d=document.createElement("div");d.className="nm-book-dots";d.setAttribute("aria-hidden","true");
  track.insertAdjacentElement("afterend",d);
  function mk(){d.innerHTML="";Array.prototype.forEach.call(track.children,function(){d.appendChild(document.createElement("i"));});mark();}
  function mark(){
    var kids=track.children;if(!kids.length)return;var mid=track.scrollLeft+track.clientWidth/2,best=0,min=1e9;
    for(var i=0;i<kids.length;i++){var c=kids[i].offsetLeft+kids[i].offsetWidth/2,dist=Math.abs(c-mid);if(dist<min){min=dist;best=i;}}
    if(track.scrollLeft+track.clientWidth>=track.scrollWidth-4)best=kids.length-1;
    if(track.scrollLeft<=2)best=0;
    Array.prototype.forEach.call(d.children,function(x,i){x.className=i===best?"on":"";});
  }
  track.addEventListener("scroll",function(){requestAnimationFrame(mark);},{passive:true});
  mk();return mk;
}

function render(track){
  track.innerHTML="";
  shelf.forEach(function(b){track.appendChild(build(b));});
}

/* CMS: up to 3 items replace the photo books in order; artwork books are untouched */
function applyCms(items){
  if(!Array.isArray(items))return;
  var vis=items.filter(function(x){return x&&x.visible!==false;}).slice(0,3),k=0;
  shelf=DEFAULTS.map(function(b){
    if(b.kind!=="photo")return b;
    var it=vis[k++];if(!it)return b;
    var t=/vip/i.test(it.tier)?"VIP":/prem/i.test(it.tier)?"Premium":"Regular";
    return {id:b.id,kind:"photo",title:it.title||b.title,sub:String(it.description||b.sub).replace(/\n/g," "),img:safeImg(it.image)||b.img,pos:safeImg(it.image)?"center 30%":b.pos,tier:t,access:String(it.accessLabel||"").replace(/^.*·\s*/,"")||(t==="Regular"?"FREE TEASER":"FULL STORY")};
  });
}

window.NM_BOOKS={
  mount:function(track,opts){render(track);wire(track,opts);var mk=opts&&opts.dots?dots(track):null;track._nmRefresh=function(){render(track);if(mk)mk();};return track;},
  applyCms:function(items){applyCms(items);var t=document.getElementById("storyGrid");if(t&&t._nmRefresh)t._nmRefresh();},
  all:function(){return shelf.slice();}
};
})();
