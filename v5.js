(()=>{
const L=(a,e)=>document.documentElement.lang==='en'?e:a;
const css=el('style');css.textContent=`.video{width:100%;aspect-ratio:16/9;height:auto;border:0;border-radius:10px;background:#000}
.podium{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;align-items:end;margin:14px 0}.step{text-align:center;background:var(--card);border:1px solid var(--line);border-radius:12px 12px 0 0;padding:8px 4px;animation:pop .7s;overflow-wrap:anywhere}
.step .medal{font-size:40px;display:block}.p1{min-height:190px;border-color:var(--gold);box-shadow:0 0 24px #e9bc6766}.p2{min-height:155px}.p3{min-height:130px}
.row{display:flex;gap:10px;align-items:center}.row b{font-size:22px;min-width:34px;text-align:center}.row .grow{flex:1;min-width:0}.mine{border-color:var(--gold);box-shadow:0 0 0 2px var(--gold)}
.vstage{position:relative;overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.vstage video,.vstage iframe{display:block}
.wm{position:absolute;right:8px;bottom:6px;max-width:92%;overflow:hidden;pointer-events:none;color:#fff;opacity:.45;font-size:11px;text-shadow:0 0 3px #000;direction:ltr;white-space:nowrap}
.vbar{display:flex;gap:8px;align-items:center}.vbar input{flex:1;margin:0;padding:0}
.vwrap.full{position:fixed;inset:0;z-index:40;background:#000;display:flex;flex-direction:column;justify-content:center;padding:8px}body.vfull main{z-index:60}
.vbar .gear{white-space:nowrap;font-size:14px}.speeds{display:flex;flex-direction:column;gap:4px;width:130px;margin:6px 0 0 auto;direction:ltr}.speeds[hidden]{display:none}.speeds button{margin:0;padding:8px}
.tile{display:flex;align-items:center;gap:14px;width:100%;text-align:start;padding:14px}.tile span{display:flex;align-items:center;justify-content:center;width:52px;height:52px;flex:none;border-radius:50%;background:var(--gold);color:#10192a;font-size:22px}.tile b{flex:1}
.yt{position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:10px;overflow:hidden}.yt iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.speeds{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}.speeds button{padding:4px 10px;margin:2px 0;font-size:13px}
.shield{position:absolute;inset:0;z-index:1;display:grid;grid-template-rows:25% 50% 25%;cursor:pointer}.shield b{display:flex;align-items:center;justify-content:center;font-size:44px;visibility:hidden}
.shield.paused{background:#07111f}.shield.paused b{visibility:visible}.shield.tap{pointer-events:none;background:none}.shield.tap i{pointer-events:auto}.shield.tap b{visibility:hidden}.wm{z-index:2}`;document.head.append(css);

/* ---------- module videos ---------- */
const embed=u=>{let m;if(m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:\S*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/))return'https://www.youtube-nocookie.com/embed/'+m[1];
  if(m=u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/))return'https://drive.google.com/file/d/'+m[1]+'/preview';
  if(m=u.match(/(?:iframe|player)\.mediadelivery\.net\/(?:embed|play)\/(\d+)\/([\w-]+)/))return'https://iframe.mediadelivery.net/embed/'+m[1]+'/'+m[2];
  if(m=u.match(/vimeo\.com\/(\d+)/))return'https://player.vimeo.com/video/'+m[1];return null};
