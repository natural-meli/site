/* Natural MELI — books: default shelf, card builder, drag-to-scroll and a subtle press effect.
   Photo books (the woman's pictures) can be replaced from the CMS (stories.items); artwork books always stay in between. */
(function(){
"use strict";
var DEFAULTS=[
 {id:"midnight-whispers",rating:"4",kind:"photo",title:"Midnight Whispers",sub:"Some desires are only spoken in the dark.",img:"images/story-1.webp",pos:"14% 30%",tier:"Regular",access:"FREE TEASER"},
 {id:"masked-desires",rating:"5",kind:"art",title:"Masked Desires",sub:"A masquerade, a stranger, a secret kept.",img:"images/book-masked-desires.webp",tier:"Premium",access:"FULL STORY"},
 {id:"behind-the-mask",rating:"5",kind:"photo",title:"Behind The Mask",sub:"A night of candlelight. A secret waiting to unfold.",img:"images/story-2.webp",pos:"14% 30%",tier:"VIP",access:"FULL STORY"},
 {id:"forbidden-flirts",rating:"4",kind:"art",title:"Forbidden Flirts",sub:"Some rules were made to be bent.",img:"images/book-forbidden-flirts.webp",tier:"Regular",access:"FREE TEASER"},
 {id:"touch-of-temptation",rating:"4.5",kind:"photo",title:"Touch Of Temptation",sub:"One journey. One night. A memory that lingers.",img:"images/story-3.webp",pos:"14% 30%",tier:"VIP",access:"EXCLUSIVE"},
 {id:"velvet-secrets",rating:"4.5",kind:"art",title:"Velvet Secrets",sub:"Behind the lace, every secret has a pulse.",img:"images/book-velvet-secrets.webp",tier:"VIP",access:"FULL STORY"},
 {id:"coming-soon",rating:"",kind:"photo",title:"Coming Soon",sub:"A new story is on the way.",img:"images/gallery-5.webp",pos:"center 30%",tier:"Premium",access:"FULL STORY"}
];
var shelf=DEFAULTS.slice();
var ICON={Regular:"♧",Premium:"❖",VIP:"♛"};
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function safeImg(u){u=String(u||"").trim();if(!u||/^(javascript|vbscript):/i.test(u))return"";if(/^data:/i.test(u)&&!/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(u))return"";return u;}
function go(){ if(typeof window.nav==="function") window.nav("login"); else location.href="app.html?start=login"; }

function stars(v){
  var n=Math.min(5,parseFloat(v)||0);if(n<=0)return"";
  return '<span class="nm-stars" role="img" aria-label="'+n+' out of 5 stars"><i aria-hidden="true">★★★★★<em style="width:'+(n*20)+'%">★★★★★</em></i><span>'+n+'/5</span></span>';
}
function saved(){try{return JSON.parse(localStorage.getItem("nm_saved_books")||"[]")}catch(e){return[]}}
var MARK='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';

function build(b){
  var tier=ICON[b.tier]?b.tier:"Regular",cls=tier.toLowerCase();
  var el=document.createElement("article");
  el.className="nm-book "+(b.kind==="art"?"art":"photo")+" t-"+cls;
  el.tabIndex=0;el.setAttribute("role","link");el.setAttribute("data-tier",cls);el.setAttribute("data-id",b.id);
  el.setAttribute("aria-label",b.title+" — "+tier+" "+b.access);
  var on=saved().indexOf(b.id)>-1;
  el.innerHTML=
   '<div class="nm-book-stage">'+
     '<span class="nm-chip '+cls+'">'+ICON[tier]+' '+esc(tier.toUpperCase())+'</span>'+
     '<div class="nm-book-cover">'+
       '<img src="'+esc(safeImg(b.img))+'" alt="'+(b.kind==="art"?esc(b.title)+" book cover":"")+'" draggable="false" loading="lazy" decoding="async"'+(b.pos?' style="object-position:'+esc(b.pos)+'"':"")+'>'+
       (b.kind==="art"?"":'<div class="nm-grade"></div><div class="nm-title"><h3>'+esc(String(b.title||"").toUpperCase())+'</h3><span class="rule">♥</span></div>')+
     '</div>'+
   '</div>'+
   '<div class="nm-cap">'+
     '<span class="kind">Ebook · '+esc(b.access)+'</span>'+
     '<b>'+esc(b.title)+'</b>'+
     '<span class="author">'+esc(b.author||"Natural Meli")+'</span>'+
     (b.sub?'<small>“'+esc(b.sub)+'”</small>':"")+
     '<div class="nm-foot">'+stars(b.rating)+
       '<button type="button" class="nm-save" aria-pressed="'+on+'" aria-label="Save '+esc(b.title)+'">'+MARK+'</button></div>'+
   '</div>';
  return el;
}

/* press = settle slightly, release = ease back; tap (not drag) opens the book */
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
    if(e.target.closest(".nm-save"))return;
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
  window.addEventListener("pointercancel",up);   /* touch swipe starts a native scroll → pointercancel → eases back */
  track.addEventListener("scroll",function(){if(down&&Math.abs(track.scrollLeft-sl)>8){moved=true;}},{passive:true});
  track.addEventListener("click",function(e){
    var card=e.target.closest(".nm-book");if(!card)return;
    if(moved){moved=false;e.preventDefault();return;}
    var mk=e.target.closest(".nm-save");
    if(mk){var id=card.getAttribute("data-id"),list=saved(),at=list.indexOf(id);if(at>-1)list.splice(at,1);else list.push(id);
      try{localStorage.setItem("nm_saved_books",JSON.stringify(list))}catch(x){}mk.setAttribute("aria-pressed",String(at<0));return;}
    setTimeout(go,160);                         /* let the press ease back first */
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

/* CMS: the first 3 posted books take the place of the photo books; every further book is added at the end */
function applyCms(items){
  if(!Array.isArray(items))return;
  var vis=items.filter(function(x){return x&&x.visible!==false;}),k=0;
  function make(it,b){
    var t=/vip/i.test(it.tier)?"VIP":/prem/i.test(it.tier)?"Premium":"Regular",img=safeImg(it.image);
    var r=it.rating==null||it.rating===""?b.rating:it.rating;
    return {id:b.id,kind:it.cover==="art"&&img?"art":"photo",title:it.title||b.title,sub:String(it.text||it.description||b.sub||"").replace(/\n/g," "),
      author:it.author||"",rating:r,img:img||b.img,pos:img?"center 30%":b.pos,tier:t,
      access:String(it.accessLabel||"").replace(/^.*·\s*/,"")||(t==="Regular"?"FREE TEASER":"FULL STORY")};
  }
  if(!vis.length){shelf=DEFAULTS.slice();return;}
  var out=vis.filter(function(it){return it.title;}).map(function(it,n){
    return make(it,{id:String(it.title).toLowerCase().replace(/[^a-z0-9]+/g,"-")||("cms-"+n),title:it.title,sub:"",rating:"",img:"images/book-velvet-secrets.webp",pos:"center 30%"});
  });
  shelf=out;
}

window.NM_BOOKS={
  mount:function(track,opts){render(track);wire(track,opts);var mk=opts&&opts.dots?dots(track):null;track._nmRefresh=function(){render(track);if(mk)mk();};return track;},
  applyCms:function(items){applyCms(items);var t=document.getElementById("storyGrid");if(t&&t._nmRefresh)t._nmRefresh();},
  all:function(){return shelf.slice();}
};
})();
