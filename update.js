/* Installed apps stay up to date: compare the published files on every return and reload when they changed. */
(()=>{let base=null,last=0,running=false;
const get=u=>fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(r.status);return r.text()});
const stamp=async()=>{const html=await get('./index.html'),files=[...html.matchAll(/(?:src|href)="([\w-]+\.(?:js|css))(?:\?[^"]*)?"/g)].map(m=>'./'+m[1]);
  return[html,...await Promise.all(files.map(get))].join('\n')};
/* never interrupt a video, a voice recording or a half-filled form */
const busy=()=>!!document.querySelector('.vwrap')||[...document.querySelectorAll('audio')].some(a=>!a.paused)||!!document.querySelector('button:disabled')||[...document.querySelectorAll('button')].some(b=>b.textContent.startsWith('⏹'))||
  [...document.querySelectorAll('textarea,input:not([type=range]):not([type=checkbox]):not([type=password]):not([type=email])')].some(i=>i.value!==i.defaultValue);
async function check(){if(running||document.hidden||Date.now()-last<30000)return;running=true;last=Date.now();
  try{const now=await stamp();if(base===null)base=now;else if(now!==base&&!busy())location.reload()}catch(e){}running=false}
document.addEventListener('visibilitychange',check);window.addEventListener('pageshow',check);window.addEventListener('online',check);setInterval(check,180000);check();
window.checkUpdate=()=>{last=0;return check()};
})();
