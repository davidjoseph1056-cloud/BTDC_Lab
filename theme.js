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
body.adm .music{bottom:64px}
.bell{position:fixed;width:26px;z-index:4;cursor:pointer;transform-origin:50% 0;animation:swing 2.8s ease-in-out infinite alternate;opacity:.85}
@keyframes swing{from{transform:rotate(-13deg)}to{transform:rotate(13deg)}}
.music{position:fixed;left:8px;bottom:8px;z-index:4;width:36px;height:36px;margin:0;padding:0;border-radius:50%;background:#0f1d31cc;border:1px solid #27384f;font-size:16px;opacity:.8}
.greet{position:relative;z-index:1;text-align:center;color:#e9bc67;font-weight:700;padding:14px 8px 0;direction:ltr}
.snow{position:fixed;top:-20px;color:#fff;opacity:.5;pointer-events:none;z-index:0;animation:fall linear infinite}
@keyframes fall{to{transform:translate(30px,108vh) rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.snow{display:none}.lights i,.bell{animation:none}}
@media print{.lights,.greet,.snow,.bell,.music{display:none}}`;document.head.append(st);
const add=(tag,cls,parent)=>{const e=document.createElement(tag);e.className=cls;parent.append(e);return e};
const l=add('div','lights',document.body),c=['#ff5a5f','#e9bc67','#3ddc84','#5aa9ff'];
for(let i=0;i<18;i++){const b=add('i','',l);b.style.setProperty('--c',c[i%4]);b.style.animationDelay=-(i%4)*.6+'s'}
for(let i=0;i<22;i++){const s=add('span','snow',document.body);s.textContent=i%3?'•':'❄';s.style.cssText=`left:${(i*37+5)%98}%;font-size:${10+i%4*4}px;animation-duration:${11+i%6*3}s;animation-delay:-${i*1.7}s`}
const bell="<svg viewBox='0 0 40 44' width='100%'><path d='M20 0v7' stroke='#e9bc67' stroke-width='2'/><path d='M20 6c-9 0-11 9-11 16 0 6-3 8-5 11h32c-2-3-5-5-5-11 0-7-2-16-11-16z' fill='#e9bc67'/><circle cx='20' cy='37' r='4' fill='#c8963c'/><path d='M20 8c-6-6-12-1-7 2zm0 0c6-6 12-1 7 2z' fill='#d9484f'/></svg>";
for(const[x,len,d]of[[2,16,0],[10,4,.7],[84,4,.3],[91,18,1]]){const b=add('div','bell',document.body);b.innerHTML=bell;b.style.cssText=`left:${x}%;top:${len}px;animation-delay:-${d}s`}
const g=document.createElement('div');g.className='greet';g.textContent='🎄 Happy New Year 2027 ✨';document.querySelector('main').before(g);

/* Very quiet music box: "Deck the Halls" (traditional, public domain), synthesised here. */
const F={B3:246.9,C4:261.6,D4:293.7,E4:329.6,F4:349.2,Fs:370,G4:392,A4:440,B4:493.9,C5:523.3};
const notes=t=>t.split(' ').map(x=>{const[n,d]=x.split(':');return[F[n],Number(d||1)]});
const A='G4:1.5 F4:.5 E4 D4 C4 D4 E4 C4 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4 B3 C4:2';
const B='D4:1.5 E4:.5 F4 D4 E4:1.5 F4:.5 G4 D4 E4:.5 Fs:.5 G4 A4:.5 B4:.5 C5 B4 A4 G4:2';
const tune=notes([A,A,B,A].join(' '));
let on=true;try{on=localStorage.getItem('music')!=='0'}catch(e){}
let ctx,out,i=0,next=0,recording=0,beat=0;
const mb=document.createElement('button');mb.type='button';mb.className='music';mb.setAttribute('aria-label','Music');document.body.append(mb);
const paint=()=>mb.textContent=on?'🎵':'🔇';paint();
/* Silent while a video is open, a voice note plays, the mic records, or the app is in the background. */
const busy=()=>document.hidden||recording>0||!!document.querySelector('.vwrap')||[...document.querySelectorAll('audio,video')].some(m=>!m.paused&&!m.muted);
function tick(){if(!ctx)return;const quiet=!on||busy();out.gain.setTargetAtTime(quiet?0:.01,ctx.currentTime,.05);
  if(quiet){next=ctx.currentTime+.3;return}
  while(next<ctx.currentTime+.6){const[f,d]=tune[i],len=d*.4;
    /* violins with a flute an octave above */
    bow(out,f*2,next,len,.34,.04,2600);voice(out,'triangle',f*4,next,len*.9,.12);
    /* cellos, basses, horns and a soft timpani on the strong beats */
    if(beat%2===0){const[root,...chord]=harmony(f);bow(out,root/2,next,.75,.3,.09,700);bow(out,root/4,next,.75,.22,.09,400);for(const c of chord)bow(out,c,next,.78,.09,.16,1200);if(beat%4===0)voice(out,'sine',root/4,next,.5,.5)}
    if(beat%1===0)for(const[k,hz]of[3136,3729,4186].entries())voice(out,'sine',hz,next+k*.035,.12,.025);
    beat+=d;next+=len;i=(i+1)%tune.length;if(!i){next+=5;beat=0}}}
/* a small string section: slightly detuned, softened, with a slow attack */
function bow(to,hz,at,len,vol,attack,cut){const f=ctx.createBiquadFilter(),g=ctx.createGain(),a=Math.min(attack,len/2);f.type='lowpass';f.frequency.value=cut;
  g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+a);g.gain.setValueAtTime(vol,at+len);g.gain.linearRampToValueAtTime(0,at+len+.2);f.connect(g).connect(to);
  for(const cents of[-7,0,7]){const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=hz;o.detune.value=cents;o.connect(f);o.start(at);o.stop(at+len+.25)}}
function voice(to,type,hz,at,len,vol){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=hz;
  g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+.015);g.gain.exponentialRampToValueAtTime(.001,at+len);o.connect(g).connect(to);o.start(at);o.stop(at+len+.05)}
/* C, G or F chord under the melody note */
function harmony(f){return f===F.D4||f===F.B3||f===F.B4||f===F.Fs?[F.G4/2,F.B3,F.D4]:f===F.F4||f===F.A4?[F.F4/2,F.A4/2,F.C4]:[F.C4/2,F.E4,F.G4]}
/* a small bell when an ornament is tapped */
function ding(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;if(!ctx)boot();ctx.resume();const at=ctx.currentTime+.01,g=ctx.createGain();g.gain.value=.05;g.connect(ctx.destination);
  voice(g,'sine',1568,at,1.1,1);voice(g,'sine',1568*2.76,at,.5,.3);voice(g,'sine',1568*5.4,at,.2,.12)}
function boot(){const C=window.AudioContext||window.webkitAudioContext;ctx=new C();out=ctx.createGain();out.gain.value=0;out.connect(ctx.destination);next=ctx.currentTime+.3;setInterval(tick,150)}
document.querySelectorAll('.bell').forEach(b=>b.addEventListener('click',ding));
function start(){if(ctx){if(ctx.state==='suspended')ctx.resume();return}if(!(window.AudioContext||window.webkitAudioContext)||!on)return;boot();ctx.resume()}
for(const ev of['pointerdown','touchend','keydown'])document.addEventListener(ev,start,true);
mb.onclick=()=>{on=!on;try{localStorage.setItem('music',on?'1':'0')}catch(e){}paint();start();tick()};
const md=navigator.mediaDevices;
if(md&&md.getUserMedia){const get=md.getUserMedia.bind(md);md.getUserMedia=async c=>{const st=await get(c);recording++;tick();
  const t=st.getAudioTracks()[0];if(!t){recording--;return st}
  let done=false;const end=()=>{if(!done){done=true;recording--}},stop=t.stop.bind(t);t.stop=()=>{end();stop()};t.addEventListener('ended',end);return st}}
})();
