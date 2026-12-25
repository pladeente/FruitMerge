# Shop redesign, bag items and the Scalper (the user, 25 Dec 2026)

Nothing here is built. Order: the shop first, then the bag, before the other unlockables. **Read this whole file before starting either.** "To confirm" lines are Claude's reading or suggestion, not the user's decision.

## 1. The shop, held sideways (the user's pen drawing, "Shop draft notes, 25/12/26, Landscape")

What the drawing says, word for word where it matters:

- "An issue with the shop is the names disappear and the icons are [not] necessarily that unique like Balatro to identify them quickly unless you've played the game a lot." "Need suggestions. Because 16x16 is too low quality. Unless tap and drag fix."
- "Purchase by dragging item to empty slot or by tapping it and the description pops up."
- An item on the shelf: its tile with its name under it ("Quick hands"). Tapped, it is selected (a second outline).
- The pop-up card beside it: small icon and title at the top left, description under them, "fusions" as two small tags at the top right edge, and at the bottom right one button with the coin and price, "buy/swap (or you can drag it to an empty slot)".
- The screen: a left column with Charms (the tallest box), Orchard and Tools, which "can be stretched" down the column. At its foot a small Bag button, "icon that opens the bag to view/sell items". One large box fills the rest.
- An arrow to the bottom right of the screen: "The box that typically sits here is too big."

Now (v1.216.1, `wuShop` in `wide-ui.js`): the left column shows bare tiles with no names, and the Bag as a fourth box with 3 slots. The description panel (`.wupl` kind) takes the full width under the shelves, about a quarter of the height. Icons are 12x12 cells, not 16x16.

To confirm with the user:
- "The box that is too big" is read as the description panel along the bottom. It goes, the pop-up card takes its place, and the shelves get its height.
- "Names disappear" is read as bought items losing their name in the left column. Suggested: a name under every tile, held ones too, in the room the Bag box frees.
- Icons: names, bigger tiles, tap and drag first. Redrawing every item icon larger is a job of its own: judge it after playing the new shop.
- Dragging onto a held item, or with full slots: a swap, and nothing is sold until a button names both items (that rule is from v1.214).
- The fusions tags show only fusions already made (standing rule: recipes are never shown in advance).
- Upright keeps its layout.

Watch for: a drag has to work on a page turned by Screen direction (`ARCH.md` "Screen direction": the browser reads the finger off the glass, so test with real touch drags), and must not start when the finger only taps. Every price through the `RG` helpers. `tutorial.js` points at the shop. Do not change what is offered.

## 2. Bag items

Now: `USB` in `rogue.js`, 4 items, bag of 3 (`BAGN`), never sold. Common: Voided Voucher (2 coins), Skip Voucher (3). Uncommon: Picker's Choice (3), Early Restock (4). No Rare or better. How they work: `RULES.md` "Usables and the bag".

The user's asks:
- New bag items that are unlocked by awards. They need designs and building.
- Duet redraws the current bag items with their rarity shown, draws the new ones with theirs, and draws a bag interface for a pop-up view.
- A bag item can be destroyed, not sold.
- An upgrade, Unfair Scalper: bag items can be sold for half price.
- At certain shops, at random, maybe 1 in 12, you meet the Scalper and can buy back all the items you scalped.

Steps: agree the list of new items (name, what it does, rarity, price, award) with the user; then Duet draws (drawing and animation only, never code); then build here. Fold in the boss counter usables from "To do next" 5 (Salt, Rust, the bigger bag upgrade).

To confirm with the user:
- Buy-back price: the full shop price, so selling and buying back costs half and can not make coins.
- He holds only what was sold to him this run. A destroyed item is gone.
- He turns up only once something has been sold to him. At 1 in 12, over 12 shops left in a run, that is a 65% chance of meeting him at least once.
- Half price rounds down: 2 coins gives 1, 3 gives 1, 4 gives 2.
- Destroy needs a second tap, so a slip can not lose an item.

Build notes: what he holds is new run data, so a save version bump and a migration (`RV`, `RG.saved`). Roll him through `RG.at` so seeded runs match.
