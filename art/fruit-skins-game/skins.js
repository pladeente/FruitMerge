/* Overripe: the seven fruit skins already in the game, redrawn. 22 Dec 2026 (art only, not wired in).
   The same seven entries as COS.fs in rogue.js: ids, names and awards as they are, so nobody loses a skin they have earned.
   New on each: im = its strip, laid out exactly like fruits.png (434x60, widths in ARW: 11 fruit, then the rock, the game's own, unchanged).
   r stays: goldSpr in draw.js reads COS.fs.gold.r to colour gold fruit in play. k stays on mono (film scratches) and spec (wisps), which skinFx in draw.js draws in the jar;
   eden's k:'leaf' is only used by skinBuild, so it goes. NOTES.md has the small change skinBuild needs. */
const FSG={
 silver:{n:'Silverware',im:'fruits-silver.png',r:['#2a2430','#8a8296','#d8d2e0','#ffffff']},
 mutant:{n:'Mutant',im:'fruits-mutant.png',r:['#0f2a12','#2f8a1f','#8fe04a','#efffc0']},
 gold:{n:'Solid Gold',im:'fruits-gold.png',r:['#3d2400','#b87400','#ffc61a','#fff8d0']},
 rot:{n:'Past It',im:'fruits-rot.png',r:['#241a12','#6b5230','#b59a62','#efe2b8']},
 mono:{n:'Black and White',im:'fruits-mono.png',r:['#16101f','#6b6572','#c9c3d4','#ffffff'],k:'film',a:1},
 eden:{n:'Eden',im:'fruits-eden.png',r:['#0f2a0c','#2f7a2a','#7fd35a','#f4ffd0']},
 spec:{n:'Spectral',im:'fruits-spec.png',r:['#1a1040','#5a6ab8','#b8d8ff','#ffffff'],k:'ghost',a:1}
};
