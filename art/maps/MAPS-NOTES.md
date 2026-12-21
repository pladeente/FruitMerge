> **In the game since v1.188:** the hooks are folded into `maps.js`, the kit is `mapkit.js`, the 30 maps of released bosses are in `mapset.js` (one `MPF.<id>` each). Change those there, these files are the originals. The new bosses' maps still wait here.

# Boss maps: how they plug in (18 Dec 2026)

All 34 boss maps are drawn: the 30 bosses in rogue.js (twins, fog, glut, sticky, lock, mirror, hour, swarm, rot, tax, clock, gamble, miser, ice, stone, prune, storm, thief, tide, wilt, dark, collect, slick, lid, audit, vise, vamp, melon, queen, reaper) and the four new bosses (kraken, lode, slime, bleak). Each file sets `MAPS.<id>` and replaces the current entry for that boss in maps.js.

## Files
- `map-hooks.js`: overrides `mpBg`, `mpSpr`, `mpSg`, `mpSP`, `mpDraw` so a map can bring `world()`, `fore()`, `sign(k)` and sprites with a ready canvas (`cv`) and `bk:1` (drawn behind signs, player and fore). Maps without these draw exactly as before.
- `map-kit.js` (`MK`): shared drawing kit (sky, terraces, walls, lane, signs, clouds, props) and `MK.boss(o)`, which captures a boss from its own jar scene (`FXS.B_<id>`) at 1 boss cell = 1 map cell, so every boss keeps its true size relative to the others.
- `<id>-map.js`: one file per boss.
- `MK.setK(col)` sets the outline colour for what is drawn until `MK.setK()` resets it. Bleak Night (grey) and Slime Mould (dark green) use it so no purple outline shows.

## Wiring into the game
1. In index.html load, after maps.js: `map-hooks.js`, `map-kit.js`, then the map files (or fold them into maps.js in that order).
   The four new bosses' maps need their boss files from art/bosses/ loaded first (kraken, lodestone, slime-mould, bleak-night and their scenes, after fx.js) and their BOSS entries in rogue.js. Each map file only captures from `FXS.B_<id>`, so wire the boss before its map.
2. Add the new files to `sw.js` CORE and bump CACHE.
3. Nothing else changes: stop positions, path and sign sizes are the same, so taps land where they did.

## Looping (Dee's ask: nothing may visibly restart)
- Clouds, mist, leaves, forms, bugs and balloons drift and wrap only while fully off the map (`MK.drift`, `MK.clouds`).
- Everything else runs on whole cycles of the continuous map time (sines, `floor(t*f)%n`), including lightning, cuckoo, gears (one tooth per cycle) and clock hands (one turn a minute).
- Each boss loop is N captured frames; the last 6 dissolve into the first with a Bayer dither, as the jar fades do.
- Fixed 18 Dec: `MK.boss().frame()` now wraps the frame index when asked for an earlier time than it started at (mpSP samples t 0.2 to 3.7 while the live clock is far ahead). Before this the sign placement could throw on a map opened after a long session.

## Frame time (headless, 8 device px a cell, median of 120 frames after the boss loop is cached)
| map | new ms | current ms |
|---|---|---|
| twins | 0.16 | 0.10 |
| fog | 0.15 | 0.18 |
| glut | 0.17 | 0.10 |
| sticky | 0.17 | 0.14 |
| lock | 0.23 | 0.16 |
| mirror | 0.64 | 0.31 |
| hour | 0.21 | 0.11 |
| swarm | 1.38 | 0.58 |
| rot | 0.22 | 0.21 |
| tax | 0.51 | 0.18 |
| clock | 0.28 | 0.16 |
| gamble | 0.17 | 0.10 to 0.2 |
| miser | 0.20 | |
| ice | 0.35 | |
| stone | 0.16 | |
| prune | 0.18 | |
| storm | 0.38 | |
| thief | 0.26 | |
| tide | 0.30 | |
| wilt | 0.28 | |
| dark | 0.30 | |
| collect | 0.21 | |
| slick | 0.32 | |
| lid | 0.24 | |
| audit | 0.22 | |
| vise | 0.29 | |
| vamp | 0.22 | |
| melon | 0.32 | |
| queen | 0.38 | |
| reaper | 0.27 | |
| kraken | 0.29 | 0.23 (plain map) |
| lode | 0.35 | 0.16 (plain map) |
| slime | 0.30 | 0.20 (plain map) |
| bleak | 0.24 | 0.20 (plain map) |

