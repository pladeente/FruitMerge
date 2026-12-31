# The twelve older jar rims in pixel art (1 Jan 2027, drawn against main v1.300.3)

Art only. Nothing in the game has changed on this branch: copy the files, never merge it.

- `jar-rims.js`: the art. Goes in the repo root, loads after `draw.js`, before `backs.js`.
- `wire.patch`: the five small edits it needs, against main at 10501e2 (v1.300.3).
- `jar-rims-old-new-phone.png`: the real game at phone size, old beside new, with the three that were already pixel art.
- `jar-rims-old-new-close.png`: the same close up, on a short jar.
- `jar-rims-moving.gif`: the five that move.

## The ladder

Rarity is the one on the Skins screen (the award's `tr`).

| Rarity | Skins | What they get |
|---|---|---|
| Rare | Gum Tree, Cobblestone | A drawn band and a few small natural pieces. Still |
| Epic | Pink Ceramic, Deep Glass, Velvet, Steel, Planks, Golden, Oni | A band in its own material, four corner fittings and a centre piece. Golden and Oni move, as before |
| Legendary | Melon Rind, Specimen Jar, Crystal | Band, corners, centre piece and the inside of the glass are all drawn, and all three move |

Gilded, Event Horizon and Monolith (Legendary) are untouched. So is the Plain Jar, which is still smooth.

## Each one

- **Gum Tree:** cream bark coming off in patches, two scribbly moth trails, the green lip kept. Red blossom sprig top left, gumnuts bottom right.
- **Cobblestone:** round stones in three greys that stand proud of the frame, moss, a daisy.
- **Pink Ceramic:** painted glaze with flowers and dots, a china blossom on each corner, a money box slot with a gold coin (it is the Piggy Jar's).
- **Deep Glass:** thick navy glass with trapped air, brass clamps, a porthole. The two reflections are kept.
- **Velvet:** buttoned velvet between gold ropes, tassels, an amethyst brooch.
- **Steel:** bolted plates, gussets with hex bolts, a red spanner.
- **Planks:** crate boards of different lengths, iron straps, rope handles, a cherry on the label.
- **Golden:** bullion laid end to end, a stack of three bars, coins on the corners. The sheen and five sparkles are kept.
- **Oni:** red lacquer with waves, gold fittings, two horns, three blue flames going round.
- **Melon Rind:** striped skin, white rind, red flesh that runs on into the glass with seeds. Vine leaves and a flower on top, a slice on each bottom corner. The stripes creep round, juice runs down the glass, two glints run the other way.
- **Specimen Jar:** a pipe of fluid with bubbles and measuring marks, a flask on each corner (fern, beetle, cut fig, seed pod) turning slowly, a pinned butterfly. **It did not move before:** the last line of `jar-rims.js` sets its Animated tag. Take that line out to leave the tag off.
- **Crystal:** cut crystals pointing outward, a gem on each corner. The colour runs round the frame, points flash, a split beam crosses the glass.

## Wiring (what `wire.patch` does)

1. `index.html`: `jar-rims` after `draw` in the script list. `sw.js`: `./jar-rims.js` in `CORE` (bump `CACHE` with the release as usual).
2. `draw.js`: the old smooth code for these skins comes out of `drawJar`, with `oniP`. The three tests for `'prism'` become `'crystal'`, so the Hourglass, Greenhouse and other shapes still borrow Crystal's changing colour.
3. `app.js` and `pcmenu2.js`: the Skins preview is drawn 4 px shorter, so the bottom corners are not cut off.
4. No change to `COS` by hand: the end of `jar-rims.js` gives each skin its own `k`. Names, `f`, `i`, `e` and awards stay.
5. `ARCH.md` and `CLAUDE.md` need the new file in their lists. No save or database change.

## How it is drawn

- The grid of the three good ones (`jsQ`, 3 px on a phone). `jrDef(k,{K,A,I,V})`: K the band, A pieces over the glass, I moving parts inside, V moving parts over everything.
- Every picture is kept at one pixel a cell (`jrC`) and blown up unsmoothed in four strips. A zoom never repaints it. All 15 skins together kept 31 pictures, about 3 MB, in the timing run.
- Nothing goes more than 3 cells past the band (5 past the frame). Corner and centre pieces come 3 cells or less into the glass, except the gum sprig and gumnuts (up to 6 at their corner). They are drawn behind the fruit and the danger line.
- Reduced motion: everything holds still, and the sheen, drips, bubbles and beam are left out.

## Checked

In Chromium, with `wire.patch` on a copy of main and no page errors: all 12 on a phone upright, Melon Rind and Specimen Jar sideways (844x411), Melon Rind and Crystal on a PC (1366x768), all 15 at the preview size and on the real Skins screen, the Hourglass, Greenhouse, Seesaw, Terrarium, Kennel, Jester and Blender Jars, The Vise, and reduced motion.

## Not checked, and what is weakest

- No real phone: speed was only compared by drawing calls a frame. Melon Rind makes 33, Crystal about 210, Event Horizon already makes 719.
- `tools/check/run.js` was not run. The other jar shapes and bosses were not looked at with these on.
- **Weakest:** Oni's waves read more like a weave, because the band is only two or three cells deep. Gum Tree's band is quiet on the cream background. The bottom edge of every skin is thin (three cells) and the drops bar sits right under it.
- The Hourglass Jar's pinched glass is still the game's own smooth curve in the skin's colours.
