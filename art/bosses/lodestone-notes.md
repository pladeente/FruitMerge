# The Lodestone: wiring notes for Claude Code (18 Dec 2026)

Nothing here is in the repo yet. Copy the two .js files into `art/bosses/` in the repo, then wire them in as below. Line numbers are from the copy of main read on 18 Dec 2026.

## Who he is
A bratty little show-off: a pebble imp who surfs a horseshoe magnet. He drops out of the sky onto the jar ("WHEEE!", "CLANG!", the jar shakes), then gloats ("TA-DA!"). Between moves he zips about, ollies, points, snickers and blows raspberries. A big merge while one of his moves is on sets off a stomping tantrum ("GRR!", "NO FAIR!", "HMPH!").

## His rule (v2, 18 Dec): his own magnet game
Three moves in turn, one every 4 drops (every 3 in phase 2): STICKY, then FLIP, then SLAM, then round again. Each is telegraphed for 0.6 s first: he winds up with the magnet overhead and says what is coming ("ZAPPY ZAP...", "FLIPPY...", "UP I GO...").
- **STICKY:** he zaps 4 landed fruit (6 in phase 2) with jagged bolts from his magnet, never two of the same kind (so he never glues a merge together for you). They carry a red + charge: a red tint, a dashed red ring that turns, and a + badge. Charged fruit drag toward each other into a clump, whatever kind they are, and cannot merge while charged, so a knot of mixed fruit jams the pile. The charge stays on until FLIP.
- **FLIP:** he spins the magnet over his head and it turns blue. The charge jumps (blue bolts) onto the kind of fruit there is most of in the jar, up to 4 of them (6 in phase 2). They carry a blue - charge and shove every fruit near them away, so the fruit most likely to merge are split up for 2.5 s (3 s in phase 2), with rings bursting out of each one. The pile is thrown up and apart, toward the top line. Then the charge wears off ("PFFT!").
- **SLAM:** he lines up over the middle of the jar, leaps, and slams his magnet poles-down onto the rim (big jar shake, "STAY DOWN!"). The jar's floor turns to an iron plate, grey field lines run down into it, and every fruit in the jar is pinned for 4 s (5 s in phase 2), each with a padlock: pinned fruit do not move and do not merge. Fruit you drop during the pin land on top and merge with each other as usual. Then he lets go ("FINE...").
- Phase 2: red-hot, a move every 3 drops, six fruit charged, a stronger pull and a wider shove, a longer pin.
- The yard joins in: the crane magnet glows red, blue or yellow with his move, the loose junk drifts together on STICKY, scatters on FLIP and slams flat on SLAM, and Old Rusty grimaces at the flip and the slam.
The Mirror laughs at you. He shows off at you and sulks when you beat his tricks.

The yard has its own character: Old Rusty, a junk car on a heap at the right edge. Its headlight eyes watch him and blink. It grimaces and rattles through his flip and slam, smirks at his tantrum, flashes hazard lights in phase 2, and closes its eyes with a relieved smile when he's beaten. The crane magnet glows red, blue or yellow with his move, a NO MAGNETS sign swings, and loose junk drifts, scatters and clanks with each trick.

