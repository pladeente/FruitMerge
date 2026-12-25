# Icons at 24x24

**The user's rules for every icon (Dee, 25 Dec 2026, word for word). Check every icon of every batch against these before showing it:**

> For every icon: one bold shape you can recognise at 15 px, then detail. If a
> detail disappears at 15 px, remove it. Keep neighbouring parts clearly different
> in colour or brightness. Give each icon one odd or funny touch that belongs to
> Overripe, not a generic RPG item. Redo the Phoenix with this in mind: its wings,
> body and tail blend together.

Art only (the user, 25 Dec 2026). Nothing in the game loads this folder. Rules: `ART.md` "The look now" and "Icons at 24x24". Order: `docs/icon-list.md`.

**State: batch 1 (the 12 test icons) drawn twice, the second time to the rules above. Waiting for the user's yes and the order. Nothing else is drawn until then.**

| File | What it is |
|---|---|
| `icons24.js` | `PXP24` (55 colours: the 30 of `PXP` unchanged, 25 new) and `PXD24` (24 rows of 24 letters, same ids as `PXD`, `.` is see-through) |
| `batch1-old-first-new.png` | each old icon, the first try and the new one side by side |
| `batch1-sizes.png` | the new icons at 15, 24, 34 and 72 px on cream and dark, at a phone's 3x density |

## The new shades

The outline is still `k` (`#2a1a3a`). Ramps, dark to light:

- Cherry (pinker than apples and chillies) `H 2 1 3`
- Red `H R r h i`, gold `F f Y y a`, orange `M o O`, green `J j G g l`
- Wood and clay `K N n e E C`, steel `L U u S w`, blue `z X B b x`
- Purple `W V P v`, pink `Z m p A`, black feathers and dark stone `0 I D d`

Free for later batches: `Q` and the digits `4` to `9`.

## Batch 1, second pass: the shape and its odd touch

| Icon | Shape | Odd touch |
|---|---|---|
| `juicer` | tumbler and straw | the juice still has the Orange's smug grin |
| `honey` | dripping pot | a bee is stuck in it head first |
| `chain` | ball and chain | the ball is the purple size 3 fruit, with its big open grin |
| `magpie` | magpie, side on | it has pinched a gold cherry |
| `kintsugi` | bowl on a foot | the gold mend is its crooked grin |
| `corch` | twin cherries on grass | one is pleased, the little one is not |
| `shears` | open scissors | the finger holes are cross-eyed goggle eyes |
| `midas` | apple | half turned to gold, and horrified |
| `cbomb` | cherry, lit stem | it wants to go off: brows and teeth |
| `sauce` | chilli | it has just seen that its own tail is on fire |
| `volcano` | cone, fire on top | it feels sick |
| `phoenix` | wings up, red body, flame tail | a fed-up chook, tired of dying |

## Audit, second pass

Every icon looked at one by one at 12x beside its old one, then at true 15 px (one screen pixel a pixel, enlarged to look at) on cream and dark, then at 15, 24, 34 and 72 px. By script: 24x24, no letter missing from the palette, outline closed everywhere, no stray outline cells.

Taken out because it vanished at 15 px: the orange wheel and glass base (Juicer), the pot's lip and dipper (Honey Pot), the thin seams (Kintsugi), grass and soil specks (Cherry Orchard, Volcano), side embers and thin lava runs (Volcano), feather lines (Phoenix, Magpie).

Found and fixed:
- Phoenix: wings pale gold, body dark red, tail and crest orange, a dark line between each and see-through gaps between wing and tail. The first wings of this pass had ragged edges, redrawn as three big feathers a side.
- Cherry Bomb: read as a tomato. Pinker cherry shades, rounder, a long stem.
- Shears: blades looked cut off from the handles. A brass pin and steel shanks now join them.
- Honey Pot: with the bee upright it read as a lid. Tilted, with both wings on one side.
- Volcano: three other versions (a watermelon stuck in the crater, lava over the eyes, a wide crown of fire) lost the cone. The cone is lighter and the middle flame tallest.
- Magpie: hunched like a vulture. Rounder head, thicker legs in a lighter grey for dark tiles.
- Kintsugi: a seam down the foot broke up the grin, removed.
- Midas: the gold eye was lost in the light patch, given a rim.

Not checked: inside the real shop, since nothing is wired in.