function guard(media,video){
  const mark=el('div',{className:'wm'},`${me.name} · ${me.email||''}`),stage=el('div',{className:'vstage'},media,mark),wrap=el('div',{className:'vwrap'},stage);
  const timer=setInterval(()=>{if(!wrap.isConnected){clearInterval(timer);document.body.classList.remove('vfull')}},1000);
  const bar=el('div',{className:'vbar',dir:'ltr'});
  if(video){const play=el('button',{type:'button'},'▶️'),seek=el('input',{type:'range',min:0,max:1000,value:0}),time=el('span',{className:'mut'},'0:00');
    const toggle=()=>video.paused?video.play():video.pause();play.onclick=toggle;video.onclick=toggle;
    video.onplay=()=>play.textContent='⏸';video.onpause=()=>play.textContent='▶️';
    video.ontimeupdate=()=>{if(video.duration){seek.value=video.currentTime/video.duration*1000;const t=Math.floor(video.currentTime);time.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}};
    seek.oninput=()=>{if(video.duration)video.currentTime=seek.value/1000*video.duration};
    const hide=()=>{if(!wrap.isConnected){document.removeEventListener('visibilitychange',hide);return}if(document.hidden)video.pause()};document.addEventListener('visibilitychange',hide);
    bar.append(play,seek,time);
    const rates=video.rates||[1,1.25,1.5,1.7,2];let rate=1;try{rate=Number(localStorage.getItem('rate'))||1}catch(e){}
    if(!rates.includes(rate))rate=1;
    const gear=el('button',{type:'button',className:'gear','aria-label':'Speed'}),menu=el('div',{className:'speeds',hidden:true});
    const use=()=>{if(video.setRate)video.setRate(rate);else video.playbackRate=rate};
    const paint=()=>{gear.textContent='⚙️ '+rate+'×';menu.querySelectorAll('button').forEach(b=>b.textContent=(Number(b.dataset.r)===rate?'✓ ':'')+b.dataset.r+'×')};
    for(const r of rates){const b=el('button',{type:'button',className:'ghost'});b.dataset.r=r;b.onclick=()=>{rate=r;try{localStorage.setItem('rate',r)}catch(e){}use();paint();menu.hidden=true};menu.append(b)}
    gear.onclick=()=>menu.hidden=!menu.hidden;paint();const onPlay=video.onplay;video.onplay=()=>{onPlay();use()};bar.append(gear);wrap.append(menu)}
  const full=el('button',{type:'button'},'⛶');
  full.onclick=()=>document.body.classList.toggle('vfull',wrap.classList.toggle('full'));bar.append(full);
  wrap.insertBefore(bar,stage.nextSibling);wrap.oncontextmenu=e=>e.preventDefault();return wrap}
let ytReady;
const youtube=()=>ytReady||(ytReady=new Promise((ok,no)=>{const s=el('script',{src:'https://www.youtube.com/iframe_api'});s.onerror=()=>{ytReady=null;no(Error(L('الفيديو مش بيحمّل، جرّب تاني','Video did not load, try again')))};document.head.append(s);
  const w=setInterval(()=>{if(window.YT&&YT.Player){clearInterval(w);ok()}},100)}));
/* YouTube inside our own controls: nothing on it can be tapped through to YouTube */
function ytPlayer(id,title){
  const hole=el('div'),shield=el('div',{className:'shield paused'},el('i'),el('b',{},'▶️'),el('i')),media=el('div',{className:'yt'},hole,shield);
  let yt,state=-1,ready=false;
  const api={rates:[1,1.25,1.5,1.75,2],setRate(r){ready&&yt.setPlaybackRate(r)},get paused(){return state!==1},play(){ready&&yt.playVideo()},pause(){ready&&yt.pauseVideo()},get currentTime(){return ready?yt.getCurrentTime():0},set currentTime(v){ready&&yt.seekTo(v,true)},get duration(){return ready?yt.getDuration():0}};
  const wrap=guard(media,api);shield.onclick=()=>api.onclick&&api.onclick();
  youtube().then(()=>{yt=new YT.Player(hole,{host:'https://www.youtube-nocookie.com',videoId:id,width:'100%',height:'100%',
    playerVars:{autoplay:1,controls:0,rel:0,modestbranding:1,playsinline:1,disablekb:1,fs:0,iv_load_policy:3,origin:location.origin},
    events:{onReady:()=>{ready=true;yt.playVideo();setTimeout(()=>{if(state!==1&&state!==3)shield.classList.add('tap')},2500)},
      onStateChange:e=>{state=e.data;shield.classList.toggle('paused',state!==1&&state!==3&&!(shield.classList.contains('tap')&&state!==2&&state!==0));
        if(state===1){shield.classList.remove('tap','paused');api.onplay&&api.onplay()}else if(state===2||state===0)api.onpause&&api.onpause()},
      onError:()=>{shield.replaceChildren(el('b',{},L('الفيديو مش متاح','Video unavailable')))}}})}).catch(e=>alert(e.message));
  const tick=setInterval(()=>{if(!wrap.isConnected){clearInterval(tick);return}if(state===1&&api.ontimeupdate)api.ontimeupdate()},500);
  return wrap}
