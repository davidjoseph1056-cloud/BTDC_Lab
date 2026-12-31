/* voice notes, contact screenshots, automatic portfolio video */
(()=>{
const L=(a,e)=>document.documentElement.lang==='en'?e:a;
const css=document.createElement('style');css.textContent='.thumb{display:block;max-width:100%;max-height:260px;border-radius:10px;margin:6px 0}.drop{display:block;border:1px dashed var(--line);border-radius:12px;padding:8px 10px;margin:8px 0}audio,.wrapv{width:100%}.wrapv{max-height:70vh;border-radius:12px;background:#000}';document.head.append(css);
const sign=async(path,opt)=>(await q(db.storage.from('files').createSignedUrl(path,3600,opt))).signedUrl;
const isImg=f=>/\.(png|jpe?g|webp)$/i.test(f.name);
const ext=n=>(n.match(/\.[a-z0-9]+$/i)||[''])[0].toLowerCase();

/* screenshots show as pictures */
const oldFiles=files;files=list=>{const box=oldFiles(list);for(const f of list.filter(isImg)){const img=el('img',{className:'thumb',alt:f.name});box.append(img);sign(f.path).then(u=>img.src=u).catch(()=>img.remove())}return box};

/* ---------- voice notes ---------- */
function recorder(s,onSaved){
  let rec,chunks,timer;const state=el('span',{className:'mut'});
  const b=btn(L('🎙 سجّل voice note','🎙 Record a voice note'),async()=>{
    if(rec&&rec.state==='recording'){rec.stop();return}
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error(L('المتصفح ده مش بيدعم التسجيل','This browser cannot record audio'));
    const stream=await navigator.mediaDevices.getUserMedia({audio:true}).catch(()=>{throw Error(L('اسمح للتطبيق يستخدم المايك','Allow microphone access'))});
    const type=['audio/mp4','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t))||'';
    rec=new MediaRecorder(stream,type?{mimeType:type}:undefined);chunks=[];rec.ondataavailable=e=>chunks.push(e.data);
    rec.onstop=async()=>{clearTimeout(timer);stream.getTracks().forEach(t=>t.stop());b.textContent=L('🎙 سجّل من جديد','🎙 Record again');state.textContent=L(' بيترفع…',' Uploading…');
      try{const mime=rec.mimeType||type||'audio/mp4',path=`subs/${s.student}/voice-${crypto.randomUUID()}.${mime.includes('webm')?'webm':'m4a'}`;
        await q(db.storage.from('files').upload(path,new Blob(chunks,{type:mime}),{contentType:mime.split(';')[0]}));
        const v={path};await q(db.from('submissions').update({voice:v}).eq('id',s.id));s.voice=v;state.textContent=L(' اتبعتت للطالب ✅',' Sent ✅');onSaved()}
      catch(e){state.textContent='';alert(e.message||e)}};
    rec.start();timer=setTimeout(()=>rec.state==='recording'&&rec.stop(),180000);
    setTimeout(()=>{b.textContent=L('⏹ وقف وابعت','⏹ Stop and send')},0);state.textContent=L(' 🔴 بيسجل… (أقصى ٣ دقايق)',' 🔴 Recording… (3 min max)')},'ghost');
  return el('div',{},b,state)}
const oldSub=submission;submission=(s,c,name)=>{const box=oldSub(s,c,name),player=el('div');
  const play=()=>{if(!s.voice){player.replaceChildren();return}sign(s.voice.path).then(u=>player.replaceChildren(el('p',{},'🎙 '+L('رسالة صوتية من الدكتور','Voice note from the doctor')),el('audio',{controls:true,preload:'metadata',src:u}))).catch(()=>{})};
  play();const com=box.querySelector('textarea');
  if(admin()&&com){com.before(player);com.after(recorder(s,play))}else box.append(player);
  return box};

/* ---------- submit: HTML + STL + contact screenshots ---------- */
const CHECKS=[L('راجعت الـ margins','Margins checked'),L('راجعت الـ contacts','Contacts checked'),L('راجعت الـ occlusion','Occlusion checked'),L('راجعت الـ anatomy ومكان السنة','Anatomy and placement checked')];
const oldCase=caseView;caseView=async(c,student)=>{await oldCase(c,student);if(admin())return;
  const old=[...app.querySelectorAll('.card')].find(x=>x.querySelector(':scope>input[type=file]'));if(!old)return;
  const contacts=c.module!=='4';
  const pick=()=>el('input',{type:'file',multiple:true}),one=()=>el('input',{type:'file'});
  const html=pick(),stl=pick(),mes=one(),dis=one(),more=pick(),note=el('textarea',{placeholder:L('ملاحظاتك للدكتور','Notes to the doctor')});
  const row=(t,i)=>el('label',{className:'drop'},t,i),boxes=CHECKS.map(()=>el('input',{type:'checkbox'}));
  const send=btn(L('ابعت للدكتور','Send to doctor'),async()=>{
    const H=[...html.files],S=[...stl.files],M=mes.files[0],D=dis.files[0];
    if(!H.length||H.some(f=>!/\.html?$/i.test(f.name)))throw Error(L('ارفع ملف HTML','Add the HTML file'));
    if(!S.length||S.some(f=>!/\.stl$/i.test(f.name)))throw Error(L('ارفع ملف STL','Add the STL file'));
    if(contacts&&(!M||!D))throw Error(L('ارفع screenshot للـ mesial وواحدة للـ distal contact','Add both mesial and distal contact screenshots'));
    for(const f of [M,D].filter(Boolean))if(!isImg(f))throw Error(L('الـ screenshot لازم تكون صورة PNG أو JPG','Screenshots must be PNG or JPG'));
    const named=(f,n)=>new File([f],n+ext(f.name),{type:f.type});
    const up=await upload('subs/'+me.id,[...H,...S,...(M?[named(M,'mesial-contact')]:[]),...(D?[named(D,'distal-contact')]:[]),...more.files]);
    await q(db.from('submissions').insert({case_id:c.id,note:note.value,files:up}));await go(view)});
  send.disabled=true;boxes.forEach(b=>b.onchange=()=>{send.disabled=!boxes.every(x=>x.checked)});
  old.replaceWith(card(el('h2',{},L('سلّم الـ design','Submit your design')),row('📄 HTML',html),row('🦷 STL',stl),
    contacts&&row(L('📸 Screenshot · Mesial contact','📸 Screenshot · Mesial contact'),mes),contacts&&row(L('📸 Screenshot · Distal contact','📸 Screenshot · Distal contact'),dis),
    row(L('➕ صور تانية (اختياري)','➕ More screenshots (optional)'),more),note,...boxes.map((b,i)=>el('label',{style:'display:block'},b,CHECKS[i])),send))};

/* ---------- portfolio video ---------- */
const load=src=>new Promise((ok,no)=>{const s=el('script',{src});s.onload=ok;s.onerror=()=>no(Error('3D'));document.head.append(s)});
async function three(){if(!window.THREE)await load('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');if(!THREE.STLLoader)await load('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/STLLoader.js')}
const blobOf=async path=>q(db.storage.from('files').download(path));
const image=src=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src});
async function model(list){try{await three();const c=el('canvas',{width:640,height:640}),r=new THREE.WebGLRenderer({canvas:c,antialias:true,preserveDrawingBuffer:true});r.setClearColor(0x091526);
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,5000),g=new THREE.Group(),sun=new THREE.DirectionalLight(0xffffff,.8);sun.position.set(1,1,1);cam.add(sun);scene.add(cam,new THREE.AmbientLight(0xffffff,.35),g);
  for(const[k,f]of list.entries()){const geo=new THREE.STLLoader().parse(await(await blobOf(f.path)).arrayBuffer());geo.computeVertexNormals();g.add(new THREE.Mesh(geo,new THREE.MeshPhongMaterial({color:[0xe8d9b5,0x9fc5e8,0xe9bc67][k%3],side:THREE.DoubleSide})))}
  const bb=new THREE.Box3().setFromObject(g),mid=bb.getCenter(new THREE.Vector3()),size=bb.getSize(new THREE.Vector3()).length()||10,spin=new THREE.Group();g.position.sub(mid);scene.add(spin);spin.add(g);cam.position.set(0,0,size*1.35);
  return{canvas:c,draw:t=>{spin.rotation.y=t*1.6;spin.rotation.x=.45;r.render(scene,cam)},done:()=>{r.dispose();r.forceContextLoss()}}}catch(e){console.log(e);return null}}

