
(function(){
var d=document.documentElement,g=document.getElementById('ag');
try{if(window.nmStore.getItem('ageOK')){g.remove();return}}catch(e){}
d.classList.add('ag-locked');
document.getElementById('ag-yes').onclick=function(){try{window.nmStore.setItem('ageOK','1')}catch(e){}d.classList.remove('ag-locked');g.remove()};
document.getElementById('ag-no').onclick=function(){location.replace('https://www.google.com')};
})();
