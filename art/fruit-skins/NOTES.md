# Fruit skins and a new watermelon (22 Dec 2026, art only)

Dee asked for skins that are truly new drawings, with the essence of his own fruit (the game's mascots), and a proposal for the watermelon, which he calls his weakest. **Nothing is wired into the game.** `fruits.png` is untouched.

Live preview: `preview.html` (serve the repo root, open `/art/fruit-skins/preview.html`). Stills: `sheets/`, Dee's row over the new one at 4x.

## What was kept, what is new
Kept: his silhouettes (each size's outline comes from his sprite), each fruit's face and tilt (the apple's sideways grin and tooth glint, the lemon's squint and pout, the pear's tired bags, the pineapple's yawn, the peach's wink and kiss, the rockmelon's long flat smirk), the size grid, tinted outlines, light from the upper left with one checker step between shades, and roughly the colour of each size so the chain still reads. New: every body, material and prop, drawn sprite by sprite in `src/`.

Dee likes all four skins (22 Dec) and chose to keep the second watermelon draft (23 Dec). Dee then asked for the Watermelon in each skin to match the new one, so all four carry its face (shut arches with lashes, freckles, the flat dark grin with a glint): `sheets/five-watermelons.png`. Dee approved those four too (23 Dec). The other ten fruit of each skin did not change. Nothing here is wired in: that still waits for Dee's word.

| File | Skin | Idea |
|---|---|---|
| `fruits-cut.png` | **Fresh Cut** (`cut`) | sliced open, the face made of what is inside: pips for eyes, the pineapple ring's hole as the yawn, the rockmelon's seeds as teeth |
| `fruits-sweet.png` | **Sweet Tooth** (`sweet`) | desserts: gumdrop, doughnut, jelly, lemon meringue tart, choc-dipped orange, toffee apple, creme brulee, upside-down cake, peach melba, melon pan, ice cream bombe |
| `fruits-tide.png` | **Low Tide** (`tide`) | sea creatures: waratah anemone, nudibranch, octopus, pufferfish, clownfish, crab, blobfish, pineapplefish, jellyfish, green turtle, parrotfish |
| `fruits-rogues.png` | **Rogues' Gallery** (`rogues`) | the bosses: The Thief, The Glutton, The Storm, The Clock, The Gambler, The Reaper, The Auditor, The Quarry's foreman, The Orchard Queen, The Miser, The Melon Queen |
| `fruits-melon.png` | **the new watermelon** (Dee approved this draft, 23 Dec) | Dee's strip with only the Watermelon changed (second draft: Dee found the first one creepy, with its lipstick, separate teeth and heavy red lids): happy shut arches with lashes and a sweep of pink, Dee's freckles and tilt, a grin in one flat dark shape with a glint like the apple's, stripes that stop short of the face, a stalk and leaf. When Dee says to wire it in, it can replace `fruits.png` as is |

## Format
Each strip is laid out exactly like `fruits.png`: 434x60, widths in `ARW`, the 11 fruit then the rock (the game's own, unchanged). `skins.js` holds the four `COS.fs` entries (`FSN`): `im` = the strip, `ow:1` = keep its own colours, `r` = the ramp the format asks for.

## Wiring in (only when Dee says)
1. Copy the strips to the repo root, add them to `CORE` in `sw.js`, put the `FSN` entries into `COS.fs`.
2. `draw.js`: a loader, `const FSI={},fsIm=s=>FSI[s.im];`, that loads each strip in `artLoad` and calls `skinBuild();frIcons();cosIcons();` once they are in (the Fruit skins menu draws its tiles once, so they must be loaded first).
3. `skinBuild`: `if(!artIm||!artIm.complete||!SPR[0])return;` becomes `const im=s.im?fsIm(s):artIm;if(!im||!im.complete||!SPR[0])return;` and its `x.drawImage(artIm,o,0,...` becomes `x.drawImage(im,o,0,...`. Nothing else changes: `drawFruit`, `ARS`, gold fruit and mould work as they are.
4. An award for each (`LOCK`), a `LOG` entry, version and `CACHE` bumps. Award ideas: Sweet Tooth for the Sweet Tooth charm, Low Tide for The Tide or the Kraken, Fresh Cut for the Paring Knife, Rogues' Gallery for beating every boss. Dee picks.

## How they were checked
- Every sprite at 8 to 16x beside Dee's, plus `src/audit.py`: no gap in the silhouette, every outline closed, nothing touching the canvas edge uncovered, no loose pixels, no half-transparent pixels.
- All five strips in the real game in Chromium at 412x839 (the strip served in place of `fruits.png`), a jar with 14 fruit, turned as they roll: no page errors, sizes and contact unchanged (`artFit` within 0.01 of his).
- The two `skinBuild` changes above, run on the game's own function: all 11 sprites built for all four skins, the Watermelon compared pixel by pixel with its strip.
- Not checked: a real phone, and each fruit variant's overlay (Ghost, Glass, Thorny and so on) over the new sprites.

`python3 src/build.py` (needs Pillow) redraws every strip and sheet.
