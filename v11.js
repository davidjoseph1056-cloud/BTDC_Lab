/* only the Introduction is open until the course starts for a candidate */
(()=>{
const L=(a,e)=>document.documentElement.lang==='en'?e:a;
const people=async()=>(await q(db.from('profiles').select('id,name,role,full_access').eq('role','student')));
const toggle=s=>btn(s.full_access?L('🔓 مفتوح · دوس للقفل','🔓 Open · tap to lock'):L('🔒 Introduction بس · دوس للفتح','🔒 Intro only · tap to unlock'),async()=>{
  if(!confirm(s.full_access?L('تقفل المحتوى على ','Lock content for ')+s.name+'?':L('تفتح كل المحتوى لـ ','Unlock everything for ')+s.name+'?'))return;
  await q(db.rpc('set_access',{u:s.id,v:!s.full_access}));await go(view)},s.full_access?'':'ghost');
const oldDash=dashboard;dashboard=async()=>{await oldDash();const list=await people();if(!list.length)return;
  app.append(card(el('h2',{},L('🔐 فتح المحتوى','🔐 Unlock content')),mut(L('الطالب المقفول بيشوف الـ Introduction والإعلانات بس','Locked candidates see only the Introduction and announcements')),...list.map(s=>el('div',{},el('b',{},s.name),toggle(s)))))};
const oldProfile=profile;profile=async id=>{await oldProfile(id);if(!admin())return;const s=(await people()).find(x=>x.id===id);if(s)app.querySelector('.card')?.append(toggle(s))};
const oldHome=home;home=async()=>{await oldHome();if(admin())return;
  if((await q(db.from('profiles').select('full_access').eq('id',me.id).single())).full_access)return;
  for(const h of [...app.querySelectorAll('h3')].filter(h=>/^(Module |Extra cases)/.test(h.textContent))){let n=h.nextElementSibling;while(n&&n.tagName!=='H3'){const x=n.nextElementSibling;n.remove();n=x}h.remove()}
  app.prepend(card(el('h2',{},L('👋 ابدأ من هنا','👋 Start here')),el('p',{},L('فيديوهات الـ Introduction مفتوحة لك دلوقتي. باقي الكورس 🔒 بيفتح أول يوم في الكورس.','The Introduction videos are open now. The rest of the course 🔒 unlocks on the first day of the course.')),
    btn(L('▶️ فيديوهات الـ Introduction','▶️ Introduction videos'),async()=>{[...document.querySelectorAll('#nav button')].find(b=>b.textContent.includes('🎬'))?.click()})))};
if(me&&me.role!=='pending')go(home);
})();
