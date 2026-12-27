
/* wide screens: the mouse wheel slides the big photos sideways */
document.querySelector('#lib .grid').addEventListener('wheel',function(e){var lib=document.getElementById('lib');if(lib.dataset.mode!=='one'||!matchMedia('(min-width:900px)').matches||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;var max=this.scrollWidth-this.clientWidth;if((e.deltaY>0&&this.scrollLeft<max-1)||(e.deltaY<0&&this.scrollLeft>0)){e.preventDefault();this.scrollBy({left:e.deltaY>0?this.clientWidth*.6:-this.clientWidth*.6,behavior:'smooth'})}},{passive:false});