async function makeVideo(id,progress){
  if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)throw Error(L('المتصفح ده مش بيعمل فيديو، جرّب Chrome على اللابتوب','This browser cannot make videos. Try Chrome on a laptop'));
  const p=await q(db.from('profiles').select('*').eq('id',id).single()),cases=await q(db.from('cases').select('*').order('created_at')),
    subs=await q(db.from('submissions').select('*').eq('student',id).eq('status','graded').order('created_at',{ascending:false}));
  const work=[...cases.map(c=>({c,s:subs.find(x=>x.case_id===c.id)})).filter(x=>x.s),...subs.filter(s=>!s.case_id).map(s=>({c:null,s}))];
  if(!work.length)throw Error(L('لسه مفيش حالات متقيمة','No graded cases yet'));
  const score=x=>x.c?CRIT.reduce((a,[k])=>a+Number(x.s.scores[k]||0),0):null;
  const scored=work.filter(x=>x.c),avg=scored.length?Math.round(scored.reduce((a,x)=>a+score(x),0)/scored.length):null;
  const best=scored.length?CRIT.map(([k,l,m])=>[l,scored.reduce((a,x)=>a+Number(x.s.scores[k]||0),0)/(scored.length*m)]).sort((a,b)=>b[1]-a[1])[0][0]:null;
  const photo=p.avatar?await image(p.avatar):null;
  const W=720,H=1280,cv=el('canvas',{width:W,height:H}),x=cv.getContext('2d');
  const text=(t,y,size,color='#f3f1ea',weight=700)=>{x.font=`${weight} ${size}px system-ui,sans-serif`;x.fillStyle=color;x.textAlign='center';x.fillText(t,W/2,y,W-60)};
  const bg=()=>{const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#1b3358');g.addColorStop(.55,'#07111f');g.addColorStop(1,'#3a2c14');x.fillStyle=g;x.fillRect(0,0,W,H);text('BTDC · The Exocad Journey',70,30,'#e9bc67')};
  const fit=(img,bx,by,bw,bh)=>{const k=Math.min(bw/img.width,bh/img.height);x.drawImage(img,bx+(bw-img.width*k)/2,by+(bh-img.height*k)/2,img.width*k,img.height*k)};
  const scenes=[{d:3.5,draw:()=>{if(photo){x.save();x.beginPath();x.arc(W/2,450,190,0,7);x.clip();x.drawImage(photo,W/2-190,260,380,380);x.restore()}else text('🦷',520,220);
      text(p.name,780,68,'#fff3cf',800);text(L('رحلتي في الكورس','My course journey'),860,40)}},
    {d:4,draw:()=>{text(String(work.length),360,170,'#e9bc67',800);text('graded cases',430,42);if(avg!==null)text('Average score '+avg+' / 100',600,48);if(best)text('Strongest skill: '+best,690,42,'#a8d5a2');text('👑',930,160)}}];
  for(const item of work){const shots=[];for(const f of item.s.files.filter(isImg).slice(0,4)){try{const u=URL.createObjectURL(await blobOf(f.path)),i=await image(u);if(i)shots.push([f.name,i])}catch(e){}}
    const stls=item.s.files.filter(f=>/\.stl$/i.test(f.name)),title=item.c?item.c.module+' · '+item.c.title:'Extra · '+item.s.title,sc=item.c?score(item)+' / 100':'Extra case ✅';
    const head=()=>{text(title,160,42,'#fff3cf');text(sc,230,56,'#e9bc67',800)};
    if(stls.length){let m;scenes.push({d:3.5,init:async()=>{m=await model(stls)},draw:t=>{head();if(m){m.draw(t);x.drawImage(m.canvas,40,320,640,640)}else text('3D design',660,48)},end:()=>m&&m.done()})}
    for(let i=0;i<shots.length;i+=2){const two=shots.slice(i,i+2);scenes.push({d:3.5,draw:()=>{head();two.forEach(([n,img],k)=>{const y=290+k*460;fit(img,40,y,640,400);text(n.replace(/\.\w+$/,'').replace(/-/g,' '),y+435,28,'#a9b4c4',500)})}})}
    if(!stls.length&&!shots.length)scenes.push({d:2.5,draw:head})}
  scenes.push({d:3.5,draw:()=>{text('🎓',520,200);text(p.name,720,60,'#fff3cf',800);text('Beyond The Dental Chair',820,44,'#e9bc67')}});
  const type=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
  bg();const rec=new MediaRecorder(cv.captureStream(30),{mimeType:type,videoBitsPerSecond:2200000}),chunks=[];rec.ondataavailable=e=>chunks.push(e.data);
  const stopped=new Promise(ok=>rec.onstop=ok);rec.start(500);rec.pause();
  for(const[n,s]of scenes.entries()){progress(`${n+1}/${scenes.length}`);if(s.init)await s.init();rec.resume();const t0=performance.now();
    await new Promise(ok=>{const h=setInterval(()=>{const t=(performance.now()-t0)/1000;bg();x.save();x.globalAlpha=Math.min(1,t*2.5);s.draw(t);x.restore();if(t>=s.d){clearInterval(h);ok()}},33)});rec.pause();s.end&&s.end()}
  rec.stop();await stopped;const mime=type.split(';')[0];return new Blob(chunks,{type:mime})}

