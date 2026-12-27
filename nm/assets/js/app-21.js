
(function(){
var h=document.getElementById('yw'),top=h.querySelector('.top'),acts=h.querySelector('.acts'),q=function(v){return h.querySelector('[data-v='+v+']')},bell=q('bell');
top.prepend(q('home'));top.append(q('up'),q('down'));
var hint=document.createElement('span');hint.className='hint';acts.append(hint,bell);
function paint(){var on=bell.getAttribute('aria-pressed')==='true';hint.innerHTML=(on?'TV alerts on':'Get TV alerts')+' <b aria-hidden="true">&#10142;</b>'}
hint.style.cursor="pointer";hint.onclick=function(){bell.click()};
new MutationObserver(paint).observe(bell,{attributes:true,attributeFilter:['aria-pressed']});paint();
})();