The current maps for the 30 old bosses run 0.10 to 0.58 ms.

One-time costs: the world bake is 200 to 600 ms in the Node canvas shim (expect much less in Chrome). Boss loop frames are captured as they first show, at most about 10 ms a frame while behind and 4 ms otherwise, for the first few seconds.

## Per boss
- **Fog** wraith from its jar scene rising from a fog pool; graveyard, mist banks, wisps, crow, lamp.
- **Glutton** whole worm body spans the floor (it is that big in the jar); bug-size forest floor at sunset.
- **Syrup** imp from its bottle; maple wood, sugar shack, tapped trees dripping.
- **Padlock** uses the game's own `lock` sprite on the vault door plus the gremlin mini scene (M_lock), since the boss has no body of its own.
- **Mirror** hall from B_mirror with the clown in the glass, barker from M_mirror; carnival.
- **Hourglass** is huge (82 x 78 cells with its storm) so the player stands in front of its base at the boss stop.
- **Swarm** jar cloud is a speck field that captures as noise, so the gnat cloud is drawn on the map (150 gnats round a paper nest) and the Swarm's own jar sprites fly and crawl past (wasp, fly, moth, dragonfly, locust, beetle, cricket, spider via `fxI`).
- **Rot** frog held in its idle pose with `fix` (its leap is a jar move); toadstool bog.
- **Taxman**: ATO tower (bg layer) and the Taxman (front layer) as two captures with their jar spacing kept.
- **Clock** owl clock hangs on a carved cuckoo case; the tower's hands turn once a minute.

- **Gambler** to **Reaper**: each world matches its jar arena (casino strip, counting house, frozen pass, quarry, topiary garden, heath storm, old quarter, storm coast, badland, blackout suburb, museum, oil field, jungle temple, business plaza, canyon, bayou, melon patch, autumn orchard, wheat field).
- **Tide** serpent is cropped to drop the jar's own moon, so the map's lighthouse sky stays clear.
- **Wilt** sun, like the Hourglass, covers part of the floor path at its true size.
- **Blackout** needs `lv:()=>({dk:0})` so the jar's darkness doesn't capture.
- **Kraken**: the deep sea bed, a galleon, kelp, an anglerfish and the trench. It is the biggest boss and covers the floor and lower middle shelf. Its capture is the heaviest of all (about 88 ms a frame in Node, 45 frames at tk 2), so expect some stutter in the first 8 s on a slow phone. Its colour bands never repeat exactly, so the loop leans on a 10-frame dissolve (`m:10`).
- **Lodestone**: a scrapyard at dusk with Old Rusty's headlight eyes, the crane magnet and the NO MAGNETS sign. A small boss, true size.
- **Slime Mould**: from the final redesign. Only the `back` layer (the stump) is captured with `pg:.6` so its mould shows. The thread to the score bar is left off the map.
- **Bleak Night**: fully grey, still and quiet, as in Dee's drawing. The moon (bg0) is huge at its true size. Built from the bleak-night files as they stood at 10:30Z on 18 Dec, while that boss was still being tweaked: if the scene changes, re-check the capture box.

## Not checked
- Not run in a real browser or on a phone, and not in the game: the harness is Node with a canvas shim. The live preview page loads the game's real scripts, which is the first real-browser test.

## Update, Dec 18 (Masks and steadier pixels)
- New: maps/masks-map.js, The Masks' theatre. The performers are drawn straight from TMK (theatre-masks.js), so that file must load before the map. If TMK is missing the stage just stays empty. Steady 0.20 ms a frame.
- map-kit.js boss(): a one-frame flicker filter ("steady"). A cell that goes A to B and straight back to A, with B close to A, keeps A. This stops the shimmer that came from shrinking jar art. Turn it off per map with steady:0. Also new: o.around(f) wraps the scene's ticks (the Kraken uses it).
- Kraken map: the colour cycle now loops every 22.5 s, the same as the arm sway (was 28 s, so it never lined up). Captured at 1 tick per frame, 135 frames. The first lap costs about 25 ms per captured frame while it builds, then it is cached.
- Slime map: rechecked against the 11:20 stepped-frame files, loop now 47 frames. No flicker left.

