/* soft colour for each menu button, and phone/laptop sizing for the sidebar */
(()=>{
const C={'🏠':'#8fb8e8','🦷':'#8fb8e8','📤':'#e8b08a','📚':'#a8d5a2','📢':'#e3a3ad','⚙':'#b4bfd0','🔔':'#e9d07a','🏆':'#e9bc67','🎬':'#b9a8e6','📁':'#7fc8c2','📲':'#7fc8c2'};
const css=document.createElement('style');css.textContent=`
#side button[data-c],#nav button[data-c]{color:var(--c);border-color:color-mix(in srgb,var(--c) 55%,transparent);background:color-mix(in srgb,var(--c) 13%,#0b1728)}
#side button[data-c]:not(.ghost){background:color-mix(in srgb,var(--c) 30%,#0b1728);border-color:var(--c)}
#side h3{font-size:16px;margin:16px 4px 6px}
@media(max-width:800px){#side{width:min(260px,82vw);padding-top:calc(12px + env(safe-area-inset-top));padding-bottom:80px;font-size:16px}#side button{padding:10px 12px}}`;document.head.append(css);
const paint=()=>document.querySelectorAll('#side button:not([data-c]),#nav button:not([data-c])').forEach(b=>{const k=Object.keys(C).find(e=>b.textContent.trim().startsWith(e));if(k){b.dataset.c=k;b.style.setProperty('--c',C[k])}});
new MutationObserver(paint).observe(document.body,{childList:true,subtree:true});paint();
})();