## Files
- `lodestone.js`: the sprite builder. Exposes `LDS` with `imp(o)`, `flip(map)`, `FRAMES` (34 named poses), `C` (palette), `ARMS`, `LEGS`. Pure cell maps, no drawing. Every pose is 36 to 42 cells tall.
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
lode:{n:'The Lodestone',d:'Every 4 drops he plays a magnet trick: Sticky clumps some fruit together, Flip makes them shove the rest away, Slam pins the whole jar.',d2:'A trick every 3 drops, more fruit charged, harder and longer.',min:4},
```
`min` is a guess. Tune it.

## engine.js
All the numbers come from `lodeMag(ph)` in lodestone-scene.js: `{every,n,att,rep,reach,repT,pinT}`. Phase 1: every 4, 4 fruit, att 2.6, rep 2.4, reach 2 radii, FLIP 2.5 s, pin 4 s. Phase 2: every 3, 6 fruit, att 3.4, rep 3.2, reach 2.6, FLIP 3 s, pin 5 s. Start there and tune.
1. State, with the other per-jar resets: `lmv=0;lwT=0;lwM=0;lpol=0;lrT=0;lpT=0;lpA=0;lpE=9;` and on every fruit `f.lch=0;f.lpin=0;`
   (lmv which move is next 0 Sticky, 1 Flip, 2 Slam; lwT/lwM the telegraph; lpol the charge 1/-1/0; lrT FLIP time left; lpT pin time left; lpA time to the slam's impact; lpE time since a move ended.)
2. Live state, next to `B_mirror` in fxLv (line 39 to 43):
```
B_lode:{p:!!B.lode,ph,done:!!done,on:jd>0,warn:lwT>0?lwM:0,pol:lpol,ch:lpol?fr.filter(f=>f.lch).map(f=>[f.x,f.y,f.r]):[],pin:lpT>0?1:0,pf:lpT>0?fr.filter(f=>f.lpin).map(f=>[f.x,f.y,f.r]):[],...hd},
```
`fr` is the jar's fruit list and `...hd` the same held-fruit spread the other bosses use. The fruit coordinates must be the jar's own (the same ones fruit are drawn at).
3. After each drop lands (where `jd++` runs, line 486), count to the next move:
```
if(B.lode&&!done&&jd%lodeMag(B.lode).every===0){lwM=['mag','rep','pin'][lmv];lwT=.6;if(fx)fx.ev('lwarn',{mv:lwM});}
```
4. In bossTick(dt) (line 176):
```
const LM=lodeMag(B.lode||1);
if(lwT>0){lwT-=dt;if(lwT<=0){
 if(lwM==='mag'){/* n fruit, never two of the same kind, never the two biggest */ const big=fr.slice().sort((a,b)=>b.r-a.r).slice(0,2),pool=fr.filter(f=>f.landed&&!big.includes(f)),kinds=new Set();for(const f of fr)f.lch=0;
  while(pool.length&&kinds.size<LM.n){const f=pool.splice(Math.floor(Math.random()*pool.length),1)[0];if(kinds.has(f.l))continue;kinds.add(f.l);f.lch=1;}lpol=1;if(fx)fx.ev('lmag',{});}
 if(lwM==='rep'){/* the charge jumps to the kind there is most of (ties: the smaller kind), up to n of them */ const cnt={};for(const f of fr)cnt[f.l]=(cnt[f.l]||0)+1;let best=-1,bn=0;for(const l in cnt)if(cnt[l]>bn||(cnt[l]===bn&&+l<best)){bn=cnt[l];best=+l;}
  for(const f of fr)f.lch=0;const m=fr.filter(f=>f.l===best);for(let k=0;k<LM.n&&m.length;k++)m.splice(Math.floor(Math.random()*m.length),1)[0].lch=1;
  lpol=-1;lrT=LM.repT;for(const f of fr)f.landed=0;if(fx)fx.ev('lrep',{dur:lrT});}
 if(lwM==='pin'){lpA=.45;if(fx)fx.ev('lpin',{dur:LM.pinT});}
 lmv=(lmv+1)%3;}}
