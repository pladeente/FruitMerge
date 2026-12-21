# Pixel redraw of the 12 unlockable backgrounds (18 Dec 2026)

Dee asked for every non-pixel unlockable background to be redrawn as pixel art. 15 backgrounds exist in `COS.bg` (`rogue.js`). Treehouse, Thunderhead and Babylon were already pixel art (v1.176, `BGF` in `draw.js`). The other 12 are redrawn here, each keeping its name, its id, its colours and its theme. Nothing in the game repo was changed and nothing was pushed: these files are for Claude Code to wire in once Dee has judged them.

## Files

| File | Holds |
|---|---|
| `bg-kit.js` | Shared helpers: `bnS` (stamp a sprite into a cell map), `bnDisc`, `bnD` (Bayer dither test), `bnImg`/`BNI` (a cell map cached as an image per id and cell size), `bnPut`, `bnSpr` (a cached sprite, used in place of `bgSp` in live layers), `bnDrift` (a whole-cell drift that wraps off screen), `bnCloud` (a pixel cumulus). |
| `bg-dawn.js` ... `bg-pegs.js` | One file per background, each sets `BGF.<id>`. |

Every file uses only what `draw.js` already has (`bgCel`, `bgSky`, `bgPx`, `bgSp`, `bgLay`, `bgClump`, `BY4`, `hsh`, `RMO`, `BGF`, `jaCM`), so they load after `draw.js`.

## Wiring (for Claude Code)

1. Copy `bg-kit.js` and the 12 `bg-*.js` files into the repo. Either append them to the end of `draw.js` (kit first) or load them as files right after `draw.js` in `index.html` (kit first). If they become files, add them to `CORE` in `sw.js` and to the file table in `ARCH.md`.
2. In `COS.bg` (`rogue.js`), set `k` to the id for the eight whose `k` is a shared old kind: `dawn:'dawn'` (was `cloud`), `orchard:'orchard'` (was `cloud`), `night:'night'` (was `stars`), `deep:'deep'` (was `bubbles`), `patch:'patch'` (was `stripe`), `note:'note'` (was `lines`), `throne:'throne'` (was `diamond`), `sunset:'sunset'` (was `sun`). `wave`, `rock`, `canopy` and `pegs` already use their own id as `k`, so `BGF` takes over with no change. Keep `n` and `c` as they are (`c` still colours the Looks row chip).
3. Remove the old branches in `drawBg` for `cloud`, `stars`, `bubbles`, `stripe`, `lines`, `diamond`, `sun`, `wave`, `rock`, `canopy`, `pegs` once nothing else uses them (check the default/no-background path and any other caller first).
4. Animated label: all 12 now animate. Six carry `a:1` today (Canopy, The Deep, Sunset, Great Wave, Rock Concert, Pegboard). `a` only adds "Animated" to the Looks row; ask Dee before adding it to Daybreak, Throne Room, Orchard Sky, Midnight, Melon Patch and Notebook, since `a:1` was kept for the hardest awards.
5. Every release step: a `LOG` entry (name the redraw, no details), version bump, `sw.js` `CACHE` bump, `ART.md` gets a short "Pixel backgrounds" note pointing at the kit, the game test.
6. Test: each background in Classic, Rogue normal jar, a boss jar (zoom .72), the Looks preview (`drawBg(c,96,96,2,60,.55)`, one cell a pixel) and with reduced motion (everything holds still on `T=0`). Fail on any `pageerror`.

Frames: Canopy, The Deep and Rock Concert build a second `bgCel` frame for their sway (kelp, vines, crowd hands), the same pattern Treehouse and Thunderhead use. The first time that frame is needed the cache builds it once.

