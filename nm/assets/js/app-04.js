
(function(){
var hero=document.getElementById('hero'),img=hero.querySelector('img');
var o=new MutationObserver(fill);
function fill(){var x=document.querySelector('#root img[alt*="Velvet Curves"]');if(x&&x.getAttribute('src')){img.src=x.src;o.disconnect()}}
o.observe(document.body,{childList:true,subtree:true});fill();
hero.querySelector('button').onclick=function(){window.nmAuth('signup')};
})();
