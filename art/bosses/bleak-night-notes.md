# Bleak Night: notes and wiring for Claude Code (18 Dec 2026)

Made from Dee's own drawing (bleak-night-sketch.pdf, 18 Dec). Nothing here is in the repo yet. Copy `bleak-night.js` and `bleak-night-scene.js` into `art/bosses/`, then wire them in as below. Code locations are from main at v1.183.5 (8c6ebb7).

## The drawing, and what was kept
- A huge full moon rising behind the jar, about 0.92 of the jar's width, its centre 0.36 of its radius above the rim (a third of it hidden by the jar). Kept exactly: radius 44 cells, centre 16 cells above the rim.
- Two spiral eyes: a thick black ring, a white band, an inner ring with a spiral. Kept, at radius 10 cells (the drawing's are about 7: at 7 the spiral can't be read on a phone).
- Oval craters scattered over the face, clear of the eyes. Kept, placed from the drawing.
- Four pines along the rim (at -0.74, -0.26, -0.03 and +0.63 of the moon's radius). Kept in those places. They are drawn at 14 and 18 cells tall, about twice the drawing's, so their tiers read. Four bigger framing pines stand in the zoomed-out side strips.
- Bats flying round it. When beaten, the bats sink back behind the hills. Kept: four bats on closed loops. Changed 18 Dec at Dee's ask: they are now far off (7 x 5, hazed grey, behind the pines), drift slowly on 96 s loops and mostly glide, with a few slow wing beats now and then.
- His notes: "Scene will be still with a glowing moon", "quiet", "depressed", "Bleak night", "Colour shift: everything is black & white". All kept: almost nothing moves fast, the moon has a soft stepped glow, and the whole jar drains to grey.

## Who it is (the personality I gave it, for Dee to judge)
The moon is not angry and does not gloat. It is tired. Its lids hang heavy and droop at the outer corners, there are shadows under its eyes, and its spirals turn a slow quarter turn now and then, as if it is somewhere else. It watches your fruit anyway, without interest.
- Now and then (every 14 to 22 s) it sighs: its eyes close, its glow fades and it sinks a little, then it drags itself back up.
- A big merge (size 6 or more): it looks away and a single tear runs down.
- A golden fruit is the one thing it notices: its lids lift, its spirals stop and a spark shows in its eyes. Gold is the only colour left in its night.
- Intro: it rises from behind the hills with its eyes shut while the colour drains out from it across the jar, then drags its eyes open. The bats climb slowly out from behind the hills.
- Phase 2, Anhedonia: its eyes shut, its light flickers out a step (the moon goes a shade duller), mist rises along the rim, the spirals turn the other way. When it takes a face its spirals spin fast and a moonbeam falls on one fruit.
- Defeat (3.4 s): it closes its eyes, every taken face floats home, it sinks behind the hills, and the colour comes back in from the edges like dawn.

## The rules (Dee's; his choices of 18 Dec are settled)
1. **Black and white.** The whole jar, fruit, HUD-less play area and the held fruit go grey. Golden fruit keep their colour.
2. **Lowest seed level.** Every merge scores at the lowest level among the seeds you own (Dee, 18 Dec). Seeds still count, all at your weakest one's level. Sizes you own no seed for are ignored when finding the lowest.
3. **Extreme gravity.** A dropped fruit falls much faster and stops dead where it first touches: no roll, no slide, no bounce. It is not Lead Weight (no extra mass, it doesn't shove the pile). Merges still happen when same sizes touch.
4. **Phase 2, Anhedonia.** It takes a fruit's face every third drop (Dee, 18 Dec). That fruit can't merge. It gets its face back when a merge happens next to it, or when it turns golden. Never more than 3 faceless at once, never the fruit just dropped, never a golden one, only fruit that are settled.

## Settled with Dee (18 Dec)
- Merges score at the lowest level of the seeds you own.
- Phase 2 takes a face every third drop.
- Faceless fruit are plain wax balls built from each fruit's outline (every marking goes, not only the face).
- Bats far off, slow and mostly gliding.
- The art goes on a branch for Claude Code to wire in. Not merged to main.

## Files
- `bleak-night.js`: the art core. Exposes `BKN`: `moon` (the face, cached per phase), `halo` (the glow, 4 breath steps), `eye` (one spiral eye painted each frame), the hand-drawn `SPI` spiral, `PINE` (three hand-drawn pines), `BAT` (3 flight frames, far off), `FACE`/`FACE5` (the stolen face as a ghost and as it sits in a crater), `blank(l)` (a faceless fruit).
- `bleak-night-scene.js`: adds `ARENA.B_bleak`, `FXBD.bleak=3.4` and `FXS.B_bleak` (tick, ev, bg0, front, grey, top).
- `bleak-night-viewer.html`: the stand-alone preview (a copy of the published viewer's page). Not part of the game.

## index.html (and fxlab.html)
After `<script src="fx.js"></script>`:
```
<script src="art/bosses/bleak-night.js"></script>
<script src="art/bosses/bleak-night-scene.js"></script>
```
Add both to the `sw.js` cache list and bump `CACHE`.

## core.js
Add `bleak:1` to `BSKYB` (line 96). That zooms the jar to about 77% so the whole visible moon fits above the rim under the HUD.

## engine.js
1. **Zoom:** in `zTgt` (line 11) add `B.bleak?BSKYB.bleak:` before `BSKY`, and `||B.bleak` to the `zK=` hold so the camera doesn't snap back while it sinks.
2. **Live state:** next to `B_queen` in fxLv (line 43):
```
B_bleak:{p:!!B.bleak,ph,done:!!done,on:jd>0,hx:<held x>,hy:<held y>,hr:<held r>,hg:<1 if the held fruit is golden>,
 df:<[x,y,r] of the fruit falling now, or null>,af:<[[x,y,r,l,id]] faceless fruit>,gd:<[[x,y,r,l]] golden fruit>,...hd},
```
3. **The grey pass:** call `fx.S.B_bleak&&FXS.B_bleak.grey(c,g,fx.S.B_bleak)` after the jar, fruit, front layer and the falling fruit are drawn, and before the HUD. It greys the canvas with one `saturation` composite fill (no per-pixel work), spreading in from the moon at the start and shrinking out at the end, then redraws golden fruit (and a face's return flash) in colour. `top()` greys the held fruit disc.
4. **Faceless fruit:** draw nothing new: the scene's `front` draws `BKN.blank(l)` over each fruit in `af`. Add `||f.af` to `noMerge` (line 95) so they can't merge. In phase 2, on every third drop (counting from the start of phase 2), pick a settled fruit that is not golden, not the one just dropped, while fewer than 3 are faceless, and call `fx.ev('btake',...)` for it. Mark `f.af=1` 0.9 s after `fx.ev('btake',...)` (the beam and the face lifting take that long). Clear it on a neighbour's merge (within the two radii plus 14 px) or when the fruit turns golden, and call `fx.ev('bgive',{x,y,r,l,id,why:'merge'|'gold'})`. On the win, clear every `af` 1.6 s after `done` (the ghosts land then).
5. **Extreme gravity:** while `B.bleak` is on, a dropped fruit gets `vy+=2600*K` a second (cap 1500*K) and on its first contact set `vx=vy=0` and stop it there (a `landed` flag like the sticky jar's). Call `fx.ev('bdrop',{x})` on the drop and `fx.ev('bland',{x,y,r})` when it stops (dust and a tiny shake).
6. **Events:** `fx.ev('bmerge',{x,y,lv})` on every merge with the seed level it scored at (a heavy grey seed drops out with "Lv n"), `fx.ev('bbig',{x,y})` on a merge making size 6 or more, `fx.ev('btake',{x,y,r,l,id})` when it chooses a fruit.
7. **The defeat** runs 3.4 s (`FXBD.bleak` is set in the scene file).

## rogue.js
- Seed level (line 818): where `sd=c.l>0?R.sd[c.l]+ft/2:0`, use the lowest seed level you own instead while `bleak` is the boss: the smallest `R.sd[l]` that is above 0, or 0 if you own no seeds (rule 2).
- BOSS table entry:
```
bleak:{n:'Bleak Night',d:'Everything is black and white. Every merge scores at your lowest seed level. Fruit drop fast and never roll.',d2:'It takes fruit faces. A faceless fruit cannot merge until a merge happens next to it or it turns golden.',min:...,q:...}
```
Copy `min` and `q` from The Orchard Queen and tune. A "Take" countdown badge in `bossR` for phase 2 would help.

## Checked
- Rendered every viewer animation headless at 412x687 (2x PNGs) and checked contact sheets and crops at 5x to 12x: rise, idle and sigh, heavy drop, big merge, golden fruit, phase 2, a face taken, a face back by merge and by gold, the defeat, and the whole 36 s fight. No errors in any of them.
- Eye states on a 12x sheet: open, all four spiral turns, mirrored right eye, gaze moves, phase 2 dim, half shut, shut, glint. Pines, bat frames and faces on a 10x sheet.
- Every ambient motion loops with no reset: bats on closed loops (96 s), the glow on a sine, the spiral on whole quarter turns, the mist a tile that wraps with no seam, sighs on a random timer.
- Frame time of the boss layers alone, 300 frames: 0.74 to 0.97 ms (the heaviest moments are the intro and the defeat, while the grey edge spreads).
- Every pose is drawn: the spiral and pines are hand-drawn cell grids, the moon and halo are painted per cell and cached, the eye is painted each frame from its parts. Nothing is squashed or split. The spiral's four quarter turns are the same drawing turned on the grid, because a spiral turning is the motion itself.

## Not checked / known problems
- No browser was available here, so the frames were rendered with Skia in Node (the same 2D canvas engine Chrome uses), not in Chrome on a phone. The frame time above is from that, and the `saturation` blend may cost more on a phone GPU. Check it in the real game with `?perf`.
- The face flash when a face comes home uses stepped see-through steps (thirds) rather than a dither.
- Not tested in the game: the zoom, where the moon sits under the HUD, and the engine rules above are a plan.
