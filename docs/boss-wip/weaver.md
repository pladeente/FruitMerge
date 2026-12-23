# The Weaver, handover (branch `claude/compassionate-brown-qkclh5`)

Built 23 Dec from the spec (`art/bosses/README.md` section 9) with the changes the user agreed to. Rule id `web`. Full entry: `BOSSES.md` "The Weaver".

## Changed against the spec
- The count of 4 starts again only once all her silk is gone; phase 2 is 2 strands at most (spec: 3).
- Snaps at a load of 10 (spec: 12), stacked fruit count.
- She waits when there is no room under the line, reeling stops 10% under it, silk snaps when the drops run out.
- Cut by Thorny fruit, Booms, Shake and Whirl. Never paired with The Reaper.

## What changed where
- New: `boss-weaver.js` (loaded after `rogue-ui.js` in `index.html`, after `fx.js` in `fxlab.html`, in `CORE` in `sw.js`).
- `engine.js`: the silk block above `bossTick`, `noMerge`, `canM`, the physics substep, the drop handler, `jar`, `bossR`, live state `B_web`, `zTgt`, `explode`, Shake, Whirl, `peek().wv`.
- `rogue.js`: `BOSS.web`, `CLASH`. `core.js`: `BSKYB.web`. `icons.js`: `PXD.web`. `fxlab.html`: card `bweb`. `BOSSES.md`, `ARCH.md`.

## Measured
- Difficulty: a simple bot, 50 seeded jars each at depth 3 with 4 random charms, targets at 35%. Clears: Weaver 36%, Syrup 36%, Rot 32%, Slick 32%, Swarm 42%, Storm 44%, Quarry 14%, Cold Snap 4%. No jar lost to the line. The bot does not plan round the silk.
- Cost: scene 0.7 ms, whole frame 1.6 ms (The Slick 1.6, The Tide 1.4), update 0.6 ms, headless at 412 wide, both phases.
- Every starting jar run to the end in both phases, no page errors. Also checked: with The Vise under the Orchard Queen, a 360 px phone, a build with fusion set pieces, Thorny, Boom, Ghost, Sticky, rock and balloon fruit on silk, Shake as a cut, two matching fruit held apart on silk and merging one frame after it is cut, and her waiting (badge !) when the pile is too near the line.
- Not checked: a real phone, sound by ear, Whirl and The Storm as cuts (same call as Shake).

## At the release
- No version, `LOG`, `CACHE` or `CLAUDE.md` change is in this branch.
- Awards that ask for every boss now need her too.
- Silk is not saved: closing the game in the middle of her jar brings the pile back without strands.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 1, 1, 2, 3, 9, 18, 17 (mean 7.3). The old bosses' mean is 12.3.
- First depth now 3, suggested 2. Details: `BALANCE.md` "Boss placement".
