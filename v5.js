(()=>{
const L=(a,e)=>document.documentElement.lang==='en'?e:a;
const css=el('style');css.textContent=`.video{width:100%;aspect-ratio:16/9;height:auto;border:0;border-radius:10px;background:#000}
.podium{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;align-items:end;margin:14px 0}.step{text-align:center;background:var(--card);border:1px solid var(--line);border-radius:12px 12px 0 0;padding:8px 4px;animation:pop .7s;overflow-wrap:anywhere}
.step .medal{font-size:40px;display:block}.p1{min-height:190px;border-color:var(--gold);box-shadow:0 0 24px #e9bc6766}.p2{min-height:155px}.p3{min-height:130px}
.row{display:flex;gap:10px;align-items:center}.row b{font-size:22px;min-width:34px;text-align:center}.row .grow{flex:1;min-width:0}.mine{border-color:var(--gold);box-shadow:0 0 0 2px var(--gold)}
.vstage{position:relative;overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.vstage video,.vstage iframe{display:block}
.wm{position:absolute;pointer-events:none;color:#fff;opacity:.38;font-size:13px;text-shadow:0 0 3px #000;direction:ltr;white-space:nowrap;transition:top 1s,left 1s}
.vbar{display:flex;gap:8px;align-items:center}.vbar input{flex:1;margin:0;padding:0}
.vwrap.full{position:fixed;inset:0;z-index:40;background:#000;display:flex;flex-direction:column;justify-content:center;padding:8px}body.vfull main{z-index:60}`;document.head.append(css);

/* ---------- module videos ---------- */
const embed=u=>{let m;if(m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:\S*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/))return'https://www.youtube-nocookie.com/embed/'+m[1];
  if(m=u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/))return'https://drive.google.com/file/d/'+m[1]+'/preview';
  if(m=u.match(/(?:iframe|player)\.mediadelivery\.net\/(?:embed|play)\/(\d+)\/([\w-]+)/))return'https://iframe.mediadelivery.net/embed/'+m[1]+'/'+m[2];
  if(m=u.match(/vimeo\.com\/(\d+)/))return'https://player.vimeo.com/video/'+m[1];return null};
function guard(media,video){
  const mark=el('div',{className:'wm'},`${me.name} · ${me.email||''}`),stage=el('div',{className:'vstage'},media,mark),wrap=el('div',{className:'vwrap'},stage);
  const move=()=>{mark.style.top=5+Math.random()*75+'%';mark.style.left=4+Math.random()*40+'%'};move();
  const timer=setInterval(()=>{if(!wrap.isConnected){clearInterval(timer);document.body.classList.remove('vfull');return}move()},4000);
  const bar=el('div',{className:'vbar',dir:'ltr'});
  if(video){const play=el('button',{type:'button'},'▶️'),seek=el('input',{type:'range',min:0,max:1000,value:0}),time=el('span',{className:'mut'},'0:00');
    const toggle=()=>video.paused?video.play():video.pause();play.onclick=toggle;video.onclick=toggle;
    video.onplay=()=>play.textContent='⏸';video.onpause=()=>play.textContent='▶️';
    video.ontimeupdate=()=>{if(video.duration){seek.value=video.currentTime/video.duration*1000;const t=Math.floor(video.currentTime);time.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}};
    seek.oninput=()=>{if(video.duration)video.currentTime=seek.value/1000*video.duration};
    const hide=()=>{if(!wrap.isConnected){document.removeEventListener('visibilitychange',hide);return}if(document.hidden)video.pause()};document.addEventListener('visibilitychange',hide);
    bar.append(play,seek,time)}
  const full=el('button',{type:'button'},'⛶');full.onclick=()=>document.body.classList.toggle('vfull',wrap.classList.toggle('full'));bar.append(full);
  wrap.append(bar);wrap.oncontextmenu=e=>e.preventDefault();return wrap}
