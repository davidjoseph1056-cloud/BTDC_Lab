const face=p=>p&&p.avatar?el('img',{className:'av',src:p.avatar,alt:''}):el('span',{className:'av'},((p&&p.name)||'?').trim().charAt(0).toUpperCase());
(()=>{
const L=(a,e)=>document.documentElement.lang==='en'?e:a;
const css=el('style');css.textContent=`.av{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;object-fit:cover;background:var(--line);color:var(--gold);font-weight:700;flex:none;vertical-align:middle;margin-inline-end:8px;pointer-events:none}
.av.big{width:84px;height:84px;font-size:32px}.step .av{display:flex;margin:0 auto 4px}.center{text-align:center}
.install{display:block;width:100%;margin:8px 0 14px;padding:16px;font-size:19px;border:0;border-radius:16px;color:#10192a;background:linear-gradient(110deg,#b9853a,#ffe2a1,#e9bc67,#fff3cf,#b9853a);background-size:300% 100%;animation:shine 3s linear infinite,glow 1.6s ease-in-out infinite}
@keyframes shine{to{background-position:-300% 0}}@keyframes glow{0%,100%{box-shadow:0 0 10px #e9bc6788}50%{box-shadow:0 0 30px 6px #ffe2a1cc}}
.sheet{position:fixed;inset:0;z-index:20;background:#000c;display:flex;align-items:flex-end;justify-content:center;padding:14px}.sheet .card{max-width:420px;width:100%;font-size:18px;background:#0f1d31}
.social{width:100%;background:#fff;color:#111;border-color:#fff}.social.apple{background:#000;color:#fff}`;document.head.append(css);

/* ---------- install ---------- */
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(location.protocol.startsWith('http')&&!standalone){
  const ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),inApp=/FBAN|FBAV|Instagram|WhatsApp|; wv\)/i.test(ua);
  const guide=()=>{const steps=inApp?[L('١. انسخ اللينك من الزرار تحت','1. Copy the link below'),L('٢. افتحه في Safari أو Chrome','2. Open it in Safari or Chrome'),L('٣. دوس «نزّل التطبيق» تاني','3. Tap Install again')]
      :ios?[L('١. دوس زرار المشاركة ⬆️ (Share)','1. Tap the Share button ⬆️'),L('٢. اختار «Add to Home Screen» ➕','2. Choose Add to Home Screen ➕'),L('٣. دوس «Add» 🎉','3. Tap Add 🎉')]
      :[L('١. افتح قائمة المتصفح ⋮','1. Open the browser menu ⋮'),L('٢. اختار «Install app» أو «Add to Home screen»','2. Choose Install app or Add to Home screen')];
    const sheet=el('div',{className:'sheet',onclick:e=>{if(e.target===sheet)sheet.remove()}},el('div',{className:'card'},el('h2',{},'🎁 BTDC Lab'),...steps.map(t=>el('p',{},t)),
      btn(L('📋 انسخ اللينك','📋 Copy link'),async()=>{await navigator.clipboard.writeText(location.origin+location.pathname);alert(L('اتنسخ','Copied'))},'ghost'),btn(L('تمام','OK'),async()=>sheet.remove())));document.body.append(sheet)};
  const b=el('button',{type:'button',className:'install',onclick:async()=>{const ev=window.installEvent;if(!ev)return guide();window.installEvent=null;await ev.prompt()}},L('🎁 نزّل التطبيق','🎁 Install the app'));
  app.before(b);addEventListener('appinstalled',()=>b.remove())}

/* ---------- photo ---------- */
const shrink=file=>new Promise((ok,no)=>{const img=new Image(),url=URL.createObjectURL(file);
  img.onload=()=>{const c=el('canvas',{width:192,height:192}),s=Math.min(img.width,img.height);c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,192,192);URL.revokeObjectURL(url);ok(c.toDataURL('image/jpeg',.82))};
  img.onerror=()=>{URL.revokeObjectURL(url);no(Error(L('الصورة مش مقروءة، جرب صورة تانية','Could not read that photo, try another')))};img.src=url});
