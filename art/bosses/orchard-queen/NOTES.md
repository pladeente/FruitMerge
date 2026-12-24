# The Orchard Queen as War: notes for building her in

Art and notes only. On `claude/overripe-art-pack` with Dee's yes (25 Dec 2026). Nothing here is in the game: building her in waits for Dee's go. Line numbers are from v1.212.1. v1.213 changed none of the drawing files, and every line the fix looks for is still there.

## What Dee decided
- She is War, one of the four Horsemen (25 Dec).
- Upgrade her, and change the run map to match (25 Dec).

Everything else here is Duet's suggestion, for Dee to judge: the look, the timings, the order of the defeat, the fixes. **Her rule is unchanged:** two bosses at once, both step up in phase 2.

## What changed and what stayed
| Stayed (the game's own code) | New |
|---|---|
| Canopy, tresses, bark arms, twig hands, grassy jar floor, golden apple that falls into the jar, sky and zoom (`BSKYB.queen` 1.1) | Her head: about twice as wide, two forked branch horns, a mane of big leaves, slanted fire eyes with a slit that follows your fruit, berry red war paint and lips, fangs, a crown of thorns with the golden apple |

## Animation
| Clip | What plays |
|---|---|
| `orchard-queen-1-entrance.gif` | She comes down through the leaves with her eyes shut. They snap open at 1.05 s, she roars, the jar shakes |
| `orchard-queen-2-glare-and-roar.gif` | Breathing, the mane stirring, blinking, a snarl with hot breath every 4 to 8 s. She roars each time one of her two bosses strikes (the same `EVS` as today) |
| `orchard-queen-3-phase-2.gif` | Eyes shut, shaking, she burns from the brow outward and autumn spreads through the whole tree from her face. At .95 s her eyes open red and she roars. After that: ember cracks, embers rising, more snarls |
| `orchard-queen-4-beaten.gif` | Shock, the apple drops, her eyes close, the fire goes out from the edges in, she is grey dead wood, her leaves go, a crack runs down her face and the halves fall behind the jar |
| `orchard-queen-5-map.gif` | Her run map |

Stills: `orchard-queen-poses.png`, `orchard-queen-with-boss-pairs.png`, `orchard-queen-beside-other-bosses.png`, `orchard-queen-map-now-and-new.png`, `hidden-face-now-and-fixed.png`.

## The hidden face: a real bug in the game's code, not only with The Negative
**Why:** `fxNew().arena` (fx.js 467 to 468) draws every scene's `bg0`, then every scene's `bg`, each in the order the files load. Her face, canopy and arms are in her `bg0` in fx.js, so they go first. A boss that paints a whole room later paints over her.

**How much of her face shows today (measured, old face, 412x687, 4 s in):**

| Boss | Face showing | Its room is in |
|---|---|---|
| The Negative, The Grandmaster, The Weaver, The Mirror | 0% | `bg` |
| Helix | 0% | `bg0` |
| Slime Mould | 52% | `bg0` |
| Bleak Night | 89%, and half her frame gone | `bg0` |
| Mooleywonk | 100%, but her arms and much of the frame covered | `bg0` |
| The Vise | 100%, its walls cover her arms (its rule, leave it) | `bg` |

All other bosses in her draw leave her whole, or cover a little by standing in front, as meant. The Maestro, Anansi, The Sky Whale and The Portrait already drop their own room on her jar ("the room is hers").

**The fix, tried in memory (`source/fix.js` has the exact text to find and replace):**
1. fx.js, before `fxNew`: `const fxQn=()=>!!(FXC&&FXC.S.B_queen&&FXC.S.B_queen.p>0);`
2. fx.js `arena`, at the start of the drawing: when `fxQn()`, move `B_queen` to the end of `b0`, and draw The Mirror's `bg` before everything else and take it out of `b1` (his mirrors are his rule, so they stay, behind her). This also puts right Helix, Slime Mould, Bleak Night and Mooleywonk with no change to their files.
3. boss-negative.js `bg`: `if(!fxQn())` before `c.drawImage(T.B,Y.ox,Y.oy)`.
4. boss-rival.js `bg`: the same before the salon, the darkening and the candle flames.
5. boss-weaver.js `bg`: the same before the garden image.

**With the new head and the fix**, her eyes show with every boss (each measured with Cold Snap or The Taxman beside it). The least: The Sky Whale 70%, The Weaver 80%, The Portrait 83%. Two of the tallest together (The Sky Whale with The Portrait) still hide much of her on a small phone. On The Negative's own turn you see only his side, as today.

The new head without the fix is still hidden, so do both in one go.

**Helix** also has a bigger sky (1.5), which left her canopy hanging in the wrong place. The new `lay` reads it.

## Files and wiring
- `orchard-queen.js`: her parts, `OQN`. Needs `NBK`. One cell = one boss cell. `x` 0 is the middle of her face, `y` 0 the line under the score panel.
- `orchard-queen-scene.js`: replaces `lay`, `face`, `bg0`, `tick` and `ev` of `FXS.B_queen`, and sets `FXBD.queen` to 3.9 (was 3.4). Timings are at the top.
- `queen-map.js`: replaces `MPF.queen` in mapset.js. Made from main's version, which is newer than `art/maps/queen-map.js` on the art branch.

1. Put `orchard-queen.js` and `orchard-queen-scene.js` in one file, `boss-queen.js`, loaded after `boss-maestro.js` (the kit) and with the other bosses. The other files' `FXS.B_queen.EVS.push` lines stay as they are: `EVS`, `CP`, `build`, `back` and `front` stay in fx.js.
2. Delete her old `lay`, `face`, `bg0`, `tick` and `ev` from fx.js (6552, 6572 to 6606, 6621 on) once the new file works.
3. Swap `MPF.queen` in mapset.js. It runs the first time her map is asked for, so `OQN` only has to be loaded by then.
4. `index.html`, `sw.js` `CORE`, `fxlab.html` (load the file, card `bqueen`).
5. The fix above.
6. `rogue-ui.js` 484: the game over picture starts at map row 70 for her. Her crown now starts at 68.
7. `BOSSES.md` "The Orchard Queen", `ARCH.md` file table, a `LOG` entry.
- To match her later: her icon (`icons.js`). The War profile picture has her old calm face shape, with the same leaves, blossom and golden apple.
- Her sounds are off with the rest. New moments: eyes open 1.05 s, roar 1.2 s, phase 2 roar .95 s, the split 2.85 s after she is beaten.

## Her map
Same orchard. Her head is drawn from the jar parts at 7/10 size with the game's `NBM.shrink`, with fangs and pupils drawn by hand over it, because they were lost at that size. She drops into the tree when you reach the boss stop, as today. One lantern moved so it does not cover the jar 2 sign. The loop is 8 s. Poses are painted a slice at a time while the shop is open (`mpWarm`).

## Speed (Node on a server, software canvas, 824x1374, all her parts together)
| | Now, average ms a frame | New, average ms a frame |
|---|---|---|
| Settled | 2.5 | 0.8 to 1.2 |
| Phase 2 change | 2.9 | 1.6 |
| Phase 2 settled | 2.7 | 0.8 |
| Beaten | 2.1 | 0.8 |

- For about 6 seconds after she arrives, and again after phase 2 starts, she paints coming poses, one every third frame. Those frames cost up to about 25 ms here and a phone is slower. If it stutters, spread `jobs` wider (`s.jn0%3`).
- The first frame of her jar costs 350 to 500 ms here, new and old alike: it is the canopy being painted (`build`). It is not part of this work, but it is worth fixing.

## Found on the way
Held sideways, her canopy stops in a hard square edge today. The new `bg0` carries it on to both sides of the window. Checked by imitating sideways, not in the real layout.

## Tested
The game's own code in Node with a bot dropping fruit: every boss in her draw beside her, and 15 or so pairs looked at by eye. Upright at 360x640, 412x687, 411x844 and 480x1000. Starting in phase 2 (Ripeness 8). Reduced motion. The map standing and walking.

## Not tested
A real browser or phone, the real sideways layout with its panels, PC, fruit skins, sound, a run saved and loaded in the middle of her fight, and all three bosses at Ripeness 8.
