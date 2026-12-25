# Crate cracks

Art only (the user, 25 Dec 2026). Nothing in the game loads this folder. The crate now opens with three taps, so each of the 8 tiers in `CRSP` (`icons.js`) gets two drawings between whole and burst.

| File | What it is |
|---|---|
| `crates.js` | `CRK[tier].K1` and `.K2`, 32x32 letter grids. The letters are the tier's own `p` in `CRSP`, so no new colours. `.` is see-through |
| `preview-cream.png`, `preview-dark.png` | every tier: whole, tap 1, tap 2, then the game's own cracked frame `K` as the third tap |
| `crates-clip.mp4` | every tier opened, on the end screens' floor, in the order of `CRSP` |

- **K1, after the first tap:** a dark crack runs in from the right edge, wide at the edge and thin at its tip, and one nail stands half out of the lid. No light yet.
- **K2, after the second:** the crack runs right across with light in it, the planks split up and down from it, a splinter sticks out each side, the nail is gone (its hole stays) and the lid's right corner is up with light under it.
- `L` and `M` are the light, coloured at run time the same way as in `K` (red for the cursed crate).
- The crack follows the same line as `K`, `T` and `B`, so nothing jumps between the taps.
- Everything below the lid stays in the cells of `C`, so the crate does not move between frames.

## In its own material
Wood, charm, tool, orchard: grey iron nails. Gold: a gold nail. Rare: a pale steel one. Cursed: a purple nail, and a crack with a lit purple edge, since a dark one can't be seen there. Its eyes are lit in K1 (`C1`) and blaze in K2 (`C2`). Melon: no nails, so a chip of rind comes off the corner, the crack shows pink flesh with a white rind edge, and it drips.

## Audit
By script: every letter is in its tier's palette, 32 rows of 32, no loose cells, outlines closed except where light or flesh reaches the edge on purpose and at the tip of the right splinter. By eye: all 16 at 10x beside whole and burst, then moving on the floor.

Found and fixed:
- The first nails read as a mushroom, then an arrow. Now upright with a flat head.
- The cracks were a checker of dark and light cells, now one solid line.
- The light under the lid was a white block, now a wedge.
- The cursed crate's crack made a smile under the skull, and the melon's cut its slice in half. Both cracks start further right.

Not checked: inside the real game.
