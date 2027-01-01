/* Pull down to refresh in the installed app (browsers already have their own). */
(()=>{if(!(matchMedia('(display-mode: standalone)').matches||navigator.standalone))return;
const tip=document.createElement('div');tip.style.cssText='position:fixed;left:50%;top:0;z-index:80;width:40px;height:40px;margin-left:-20px;border-radius:50%;background:#e9bc67;color:#07111f;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;pointer-events:none;transform:translateY(-60px)';tip.textContent='↻';document.body.append(tip);
let y0=null,x0=0,d=0;const need=90,reset=()=>{y0=null;d=0;tip.style.transform='translateY(-60px)'};
/* not over a video, a 3D model, a slider, a menu or anything half written */
const blocked=t=>window.scrollY>0||t.closest('#side,.accbox,canvas,input,textarea,select,.vwrap')||document.querySelector('.vwrap,button:disabled')||
  [...document.querySelectorAll('textarea,input[type=text],input:not([type]),input[type=file]')].some(i=>i.value!==i.defaultValue)||[...document.querySelectorAll('button')].some(b=>b.textContent.startsWith('⏹'));
addEventListener('touchstart',e=>{if(e.touches.length!==1||blocked(e.target))return;y0=e.touches[0].clientY;x0=e.touches[0].clientX},{passive:true});
addEventListener('touchmove',e=>{if(y0===null)return;const dy=e.touches[0].clientY-y0,dx=Math.abs(e.touches[0].clientX-x0);if(dy<0||dx>dy||window.scrollY>0){reset();return}
  d=dy*.5;tip.style.transform=`translateY(${Math.min(d,need)-40}px) rotate(${d*4}deg)`;tip.style.opacity=Math.min(1,d/need)},{passive:true});
addEventListener('touchend',()=>{if(y0===null)return;if(d>=need){y0=null;tip.style.transform='translateY(50px)';location.reload()}else reset()});
addEventListener('touchcancel',reset);
})();
