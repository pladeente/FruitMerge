# Icons at 24x24

Art only (the user, 25 Dec 2026). Nothing in the game loads this folder. **The rules are `docs/icon-style.md`, and nothing else.** Order: `docs/icon-list.md`.

**State: batch 1 (the 12 test icons), first try, with the five fixes of `docs/icon-style.md` section 10. Waiting for the user's yes. Nothing else is drawn until then.**

A second try gave the objects faces. The user rejected it on 25 Dec. Nothing from it is kept.

| File | What it is |
|---|---|
| `icons24.js` | `PXP24` (52 colours: the 28 of `PXP` unchanged, 24 new) and `PXD24` (24 rows of 24 letters, same ids as `PXD`, `.` is see-through) |
| `audit-batch1.png` | the audit sheet: 14 px a cell, columns A to X, rows 1 to 24, so a fault can be named as "3, F7" |
| `batch1-old-new.png` | each old icon beside its new one, 10 px a cell |
| `batch1-sizes.png` | the new icons at 15, 24, 34 and 72 px on cream and dark, at a phone's 3x density |

Free letters for later batches: `Q` and the digits `1` to `9`.

## Batch 1

Unchanged from the first try, cell for cell: `honey`, `chain`, `magpie`, `kintsugi`, `corch`, `midas`, `volcano`.

- `juicer` the orange wheel hangs on the rim. The wall of the glass runs up its slit to the middle: the outside half is in front of the glass, the inside half is seen paler through it. The straw goes down to the juice.
- `shears` steel shanks run from the brass pin into both handles, so metal meets handle with no dark line between.
- `cbomb` a round dark red bomb with an iron neck. The green stem is still the fuse.
- `sauce` new object: a sauce bottle, green cap, cream label with a chilli. The old grid was a chilli on its own.
- `phoenix` same bird and pose: gold wings, crimson body, orange tail and crest. Wings and tail now join the body without a dark line.

## Audit

By script: 24 rows of 24, every letter in `PXP24`, no colour touching a see-through cell or the edge of the grid, no stray outline cells, how many pieces are left with the outline taken away. By eye: at 12x beside the old icon, as black silhouettes, at 15 px pixel for pixel, at 15, 24, 34 and 72 px on cream and dark, and all 12 on one sheet.

First try, found and fixed: Chain ran off two edges. Honey Pot had no lip and read as a pudding. Magpie's toes merged into a bar. Kintsugi's lowest seams tangled. Cherry Orchard had no bottom outline. Volcano's left ember was joined to the flame. One-cell outline gaps on Magpie, Cherry Orchard and Midas.

The five fixes, found and fixed on the way:
- Juicer: the juice was so high that the inside half of the wheel hardly showed. Lowered one row. One colour too many (15), now 14.
- Cherry Bomb: the neck leaned so far over that it flattened the right side of the ball. Turned more upright.
- Hot Sauce: the cap hung on by outline alone, now it meets the glass. The chilli on the label was a smear, redrawn thicker.
- Phoenix: three gaps in the tail's outline closed.

Does not fully meet the guide, left as it is because the guide says to keep the icon:
- Cherry Orchard: the right cherry's stem touches the leaf and the cherry only through the outline, so on a dark ground it floats.

Not checked: inside the real shop, since nothing is wired in.
