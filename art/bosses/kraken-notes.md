# The Kraken: wiring notes for Claude Code (18 Dec 2026)

Nothing here is in the repo yet. Copy `kraken.js` and `kraken-scene.js` into `art/bosses/` in the repo, then wire them in as below. Code locations are from the copy of main read on 18 Dec 2026.

## Who it is
A huge octopus that rises out of the deep behind the jar and wraps its arms round the whole jar: two arms reach up into the sky, two wrap down the sides, two grip the rim and the tips curl under the base. Its skin slowly shifts colour in moving bands (red, purple, green, sand) like real camouflage. Personality: slow, patient and smug. It squints when a shifted fruit lands at the size it wanted, startles and flashes pale when you make a big merge, and reaches a sky arm toward the fruit you hold to "taste" it.
- Intro: the head rises out of the dark with its eyes shut, opens them, then the arms grow and slam the jar twice (two jar shakes).
- Phase 2: red eyes, dark stripes, a colour strobe, a bubble burst and a squeeze with a shake. Colours cycle faster.
- Defeat (3.2 s): sprays ink, goes pale, the arms slide off and it sinks back into the trench.

## Background
Deep-sea trench with god rays, a sunken galleon, rocks and coral, four kelp stalks and a fish school that scatters when the Kraken moves. An anglerfish lurks behind it: it ducks when the Kraken looks its way, its lure dims, and it swims off in phase 2. Inside the jar there's a seabed with sand, shells, an anchor and coral.

## Zoom and jar cost
It uses the big-boss zoom, like the Orchard Queen. `BSKYB.kraken=1.1` gives the jar at about 73% scale against 89% for a normal boss (about 18% smaller), the same as the Queen. Its arms run down the zoomed-out side strips, so the strips are never empty.

## Files
- `kraken.js`: the cell rasteriser. Exposes `KRK` (grid, head, arm, outline, paint, colour sets). No drawing on its own.
- `kraken-scene.js`: adds `ARENA.B_kraken`, `FXBD.kraken=3.2` and `FXS.B_kraken` (tick, ev, bg0, back, front, top).
- `kraken-viewer.html`: stand-alone preview with the zoomed jar and a simulated size-shift drop. Not part of the game.

## index.html (and fxlab.html)
After `<script src="fx.js"></script>` add:
```
<script src="art/bosses/kraken.js"></script>
<script src="art/bosses/kraken-scene.js"></script>
```
Add both to the sw.js cache list and bump CACHE.

## core.js
Add `kraken:1.1` to `BSKYB`.

## engine.js
1. Zoom: in `zTgt` (line 11), add `B.kraken?BSKYB.kraken:` before `BSKY`, and add `||B.kraken` to the `zK=` hold so the camera doesn't snap back while it sinks.
2. The rule reuses the old Chameleon shift that is still in `vTick`: a fruit with `shf=1`, `cb` (base size) and `ct` (start time) cycles size every 0.2 s while it falls and keeps the size it lands as.
   - When a fruit is dropped and it's the 4th drop (3rd in phase 2), set `f.shf=1;f.cb=f.l;f.ct=time;` and call `fx.ev('kshift',{x,y})`.
   - On landing, clear `shf` and call `fx.ev('klock',{x,y,l})`.
   - In phase 2, the held fruit cycles size too. Pass `hs:1` in the live state while it does, so the scene tints it.
   - On any merge making size 6 or more, call `fx.ev('kbig',{x,y})`.
3. Live state, next to `B_queen` in fxLv (line 43):
```
B_kraken:{p:!!B.kraken,ph,done:!!done,on:jd>0,sf:<x,y of the shifting fruit or null>,hs:<1 while the held fruit is shifting>,...hd},
```
4. bossR countdown: a "Shift" badge counting drops to the next shifting fruit.
5. The defeat runs 3.2 s, so `FXBD.kraken` is set in the scene file.

## rogue.js (BOSS table)
```
kraken:{n:'The Kraken',d:'Every 4th drop shifts size while it falls and keeps the size it lands as.',d2:'Every 3rd drop shifts, and so does the fruit you hold.',min:..., q:...}
```
Copy `min` and `q` from The Orchard Queen as a starting point and tune them.

## Checked
- Rendered every animation headless at 412x687 (the game canvas on a 412x839 phone) and checked contact sheets at 2x to 4x: rise, idle, shift and lock, big merge, phase 2, defeat.
- Eyes follow the held fruit. Every pose is drawn from cells each frame, with no rotate or squash.
- Scene-only frame time, same jar: Kraken 5.5 ms median (5.3 in phase 2), Orchard Queen 3.4 ms. Slightly over the 5 ms target.

## Not checked / known problems
- Not tested in the real game: the zoom, where the arms sit on the rim and the side strips need a look on a real boss jar.
- Frame time is about 10% over target. If it's too heavy on a phone, the next cuts are fewer fish, fewer kelp stalks and caching the outline per arm.
- Engine wiring above is a plan, not tested.
