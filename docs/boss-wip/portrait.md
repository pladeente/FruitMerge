# The Portrait, handover (branch `claude/clever-allen-9yvnwg`)

Built 23 Dec from the spec (`art/bosses/README.md` section 11) with the five changes the user agreed to. Rule id `paint`. Full entry: `BOSSES.md` "The Portrait".

## Changed against the spec
- Two painted fruit always merge clean (spec: mixed colours stayed). No purple, green, orange or brown paint.
- Everything shows one drop early: the next colour on her brush and the badge, brackets on her next fruit, dashes where the stripe will go.
- The stripe paints 4 plain fruit at most, in the colour the jar has least of.
- The face of a painted fruit is never covered, and each paint has its own edge (red drips, blue waves, yellow points).
- First depth 3, never with The Blackout, The Pruner or Bleak Night (`bleak` is in `CLASH` already and does nothing until that boss is in).
- The art was redrawn: a new bust, a jointed arm with a real hand, a real pencil sketch under the paint, an attic as wide as the zoom shows.

## What changed where
- New: `boss-portrait.js` (loaded after `rogue-ui.js` in `index.html`, after `fx.js` in `fxlab.html`, in `CORE` in `sw.js`).
- `engine.js`: the paint block above `bossTick` (`pn*`, constants `PN*`), `canM`, `pm:` on every merge push, the merge handler (mud skips the scoring), the drop handler, `jar`, `bossR`, live state `B_paint`, `drawF`, the zoom held once beaten (`zK`), `peek().pn`.
- `app.js` `bcdSync`: a boss badge can carry its own colours. `rogue.js`: `BOSS.paint`, `CLASH`. `core.js`: `BSKYB.paint`. `icons.js`: `PXD.paint`. `fxlab.html`: card `bpaint`. `BOSSES.md`, `ARCH.md`.

## Measured
- Difficulty: a simple bot (drops on a match when it can reach one), depth 3, 4 random charms, the same seeds for each boss. No target multiplier needed.

| Boss | Mean share of target, 30 jars at 35% of the target | Mean share, 26 jars at 22% | Clears of 56 |
|---|---|---|---|
| The Storm | 70% | 105% | 21 |
| The Slick | 60% | 96% | 13 |
| The Syrup | 60% | 92% | 13 |
| The Swarm | 58% | 89% | 7 |
| The Portrait | 55% | 88% | 9 |
| The Rot | 51% | 81% | 6 |
| The Quarry | 48% | 74% | 6 |
| The Pruner | 41% | 77% | 5 |

- Mud: 46 in 56 jars, a bit under one a jar. The bot does not plan round the paint, so a person should do better.
- Phase 2: two different paints of one size were touching after 67 of 245 drops. No jar was lost to the line.
- Cost: whole frame 2.7 ms in phase 1 and 3.4 ms in phase 2 with every frame flushed, 3.4 and 4.5 with five fusions (The Slick 4.3 and 5.8, The Collector 3.1 and 4.2 in the same test), headless at 412 wide.
- All 19 starting jars and every charm and Orchard item in `CH` (329, five at a time) run through both phases to the win, no page errors.
- Each merge case checked for its exact score in both phases, Cherries never painted, the paint washed off at the win.
- Seen at 412 and 360 px, with reduced motion, under the Orchard Queen with The Taxman, with a build of fusion set pieces, on the depth map, in the Almanac and on the game over picture.
- Not checked: a real phone, the sounds by ear.

## At the release
- No version, `LOG`, `CACHE` or `CLAUDE.md` change is in this branch.
- Awards that ask for every boss now need her too.
- Paint is not saved: closing the game in the middle of her jar brings the pile back clean.
- `CLASH`, `BOSS`, `BSKYB`, the end of `icons.js` and the badge rows sit beside those of other boss branches: keep both sides in a merge.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 2, 3, 2, 5, 13, 23, 35 (mean 11.8). The old bosses' mean is 12.3.
- First depth now 3, suggested 3. Details: `BALANCE.md` "Boss placement".
