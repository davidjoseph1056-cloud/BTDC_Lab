/* Batches: each one has its own rank board. Content stays the same for everyone. */
(()=>{
const L=(a,e)=>document.documentElement.lang==='en'?e:a;
const oldDash=dashboard;dashboard=async()=>{await oldDash();
  const set=await q(db.from('settings').select('batch').single()),list=await q(db.from('profiles').select('id,name,batch,full_access').eq('role','student'));
  const cur=el('input',{type:'number',min:1,max:999,value:set.batch});cur.defaultValue=set.batch;
  const nums=[...new Set([set.batch,...list.map(s=>s.batch)])].sort((a,b)=>a-b);
  const row=s=>{const n=el('select',{},...Array.from({length:Math.max(set.batch,...nums)+1},(_,i)=>el('option',{value:i+1},L('دفعة ','Batch ')+(i+1))));n.value=s.batch;
    n.onchange=async()=>{try{await q(db.rpc('set_batch',{u:s.id,n:Number(n.value)}));await go(view)}catch(x){alert(x.message||x)}};return el('label',{},s.name,n)};
  app.append(card(el('h2',{},L('👥 الدفعات','👥 Batches')),
    el('label',{},L('الدفعة الحالية (أي تسجيل جديد بيدخلها)','Current batch (new sign-ups join it)'),cur),
    btn(L('احفظ','Save'),async()=>{const n=Number(cur.value);if(!(n>=1&&n<=999))throw Error(L('اكتب رقم صح','Enter a valid number'));await q(db.from('settings').update({batch:n}).gt('goal',-1));await go(view)}),
    ...nums.flatMap(b=>{const mine=list.filter(s=>s.batch===b);if(!mine.length)return[];const locked=mine.filter(s=>!s.full_access);
      return[el('h3',{},L('دفعة ','Batch ')+b+' · '+mine.length),...mine.map(row),
        locked.length?btn(L('🔓 افتح المحتوى للدفعة كلها','🔓 Unlock the whole batch'),async()=>{if(!confirm(L('تفتح كل المحتوى لـ ','Unlock everything for ')+locked.map(s=>s.name).join(', ')+'?'))return;
          for(const s of locked)await q(db.rpc('set_access',{u:s.id,v:true}));await go(view)},'ghost'):mut(L('المحتوى مفتوح للدفعة ✅','Content is open for this batch ✅'))]})))};
if(me&&me.role==='admin')go(home);
})();
