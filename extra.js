(()=>{
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const lang=get('lang')||'ar',en=lang==='en';
document.documentElement.lang=lang;document.documentElement.dir=en?'ltr':'rtl';
// remember me
const pick=()=>get('remember')==='0'?sessionStorage:localStorage;
if(window.supabase){const make=window.supabase.createClient;window.supabase={...window.supabase,createClient:(u,k)=>make(u,k,{auth:{persistSession:true,autoRefreshToken:true,storage:{
  getItem:n=>pick().getItem(n),setItem:(n,v)=>pick().setItem(n,v),removeItem:n=>{localStorage.removeItem(n);sessionStorage.removeItem(n)}}}})}}
const D={'بيحمّل…':'Loading…','تحميل':'Download','عرض':'View','أكبر من':'is larger than','مستني التقييم':'Waiting for grading','مطلوب remake':'Remake requested','اتقيّم':'Graded','الأسئلة':'Questions','المجموع':'Total','نقطة':'points','من ':'out of ','comment للطالب':'Comment for the student','اكتب كل الدرجات في الحدود':'Enter every score within its limit','احفظ التقييم':'Save grade','اعتمد':'Approve','اطلب remake':'Ask for remake','ردك':'Your reply','اسأل الدكتور قبل ما تصمم':'Ask the doctor before you design','ابعت للدكتور':'Send to doctor','ابعت':'Send','رجوع':'Back','ملاحظاتك للدكتور':'Your notes to the doctor','سلّم الـ design':'Submit your design','لازم ملف HTML وملف STL على الأقل':'Add at least one HTML and one STL file','لسه مفيش حالات':'No cases yet','لسه ماتسلمتش':'Not submitted yet','افتح العلبة!':'Open your box!','افتح':'Open','اسم الحالة':'Case name','أهلاً':'Welcome','فيه مفاجأة مستنياك':'A surprise is waiting','ارفع extra case':'Upload an extra case','اكتب اسم الحالة وارفع ملف HTML':'Add a case name and an HTML file','كل الطلبة':'All students','غيّر الاسم':'Change name','عنوان الحالة':'Case title','تفاصيل وملاحظات الحالة':'Case details and notes','مستنيين موافقتك':'Waiting for your approval','وافق':'Approve','الطلبة':'Students','مستني تقييم':'to grade','البروفايل':'Profile','ارفع حالة جديدة':'Upload a new case','الحالة دي محتاجة يسأل أسئلة':'This case needs questions','انشر للطلبة':'Publish to students','اكتب عنوان':'Add a title','إعدادات الجايزة والإشعارات':'Prize and notifications','النقط المطلوبة':'Points needed','رسالة الجايزة':'Prize message','احفظ':'Save','حسابي':'My account','عشان تجيلك الإشعارات: اضغط Start على بوت الكورس، واكتب رقم الـ ID بتاعك هنا.':'For notifications: press Start on the course bot and enter your ID here.','اتحفظ':'Saved','خروج':'Log out','اسمك بالكامل':'Full name','حساب جديد':'New account','دخول':'Log in','Password (8 حروف على الأقل)':'Password (at least 8 characters)','سجّل':'Sign up','اكتب اسمك':'Enter your name','الـ password لازم 8 حروف على الأقل':'Password needs at least 8 characters','عندي حساب':'I have an account','حسابك اتعمل':'Your account is ready','مستني موافقة الدكتور.':'Waiting for the doctor to approve.','حدّث':'Refresh','حصلت مشكلة':'Something went wrong','اكتب الاسم والإيميل و password من 8 حروف':'Enter name, email and an 8+ character password'};
const keys=Object.keys(D).sort((a,b)=>b.length-a.length);
const tr=s=>en&&s?keys.reduce((x,k)=>x.split(k).join(D[k]),s):s;
const al=window.alert;window.alert=m=>al(tr(String(m)));
const apply=()=>{
  if(en){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentElement.closest('.pre,script,style'))continue;const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}
    document.querySelectorAll('[placeholder]').forEach(e=>{const v=tr(e.placeholder);if(v!==e.placeholder)e.placeholder=v})}
  document.querySelectorAll('input[type=file]').forEach(e=>e.removeAttribute('accept'));
  const pw=document.querySelector('#app input[type=password]'),mail=document.querySelector('#app input[type=email]');
  if(pw&&mail&&!document.getElementById('rem')){const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.id='rem';c.checked=get('remember')!=='0';c.onchange=()=>set('remember',c.checked?'1':'0');l.append(c,en?' Keep me logged in':' خليني متسجل');pw.after(l)}
};
addEventListener('DOMContentLoaded',()=>{
  const bar=document.createElement('div');bar.className='top';
  const b=(t,f)=>{const e=document.createElement('button');e.type='button';e.className='ghost';e.textContent=t;e.onclick=f;bar.append(e);return e};
  b(en?'عربي':'English',()=>{set('lang',en?'ar':'en');location.reload()});
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  if(location.protocol.startsWith('http')&&!standalone){let ev;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e});
    b(en?'📲 Install app':'📲 نزّل التطبيق',()=>{if(ev)ev.prompt();else al(/iphone|ipad/i.test(navigator.userAgent)?(en?'In Safari: tap Share, then Add to Home Screen':'من Safari: دوس Share وبعدين Add to Home Screen'):(en?'Browser menu, then Add to Home screen':'من قائمة المتصفح دوس Add to Home screen'))});
    navigator.serviceWorker?.register('sw.js').catch(()=>{})}
  document.querySelector('main').prepend(bar);
  for(const[i,x]of['🦷','✨','👑','🦷','⭐','🎁'].entries()){const s=document.createElement('span');s.className='float';s.textContent=x;s.style.cssText=`left:${(i*17+4)%92}%;animation-delay:-${i*4}s;animation-duration:${18+i*3}s`;document.body.append(s)}
  new MutationObserver(apply).observe(document.body,{childList:true,subtree:true,characterData:true});apply()});
})();
