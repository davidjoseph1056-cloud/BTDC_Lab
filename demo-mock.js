/* DEMO ONLY: invented data, nothing is sent to the real database */
window.CFG={url:'about:blank',key:'demo',anon:'demo'};
(()=>{
const day=n=>new Date(Date.now()+n*864e5).toISOString();
const face=(c,t)=>{const x=document.createElement('canvas');x.width=x.height=192;const g=x.getContext('2d');g.fillStyle=c;g.fillRect(0,0,192,192);g.font='100px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,96,104);return x.toDataURL('image/jpeg')};
const shot=(label)=>{const x=document.createElement('canvas');x.width=640;x.height=400;const g=x.getContext('2d');g.fillStyle='#24344d';g.fillRect(0,0,640,400);g.fillStyle='#e8d9b5';for(const cx of[215,425]){g.beginPath();g.ellipse(cx,230,103,125,0,0,7);g.fill()}g.fillStyle='#fff';g.font='34px sans-serif';g.textAlign='center';g.fillText(label+' (demo)',320,55);return x.toDataURL('image/png')};
const f=(name,size=2400000)=>({name,path:'demo/'+name,size});
const sc={occlusion:9,contacts:8,margins:15,spee:9,wilson:8,placement:33};
const people=[['s1','Mona','#d99a9a','👩‍⚕️',540,5,false],['s2','Ahmed','#9fc5e8','🧑‍⚕️',620,6,true],['s3','Omar','#a8d5a2','👨‍⚕️',210,2,false],['s4','Sara','#e9bc67','👩‍⚕️',90,1,false]].map(([id,name,c,i,points,done,perfect])=>({id,name,role:'student',full_access:true,avatar:face(c,i),celebrated:points,points,done,perfect}));
const T={
 profiles:[...people,{id:'adm',name:'Dr. David (demo)',role:'admin',celebrated:0},{id:'s5',name:'Youssef',role:'pending'}],
 cases:[{id:'c1',module:'1A',title:'Upper first molar crown',notes:'Vertical preparation. Design a full contour crown and check the contacts.',needs_q:true,deadline:day(3),files:[f('case01-upper.stl'),f('case01-lower.stl')],created_at:day(-9)},
  {id:'c2',module:'1B',title:'Central incisor crown',notes:'Match the contralateral tooth.',needs_q:false,deadline:day(6),files:[f('case02-prep.stl')],created_at:day(-5)}],
 submissions:[{id:'u1',case_id:'c1',student:'s1',title:'',note:'Please check the distal contact.',files:[f('design.html',180000),f('crown.stl'),f('mesial-contact.png'),f('distal-contact.png')],status:'graded',scores:sc,qscore:90,comment:'• شغل ممتاز 👏\n• خفف الـ contact',created_at:day(-2)},
  {id:'u2',case_id:'c1',student:'s2',title:'',note:'First try',files:[f('design.html',180000),f('crown.stl')],status:'pending',scores:{},qscore:null,comment:'',created_at:day(-1)}],
 messages:[{id:1,case_id:'c1',student:'s1',sender:'s1',body:'Should I keep a 1 mm cervical thickness?'},{id:2,case_id:'c1',student:'s1',sender:'adm',body:'Keep it thin and follow the margin line.'}],
 posts:[{id:'p1',kind:'video',module:'1A-H',title:'Horizontal preparation design',body:'',files:[f('demo.mp4')],created_at:day(-4)},{id:'p2',kind:'video',module:'1A-V',title:'Vertical preparation design',body:'',files:[f('demo.mp4')],created_at:day(-3)},
  {id:'p3',kind:'lesson',title:'Margin line checklist',body:'Five things to check before you export.',files:[],created_at:day(-2)},{id:'p4',kind:'news',title:'Friday session',body:'We start at 11:00. Bring your laptop.',files:[],created_at:day(-1)}],
 settings:[{id:1,goal:2000,prize:'You won a FREE ONLINE Single Crown on Implant module (one session)! 💻🎉'}]};
let uid=null;
const Q=t=>{let rows=()=>T[t]||[],tests=[],one=false,op=null;const o={
 select:()=>o,order:()=>o,eq:(k,v)=>(tests.push(x=>x[k]===v),o),single:()=>(one=true,o),
 insert:x=>(op=()=>T[t].push({id:'n'+Math.random(),created_at:day(0),status:'pending',scores:{},comment:'',files:[],note:'',title:'',student:uid,sender:uid,...x}),o),
 update:x=>(op=m=>m.forEach(r=>Object.assign(r,x)),o),delete:()=>(op=m=>m.forEach(r=>T[t].splice(T[t].indexOf(r),1)),o),
 then:(ok,no)=>{const m=rows().filter(r=>tests.every(f=>f(r)));if(op)op(m);const d=(one?m[0]:m);return Promise.resolve({data:d&&JSON.parse(JSON.stringify(d)),error:null}).then(ok,no)}};return o};
const pts=()=>people.find(p=>p.id===uid)?.points||0;
const RPC={board:()=>people.map(p=>({...p,pending:T.submissions.filter(s=>s.student===p.id&&s.status==='pending').length})),
 leaderboard:()=>[...people].sort((a,b)=>b.points-a.points),my_stats:()=>({points:pts(),goal:2000}),get_prize:()=>T.settings[0].prize,
 set_wrapped:()=>{},set_access:({u,v})=>{T.profiles.find(p=>p.id===u).full_access=v},approve:({u})=>{T.profiles.find(p=>p.id===u).role='student'}};
/* a tooth-like shape for the 3D viewer */
const stl=k=>{const P=(u,v)=>{const a=u*2*Math.PI,b=v*Math.PI,cusp=b<1.1?1+.14*Math.cos(4*a)*Math.sin(b*2):1,r=(5-(b>2?(b-2)*1.6:0))*cusp;return[r*Math.sin(b)*Math.cos(a)+k,4.5*Math.cos(b)*cusp,r*.85*Math.sin(b)*Math.sin(a)]};
 let s='solid t\n';const n=60,m=40,tri=(a,b,c)=>{s+='facet normal 0 0 0\nouter loop\n'+[a,b,c].map(p=>'vertex '+p.join(' ')).join('\n')+'\nendloop\nendfacet\n'};
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=P(i/n,j/m),b=P((i+1)/n,j/m),c=P((i+1)/n,(j+1)/m),d=P(i/n,(j+1)/m);tri(a,b,c);tri(a,c,d)}return new Blob([s+'endsolid t'])};
window.demo={as:id=>{uid=id;return id&&{...T.profiles.find(p=>p.id===id)}},data:T};
window.supabase={createClient:()=>({
 auth:{getSession:async()=>({data:{session:uid?{user:{id:uid,email:'demo@btdc.example'}}:null}}),signInWithPassword:async()=>(uid='s1',{data:{user:{id:'s1'}},error:null}),signOut:async()=>(uid=null,{}),signInWithOAuth:async()=>({})},
 from:Q,rpc:async(n,a)=>({data:RPC[n]?RPC[n](a):null,error:null}),
 storage:{from:()=>({createSignedUrl:async p=>({data:{signedUrl:p.endsWith('.png')?shot(p.includes('mesial')?'Mesial contact':'Distal contact'):p.endsWith('.mp4')?'demo.mp4':'#'},error:null}),upload:async()=>({data:{},error:null}),remove:async()=>({data:{},error:null}),
  download:async p=>({data:p.endsWith('.png')?await(await fetch(shot(p.includes('mesial')?'Mesial contact':'Distal contact'))).blob():p.endsWith('.html')?new Blob(['<h2 style="font-family:sans-serif">Demo design report</h2>']):stl(p.includes('lower')?11:0),error:null})})},
 functions:{invoke:async()=>({data:{},error:null})}})};
})();
