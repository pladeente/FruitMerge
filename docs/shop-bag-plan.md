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
- At certain shops, at random, maybe 1 in 12, you meet the Scalper and can buy back all the items you scalped. (Changed later on 25 Dec: he is met on the map, part 4.)

Steps: agree the list of new items (name, what it does, rarity, price, award) with the user; then Duet draws (drawing and animation only, never code); then build here. Fold in the boss counter usables from "To do next" 5 (Salt, Rust, the bigger bag upgrade).

Answered by the user (25 Dec):
- The Scalper charges full price plus 10 to 20% by the usable's rarity, "because he's a scalper". Prices are 2 to 5 coins, so 10 to 20% has to round up to at least 1 coin more than the shop, or it shows as nothing.
- Counters for the bosses are Rare. A discount voucher: use it on one item to get it for 20% of the full price.

To confirm with the user:
- He holds only what was sold to him this run. A destroyed item is gone.
- Half price rounds down: 2 coins gives 1, 3 gives 1, 4 gives 2.
- Destroy needs a second tap, so a slip can not lose an item.

Build notes: what he holds is new run data, so a save version bump and a migration (`RV`, `RG.saved`). Roll him through `RG.at` so seeded runs match.

## 3. New bag items (agreed by the user, 25 Dec: "those sound fine, I'll make more later on"; built in v1.222, awards agreed the same day; the icons are Duet's, the scenes below are still to draw)

**Counters.** All Rare, 5 coins, hold 1. Used from the boss's card before the jar: its rule does nothing until phase 2, which plays as normal. Never on a final boss. Two or three bosses each, so one is not dead weight. Only offered while one of its bosses is ahead at this depth, at about 1 shop in 10, and each counter only once a run: skipped, it does not come back (the user, 25 Dec). Unlock: beat its bosses 5 times in all, counted from v1.222 (the user, 25 Dec).

| Item | Works on | Scene |
|---|---|---|
| Salt | The Leech, Slime Mould, Cold Snap | a fist of salt, they shrivel, the ice melts |
| Rust | The Pruner, The Lodestone, The Vise, The Padlock | orange creeps over the metal, it seizes |
| Bug Spray | The Swarm, The Glutton, Anansi | a green cloud, bugs on their backs |
| Secateurs | Helix, The Weaver | two snips, roots and silk fall |
| Torch | The Blackout, The Fog, Bleak Night | a beam swings over the jar |
| Turpentine | The Portrait, The Slick, The Syrup | a rag wipes paint, tar and syrup off |
| Bath Plug | The Tide, The Storm, The Kraken | the chain is pulled, the water spins away |
| Earplugs | The Maestro, The Negative, The Clock | wax in, the sound waves stop short |
| Receipt | The Taxman, The Miser, The Auditor, The Thief | a till roll unrolls to the floor |

**The rest.**

