/* Seasonal theme. Set THEME to '' for the normal look. */
(()=>{const THEME='newyear';if(THEME!=='newyear')return;
const svg=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const flakes=svg("<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' fill='none' stroke='#fff' stroke-width='1.6' stroke-linecap='round'><path d='M40 22v36M24 31l32 18M24 49l32-18'/><path d='M150 122v24M140 128l20 12M140 140l20-12'/><path d='M165 30l4 10 10 4-10 4-4 10-4-10-10-4 10-4z' stroke='#e9bc67'/></svg>");
const trees=svg("<svg xmlns='http://www.w3.org/2000/svg' width='400' height='130'><g fill='#1f7a4d'><path d='M45 20 70 60H58l24 34H68l24 30H-2l24-30H8l24-34H20z'/><path d='M350 40l20 30h-9l19 27h-11l19 27h-76l19-27h-11l19-27h-9z'/></g><g fill='#e9bc67'><path d='M45 6l4 9 10 1-8 7 3 10-9-5-9 5 3-10-8-7 10-1z'/><circle cx='38' cy='70' r='4'/><circle cx='350' cy='90' r='4'/></g><g fill='#d9484f'><circle cx='55' cy='98' r='4'/><circle cx='30' cy='110' r='4'/><circle cx='340' cy='112' r='4'/><circle cx='362' cy='70' r='4'/></g></svg>");
const st=document.createElement('style');st.textContent=`
body{background:radial-gradient(circle at 12% 8%,#14503a 0,transparent 45%),radial-gradient(circle at 92% 30%,#5a1621 0,transparent 45%),#07111f;background-attachment:fixed}
body::before{opacity:.13;background:${flakes}}
body::after{content:'';position:fixed;left:0;right:0;bottom:0;height:130px;z-index:0;pointer-events:none;opacity:.5;background:${trees} bottom center/max(100%,400px) auto no-repeat}
.lights{position:fixed;top:0;left:0;right:0;display:flex;justify-content:space-around;pointer-events:none;z-index:5;border-top:2px solid #1f7a4d;padding-top:env(safe-area-inset-top)}
.lights i{width:7px;height:10px;border-radius:50%;background:var(--c);box-shadow:0 0 8px 2px var(--c);animation:twinkle 2.4s ease-in-out infinite}
@keyframes twinkle{50%{opacity:.35}}
.float{display:none}
.greet{position:relative;z-index:1;text-align:center;color:#e9bc67;font-weight:700;padding:14px 8px 0;direction:ltr}
.snow{position:fixed;top:-20px;color:#fff;opacity:.5;pointer-events:none;z-index:0;animation:fall linear infinite}
@keyframes fall{to{transform:translate(30px,108vh) rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.snow{display:none}.lights i{animation:none}}
@media print{.lights,.greet,.snow{display:none}}`;document.head.append(st);
const add=(tag,cls,parent)=>{const e=document.createElement(tag);e.className=cls;parent.append(e);return e};
const l=add('div','lights',document.body),c=['#ff5a5f','#e9bc67','#3ddc84','#5aa9ff'];
for(let i=0;i<18;i++){const b=add('i','',l);b.style.setProperty('--c',c[i%4]);b.style.animationDelay=-(i%4)*.6+'s'}
for(let i=0;i<22;i++){const s=add('span','snow',document.body);s.textContent=i%3?'•':'❄';s.style.cssText=`left:${(i*37+5)%98}%;font-size:${10+i%4*4}px;animation-duration:${11+i%6*3}s;animation-delay:-${i*1.7}s`}
const g=document.createElement('div');g.className='greet';g.textContent='🎄 Happy New Year 2027 ✨';document.querySelector('main').before(g);
})();
