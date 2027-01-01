# Lou and Big Bev, second drafts (1 Jan 2027)

Stills for Dee to judge. **Art only, nothing in the game uses it, nothing is animated. Waiting on Dee's yes to the look.** Never merge this branch: `art/` on main would be published by Pages. Checked against v1.302. Drawn with the kit of the other four (`tools/tygar/kit.py`).

| File | What it is |
|---|---|
| `cast-six.png` | All six map characters at one scale, the other four out of the game's own files |
| `lou-1-meeting.png`, `lou-2-flush.png` | Lou: met outside her dunny, then the flush |
| `bev-1-meeting.png`, `bev-2-seeds.png` | Big Bev: met in the rainforest, then the seed tray |
| `lou-ticket.png`, `lou-ticket-24.png` | Her ticket "Lou O's U" as a bag icon, big beside two of the game's bag icons, and at 24x24. The grid is `ICON` in `src/ticket.py`, in `PXP24` letters |
| `src/` | `python3 stills.py <folder>` draws the four stills. `lou.py`, `bev.py` the portraits (136x114, the size of the other four), `places.py`, `close.py`, `ui.py` mock-up boxes in the game's font |

Stills are sideways only, 246x120 cells seen (270x144 with the 12 spare), 6 times as big. Upright comes with the animation.

## From Dee
- Round 1: Lou "maybe something behind a minigame". Bev: the rarer the item, the more seed levels, given out with + and - in any order.
- Round 2: "They both look a little different from the standard of the other 4 characters." Bev's trade is fine.
- Lou, round 2: you choose a charm from your Almanac and she hands it over. 1 good flush a Common, 2 Common to Uncommon, 3 Common to Rare, or Cursed. Nothing locked behind an award. No space: swap, or a handwritten Legendary ticket for the bag, "Lou O's U", used later the way Tygar is repaid, and she pops up again: "You want to use Lou's O U, go and choose!" She talks in rhymes on Lou.

**Suggestions, not Dee's: both names, every other line, the timing of the flush, all of Bev's numbers, and what is marked (suggested) below.**

## What changed in the look
Both now share what the other four share: a hunched bust, a sly open grin with bad teeth (one gold), heavy lids, two working hands, hard shading with strokes of texture, worn clothes, a prop, and a close-up leaning in over the top inside the gold frame. Lou: duller skin, patched scarf, taped glasses, false teeth, plunger, loo roll with her redback. Bev: turned to three-quarter, three stray teeth, scaly fists with rings, knife and fork, tea towel for a bib. Her husband and the chicks stay.

## Lou, a green tree frog
1. You pick what goes in: one of the next boss's two curses, or a piece of Spanna's junk (suggested). It goes round the bowl. Pull as it crosses the gold. Three pulls, each faster and the gold shorter, about 12 seconds. One button: tap, click or A.
2. The good pulls set how high you can choose:

| Good pulls | You can choose |
|---|---|
| 0 | Nothing, and it comes back up (suggested) |
| 1 | 1 Common charm |
| 2 | 1 Common or Uncommon charm |
| 3 | 1 Common, Uncommon, Rare or Cursed charm |

3. **Assumed, to confirm:** one good pull or more also gets rid of what went in.
4. The Almanac opens as a picker, charms only, what you can not have greyed out. She hands it over.
5. No free slot: swap one of yours for it, or take the ticket, which keeps the level you earned. Used from the bag, she comes back and the picker opens.
- Nothing bad to flush: the same game for the charm alone (suggested).
- Nothing is staked, so it stays clear of the gambling rule in `docs/characters-plan.md`.

### Against the code (v1.302), to settle when built
- **The bag only counts items** (`R.bag`, a number by id). The ticket has to remember 1, 2 or 3: a field of its own on the run (a bump of `RV` and a migration in `RG.saved`) or three ids.
- **A full bag** (3 pockets, 4 with Tote Bag) has no room for the ticket either: then only swap, or throw a bag item out.
- **The Common bag item IOU (`us_iou`) is already in the game.** The names are close. The picture is made unlike it on purpose.
- **Tygar is repaid from a bar at the top of the shop, not from the bag.** The ticket can work from the bag on the map and in the shop (`bagNo` in `bag.js`).
- No usable is Legendary yet. Keep the ticket out of the shop's stock (`RG.usPick`) and the Scalper's goods, so that only Lou gives it.
- Locks: `PF.lk('ch.'+id)`. Out: fusions, Legendary, Orchard items, voided charms. A charm already held: follow the shop's rule for stacks.
- Six Cursed charms exist and a shop slot has one about 1 time in 700, so 3 good pulls is the surest way to get one. Strong, not measured with the bot.

## Lou's lines
| When | Line |
|---|---|
| Meeting | Yoo-hoo! I'm Lou, I run this loo. What can I flush for you? |
| Meeting, again | Back in the queue? Good on you, says Lou. |
| Nothing to flush | Nothing to chuck in the loo? Pull the chain for me, would you? |
| Good pull | Woo-hoo! Straight down the loo! |
| Second good pull | That's two! Ripper view from the loo. |
| Third good pull | Strewth, all three went through! Anything common to rare, or cursed, for you. |
| Bad pull | Ooh, boo. That one never went through. |
| No good pulls | Pee-yew. It's come back up to you. |
| Choosing | Have a good look through. Which one will it be, blue? |
| Handing it over | Good as new. Just don't ask where it's been, will you? |
| No free slot | No room for something new? Swap one, or take a note from Lou. |
| The ticket | Here's a Lou O's U. Keep it dry, whatever you do. |
| Back by ticket | You want to use Lou's O U? Go and choose! *(Dee's)* |
| Leaving | Toodle-oo! Mind the redback in the loo. |

## The ticket
A torn sheet of loo paper, her writing as a purple scribble and her wet green hand for a signature. No words on it: `docs/icon-style.md`. The name and "You can choose up to Uncommon" go on its card.

## Big Bev, a southern cassowary
She swallows one Orchard item for good. Its rarity sets the seed levels:

| Common | Uncommon | Rare | Fusion I | Fusion II |
|---|---|---|---|---|
| 3 | 4 | 6 | 8 | 10 |

Rests on `rogue.js`: a first seed level costs 3 coins (`SDC`), an Orchard item 4 to 5, 5 to 6, 8 to 9, 12 and 15. So about twice what the item's price buys in first levels. All on one fruit is worth more (6 levels from nothing cost 48 in the shop). Not run through the bot.

- Ten fruit, Strawberry to Watermelon (Cherry has no seed). Nothing counts until Plant is pressed, and it waits until every level is given out.
- She can not come when you hold no Orchard item: her turn goes to another, as the others do.

## Checked
Each picture looked at whole, by eye, and the six side by side. Not checked: a phone, the game itself, upright, the balance of anything.
