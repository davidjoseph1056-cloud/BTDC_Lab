/* Account (log out / switch account) and complaints box, always in the top bar once signed in. */
(()=>{const L=(a,e)=>document.documentElement.lang==='en'?e:a;
const css=document.createElement('style');css.textContent='.accbox{position:fixed;inset:0;z-index:70;background:#000b;overflow:auto;padding:calc(20px + env(safe-area-inset-top)) 12px 40px}.accbox>.card{max-width:480px;margin:0 auto 12px}.accbox textarea{width:100%;min-height:110px}';document.head.append(css);
const open=(...kids)=>{document.querySelector('.accbox')?.remove();const s=el('div',{className:'accbox'},...kids.filter(Boolean),card(btn(L('اقفل','Close'),async()=>s.remove(),'ghost')));document.body.append(s)};
const account=()=>open(card(el('h2',{},L('👤 حسابي','👤 My account')),el('p',{},me.name||''),el('p',{dir:'ltr',className:'mut'},me.email||''),
  btn(L('🚪 خروج / دخول بحساب تاني','🚪 Log out / use another account'),async()=>{await db.auth.signOut({scope:'local'});location.reload()})));
async function complaints(){
  const boss=me.role==='admin',list=await q(db.from('complaints').select('*,profiles(name)').order('created_at',{ascending:false}));
  const items=(list||[]).map(c=>{const parts=[boss&&el('h2',{},c.profiles?.name||''),el('p',{},c.body),mut(new Date(c.created_at).toLocaleString()+(c.done?' · ✅':'')),c.reply&&el('p',{},'💬 '+c.reply)];
    if(boss){const r=el('textarea',{placeholder:L('اكتب رد (اختياري)','Reply (optional)')});r.value=r.defaultValue=c.reply||'';
      parts.push(r,btn(L('رد / تم ✅','Reply / done ✅'),async()=>{await q(db.from('complaints').update({done:true,reply:r.value.trim()||null}).eq('id',c.id));await complaints();count()}),
        btn(L('امسح','Delete'),async()=>{if(!confirm(L('متأكد؟','Sure?')))return;await q(db.from('complaints').delete().eq('id',c.id));await complaints();count()},'ghost'))}
    return card(...parts.filter(Boolean))});
  if(boss)return open(card(el('h2',{},L('📝 الشكاوى','📝 Complaints')),!items.length&&mut(L('مفيش شكاوى','No complaints'))||''),...items);
  const t=el('textarea',{maxLength:2000,placeholder:L('اكتب الشكوى أو المشكلة هنا…','Write your complaint or problem here…')});
  open(card(el('h2',{},L('📝 عندك شكوى؟','📝 Any complaint?')),mut(L('بتوصل للدكتور بس','Only the doctor sees it')),t,
    btn(L('ابعت','Send'),async()=>{const body=t.value.trim();if(!body)throw Error(L('اكتب الشكوى الأول','Write it first'));await q(db.from('complaints').insert({body}));alert(L('اتبعتت ✅','Sent ✅'));await complaints()})),...items)}
let a,c;
async function count(){if(!c||!me||me.role!=='admin')return;try{const l=await q(db.from('complaints').select('id').eq('done',false));c.textContent=L('📝 الشكاوى','📝 Complaints')+(l?.length?' ('+l.length+')':'')}catch(e){}}
addEventListener('DOMContentLoaded',()=>{const bar=document.querySelector('.top');if(!bar)return;
  const mk=(t,f)=>{const e=el('button',{type:'button',className:'ghost',hidden:true},t);e.onclick=()=>Promise.resolve(f()).catch(x=>alert(x.message||x));bar.append(e);return e};
  a=mk(L('👤 حسابي / خروج','👤 Account / Log out'),account);c=mk(L('📝 شكاوى','📝 Complaints'),complaints);
  let seen=null;setInterval(()=>{const in_=!!(typeof me!=='undefined'&&me&&me.id);a.hidden=c.hidden=!in_;if(in_&&seen!==me.id){seen=me.id;count()}},500);setInterval(count,60000)})
})();
