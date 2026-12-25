# Shop redesign, bag items and the Scalper (the user, 25 Dec 2026)

Part 1 is built (v1.217, not yet judged by the user), part 2 is not. Order: the shop first, then the bag, before the other unlockables. **Read this whole file before starting either.** "To confirm" lines are Claude's reading or suggestion, not the user's decision.

## 1. The shop, held sideways (the user's pen drawing, "Shop draft notes, 25/12/26, Landscape")

What the drawing says, word for word where it matters:

- "An issue with the shop is the names disappear and the icons are [not] necessarily that unique like Balatro to identify them quickly unless you've played the game a lot." "Need suggestions. Because 16x16 is too low quality. Unless tap and drag fix."
- "Purchase by dragging item to empty slot or by tapping it and the description pops up."
- An item on the shelf: its tile with its name under it ("Quick hands"). Tapped, it is selected (a second outline).
- The pop-up card beside it: small icon and title at the top left, description under them, "fusions" as two small tags at the top right edge, and at the bottom right one button with the coin and price, "buy/swap (or you can drag it to an empty slot)".
- The screen: a left column with Charms (the tallest box), Orchard and Tools, which "can be stretched" down the column. At its foot a small Bag button, "icon that opens the bag to view/sell items". One large box fills the rest.
- An arrow to the bottom right of the screen: "The box that typically sits here is too big."

Now (v1.216.1, `wuShop` in `wide-ui.js`): the left column shows bare tiles with no names, and the Bag as a fourth box with 3 slots. The description panel (`.wupl` kind) takes the full width under the shelves, about a quarter of the height. Icons are 12x12 cells, not 16x16.

Answered by the user (25 Dec):
- The box that is too big is the description panel. A pop-up alone is not enough: "then you can't glance at the items and know what's in store and their usage which makes it annoying for first time players". So each item's effect is printed on its own shelf card, under its name, and the pop-up is for the full text and buying.
- Dragging onto a held item, or with full slots: "a swap is fine with a confirmation screen unless you try swapping it for an item you can't sell".

Claude's calls, not yet judged by the user: names under held items too; the fusions tag shows only fusions already made (standing rule); upright keeps its layout; redrawing every icon larger waits until the new shop has been played.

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

Answered by the user (25 Dec):
- The Scalper charges full price plus 10 to 20% by the usable's rarity, "because he's a scalper". Prices are 2 to 5 coins, so 10 to 20% has to round up to at least 1 coin more than the shop, or it shows as nothing.
- Counters for the bosses are Rare. A discount voucher: use it on one item to get it for 20% of the full price.

To confirm with the user:
- He holds only what was sold to him this run. A destroyed item is gone.
- He turns up only once something has been sold to him. At 1 in 12, over 12 shops left in a run, that is a 65% chance of meeting him at least once.
- Half price rounds down: 2 coins gives 1, 3 gives 1, 4 gives 2.
- Destroy needs a second tap, so a slip can not lose an item.

Build notes: what he holds is new run data, so a save version bump and a migration (`RV`, `RG.saved`). Roll him through `RG.at` so seeded runs match.