function player(p){const box=el('div'),f=p.files[0],link=(p.body.match(/https:\/\/\S+/)||[])[0];
  if(f){const b=btn(L('▶️ شغّل الفيديو','▶️ Play video'),async()=>{const d=await q(db.storage.from('files').createSignedUrl(f.path,3600));
      const v=el('video',{className:'video',playsInline:true,autoplay:true,disablePictureInPicture:true,disableRemotePlayback:true,controlsList:'nodownload noremoteplayback',src:d.signedUrl});
      box.replaceChildren(guard(v,v))});box.append(b)}
  else if(link){const src=embed(link);
    if(src)box.append(guard(el('iframe',{className:'video',src,allow:'encrypted-media',loading:'lazy'})));
    if(admin()||!src)box.append(el('a',{href:link,target:'_blank',rel:'noopener',style:'color:var(--gold)'},L('افتح اللينك','Open link')))}
  return box}
let pick='all';
const VMODS=[['1A-H','1A · Horizontal preparation'],['1A-V','1A · Vertical preparation'],...MODS.filter(([m])=>m!=='1A'&&m!=='F')];
async function videos(){
  const list=await q(db.from('posts').select('*').eq('kind','video').order('created_at'));
  const parts=[el('h3',{},L('🎬 فيديوهات الشرح','🎬 Module videos'))];
  if(admin()){const mod=el('select',{},...VMODS.map(([v,l])=>el('option',{value:v},l.startsWith('1A')?l:v+' · '+l))),title=el('input',{placeholder:L('عنوان الفيديو','Video title')}),
      url=el('input',{type:'url',dir:'ltr',placeholder:'YouTube / Google Drive link'}),file=el('input',{type:'file',accept:'video/*'});
    if(pick!=='all')mod.value=pick;
    parts.push(card(el('h2',{},L('ضيف فيديو','Add a video')),mod,title,url,el('label',{},L('أو ارفع ملف (أقصى 50 MB)','Or upload a file (50 MB max)'),file),btn(L('انشر الفيديو','Publish video'),async()=>{
      const f=file.files[0],u=url.value.trim();
      if(!title.value.trim())throw Error(L('اكتب عنوان','Add a title'));
      if(!f&&!/^https:\/\/\S+$/.test(u))throw Error(L('حط لينك أو اختار فيديو','Add a link or choose a video'));
      const up=[];
      if(f){if(f.size>50*1024*1024)throw Error(L('الفيديو أكبر من 50 MB، ارفعه YouTube (Unlisted) وحط اللينك','Over 50 MB. Upload it to YouTube (Unlisted) and paste the link'));
        const path='cases/videos/'+crypto.randomUUID()+((f.name.match(/\.[a-z0-9]+$/i)||['.mp4'])[0]);
        await q(db.storage.from('files').upload(path,f,{contentType:f.type||'video/mp4'}));up.push({name:f.name,path,size:f.size})}
      await q(db.from('posts').insert({kind:'video',module:mod.value,title:title.value.trim(),body:f?'':u,files:up}));pick=mod.value;await go(videos)})))}
  parts.push(el('div',{},...[['all',L('الكل','All')],...VMODS.map(([v])=>[v,{'1A-H':'1A Horizontal','1A-V':'1A Vertical'}[v]||v])].map(([v,t])=>btn(t,async()=>{pick=v;await go(videos)},v===pick?'':'ghost'))));
  for(const[m,label]of VMODS){if(pick!=='all'&&pick!==m)continue;const vs=list.filter(p=>p.module===m);
    parts.push(el('h3',{},m.startsWith('1A')?`Module ${label}`:`Module ${m} · ${label}`));if(!vs.length)parts.push(mut(L('لسه مفيش فيديوهات','No videos yet')));
    for(const p of vs)parts.push(card(el('h2',{},p.title),player(p),admin()&&btn(L('امسح','Delete'),async()=>{if(!confirm(L('متأكد؟','Sure?')))return;
      if(p.files.length)await q(db.storage.from('files').remove(p.files.map(f=>f.path)));await q(db.from('posts').delete().eq('id',p.id));await go(videos)},'ghost')))}
  show(...parts)}