function player(p){const box=el('div'),f=p.files[0],link=(p.body.match(/https:\/\/\S+/)||[])[0],src=link&&embed(link);
  const tile=el('button',{type:'button',className:'tile'},el('span',{},'▶'),el('b',{},p.title));
  tile.onclick=async()=>{try{
    if(f){const d=await q(db.storage.from('files').createSignedUrl(f.path,3600));
      const v=el('video',{className:'video',playsInline:true,autoplay:true,disablePictureInPicture:true,disableRemotePlayback:true,controlsList:'nodownload noremoteplayback',src:d.signedUrl});
      box.replaceChildren(el('h2',{},p.title),guard(v,v))}
    else if(src){const y=src.includes('youtube-nocookie');box.replaceChildren(el('h2',{},p.title),y?ytPlayer(src.split('/embed/')[1],p.title):guard(el('iframe',{className:'video',src,allow:'autoplay; encrypted-media'})))}
    else alert(L('اللينك ده مش مدعوم','This link is not supported'))}catch(x){alert(x.message||x)}};
  box.append(tile);return box}
let pick='all';
const VMODS=[['0','Introduction'],['1A-H','1A · Horizontal preparation'],['1A-V','1A · Vertical preparation'],...MODS.filter(([m])=>m!=='1A'&&m!=='F')];
async function videos(){
  const list=await q(db.from('posts').select('*').eq('kind','video').order('created_at'));
  const locked=!admin()&&!(await q(db.from('profiles').select('full_access').eq('id',me.id).single())).full_access;
  const parts=[el('h3',{},L('🎬 فيديوهات الشرح','🎬 Module videos'))];
  if(admin()){const mod=el('select',{},...VMODS.map(([v,l])=>el('option',{value:v},v==='0'||l.startsWith('1A')?l:v+' · '+l))),title=el('input',{placeholder:L('عنوان الفيديو','Video title')}),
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
  parts.push(el('div',{},...[['all',L('الكل','All')],...VMODS.map(([v])=>[v,{'0':'Intro','1A-H':'1A Horizontal','1A-V':'1A Vertical'}[v]||v])].map(([v,t])=>btn(t,async()=>{pick=v;await go(videos)},v===pick?'':'ghost'))));
  for(const[m,label]of VMODS){if(pick!=='all'&&pick!==m)continue;const vs=list.filter(p=>p.module===m);
    parts.push(el('h3',{},(locked&&m!=='0'?'🔒 ':'')+(m==='0'?'👋 Introduction':m.startsWith('1A')?`Module ${label}`:`Module ${m} · ${label}`)));
    if(locked&&m!=='0'){parts.push(mut(L('بيفتح أول يوم في الكورس','Unlocks on the first day of the course')));continue}if(!vs.length)parts.push(mut(L('لسه مفيش فيديوهات','No videos yet')));
    for(const p of vs)parts.push(card(player(p),admin()&&btn(L('امسح','Delete'),async()=>{if(!confirm(L('متأكد؟','Sure?')))return;
      if(p.files.length)await q(db.storage.from('files').remove(p.files.map(f=>f.path)));await q(db.from('posts').delete().eq('id',p.id));await go(videos)},'ghost')))}
  show(...parts)}

/* ---------- rank board ---------- */
const LEVELS=[[0,'🌱','Prep Rookie'],[200,'🦷','Crown Crafter'],[500,'🌉','Bridge Builder'],[1000,'💎','Margin Master'],[1500,'🎨','Smile Designer'],[2000,'👑','Exocad Legend']];
window.LEVELS=LEVELS;
const level=p=>LEVELS.filter(l=>p>=l[0]).pop();
const badges=s=>[s.done>=1&&'🎯',s.done>=5&&'🔥',s.perfect&&'📏'].filter(Boolean).join(' ');
let rankTab='mine',rankWeek=false;
async function ranks(){
  const raw=await q(db.rpc('leaderboard')),st=await q(db.rpc('my_stats')),goal=st.goal;
  const named=await q(db.from('batches').select('*'))||[],bn=n=>(named.find(x=>x.n===n)||{}).name||L('دفعة ','Batch ')+n;
  const all=raw.map(s=>({...s,batch:s.batch||1,total:s.points,points:rankWeek?s.week||0:s.points})).filter(s=>!(rankWeek&&s.alumni)).sort((a,b)=>b.points-a.points);
  const batches=[...new Set([...(admin()?named.map(x=>x.n):[]),...raw.map(s=>s.batch||1)])].sort((a,b)=>a-b),me_=raw.find(s=>s.id===me.id),own=me_?me_.batch||1:batches[batches.length-1]||1;
  const tab=rankTab==='mine'?own:rankTab,list=typeof tab==='number'?all.filter(s=>s.batch===tab):tab==='all'?all:[];
  const tabs=[...(admin()?batches.map(n=>[n,bn(n)]):[[own,'👥 '+bn(own)]]),['all',L('🌍 كل الدفعات','🌍 Overall')],['vs',L('⚔️ دفعة ضد دفعة','⚔️ Batch vs batch')],['hall',L('👑 لوحة الشرف','👑 Hall of fame')]];
  list.forEach(s=>s.rank=1+list.filter(x=>x.points>s.points).length);
  const parts=[el('h3',{},L('🏆 ترتيب المنافسة','🏆 Rank board')),el('div',{},...tabs.map(([v,t])=>btn(t,async()=>{rankTab=v;await go(ranks)},v===tab?'':'ghost')))];
  if(tab==='hall'){const hall=await q(db.from('champions').select('*').order('batch'))||[];
    for(const c of hall)parts.push(card(el('h2',{},'👑 '+c.name),mut(L('بطل ','Champion of ')+bn(c.batch)+(c.points?' · '+c.points+' '+L('نقطة','points'):''))));
    if(!hall.length)parts.push(mut(L('أول بطل لسه ما اتتوّجش. ممكن يكون إنت 🔥','No champion crowned yet. It could be you 🔥')));return show(...parts)}
  if(tab==='vs'){const teams=batches.map(n=>{const m=raw.filter(s=>(s.batch||1)===n&&!s.alumni);return{n,size:m.length,avg:m.length?Math.round(m.reduce((a,s)=>a+s.points,0)/m.length):0}}).filter(t=>t.size).sort((a,b)=>b.avg-a.avg),max=Math.max(1,...teams.map(t=>t.avg));
    parts.push(mut(L('متوسط نقط الطالب في كل دفعة','Average points per candidate in each batch')));
    teams.forEach((t,k)=>parts.push(card(el('h2',{},(t.avg?['🥇','🥈','🥉'][k]||'🏅':'🏅')+' '+bn(t.n)),mut(t.avg+' '+L('نقطة في المتوسط','points on average')+' · '+t.size+' '+L('طالب','candidates')),el('div',{className:'bar'},el('i',{style:`width:${t.avg/max*100}%`})))));
    if(!teams.length)parts.push(mut(L('لسه مفيش طلبة','No candidates yet')));return show(...parts)}
  parts.push(el('div',{},...[[false,L('📊 الإجمالي','📊 All time')],[true,L('⚡ آخر ٧ أيام','⚡ Last 7 days')]].map(([v,t])=>btn(t,async()=>{rankWeek=v;await go(ranks)},v===rankWeek?'':'ghost'))));
  const mine=list.find(s=>s.id===me.id);
  if(mine){const above=list.filter(x=>x.points>mine.points).pop(),lv=level(mine.total),next=LEVELS.find(l=>l[0]>mine.total);
    const msg=!mine.points?(rankWeek?L('لسه ما جمعتش نقط الأسبوع ده، الفرصة مفتوحة ⚡','No points yet this week. It is wide open ⚡'):L('أول حالة تتقيّم هتحطك على البورد 🚀','Your first graded case puts you on the board 🚀'))
      :above?L(`فاضلك ${above.points-mine.points+1} نقطة وتعدّي ${above.name} 🔥`,`${above.points-mine.points+1} points to pass ${above.name} 🔥`)
      :L('إنت في الصدارة 👑 حافظ عليها!','You are in the lead 👑 Keep it!');
    parts.push(card(el('h2',{},`${lv[1]} ${lv[2]} · #${mine.rank}`),el('p',{},msg),next&&mut(L(`المستوى الجاي ${next[1]} ${next[2]} عند ${next[0]} نقطة`,`Next level ${next[1]} ${next[2]} at ${next[0]} points`))))}
  const top=list.filter(s=>s.points>0).slice(0,3);
  if(top.length)parts.push(el('div',{className:'podium',dir:'ltr'},...[1,0,2].map(i=>{const s=top[i];if(!s)return el('div');
    return el('div',{className:'step p'+(i+1)},el('span',{className:'medal'},['🥇','🥈','🥉'][s.rank-1]||'🏅'),face(s),el('b',{},s.name),el('div',{},s.points+' pts'),el('div',{},level(s.total)[1]))})));
  for(const s of list){if(s.alumni){parts.push(el('div',{className:'card row'},el('b',{},'🎓'),face(s),el('div',{className:'grow'},el('div',{},s.name),mut(bn(s.batch)))));continue}const lv=level(s.total);
    parts.push(el('div',{className:'card row'+(s.id===me.id?' mine':'')},el('b',{},'#'+s.rank),face(s),el('div',{className:'grow'},el('div',{},`${lv[1]} ${s.name} ${badges(s)}`),mut(`${lv[2]} · ${s.points} `+L('نقطة','points')+(tab==='all'?' · '+bn(s.batch):'')),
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
