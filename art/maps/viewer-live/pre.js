/* before the game's scripts: hold off their own animation loop and timers, keep storage working in a sandbox, and note any load error */
window.__raf=window.requestAnimationFrame.bind(window);window.__si=window.setInterval.bind(window);
window.requestAnimationFrame=()=>0;window.setInterval=()=>0;
try{localStorage.getItem('x');}catch(e){const m={},st={getItem:k=>k in m?m[k]:null,setItem:(k,v)=>{m[k]=String(v);},removeItem:k=>{delete m[k];},clear(){},key:()=>null,length:0};try{Object.defineProperty(window,'localStorage',{value:st,configurable:true});}catch(_){}}
window.__err=[];window.addEventListener('error',e=>{window.__err.push(((e.filename||'').split('/').pop()||'page')+': '+e.message);});
