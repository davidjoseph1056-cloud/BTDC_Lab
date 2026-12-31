(()=>{
const L=(a,e)=>document.documentElement.lang==='en'?e:a;
const load=src=>new Promise((ok,no)=>{const s=el('script',{src});s.onload=ok;s.onerror=()=>no(Error(L('تعذر تحميل العارض','Viewer failed to load')));document.head.append(s)});
let lib;const three=()=>lib||(lib=load('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js').then(()=>load('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/STLLoader.js')).then(()=>load('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js')).catch(e=>{lib=null;throw e}));
async function viewer(list,host){
  await three();const wrap=el('div'),w=host.clientWidth||320,h=360;
  const r=new THREE.WebGLRenderer({antialias:true});r.setSize(w,h);r.setClearColor(0x091526);
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,w/h,.1,5000),group=new THREE.Group();
  const light=new THREE.DirectionalLight(0xffffff,.8);light.position.set(1,1,1);cam.add(light);scene.add(cam,new THREE.AmbientLight(0xffffff,.35),group);
  const colors=[0xe8d9b5,0x9fc5e8,0xe9bc67,0xd99a9a,0xa8d5a2];
  for(const[i,f]of list.entries()){const blob=await q(db.storage.from('files').download(f.path));
    const geo=new THREE.STLLoader().parse(await blob.arrayBuffer());geo.computeVertexNormals();
    const mesh=new THREE.Mesh(geo,new THREE.MeshPhongMaterial({color:colors[i%5],side:THREE.DoubleSide}));group.add(mesh);
    const b=el('button',{type:'button',className:'ghost',dir:'ltr'},'👁 '+f.name);b.onclick=()=>{mesh.visible=!mesh.visible;b.style.opacity=mesh.visible?1:.4};wrap.append(b)}
  const box=new THREE.Box3().setFromObject(group),c=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3()).length()||10;
  group.position.sub(c);cam.position.set(0,0,size*1.3);const orbit=new THREE.OrbitControls(cam,r.domElement);
  r.domElement.style.cssText='width:100%;touch-action:none;border-radius:10px';wrap.prepend(r.domElement);host.append(wrap);
  (function draw(){if(!r.domElement.isConnected){r.dispose();r.forceContextLoss();return}requestAnimationFrame(draw);orbit.update();r.render(scene,cam)})()}
const oldFiles=files;files=list=>{const box=oldFiles(list),stl=list.filter(f=>/\.stl$/i.test(f.name));
  if(stl.length){const host=el('div');box.append(btn(L('🧊 عرض 3D','🧊 3D view'),async()=>{if(host.firstChild)host.replaceChildren();else await viewer(stl,host)}),host)}return box};
const TAGS=[['Open margin','راجع الـ margin line'],['Overhang','الـ margin زايد'],['Contact ضعيف','الـ contact محتاج يتقفل'],['Contact تقيل','خفف الـ contact'],['Occlusion عالي','راجع الـ occlusion على الـ opposing'],['Anatomy','الـ anatomy محتاجة تظبيط'],['Placement','راجع tooth placement'],['شغل ممتاز 👏','شغل ممتاز 👏']];
const oldSub=submission;submission=(s,c,name)=>{const box=oldSub(s,c,name);
  if(c&&c.deadline&&new Date(s.created_at)>new Date(c.deadline))box.append(mut(L('⏰ اتسلم متأخر','⏰ Submitted late')));
  const com=box.querySelector('textarea');
  if(admin()&&com)com.before(el('div',{},...TAGS.map(([label,text])=>el('button',{type:'button',className:'ghost',onclick:()=>{com.value+=(com.value?'\n':'')+'• '+text}},label))));
  return box};