const photoInput=()=>el('input',{type:'file',accept:'image/*',className:'photo'});
const saveAvatar=async(id,avatar)=>{await q(db.from('profiles').update({avatar}).eq('id',id));if(me&&me.id===id)me.avatar=avatar};
function photoCard(){const f=photoInput();f.onchange=async()=>{if(!f.files[0])return;try{await saveAvatar(me.id,await shrink(f.files[0]));await go(view)}catch(x){alert(x.message||x)}};
  const c=card(el('div',{className:'center'},face({...me}),el('label',{},me.avatar?L('غيّر صورتك','Change your photo'):L('ضيف صورتك (اختياري)','Add your photo (optional)'),f),me.avatar&&btn(L('شيل الصورة','Remove photo'),async()=>{await saveAvatar(me.id,null);await go(view)},'ghost')));
  c.querySelector('.av').classList.add('big');return c}

/* ---------- sign in ---------- */
let providers;const enabled=()=>providers||(providers=fetch(CFG.url+'/auth/v1/settings',{headers:{apikey:CFG.key}}).then(r=>r.json()).then(j=>j.external||{}).catch(()=>({})));
login=function(up){
  const n=el('input',{placeholder:'اسمك بالكامل'}),e=el('input',{type:'email',name:'email',autocomplete:'username',placeholder:'Email',dir:'ltr'}),p=el('input',{type:'password',name:'password',autocomplete:up?'new-password':'current-password',placeholder:up?'Password (8 حروف على الأقل)':'Password',dir:'ltr'}),f=photoInput();
  const social=el('div');
  e.name='email';e.autocomplete='username';p.name='password';p.autocomplete=up?'new-password':'current-password';
  const keep=el('input',{type:'checkbox'});keep.checked=true;
  const keepRow=el('label',{style:'display:block'},keep,L(' خليني متسجل','  Keep me logged in'));
  const remember=()=>{try{localStorage.setItem('remember',keep.checked?'1':'0')}catch(x){}};
  show(card(el('h2',{},up?'حساب جديد':'دخول'),social,up&&n,e,p,keepRow,up&&el('label',{},L('صورتك (اختياري)','Your photo (optional)'),f),btn(up?'سجّل':'دخول',async()=>{const email=e.value.trim(),password=p.value;
    let avatar=null;
    if(up){if(!n.value.trim())throw Error('اكتب اسمك');if(password.length<8)throw Error('الـ password لازم 8 حروف على الأقل');
      if(f.files[0])avatar=await shrink(f.files[0]);
      const d=await q(db.functions.invoke('signup',{body:{name:n.value.trim(),email,password},headers:{Authorization:'Bearer '+CFG.anon}}));
      if(d.error)throw Error(d.error)}
    remember();
    const s=await q(db.auth.signInWithPassword({email,password}));
    if(avatar)await saveAvatar(s.user.id,avatar).catch(()=>{});
    await boot()}),
    btn(up?'عندي حساب':'حساب جديد (Sign up)',async()=>login(!up),'ghost')));
  enabled().then(x=>{for(const[id,label,cls]of[['google','Google','social'],['apple','Apple','social apple']])if(x[id])
    social.append(btn(L('الدخول بـ ','Continue with ')+label,async()=>{await q(db.auth.signInWithOAuth({provider:id,options:{redirectTo:location.origin+location.pathname}}))},cls))})};

const oldHome=home;home=async()=>{await oldHome();if(!admin())app.prepend(photoCard())};
const oldSettings=window.settingsCard;settingsCard=()=>{const c=oldSettings();if(admin())c.append(photoCard());return c};
const oldProfile=profile;profile=async id=>{await oldProfile(id);const p=await q(db.from('profiles').select('name,avatar').eq('id',id).single()),a=face(p);a.classList.add('big');app.querySelector('.card')?.prepend(a)};
if(!me&&app.querySelector('input[type=password]'))login();
})();