## Update, Dec 18 (walking depth, paths clear of bosses, entrances)
Dee's review: the cherry walked over the Lodestone and the Kraken's head, the Lodestone was cut off, and depth didn't make sense. Fixed on all 35 maps.

### Depth (map-kit.js + map-hooks.js)
- map-kit.js px() now tags each cell: ground layers (sky, stars, ridge, terraces, wall, lane, tufts) write -3, every prop keeps its own id. cv() builds `c.__z` for full-size world/fore grids: each prop (8-connected same-id cells, 3+ rows tall, standing on a terrace) gets Z = its bottom row. Outline cells take the deepest neighbour.
- map-hooks.js replaces mpDraw for maps with world(). Order: bg, bq (fore), bk sprites without z, then one list sorted by z: z-sprites, the three signs (z = their bottom row) and the cherry (z = its feet + .5), then sprites without z, then the arrow.
- After each sorted item is drawn, its box is re-stamped with the static scenery whose Z is greater than its own (mpOcc caches one canvas per map and Z). So the cherry goes behind a sign, crate or wall it walks behind and in front of things it walks past below. No per-prop code needed.
- Any sprite can join the sort by giving it `z` (its foot row). MK.boss() sets z to the boss's bottom row by default (`zb` lifts it, `z` overrides).

### Bosses off the path
- MK.boss takes `q` (cells per map cell, default 4 = jar size). The Hourglass, Storm and Lid use 6, 6 and 5, Gamble, Collector, Tide, Kraken and Taxman 5. The three sky bosses (Bleak Night, Wilt, Cold Snap) use 7, since they rise behind the horizon as the moon, the sun and a peak. Every other boss stays at 4, so relative size holds except where the boss had to shrink to fit.
- Every boss box was re-measured over 48 frames against the jar art. The Lodestone's old box cut off his pointing arm and his zips to the side. It's now [12,24,64,57]. Prune, Thief, Tide and Collector boxes were widened the same way.
- Standing bosses sit with their feet at row 141, to the right of the path, so the cherry stops in front of them at (48,147) and never crosses them. `walk.js` checks this: it walks the cherry over every path sample and flags frames where it stands on a big sprite drawn under it. All 35 pass (the only flags left are mist, light shafts and ground fog the cherry should walk over, and the boss stop itself, where it stands in front of the boss). The Kraken's kelp now sorts at row 150, so the cherry passes behind it.
- The Masks: Comedy and Tragedy moved right (CX 73, 12 apart) and sort by depth.

### Entrances (map-kit.js `enc`)
- 18 bosses wait off the map and arrive when the cherry reaches the boss stop: `enc:{k,dur,shake,from,clip,far}` on the boss line.
  - side (Kraken, Prune): slides in from the right (`from:-1` for left).
  - drop (Lodestone, Hourglass, Gambler, Lid, Storm, Vampire, Queen): falls from above, with a small landing shake where `shake:1`.
  - rise (Glutton, Tide, Bleak Night, Wilt, Cold Snap): rises, clipped at `clip(x)` (the ground, or the horizon for the sky bosses).
  - fade (Thief, Dark, Fog, Collector): dithers in.
- `far` draws something while the boss waits. `MK.swim({y,w,per,dir,col})` gives a small dark silhouette of its live frame that swims across a band and wraps off-screen (the Kraken, along the top of the sea).
- Trigger: the hooks set `MK.ST.ea` (seconds since arrival) every frame. Arrival is `st.cur===2 && !st.walk && st.idx===MPI[2]`. The clock starts on the first such frame and resets once the cherry leaves the stop, so the entrance plays each time the boss stop is reached and the map stays steady after it. Pass `st.ea` to force a time (the preview and tests do).
- In the game: no change needed in mpMount, since its walk already ends with walk 0 at MPI[2] for the boss jar. When the boss stop is the hub's starting point (dW 0), the entrance plays as the screen opens. If you'd rather it waited for the tap on the boss sign, set `st.ea=-1` until the tap and then the time since it.

