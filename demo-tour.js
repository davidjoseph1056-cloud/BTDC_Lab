(()=>{
const css=document.createElement('style');css.textContent=`#tour{position:fixed;left:8px;right:8px;bottom:8px;z-index:100;background:#fff;color:#10192a;border-radius:16px;padding:10px 12px;box-shadow:0 6px 30px #000a;max-width:520px;margin:auto;direction:rtl;text-align:center}
#tour b{display:block;font-size:16px}#tour span{font-size:13px}#tour button{margin:4px;padding:5px 12px;font-size:14px;border-color:#10192a;background:#10192a;color:#fff}body{padding-bottom:170px}#menu{bottom:175px}.party{padding-bottom:180px}`;document.head.append(css);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const $=s=>document.querySelector(s);
const clean=()=>{document.querySelectorAll('.party,.sheet,#side,#menu,#nav').forEach(e=>e.remove());document.body.classList.remove('adm','vfull')};
const as=async(id,f)=>{clean();me=demo.as(id);if(me)me.email='demo@btdc.example';await go(f||home);await wait(150)};
const to=(sel,text)=>{const e=[...document.querySelectorAll(sel)].find(x=>!text||x.textContent.includes(text));e?.scrollIntoView({behavior:'smooth',block:'start'})};
const c1=()=>demo.data.cases[0];
const steps=[
 ['شاشة الدخول','الطالب بيكتب إيميله وباسورده مرة واحدة، وفوق زرار التحميل المنور.',async()=>{clean();me=demo.as(null);login();await wait(100);$('#app input[type=email]').value='demo@btdc.example';$('#app input[type=password]').value='demo1234'}],
 ['الرئيسية','صورته، ونقطه، وشريط الهدية، والمطلوب منه بميعاده.',()=>as('s1')],
 ['فتح لقب جديد 🎉','الخط بيجري من آخر مكان وقف عنده لحد اللقب الجديد.',async()=>{celebrate(150,540,2000)}],
 ['فيديوهات الموديول','Horizontal و Vertical، واسم الطالب ماشي على الفيديو. دوس «جرّب بنفسك» وشغّله.',async()=>{await as('s1');document.querySelectorAll('#nav button').forEach(b=>b.textContent.includes('الفيديوهات')&&b.click());await wait(500);[...document.querySelectorAll('#app button')].find(b=>b.textContent.includes('شغّل'))?.click();await wait(300);to('#app .card','Horizontal')}],
 ['ترتيب المنافسة 🏆','المنصة، والألقاب، والشارات، وفاضله كام عشان يعدّي اللي قبله.',async()=>{await as('s1');[...document.querySelectorAll('#nav button')].find(b=>b.textContent.includes('الترتيب'))?.click();await wait(400);to('#app h3','المنافسة')}],
 ['الحالة والأسئلة','ملفات الحالة، والديدلاين، وسؤاله للدكتور.',()=>as('s1',()=>caseView(c1(),'s1'))],
 ['عرض 3D 🧊','بيلف الـ STL بصباعه من غير أي برنامج (شكل تجريبي).',async()=>{[...document.querySelectorAll('#app button')].find(b=>b.textContent.includes('3D'))?.click();await wait(1500);to('#app canvas')}],
 ['التسليم والـ checklist','زرار الإرسال ما يفتحش غير لما يعلّم على الأربعة.',async()=>{to('#app .card','checked');to('#app label','margins')}],
 ['التقييم','درجة كل بند، والمجموع، وتعليقك.',async()=>{to('#app .card','Occlusion')}],
 ['نقط القوة والضعف 📊','وتحتها صفحته الشخصية.',async()=>{await as('s1');to('#app .card','نقط القوة')}],
 ['Portfolio 📁','كل شغله المتقيّم، ويقدر يطبعه PDF.',async()=>{await as('s1');[...document.querySelectorAll('#nav button')].find(b=>b.textContent.includes('Portfolio'))?.click();await wait(400)}],
 ['الهدية الأخيرة 🎁','لما يوصل Exocad Legend العلبة تتفتح.',async()=>{celebrate(1400,2000,2000,demo.data.settings[0].prize)}],
 ['شاشتك إنت 👨‍⚕️','قايمة الطلبة، واللي مستني موافقة، واللي مستني تقييم. على الموبايل دوس «☰ الطلبة».',()=>as('adm')],
 ['تقييم طالب','تعليقات جاهزة بضغطة، ودرجات البنود، أو تطلب remake.',async()=>{await as('adm',()=>caseView(c1(),'s2'));to('#app textarea[placeholder*="comment"]');to('#app .card','Ahmed')||0;const i=$('#app input[type=number]');i?.scrollIntoView({block:'center'})}],
 ['فيديو الـ Portfolio 🎬','بيتعمل أوتوماتيك لكل طالب. دوس «جرّب بنفسك» وبعدين «اعمل الفيديو».',async()=>{await as('adm',()=>profile('s1'));to('#app .card','Portfolio')}],
 ['خلصت ✅','دوس عشان تعيد من الأول.',()=>as('s1')]];
let i=0,free=false,busy=false;
const title=document.createElement('b'),text=document.createElement('span'),bar=document.createElement('div');bar.id='tour';
const button=(t,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;bar.append(b);return b};
bar.append(title,text,document.createElement('br'));
const show=async n=>{if(busy)return;busy=true;i=(n+steps.length)%steps.length;const[t,d,run]=steps[i];title.textContent=`${i+1}/${steps.length} · ${t}`;text.textContent=d;try{await run()}catch(e){console.log(e)}await wait(250);busy=false};
button('◀ السابق',()=>show(i-1));
const mode=button('✋ جرّب بنفسك',()=>{free=!free;mode.textContent=free?'▶ كمّل الجولة':'✋ جرّب بنفسك'});
button('التالي ▶',()=>show(i+1));
document.body.append(bar);
window.alert=m=>{text.textContent=m};
/* in tour mode a tap anywhere outside the bar shows the next feature */
addEventListener('click',e=>{if(free||!e.isTrusted||bar.contains(e.target))return;e.preventDefault();e.stopPropagation();show(i+1)},true);
setTimeout(()=>show(0),400);
})();
