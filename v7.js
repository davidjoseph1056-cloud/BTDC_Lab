(()=>{
const L=(a,e)=>document.documentElement.lang==='en'?e:a;
const css=el('style');css.textContent=`.party{position:fixed;inset:0;z-index:50;background:rgba(3,9,18,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;flex-direction:column;align-items:center;overflow:auto;padding:24px 16px;text-align:center;cursor:pointer}
.party>*{flex:none}.pts{direction:ltr;font-size:44px;font-weight:800;color:var(--gold);line-height:1.2}
.line{position:relative;width:min(320px,90vw);margin:12px 0}.track{position:absolute;left:25px;top:26px;width:6px;border-radius:6px;background:#27384f}.fill{position:absolute;left:0;top:0;width:100%;height:0;border-radius:6px;background:linear-gradient(#b9853a,#fff3cf);box-shadow:0 0 14px #ffe2a1}
.node{position:relative;display:flex;align-items:center;gap:14px;height:66px;direction:ltr;text-align:left;opacity:.45;transition:.4s}
.node i{width:52px;height:52px;flex:none;border-radius:50%;background:#0f1d31;border:2px solid #27384f;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:26px;filter:grayscale(1)}
.node.on{opacity:1}.node.on i{filter:none;border-color:var(--gold);box-shadow:0 0 16px #e9bc67}.node.boom i{animation:boom .9s}@keyframes boom{40%{transform:scale(1.7);box-shadow:0 0 50px 16px #ffe2a1}}
.title{font-size:28px;font-weight:800;color:#fff3cf;text-shadow:0 0 22px #e9bc67;min-height:84px;animation:pop .7s}
.bit{position:fixed;top:-20px;width:9px;height:14px;pointer-events:none;animation:fall linear forwards}@keyframes fall{to{transform:translateY(110vh) rotate(720deg)}}
.bigbox{font-size:120px;animation:shake .5s infinite}.gift-open{font-size:120px;animation:boom 1s}.win{font-size:24px;font-weight:800;color:#fff3cf;max-width:340px;direction:ltr;animation:pop .8s}`;document.head.append(css);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const confetti=box=>{for(let i=0;i<90;i++){const b=el('span',{className:'bit'});b.style.cssText=`left:${Math.random()*100}%;background:${['#e9bc67','#fff3cf','#9fc5e8','#d99a9a','#a8d5a2'][i%5]};animation-duration:${2+Math.random()*2}s;animation-delay:${Math.random()*.6}s`;box.append(b);setTimeout(()=>b.remove(),5000)}};
let audio;addEventListener('pointerdown',()=>{try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();audio.resume()}catch(e){}});
const fanfare=big=>{navigator.vibrate?.(big?[120,60,120,60,300]:[100,50,180]);if(!audio||audio.state!=='running')return;
  (big?[523,659,784,1047,784,1047,1319]:[523,659,784,1047]).forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.12;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.36)})};

async function celebrate(from,to,goal,prizeText){
  const lv=[...window.LEVELS.filter(l=>l[0]<goal).slice(0,5),[goal,'👑','Exocad Legend']];
  const pos=p=>{let i=0;while(i<lv.length-1&&p>=lv[i+1][0])i++;return i===lv.length-1?i:i+Math.max(0,p-lv[i][0])/(lv[i+1][0]-lv[i][0])};
  const pts=el('div',{className:'pts'},String(from)),title=el('div',{className:'title'}),fill=el('div',{className:'fill'}),track=el('div',{className:'track'},fill);
  track.style.height=(lv.length-1)*66+'px';
  const nodes=lv.map(l=>el('div',{className:'node'},el('i',{},l[1]),el('div',{},el('b',{},l[2]),el('div',{className:'mut'},l[0]+' pts'))));
  const hint=el('p',{className:'mut'}),line=el('div',{className:'line'},track,...nodes),box=el('div',{className:'party',role:'dialog'},pts,title,line,hint);
  let skip=false,done=false,close;const closed=new Promise(r=>close=r);
  box.onclick=()=>{if(done){box.remove();close()}else skip=true};
  const paint=p=>{pts.textContent=Math.round(p)+' pts';fill.style.height=pos(p)*66+'px';nodes.forEach((n,i)=>n.classList.toggle('on',p>=lv[i][0]))};
  paint(from);document.body.append(box);await wait(500);
  const run=(a,b)=>new Promise(ok=>{const t0=performance.now(),dur=Math.min(2600,900+(b-a)*3);(function step(t){const k=skip?1:Math.min(1,(t-t0)/dur);paint(a+(b-a)*(1-Math.pow(1-k,3)));k<1?requestAnimationFrame(step):ok()})(t0)});
  let at=from;
  for(let i=1;i<lv.length;i++){const[need,icon,name]=lv[i];if(need<=from||need>to)continue;
    await run(at,need);at=need;nodes[i].classList.add('boom');nodes[i].scrollIntoView({block:'nearest'});
    title.replaceChildren(el('div',{},L('🔓 فتحت لقب جديد!','🔓 New title unlocked!')),el('div',{},icon+' '+name));title.style.animation='none';void title.offsetWidth;title.style.animation='';box.scrollTo({top:0,behavior:'smooth'});
    confetti(box);fanfare();if(!skip)await wait(1800)}
  await run(at,to);
  if(!title.firstChild){const next=lv.find(l=>l[0]>to);title.textContent=next?L(`🔥 +${to-from} نقطة! فاضلك ${next[0]-to} على ${next[2]}`,`🔥 +${to-from}! ${next[0]-to} to ${next[2]}`):`🔥 +${to-from}`;confetti(box);fanfare()}
  if(prizeText&&from<goal&&to>=goal){await wait(1200);
    const gift=el('div',{className:'bigbox'},'🎁');title.replaceChildren(L('هديتك وصلت…','Your gift is here…'));line.replaceWith(gift);box.scrollTo(0,0);await wait(2200);
    gift.className='gift-open';gift.textContent='🎊';title.textContent='👑 Exocad Legend';gift.after(el('div',{className:'win'},prizeText));confetti(box);confetti(box);fanfare(true);await wait(800)}
  done=true;hint.textContent=L('دوس على الشاشة عشان تكمل','Tap anywhere to continue');
  await closed}
window.celebrate=celebrate;

let busy=false;
async function check(){
  if(busy||!me||me.role!=='student'||document.hidden)return;busy=true;
  try{const st=await q(db.rpc('my_stats')),p=await q(db.from('profiles').select('celebrated').eq('id',me.id).single()),seen=p.celebrated||0;
    if(st.points!==seen){if(st.points>seen)await celebrate(seen,st.points,st.goal,st.points>=st.goal?await q(db.rpc('get_prize')):null);
      await q(db.from('profiles').update({celebrated:st.points}).eq('id',me.id))}
  }catch(e){console.log(e)}busy=false}
const oldHome=home;home=async()=>{await oldHome();check()};
setInterval(check,45000);addEventListener('visibilitychange',check);
if(me&&me.role!=='pending')go(home);
})();
