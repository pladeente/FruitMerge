# The bag pop-up

Art and animation only (the user, 25 Dec 2026). Nothing in the game loads this folder. The brief: `docs/shop-bag-plan.md` part 4. An open leather satchel seen from the front: flap thrown back, brass plate on the rim, quilted green lining, a row of sewn pockets, a paper card for the chosen item.

| File | What it is |
|---|---|
| `bag.js` | all of it as data: `BGP.P` palette, `BGP.R` rows (run-length), `BGP.F` the pictures, `BGP.LAY` where everything goes, `BGP.MO` the motion, `BGP24` the small button. `bgpGrid(id)` gives a picture as rows of letters |
| `in-place-sideways.png`, `in-place-upright.png` | the states over a real shop and a real jar, with real item icons and text |
| `small-button.png` | `bag0` to `bag4` at 7x, and at 15, 24 and 34 px on cream and dark |
| `bag-clip.mp4` | open, choose two items, Discard, Sure?, thrown away, empty with a moth, close |

## Sizes
3 CSS px a cell, the grid of the end screens and the Scalper, so a 24-cell icon is 72 px. The plan's "one art pixel a cell" at 738x359 would make the icons 24 px: too small to tap, so it was not followed.

- **Sideways** 222x118 cells on a 246x120 screen. **Upright** 137x190 on 137x282: its strap loops touch the screen's edges.
- **Pockets** 28x34, the item's 24x24 window 2 in from the top left, `LAY.pockets3` and `LAY.pockets4` (with the Tote Bag) give each window's corner. Draw `pocket_<rarity>` 3 cells up and left of it, `chosen_<rarity>` 5. The rarity colours are the shop's own (`SFR`).
- **Count** `count` 13 right and 22 down from the window, when more than one.
- **Card** `card_side` 184x49, `card_up` 109x99, drawn only when an item is chosen. `frame_<rarity>` behind its icon. `LAY.text` is x, y and width of the description.
- **Buttons** `btn_use`, `btn_off` (Use, greyed), `btn_discard`, `btn_sure`, `btn_sell`, each but the greyed one with `_down` (pressed). 46x17 cells. `_t` 46x15 for three in a column (sideways with Sell), `_s` 33x17 for three in a row (upright with Sell). No words are drawn on them.
- **Shop or jar:** the same bag. The brass plate shows a coin over the shop (`_shop`) and a pause mark over a jar (`_jar`).
- **Small button** `bag0` to `bag4`, 24x24, the icons' palette. No number on it, by the icon guide: the items sticking out are the count.

## Motion (12 steps a second)
`open`: `_shut` (dropped in by `pop`, offsets in cells), `_lift`, `_near` (`_near4`), open. `close` is the way back. `lift`: the chosen item rises out of its pocket, then `sway`. `discard`: the item's path over the edge and down, with `dust0` to `dust2` at the pocket. `moth`: `moth0` to `moth2` along its path when the bag is empty. Reduced motion: the open bag at once, the item 4 cells up.

## Audit
By script: outlines closed, every letter in the palette. The gold corners of a chosen pocket have no outline on purpose: they are light on the lining. By eye: every state at 3x in place both ways, the button at 15 px on cream and dark. What a stranger would call it: an open bag with things in its pockets.

Found and fixed:
- The empty pocket's fold and loose thread made a smile. The fold is gone.
- The coin on the plate looked like a letter C, now a plain coin. Sideways the plate was squashed, now it hangs over the rim.
- The raised flap had horns at its corners. The shut flap's corners were wavy.
- The upright bag's stitches ran over the outline: more leather at the sides.
- The shut bag showed its lining under the flap, now its leather front.
- Three buttons overlapped sideways: a thinner set.
- The small button's items looked like books, now a ball, a block and a pointed one. With its big handle and keyhole the empty one read as a padlock, and two buckles gave the next try a face: now a short handle and one strap.