async function publishVideo(id,blob){
  if(blob.size>50*1024*1024)throw Error(L('الفيديو أكبر من 50 MB','Video is over 50 MB'));
  const path=`subs/${id}/journey-${crypto.randomUUID()}.${blob.type.includes('mp4')?'mp4':'webm'}`;
  await q(db.storage.from('files').upload(path,blob,{contentType:blob.type}));await q(db.rpc('set_wrapped',{u:id,v:{path,size:blob.size}}))}
async function videoCard(p){
  const url=await sign(p.wrapped.path),name='BTDC journey '+(p.name||'').replace(/[^\p{L}\p{N} _-]/gu,'')+ext(p.wrapped.path),dl=await sign(p.wrapped.path,{download:name});
  return card(el('h2',{},L('🎬 فيديو الرحلة','🎬 Journey video')),el('video',{className:'wrapv',controls:true,playsInline:true,preload:'metadata',src:url}),el('a',{href:dl,style:'color:var(--gold)'},L('⬇️ حمّل الفيديو','⬇️ Download the video')))}
const oldProfile=profile;profile=async id=>{await oldProfile(id);if(!admin())return;
  const p=await q(db.from('profiles').select('*').eq('id',id).single()),state=el('p',{className:'mut'});
  const box=card(el('h2',{},L('🎬 فيديو Portfolio','🎬 Portfolio video')),mut(L('بيتعمل من الصور والـ 3D والتقييمات. سيب الشاشة مفتوحة لحد ما يخلص.','Built from screenshots, 3D models and scores. Keep this screen open until it finishes.')),
    btn(L('اعمل الفيديو وابعته للطالب','Make the video and send it'),async()=>{await publishVideo(id,await makeVideo(id,t=>state.textContent=L('بيتعمل… ','Working… ')+t));await go(view)}),state);
  app.append(box);if(p.wrapped)app.append(await videoCard(p))};
const oldDash=dashboard;dashboard=async()=>{await oldDash();const state=el('p',{className:'mut'});
  app.append(card(el('h2',{},L('🎓 آخر يوم في الكورس','🎓 Last day of the course')),btn(L('🎬 اعمل فيديو لكل الطلبة','🎬 Make a video for every candidate'),async()=>{
    if(!confirm(L('هيتعمل فيديو لكل طالب ويتبعتله. تمام؟','Make and send a video to every candidate?')))return;
    const list=await q(db.rpc('board'));let ok=0;const skipped=[];
    for(const s of list){try{await publishVideo(s.id,await makeVideo(s.id,t=>state.textContent=s.name+' · '+t));ok++}catch(e){skipped.push(s.name+': '+(e.message||e))}}
    state.textContent=L('اتبعت ','Sent ')+ok+(skipped.length?' · '+skipped.join(' | '):' ✅')}),state))};
const oldHome=home;home=async()=>{await oldHome();if(admin())return;const p=await q(db.from('profiles').select('*').eq('id',me.id).single());if(p.wrapped)app.prepend(await videoCard(p))};
window.makeVideo=makeVideo;
if(me&&me.role!=='pending')go(home);
})();