### Frame time (headless, 4 px a cell)
- Walking: 0.10 to 0.53 ms a frame (Swarm is the highest). At the boss stop after an entrance: 0.14 to 0.8 ms.
- The Kraken still captures its 135-frame loop lazily, about 24 ms per new frame, one every 1/6 s, until the loop is full. During its first entrance that shows as a spike every tenth frame. A browser is likely faster than this harness, but if it stutters, warm it with `X.all(X.n+12)` from requestIdleCallback when the map opens.

### Tools
- walk.js (needs the scratch harness): `node walk.js kraken-map.js out.png` prints any frame where the cherry stands over a big sprite drawn under it and writes 12 walk frames plus 5 entrance frames.
- clipchk.js: reports how far each boss's art reaches past its box over 48 frames.
- screens/walk-sheet-a.png and -b.png: walking and entrance frames for 12 maps.

Not checked: a real browser, a phone, or the game itself. Nothing is pushed.

## Update, Dec 18 (every boss whole, no straight crop edges)

Dee's review: bosses were cut from the jar scenes with rectangles. Every boss is now isolated along its own outline or staged so no straight edge shows. Twins and Slime Mould were the reference.

### Isolation (map-kit.js `MK.boss`)
- `box` captures jar cells, `q` downsamples (4 = 1:1, 5 = .8, 7 = .57).
- `keep:[[x0,y0,x1,y1],...]` (jar coords): only 8-connected pieces touching a keep rect survive, so scenery, stars and jar rims drop out.
- `cut(X,Y)` (jar coords) clears cells, `mask(x,y)` (map coords) hides pixels, e.g. below a mound's top line.
- A canvas-border check (`cutchk.js`) flags any art touching its capture edge. Remaining touches are intentional: audit (desk), miser (cave), vise (off map bottom), lid (arm from off map right), ice (range continues), mirror (booth frame), tide (hump tip in the pool).

### Staging helpers (map-kit.js)
`MK.mound`, `MK.bank`, `MK.pool`, `MK.desk`, `MK.dais`, `MK.cave`, `MK.burst`. Thief has a doorstep canvas (kerb, bin, bin bags), Taxman granite steps, Stone a rubble mound. Each is cached once and drawn as a sprite with its own z.

### Kraken
Drawn procedurally (not lifted from the jar). A dark squid silhouette swims far off behind the reef during the walk, then the full Kraken with all eight tentacles surges in from the side at the boss stop, with an ink burst. Loop and entrance are seamless.

### Miser
`M.pl` hook in map-hooks.js: on arrival a band of goblins runs out of the cave, lifts the player sprite and carries it into the cave mouth where the goblin king waits. Claude Code must let the hook move or hide the player (see `MK.ST.ea`, seconds since arrival, -1 while walking).

