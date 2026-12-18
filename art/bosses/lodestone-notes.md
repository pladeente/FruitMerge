# The Lodestone: wiring notes for Claude Code (18 Dec 2026)

Nothing here is in the repo yet. Copy the two .js files into `art/bosses/` in the repo, then wire them in as below. Line numbers are from the copy of main read on 18 Dec 2026.

## Who he is
A bratty little show-off: a pebble imp who surfs a horseshoe magnet. He drops out of the sky onto the jar ("WHEEE!", "CLANG!", the jar shakes), then gloats ("TA-DA!"). Between pulls he zips about, ollies, points, snickers and blows raspberries. Before a pull he zips to that side grinning ("HEHE..."). During a pull he strains with the magnet overhead. After it he blows a raspberry ("PFFT!"). A big merge during or just after a pull sets off a stomping tantrum ("GRR!", "NO FAIR!", "HMPH!") with steam. Phase 2 he heats up red-hot, cracks glow, he laughs ("HEH HEH") and starts faking sides ("PSYCH!"). Beaten, he says "UH OH", the board flips, he is flung off with "WAAAAH!" and the magnet clatters onto the rim.
The Mirror laughs at you. He shows off at you and sulks when you beat his pull.

The yard has its own character: Old Rusty, a junk car on a heap at the right edge. Its headlight eyes watch him and blink. It grimaces and rattles during pulls, smirks at his tantrum, flashes hazard lights in phase 2, and closes its eyes with a relieved smile when he's beaten. A crane magnet swings toward each pull, a NO MAGNETS sign swings, and loose junk slides across with a clank.

## Files
- `lodestone.js`: the sprite builder. Exposes `LDS` with `imp(o)`, `flip(map)`, `FRAMES` (27 named poses), `C` (palette), `ARMS`, `LEGS`. Pure cell maps, no drawing. Every pose is 36 to 42 cells tall.
- `lodestone-scene.js`: the scene. Adds `ARENA.B_lode` (scrapyard at dusk), `FXS.B_lode` (tick, ev, bg, back, front, top) and `window.lodePullG`. Loads after fx.js and lodestone.js, and returns early if either is missing.
- `lodestone-viewer.html`: stand-alone preview, same harness as fxlab. Not part of the game.

## index.html (and fxlab.html)
After `<script src="fx.js"></script>` (index.html line 39) add:
```
<script src="art/bosses/lodestone.js"></script>
<script src="art/bosses/lodestone-scene.js"></script>
```
Add both to the sw.js cache list and bump CACHE.

## rogue.js (BOSS table, near `mirror` at line 456)
```
lode:{n:'The Lodestone',d:'Every 5 drops he pulls the whole jar toward one wall for 3 seconds.',d2:'He pulls every 3 drops, harder, and sometimes fakes the side.',min:4},
```
`min` is a guess. Tune it.

## engine.js
1. State, with the other per-jar resets: `lpT=0;lpD=0;lwT=0;lwD=0;lpE=0;`
   (lpT pull time left, lpD pull side -1/1, lwT warning time left, lwD warned side, lpE time since the pull ended.)
2. Live state, next to `B_mirror` in fxLv (line 39 to 43):
```
B_lode:{p:!!B.lode,ph,done:!!done,on:jd>0,pull:lpT>0?lpD:0,warn:lwT>0?lwD:0,...hd},
```
`...hd` is the same held-fruit spread the other bosses use (it gives hx, hy, hr).
3. After each drop lands (where `jd++` runs, line 486), count to the next pull:
```
if(B.lode&&!done&&jd%(B.lode>1?3:5)===0){lwD=Math.random()<.5?-1:1;let fk=0;if(B.lode>1&&Math.random()<.35){fk=1;lwD=-lwD;}lwT=.6;if(fx)fx.ev('lwarn',{dir:fk?-lwD:lwD,feint:fk});}
```
With a feint, the event's dir is the side he zips to first and lwD is the side he really pulls. The scene already flips it.
4. In bossTick(dt) (line 176):
```
if(lwT>0){lwT-=dt;if(lwT<=0){lpD=lwD;lpT=3;if(fx)fx.ev('lpull',{dir:lpD,dur:3});}}
if(lpT>0){lpT-=dt;if(lpT<=0){lpE=0;if(fx)fx.ev('lend',{});}}else lpE+=dt;
if(done&&lpT>0){lpT=0;if(fx)fx.ev('lend',{});}
```
5. The pull itself, in the physics step next to normal gravity (line 528, `f.vy+=1100*K*h*...`):
```
if(lpT>0&&!f.anch&&!f.stuck)f.vx+=1100*K*h*lodePullG({K,ph})*lpD;
```
Wake landed fruit so they slide (`f.landed=0`) when the pull starts. lodePullG gives 0.55 of normal gravity in phase 1 and 0.75 in phase 2.
6. The tantrum, right after `p=Math.ceil(r.p*xm);` (line 552):
```
if(B.lode&&m.l>=6&&(lpT>0||lpE<1)&&fx)fx.ev('lbig',{x:m.x,y:m.y});
```
7. Countdown badge, in bossR() (line 320):
```
if(B.lode)t.push(['Pull',dIn(B.lode>1?3:5)]);
```
8. Jar shake: the scene calls `A.shakeJar` itself on the landing, during pulls, on tantrum stomps and at the phase 2 change. Nothing needed in the engine.
9. The defeat runs 2.6 s, so no FXBD entry is needed.

## What I checked (headless, node canvas, 412x839, P=4)
- Contact sheets of all 27 poses at 6x, three passes. The pose sheet is `lodestone-sheet.png` and the screenshot sheet is `lodestone-screens.png`.
- Intro, idle, pull, tantrum, phase 2 and defeat sequences rendered frame by frame and inspected, plus 2x crops of the pull, tantrum, raspberry and point poses.
- Every pose is drawn as its own cell map. The tumble in the defeat turns the figure by rotating its geometry before it is turned into cells, so it is still drawn per cell, not a rotated sprite. Tell me if you'd rather have hand-drawn tumble frames.
- Scene cost per frame (tick + arena + back + front + top) over 900 frames on the same jar:
  The Lodestone median 3.4 ms (phase 2: 3.7), p95 4.4 (4.4).
  The Mirror median 2.6 ms (3.1), p95 3.3 (3.6).
  The Leech median 4.7 ms (5.6), p95 5.7 (6.8).
- Poses are cached cell maps. At most one new pose builds per frame (0.5 to 1.7 ms each here), the rest wait for idle time.

## Not checked
- The real game at 412x839, 2x, after the zoom settles. No browser could run here, so his size, the landing spot on the rim and the yard's side strips under the real zoom still need a look. BSKY .7 is assumed. Give him a BSKYB entry if his hair gets close to the HUD at the top of his hop.
- The physics of the pull. The numbers above are a starting point and the viewer's slide is a simulation. Check a full jar doesn't pile up through the wall at 0.75.
- fxlab cards were not run. Add a Lodestone card there.
- Speech bubbles used a fallback font in the headless check. Check the real font fits.
