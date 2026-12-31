/* custom dental level icons, drawn for BTDC Lab */
(()=>{
const wrap=(body)=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'+body+'</svg>');
const ink='stroke="#7a5a24" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"';
const defs='<defs><linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e8d6ac"/></linearGradient></defs>';
/* 3-unit bridge: three crowns joined */
const crown=x=>`<path d="M${x} 22c2-5 6-4 9-1 3-3 7-4 9 1 2 6 0 14-2 20-1 3-4 3-7 3s-6 0-7-3c-2-6-4-14-2-20z" fill="url(#t)" ${ink}/><path d="M${x+4} 26q5 4 10 0" fill="none" stroke="#b99a5e" stroke-width="1.4"/>`;
const bridge=wrap(defs+crown(2)+crown(23)+crown(44)+`<path d="M19 28h6v8h-6zM40 28h6v8h-6z" fill="#efe0ba" ${ink}/>`);
/* prepared tooth: tapered stump, chamfer margin, roots */
const prep=wrap(defs+`<path d="M15 38c0 8 2 22 8 23 4 0 4-12 9-12s5 12 9 12c6-1 8-15 8-23z" fill="#d9bd85" ${ink}/><path d="M21 33l3-21c1-5 5-4 8-2 3-2 7-3 8 2l3 21z" fill="url(#t)" ${ink}/><path d="M13 36c2-4 6-3 8-3h22c2 0 6-1 8 3 0 3-4 4-7 4H20c-3 0-7-1-7-4z" fill="url(#t)" ${ink}/><path d="M15 36.5q17 4 34 0" fill="none" stroke="#e0483e" stroke-width="2.6" stroke-linecap="round"/>`);
/* smile */
const smile=wrap(`<path d="M3 27c9-3 17-10 29-4 12-6 20 1 29 4-7 17-17 24-29 24S10 44 3 27z" fill="#d9556a" stroke="#8e2638" stroke-width="2" stroke-linejoin="round"/><path d="M9 29c8 1 15-1 23-1s15 2 23 1c-6 11-13 15-23 15S15 40 9 29z" fill="#fff"/><path d="M16 30v9M24 29v14M32 28v16M40 29v14M48 30v9" stroke="#c9c2b4" stroke-width="1.3"/><path d="M10 36q22 7 44 0" fill="none" stroke="#c9c2b4" stroke-width="1.3"/><path d="M50 8l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#ffe2a1"/>`);
const ICONS={'🌉':[bridge,'3-unit bridge'],'💎':[prep,'Prepared tooth'],'🎨':[smile,'Smile']},RE=/(🌉|💎|🎨)/u;
const css=document.createElement('style');css.textContent='.lic{width:1.6em;height:1.6em;vertical-align:-.45em;display:inline-block}.node i .lic{width:40px;height:40px}.step .lic{width:34px;height:34px}.title .lic{width:56px;height:56px;vertical-align:middle}';document.head.append(css);
const fix=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),list=[];let n=root.nodeType===3?root:w.nextNode();
  while(n){if(RE.test(n.nodeValue)&&n.parentElement&&!n.parentElement.closest('.pre,textarea,option,script,style'))list.push(n);n=w.nextNode()}
  for(const t of list)t.replaceWith(...t.nodeValue.split(RE).filter(Boolean).map(s=>{if(!ICONS[s])return document.createTextNode(s);const i=document.createElement('img');i.className='lic';i.src=ICONS[s][0];i.alt=ICONS[s][1];return i}))};
new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData'){if(m.target.isConnected)fix(m.target)}else for(const n of m.addedNodes)if(n.isConnected)fix(n)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
fix(document.body);
})();
