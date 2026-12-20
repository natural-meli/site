/* Natural MELI — photo access by plan.
   Nothing is hard-coded per photo: every photo's plan comes from the CMS item (item.tier).
   Accepted values (any case): Regular / Free, Premium, VIP. Missing = Regular (open to all).
   Optional: item.thumb (small preview image) is used in grids/sliders so full-size files aren't downloaded up front.
   Optional: window.NM_MEMBER_TIER = 'regular' | 'premium' | 'vip' set after login, so eligible members can open locked photos. */
(function(){
"use strict";
var RANK={regular:0,premium:1,vip:2},LABEL={regular:"Regular",premium:"Premium",vip:"VIP"},ICON={premium:"\u2756",vip:"\u265B"};
var plans=[];
function tierOf(it){
  if(!it||typeof it!=="object")return"regular";
  var s=[it.tier,it.plan,it.access,it.accessLabel].join(" ");
  return /vip/i.test(s)?"vip":/prem/i.test(s)?"premium":"regular";
}
function memberRank(){var t=String(window.NM_MEMBER_TIER||"").toLowerCase();return RANK[t]!=null?RANK[t]:-1;}
function locked(tier){return RANK[tier]>0&&memberRank()<RANK[tier];}
function setPlans(list){plans=Array.isArray(list)?list:[];}
function planInfo(tier){
  for(var i=0;i<plans.length;i++){var p=plans[i];if(p&&p.visible!==false&&tierOf({tier:p.name})===tier&&tier!=="regular")return p;}
  return null;
}
function go(p){if(typeof window.nav==="function")window.nav(p);else location.href=p==="login"?"app.html?start=login":"app.html?start=register";}

/* popup (built once, on demand) */
var gate,lastFocus;
function build(){
  gate=document.createElement("div");gate.className="nm-gate";gate.hidden=true;
  gate.setAttribute("role","dialog");gate.setAttribute("aria-modal","true");gate.setAttribute("aria-labelledby","nmGateT");
  gate.innerHTML='<div class="nm-gate-card"><button type="button" class="nm-gate-x" aria-label="Close">\u2715</button>'+
    '<div class="nm-gate-ico" aria-hidden="true"></div><h3 id="nmGateT"></h3><p class="nm-gate-msg"></p><div class="nm-gate-price"></div>'+
    '<button type="button" class="nm-gate-go"></button><button type="button" class="nm-gate-login">Already a member? Log in</button></div>';
  document.body.appendChild(gate);
  gate.addEventListener("click",function(e){if(e.target===gate)close();});
  gate.querySelector(".nm-gate-x").onclick=close;
  gate.querySelector(".nm-gate-go").onclick=function(){go("register");};
  gate.querySelector(".nm-gate-login").onclick=function(){go("login");};
  document.addEventListener("keydown",function(e){if(!gate.hidden&&e.key==="Escape")close();});
}
function prompt(tier){
  if(!gate)build();
  var L=LABEL[tier]||"Premium",p=planInfo(tier),card=gate.firstChild;
  card.setAttribute("data-tier",tier);
  gate.querySelector(".nm-gate-ico").textContent="\uD83D\uDD12";
  gate.querySelector("h3").textContent=L+" members only";
  gate.querySelector(".nm-gate-msg").textContent="This photo is part of the "+L+" collection. Subscribe to a "+L+(tier==="premium"?" (or VIP)":"")+" plan to be eligible to view it.";
  var pr=gate.querySelector(".nm-gate-price");
  pr.textContent=p&&p.price!=null&&p.price!==""?(p.currency||"$")+p.price+" / "+(p.period||"month"):"";
  pr.style.display=pr.textContent?"":"none";
  gate.querySelector(".nm-gate-go").textContent="Join "+L+" \u2192";
  lastFocus=document.activeElement;gate.hidden=false;document.body.style.overflow="hidden";
  gate.querySelector(".nm-gate-go").focus();
}
function close(){if(!gate||gate.hidden)return;gate.hidden=true;document.body.style.overflow="";if(lastFocus&&lastFocus.focus)lastFocus.focus();}

/* add lock look to a tile element */
function decorate(el,tier,isBg){
  el.setAttribute("data-tier",tier);
  if(!locked(tier))return false;
  el.classList.add("nm-locked");if(isBg)el.classList.add("nm-bgtile");
  var chip=document.createElement("span");chip.className="nm-lock-chip";chip.setAttribute("data-tier",tier);chip.textContent=(ICON[tier]||"")+" "+LABEL[tier].toUpperCase();
  var mid=document.createElement("span");mid.className="nm-lock-mid";mid.innerHTML='<i data-tier="'+tier+'" aria-hidden="true">\uD83D\uDD12</i>';
  el.appendChild(chip);el.appendChild(mid);
  var cap=(el.getAttribute("aria-label")||"Photo")+" \u2014 "+LABEL[tier]+" members only";el.setAttribute("aria-label",cap);
  return true;
}
window.NM_GATE={tierOf:tierOf,locked:locked,decorate:decorate,prompt:prompt,setPlans:setPlans,close:close};
})();
