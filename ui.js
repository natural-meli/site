(function(){var SEL='.plans,.slots,#pageBody .grid,.meli-drop',el,x,left,moved;
addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;el=e.target.closest&&e.target.closest(SEL);if(el){x=e.clientX;left=el.scrollLeft;moved=false}});
addEventListener('pointermove',function(e){if(!el)return;var d=e.clientX-x;if(Math.abs(d)>5){moved=true;el.classList.add('nm-dragging')}if(moved)el.scrollLeft=left-d});
addEventListener('pointerup',function(){if(el)el.classList.remove('nm-dragging');el=null;setTimeout(function(){moved=false})});
addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation()}},true);})();
