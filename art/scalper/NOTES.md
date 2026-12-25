# The Scalper

Art and animation only (the user, 25 Dec 2026). Nothing in the game loads this folder. The brief: `docs/shop-bag-plan.md` part 4. A red fox (invasive in Australia): purple trilby with a ticket in the band, gold tooth, long coat with goods pinned to a purple lining, black paws, a suitcase with stickers. The coat and lining are the ones on the Unfair Scalper icon.

| File | What it is |
|---|---|
| `scalper.js` | all of it as data: `SCP.P` palette, `SCP.R` rows (run-length), `SCP.F` 61 pictures, `SCP.S` the loops, `SCP.L` his lines, `SCP.W` the 4 places. `scpGrid(id)` gives a picture as rows of letters |
| `poses-1.png` to `poses-3.png` | the 41 portrait poses at 3x, numbered |
| `map-sheet.png` | the 14 map pictures at 14x, numbered |
| `in-place.png` | how it sits held sideways (738x360) and upright (411x844), with real item icons. The brick wall is only for this picture |
| `scalper-clip.mp4` | 29 seconds: hello, laugh, coat, idle, a sale, no sale, sold out, goodbye |

## Sizes
- **Portrait** 136x114 cells, at 3 CSS px a cell (the end screens' grid). He is 66 cells to the top of the case. The bottom of the picture is the bottom of the open case.
- **Places** 28x28 each, at x 6, 38, 70, 102, y 76. An icon at 24 cells sits 2 in. His paws (y 72 to 79) lie over the top edge of places 2 and 3: draw the item first, then the paws, or the item covers his fingers. Pictures for a place on its own: `well_empty`, `well_chosen`, `well_sold` (30x30 with its outline).
- **Speech box** `box_side` (tail to the left, he stands on the left) and `box_up` (tail down, he stands below), `plate` 46x11 on its top edge. Text starts 8 cells in from the side and 12 down, two lines, a third fits.
- **Map** 18x17 cells, feet at the bottom middle, no ground and no shadow. He leaves to the right: mirror `m_go0` to `m_go2` to leave to the left.

## Loops (12 a second)
`idle`, `talk` (3 mouths and shut, with and without a raised finger: play while the letters type, then `idle`), `laugh`, `opencase` (shut, latches up, front falls, open), `coat` (opens one side, 4 goods pinned in it), `sale` (flips a coin, catches it, pleased), `nosale` (taken aback, teeth, arms crossed, looks away), `soldout`, `bye` (lifts his hat, winks, pulls it down), `map_idle` (blink, looks both ways, a peek inside the coat), `map_psst`, `map_leave`. Reduced motion: `idle0` and `m_stand`.

## Lines
8 moments, 3 or 4 each, in `SCP.L`. The first hello is the user's, word for word, in three beats. *Stars* mark the words he leans on. A list of more than one string is spoken one box after the other.

## Audit
By script: every picture's outline closed (no colour next to a see-through cell), every letter in the palette, every loop's pictures exist. By eye: all 41 portrait poses at 3x and 5x, the map set at 14x, in place at phone size both ways. What a stranger would call him at map size: a fox in a hat.

Found and fixed:
- The sleeves were puffed like a down jacket and the cuffs like balls: flatter light, turned-back cuffs with a button.
- The paws were ribbed like bones: warmer shades, softer lines.
- An open mouth ran past his chin: the jaw drops with it.
- The ticket's marks came out as a squiggle, now one punched hole. The marks then sat outside the hat for a while: removed.
- The melon sticker on the case looked like a smiling face, now two cherries. The cross looked like a first aid kit, now a star.
- The arm hid the goods in his coat: arm raised, goods hung lower.
- The lifted hat was cut off by the top of the picture: lowered.
- On the map the brim's black shadow made him a masked raccoon: dark red fur shadow, more orange, a smaller nose. The tipped hat had lost his ears.

Not checked: inside the real game, since nothing is wired in.
