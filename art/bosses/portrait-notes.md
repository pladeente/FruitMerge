# The Portrait: wiring notes for Claude Code (19 Dec 2026)

Nothing here is in the repo yet. Copy `portrait.js` and `portrait-scene.js` into `art/bosses/` in the repo, then wire them in as below. Code locations are from main as of 18 Dec 2026 (v1.183.5). The sprite global is `DUC` (the Duchess), not `PT`, because `core.js` already owns `PT`.

## Who she is
A three-hundred-year-old oil portrait of a Duchess in a huge gilt frame, hung in an artist's attic under a dust sheet. She has been repainting the attic ever since. Her eyes follow your fruit, and her right arm stretches out through the canvas with a long brush to paint them. Fussy and grand: "HOLD STILL, DARLING." "BLUE SUITS YOU."
- Intro: the dust sheet slides off the frame and falls, her eyes open, and she looks you over.
- Phase 2 (WRONG! ALL WRONG!): the gilt cracks, her face crazes and the paint runs from her eyes.
- Defeat (4.4 s): the paint slides down her canvas in drips until only the pencil sketch is left, the frame slips on its nail, and the paint washes off every fruit.

## The rule (new: paint on fruit)
Painted fruit are a new fruit state: a fruit glazed red, blue or yellow with three thick brush strokes across it.
- Every 3rd drop her arm comes out and paints a fruit in your jar red, blue or yellow (the highest settled fruit with no paint, size 2 or more).
- Two fruit with the same paint merge for ×3, and the new fruit keeps the paint.
- A painted and a plain fruit merge as usual, and the paint stays on the new fruit.
- Two different paints mix (red + blue = purple, red + yellow = orange, blue + yellow = green, anything else = mud) and score ½. The new fruit carries the mixed colour.
- Phase 2: she paints every 2nd drop, every 6th drop she sweeps a stripe of paint right across the jar (every fruit in the stripe takes that colour), and fruit with two different paints can't merge at all.
- Countdown badge: "Paint in N", "Painting" while her arm is out, and "Stripe in N" in phase 2.

## Background
An artist's attic: a plank wall with knots and nail heads and a shaft of light from a skylight, two slanting rafters, floorboards at the rim. Left of the jar an easel with a small fruit study, a jar of brushes and paint pots. Right of it canvases leaning on the wall, a palette on a nail and a paint rag.

## Zoom
A normal boss. The frame hangs above the rim; her arm reaches down into the jar.

## Files
- `portrait.js`: the cell rasteriser. Exposes `DUC` (her face, eyes, mouth, arm and brush, the frame, the sheet, the cracks, the paint colours `C.P`).
- `portrait-scene.js`: adds `ARENA.B_paint`, `FXBD.paint=4.4` and `FXS.B_paint`.
- `portrait-viewer.html`: stand-alone preview. Its inline script is the reference version of the rule (her target, the mix table, the sweep). Not part of the game.

## index.html (and fxlab.html)
After `<script src="fx.js"></script>` add `art/bosses/nb-kit.js` (once), `art/bosses/portrait.js` and `art/bosses/portrait-scene.js`. Add them to the sw.js cache list and bump CACHE.

