# The Masks (Comedy and Tragedy): done, waiting for the release window

Boss id `masks`, first depth 4, target x.75 (`q`), never a final boss.

## For the release window

- `boss-masks.js` is a new file: in `index.html` after `rogue-ui.js`, in `sw.js` `CORE`, in `fxlab.html` after `fx.js`. `CACHE`, the version, the `LOG` and `CLAUDE.md` are not touched.
- `BOSSES.md`: paste the entry below. `ARCH.md`: a file row for `boss-masks.js`. `RULES.md`: count the bosses again (30 before this one).
- No change to the run save (`RV`) or to `database.rules.json`.
- A new boss in the pool changes which bosses an old seed draws. The Know-It-All award (meet every boss) now needs this one too.

## Entry for BOSSES.md

### The Masks
- **Rule:** You play two jars at once, Comedy (red, game 0) and Tragedy (blue, game 1), each with its own pile. Every 3 drops the curtain falls and you swap. The game you leave freezes exactly as it was. Merges in either count to the one target, too high in either ends the run. **Phase 2, at 1/3 of the target:** you swap on every drop: the lights go out .1 s after you let go and the fruit lands in the other game, keeping its place and speed and touching nothing in the pile it leaves. **Phase 3, at 2/3:** both piles show at 50% and both are live, drops take turns, the plaque on the rim shows which is next, and the piles pass through each other. First depth 4. The badge on the boss icon counts the drops to the next swap.
- **Details:** the pile you bring goes to Comedy, Tragedy starts empty. In phases 1 and 2 tools, pets and charms reach only the game on screen, in phase 3 both. A resting game can not overflow, and gets 1 s of grace when it returns. Out of drops while the hidden game still has something moving: it comes back once so its merges count. As a mini boss: phase 1 only, and you keep the pile on screen when you win. Never paired with another boss (the Orchard Queen's pair, the Ripeness 8 extra rule). The Orchard curse starts at phase 2, so at 1/3. Thick Skin moves both thresholds.
- **Times:** curtain .32 shut, .12 held, .32 open, and it waits for the third fruit to land (1.5 s at most). Blackout .1, .05, .15.
- **Scene:** a theatre behind the jar: valance with a crest, side curtains, backdrop, a spotlight on each player. The one in play performs (idle, jazz hands, clap, laugh, or weep, dab, swoon, reach), the other holds a pose, dimmed, only the eyes following your fruit. Phase 2 the house lights go down and the faces turn manic and wailing, a follow spot stays on the falling fruit. Phase 3 they take hands. Beaten: shock, the masks crack, a curtsy at .4 s, roses, the main curtain from 1.2 s. Jar cleared covers the stage 1.1 s after the target (v1.126), so the curtsy and roses are timed to be seen before it.
- **Code:** `boss-masks.js` (`TMK` the poses, `FXS.B_masks` the scene, `ARENA.B_masks`, `FXBD.masks`, sounds `curtain` and `lightsout`, `MPF.masks` the map). `engine.js`, the names starting `tm`: `tmUp` (a drop), `tmGo` (a swap starts), `tmFlip` (the piles change), `tmPh3`, `tmTick`, `tmBk` (drops blocked), `f.gm` (a fruit's game in phase 3), `f.tp` (passing out in phase 2), `peek().tm` for tests. `rogue.js`: `BOSS.masks` (`d3` is a third phase), `RG.p2at`, `RG.p3at`. `rogue-ui.js`: `p2T`, `p3T`. Preview card `bmasks`.

## Measured

- **Target.** A bot on one boss jar (depth 5, 4 random charms and 1 Orchard item, the same builds for every boss, 60 to 100 jars each). Share of jars beaten, easy target then hard target:

| Boss | Easy | Hard |
|---|---|---|
| The Fog, full target | 60% | 32% |
| The Tide, full target | 59% | 35% |
| The Masks, full target, remembers the hidden pile | 45% | 18% |
| The Masks, full target, forgets it | 43% | 17% |
| The Masks, x.75, remembers | 59% | 37% |
| The Masks, x.75, forgets | 53% | 27% |

  So x.75. With 100 jars each number is good to about 5 points either way.
- **Frame cost**, 2x headless, whole frame, median: 6.6 to 8.5 ms by phase, The Collector 5.4 to 6.6 in the same run.
- **Tested:** all phases at 412x839, 360x740 and 360x640, random builds, seven jars, the mini boss, every tool in phase 3, overflow in both games, a big build. No page errors.

## To judge (the user)

- Phase 3 on a real phone: nothing marks which pile a fruit belongs to, as the spec asks. The way out if it is unreadable: a thin red or blue outline on each fruit.
- The target, by a real player. A bot does not aim or remember as a person does.
- At 360 px the phase 2 tag touches the top of the crest, and the players' heads come close to the valance.

## Changed from the art branch

- The map pair stands further left (`CX` 62, was 73): Comedy was cut off at the right edge. The light pools no longer draw over the players.
- The crest sits lower so the phase tag does not cover it. The curtain and blackout stay inside the jar.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 0, 2, 2, 6, 10, 20, 22 (mean 8.8). The old bosses' mean is 12.3.
- Aims only at the pile on screen: 1, 1, 2, 6, 15, 21, 26 (mean 10.2).
- First depth now 4, suggested 3. Details: `BALANCE.md` "Boss placement".
