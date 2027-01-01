/* Batches: each one has its own rank board. Content stays the same for everyone. */
(()=>{
const L=(a,e)=>document.documentElement.lang==='en'?e:a;
const oldDash=dashboard;dashboard=async()=>{await oldDash();
  const pend=await q(db.from('profiles').select('id,name,batch').eq('role','pending'))||[],info=await q(db.from('batches').select('*').order('n'))||[],seen=new Set();
  for(const p of pend){const h=[...app.querySelectorAll('.card h2')].find(x=>!seen.has(x)&&x.textContent===p.name);if(!h||!info.length)continue;seen.add(h);
    const pick=el('select',{},...info.map(b=>el('option',{value:b.n},b.name+(b.open?L(' · كل المحتوى مفتوح',' · everything unlocked'):''))));pick.value=p.batch;
    pick.onchange=async()=>{try{await q(db.rpc('set_batch',{u:p.id,n:Number(pick.value)}))}catch(x){alert(x.message||x)}};
    h.after(el('label',{},L('الدفعة (راجعها قبل ما توافق)','Batch (check before approving)'),pick))}
  const set=await q(db.from('settings').select('batch').single()),list=await q(db.from('profiles').select('id,name,batch,full_access').eq('role','student'))||[];
  const named=await q(db.from('batches').select('*').order('n'))||[],grads=await q(db.from('alumni').select('*').order('batch'))||[],hall=await q(db.from('champions').select('*').order('batch'))||[];
  const bn=n=>(named.find(x=>x.n===n)||{}).name||L('دفعة ','Batch ')+n;
  const pick=v=>{const s=el('select',{},...named.map(x=>el('option',{value:x.n},x.name)));s.value=v;return s};
  const del=(label,table,key,val)=>btn(L('امسح','Delete'),async()=>{if(!confirm(L('تمسح ','Delete ')+label+'?'))return;await q(db.from(table).delete().eq(key,val));await go(view)},'ghost');
  const row=s=>{const n=pick(s.batch);n.onchange=async()=>{try{await q(db.rpc('set_batch',{u:s.id,n:Number(n.value)}));await go(view)}catch(x){alert(x.message||x)}};return el('label',{},s.name,n)};
  const cur=pick(set.batch),fresh=el('input',{placeholder:L('مثلاً April 2027','e.g. April 2027')});
  const setCurrent=n=>q(db.from('settings').update({batch:n}).gt('goal',-1));
  app.append(card(el('h2',{},L('👥 الدفعات','👥 Batches')),
    el('label',{},L('أي تسجيل جديد بيدخل دفعة','New sign-ups join'),cur),btn(L('احفظ','Save'),async()=>{await setCurrent(Number(cur.value));await go(view)}),
    el('label',{},L('دفعة جديدة','New batch'),fresh),btn(L('ضيف الدفعة','Add batch'),async()=>{const name=fresh.value.trim().slice(0,40);if(!name)throw Error(L('اكتب اسم الدفعة','Type the batch name'));
      const n=Math.max(0,...named.map(x=>x.n))+1;await q(db.from('batches').insert({n,name}));await setCurrent(n);await go(view)},'ghost'),
    el('p',{className:'mut'},L('لينك التسجيل لكل دفعة (اللي يسجل منه يدخلها لوحده):','Sign-up link per batch (joins it automatically):')),
    ...named.map(({n,name})=>btn(L('🔗 انسخ لينك ','🔗 Copy link: ')+name,async()=>{const u=location.origin+location.pathname+'?batch='+n;try{await navigator.clipboard.writeText(u);alert(L('اتنسخ ✅\n','Copied ✅\n')+u)}catch(e){prompt('Link',u)}},'ghost')),
    ...named.flatMap(({n,name})=>{const mine=list.filter(s=>s.batch===n);if(!mine.length)return[el('h3',{},name+' · 0'),mut(L('لسه محدش سجل','Nobody has signed up yet'))];const locked=mine.filter(s=>!s.full_access);
      return[el('h3',{},name+' · '+mine.length),...mine.map(row),
        locked.length?btn(L('🔓 افتح المحتوى للدفعة كلها','🔓 Unlock the whole batch'),async()=>{if(!confirm(L('تفتح كل المحتوى لـ ','Unlock everything for ')+locked.map(s=>s.name).join(', ')+'?'))return;
          for(const s of locked)await q(db.rpc('set_access',{u:s.id,v:true}));await go(view)},'ghost'):mut(L('المحتوى مفتوح للدفعة ✅','Content is open for this batch ✅'))]})));
  const names=el('textarea',{rows:4,placeholder:L('اسم في كل سطر','One name per line')}),gb=pick(1);
  app.append(card(el('h2',{},L('🎓 أسماء من غير حساب','🎓 Names without an account')),mut(L('للي مش هيستخدم التطبيق بس عايزه يظهر','For people who will not use the app but should be listed')),names,el('label',{},L('الدفعة','Batch'),gb),
    btn(L('ضيفهم','Add them'),async()=>{const add=names.value.split('\n').map(x=>x.trim().slice(0,80)).filter(Boolean);if(!add.length)throw Error(L('اكتب الأسماء الأول','Type the names first'));
      await q(db.from('alumni').insert(add.map(name=>({name,batch:Number(gb.value)}))));await go(view)}),
    ...grads.map(a=>el('p',{},a.name+' · '+bn(a.batch)+' ',del(a.name,'alumni','id',a.id)))));
  const cn=el('input',{placeholder:L('اسم البطل (فاضي = أعلى نقط)','Champion name (empty = top scorer)')}),cb=pick(1);
  app.append(card(el('h2',{},L('👑 توّج بطل دفعة','👑 Crown a batch champion')),el('label',{},L('الدفعة','Batch'),cb),cn,
    btn(L('توّج','Crown'),async()=>{const batch=Number(cb.value);let name=cn.value.trim(),points=null,avatar=null;
      if(!name){const top=(await q(db.rpc('leaderboard'))).filter(s=>s.batch===batch&&!s.alumni&&s.points>0).sort((a,b)=>b.points-a.points)[0];if(!top)throw Error(L('مفيش حد جمع نقط في الدفعة دي، اكتب الاسم','No points in this batch yet. Type the name'));name=top.name;points=top.points;avatar=top.avatar}
      if(!confirm(L('تتوّج ','Crown ')+name+' · '+bn(batch)+'?'))return;await q(db.from('champions').upsert({batch,name,points,avatar}));await go(view)}),
    ...hall.map(c=>el('p',{},'👑 '+c.name+' · '+bn(c.batch)+' ',del(c.name,'champions','batch',c.batch)))))};
if(me&&me.role==='admin')go(home);
})();