| Item | Rarity, coins, hold | What it does | Scene | Award idea |
|---|---|---|---|---|
| Clearance Sticker (the user's) | Rare, 4, 1 | One shop item costs 20% of its price, rounded up | a red sticker slapped on the card | Spend 60 coins in one shop |
| Superglue | Rare, 6, 1 | Fuse two halves you hold, now, with no crate | glue strings between the two tiles | Make 4 fusions in one run |
| Carbon Copy | Rare, 5, 1 | For the next jar one of your charms works twice | a blue sheet peels off the charm | Beat a boss holding 3 of one charm |
| Double Dip | Uncommon, 4, 1 | Take 2 items from a crate instead of 1 | the lid stays propped open | Open 6 crates in one run |
| Clean Slate | Uncommon, 4, 1 | Start the next jar with the pile gone | a squeegee clears the glass | Clear a jar with 3 fruit or fewer left |
| Eviction Notice | Uncommon, 3, 1 | An item that can't be sold can be sold | the mark is torn off | Finish a run holding 3 items that can't be sold |
| IOU | Common, 2, 2 | Buy one item you can't afford. The rest comes out of your next jar's pay | a scribbled note on the counter | Leave 3 shops in a row with 0 coins |

**Upgrades.** Tote Bag (Uncommon, 6): the bag holds 1 more, and each usable can stack 1 higher (the user, 24 Dec). Unfair Scalper: Uncommon, 5 (agreed, the user, 25 Dec); award: meet the Scalper 3 times (agreed). It waits for him, so v1.222 leaves it out.

**The Scalper's prices.** 10 to 20% on a 2 to 6 coin item always rounds to 1 coin. So Common +1, Uncommon +2, Rare +3 is the minimum (the user, 25 Dec), and he asks for more when the run is going well or he sees you have a lot of coins. Steps put to the user on 25 Dec, no objection yet: 1 more for every 15 coins you hold (3 at most), 1 more if the last boss was beaten with 8 or more drops left, never more than double the shop price.

## 4. What Duet draws (the user, 25 Dec 2026; drawing and animation only, no game code)

On its own branch, started from `claude/beautiful-faraday-wuosa4`. Nothing is wired in there: the building is done in Claude Code. Files go in `art/icons24/`, `art/scalper/`, `art/bag/`, `art/endbg/` and `art/crates/`, each with a `NOTES.md` (what each file is, sizes, frame counts, anchors, the written audit) and a preview sheet. Read `docs/icon-style.md` and `ART.md` "The look now", "Sprite checklist" and "Animation standard" in full first.

**Order** (the user: icons first). 1: the 12 test icons, then stop for the user. 2: all the bag item icons. 3: the other icons, a batch at a time, in the order of `docs/icon-list.md`. 4: the Scalper. 5: the bag pop-up. 6: the end screens' background and the crate's cracks.

**Bag item icons**, 24x24, ids: `us_pick`, `us_rst`, `us_void`, `us_skv` (redrawn), then `us_salt`, `us_rust`, `us_spray`, `us_snip` (Secateurs), `us_torch`, `us_turp`, `us_plug`, `us_ears`, `us_rcpt`, `us_clear` (Clearance Sticker), `us_glue`, `us_copy`, `us_dip`, `us_slate`, `us_evict`, `us_iou`, and the upgrades `tote` and `scalp` (Unfair Scalper: the Scalper's own face, the user, 25 Dec). What each is: part 3. The rarity is shown by the tile behind the icon, so it is not drawn into the icon. The 9 counters are a set: well-used objects, as if they had already been to one fight.

**Drawn 25 Dec:** `art/scalper` on `claude/vigilant-dirac-5jbiuc`, read its `NOTES.md` before building him in.

**The Scalper, second version** (the user, 25 Dec, after seeing Duet's first: `art/scalper` at `d02bc96` on `claude/overripe-art-24-2wfkvg`). Still the red fox, the speech box, the name plate, the sizes and the map loops. What changes:
- **Seedier.** "He's an invasive species known for stealing things (like chickens), you need to capture that personality. He's still charming, but mischievous and a little conniving." A thief who has just been in the henhouse.
- **A cap, not the trilby,** in every pose and on the map.
- **A smoother jacket:** no puffed sleeves, no lumps, one clean fall of cloth.
- **The jacket really opens** ("doesn't actually open. It's a little weird"). Drawn step by step from shut to wide open, both sides. The suitcase goes: the goods are in the jacket.
- **Then the camera zooms in** on the lining, a close-up drawing of its own, sideways and upright, with 4 empty places of 28x28 cells for the game's icons, a price under each and room for a Done button.
- **Done** zooms back out, he shuts the jacket and says a parting line: "Pleasure doing business with you. Huehuehue..." and 3 or 4 more, with others for buying nothing.
- **Map sprite:** at most 18x17 cells, feet at the bottom middle, no ground and no shadow. Idle, "psst", leave.
- **Other poses:** idle with blink, talking (3 mouths), laugh, a sale, no sale, sold out, goodbye (he tips the cap).
- **Lines** (the user's first): "I found this on my way over here. I'm willing to part with it, but for a... *reasonable price*... Huehuehue..." Duet's others in `SCP.L` stay.
- **Unfair Scalper's icon** is his own face, front on, cap and collar showing, drawn once this sprite is approved.

**When he comes** (the user, 25 Dec): a 1 in 12 chance at any stop on the map. A run has 24 stops, so twice a run on average, fewer if jars are skipped.

**What he sells.** First what you sold him this run. If that is nothing, he needs something else (the user, 25 Dec). The user's answer (25 Dec): the rarest things you left behind this run (seen in a shop or a crate and not taken), upgrades included, 4 of them picked at random, and he sells up to 3. Read as: 4 on show, you can buy 3. Never a counter, never a voided item.

**The bag pop-up** (built in v1.221, `bag.js`). It looks like an open bag, with your items inside. Two uses, one design: over the shop, and over a jar (which pauses).
- **Sizes:** held sideways the screen is about 738x359 cells, one art pixel a cell, icons at 24 cells. Upright is 411x844 CSS px. Draw both. It leaves some of the shop or jar in view round it.
- **3 pockets, or 4 with the Tote Bag.** Each shows full, empty and chosen, and a count when one stacks (2 or 3, 4 with the Tote Bag).
- **A chosen item** shows its icon, name, rarity, one or two lines of text (up to about 100 letters) and two buttons, Use and Discard. Use also has a greyed state with a short reason ("Use this in the shop"). Discard has a second state, "Sure?". With Unfair Scalper a third button, Sell, with its price.
- **Motion:** opens, closes, an item lifts when chosen, an item is thrown away, the bag is empty.
- **The small bag button** (`bag0` to `bag3`, and a `bag4`) at 24x24, to match.

**The background of the end screens** (built in v1.221, `ends.js`, with drifting clouds, a shining sun and a storm; the user's notes, 25 Dec: "make an end of run bg, Jar cleared should fill the space"). One place in three moods: a jar cleared, a run won, a run lost. Suggested: the orchard's packing shed, where the crates are kept (day with sun through the slats; golden dusk with lanterns and bunting; night, rain, one lamp, fallen fruit).
- Pixel art in the look of the newest bosses' places: quieter than what stands on it, close dull shades.
- **Sideways** 246x120 art pixels (3 cells each) and **upright** 137x282, each drawn for its shape, never one cropped from the other. Add 12 art pixels on every side that can be cut off, for longer screens.
- The score panel covers the left 60% sideways and the top 60% upright, so keep that part plain. The rest is a clear spot of floor, about 60 art pixels wide, where the crate stands. The interest goes round the edges and behind the crate.
- One or two small loops (dust in the light, a lantern swinging, rain), 6 to 12 fps, and a still for reduced motion.

**The crate's cracks** (built in v1.221, `CRK` in `icons.js`). On Jar cleared the crate stands on the screen shaking, and three taps open it. The crates are `CRSP` in `icons.js`, 32x32, one per tier. Each tier needs two new drawings between whole and burst: after tap 1 (a first crack, a nail out) and after tap 2 (split planks, light in the gaps, the lid lifting a corner), in its own material. Whole and burst stay as they are.

## 5. Wiring notes for the build

- 24x24: `PXL` in `app.js` line 6 has 12 written in twice (canvas size and the letter loop). `fxIcon` and `orIc` (`fx.js`), `mIcon` (`maps.js`), the hourglass goods in `boss-reaper.js` and the menu pattern in `wide-ui.js` line 75 read `PXD` too: check each at both sizes, since kinds go in one at a time. Two palettes: `PXP24` must keep every `PXP` colour.
- The Scalper: roll with `RG.at`, his stock is run data (a save version bump and a migration). "Left behind" needs a list of items seen and not taken.
- "Use" from the bag: done in v1.221. A new bag item needs its rule in `bagNo` and its case in `btn` (`bag.js`).

## Part 6. The shop in pages (the user's drawing, 25 Dec; built as v1.219)

Built, on main, for the user to judge on their Pixel: four pages with tabs along the top and an arrow at each side, the next pages showing darkened at the edges, a hue for each kind, the SHOP sign still, Specials first with a large crate ("Feeling lucky?"). Options, Game, Shop goes back to the shelves.

The user's answers (25 Dec): tabs at the top to jump, not a strip of icons (a glance has to include the description); arrows, not a swipe, as holding a card to lift it "might get frustrating"; Orchard and Seeds share a page, "they're a bit synergistic"; the 4 bag items in the drawing were "just a placeholder", something else can go there, Juiced items maybe.

SALE! (the user, 25 Dec): the section shows only with the discount upgrade (Sale Rack), with the item it made half price. The Coupon charm does not count. Built in v1.219.1; the item also stays on its own page.

## Part 7. The storefront (the user's second drawing, 25 Dec; built as v1.220)

Built: wood, not a hue; painted titles; the orange boards between sections; Specials lists the shop's Candied, Juiced and Ambrosia items by name ("Sorry! Nothing available!" with none), a tap opens the item; the Buy board on the left, pressed or dropped on; tabs along the bottom, dimmer when not selected; bigger text in the opened item. Added while it was built (the user): rarity easy to see by colour; "A quick gander", a scrolling list of everything that jumps to the item you tap; the can't be sold token on the item, no words in the description, a tap explains it.