### Per boss
- Twins, Slime Mould, Masks, Swarm, Bleak Night, Mirror, Wilt, Lock: fine as is (Lock's floor torch moved off the stop).
- Kraken: redrawn, background silhouette plus full entrance.
- Miser: restaged, goblins carry the player into the cave.
- Gambler: restaged, breaks up through the earth with a dirt mound and flying clods, both arms whole.
- Hourglass, Clock, Lodestone, Reaper, Rot, Sticky, Storm, Vamp, Cold Snap: isolated along the outline.
- Pruner: isolated, the building is gone.
- Audit (desk), Fog (fog bank), Collector (bank), Dark (pool), Slick (pool), Melon (dais), Glutton (mound): staged so the lower edge sits in scenery.
- Lid: restaged, the arm reaches in from off the map with the hand whole.
- Tide: restaged, rises from a tide pool joined to the sea.
- Thief: isolated, on a kerb with bin bags.
- Stone: isolated, on a rubble heap.
- Vise: restaged, both heads rise from below the map.
- Queen: isolated with a leafy hood, on her own trunk behind the stop.
- Taxman: staged on granite steps.

### Dependency
The Slime Mould map needs the 11:24 slime-mould.js from art/bosses (eyes kept in front of the left arm).

### Frame time (headless, warm)
0.11 to 0.61 ms on all 35 (Swarm highest). The first frame of an entrance costs up to about 14 ms once (Slick, Kraken, Thief, Dark) while its cache builds. Pre-warm on map open if that hitch shows.

### Not checked
No real browser, phone or in-game test (the Playwright browser download is blocked here). All checks ran in the node-canvas harness plus the preview page.

## Update, Dec 18 (Dee's second review: Tide, Bleak Night, Melon Queen, Auditor, Storm)

- **Tide:** the serpent now rises out of the open sea, not a tide pool. The shore is a curved cove on the right plus the bottom strip, the jetty runs out to it, and a cached foam ring sits where the neck breaks the water (waterline y 139). Neck masked below the waterline and left of x 65.
- **Bleak Night:** the map frame now repaints both eyes with the jar's own 9x9 spiral (turning a quarter step at a time, following the gaze, lids from the jar state). Done through a new `post(D,w,h,S,t)` option on `MK.boss`, called after isolation with `fx.S[id]`.
- **Melon Queen:** she now sits on a full throne. A cached lower half (gold carved legs with ball feet, red cushion, seat rail, gold belt, green gown with the pink panel and gold hem, slippers) continues the jar frame from row 54 down, on a 3-step dais.
- **Auditor (Start jar gag):** the player stands alone at the stop. When Start jar is pressed her arm reaches over the desk, grabs the player and drags it off the bottom of the map, then the arm returns to her pen. `MAPS.audit.go={dur:.95}`. The game must pass `st.go` (seconds since Start jar was pressed) to `mpDraw` and start the jar `go.dur` seconds after the press. `MK.ST.go` reads it (-1 when not pressed). Without `st.go` the map behaves as before and the jar starts at once.
- **Storm:** the crow now settles higher (at y 84), so its talons hover clear above the player and the stop marker all through its loop.
- Preview: a Start jar button shows on maps with a `go` gag. In Walk the gag also plays 3.5 s into the boss stop.
- Frame time (headless, warm): Tide 0.44, Bleak 0.21, Melon 0.14, Audit 0.15, Storm 0.34 ms.

## Update, Dec 19 (five new bosses of Claude's own design: Maestro, Weaver, Grandmaster, Portrait, Sky Whale)

Each map is a whole world of its own (`world`, `fore`, `sign`, `fx` like the others), with the boss drawn from its own jar sprites, shrunk whole per pose and cached, so nothing crawls. Frames are prewarmed while the cherry walks once `st.cur>=1`. They need `nbmap.js` (shrink, compose, clip) and the boss's sprite file (`maestro.js`, `weaver.js`, `grandmaster.js`, `portrait.js`, `skywhale.js`) loaded before the map file, after `nb-kit.js`.
- **The Maestro, Midnight in the Bandstand Park** (`maestro-map.js`): the city skyline with the concert hall's dome, a bandstand with a lantern inside, a concert-poster column, gas lamps; a round dance floor under coloured bulbs where two ghost couples waltz, a grand piano that plays itself; the orchestra's empty chairs, stands and a cello on the floor. At 2/3 of his jar size on a round podium at (63,141). At the boss stop notes spiral in, five footlights come on one by one, he dithers in, then his gloves pop in and he conducts. The baton is redrawn on the map grid after the hand.
- **The Weaver, the Kitchen Garden at Dawn** (`weaver-map.js`): cottage with a smoking chimney, greenhouse, scarecrow, cabbage rows, three giant sunflowers holding the top of her golden web, silk-wrapped fruit and dew in it, a tiny male on the top thread, butterflies. She sits head-down at the hub at 3/4 of her jar size; the web's bottom anchors are on rows 151/152 so her legs stay inside it. At the boss stop she drops down a dragline from the tallest sunflower, curled up, unfolds and idles on an 8 s loop (a leg feels the web and a tremor runs along the thread).
- **The Grandmaster, the Palace Chess Garden at Dusk** (`grandmaster-map.js`): palace on the horizon, fountain, box hedges, a lawn chessboard with topiary pieces and a stone knight that hops an L and back every 8 s, a chequered marble terrace with lanterns and an urn of roses. At 7/10 of his jar size at (74,150) behind his cabinet. On the walk he is slumped asleep; at the stop the key turns, he sits up, opens his eyes and bows ("Your move").
- **The Portrait, the Painted Field** (`portrait-map.js`): the top of the field is still bare canvas and pencil sketch, the rest painted; giant paint tubes, palette and brushes lie in the grass. She hangs on an easel at the boss stop and the dust sheet slides off when you arrive. Tubes sit clear of the stop-2 sign and the path.
- **The Sky Whale, Above the Clouds at Dawn** (`skywhale-map.js`): an alpine summit over a cloud sea: prayer flags, a cairn, leaning pines, a kite, a windmill, fruit balloons, a hot-air balloon tethered at the bottom, a telescope. On the walk only its island shows, floating on the near cloud bank. At the boss stop the whale rises out of the clouds (0.6 to 2.6 s; the tail comes up separately so its flukes never show early), blows, then idles on an 8 s loop with a song in the middle; the fruit balloons lift with the song. The whale is clipped by the near cloud line (`CL(x)`), so the cloud sea hides where it ends.
- Checked: `--walk` (the cherry over a boss sprite) flags none on all five. Stop medians (headless, warm): Maestro ~1.0, Weaver 0.84, Grandmaster 0.92, Portrait 0.75, Sky Whale 1.7 ms; first frame at the stop 60 to 100 ms once, before the prewarm finishes.
- Preview: the five maps run live on one page with Walk, Stop 1, Stop 2 and Boss (replays the entrance).

## Update, Dec 19 (Kraken shadow, Leech)

- **Kraken:** the far squid shadow no longer vanishes when the player reaches the stop. It dissolves in a pixel dither over 0.8 s (`KFD`), and the Kraken's entrance starts 1 s after arrival (`KED`), so the shadow is gone before the Kraken comes to the player. The whole entrance now ends 1 s later than before. If the game times the jar start off the arrival, add that 1 s.
- **Leech (vamp-map.js):** it no longer uses the jar capture, which showed it sucking on nothing. A code-drawn leech in the jar's palette (olive discs, rings, orange and plum spots, five pairs of red eyespots, pink lamprey mouth) rears up out of a black pool beside the boss stop like a cobra. Its head turns to face the player the whole way down the map (it reads `MPP[st.idx]`), it sways on a whole 4 s cycle, and when the player reaches the stop it rises a little and opens its mouth to show its teeth. It is always there, with no entrance. Frame time 0.15 ms warm.

## Collector is now Anansi (18 Dec, Collector thread)
- The boss maps page's maps/collect-map.js is Anansi's forest (source: ../collect-map-anansi.js); museum collect-map.js in this folder is kept as the old map.
- viewer-live loads game/anansi.js and game/anansi-scene.js after the masks, with game/collect-swap.js and collect-swap2.js around them; view.js use() swaps FXS.B_collect between Anansi (New pane) and the old Collector (Current pane). Keep those lines when you republish index.html or view.js.

## Update, Dec 21 (Helix)
- **Helix, a dead hillside on Mount Ida at dusk** (`helix-map.js`): the Idaean Cave in the top terrace's cliff with an altar, dead olives, standing and fallen marble columns, a dry lion's-head spring, cracked earth, Amalthea's goat chewing on a rock (whole 2 s cycle, blinks every 5 s), grey dust and willow seeds drifting across and wrapping. Green shoots ring the ground at the boss stop. She rises out of it at the stop (`enc` rise, 2.4 s), captured from her jar scene (`MK.boss`, `lay:['back']`) at four sevenths of her jar size (`q:7`, as Bleak Night's moon is shrunk), nearly dead (`lf` 0.12: a few buds, her DNA turning slowly); `z:138` keeps her behind the player. Her drinking roots stay in her jar. After Dee's notes (21 Dec: no face, taller crown) her capture box is taller, `box:[-18,-28,136,126]`, and she stands at `at:[9,83]` so her foot stays where it was.
- Needs `art/bosses/helix.js` and `helix-scene.js` loaded first, and `BSKYB.helix`.
- Checked headless: walk frames and the boss stop (rise, then idle). Stop median about 2 ms in the vm harness (slower than a browser); the first frame at the stop captures her frames once.

