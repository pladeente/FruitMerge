# Slime Mould: wiring notes for Claude Code (18 Dec 2026, redone to the Kraken's standard)

Nothing here is in the repo yet. Copy `slime-mould.js` and `slime-mould-scene.js` into `art/bosses/` in the repo, then wire them in as below. Line numbers are from the copy of main read on 18 Dec 2026. These files are final for the map work.

## Files
- `slime-mould.js`: the boss's own rasteriser, built like `kraken.js`. Exposes `SMK` (grid, clear, box, stump, blob, thread, fan, outline, paint, palettes). Every frame the stump, blob and threads are stamped as materials and shades into cell grids, outlined, then painted at one pixel a cell. No cached poses, no squash, split or rotate.
- `slime-mould-scene.js`: the scene. Adds `ARENA.B_slime` (a dank pine forest at night with a sickly moon), `FXBD.slime=3.6`, `FXS.B_slime` and `window.slimeMove` (unchanged from the first version). Loads after fx.js and slime-mould.js, and returns early if either is missing.
- `slime-mould-viewer.html`: stand-alone preview on the Kraken's harness (412 x 687 game canvas with the normal boss zoom). Not part of the game.
- `slime-mould-screens.png`: the screenshot sheet.

## Layers (important)
- `bg0`: the cached forest (moon, pines, mist, the dead tree with the branch it walks in along, a pine trunk on the right, glowing mushrooms), then the mushroom pulse, fireflies and the owl. bg0 sits in the arena's 15 fps cache, which is fine for these.
- `back` (after drawJar, 60 fps): slime veins on the jar glass (cached, grown in 24 steps), the stump, then drips, spores and dried flakes.
- `front`: the blob or blobs and the thread from its hand to the blob.
- `top`: the thread from its crown to the score bar's fill end and the mould crust there. It converts the bar's screen box to world space with `g.sw`, as The Leech does.
- Do not move the stump into `bg`: the arena cache would drop it to 15 fps and it would look choppy.

## Stepped animation (pixel-art look, 18 Dec round 10)
- The stump is drawn on its own frame clock: 10 fps (12 in phase 2). `render()` redraws it only when `Math.floor(t*FPS)` changes or the layout changes, and holds the last drawing between steps, like the Mirror, Twins and Leech sprites. Drawing it every 60 fps frame from smooth curves made the whole outline crawl and read as a 3D render.
- `snap(o)` rounds every pose value to a few drawn steps: bob and sink to whole cells, lean to a few angles, eyes and lids to halves, mouth and mould level to thirds and twelfths, arms and legs to whole cells.
- Walk-in: 4 drawn frames per stride (left foot up, passing, right foot up, wide), stepped. Turn: 4 drawn steps from side to front. Blink: half, shut, half. No idle arm sway.
- The blob moves on whole cells with its size in half-cell steps and its wobble at 10 fps. Threads, drips, spores and fireflies stay smooth at 60 fps, as the Leech's thread is.
- Keep this when wiring: the stump lives in `back`, but its pixels only change on the frame clock.
- The eyes always sit in front of the left shoulder and arm: `stump()` saves the eye cells before it draws the left arm and puts them back after. Before this, the shoulder clipped the left eye in many frames (counted in every mode).

## Behaviour
- Walk-in (0 to 2.3 s): off the dead branch on the left along the rim to its spot (`fxRX('B_slime',.8,150,g)`), feet set by distance walked so they never slide, then it turns to face you (2.15 to 2.75 s). The threads shoot out after it arrives.
- Eyes and lean follow the held fruit (`hx`, `hy`). It blinks at random.
- Mould on its body follows `pg` (score / target), and bursts over it in phase 2. Jar veins grow with it.
- Steal (`fx.ev('slime',...)`): the left hand lunges for the thread and yanks it to its mouth, a glob runs up the thread, it chomps with a greedy squint. Fireflies scatter, the owl goes wide-eyed.
- Phase 2: roar with arms up, jar shake at 0.3 s, a spore burst, red eyes, claws half raised after. The owl flies off and the fireflies leave.
- Defeat (3.6 s): a gasp, the hand thread snaps in the middle, the mould dries to tan and flakes off, its eyes go out, it sinks behind the rim. The bar crust fades.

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

## What I checked (headless node canvas, the viewer's own code, 412 x 687 with the normal boss zoom)
- Every mode rendered and checked at 2x to 4x, and the walk-in turn and the steal at 30 frames a second. Both arms stay drawn through the turn.
- Scene cost per frame (tick + arena + back + front + top, 900 frames, same jar and zoom, after the stepped rework): Slime Mould median 3.5 ms (phase 2: 3.6), p95 5.4 (4.9). The Leech in the same run: median 4.4 ms (5.7), p95 6.8 (8.0).
- Side by side at 10 fps with the Mirror, Twins and Leech: the stump now holds still between steps like their sprites. Pixels changed per 30 fps frame in the sky band, idle: Slime Mould median 192, Twins 298, Mirror 768, Leech 2816.

## Not checked
- The real game at 412x839, 2x, after the zoom settles. Size and placement under the real zoom need a look. BSKY .7 is assumed; give it a BSKYB entry if the crown thread crowds the HUD.
- fxlab cards were not run. Add a Slime Mould card there.
