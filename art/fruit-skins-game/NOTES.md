# The seven fruit skins already in the game, redrawn (22 Dec 2026, art only)

Dee asked for higher quality versions of the skins that are already in the game, to swap in, keeping the essence of his original sprites, with the watermelons matching his new one. **Nothing is wired into the game.** `fruits.png`, `rogue.js` and `draw.js` are untouched.

Live preview: `preview.html` (serve the repo root, open `/art/fruit-skins-game/preview.html`). Stills: `sheets/` (each skin as it is now over the redraw, 4x), `sheets/all-seven.png`, `sheets/jars.png`. `now/` holds the skins as v1.192 draws them, saved from the game's own `skinBuild`.

## What was there
None of the seven has its own art. `skinBuild` recolours `fruits.png` by brightness through a four colour ramp, and `FSX` adds ivy (Eden) or a ghost pass (Spectral). Silverware and Black and White came out nearly the same grey, and on Spectral and Eden the effect ran over the faces.

## What was kept, what is new
Kept: each skin's name and idea, so nobody loses the skin they earned; Dee's outlines, sizes, faces and tilts (`src/face.py` holds every eye, glint and mouth, read off his sprites); light from the upper left with a checker step between shades. The Watermelon is his approved new one (`fruit-skins/fruits-melon.png`): its shut arches, grin, glint and freckles, and its stripes that stop short of the face, are in all seven.
New: every body, material and prop, drawn fruit by fruit.

| File | Skin | Idea |
|---|---|---|
| `fruits-silver.png` | Silverware (`silver`) | silver, each worked its own way: bead, sugar caster, hammered, fluted dish, tea ball, mirror polish, tarnished, cut pyramids, locket, woven basket, beaded platter |
| `fruits-mutant.png` | Mutant (`mutant`) | green and wrong: third eye, seeds that are eyes, boils, acid, stitches, a tentacle, four tired eyes, tentacle crown, a brain, crocodile hide, slime stripes with an open eye |
| `fruits-gold.png` | Solid Gold (`gold`) | treasure: nugget, diamond seeds, gold beads, a coin, a sun, the golden apple, a chocolate coin, a temple idol, pearls and rubies, bullion, emeralds |
| `fruits-rot.png` | Past It (`rot`) | gone off the way the real fruit does, in its own dulled colours: shrivelled, grey mould, raisin, green mould, blue mould, bruise and worm, brown spots, weeping, brown rot, black spot, split |
| `fruits-mono.png` | Black and White (`mono`) | a silent picture in ink and hatching: sweetheart, bow, big laugh, villain, comic, film noir, tragedian, opera singer, flapper, gangster, star |
| `fruits-eden.png` | Eden (`eden`) | own colours, a different plant on each: blossom, strawberry flower, vine leaves, lemon blossom, orange blossom and bee, the snake, moss and mushrooms, orchids, peach blossom, ivy and snail, morning glories |
| `fruits-spec.png` | Spectral (`spec`) | see-through, tattered hem, lit faces; the stone, pips, segments or core show inside |

## Format
Each strip is laid out exactly like `fruits.png`: 434x60, widths in `ARW`, the 11 fruit then the rock (the game's own, unchanged). Spectral keeps real see-through pixels (body about 67 to 86 percent, like the skin now); the other six are solid. `skins.js` holds the seven entries (`FSG`) with the same ids as `COS.fs`.

## Wiring in (only when Dee says)
1. Copy the seven strips to the repo root and add them to `CORE` in `sw.js`. Swap the seven entries of `COS.fs` in `rogue.js` for the ones in `skins.js` (same ids, so `LOCK`, the awards and a worn skin carry on). If the four new skins from `art/fruit-skins/` go in at the same time, the loader below serves both sets.
2. `draw.js`, a loader: `const FSI={},fsIm=s=>FSI[s.im];`, loading each strip in `artLoad` and calling `skinBuild();frIcons();cosIcons();` once they are in (the Fruit skins menu draws its tiles once).
3. `skinBuild`, three edits:
   - `if(!artIm||!artIm.complete||!SPR[0])return;` becomes `const im=s.im?fsIm(s):artIm;if(!im||!im.complete||!SPR[0])return;`
   - `x.drawImage(artIm,o,0,w,w,0,0,w,w);` becomes `x.drawImage(im,o,0,w,w,0,0,w,w);if(!s.im){`
   - `x.putImageData(d,0,0);` (the first one after `FSX`) becomes `x.putImageData(d,0,0);}`

   So a skin with its own strip skips the ramp and `FSX`. Keep `k:'film'` and `k:'ghost'`: `skinFx` reads them for the film scratches and the wisps in the jar.
4. **Keep `r` on `gold`.** `goldSpr` reads `COS.fs.gold.r` to colour gold fruit in play, whatever skin is worn, and it works from `fruits.png`, so gold fruit look as they do now. With Solid Gold worn, a gold fruit is still drawn by `goldSpr`, so it shows the plain gold look with its ring among the new sprites. Whether gold fruit should use the new art there is Dee's call.
5. If `fruits-melon.png` replaces `fruits.png`, the gold Watermelon follows by itself.
6. Once all seven are in, `FSX.leaf`, `FSX.ghost` and the ramp have nothing left to do and can go. A `LOG` entry, version and `CACHE` bumps as always.

## How they were checked
- Every sprite looked at enlarged (8 to 14x) beside Dee's and at jar size. `python3 src/audit.py`: all 77 pass (no gaps in the silhouette, closed outlines, nothing pale on the canvas edge, no loose pixels, no half-transparent pixels outside Spectral). Spectral's hem is cut into the silhouette on purpose, as it is now.
- The `skinBuild` edits above were run on v1.192's own code (Node with a canvas library): 11 sprites built for each of the seven, each matching its strip, then drawn by the game's own `drawFruit` in a pile the game had settled (`sheets/jars.png`).
- Not checked: the full game running in a browser, a real phone, the film and wisp effects moving over the new sprites, and the variant overlays (Ghost, Glass, Thorny and so on).

`python3 src/build.py` (needs Pillow) redraws every strip and sheet but `jars.png`. `src/kit.py` is a copy of the one in `fruit-skins/`, with see-through colours added.
