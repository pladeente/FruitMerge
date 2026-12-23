# The Sky Whale (`whale`), handover

Rules, scene and code locations: `BOSSES.md` "The Sky Whale". Built from main 7b62258 on `claude/epic-ritchie-fuveuw`. Not released: no version bump, no `LOG` entry, no `CACHE` bump, `CLAUDE.md` untouched.

## The user's go (23 Dec)
"Build to your recommendations": the spec's rule plus six changes: Clouds stop at an Apple, only the song takes one to a Pear, a Cloud counts as a rock for items, 1.5 s of grace at the line after it forms or swells, no Cloud on the last 2 drops, first depth 3 with the normal target.

## What changed where
- New file `boss-whale.js` (all art, scene, arena, sounds, map). It is in `index.html`, `fxlab.html` and `sw.js` `CORE`.
- `engine.js`: the `wl*` functions before `bossTick`, the drop hook, the burst in the merge scoring loop (`wlc`), `ovl` grace, gravity, weight and buoyancy of a Cloud, `drawF`, `bossR` badge, `snap`/`load` (a 2 in the evil cherry slot, so `RV` stays 16), `zTgt`, the live state `B_whale`, `cl=0` where a rock turns back into a fruit.
- `rogue.js` `BOSS.whale`, `CLASH`. `core.js` `BSKYB.whale`. `icons.js` `PXD.whale`. `fxlab.html` card `bwhale` (and one branch that draws Clouds).

## Numbers
One boss jar at depth 3, 4 random charms, the bot's own dropping, 1.7 s between drops, the same seeds and builds for each boss. Mean points in 24 drops:

| | The Sky Whale | The Quarry | The Fog | The Slick | The Storm |
|---|---|---|---|---|---|
| Phase 1 pace, 100 jars each | 203 | 207 | 277 | 283 | 306 |
| Phase 2 from the start, 60 jars each | 162 | 144 | | | 285 |

So it plays as hard as The Quarry, which also starts at depth 3, and nothing was tuned. The bot does not plan its bursts, a person can. 5% of the phase 2 jars ended on the line, none for the others. Most Clouds in a jar at once: 2.8 on average in phase 1, 4.0 in phase 2. The whole-run bot was not run.

Frame time of the scene (headless): 0.2 ms at 412x839, 0.75 ms at double resolution with a 6 charm build.

## Added since the go
- Never paired with The Quarry (two rock rules at once).
- A Cloud floats in The Storm's water.

## Audit (23 Dec)
Every sprite at 6x to 10x, then the real jar at 412x839, 360x740 and 360x640. Redrawn from the draft: body, throat, belly, pine, fins, flukes, spout, the Clouds. Fixed in the jar: a cliff that was too busy, cloud banks with straight cut edges, a peak behind its raised head, clouds over its eye, words under the score bar or the held fruit, cut ends on the aurora, a defeat that played wholly behind Jar cleared, the aurora across the Queen's face.

## Tested
Both phases, all 21 starting jars to the last drop, the Queen's pair with The Storm in both orders, the mini boss, a big build, reduced motion, save and load of a Cloud, bursts of one and two, Stonehenge, a Boom, the grace, the map, the Almanac, the preview card. No page errors.

## For the release
Version, `LOG`, `CACHE`, the ticks in `CLAUDE.md`, "30 bosses" to 31. The `BOSS`, `CLASH`, `BSKYB`, `ARCH.md` and `RULES.md` lines sit beside those of other boss branches: keep both sides in a merge. A new boss changes which bosses an old seed draws, and the Know-It-All award (meet every boss) now needs this one too.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 6, 4, 6, 15, 27, 43, 49 (mean 21.6). The old bosses' mean is 12.3.
- First depth now 3, suggested 3. Details: `BALANCE.md` "Boss placement".