const CHECKS=[L('راجعت الـ margins','Margins checked'),L('راجعت الـ contacts','Contacts checked'),L('راجعت الـ occlusion','Occlusion checked'),L('راجعت الـ anatomy ومكان السنة','Anatomy and placement checked')];
const when=d=>new Date(d).toLocaleString(L('ar-EG','en-GB'),{dateStyle:'medium',timeStyle:'short'});
const oldCase=caseView;caseView=async(c,student)=>{await oldCase(c,student);
  const head=app.querySelector('.card');
  if(c.deadline)head.append(el('p',{},'⏰ '+L('آخر ميعاد: ','Deadline: ')+when(c.deadline)));
  if(admin()){const d=el('input',{type:'datetime-local'});
    head.append(el('label',{},L('حدد ميعاد التسليم','Set deadline'),d),btn(L('احفظ الميعاد','Save deadline'),async()=>{const v=d.value?new Date(d.value).toISOString():null;
      await q(db.from('cases').update({deadline:v,reminded:false}).eq('id',c.id));c.deadline=v;await go(view)}));return}
  const send=[...app.querySelectorAll('button')].find(b=>b.parentElement.querySelector(':scope>input[type=file]'));if(!send)return;
  send.disabled=true;const boxes=CHECKS.map(t=>el('input',{type:'checkbox'}));
  boxes.forEach((b,i)=>{b.onchange=()=>{send.disabled=!boxes.every(x=>x.checked)};send.before(el('label',{style:'display:block'},b,CHECKS[i]))})};
async function report(id){
  const cases=await q(db.from('cases').select('*')),subs=await q(db.from('submissions').select('*').eq('student',id).eq('status','graded').order('created_at',{ascending:false}));
  const latest=cases.map(c=>({c,s:subs.find(x=>x.case_id===c.id)})).filter(x=>x.s);return{latest,subs}}
function weakness(latest){
  if(!latest.length)return null;
  const rows=CRIT.map(([k,l,m])=>[l,Math.round(latest.reduce((a,x)=>a+Number(x.s.scores[k]||0),0)/(latest.length*m)*100)]).sort((a,b)=>a[1]-b[1]);
  return card(el('h2',{},L('📊 نقط القوة والضعف','📊 Strengths and weaknesses')),...rows.map(([l,p],i)=>el('div',{dir:'ltr'},`${i===0&&p<100?'⚠️ ':''}${l}: ${p}%`,el('div',{className:'bar'},el('i',{style:`width:${p}%`})))))}
const oldProfile=profile;profile=async id=>{await oldProfile(id);const{latest}=await report(id),w=weakness(latest);
  const b=btn(L('📁 Portfolio','📁 Portfolio'),()=>go(()=>portfolio(id)));app.querySelector('.card')?.append(b);if(w)app.querySelector('.card')?.after(w)};
async function portfolio(id){
  const p=await q(db.from('profiles').select('*').eq('id',id).single()),{latest,subs}=await report(id),extra=subs.filter(s=>!s.case_id);
  const total=x=>CRIT.reduce((a,[k])=>a+Number(x.s.scores[k]||0),0);
  show(btn(L('→ رجوع','← Back'),()=>go(admin()?()=>profile(id):home),'ghost'),card(el('h2',{},'📁 '+p.name),mut('BTDC · The Exocad Journey'),el('p',{},(latest.length+extra.length)+' '+L('حالة متقيمة','graded cases'))),
    ...latest.map(x=>card(el('h2',{},x.c.module+' · '+x.c.title),el('p',{},total(x)+' / 100'),files(x.s.files))),...extra.map(s=>card(el('h2',{},'Extra · '+s.title),files(s.files))),
    latest.length||extra.length?btn(L('🖨 اطبع / احفظ PDF','🖨 Print / save PDF'),async()=>print()):mut(L('هيظهر هنا شغلك بعد التقييم','Your graded work will appear here')))}
const oldHome=home;home=async()=>{await oldHome();if(admin())return;
  const nav=document.getElementById('nav');nav?.append(btn('📁 Portfolio',()=>go(()=>portfolio(me.id)),'ghost'));
  const cases=await q(db.from('cases').select('*')),subs=await q(db.from('submissions').select('*').eq('student',me.id));
  const due=cases.filter(c=>c.deadline&&!subs.some(s=>s.case_id===c.id)).sort((a,b)=>new Date(a.deadline)-new Date(b.deadline));
  if(due.length)app.prepend(card(el('h2',{},L('⏰ مطلوب منك','⏰ Due')),...due.map(c=>el('div',{},btn(c.title+' · '+when(c.deadline),()=>go(()=>caseView(c,me.id)),'ghost')))));
  const w=weakness((await report(me.id)).latest);if(w)app.append(w)};
const css=el('style');css.textContent='@media print{#nav,#side,#menu,.top,.float,button{display:none!important}body,body .card{background:#fff!important;color:#000!important}body::before{display:none}}';document.head.append(css);
if(location.protocol.startsWith('http'))navigator.serviceWorker?.register('sw.js').catch(()=>{});
})();
