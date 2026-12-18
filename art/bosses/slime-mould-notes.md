# Slime Mould: wiring notes for Claude Code (18 Dec 2026)

Nothing here is in the repo yet. Copy the three files into `art/bosses/` in the repo, then wire them in as below. Line numbers are from the copy of main read on 18 Dec 2026.

## Files
- `slime-mould.js`: the sprite builder. Exposes `SMM` with `pal`, `stump(o)`, `blob(R,f,dry)`, `tendril(...)`, `crust(lv,f)` and `FRAMES`. Pure cell maps, no drawing.
- `slime-mould-scene.js`: the scene. Adds `ARENA.B_slime` (pine forest at dusk, spores, slime veins on the jar), `FXBD.slime=3.6`, `FXS.B_slime` (tick, ev, bg, back, front, top) and `window.slimeMove`. Loads after fx.js and slime-mould.js, and returns early if either is missing.
- `slime-mould-viewer.html`: stand-alone preview, same harness as fxlab. Not part of the game.

## index.html (and fxlab.html)
After `<script src="fx.js"></script>` (index.html line 39) add:
```
<script src="art/bosses/slime-mould.js"></script>
<script src="art/bosses/slime-mould-scene.js"></script>
```
Add both to the sw.js cache list and bump CACHE.

## rogue.js (BOSS table, next to `vamp` at line 478)
```
slime:{n:'Slime Mould',d:'A slime mould blob crawls over your fruit toward the biggest cluster after every drop. Merges under it score half.',d2:'It splits into two blobs and crawls twice as far.',min:5,q:.7},
```
`min` and `q` copied from The Leech as a starting point. Tune them.

## engine.js
1. State, with the other per-jar resets (near `vdr=0;done=0;`): `slb=[];sls=0;`
2. Live state, next to `B_vamp` in fxLv (line 43):
```
B_slime:{p:!!B.slime,ph,done:!!done,on:jd>0,pg:J?Math.min(1,js/J.quota):0,st:J?sls/J.quota:0,bl:slb,hb:[J&&J.boss?54:14,26,W-104-(J&&J.boss?54:14),20],...hd},
```
3. After each drop lands (where `jd++` runs), move the blob:
```
if(B.slime)slb=slimeMove(live fruit as {x,y,r,l},slb,{K,ph,pg:Math.min(1,js/J.quota),L,R,top:line,bot});
```
4. The rule, right after `p=Math.ceil(r.p*xm);` (line 552):
```
if(B.slime&&slb.some(b=>Math.hypot(m.x-b.x,m.y-b.y)<b.r)){const hh=Math.floor(p/2);p-=hh;sls+=hh;if(fx)fx.ev('slime',{x:m.x,y:m.y,r:rad(m.l),h:hh});}
```
5. Phase 2 needs nothing extra: `slimeMove` reads `ph` and splits the blob and doubles its step.
6. The defeat runs 3.6 s, so FXBD.slime is set in the scene file. Check the engine reads FXBD by the boss key `slime`.

## What I checked (headless, node canvas, 412x839, P=4)
- Contact sheets of every mode at 2x. The screenshot sheet is `slime-mould-screens.png`.
- Scene cost per frame (tick + arena + back + front + top) over 900 frames on the same jar: Slime Mould median 3.1 ms (phase 2: 3.7), p95 4.0 (4.6). The Leech: median 4.9 ms (5.7), p95 6.0 (7.4).
- Stump poses are cell maps built once and cached. A new pose builds in requestIdleCallback while the last drawn pose stays on screen, so no frame waits on a build. A build takes about 6 to 9 ms on this machine.

## Not checked
- The real game at 412x839, 2x, after the zoom settles. No browser could run here, so the size and placement under the real zoom still need a look. BSKY .7 is assumed. Give it a BSKYB entry if the crown gets close to the HUD.
- fxlab cards were not run. Add a Slime Mould card there.
- On a slow phone a pose build in idle time could take 20 ms or more. If the stump looks a frame late on a pose change, prebuild the idle cycle when the scene starts.