/* ---------- rank board ---------- */
const LEVELS=[[0,'🌱','Prep Rookie'],[200,'🦷','Crown Crafter'],[500,'🌉','Bridge Builder'],[1000,'💎','Margin Master'],[1500,'🎨','Smile Designer'],[2000,'👑','Exocad Legend']];
window.LEVELS=LEVELS;
const level=p=>LEVELS.filter(l=>p>=l[0]).pop();
const badges=s=>[s.done>=1&&'🎯',s.done>=5&&'🔥',s.perfect&&'📏'].filter(Boolean).join(' ');
async function ranks(){
  const list=await q(db.rpc('leaderboard')),st=await q(db.rpc('my_stats')),goal=st.goal;
  list.forEach(s=>s.rank=1+list.filter(x=>x.points>s.points).length);
  const parts=[el('h3',{},L('🏆 ترتيب المنافسة','🏆 Rank board'))];
  const mine=list.find(s=>s.id===me.id);
  if(mine){const above=list.filter(x=>x.points>mine.points).pop(),lv=level(mine.points),next=LEVELS.find(l=>l[0]>mine.points);
    const msg=!mine.points?L('أول حالة تتقيّم هتحطك على البورد 🚀','Your first graded case puts you on the board 🚀')
      :above?L(`فاضلك ${above.points-mine.points+1} نقطة وتعدّي ${above.name} 🔥`,`${above.points-mine.points+1} points to pass ${above.name} 🔥`)
      :L('إنت في الصدارة 👑 حافظ عليها!','You are in the lead 👑 Keep it!');
    parts.push(card(el('h2',{},`${lv[1]} ${lv[2]} · #${mine.rank}`),el('p',{},msg),next&&mut(L(`المستوى الجاي ${next[1]} ${next[2]} عند ${next[0]} نقطة`,`Next level ${next[1]} ${next[2]} at ${next[0]} points`))))}
  const top=list.filter(s=>s.points>0).slice(0,3);
  if(top.length)parts.push(el('div',{className:'podium',dir:'ltr'},...[1,0,2].map(i=>{const s=top[i];if(!s)return el('div');
    return el('div',{className:'step p'+(i+1)},el('span',{className:'medal'},['🥇','🥈','🥉'][s.rank-1]||'🏅'),face(s),el('b',{},s.name),el('div',{},s.points+' pts'),el('div',{},level(s.points)[1]))})));
  for(const s of list){const lv=level(s.points);
    parts.push(el('div',{className:'card row'+(s.id===me.id?' mine':'')},el('b',{},'#'+s.rank),face(s),el('div',{className:'grow'},el('div',{},`${lv[1]} ${s.name} ${badges(s)}`),mut(`${lv[2]} · ${s.points} `+L('نقطة','points')),
      el('div',{className:'bar'},el('i',{style:`width:${Math.min(100,s.points/goal*100)}%`})))))}
  if(!list.length)parts.push(mut(L('لسه مفيش طلبة','No candidates yet')));
  parts.push(card(el('h2',{},L('الشارات','Badges')),el('div',{},L('🎯 أول حالة متقيمة','🎯 First graded case')),el('div',{},L('🔥 5 حالات متقيمة','🔥 5 graded cases')),el('div',{},L('📏 درجة margins كاملة','📏 Perfect margins score')),
    mut(LEVELS.map(l=>`${l[1]} ${l[2]} ${l[0]}`).join(' · '))),btn(L('🔄 حدّث','🔄 Refresh'),()=>go(ranks),'ghost'));
  if(admin())parts.push(card(el('h2',{},L('معاينة الاحتفال','Preview the celebration')),mut(L('بتشوف اللي الطالب هيشوفه. مش بتغير أي نقط.','See what candidates see. No points change.')),
    btn(L('🎬 لقب جديد','🎬 New title'),()=>celebrate(150,540,goal),'ghost'),btn(L('🎁 الهدية الأخيرة','🎁 Final gift'),async()=>celebrate(1400,goal,goal,(await q(db.from('settings').select('*').single())).prize),'ghost')));
  show(...parts)}

/* ---------- navigation ---------- */
const items=()=>[btn(L('🏆 الترتيب','🏆 Ranks'),()=>go(ranks),'ghost'),btn(L('🎬 الفيديوهات','🎬 Videos'),()=>go(videos),'ghost')];
const addSide=()=>{const s=document.getElementById('side');if(!s||!s.firstChild||s.querySelector('.v5'))return;const h=s.querySelector('h3');
  for(const b of items()){b.classList.add('v5');const f=b.onclick;b.onclick=e=>{s.classList.remove('open');return f(e)};s.insertBefore(b,h)}};
new MutationObserver(addSide).observe(document.body,{childList:true,subtree:true});
const oldHome=home;home=async()=>{await oldHome();if(admin()){addSide();return}document.getElementById('nav')?.append(...items())};
})();
