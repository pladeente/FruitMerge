# Icons at 24x24

Art only (the user, 25 Dec 2026). Nothing in the game loads this folder. Rules: `ART.md` "The look now" and "Icons at 24x24". Order: `docs/icon-list.md`.

**State: batch 1 (the 12 test icons) drawn, waiting for the user's yes. Nothing else is drawn until then.**

| File | What it is |
|---|---|
| `icons24.js` | `PXP24` (52 colours: the 30 of `PXP` unchanged, 22 new) and `PXD24` (24 rows of 24 letters, same ids as `PXD`, `.` is see-through) |
| `batch1-old-new.png` | each old icon beside its new one, 10 px a cell |
| `batch1-sizes.png` | the new icons at 15, 24, 34 and 72 px on cream and dark, at a phone's 3x density |

## The new shades

The outline is still `k` (`#2a1a3a`). Ramps, dark to light:

- Red `H R r h i`, gold `F f Y y a`, orange `M o O`, green `J j G g l`
- Wood and clay `K N n e E C`, steel `L U u S w`, blue `z X B b x`
- Purple `W V P v`, pink `Z m p A`, black feathers and dark stone `0 I D d`

Free for later batches: `Q` and the digits `1` to `9`.

## Batch 1: what each one is

- `juicer` tumbler of juice, striped straw, an orange wheel on the rim
- `honey` clay pot with a lip, honey running over it, a wooden dipper handle
- `chain` two gold links, one through the other
- `magpie` an Australian magpie, matched to the jar portrait: white nape, wing bar and rump, red eye, pale bill with a dark tip
- `kintsugi` blue bowl on a foot, gold seams outside and in
- `corch` twin cherries on a strip of orchard ground (Pit Stop, `pit`, is twin cherries with no ground)
- `shears` steel blades, brass pin, red handles
- `midas` a golden apple, leaf and stem gold too
- `cbomb` a cherry whose stem is the lit fuse
- `sauce` a chilli, as the old grid was
- `volcano` stone cone, crater fire, lava runs, grass at the foot, as in its jar scene
- `phoenix` wings up, head turned, three tail plumes

## Audit, batch 1

Looked at one by one at 12x beside the old icon, then at 15, 24, 34 and 72 px on cream and dark. By script: every grid is 24x24, every letter is in the palette, no colour cell touches an open edge or the canvas edge without an outline, no stray outline cells.

Found and fixed:
- Chain: the links ran off two edges. Made smaller, all the way round is outlined now.
- Honey Pot: with no lip it read as a Christmas pudding. Given a lip, a neck and a longer dipper handle.
- Cherry Bomb: a metal cap made it a Christmas bauble. The cap is gone and the stem is the fuse.
- Phoenix: redrawn four times. The first ones read as a butterfly, then a campfire. The body is red now so the gold wings stand off it, with a gap either side of the head.
- Magpie: toes had merged into a bar, redrawn. Lighter edges on wing, tail and legs so it holds on dark tiles.
- Shears: finger holes were lopsided, redrawn round. The light falls the same way on both.
- Kintsugi: the lowest seams tangled into a knot, one removed.
- Cherry Orchard: the bottom outline was missing.
- Hot Sauce: a loose cell under the tip.
- Volcano: a dark bar joined the left ember to the flame.
- Gaps in the outline (one cell each): Magpie, Cherry Orchard, Midas, Hot Sauce, Phoenix.
- Midas and Cherry Bomb: dither on the light bands was tried and looked like dirt at this size, so the bands are flat.

Not checked: inside the real shop, since nothing is wired in.
