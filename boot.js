/* Overripe: startup: profile load, first menu, loop, splash. Loaded in order by index.html as plain scripts sharing one global scope (see CLAUDE.md, Files). */
PF.load();trkBase();lookSync();cosIcons();cuFire();tfFire();setBest();menu();pxStart();G.raf=requestAnimationFrame(loop);
/* the splash's end. The film (the full jar, load-film.js, v1.267.3) plays from index.html. It goes when the film is over and what the menus need is made (pxWarm works flat out behind it), at most 2.5 s after the film. Tap or key skips it once the menu is up. The last frame under reduced motion, none with ?dev */
if(SPL.on){SPL.end=()=>{if(!SPL.on)return;SPL.bar(1);SPL.on=0;SPL.e.classList.add('out');setTimeout(()=>SPL.e.remove(),300);};let pq=0;const f=()=>{const t=performance.now()-SPL.t0-SPL.len;if(pwQ){pq=Math.max(pq,pwQ.length);SPL.bar(Math.min(pxRdy()?1:.6+.38*(1-pwQ.length/(pq||1)),Math.max(.6,1+t/(SPL.len||1))));}if(SPL.skip||t>=0&&(pxRdy()||t>2500))SPL.end();else setTimeout(f,60);};f();}
setTimeout(()=>{snOld();snGo();},1500);/* scores still waiting to be sent (core.js) */
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(G.state==='menu')menu()});
