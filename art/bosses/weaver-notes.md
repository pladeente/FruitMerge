# The Weaver: wiring notes for Claude Code (19 Dec 2026)

Nothing here is in the repo yet. Copy `weaver.js` and `weaver-scene.js` into `art/bosses/` in the repo, then wire them in as below. Code locations are from main as of 18 Dec 2026 (v1.183.5).

## Who she is
A giant golden orb-weaver hanging head-down in a huge golden web across a dewy dawn garden. Patient, polite and hungry. Her eyes follow the fruit you hold, and she says "CAUGHT!" or "LOVELY" when your fruit lands on her silk and "MY SILK!" when it snaps.
- Intro: she comes down her dragline from the top of the sky with her legs tucked, then opens her legs and plucks the web.
- Phase 2: she rears up, her spots go red and her fangs come out. The three tiny male spiders on the web edge run for it.
- Defeat (3.4 s): every strand snaps, the web tears in stages, she curls up and drops away behind the jar. The little males come back and dance.

## The rule (new: silk strands in the jar)
- Every 4th drop she throws a strand of silk across the jar, wall to wall, a little above the pile.
- A strand is a rope pinned at both walls. Fruit land on it, roll along it and can merge on it. It sags under them.
- It snaps when its load reaches 12 (each fruit on it counts its size + 1), or 6 drops after it was spun. The two halves hang from the walls and fade out over 1.2 s.
- At most 2 strands at once (3 in phase 2).
- Phase 2: she spins two strands at a time, and they are sticky: a fruit that lands on one stops where it lands.
- Countdown badge: "Silk in N" before a strand, then the heaviest strand's load ("Silk 7/12").

## Background
A walled kitchen garden at dawn: lilac sky to peach, a rose bush and two sunflowers holding her anchor lines, dew twinkling along the silk, petals in the air. Her web is drawn on the boss grid in 6 ripple frames and 5 torn stages.

## Zoom
A normal boss. The web and its anchor lines fill the sky band and run down both side strips.

## Files
- `weaver.js`: the cell rasteriser. Exposes `WV` (body, legs in 4 degree steps, each its own drawn sprite, colours).
- `weaver-scene.js`: adds `ARENA.B_web`, `FXBD.web=3.4` and `FXS.B_web`.
- `weaver-viewer.html`: stand-alone preview. Its inline script is the reference version of the rule (the strand as a pinned verlet rope, the load, the snap). Not part of the game.

## index.html (and fxlab.html)
After `<script src="fx.js"></script>` add `art/bosses/nb-kit.js` (once), `art/bosses/weaver.js` and `art/bosses/weaver-scene.js`. Add them to the sw.js cache list and bump CACHE.

## engine.js
This is the biggest engine change of the five: fruit have to collide with a rope.
1. A strand is a chain of 26 points pinned at both walls (verlet, like the viewer's `NBV` ropes). Each step, after the fruit move, push each fruit out of each strand segment it overlaps and push the two segment points the other way, scaled by the fruit's mass. Mark the fruit `f.on=strand` while it rests on it.
2. Sticky strands (phase 2): a fruit on one has its velocity zeroed while it touches it.
3. Load and snap each frame as above. On a snap, split the points into two halves, each pinned at its wall only.
4. Events: `fx.ev('wcast',{y,id,n})` when she throws, `fx.ev('wcatch',{x,y})` when a dropped fruit first lands on silk, `fx.ev('wsnap',{x,y,id})` on a snap, `fx.ev('big',{x,y,l})` on a merge of size 6 or more.
5. Live state, next to `B_queen` in fxLv: `B_web:{p:!!B.web,ph,done:!!done,on:jd>0,st:<the strands: [{id,p:[[x,y],...],sticky,broke,age}]>,...hd}`. The scene draws the strands from `st`, so the engine draws nothing itself.
6. The line: a fruit held up by silk above the line still counts as over it, so a strand can lose you the jar. Keep that (it is the danger in the rule) but say it in the boss text.

## rogue.js (BOSS table)
```
web:{n:'The Weaver',d:'Every 4th drop she spins a strand of silk across the jar. It holds fruit until it snaps.',d2:'She spins two strands at a time, and they are sticky.',min:..., q:...}
```

## Checked
- Every mode rendered headless at 412x839 and checked at 2x: entrance, waiting, a strand thrown, caught, sagging and snapping, phase 2 (two sticky strands), beaten. Every leg pose is its own drawn sprite, nothing rotated.
- Scene-only frame time: median 0.6 to 1.2 ms, 95th percentile 6 ms on the frame she throws a strand (the web ripple frames are cached after that).

## Not checked
- Not tested in the real game: rope collision is new to the engine and needs tuning so fruit don't tunnel through a strand when they fall fast.
- Engine wiring above is a plan, not tested.

## Rework, 18 Dec (Dee's review: bosses must punish, more movement)

This section overrides the rule above where they differ.
- **Rule:** a fruit that lands on a strand is **Wrapped** (`f.wr` = the strand's id): it can't merge (`canMerge` false) until that strand snaps, even if it rolls off. Snapping clears `wr` on every fruit of that strand. A wrapped fruit over the line counts as over it. Phase 2: two sticky strands (a fruit sticks where it lands, wrapped).
- **Wrapped art:** `FXS.B_web.wrap(c,f,u,Q)` draws silk wound round the fruit every which way (two criss-cross directions and a band, wound on over 0.3 s, a tuft on top), cached per size; the engine calls it over a fruit with `f.wr`.
- **Movement:** she walks her web: `s.wx, s.wy` (cells from the hub), a waypoint every 3.8 to 6.8 s (2.2 to 3.8 s in phase 2) at 15 cells a second (24 in phase 2); `wcatch` sends her running toward the fruit, `wsnap` back to the hub. Her legs walk on a two-set gait (right I and III with left II and IV, then the others; a swinging leg lifts its shin), each pose drawn from joint angles as before. Casts leave from her front feet wherever she is.
- Viewer: `weaver-viewer.html` regenerated (mode "Her patrol").

## Second rework, 18 Dec (no rule copied from a positive)

Phase 2 is no longer sticky silk (Sticky is the Flying Fox's positive and the Syrup's rule). Phase 2: two strands at a time, and on every drop she reels every live strand up 4% of the jar (never above the jar top + 30 px), wrapped fruit and all (`wreel` event: she tugs, the web ripples, "COME HERE."). Wrapped fruit (can't merge until the strand snaps) stays the phase 1 rule.
