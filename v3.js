(()=>{
const L=(a,e)=>document.documentElement.lang==='en'?e:a;
const css=document.createElement('style');css.textContent='#side{position:fixed;left:0;top:0;bottom:0;width:220px;overflow:auto;background:#0b1728;border-right:1px solid var(--line);padding:12px;z-index:5}#side button,#nav button{font-size:14px}#side button{display:block;width:100%;margin:4px 0;text-align:start}body.adm{padding-left:220px}#menu{display:none;position:fixed;left:10px;bottom:12px;z-index:6}#nav{display:flex;gap:4px;flex-wrap:wrap;position:relative;z-index:1}@media(max-width:800px){body.adm{padding-left:0}#side{display:none}#side.open{display:block}#menu{display:block}}';document.head.append(css);
const box=id=>{let e=document.getElementById(id);if(!e){e=el('div',{id});id==='nav'?app.before(e):document.body.append(e)}return e};
const students=async()=>{const[l,p]=await Promise.all([q(db.rpc('board')),q(db.from('profiles').select('id,avatar'))]);return l.map(x=>({...x,avatar:p.find(y=>y.id===x.id)?.avatar}))};
async function side(active){
  document.body.classList.add('adm');const s=box('side'),list=await students();
  if(!document.getElementById('menu'))document.body.append(el('button',{id:'menu',type:'button',onclick:()=>box('side').classList.toggle('open')},L('☰ الطلبة','☰ Students')));
  const item=(t,f,on)=>btn(t,async()=>{s.classList.remove('open');await go(f)},on?'':'ghost');
  s.replaceChildren(item(L('🏠 الرئيسية','🏠 Home'),dashboard),item(L('📤 حالة للكل','📤 Case for everyone'),newCase),item(L('📚 المكتبة','📚 Library'),()=>posts('lesson')),item(L('📢 الإعلانات','📢 Announcements'),()=>posts('news')),item(L('⚙️ الإعدادات','⚙️ Settings'),settings),pushBtn(),
    el('h3',{},L('الطلبة','Candidates')),...list.map(x=>{const b=item(x.name+(x.pending?' 🔔'+x.pending:''),()=>profile(x.id),x.id===active);b.prepend(face(x));return b}))}
const oldProfile=profile;profile=async id=>{await oldProfile(id);app.querySelector('button.ghost')?.remove();await side(id)};
dashboard=async function(){
  const list=await students(),wait=await q(db.from('profiles').select('*').eq('role','pending'));
  show(wait.length&&el('h3',{},L('مستنيين موافقتك','Waiting for approval')),...wait.map(w=>card(el('h2',{},w.name),btn(L('وافق','Approve'),async()=>{await q(db.rpc('approve',{u:w.id}));await go(view)}))),
    el('h3',{},L('متابعة الطلبة','Overview')),...list.map(x=>card(el('h2',{},x.name),mut(x.points+' '+L('نقطة','points')+(x.pending?' · 🔔 '+x.pending+' '+L('مستني تقييم','to grade'):'')),btn(L('افتح','Open'),()=>go(()=>profile(x.id))))),
    !list.length&&mut(L('لسه مفيش طلبة','No candidates yet')));await side()};
const modSelect=()=>el('select',{},...MODS.map(([v,l])=>el('option',{value:v},v+' · '+l)));
async function newCase(){
  const mod=modSelect(),title=el('input',{placeholder:L('عنوان الحالة','Case title')}),notes=el('textarea',{placeholder:L('تفاصيل وملاحظات','Details and notes')}),nq=el('input',{type:'checkbox'}),f=picker();
  show(card(el('h2',{},L('ارفع حالة لكل الطلبة','New case for everyone')),mod,title,notes,el('label',{},nq,L(' محتاجة يسأل أسئلة (+100)',' Needs questions (+100)')),f,btn(L('انشر للكل','Publish to all'),async()=>{
    if(!title.value.trim())throw Error(L('اكتب عنوان','Add a title'));const up=await upload('cases',[...f.files]);
    await q(db.from('cases').insert({module:mod.value,title:title.value.trim(),notes:notes.value,needs_q:nq.checked,files:up}));alert(L('اتنشرت','Published'));await go(dashboard)})));await side()}
async function posts(kind){
  const list=await q(db.from('posts').select('*').eq('kind',kind).order('created_at',{ascending:false})),lesson=kind==='lesson',parts=[el('h3',{},lesson?L('📚 المكتبة','📚 Library'):L('📢 الإعلانات','📢 Announcements'))];
  if(admin()){const title=el('input',{placeholder:L('العنوان','Title')}),body=el('textarea',{placeholder:lesson?L('الشرح، أو لينك فيديو','Explanation or video link'):L('نص الإعلان','Message')}),f=picker();
    parts.push(card(title,body,lesson&&f,btn(L('انشر','Publish'),async()=>{if(!title.value.trim())throw Error(L('اكتب عنوان','Add a title'));const up=lesson?await upload('cases',[...f.files]):[];
      await q(db.from('posts').insert({kind,title:title.value.trim(),body:body.value,files:up}));await go(view)})))}
  for(const p of list){const link=(p.body.match(/https:\/\/\S+/)||[])[0];
    parts.push(card(el('h2',{},p.title),el('p',{className:'pre'},p.body),link&&el('a',{href:link,target:'_blank',rel:'noopener',style:'color:var(--gold)'},L('افتح اللينك','Open link')),files(p.files),
      admin()&&btn(L('امسح','Delete'),async()=>{if(!confirm(L('متأكد؟','Sure?')))return;await q(db.from('posts').delete().eq('id',p.id));await go(view)},'ghost')))}
  if(!list.length)parts.push(mut(L('لسه مفيش حاجة','Nothing yet')));show(...parts);if(admin())await side()}
async function settings(){
  const st=await q(db.from('settings').select('*').single()),goal=el('input',{type:'number',value:st.goal}),prize=el('input',{value:st.prize});
  show(card(el('h2',{},L('إعدادات الجايزة','Prize settings')),el('label',{},L('النقط المطلوبة','Points needed'),goal),el('label',{},L('رسالة الجايزة','Prize message'),prize),btn(L('احفظ','Save'),async()=>{await q(db.from('settings').update({goal:+goal.value,prize:prize.value}).eq('id',1));alert(L('اتحفظ','Saved'))})),settingsCard());await side()}
const call=async body=>q(db.functions.invoke('push',{body,headers:{Authorization:'Bearer '+CFG.anon}}));
const pushBtn=()=>btn(L('🔔 فعّل الإشعارات','🔔 Enable notifications'),async()=>{
  if(!('PushManager'in window)||!location.protocol.startsWith('http'))throw Error(L('الإشعارات محتاجة التطبيق من اللينك. على iPhone نزّله على الشاشة الرئيسية الأول','Open the app from its link. On iPhone add it to the Home Screen first'));
  if(await Notification.requestPermission()!=='granted')throw Error(L('الإشعارات مقفولة من إعدادات الموبايل','Notifications are blocked in settings'));
  const{key}=await call({action:'key'}),reg=await navigator.serviceWorker.ready;
  const raw=atob(key.replace(/-/g,'+').replace(/_/g,'/')),k=Uint8Array.from(raw,c=>c.charCodeAt(0));
  const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k});
  await q(db.rpc('save_sub',{s:sub.toJSON()}));alert(L('الإشعارات اتفعلت ✅','Notifications on ✅'))},'ghost');
const oldHome=home;
home=async function(){
  if(admin())return dashboard();
  box('nav').replaceChildren(btn(L('🦷 حالاتي','🦷 My cases'),()=>go(home),'ghost'),btn(L('📚 المكتبة','📚 Library'),()=>go(()=>posts('lesson')),'ghost'),btn(L('📢 الإعلانات','📢 News'),()=>go(()=>posts('news')),'ghost'),pushBtn());
  await oldHome()};
})();