if(lrT>0){lrT-=dt;if(lrT<=0){lpol=0;for(const f of fr)f.lch=0;lpE=0;if(fx)fx.ev('lrend',{});}}
if(lpA>0){lpA-=dt;if(lpA<=0){lpT=LM.pinT;for(const f of fr){f.lpin=1;f.vx=f.vy=0;}}}
if(lpT>0){lpT-=dt;if(lpT<=0){for(const f of fr)f.lpin=0;lpE=0;if(fx)fx.ev('lpend',{});}}else if(!lrT)lpE+=dt;
if(done){if(lpol){lpol=0;for(const f of fr)f.lch=0;if(fx)fx.ev('lrend',{});}if(lpT>0){lpT=0;for(const f of fr)f.lpin=0;if(fx)fx.ev('lpend',{});}}
```
If a STICKY is still on when the next STICKY comes round (it can't in this order, but if you reorder), clear the old charges first as above.
5. The physics step, next to normal gravity (line 528, `f.vy+=1100*K*h*...`). `g0=1100*K*h` is one gravity step:
```
if(f.lpin){f.vx=f.vy=0;continue;}                     /* pinned: skip the fruit's integration entirely */
if(lpol>0&&f.lch){/* pull toward the middle of the charged fruit */ const dx=lcx-f.x,dy=lcy-f.y,d=Math.hypot(dx,dy)||1;f.vx+=g0*LM.att*dx/d;f.vy+=g0*LM.att*dy/d;}
if(lpol<0)for(const q of lchL){if(q===f)continue;const dx=f.x-q.x,dy=f.y-q.y,d=Math.hypot(dx,dy)||1,gap=d-q.r-f.r,reach=f.r*LM.reach;if(gap<reach){const k=g0*LM.rep*(1-Math.max(0,gap)/reach);f.vx+=k*dx/d;f.vy+=k*dy/d;f.landed=0;}}
```
Work out `lchL` (the charged fruit) and `lcx,lcy` (their mean position) once per step before the fruit loop. In the collision solver, treat a pinned fruit as immovable (infinite mass): only the other fruit is pushed out.
6. Merges, where two same-size fruit are checked before they merge: skip the merge if either is charged while `lpol>0`, or either is pinned (`f.lpin`). A fruit dropped during the pin is not pinned, so it merges with other new fruit as usual.
7. The tantrum, right after `p=Math.ceil(r.p*xm);` (line 552):
```
if(B.lode&&m.l>=6&&(lpol||lpT>0||lpE<1)&&fx)fx.ev('lbig',{x:m.x,y:m.y});
```
8. Countdown badge, in bossR() (line 320):
```
if(B.lode)t.push([['Sticky','Flip','Slam'][lmv],dIn(lodeMag(B.lode).every)]);
```
9. Jar shake: the scene calls `A.shakeJar` itself on the landing, the zap, every repel burst, the slam, tantrum stomps and the phase 2 change. Nothing needed in the engine.
10. The defeat runs 2.6 s, so no FXBD entry is needed.
11. `lodePullG` is gone. Remove the old pull wiring if any of it went in.

## What I checked (headless, node canvas, 412x839, P=4)
- v2 rule (18 Dec): Sticky, Flip and Slam rendered in the viewer's own simulation and checked at full size: the charge rings and badges, the zap bolts, the inward field lines, the repel bursts, the iron floor and padlocks. The flip spin and the slam leap checked at 30 frames a second. Seven new poses (zap, two flip steps, repel, the leap, the slam, standing on the pinned magnet) on the pose sheet. The spun magnet rises as it turns so it never crosses his face.
- Scene cost per frame (tick + arena + back + front + top, 1200 frames cycling all three moves with charged and pinned fruit, same jar): the Lodestone median 4.4 ms (phase 2: 5.1), p95 5.8 (6.7). The Mirror 2.8 ms (3.1), the Leech 5.4 ms (6.1) in the same run.
- Earlier checks of the intro, idle, tantrum, phase 2 and defeat still hold: those parts are unchanged.
- Every pose is drawn as its own cell map. The tumble in the defeat and the spinning magnet in the flip turn their geometry before it is turned into cells, so they are still drawn per cell, not rotated sprites.

## Not checked
- The real game at 412x839, 2x, after the zoom settles. No browser could run here, so his size, the landing spot on the rim and the yard's side strips under the real zoom still need a look. BSKY .7 is assumed. Give him a BSKYB entry if his hair gets close to the HUD at the top of his hop.
- The physics in the real engine. The viewer's solver is a stand-in: it moves fruit by position, not velocity. Check that the Sticky clump can't squeeze fruit through each other, that the Flip shove can't throw fruit out of the jar (cap the speed if it does), and how often the shove pushes fruit over the top line. That last part is the punishing bit, so tune `rep` and `reach` with a few real runs.
- fxlab cards were not run. Add a Lodestone card there.
- Speech bubbles used a fallback font in the headless check. Check the real font fits.