Great Wave (redone 18 Dec on Dee's note: make it crash): the wave is 48 poses at 6 a second on an 8 s loop, each built once by `wvPose(n)` at one pixel a cell and cached in `WVC` (about 575 KB in all once every pose has shown). A pose takes about 6 to 15 ms to build the first time it shows, so the first 8 s of a jar spend that on one frame in ten, then nothing. Reduced motion and the 96 px Looks swatch show the held curl (pose 26). The swells and the boat are on their own continuous scroll, so the loop has no restart.

## What changed, background by background

| Background | Was | Now |
|---|---|---|
| Daybreak | Soft gradient with blurred clouds | Sunrise over hills and gum trees, power poles with two wires carrying eight Australian birds (magpie, cockatoo, lorikeet, falcon, currawong, whipbird, bell miner, robin), each with a drawn idle frame on its own beat; pixel clouds drift, a dew glint steps along the grass |
| Orchard Sky | Blue gradient with blurred clouds | An orchard valley: two framing apple trees, a split-rail fence, rows of fruit trees on the hills, a dithered sun. Every 10 s an apple falls, bounces, lies in the grass and fades while a new one ripens on the branch |
| Midnight | Starfield and a smooth moon | A hilltop churchyard (chapel with a lit window, crooked headstones), a crescent moon, a bare tree with a perched owl that blinks, stars that twinkle in steps, a shooting star every 13 s |
| The Deep | Light shafts and ring bubbles | Dithered light shafts, coral, an open clam with a pearl, kelp in two sway poses, bubble columns, a school of fish, a jellyfish that pulses through four frames |
| Melon Patch | Green stripes | A field of striped melons on vines in four rows running back to a farmhouse and a windmill whose sails turn in drawn steps, a bee on a figure-eight |
| Notebook | Ruled lines | Ruled paper with a red double margin, punch holes, a coffee ring, blue-pen doodles (cherries, melon slice, stars, smiley, spiral, rocket), a bookworm inching along a line, a pencil that taps |
| Throne Room | Diamond pattern | A green damask wall with a gold lattice, red curtains with tie-backs, a gold throne with a gem that glints, torches with three flame frames, dust motes, carpet and flagstones under the line |
| Sunset | Smooth sun and gradient | Banded retro sun on the sea, rays, flat cloud bands, a striped lighthouse whose lamp blinks, gulls, a drifting sailboat, a light path in three frames |
| Great Wave | Smooth wave and koi | After Hokusai's print: the wave crashes on an 8 s loop. A low swell builds, rears up, curls over with clawed foam fingers, holds, then the lip falls on the boat, the claws scatter into foam drops, a splash bursts up, whitewater spreads and sinks, and the swell builds again. Banded blues, a white foam lip, a red sun, small Fuji, swells that slide a whole cell at a time, a boat of rowers on the middle swell. The koi is gone |
| Rock Concert | Smooth beams and a moon-like boulder | A truss, four beams that sweep through three angles, speaker stacks, footlights, a crowd with two hand poses, rising notes, a rolling boulder in four frames |
| Rainforest Canopy | Blurred canopy | Leaf clumps, vines in two sway poses, big drooping leaves, light shafts, a fern floor, a frog that blinks and puffs, a morpho butterfly |
| Pegboard | Repeated wrench icons | A pegboard of drawn tools on hooks (wrenches, hammer, screwdrivers, pliers, tape, saw, mallet, level) with shadows, a wrench that swings, a lamp, a moth, a bench with a vise |

## Rules kept

Hard pixel edges, one cell grid (`bgCel`), dark outlines on objects, 3+ shades a colour, dithered fades instead of gradients or glows, motion only by drawn frames or whole-cell steps, every loop wraps (drifts leave and enter off screen, the falling apple is replaced by one that ripens). Below the line each scene goes dark so the jar reads, like the v1.176 backgrounds.

## Frame time

Median / 95th percentile ms per frame, 396 x 740 at 2x, after the caches are warm, measured with @napi-rs/canvas (no browser was available). For scale: Treehouse 0.06/0.10, Thunderhead 0.16/0.32, Babylon 0.07/0.12.

| Background | Old | New |
|---|---|---|
| Daybreak | 0.03/0.05 | 0.05/0.11 |
| Orchard Sky | 0.06/0.09 | 0.05/0.07 |
| Midnight | 0.28/0.49 | 0.17/0.32 |
| The Deep | 0.10/0.18 | 0.09/0.12 |
| Melon Patch | 0.76/1.37 | 0.08/0.11 |
| Notebook | 0.04/0.06 | 0.19/0.23 |
| Throne Room | 3.51/3.74 | 0.03/0.04 |
| Sunset | 0.08/0.10 | 0.03/0.04 |
| Great Wave | 0.86/0.96 | 0.03/0.04 |
| Rock Concert | 0.12/0.16 | 0.19/0.22 |
| Rainforest Canopy | 10.57/18.59 | 0.02/0.03 |
| Pegboard | 6.94/44.72 | 0.05/0.06 |

## Not checked

No real browser or phone was available, so nothing was run inside the game itself. The scenes were rendered with the game's own `draw.js` code under @napi-rs/canvas at phone size, at boss zoom, in the Looks preview and under reduced motion. The preview page runs the same code in a browser.
