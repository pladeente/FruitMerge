# Profile pictures for the 14 boss awards (30 Dec 2026)

**Art only, nothing here is wired in. Never merge this branch: copy what is needed from it.** Dee's ask of 30 Dec: one moving picture for each award of the 14 newer bosses, 32x32 cells, 16 frames at 120 ms, the first four the best. The awards are in `DESIGN.md`, "Awards for the 14 new bosses" (third list, 30 Dec), on `claude/exciting-shannon-vov9ck`. Drawn from the bosses as they are on main at v1.283.

| id | Award (the picture's name) | Boss (key) | What it shows, and what moves |
|---|---|---|---|
| `ba_web` | The Fly That Got Away | The Weaver (`web`) | She lunges off her web at dawn and her claws shut on nothing; the fly darts ahead with torn silk on his tail and pokes his tongue out |
| `ba_collect` | Nine Tales | Anansi (`collect`) | His nine fruit on a silk thread, Strawberry to Rockmelon, small to big. They go dark, he tells them alight one by one, his eyes follow, then he laughs |
| `ba_bleak` | All That Glitters | Bleak Night (`bleak`) | All grey but five gold fruit. The spiral eyes turn once a loop, a shine crosses the gold, the lids drop, a grey tear falls and turns to gold |
| `ba_rival` | None Shall Pass | The Grandmaster (`rival`) | Two crowned Black fruit charge each other and hit the strawberry knight between them. Sparks, the crowns jump, his jaw drops, his eye burns red |
| `ba_moo` | Nice Bit of Bait | Mooleywonk (`moo`) | A gold apple on a hook. He gapes under it, snaps on nothing as the line is jerked up, and glares orange |
| `ba_lodes` | Opposites Attract | The Lodestone (`lodes`) | A red and a blue fruit between the tips of his magnet rush together and kiss, his filings stand up, then he flips them apart |
| `ba_helix` | Set in Stone | Helix (`helix`) | The DNA trunk winds over the apple her roots hold. Stone climbs from the apple to the top, she stops, it cracks and falls away |
| `ba_kraken` | A Bigger Boat | The Kraken (`kraken`) | It rises behind a cherry in a very small boat and flushes red; the swell runs |
| `ba_whale` | Perfect Storm | The Sky Whale (`whale`) | The whale and its island among four storm clouds, rain, two bolts that light everything |
| `ba_paint` | Primary School | The Portrait (`paint`) | Red, blue and yellow handprints land on the Duchess one at a time; her eyes follow each, she scowls, the paint runs off |
| `ba_masks` | Laugh Till You Cry | The Masks (`masks`) | One face, half Comedy shaking with laughter, half Tragedy streaming tears |
| `ba_neg` | Monkey See, Monkey Do | The Negative (`neg`) | The lyrebird cut down the middle, pale and his brown negative. One wing tosses a rock, the other copies it 4 frames later |
| `ba_beat` | Note Perfect | The Maestro (`beat`) | Four beats a loop: the horn swells, the next lamp lights, a gold note jumps out |
| `ba_slime` | Slime Doesn't Pay | Slime Mould (`slime`) | Behind bars, hands on them, eyes going side to side; a glob creeps down a bar and drops |

## Files
- `boss-awards.js`: `BAP`, the 14 pictures in the `AVD` format (made with `AVP`), and `BAU`, three small helpers. Neither name, no `ba_` id and none of the 14 names is used on main (checked at v1.284).
- `boss-awards.png` all 14, `first-four.png`, `boss-awards.mp4` moving, `every-frame.png` (one row a picture, in the table's order), `beside-current.png` (88, 44 and 32 px next to pictures already in the game and two Horsemen).

## Wiring in, when Dee says go
1. `award-looks.js`, after its `Object.assign(AVD,{...})`: paste `BAU` and `BAP` (not the last line, `module.exports`), then `Object.assign(AVD,BAP);`. `PFA` and `AVP` are already there from `shop-looks.js`: do not paste them again.
2. `rogue.js`, `COS.pf`: one entry each, `ba_web:{n:'The Fly That Got Away',a:1}` and so on. `a:1` = Animated.
3. The awards in `ACH`, each with its `un:'pf.ba_web'`. Own new counters from 0 (Dee's rule of 25 Dec: never retroactive).
4. Weaver, Anansi, Bleak Night and Grandmaster go back to Legendary (Dee, 30 Dec).
5. Look at them on a profile card, in a friends list and inside a few frames on the phone, then the release steps in `CLAUDE.md`.

## Checked
- All 224 frames at 5 to 10 px a cell, and stills at 88, 44, 32 and 28 px. Every cell is inside the 32x32 grid, and frame 15 runs into frame 0 without a jump.
- Drawn by the game's own `avB` in Node, with main's `shop-looks.js` and `award-looks.js` loaded. Each picture takes about as long to build as the Horsemen (40 to 200 ms for all frames on a computer).
- **Not checked:** a browser, a phone, or inside each profile frame.

## Honest view
Strongest: Nine Tales, A Bigger Boat, All That Glitters, Primary School. Weakest at the smallest sizes: The Fly That Got Away (two creatures and thin legs) and Monkey See, Monkey Do (busy tail). Slime Doesn't Pay can read as yellow hair until it moves.