## engine.js
1. A fruit field `pc` ('r','b','y','p','o','g','m'), kept through `snap()`/`load()`. The scene draws the paint over a fruit that has it.
2. Her brush: count drops; on the 3rd (2nd in phase 2) wait 0.35 s and start `br={k:'dab',x,y,r,c,t:0}` aimed at her target, following it while it moves. At `t=0.7 s` set `f.pc` and `fx.ev('pdab',{x,y,r,c})`.
3. The sweep (phase 2, every 6th drop): `br={k:'sweep',...,x0,x1,y,h:70}` and `fx.ev('pstripe',{y,h,c})`; as the brush passes, every fruit in the band takes the colour.
4. On a merge: same `pc` → ×3, `fx.ev('pmatch',{x,y,c,pts})`. Different `pc` → mixed colour, ×½, `fx.ev('pmix',{x,y,c})` (in phase 2 they don't merge: treat them as different sizes in the merge check).
5. When she is beaten, clear every `pc` and `fx.ev('pwash',{p:[[x,y,r,c],...]})`.
6. Live state, next to `B_queen` in fxLv: `B_paint:{p:!!B.paint,ph,done:!!done,on:jd>0,br,...hd}`.

## rogue.js (BOSS table)
```
paint:{n:'The Portrait',d:'Every 3rd drop she paints a fruit. Same paint merges score x3. Mixed paint scores half.',d2:'She paints every 2nd drop, sweeps a stripe every 6th, and mixed paints can not merge.',min:..., q:...}
```

## Checked
- Every mode rendered headless at 412x839 and checked at 2x: entrance, waiting, her brush, same paint and mixed paint, phase 2 (cracks, tears, the stripe), beaten (drips to the sketch, the frame slips, the paint washes off).
- Scene-only frame time: median 0.5 to 1.0 ms, 95th percentile 1.8 ms.

## Not checked
- Not tested in the real game: phase 2's no-merge rule can lock a jar if she paints a lot of mixed fruit. The run bot should check how often that ends a run.
- Engine wiring above is a plan, not tested.

## Rework, 18 Dec (Dee's review: bosses must punish, more movement)

This section overrides the rule above where they differ.
- **Rule:** same paint merges score normally (no ×3). Two different paints mix into mud and that merge scores **nothing** (was ½); her lines gloat ("MUD. WORTHLESS."). Phase 2: different paints can't merge; her sweep now paints only the **plain** fruit in its stripe (plain fruit were your wildcards).
- **Movement:** `s.fx, s.fy` (cells): after the entrance the whole portrait lifts off its nail and floats about the attic, bobbing, drifting to a new spot every 3.5 to 6 s (darting every 1.2 to 2.4 s in phase 2); before a dab she floats toward the fruit (×0.45, ±16 cells); beaten she drops back onto the nail. While she is off the wall the nail and a clean patch of wallpaper show where she hung. Frame, lady, arm shoulder and brush all add the offset.
- Viewer: `portrait-viewer.html` regenerated (modes "Floating", "Mixed paint").

## Art fixes, 23 Dec (Dee's list from the Portrait build)

Four fixes, art only. The paint covering a fruit at 80% was not on Dee's list and is unchanged.
- **Her arm** (`DUC.arm` in `portrait.js`): was one straight cone with a tiny hand. Now an upper arm in a puffed velvet sleeve with two gold slashes, an elbow that is always bent (pushed down, or out to the viewer's left when she reaches straight down; `bend` 5 to 10 cells), its own fitted forearm with the upper sleeve lapping over it, a gold band and a lace fall at the wrist, and a fist drawn cell by cell for each brush direction (`FI.h` sideways and flick, `FI.u` up, `FI.d` down; 10x8 or 9x10 cells, about as wide as her face is wide): four fingers with lit knuckles and creases, the thumb along the handle, the handle's end showing behind the fist. Outline `#1a0c06` so the hand reads on the plank wall.
- **The pencil sketch** (`sketch()` in `portrait.js`, used when `melt>=2`): was a blank egg. Now a study of her in two leads: the cap hatched as a dark mass with its pearl row and jewel, curls, light brows, eyes (lid with a flick, iris), nose side and nostril, her smile, earrings, cheek hatching, the neck, a scalloped ruff with pleat marks, shoulders and gown, the stomacher and its bows, folded hands, and a few strokes for the drape.
- **The wall patch** (`FXS.B_paint.patch` in `portrait-scene.js`): was a see-through grey box drawn at the wrong offset, running outside the frame. Now drawn on the wall's own grid in the frame's own outline (moulding, corner scrolls, the shell on top), with the same boards paler and warmer, a dark ring of old dust where the frame met the wall, and the nail left in the wall. It never goes below the floorboards. It is drawn every frame under the frame, so it shows only where the frame has drifted or slipped.
- **Her lines** (`top()` in `portrait-scene.js`): were drawn over the gilt. Now each line sits on a plate that grows out of the name plate at the foot of the frame: dark umber, a lit gilt rim, cut corners. The plate follows the frame as it floats and drops with it when she is beaten. Long lines shrink to fit 70 cells. "...just a sketch." is now light text like the rest.
- The map (`art/maps/portrait-map.js`) draws `DUC.arm` too, so it picks up the new arm with no change to the map file. Checked at the boss stop.
- Checked: every viewer mode, 0 errors; frame time median 0.4 to 0.6 ms, 95th percentile 1.3 ms; the arm frame by frame through a whole dab (3.7 to 5.2 s) and in "Mixed paint"; the sketch at 11x. Before and after: `portrait-fixes-before-after.png`.
