/* ---------- how things feel ---------- */
const APPLE=/Mac|iPhone|iPad/.test(navigator.platform||'');
/* 1. Everything you can press gives a little under the finger and springs back. Big things move less than small ones. */
(()=>{const SPRING='linear(0,.3 9%,.7 19%,.97 29%,1.07 40%,1.055 50%,1.012 64%,.995 78%,1)';let now=null;
 const find=t=>{const a=t.closest?.('a,button,summary');if(!a)return null;return a.classList.contains('sg')?document.querySelector(`.sn[data-s="${a.dataset.id}"] .up`):a};
 const up=()=>{if(!now)return;const{el,s,t}=now;now=null;const wait=Math.max(0,95-(performance.now()-t));setTimeout(()=>{const a=el.animate([{scale:s},{scale:1}],{duration:420,easing:CSS.supports('transition-timing-function','linear(0,1)')?SPRING:'cubic-bezier(.34,1.56,.64,1)'});el._d?.cancel();el._d=a},wait)};
 addEventListener('pointerdown',ev=>{if(ev.button)return;const el=find(ev.target);if(!el)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.animate([{opacity:.6},{opacity:1}],{duration:200});return}
  const b=el.getBoundingClientRect(),s=1-Math.min(.07,10/Math.max(b.width,b.height,1));el._d?.cancel();el._d=el.animate([{scale:1},{scale:s}],{duration:90,easing:'cubic-bezier(.23,1,.32,1)',fill:'forwards'});now={el,s,t:performance.now()}},{passive:true});
 addEventListener('pointerup',up,{passive:true});addEventListener('pointercancel',up,{passive:true});addEventListener('dragstart',up)})();
/* 2. Rubber band: reaching the very top or bottom gives one clean stretch and snap. Normal scrolling is never touched.
   iPhones, iPads, Macs and Android phones do this themselves. On Windows the browser's own stretch is switched off so there is only ever one,
   and the rest of the same flick is ignored until the wheel or trackpad has gone quiet. */
(()=>{if(APPLE||/Android/.test(navigator.userAgent))return;document.documentElement.style.overscrollBehaviorY='none';
 let quiet=true,q=0,last=0,run=null,y0=scrollY,t0=0,speed=0;const max=()=>document.documentElement.scrollHeight-innerHeight;
 const off=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.querySelector('dialog[open]')||document.documentElement.classList.contains('moving');
 const bounce=dir=>{const el=document.getElementById('app');if(!quiet||run||off()||!el||max()<=0)return;quiet=false;const a=dir*(30+Math.min(26,Math.abs(speed)*9));
  run=el.animate([{transform:'translate3d(0,0,0)',easing:'cubic-bezier(.2,.7,.3,1)'},{transform:`translate3d(0,${a}px,0)`,offset:.3,easing:'cubic-bezier(.35,0,.2,1)'},{transform:'translate3d(0,0,0)'}],{duration:320});run.onfinish=run.oncancel=()=>run=null};
 addEventListener('wheel',ev=>{if(ev.ctrlKey||Math.abs(ev.deltaX)>Math.abs(ev.deltaY))return;last=performance.now();clearTimeout(q);q=setTimeout(()=>{quiet=true;speed=0},170);
  if(ev.deltaY<0&&scrollY<=0)bounce(1);else if(ev.deltaY>0&&scrollY>=max()-1)bounce(-1)},{passive:true});
 addEventListener('scroll',()=>{const n=performance.now(),y=scrollY;if(n-t0>4)speed=(y-y0)/Math.max(8,n-t0);const v=speed;y0=y;t0=n;if(n-last<260&&Math.abs(v)>.6){if(y<=0&&v<0)bounce(1);else if(y>=max()-1&&v>0)bounce(-1)}},{passive:true})})();
