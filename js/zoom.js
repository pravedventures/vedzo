/* Full-screen product photo: pinch, double-tap or scroll to zoom, drag to move.
   A sharper copy named <photo>-large.jpg in img/products/ is used when it exists. */
(function(){
 let box,img,list=[],at=0,s=1,x=0,y=0,moved=false,opener=null,last={t:0,x:0,y:0};
 const pts=new Map(),MAX=5;
 const large=u=>/^img\/products\/.+\.jpe?g$/i.test(u)?u.replace(/(\.jpe?g)$/i,'-large$1'):u.replace(/(drive\.google\.com\/thumbnail\?.*sz=w)\d+/,'$12000');
 const draw=anim=>{
  const mx=Math.max(0,(img.offsetWidth*s-box.clientWidth)/2),my=Math.max(0,(img.offsetHeight*s-box.clientHeight)/2);
  x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y));
  img.style.transition=anim?'transform .2s':'none';img.style.transform=`translate(${x}px,${y}px) scale(${s})`;
  box.querySelector('[data-z="-1"]').disabled=s<=1;box.querySelector('[data-z="1"]').disabled=s>=MAX;
 };
 /* zoom to n times, keeping the point (cx,cy) under the finger */
 const zoom=(n,cx,cy,anim)=>{n=Math.max(1,Math.min(MAX,n));const px=cx-box.clientWidth/2,py=cy-box.clientHeight/2;x=px-(px-x)*n/s;y=py-(py-y)*n/s;s=n;draw(anim)};
 const show=i=>{at=(i+list.length)%list.length;const u=list[at].src;s=1;x=y=0;img.alt=list[at].alt;img.src=u;draw();
  const big=large(u);if(big!==u){const l=new Image();l.onload=()=>{if(list[at]&&list[at].src===u)img.src=big};l.src=big}};
 const shut=()=>{if(!box||box.hidden)return;box.hidden=true;pts.clear();document.documentElement.style.overflow='';if(opener)opener.focus({preventScroll:true})};
 const close=()=>{if(history.state&&history.state.vedzoZoom)history.back();else shut()};
 const mid=()=>{const a=[...pts.values()];return a.length<2?{x:a[0].x,y:a[0].y,d:0}:{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2,d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}};
 function build(){
  box=document.createElement('div');box.className='zoom';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Product photo');
  box.innerHTML='<img alt="" draggable="false"><button type="button" class="z-x" aria-label="Close photo">✕</button><button type="button" class="z-p" aria-label="Previous photo">‹</button><button type="button" class="z-n" aria-label="Next photo">›</button><div class="z-bar"><button type="button" data-z="-1" aria-label="Zoom out">−</button><span>Pinch or double-tap to zoom</span><button type="button" data-z="1" aria-label="Zoom in">+</button></div>';
  document.body.appendChild(box);img=box.querySelector('img');
  box.querySelector('.z-x').onclick=close;
  box.querySelector('.z-p').onclick=()=>show(at-1);box.querySelector('.z-n').onclick=()=>show(at+1);
  box.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>zoom(b.dataset.z>0?s*1.6:s/1.6,box.clientWidth/2,box.clientHeight/2,true));
  box.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;if(!pts.size)moved=false;else moved=true;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});try{box.setPointerCapture(e.pointerId)}catch(_){}});
  box.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const a=mid();if(Math.hypot(e.clientX-p.x,e.clientY-p.y)>3)moved=true;else if(!moved)return;
   pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const b=mid();x+=b.x-a.x;y+=b.y-a.y;if(a.d&&b.d)zoom(s*b.d/a.d,b.x,b.y);else draw()});
  const up=e=>{if(!pts.delete(e.pointerId)||pts.size||moved||e.type==='pointercancel')return;
   const now=Date.now();if(now-last.t<320&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<40){last.t=0;zoom(s>1?1:2.5,e.clientX,e.clientY,true)}else last={t:now,x:e.clientX,y:e.clientY}};
  box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
  box.addEventListener('wheel',e=>{e.preventDefault();zoom(s*Math.exp(-e.deltaY/400),e.clientX,e.clientY)},{passive:false});
  addEventListener('resize',()=>{if(!box.hidden)draw()});
  addEventListener('popstate',shut);addEventListener('hashchange',shut);
  addEventListener('keydown',e=>{if(box.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft'&&list.length>1)show(at-1);else if(e.key==='ArrowRight'&&list.length>1)show(at+1);
   else if(e.key==='Tab'){const f=[...box.querySelectorAll('button')].filter(b=>!b.hidden&&!b.disabled),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
 }
 /* called after a product page is drawn */
 window.vedzoZoom=root=>{
  const pics=[...root.querySelectorAll('.pic.photo')];
  pics.forEach((p,i)=>{const im=p.querySelector('img'),b=document.createElement('button');b.type='button';b.className='z-open';b.textContent='Tap to zoom';b.setAttribute('aria-label','Zoom photo: '+im.alt);p.appendChild(b);p.classList.add('can-zoom');
   p.addEventListener('click',()=>{if(!box)build();opener=b;list=pics.map(q=>{const m=q.querySelector('img');return{src:m.getAttribute('src'),alt:m.alt}});
    box.hidden=false;document.documentElement.style.overflow='hidden';box.querySelector('.z-p').hidden=box.querySelector('.z-n').hidden=list.length<2;show(i);history.pushState({vedzoZoom:1},'');box.querySelector('.z-x').focus({preventScroll:true})});});
 };
})();
