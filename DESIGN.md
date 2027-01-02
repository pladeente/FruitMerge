# Rogue design notes

The design view of Rogue mode: which build each item feeds, where the gaps are, and the rules for adding more. Item text and numbers live in `rogue.js` (`CH`, `TL`, `UPG`, seeds) and are not copied here, so this file cannot drift on them. Read this before proposing new items, update it when items land.

## Balance goals

1. **No item is clearly better.** Every charm pays for its power with a condition, a slot, or a clash with another build. If one pick is always right, the choice is gone.
2. **Builds should be earned, not handed out.** RNG is what makes a build hard to assemble. A small pool makes the same strong combo turn up almost every run, which flattens runs into one shape.
3. **Mult grows over the run, from the build.** Targets rise ×180 by depth 8 (`RSC`), so a winning run needs multiplying power, but it should come from combining pieces, not from one card.
4. **Fill thin builds before adding power.** New common and uncommon charms for thin builds do two jobs: they give those builds a real chance, and they dilute the pool so every existing combo turns up less often. Higher-powered cards (scaling ×Mult rares) come after.

## How often things turn up

Since v1.24 boss crates give fewer rares, on the user's call that a rare in a crate pushes the run towards one build: gold crates 45/45/10 (was 30/55/15), melon crates 0/70/30 (was 0/30/70, which often offered two rares at once). Measured the same way as below: rares offered from crates went from 2.9 a run to 1.5, total from about 5.7 to 4.4. Since v1.29 that is done: melon crates are 0/65/30/5, the 5 being Legendary.

Since v1.20 rares are rarer, on the user's call that a rare did not feel rare: shop rolls 70% common, 26% uncommon, 4% rare (Good Taste: 7% at one level, 10% at two since v1.30.3, halved on the user's call from 10% and 16%, which offered about 11 rares a run from the shop), wooden crates 70/26/4, gold crates 30/55/15 (was 20/50/30), melon crates unchanged. Measured with the real stock and crate code over 400 runs (24 shops, 8 boss crates, no rerolls or wooden crates): rares offered per run went from 11.1 (shop 7.2, crates 3.8) to 5.7 (shop 2.8, crates 2.9), so each of the 10 rares now turns up about once every two runs. A rare on offer shines (`.tile.r2::after`) and plays `snd('rare')` once (`rareCue`). The greedy bot was not re-run: its numbers below show several rares score about like no charm, so the win rate barely depends on them. Weak rares (Sweet Spot, Old Oak, Melon Fever) are the next thing to look at if rares should also feel stronger.

Before v1.20: shop stock (`RG.stock`): 3 charms per visit, rarity rolled 60% common, 30% uncommon, 10% rare (Good Taste shifts it), then a random charm of that rarity the run does not own. About 24 shops per full run (one after every jar), so roughly 72 charm offers before rerolls, crates and Bigger Shelf.

| Rarity | Charms in pool | Offers per run | Times each one is seen |
|---|---|---|---|
| Common | 20 | ~43 | ~2.2 |
| Uncommon | 27 | ~22 | ~0.8 |
| Rare | 8 | ~7 | ~0.9 |

(Before the thin-build charms: 15 commons seen ~2.9 times each, 21 uncommons ~1.0.)

What this means:
- Any two-common combo was near certain each run, and is still likely. That covers the halves of most fusions (Lucky Clover, Juicer, Honey Pot, Early Bird, Photo Finish, Bullseye, Lodestone, Scratch Card, Piggy Bank are all common).
- Each rare is now seen slightly more often than each uncommon, because the rare pool is so small. Rare means "rare slot", not "rare charm".
- Adding a charm to a rarity lowers how often every other charm of that rarity shows up. That is the main lever for point 2 above, without touching any numbers.

## Power budget by rarity

A guide for new charms, from what is in the pool now:

| Rarity | Typical power | Examples |
|---|---|---|
| Common | +1 Mult, +8 points a merge, ×2 to ×2.5 with a tight condition, or a small utility | Juicer, Honey Pot, Early Bird, Bullseye |
| Uncommon | ×2 to ×2.5 with a loose condition, or +Mult that grows slowly | Heavyweight, Hot Streak, Vintage, Clean Plate |
| Rare | ×3 with a condition, ×5 now and then, or a rule change | High Wire, Sweet Spot, Rich Soil, Melon Fever |
| Fusion | about both halves together plus a bit | Smoothie, Marathon, Wildfire |
| Legendary | breaks one rule of the game outright, or an unconditional × that grows every jar. About two rares | Phoenix, Stowaway, Heirloom |

## Builds and what feeds them

**The current list is `docs/synergy-map.md` (26 Dec), made from the game's own items.** The table below is from about v1.3 and kept for its reasoning.

Every charm, tool and upgrade sits in one or more builds. A build is thin when it has fewer than four pieces, or no payoff (something that scores because the build is happening).

| Build | Charms | Tools | Upgrades | State |
|---|---|---|---|---|
| Flat Mult and points | Juicer, Honey Pot, Blue Ribbon, Full House, Smoothie | | Hot Sauce, Fertiliser | Fine, the default |
| Chance | Lucky Clover, Snake Eyes, Scratch Card, Horseshoe, Four-Leaf Clover, The Mint, Rabbit's Foot | | | Fine |
| Combo | Chain Reaction, Hot Streak, Metronome, Wildfire, Crescendo | Blender, Cyclone | Tambourine | Fine |
| Timing in the jar | Early Bird, Photo Finish, Marathon | Free Sample, Double Down | Watering Can, Big Basket | Fine |
| Big fruit | Heavyweight, Melon Fever, Golden Touch, Rich Soil, Melon Mania | Ripen | Trellis | Fine |
| Economy | Piggy Bank, Savings Account, Fat Wallet, Coupon, Golden Touch, Scratch Card, Golden Goose, The Mint, Big Spender | Cash Out | Vault, Packed Lunch, Haggler, Ledger, Overtime, Signing Bonus, Back Road, Crate Key | Plenty |
| Tools | Juggler, Spark Plug, Showman, Overdrive, Crowd Pleaser, Encore, Battery, Dynamo, Headliner, Stage Fright (rewards not using them) | all, Sleight of Hand | Tool Belt, Whetstone | Plenty |
| Destruction | Fireworks, Pet Caterpillar, Compost, Ashes, Volcano, Safety Net, Bonfire | Cherry Bomb, Sieve, Harvest | Scrub | Fine |
| Aim | Bullseye, Lodestone, Sharpshooter | Lodestar, Swap, Rewind, Twin, Shears, Paring Knife | | Fine |
| Full jar | Hoarder, High Wire, Brinkmanship | Anchor, Harvest | Slow Fuse, Raised Rim, Spring Clean | Filled in v1.40, needs play (the bot never plays at the line) |
| Small fruit | Small Fry, Pip Collector, Bite Size, Pet Caterpillar, Hoarder, Crumbs | Sieve | Scrub | Filled, measured (v1.26, see Small fruit measurement) |
| Seeds | Abacus, Gardener, Seed Packet, Sprout, Polyculture, Family Tree | | Seed Bag | Seeds cut back in v1.23, see Seeds measurement. Needs play |
| Gold fruit | Magpie, Gold Leaf, Prospector, Alchemy, Hallmark | Midas, Golden Hand | Gold Scales | Filled, needs play |
| Physics and position | Bullseye, Clean Plate, High Wire, Wallflower, Low Tide | Shake, Whirl, Rumble, Lead Weight | | Better, still the most room to grow |
| Families (v1.34) | Zest, Berry Picker, Cherry Pit, Cider Press, Medley, Tiki Bar, Marmalade, Jam, Cider Mill, Family Tree | | Raised Bed | New. Orchard items shape the queue, these score it |
| Growing ×Mult | none | | | **Missing, deferred (see Priorities)** |

Upgrades added in v1.31 (10, on the user's call that the shelf showed the same few: five upgrades never leave the pool and nine had a cap of 1 or 2, so a late shop was mostly Fertiliser, Hot Sauce, Watering Can, Scrub and Bribe). Each was checked against every charm, tool, skip reward and award name first: Pip Jar, Gold Pan, Seed Tray, Pet Food and Seed Mix were dropped as copies of Crumbs, Gold Leaf, Seed Packet, Pet Treats and the Seeds shelf. Thick Skin (bosses) sits in no build. See Upgrades measurement below. The shop shows 2 upgrades since v1.30.3 (3 with Catalogue), and Good Taste is the first Uncommon upgrade (weight 0.4 on the shelf).

### Upgrades measurement (14 Nov, v1.31.1)

A quick bot through the real engine and rules: aims each fruit at an open match, else the lowest spot, buys any charm with a score hook, the cheapest seed for sizes 3 to 7, Hot Sauce, Fertiliser and Charm Pouch, uses no tools, signs no contracts, never skips. It wins 48 runs in 800 and clears 15.7 jars a run, in line with the earlier greedy bots. Upgrades were handed over at the start of the run.

| Start with | Runs | Jars cleared | Notes |
|---|---|---|---|
| Nothing | 800 | 15.66 ± 0.16 | 9 runs ended by overflow, the rest ran out of drops |
| 3 Fertiliser | 400 | 16.60 ± 0.21 | the reference |
| 3 Trellis at +15 | 400 | 15.76 ± 0.25 | no measurable gain: 0.5 merges a jar make size 7+, against 9.8 merges in all |
| Overtime + Ledger (per 4) | 400 | 16.33 ± 0.23 | about 10 coins a run |
| Raised Rim | 400 | 15.98 ± 0.24 | within noise, 0 overflow endings |
| 2 Thick Skin | 400 | 15.44 ± 0.25 | within noise |

Coins a run, counted from the baseline runs: Overtime 5.6 (a jar leaves 16 or more drops 28% of the time), Ledger at 1 per 4 coins 4.5, at 1 per 3 coins 8.9 (the bot holds 9 coins on average and is paid 17.5 interest a run). Packed Lunch pays 15.7 for 5 coins. Of 375 failed boss jars, 334 had reached half the target, 36 ended below 60% and 66 below 70%, so Thick Skin could only have helped in about 1 in 6.

Changes made: Trellis +30 (was +15), Ledger 1 per 3 coins and 5 coins (was per 4, 6 coins), Overtime 3 coins (was 4), Back Road pays 3 (was 2), Thick Skin 4 coins (was 5). Not measured: Spring Clean (this bot almost never overflows; watch it with Compost, each fruit cleared is +0.05 Mult and an instant upgrade's price never rises), Signing Bonus (9.3 jars a run offer a contract), Crate Key, Gold Scales (0.03 gold merges a jar without gold items). The retuned numbers were not re-run.

Long-run growers today are all +Mult: Vintage (per jar), Hot Streak (per merge, resets each jar), Melon Fever (per size 8+), Compost (per fruit destroyed), Fat Wallet (coins held), Abacus (seed levels).

## Priorities

1. **Thin builds first, at common and uncommon.** Done: 11 charms (see below). Small fruit, seeds, gold, physics and position. Each one should link to an existing build so it is not a dead pick (gold to chance and economy, small fruit to destruction, seeds to economy, position to aim).
2. **Fusions that join the new pieces to old ones.** Done: 6 built (see below).
3. **Re-measure** with the bot (see `RSC` notes in `CLAUDE.md`). Target stays at the greedy bot winning about 1 run in 12.
4. **Then higher-powered cards:** one or two rares with ×Mult that grows over the run, so late depths have a goal. Only after 1 to 3, because a bigger pool is what keeps these from turning up every run. Done: Snowball and Old Oak (see Balance measurement).

Open question: rares are seen as often as uncommons. Fix by adding rares (step 4) or lowering the rare weight, not both.

## Thin-build charms (built)

All in `CH` except Trick Shot. Numbers changed from the first proposal where noted.

| Build | Name | Rarity | Effect | Links to |
|---|---|---|---|---|
| Small fruit | Small Fry | Common | Merges that make a size 4 fruit or smaller score ×2. | Opposite of Heavyweight, so the two compete for a run |
| Small fruit | Pip Collector | Uncommon | Gains +0.03 Mult every time you make a size 3 fruit or smaller. | Combo, Blender |
| Small fruit | Bite Size | Uncommon | Fruit you drop are never bigger than size 3. +4 points a merge. | Pet Caterpillar, Sieve. Clashes with Rich Soil |
| Small fruit | Crumbs (v1.26) | Uncommon | Every merge that makes a size 4 fruit or smaller adds +2 points to every merge for the rest of the jar. | The points side the build lacked: Small Fry and Hoarder multiply it, Bite Size feeds it |
| Seeds | Gardener | Common | +1 level to a random seed every time you beat a boss, mini bosses included (about 9 levels a run). | Abacus, slow scaling |
| Seeds | Seed Packet | Common | Seeds in the shop cost 1 coin less. | Economy |
| Seeds | Sprout | Uncommon | The first time you make each size in a jar, its seed counts double. | Rewards spreading levels over many sizes |
| Gold | Gold Leaf | Common | The first fruit you drop in each jar is gold. | Magpie, Midas |
| Gold | Prospector | Uncommon | 1 in 10 fruit you drop are gold (was 1 in 8: each gold fruit pays 2 coins, so 1 in 8 out-earned Scratch Card by a lot). | Chance (Horseshoe doubles it), Magpie |
| Gold | Alchemy | Uncommon | 1 in 3 times a gold fruit merges, the fruit it makes is gold too (was always: a gold fruit would then pay ×2 and 2 coins at every size up to a melon). | Magpie, chance. With Horseshoe it is 2 in 3, watch it |
| Position | Wallflower | Common | Merges touching a wall score +20 points (was +12: only some merges touch a wall, and Honey Pot gives +8 to all). | Aim |
| Position | Low Tide | Uncommon | Merges in the bottom third of the jar score ×2. | Opposite of High Wire |
| Position | Trick Shot | Uncommon | Not built. A fruit dropped at the edge slides down the wall, so "hits a wall" is free and it would just be "drop at the edge ×2.5". Needs a real bank-shot test first. | Bullseye, aim |

Gardener's level fires the `grow` event, which also counts for Green Fingers. Not re-measured with the bot yet: that waits for the fusions (step 3).

## Fusions for the thin-build charms (built)

Rules followed: a fusion is about both halves together plus a bit (budget table above). Every half used here is not in any existing recipe, so no charm is pulled two ways. Recipes stay hidden until the player holds both halves.

| Fusion | Recipe | Effect | Halves were | Note |
|---|---|---|---|---|
| Feeding Frenzy | Small Fry + Pet Caterpillar | Merges that make a size 4 fruit or smaller score ×3. Every 4 drops a caterpillar eats a small fruit (size 3 or less) for 60 points. | ×2, every 5 drops for 30 | Small fruit payoff |
| Snack Pack | Bite Size + Hoarder | Fruit you drop are never bigger than size 3. +0.25 Mult for every fruit in the jar. Every merge scores +6 points. | cap 3 and +4, +0.15 per fruit | Rewards a full jar of small fruit, risky near the line |
| Fine Mesh (tool) | Sieve + Pip Collector | Clears every size 1 and size 2 fruit out of the jar. Gains +0.05 Mult for each one cleared. | clears size 1, +0.03 per small fruit made | Keeps Pip's grown value. Feeds Compost and Ashes too |
| Greenhouse | Gardener + Abacus | Every boss you beat (mini bosses too) gives 2 random seed levels. +0.75 Mult for every seed level you hold. | 1 level, +0.5 per level | Seed payoff, slow start, strong late |
| Seed Vault | Sprout + Seed Packet | Seeds cost 2 coins less. The first time you make each fruit size in a jar, its seed counts triple. | double, 1 coin less | Rewards spreading levels across sizes |
| Bloom (tool) | Ripen + Sprout | Tap a fruit. It grows one size. The first use in each jar also gives the seed for its new size 1 level. | grow one size | Capped to once a jar, or Ripen would mint ~40 levels a run |
| Treasure Hunter | Prospector + Magpie | 1 in 6 fruit you drop are gold. +0.5 Mult for every gold fruit in the jar (v1.203), magpie every 9 drops (v1.204). | 1 in 10, +1 per gold | Gold payoff. Horseshoe makes it 1 in 3 |
| Philosopher's Stone | Gold Leaf + Alchemy | The first 2 fruit you drop in each jar are gold. 1 in 2 times a gold fruit merges, the fruit it makes is gold too. | first fruit, 1 in 3 | Watch: with Horseshoe the chain never breaks (×2 and 2 coins at every size). Option: say it ignores Horseshoe |
| Still Water | Low Tide + Clean Plate | Merges in the bottom third of the jar score ×2.5. ×2 more while the jar holds 8 fruit or fewer. | ×2 low, ×2 at 6 or fewer | Keep-it-low build, opposite of High Wire |
| Climbing Ivy | Wallflower + High Wire | Merges touching a wall score +30 points and ×1.5. ×3 Mult while the pile reaches the gold line. | +20 at the wall, ×3 at the line | Play-near-the-top build, opposite of Still Water |
| Keepsake | Pip Collector + Vintage | Gains +0.05 Mult every time you make a size 3 fruit or smaller, and +0.6 every time you clear a jar. | +0.03, +0.4 | Pure grower, keeps both halves' value. Competes with Fine Mesh for Pip |
| (after testing) | Slingshot + Trick Shot | Throws go further, bank shots score ×4 and refund 1 drop. | throw, ×3 | Only once the throwing feel is settled |

All built except the throwing fusion. Changes from the table: Fine Mesh scores 15 points per fruit cleared instead of growing Mult (since v1.233.2 it also grows as Pip Collector does), Philosopher's Stone's 1 in 2 ignores Horseshoe. Snack Pack, Seed Vault and Philosopher's Stone are locked behind awards, with Big Appetite, Butterfly Garden and Menagerie.

Chain Reaction retuned: +0.5 Mult per combo step up to +4 (was +1 up to +8), Wildfire +1 up to +8 (was +2 up to +16). Solo it measured ×2.9 a jar, a common scoring like a rare. Now ×1.9, level with Juicer (×2.0).

## Pets (built)

Australian pets, batch 1 (built v1.164, the user's go 9 Dec): Ghost Bat (Next fruit a Ghost every 6 drops, Ghost and Glow merges ×1.5), Flying Fox (Next fruit Sticky every 6, Sticky merges ×2), Brushtail Possum (carries a size 6+ fruit to its twin every 8, ×1.5), Ringtail Possum (size 5 or less every 5, +30 points). Trees and code: `RULES.md`. Not measured with the run bot (not rebuilt this session). Batch 2a (the birds) done in v1.169 (`RULES.md` "Birds"), not measured with the run bot; batch 2b (Quokka, items, fusions, awards) is agreed in the queue notes; the Quokka is done in v1.170 (`RULES.md` "Birds"), not measured with the run bot.

Magpie (built v1.82, the user's idea): a pet now. Keeps +1 Mult per gold fruit and every 8 drops (6 with Treasure Hunter) turns a fruit of size 3 or less gold. Tree: Hoarder (sooner, one size bigger, 2 fruit a visit), Thief (coins, +0.3 Mult per gilding this jar, ×1.25), Flock (XP to other pets, tool charge, ×1.1 per pet). Stronger than the old Magpie (it now makes its own gold); not measured by the bot, watch it in the run data.

Creatures that live in the jar and act every few drops, plus charms that pay off for them. Pet combos only turn up once a pet that fits is held (`req` lists in `rogue.js`: `CAT` caterpillar, `EAT` pets that eat), so they are never dead picks and do not dilute runs without pets.

| Name | Rarity | Effect |
|---|---|---|
| Pet Caterpillar | Uncommon, 6 | Every 5 drops eats a small fruit (size 3 or less) for 45 points (was 30) |
| Busy Bee | Uncommon, 6 | Every 4 drops pollinates a fruit (up to 3). Pollinated fruit score ×3 when they merge |
| Mole | Uncommon, 6 | Every 6 drops eats a fruit on the floor (size 4 or less) for 40 points, from below |
| Hedgehog | Uncommon, 6 | When the pile reaches the gold line, climbs up and eats the highest fruit (size 6 or less) for 50, at most every 3 drops. Was: rolled across the floor every 6 drops with a ×2 window, which players found disruptive and badly timed |
| Ladybird | Common, 4 | Rides one fruit. Its merges score ×2 and she moves to the new fruit |
| Pet Bowl | Common, 4 (eaters) | +0.3 Mult per fruit pets ate this jar |
| Pet Treats | Common, 4 (eaters) | Every fruit pets eat scores 30 more points |
| Chrysalis | Uncommon, 6 (caterpillar) | Every 4th caterpillar meal: butterfly, +0.5 Mult for the run |
| Big Appetite | Uncommon, 6 (eaters) | Pets eat up to size 5. Size 4 and 5 meals score ×3 |
| Whistle (tool) | 5, charge 6 (caterpillar) | Tap a fruit (size 3 or less), the caterpillar comes now and eats it |
| Butterfly Garden | Chrysalis + Busy Bee | Butterfly every 3rd meal. Bee every 3 drops, pollen ×4 |
| Menagerie | Pet Bowl + Mole | +0.5 Mult per meal this jar. Mole every 5 drops for 60 |
| Nectar | Busy Bee + Pet Treats | Bee as Busy Bee. Pets eat pollinated fruit first and a pollinated meal scores ×3 (its pollen). +30 per meal. Without it, pets leave pollinated fruit alone (v1.26: they used to eat it and waste the pollen) |
| Feeding Frenzy | Small Fry + Pet Caterpillar | Small merges ×3, caterpillar every 4 drops for 90 (was 60) |
| Golden Fry (v1.268, the user's) | Golden Berry + Small Fry | Small merges ×3, 1 in 8 of them make gold. Keeps Small Fry in a small fruit build, Feeding Frenzy makes it a pet build |

Changes made while measuring:
- **Caterpillar fix.** It ate 0.6 fruit a jar, not the ~5 the first draft assumed: it walked slowly, the player merged its target on the way, and a visit with no target at that moment was lost. Now a pet caterpillar walks and eats faster, waits for a target, and a call while it is out is queued. It eats about 2 a jar, which is the real ceiling, since it needs small fruit that sit still. The same queueing applies to the bee and the mole.
- **Pet Treats** was "pets come 1 drop sooner". Measured: no gain at all, because pets are limited by targets, not by how often they are called. Now +30 points per meal.
- Caterpillar 30 → 45, Feeding Frenzy 60 → 90, Bee ×2 → ×3, Butterfly Garden ×2.5 → ×4, Ladybird ×1.5 → ×2. The bot never aims at pollinated fruit or the ladybird, so these two read low in the numbers below and a player who aims gets more.

The new Hedgehog cannot be measured with the bot: the bot ends 119 of 120 runs out of drops and almost never overflows, so a pet that guards against overflow shows no gain for it (runs started with it: average depth 3.4, against 3.7 with nothing, the cost of the slot). Judge it by play.

Watch: screen clutter with several pets (timers are spread out), Volcano/Compost/Ashes with eaters, and the Glutton boss (its caterpillar and a pet one take turns, the boss one keeps its old speed).

## Balance measurement (bot)

A Playwright bot, kept out of the repo. Aim: drop on the highest uncovered fruit of the same size, else the lowest spot. It scores ~190 a 24-drop jar with no items (the original bot ~230, so it aims a little worse). Greedy runs: buy the first affordable charm, take the first crate pick, use no tools.

Full greedy runs, 400 each:

| Pool | Wins | Usual death |
|---|---|---|
| Before this session's charms (thin builds, throwing, pets and their fusions removed) | 0 / 400 | depth 3 to 4 |
| Current pool, before the pet retune | 2 / 400 | depth 3 to 4 |
| Current pool, final (pets retuned) | 2 / 400 | depth 3 to 4 |
| Current pool, Chain Reaction nerfed, 5 more fusions | 1 / 400 | depth 3 to 4 |

The win rate is lower than the documented 1 in 12 because this bot aims worse, but the two pools match, so the new items did not make runs easier for a player who picks without thinking.

One jar at depth 7 with a fixed loadout, no tools, average of 25 to 40 jars. ×N is against no charms (~185):

| Single charm | ×N | | Single charm | ×N |
|---|---|---|---|---|
| Chain Reaction | 2.9 | | Pet Caterpillar | 1.45 |
| Hot Streak | 2.4 | | Mole | 1.6 |
| Juicer | 2.0 | | Hedgehog | 1.9 |
| Low Tide | 2.0 | | Busy Bee | 1.2 (aim-dependent) |
| Honey Pot | 1.75 | | Ladybird | 1.2 (aim-dependent) |
| Wallflower | 1.65 | | Pet Bowl, Treats, Appetite | ×1.25 to ×1.35 on top of a pet |

| 4-charm build | Jar score |
|---|---|
| Combo (Chain, Hot Streak, Metronome, Juicer) | ~1780 |
| Generic (Juicer, Honey, Hot Streak, Heavyweight) | ~1620 |
| Position (Clean Plate, Low Tide, Wallflower, Heavyweight) | ~1190 |
| Pets (Caterpillar, Mole, Bowl, Treats) | ~670 |
| Pets (Caterpillar, Bee, Hedgehog, Ladybird) | ~615 |
| Small fruit (Small Fry, Pip, Bite, Hoarder) | ~780 |
| Chance (Lucky, Snake Eyes, Horseshoe, Scratch) | ~760 |
| Gold (Gold Leaf, Prospector, Alchemy, Magpie) | ~400 (aim-dependent) |

Runs started with one charm, then greedy buying, 200 runs each (average depth reached, 9 = won):

| Starting charm | Avg depth | Wins |
|---|---|---|
| None | 3.69 | 1 |
| Old Oak (new rare) | 3.93 | 1 |
| Sweet Spot (rare) | 3.98 | 2 |
| Snowball (new rare) | 4.24 | 5 |
| Juicer | 4.33 | 1 |
| Melon Fever (rare) | 4.36 | 1 |
| Hot Streak | 4.58 | 0 |
| Blue Ribbon (rare) | 5.08 | 10 |

The two new rares sit with the existing ones. Blue Ribbon (×0.3 Mult per charm owned) was the strongest charm by this measure, so it now gives ×0.2 per charm: 400 runs, average depth 4.68, 2% wins. Still the best rare, no longer far ahead.

Pets land with small fruit and chance: real builds, not the strongest. Their extra value (clearing fruit, so fewer overflows) does not show in a single-jar score. Chain Reaction is a common that scores like a rare: worth a look on its own.

## Small fruit measurement (13 Nov, v1.26)

Question asked: do small fruit builds work. Bot as in the Seeds measurement (aims at the highest uncovered match, no tools), three jars of a depth in a row with the pile carried, quota and drops lifted so every jar plays 24 drops, 20 to 30 runs per loadout. Growers set to a fair value for the depth: at depth 2 Pip +0.4, Keepsake +0.8; at depth 7 Pip +3, Keepsake +9 (Pip gains about +0.2 a jar, so about 7 small fruit made a jar).

Single charms at depth 2 (no charms ~250 a jar): Juicer ×2.0, Hot Streak ×2.7, Hoarder ×2.4, Heavyweight ×1.7, Pip ×1.8, Pet Caterpillar ×1.45, **Small Fry ×1.34, Bite Size ×1.23**. Small Fry and Bite Size were the weak pieces: a merge that makes size 2 to 4 is worth 3 to 10 points against 21 to 66 for big fruit, so ×2 on small merges multiplies very little, and nothing in the build raised the points of small merges.

| Loadout | Depth 2 | Depth 7 |
|---|---|---|
| Generic (Juicer, Honey, Hot Streak, Heavyweight, Chain) | ~3,040 | ~2,940 |
| Big fruit (Heavyweight, Melon Mania, Juicer, Honey, Hot Streak) | ~5,830 | ~5,670 |
| Small, raw (Small Fry, Pip, Bite Size, Hoarder, Caterpillar) | ~1,540 | ~2,990 |
| Small, raw with Crumbs in place of the Caterpillar | | ~5,850 |
| Small with fusions (Feeding Frenzy, Snack Pack, Keepsake, Hot Streak, Juicer) | ~6,240 | ~14,040 |
| The same with Crumbs in place of Hot Streak | | ~21,150 |

Four-charm comparison at depth 2: Small Fry, Bite Size, Hoarder plus Juicer ~1,520; plus Crumbs instead ~2,330; generic four ~2,290.

Conclusion: the build was weak early (half the generic score at depth 2) and only caught up once Pip had grown, which is what players felt. Crumbs fixes the early game and keeps raw small fruit level with the big fruit build late. With its fusions and a grown Keepsake the build is the strongest measured, but that needs two uncommon + uncommon fusions (both halves offered in only ~28% of runs). Keepsake's +0.6 per jar cleared is the biggest single source late: watch it. No overflow deaths in these runs (the bot's 24-drop jars rarely fill the jar).

## Seeds measurement (13 Nov, fixed in v1.23)

Question asked: is one build far ahead and easy to get. Answer: seeds. Earlier bots never bought a seed, so `RSC` was tuned without them.

Bot as above (no tools, no rerolls), rebuilt, Ripeness 1, Classic Jar, everything unlocked. It scores ~250 a jar with no items, measured over a whole depth (3 jars, pile carried), so ×N here is not comparable with the single-jar tables above.

Full runs, 200 per buying policy (9 = won):

| Policy | Wins | Avg depth |
|---|---|---|
| Any charm, no seeds | 0 | 3.16 |
| Only ×Mult charms, no seeds | 1 | 3.42 |
| Any charm + Hot Sauce, Fertiliser, Watering Can | 3 | 3.83 |
| Seeds only, no charms bought | 0 | 4.34 |
| Any charm + seeds for sizes 4 to 7 | 3 | 5.11 |
| Any charm + every seed offered | 4 | 5.44 |
| Any charm + every seed + those upgrades | 9 | 5.80 |
| Only ×Mult charms + seeds for sizes 4 to 7 | 25 | 6.27 |

A run that buys no charms gets deeper than one that buys only charms. Rows with 0 to 4 wins are within noise of each other, the 25 is not.

Fixed loadouts, score per jar against no items:

| Loadout | Coins | Slots | ×N |
|---|---|---|---|
| Juicer | 5 | 1 | 1.9 |
| Fertiliser ×5 | 35 | 0 | 1.8 |
| Hot Sauce ×5 | 40 | 0 | 2.2 |
| Seed level 3 on Apple (6) | 12 | 0 | 2.4 |
| Seeds level 2 on Orange, Apple, Pear | 21 | 0 | 3.4 |
| Seeds level 4 on the same three | 54 | 0 | 7.5 |
| Seeds level 6 on the same three | 99 | 0 | 13.6 |
| Juicer, Honey Pot, Hot Streak, Heavyweight | 23 | 4 | 9.1 |
| Those four + Blue Ribbon | 32 | 5 | 18 |
| Those four + the level 4 seeds | 77 | 4 | 31 |
| Heavyweight, Early Bird, Photo Finish, Lucky Clover, Snake Eyes | 22 | 5 | 6.0 |
| Those five + the level 4 seeds | 76 | 5 | 47 |
| Marathon, Heavyweight, Lucky Clover, Snake Eyes + the level 4 seeds | | 4 | 72 |
| Abacus + the level 4 seeds | 62 | 1 | 24 |

Why seeds lead:
- Each level adds points and Mult to the same merge, so a size's value grows with the level squared while its price rises 1 coin a level.
- The Mult they add is multiplied by every ×Mult charm, and many ×Mult charms are common.
- No slot, no unlock, two offered in every shop, so RNG never denies the build (goal 2 above).

Fusions against their two halves held together:

| Fusion | Alone | Halves together | Ratio |
|---|---|---|---|
| Smoothie | 7.7 | 3.3 | 2.35 |
| Wildfire | 6.0 | 3.6 | 1.66 |
| Marathon | 2.35 | 1.53 | 1.53 |

Smoothie + Marathon in two slots: ×19, more than any five-charm loadout measured without seeds. Both halves offered (real stock code, 3000 runs, no rerolls) by shop 6 / 9 / 15 / 24: two commons (Smoothie, Marathon, Sharpshooter) 22 / 37 / 62 / 85%, common + uncommon 6 / 12 / 24 / 42%, two uncommons 2 / 4 / 10 / 19%, common + rare 3 / 6 / 13 / 23%.

Fat Wallet alone: ×3.0 at 20 coins, ×5.9 at 50, ×11 at 100. The strongest single charm that is not a fusion, and interest already pays for holding coins.

Options at the time (what was built is in the next part):
1. Seeds, one of: points only with Mult cut to 0.25 a level, a price that rises 2 a level, or a cap of about 5 levels per size.
2. Re-measure `RSC` with a bot that buys seeds. The two are coupled: without seeds the best loadout measured scores about 4,600 a jar against depth 7 targets of 10,000 to 16,000, so a seed nerf alone makes late depths very hard.
3. Smoothie to about +1.5 Mult and +12 points. Marathon is an unconditional ×2 below rare (see Things to avoid).

Not judged: tool, pet, gold and aim builds (the bot uses no tools and aims simply).

### The fix (v1.23)

- **Seeds:** +0.25 Mult a level (`SDM`, was 0.5), price 3 plus 2 per level held (`SDS`, was 1). Points unchanged. Two other tunings were tried over 200 runs each: Mult halved alone left ×Mult charms + seeds at 9 wins, points only (no Mult) dropped it to 4 with seeds-only at depth 2.7, below charms-only. The one built puts seeds-only level with charms-only, so `RSC` was left alone.
- **Smoothie:** +1.5 Mult and +12 points (was +2 and +20).
- **Marathon:** ×3 for the first 7 and last 6 drops, nothing in between (was ×2 always, ×3 for the first 6 and last 5).

Full runs after the fix, 400 each (before: 200 each):

| Policy | Before | After |
|---|---|---|
| Any charm, no seeds | 0 wins, depth 3.16 | 1 win, depth 3.18 |
| Seeds only, no charms bought | 0, 4.34 | 0, 3.46 |
| Any charm + every seed offered | 4 (2%), 5.44 | 4 (1%), 4.57 |
| Only ×Mult charms + seeds for sizes 4 to 7 | 25 (12.5%), 6.27 | 13 (3.25%), 5.55 |

Fixed loadouts after the fix (base ~256):

| Loadout | Coins | ×N |
|---|---|---|
| Seeds level 2 on Orange, Apple, Pear | 24 | 2.6 |
| Seeds level 3 on the same three | 45 | 3.9 |
| Seeds level 5 on the same three | 105 | 6.7 |
| Juicer, Honey Pot, Hot Streak, Heavyweight + the level 3 seeds | 68 | 21 |
| Heavyweight, Early Bird, Photo Finish, Lucky Clover, Snake Eyes + the level 3 seeds | 67 | 24 |
| Abacus + the level 3 seeds | 53 | 14 |
| Smoothie (halves together 3.2) | | 4.9 |
| Marathon (halves together 1.5) | | 2.0 |
| Smoothie + Marathon | | 9.9 |

Seeds are still the best place for spare coins (Hot Sauce ×5 for 40 coins is ×2.2), on purpose: they are a build with its own charms. Watch in play whether they still feel required.

### Ripeness check (after the fix)

Everything above is Ripeness 1, Classic Jar. A smarter buyer was added for this: ×Mult charms plus Abacus, Sprout and Big Basket, seeds for sizes 4 to 7, Charm Pouch, Seed Bag, cheap Watering Can and Hot Sauce, up to 3 rerolls while it holds 14 coins or more, and the best crate pick (fusion, ×Mult charm, seed, coins). Still no tools and the same aim. 400 runs each:

| Ripeness | Numbers | Wins | Avg depth |
|---|---|---|---|
| 1 | old | 214 (53.5%) | 7.81 |
| 1 | v1.23 | 77 (19%) | 6.91 |
| 2 | v1.23 | 50 (12.5%) | 6.26 |
| 3 | v1.23 | 26 (6.5%) | 5.09 |
| 4 | v1.23 | 10 (2.5%) | 3.42 |
| 5 | v1.23 | 4 (1%) | 2.75 |
| 8 | old | 2 (0.5%) | 3.13 |
| 8 | v1.23 | 2 (0.5%) | 2.58 |

- Ripeness 8 is beatable with the v1.23 numbers, by a bot that uses no tools. The simpler buyer (×Mult charms + seeds, no rerolls) also won it 1 time in 300, and 0 in 300 on the old numbers.
- From Ripeness 4 (3 fewer drops) about a quarter of bot runs die on depth 1 with no items, because it scores ~220 in 21 drops against targets of 125 to 200. That is the bot's aim, not a build problem, and it is why the high Ripeness rates say little about builds.
- With the old numbers a careful buyer won over half its Ripeness 1 runs, so the fix was needed more than the first tables showed.
- There is no cap on seed levels, before or after.

### +Mult against ×Mult (finding, 13 Nov)

Question: are ×Mult charms close to required. Five-charm loadouts, score per jar against no items (~250), v1.23 numbers, seeds = level 3 on Orange, Apple, Pear:

| Charms | No seeds | With seeds |
|---|---|---|
| +Mult and points: Juicer, Honey Pot, Hot Streak, Chain Reaction, Vintage at +2 | 10.8 | 22.5 |
| ×Mult: Heavyweight, Early Bird, Photo Finish, Lucky Clover, Snake Eyes | 5.5 | 24 |
| Mixed: Juicer, Hot Streak, Heavyweight, Lucky Clover, Snake Eyes | 13.5 | 42 |

- A mix wins by a wide margin. Neither kind alone is enough, and no single kind is required.
- On the old seed numbers ×Mult led +Mult by ×47 to ×27 with seeds. The v1.23 seed cut closed most of that gap, because seeds were supplying the +Mult for free.
- Mult is (1 + all +Mult) × every ×Mult, so +Mult charms dilute each other and ×Mult charms never do. With targets rising ×180, every winning build needs a few ×Mult pieces (pillar 2, on purpose).

The real gap: some builds have no ×Mult of their own below rare or fusion, so they borrow the generic ones (Lucky Clover, Snake Eyes, Heavyweight, Early Bird, Photo Finish) and end up alike.

| Build | Its own ×Mult today |
|---|---|
| Combo | none (Chain Reaction, Hot Streak are +Mult. Cyclone is a tool fusion). v1.40: Crescendo |
| Destruction | none (Compost is +Mult, the rest flat points). v1.40: Bonfire |
| Economy | none (Fat Wallet is +Mult). v1.40: Big Spender |
| Seeds | none (Abacus is +Mult). v1.40: Polyculture, Family Tree (more seed, not ×) |
| Gold | none as a charm (gold fruit ×2 is a one-off, Magpie is +Mult). v1.40: Hallmark |
| Tools | Encore only (v1.40: Stage Fright, which pays for not using them) |
| Aim, timing, chance, big fruit, small fruit, position, pets | have one or more |

**Direction (the user's call, not started):** fill these with new items, mainly fusions that pair pieces which plainly belong together, each giving the build a conditional ×Mult payoff. Keep to the fusion budget (both halves plus a bit: Smoothie was 2.35 times its halves before v1.23) and to Things to avoid (no unconditional ×Mult below rare). Two commons as halves means the fusion is ready in ~37% of runs by shop 9, so prefer a common + uncommon or two uncommons for the strong ones. Measure each against its halves held together before shipping.

**Fat Wallet (done in v1.39: capped at +4 Mult).** Before the cap: ×3.0 at 20 coins, ×5.9 at 50, ×11 at 100 from one uncommon, and bots that stop spending end runs on 50 to 75 coins. Options: +0.05 Mult a coin, or a cap (say +4 Mult at 40 coins). Check Golden Hand (its fusion) at the same time.

## Tool bot and v1.39 fixes (17 Nov)

Fixes: a tool hands charge to the others once per drop (Sleight of Hand at charge 1, a second Juggler, Battery and Cash Out with 2 Whetstones recharged each other with no merge: a depth 5 jar cleared with 24 of 24 drops left). The Orchard Queen and the Ripeness 8 extra rule carry the target discount of the rules they run, and The Swarm no longer pairs with The Pruner or The Collector. Fat Wallet caps at +4, Slow Cook at +2. Sweet Spot every 5th merge (was 7th), Old Oak ×0.06 (was ×0.04).

Bot rebuilt once more (kept out of the repo). It runs in the page and steps the engine 70 frames (1.1 seconds) per drop. Aim: for 33 columns and the x of every fruit of the held size, find the first fruit the drop would touch. A same-size first contact wins (the highest one, more if a fruit one size bigger touches it), else the lowest landing spot. It scores about 194 on a fresh 24-drop jar and 250 a jar over a depth, like the earlier bots. Buyer B as in Stage 2 measurement. Tool policy: Swap or Sleight of Hand when the held fruit has no match and Next has one, Shake, Rumble, Whirl or Cyclone when there is no match in a jar of 10 or more fruit or the pile is near the line, Cash Out, Free Sample, Blender and Sieve when charged, Twin, Lodestar, Ripen or Bloom on a fruit touching one a size bigger, Midas, Double Down and Twin Drop on a sure merge, Cherry Bomb near the line, Shatter on a rock. It buys those tools into free slots and one Tool Belt. It never throws, never uses toggles, Tilt, Anchor, Lead Weight, Petrify or Rewind, signs no contracts and never skips.

Classic Jar, 400 runs each (wins ±1.8 points, depth ±0.09):

| Ripeness | Build | No tools | With tools |
|---|---|---|---|
| 1 | v1.38 | 14.5%, depth 6.51 | 15.5%, depth 6.67 |
| 1 | v1.39 | 14.5%, depth 6.64 | 20.1%, depth 6.87 (800 runs: 19.3% and 21.0%) |
| 4 | v1.38 | | 2.3%, depth 4.27 |
| 4 | v1.39 | | 1.5%, depth 4.36 |
| 8 | v1.39 | | 0 in 300, depth 3.04 |

- The no-tools number matches the 15.3% measured for buyer B in v1.37.1, so this bot is comparable with the last one.
- Tools are worth little to this bot: 2 uses a jar, 3 in 4 of them Swap. A player who times Shake or sets up Double Down gets more.
- With tools the fixed build reads 4 to 5 points above v1.38, about twice the noise. The likely cause is the two buffed rares and the Queen's lower targets, since the bot never ran the charge loop.
- What ended 316 lost runs (v1.39, tools, one batch of 400): a normal jar 66, The Melon Queen 36, The Collector 35, The Pruner 28, The Orchard Queen 16, The Swarm 15, The Thief 12, The Reaper 11. 296 ran out of drops, 20 overflowed.

One charm given free at the start, then the same bot with tools, 300 runs each. No charm given: 20.1%, depth 6.87. The bot never sells, so a charm that scores below that line is worse than the slot left open for a ×Mult charm.

| Charm from jar 1 | Wins | Depth |
|---|---|---|
| Vintage (uncommon) | 65.7% | 8.03 |
| Snowball | 58.3% | 7.94 |
| Melon Fever | 42.3% | 7.41 |
| Blue Ribbon | 35.0% | 7.48 |
| Old Oak at ×0.06 (400 runs) | 30.5% | 7.19 |
| Full House | 29.3% | 7.29 |
| Hot Streak | 27.3% | 7.38 |
| Sweet Spot, every 5th merge | 25.0% | 7.40 |
| Heavyweight | 20.0% | 7.01 |
| Fat Wallet, capped | 18.7% | 6.80 |
| High Wire | 16.0% | 6.52 |
| Juicer | 13.7% | 6.88 |
| Tiki Bar | 10.3% | 6.26 |

- Before the change: Sweet Spot every 7th merge 20.0% (7.06), Old Oak at ×0.04 23.3% (6.96). Old Oak at ×0.08 measured 38.7% (7.46), above Blue Ribbon, so it went to ×0.06.
- Melon Fever was listed as a weak rare from the greedy bot's numbers. With a bot that buys seeds it is the third best charm here, so it was left alone. A buff tried first (+1 Mult per size 7+ fruit) measured 66.7%.
- **Done in v1.40.1 (see Vintage, Snowball and Keepsake below). Was open: Vintage and Snowball.** A grower that pays every jar, held from jar 1, wins most runs. Vintage is an uncommon at 7 coins and Keepsake builds on it. A real run finds it later, so this overstates it, but it is the strongest early find by a wide margin. Options: +0.3 a jar, or make it rare.
- High Wire reads low because the bot never plays at the line. Tiki Bar is a dead slot for a bot that makes no Pineapple pairs.

## v1.40 charms and tools (built, 17 Nov)

Nine charms that give the builds in "+Mult against ×Mult" a ×Mult of their own, two tools, and five awards that open five of the charms. Text and numbers in `rogue.js`.

| Build | New piece | Rarity | Open from the start |
|---|---|---|---|
| Combo | Crescendo | Uncommon | yes |
| Destruction | Bonfire | Uncommon | yes |
| Economy | Big Spender | Uncommon | Big Night Out |
| Seeds | Polyculture | Uncommon | yes |
| Seeds, families | Family Tree | Uncommon | Family Reunion |
| Gold | Hallmark | Uncommon | yes |
| Tools | Stage Fright (pays for not using them) | Rare | Jailbreak |
| Chance | Rabbit's Foot (needs a chance charm) | Common | Superstitious |
| Full jar | Brinkmanship | Rare | On the Brink |
| Aim, small fruit | Shears (tool) | | yes |
| Full jar, destruction | Harvest (tool) | | yes |

Also fixed: Headliner +0.5 Mult per tool use (was +1) and Sleight of Hand at 2 charge (was 1). The Collector asks for one size smaller on a Bite Size or Snack Pack run.

### Measurement (bot, 17 Nov)

The bot from "Tool bot and v1.39 fixes" was rebuilt the same way (kept out of the repo): same aim, same tool policy, buyer B. It buys none of the v1.40 charms or tools, so the new pool only dilutes its offers. Classic Jar, Ripeness 1.

| Build | Runs | With tools | No tools |
|---|---|---|---|
| v1.39, documented | 400 | 20.1%, depth 6.87 | 14.5% |
| v1.39, rebuilt bot | 400 | 22.3%, depth 6.92 | |
| v1.40 | 400 | 18.0%, depth 6.67 | 18.8%, depth 6.74 (300 runs: 18.0%) |
| v1.40 with the old Headliner and Sleight of Hand | 400 | 19.5%, depth 6.80 | |

- The rebuilt bot matches the documented with-tools number within noise (±2 points at 400 runs) and loses to the same bosses (a normal jar, then The Collector, The Melon Queen, The Pruner). Its no-tools number reads higher than the documented 14.5%, so its buyer is not an exact copy. Tools are worth almost nothing to it.
- v1.40 first read 4 points under v1.39. Rechecked with 800 more runs each (18 Nov): v1.40 22.5%, v1.39 19.0%. All runs together: v1.39 20.1% (1,200), v1.40 21.0% (1,200). No real difference, the first reading was noise.

One charm given free at the start, tools on, 300 runs each (±2.5 points). No charm: 18.0%. The bot never sells, so a charm below that line is worse than an open slot. Targets: commons and uncommons 20 to 30%, rares 25 to 35%, nothing above 40%.

| Charm from jar 1 | As first written | Final | Change |
|---|---|---|---|
| Crescendo | ×2 from the 4th merge of a combo: 11.7%. From the 3rd: 14.0% | ×2 from the 2nd merge: 22.7%, again 20.0% | The bot rarely makes combos of 3 or more. ×3 from the 3rd measured 24.0% but is a rare's budget |
| Bonfire, with Pet Caterpillar as the helper (caterpillar alone 21.7%) | next merge ×2: 19.7% (alone, no helper: 9.0%) | next 3 merges ×2: 22.7% | One merge every 5 drops was about ×1.2 a jar |
| Big Spender | ×0.1 per 5 coins: 15.0%. Per 3: 16.3% | ×0.1 per 2 coins (up to ×2): 20.0% | The bot spends about 10 to 15 coins a shop |
| Polyculture | 21.3% | unchanged | |
| Family Tree | 25.3% | unchanged | |
| Hallmark, with Prospector as the helper (Prospector alone 27.7%) | ×0.25 per gold merge: 20.0% | ×0.5 per gold merge (up to ×3): 30.7% | About 1 or 2 gold merges a jar with Prospector |
| Stage Fright, tools off (no charm, tools off: 18.0%) | 33.7% | unchanged | |
| Rabbit's Foot, with Lucky Clover (Lucky Clover alone 25.0%) | +0.1 a miss: 18.0% | +0.15: 25.0% | +0.2 and +0.25 both measured 34.3%, too high for a common |
| Brinkmanship | 10.7% | unchanged, **not measured**: the bot never plays at the line, so this only shows a dead slot | |

- Fireworks was tried first as Bonfire's helper and is useless here: alone it drops the bot to 3.0% (depth 4.82), with Bonfire 0.3% (4.87). This bot can not play Boom fruit.
- Not measured: Shears and Harvest (the bot's tool policy predates them and never buys them), Brinkmanship, the five awards' difficulty, and anything above Ripeness 1. Stage Fright was measured with tools off. With tools used it sits at ×1 after each use until the merges charge them again.
- Big Spender and Stage Fright pull against interest and against using tools, on purpose. Both need play.

## Vintage, Snowball and Keepsake (v1.40.1, 18 Nov)

The open point from the v1.39 run: growers that pay every jar won most runs when held from jar 1. Same bot as the v1.40 measurement, Classic Jar, Ripeness 1, tools on, 300 runs each, the charm given at the start. No charm: 21.0% (1,200 runs). Targets: uncommon 20 to 30%, rare 25 to 35%.

| Charm | Growth | Wins | Depth |
|---|---|---|---|
| Vintage (uncommon) | +0.4 a jar (old) | 63.3% | 7.99 |
| | +0.25 | 56.0% | 7.89 |
| | +0.2 | 45.3% | 7.74 |
| | +0.15 | 40.7% | 7.60 |
| | +0.1 | 33.3% | 7.36 |
| | **+0.08 (shipped)** | 27.3%, again 28.0% | 7.23 |
| Snowball (rare) | ×0.1 a jar with 5+ drops left (old) | 56.7% | 7.96 |
| | ×0.07 | 42.7% | 7.50 |
| | ×0.05 | 37.0% | 7.40 |
| | **×0.04 (shipped)** | 33.7%, again 31.3% | 7.35 |
| | ×0.03 | 29.0% | 7.13 |
| Keepsake (fusion: Pip Collector + Vintage) | +0.05 a small fruit, +0.6 a jar (old) | 68.0% | 8.15 |
| | +0.05, +0.15 | 51.3% | 7.82 |
| | **+0.04, +0.12 (shipped)** | 43.3% | 7.51 |
| | +0.03, +0.12 | 44.3% | 7.73 |
| | +0.03, +0.08 (its halves exactly) | 44.0% | 7.72 |
| Pip Collector alone | +0.03 a small fruit | 22.3% | 7.08 |
| Pip Collector + Vintage, two slots | new numbers | 48.3% | 7.86 |

- Making Vintage rare was the other option. It was kept uncommon, the power table's "+Mult that grows slowly". At +0.08 it ends a full run near +1.9.
- Snowball at ×0.04 sits near the top of the rare band, on purpose: held from jar 1 overstates a grower a real run finds later.
- Keepsake stays above 40%. Even at exactly its halves in one slot it measures 44%, because Pip Collector and Vintage together are that strong (48% in two slots). Cutting it below its halves would make fusing a trap, so it keeps "both halves plus a bit" and the freed slot.

## Legendaries (built, v1.29, reworked v1.41: see Legendaries rework below)

Five charms above rare, never sold (nine since v1.41). The table is the v1.29 version. They are what makes the shop's Charm Crate worth its price, and a reason to look forward to a melon crate.

| Charm | What it does | The rule it breaks |
|---|---|---|
| Phoenix | An overflow clears the top half of the jar instead, once every jar | Overflow ends the run |
| Cornucopia | A merge that makes an Orange (5) or bigger gives 1 drop back | Drops only go down |
| Heirloom | ×1.5 Mult, gains ×0.2 every jar cleared | The growing ×Mult the Builds table lists as missing below rare |
| Stowaway | ×1.5 Mult, takes no charm slot | Slots are scarce |
| White Flag | Bosses never reach phase 2 | Bosses get worse at half the target |

- Odds: 2 in 100 for each charm in a bought Charm Crate (about 6 in 100 crates), 5 in 100 for each charm in a melon crate (about 6 in 100 crates, measured over 4,000 of each). A player who buys every Charm Crate offered sees one in roughly 1 run in 3, one who buys none in about 1 run in 8. Gold and wooden boss crates never hold one.
- Cornucopia can not loop: a drop adds about 3.75 units of fruit and it takes 8 to 16 units per merge of size 5 or bigger, so it returns about 0.3 to 0.45 drops per drop. With Rich Soil or on The Gambler it gets close to 1, and the jar fills before it gets there.
- Heirloom found at the depth 4 melon crate ends a run at about ×3.7. Snowball (rare, with a condition) ends near ×3 when found early.
- White Flag also cancels Ripeness 8's "bosses start in phase 2". The second boss rule on the final boss still applies.
- Not measured with the bot. They are rare enough not to move the average run, but a run that finds one early is plainly stronger.
- Ideas not built: a Legendary tool, crate-only items for the Tool Crate and Seed Crate, a sixth one for the Tools build (a tool keeps half its charge when used).

### Legendaries rework (v1.41, 18 Nov)

The user found them weak for their rarity. Bot, Classic Jar, Ripeness 1, tools on, the Legendary held from jar 1, 300 runs each. No charm: 20.3% (400 runs). Before the rework: Phoenix 9.7%, Cornucopia 25.7%, Heirloom 67.0%, Stowaway 38.3%, White Flag 20.0%. On Ripeness 4 (no charm 2.0%): Heirloom 53.0%, Stowaway 12.3%, White Flag 2.3%. Target for a Legendary, "about two rares": 45 to 60%. Every suggestion was built first, then the numbers were cut to the target.

| Legendary | Shipped | Wins | What was cut, and why |
|---|---|---|---|
| Phoenix | No slot. On a save the cleared fruit score ×2 and it gains ×0.5 | 24.0% | **Not measured**: the bot almost never overflows. Left as built |
| Cornucopia | ×1.5, an Orange (5) or bigger gives 1 drop back | 52.3%, again 48.0% | With growth per drop left (×0.05, ×0.02 or ×0.01) and drops from a Lemon or 2 from a Pineapple: 80 to 88%. Drops left snowball the growth. Both cut |
| Heirloom | ×1.25, ×0.1 per jar | 59.7% | ×0.2 measured 66% under the old Auditor and 75.7% after its fix |
| Stowaway | No slot, ×1.75, +1 Orchard slot, the rightmost other charm scores twice | 60.0%, after the Auditor fix 63.0% | ×2: 62.3 to 63.7% |
| White Flag | No phase 2, no curses, boss targets −10%, ×0.08 per boss beaten | 52.3% | All four at −25% and ×0.25: 92.3%. −25% with ×0.1: 74%. −10% with ×0.1: 60.7% |
| Golden Rain (new, active) | 10 charge: every fruit gold, at ×3 and 4 coins | 50.7% | 16 charge with plain gold: 27%. 10 or 8 charge: 37 to 38%, so the gold was raised, not the charge |
| Supernova (new, active) | 8 charge: every pair merges at once, those merges ×10 | 54.0% | Plain: 9.3%. ×3: 18%. ×6: 33%. A drop back per merge did nothing (18.7%) |
| Limelight (new, active) | 10 charge: next 8 merges ×4 | 58.7% | 15 charge for 5 merges: 28% |
| Passerby (new, active) | 6 charge: the cat carries the next 6 drops to a match, free | 49.3% | 12 charge for 3: 18.7%. 8 for 5: 36%. 8 for 5 with ×2 merges: 58.3%, not taken (more text) |

- The bot uses an active Legendary the moment it is charged. A player who saves Supernova for a full jar or Limelight for big fruit gets more.
- The Auditor fix (v1.41) moved every grower up: under the hard ×6 cap it ended many runs that held a growing ×Mult. Heirloom went from 66% to 75.7% with nothing else changed.
- White Flag's second boss rule on a Ripeness 8 final boss still applies. Ripeness 8 was not measured.
- Charm Crates hold a Legendary 4 times in 100 per charm (was 2). Legendaries sell for their full 15.

## Contracts and skip rewards (built, v1.28)

Aim: jars 1 and 2 of a depth all played the same. Contracts give each one a choice (pillar 5, risk for reward) without adding power to the item pool.

- Every contract is a handicap. A side goal with no cost ("finish with 8 drops left for 4 coins") would be free coins on every jar, about 60 a run, and the target curve was set against a player without them. A handicap is paid for with risk, and a player who never signs plays the old game exactly.
- Pay: 3 to 5 coins (a plain jar pays 3 or 4), 1 seed level, or a wooden crate. Coins for rules that cost a known amount (drops, target, tools), a crate for the two that hurt most (Big Game, Rubble, whose rocks stay in the pile for the rest of the depth).
- **The 27 newer curses (v1.259, the user: yes, and graded pay):** measured with a strong Orchard on 24 seeded jars and paid by it. 2 coins: Magpie's Debt. 3: Ants, Fruit Fly, Codling Moth, Goblin Swap, Fruit Bats, Overwatered, Mineral Imbalance, Bookie. 4: Locusts, Mealybugs, Spider Mites, Leafminers, Cuckoo, Gall Wasp. 5: Aphids. A seed level: Slugs, Hermit Crab, Earwigs, Cross-Pollination. A crate: Scale, Goblin Toll. 2 coins and 1 for each Orchard item (8 at most): Root Rot, Waterlogged, Underwatered, Crown Rot, Pruning Goblin, since they cost nothing without an Orchard and a third of the score with a strong one. The pay of the first 16 was left alone (balance is on hold). Not contracts: Uproot, Pest and Sour Graft.
- The first 16 are not measured. A good player who signs most contracts earns maybe 30 to 40 more coins a run. If runs get too rich, cut the pay before cutting the offers. Hands Off is free value for a build with no tools worth using, Big Game for a big-fruit build: that is intended, a contract that suits the build is a small reward for having one.
- Skip rewards: the crate is always one of the two, so skipping is never worse than before. The other four are tempo (Extra Drops, Free Rolls) or greed (Double Pay, Bigger Haul).
- Ideas not built: a second contract to choose between, contracts on boss jars for a better crate, contracts in the Almanac.

## Skip rework (v1.147)

The user (7 Dec): skipping did not feel powerful enough to be worth it, was easy to overlook, and its UI lacked the contracts' art. Rewards from the user's notes (guaranteed Ambrosia, double coins, free seeds, guaranteed Juiced, a Rare or Legendary, a shelf of Uncommon or better), numbers set here and agreed: Double Up capped at +20 (uncapped it breaks interest), Rare Find's Legendary at 1 in 10 for the whole pick (the user: 1 in 5 was close to a guarantee), the crate moved into the pool, Free Rolls (kept for Trade-In), Double Pay and Extra Drops cut. Rules in `RULES.md`, Skip.

Run bot (scratch, rebuilt): drops on the highest fruit of its size, else the lowest of 12 columns, every 40 frames; buys charms by rarity and edition, then seeds with coins above 5; takes the first crate pick; no tools. Skipping policy: skip every jar 1 that can be skipped, pick by a fixed order (Rare Find, Ambrosia, Double Up, Double Pay, Juice, Fine, Seed, crate, Bigger Haul, Extra Drops, Free Rolls, Detour). 200 runs each, Ripeness 1, depth reached (a win counts 9):

| Setup | Depth | Skips a run |
|---|---|---|
| v1.146, never skips | 3.63 ±0.10 | 0 |
| v1.146, skips jar 1 | 3.15 ±0.10 | 3.1 |
| v1.147, never skips | 3.60 ±0.12 | 0 |
| v1.147, skips jar 1 | 3.44 ±0.11 | 3.4 |

Old skipping cost about half a depth; new skipping costs about a sixth, within the noise, for a bot that cannot use Fine Goods or Rare Find well (it buys by rarity, not by build). A player who skips to chase a build should come out ahead; skipping every jar is not free. If the user wants skipping stronger still, raise Double Up's cap or Fine Goods to Rare-or-better odds before adding pay to the skip itself.

Skip charms (the user's ask: a charm that buffs skipping, opened by one of the skip awards). Both built in v1.147 on the user's go (Truant's Note opened by Truant, Hall Pass by Express Lane, the harder award for the better item). Measured (the skip bot above, skipping every jar 1, the charm held from the start, 150 runs): skipping alone 3.44; Vintage as an Uncommon reference 3.87 ±0.14; Truant's Note at ×0.25 a skip 4.95 ±0.13, far over the Uncommon budget, cut to ×0.12: 4.16 ±0.14; Hall Pass 3.69 ±0.13 (the bot cannot pick well, a player gains more). The proposal as it was:
- **Hall Pass** (Rare, opened by Truant: skip 5 jars in one run): when you skip a jar you take both tickets. A rule bend on skipping itself. Scene: a hall pass on a lanyard hanging from the jar's rim post, one punched hole per jar skipped this run (its state), a red stamp thumps onto it on the first merge of a jar after a skip.
- Alternative, **Truant's Note** (Uncommon): ×0.25 Mult for every jar skipped this run (built at ×0.12). Plainer, but it turns skipping into score. Scene: a pile of torn teal ticket stubs by the jar, one per skip, each flashing in turn on a scoring merge.

## Stone (built)

For the play-near-the-top build (High Wire, Climbing Ivy), which had nothing to make it safer.

| Item | Kind | Effect |
|---|---|---|
| Petrify | Tool, 5, charge 8 | Tap a fruit: stone, can not move or merge, never counts as over the line, crumbles when the next jar starts (counts as destroyed for Compost and Ashes) |
| Shatter | Tool, 4, charge 6 | Tap a rock: it becomes a fruit of the same size. An answer to The Quarry and the Melon Queen's rock |
| Gargoyle | Charm, uncommon, 6 | Rocks never count as over the line. +0.5 Mult per rock in the jar |
| Medusa | Fusion, Petrify + High Wire | Petrifies the tapped fruit and every fruit touching it |

Fruit resting on stone still counts for overflow, so stone props a pile up but does not make the top free. Not measured with the bot (it uses no tools).

## Charm feedback

Charm scenes (v1.75, `fx.js`): the header slots are 34px and can not grow (9 slots fill a phone's width), so charms show themselves in the jar. Conditional ×Mult charms play an ambient scene while their condition holds (High Wire, Brinkmanship, Clean Plate, Full House, Stage Fright, Limelight, Early Bird, Photo Finish, Encore, Bonfire) and react when they score. Growing charms grow an object on the jar rim, where the pile can not hide it (Old Oak's tree, Tiki Bar's totem, Snowball's snowball). Batch 2 (v1.76): zone charms paint their zone (Low Tide water, Centre Stage light, Floor Show dance floor, Wallflower vines), counters show in the jar (Hot Streak heat, Slow Cook steam on the held fruit), and merge-style charms change the merge itself (comic bursts for Crescendo and Chain Reaction, Juicer, Heavyweight, Snake Eyes dice, Double or Nothing coin). v1.77: Knockout (Uncommon, combo build: ×2 from a combo's 3rd merge, and the merge punches its neighbours away, a rule bend that can set up the next merge or scatter it; measured by nobody yet). Magpie hops between gold fruit. Fusions play both halves' scenes (`FXH` lists them, each scene checks `o.src` so only the half that applied plays). Rules: pixel art on a 3px grid with outlines, so it reads on light and dark backgrounds; stepped motion; nothing that hides the line or the pile for long; no screen shake.


Every charm has its own trigger animation (`ANIM` in `rogue-ui.js`): a move on its header icon (spin, slam, jiggle, swing...) and pixel particles of its own colour thrown from the slot. Charms tied to a spot also play an effect in the jar where the merge happened (`jfx` in `makeGame`): rings for Bullseye and Sweet Spot, clover bursts, petals off the wall for Wallflower, a flat ripple for Low Tide, dust and a shake for Heavyweight, bubbles for Small Fry, leaves for Sprout. Charms that add to every merge (Juicer, Hot Streak, Magpie, Pip Collector...) get a soft move and few particles, and nothing in the jar, so the screen does not fill up. Any new charm needs an `ANIM` entry, and a `jfx` effect if it is tied to a spot.

## Prototypes

Slingshot (throw fruit by flicking) and Trick Shot (a thrown fruit that banks off a wall into its match scores ×3) are in the shop and crates as uncommons for testing. Trick Shot has `req:'sling'`, so it only turns up once Slingshot is held and is never a dead pick. Questions to settle by playing: does an accidental flick happen too often (threshold 300·K px/s), is the throw too strong (first playtest: yes, halved to ×0.35 of the flick, cap 450·K), is ×3 right for a bank shot. If they ship: Slingshot uncommon, Trick Shot uncommon, both in a new Throwing build, and re-measure balance, since throwing makes merges easier.

## Things to avoid

- A charm that is a straight upgrade of another (Juicer +1 Mult, then "Big Juicer" +2 Mult at the same rarity).
- Unconditional ×Mult below rare. Flat ×Mult stacks multiplicatively with everything.
- Payoffs with no enabler in the pool, or enablers with no payoff.
- Showing fusion recipes before the player holds both halves (the user removed hints on purpose).
- Permanent power in the profile (pillar 7).

## Fruit names (built, v1.19)

Sizes get names, with the number kept: Cherry (1), Strawberry (2), Grape (3), Mandarin (4), Orange (5), Apple (6), Pear (7), Pineapple (8), Peach (9), Rockmelon (10), Watermelon (11). Since v1.31 the Mandarin is the Lemon (4) (feedback: the sprite reads as a lemon) and the Watermelon (11) has a new sprite from the user (it was named Watermelon Queen from v1.31 to v1.32.1 by mistake: the user meant the boss, now The Melon Queen). Mandarin and Rockmelon were the Australian names, on purpose. A single size is written "Orange (5)", a range stays numeric ("size 3 or smaller"). Touches item texts, seed labels and the Almanac. Keep names short where cards are small.

## Hard awards (built, v1.19)

Hard or obscure, not earned by accident. The hard ones give a **title** shown before the player's name ("Bugtester (name)"), the rest are badges. Titles need a field on leaderboard scores, so `database.rules.json` changes and the user re-publishes it by hand. Titles in brackets.

1. Bugtest: hold Pet Caterpillar (or Feeding Frenzy), Pet Bowl, Pet Treats, Chrysalis and Big Appetite at once. All 5 slots, so Ripeness 7 needs the Charm Jar or Charm Pouch. (Bugtester)
2. Butterfly Effect: Chrysalis (or Butterfly Garden) reaches +5 Mult (10 butterflies) in one run. (Lepidopterist)
3. Rainbow Jar: one fruit of every size from Cherry (1) to Rockmelon (10) in the jar at once. (Rainbow)
4. Golden Melon: make a Watermelon out of a gold Rockmelon (10). (Golden)
5. Exact Change: reach a jar's target exactly with the last merge. (Accountant)
6. Close Shave: clear a jar while the pile is over the line and the overflow timer runs. (Daredevil)
7. Southpaw: clear a jar of 10 or more drops dropping every fruit in the left half. (Southpaw)
8. Full Ladder: one combo that makes every size from Strawberry (2) to Watermelon (11). (Climber)
9. Untouchable: beat a boss at depth 5 or deeper without the pile ever going over the line. The gold line idea was dropped: it is only drawn with High Wire or Climbing Ivy. (Untouchable)
10. Medusa's Garden: petrify 5 Oranges (5) in one run. (Medusa)
11. Rock Bottom: 6 rocks in the jar at once. (Geologist)
12. Mouldy Oldie: let 3 fruit go mouldy in one jar and still clear it (The Rot). Badge.
13. Seller's Remorse: sell a charm and buy the same charm back before the next jar. Badge.
14. Empty Pockets: beat a final boss holding 0 coins (before the payout). (Pauper)
15. Not Interested: leave 5 crates unopened in one run. Badge.
16. Pear-Shaped (secret): lose a run with a Pear (7) as the fruit over the line. (Pear-Shaped)
17. Fruit Fly: keep a fruit in the air for 2.5 seconds without touching anything. Measured: 3s never happened in 60 Whirl uses, 2.5s about 1 in 20, Shake under 1s. (Fruit Fly)

Tracking added for them: drop side, airtime, pile over the line this jar, the fruit over the line at game over, sizes made in the current combo (see `CLAUDE.md`, Awards).

## Cosmetic rewards (built, v1.27)

For awards that should not unlock power (pillar 7). Called Looks in the game, data in `COS`, worn from Options.

- Titles: a tag before the player's name, shown on the leaderboard. First choice for hard awards. v1.50 added the long-haul ladder: 29 lifetime-count awards, 3 or 4 tiers per counter, titles from Common to Legendary, no unlocks, left out of Almanac completion. Since v1.49 most awards carry one, with a rarity by how hard the award is: Common (first steps), Uncommon, Rare (a run goal or a tricky feat), Epic (long-haul or hard boss goals), Legendary (Overripe, Golden, Climber, Professor).
- Jar skins (8): one for a win with each starting jar (Pink Ceramic, Deep Glass, Velvet, Steel, Planks), Golden for Ripeness 4, Melon Rind for Ripeness 8, Crystal for a full Almanac.
- Backgrounds (7): one per final boss beaten (Throne Room, Orchard Sky, Midnight), The Deep for the depth 12 boss, Melon Patch for 10 Watermelons, Sunset for 10 wins, Notebook for half the Almanac.
- Fruit skins (3): Solid Gold (200 gold merges), Past It (25 mouldy fruit), Black and White (a depth 3 boss with no charms). Each is a colour ramp applied to the sprites by brightness, so they need no new drawings. Past It is brown, not green, so mould still shows on it.
- Sound sets (3): Chiptune (1,500 merges), Marimba (6,000 merges), Wood Block (50 crates). Only the merge sound changes.
- Almanac stamps: a dated seal on earned awards, and a completion bar. Half and full completion are awards.

Animated (v1.30), for the six that are hardest to earn, so a moving look is a mark of skill: Melon Rind (Ripeness 8), Crystal (full Almanac), Golden (Ripeness 4), The Deep (depth 12 boss), Sunset (10 wins), Black and White (a boss with no charms). A new look from a hard award should move too, one from a count of things done should not.

The lifetime numbers are guesses, not measured against real play. The jar frame is only 6 pixels wide, so skins read mostly through colour. Ideas not built: skins for the tool bar and HUD, a second sound per set (land, combo), animated fruit skins.

Normal-play awards can keep unlocking charms, tools and jars as now. Obscure awards should not lock gameplay content.

## Families and the Orchard row (doing: stage 1 layout v1.33, stage 2 families and the Orchard v1.34)

Why: Rogue feels less strategic than Balatro. Builds hang off narrow pieces (fusions need two exact halves, ~28% of runs see both uncommon halves), so a loss often comes down to the shop. Balatro has broad axes (suits) and lets you shape what you draw. A fruit bag (deck) was considered and turned down by the user: the random queue is what gives tools their job. This keeps the random queue and lets the player tilt it.

### Plan summary (read first, 16 Nov)
Decided by the user:
1. Fruit families as a second axis (list below). No fruit bag.
2. Orchard row: a separate row of 2 slots (3 with an upgrade) for items that only shape drops. Green outer border, far right of the top row above Next.
3. Bosses gain stream enchantments (phase 1) and Orchard disenchantments (phase 2), shown under the boss picture.
4. Hidden weight towards the missing half of a held fusion (soft pity, below). Steer players to fusions over rares.
5. Style items: no Style slot. Throwing and speed items are charms, physics and placement items are tools. Tools can be timed (counted in drops) or toggles (tap on/off, 1 charge per drop while on, several can run at once). Slingshot can become a toggle.
6. Bouncy fruit (new state) from the Orchard item Rubber Tree, and a rare bounce ×Mult charm for throwing builds.
7. Layout: pause folds into one i button that opens a tabbed screen (Run info first, Almanac, Options, Resume, Quit run at the bottom). Drops bar moves to just above the tool bar, the jar keeps its size and moves up.

Still open: the charm/Orchard/tool rule and whether Lodestone, Rich Soil and Prospector move to Orchard; where the i button sits; item names and numbers; family wildcard (Pineapple).

Suggested order: layout first (i screen, drops bar, top row with Orchard space, screenshots at 360 and 412px), then families + Orchard row + family scorers, then fusion weight, then style items and toggles, then the boss stream layer. Rebalance with the bot after scoring changes. Each stage asked for separately, one commit series each.

### Stage 2 as built (v1.34)
User calls (16 Nov): Lodestone, Rich Soil and Prospector moved to the Orchard. Pineapple is Tropical only, no wildcard. The Apple and Pear family is called Pome, so "Orchard" only names the row. More Orchard items than first proposed, and more dynamic ones that tie into existing builds.

Family merge = two fruit of that family merging (so two Cherries count as Stone fruit). Measured with the aiming bot, fresh 24-drop jar: Stone 1.7, Berries 5.2, Citrus 4.1, Pome 0.1, Tropical about 0 merges a jar. Pome, Tropical and Melons grow as the pile carries over.

| Orchard item | Rarity, price | Does | Feeds |
|---|---|---|---|
| Lodestone (moved) | Common 4 | Every 5th drop is a Magnet | Aim, Sharpshooter |
| Citrus Grove | Common 4 | Lemons drop twice as often | Zest, Marmalade |
| Berry Patch | Common 4 | Strawberries and Grapes drop twice as often | Berry Picker, Jam, small fruit |
| Forecast | Common 4 | Shows the 2 fruit after Next | Aim, Fortune Teller |
| Morning Dew | Common 4 | First 6 fruit of each jar are Cherries | Early Bird, Cherry Pit, Small Fry, pets |
| Crop Rotation | Common 4 | Drops cycle Cherry, Strawberry or Grape, Lemon | Medley, aim |
| Rock Garden | Common 3 | Every 8th fruit is a rock | Gargoyle, Zen Garden, Shatter, Compost |
| Prospector (moved) | Uncommon 6 | 1 in 10 drops gold | Gold, Treasure Hunter |
| Weeding | Uncommon 6 | Cherries never drop | Big fruit |
| Hothouse | Uncommon 6 | 1 in 12 drops an Apple (Horseshoe doubles it) | Pome, Cider Mill, big fruit, chance |
| Second Helping | Uncommon 6 | Every 5th fruit copies the one before | Aim, combos, Fortune Teller |
| Beehive | Uncommon 6 | Every 6th drop arrives pollinated (×3, ×4 with Butterfly Garden) | Pets (Nectar eats pollinated first) |
| Golden Hour | Uncommon 7 | Last 4 drops of each jar arrive gold | Gold, Photo Finish, Magpie |
| Hot Bed | Uncommon 6 | A combo's 3rd merge turns Next into a Magnet | Combo |
| Rich Soil (moved) | Rare 9 | Every drop one size bigger | Big fruit |

| Charm | Rarity, price | Does |
|---|---|---|
| Zest | Common 5 | +0.3 Mult per Citrus merge this jar |
| Berry Picker | Common 5 | Berry merges +15 points |
| Cherry Pit | Uncommon 6 | +0.5 Mult per Stone fruit merge this jar, two Peaches ×5 |
| Cider Press | Uncommon 7 | Pome merges ×3 |
| Medley | Uncommon 7 | ×0.15 more per family merged this jar |
| Tiki Bar | Rare 9 | ×0.25 per Pineapple merge, for the run |

Fusions: Marmalade (Zest + Citrus Grove: the Grove's effect, +0.5 Mult per Citrus merge), Jam (Berry Picker + Berry Patch: the Patch's effect, Berry merges +25 points and ×1.5), Cider Mill (Cider Press + Hothouse: the Hothouse's effect, Pome ×4), Zen Garden (Gargoyle + Rock Garden: a rock every 6th fruit, rocks safe, ×0.25 per rock) are charms. Fortune Teller (Forecast + Second Helping: 3 fruit after Next, every 4th copies the one before) is an Orchard item. Raised Bed: upgrade, 10 coins, +1 Orchard slot.

Shop: 1 Orchard item a visit. Crates: 1 charm pick in 5 becomes an Orchard pick.

### Stage 2 measurement (16 Nov, v1.34)
Bot rebuilt (kept out of the repo): aims at the highest fruit of the same size, else the lowest column. Buyer A is the smart buyer from "Ripeness check" (×Mult charms, Abacus, Sprout, Big Basket, seeds 4 to 7, Charm Pouch, Seed Bag, cheap Watering Can and Hot Sauce, up to 3 rerolls at 14+ coins, best crate pick, no tools, no Orchard). Buyer B is A plus the family scorers, Orchard items that pair with a held scorer (Citrus Grove with Zest, Berry Patch with Berry Picker, Hothouse with Cider Press, Rock Garden with Gargoyle) and the general ones (Weeding, Beehive, Golden Hour, Second Helping, Prospector). 400 runs each, Classic Jar:

| Ripeness | main (v1.32.4), A | v1.34, A | v1.34, B |
|---|---|---|---|
| 1 | 14.0%, depth 6.78 | 11.3%, depth 6.45 | 25.5%, depth 7.22 |
| 4 | 1.8%, depth 3.89 | | 3.3%, depth 4.22 |
| 8 | 0.3% (1 win), depth 2.81 | | 0%, depth 2.99 |

- The Orchard is two free slots of power, so a buyer that uses it wins about twice as often on Ripeness 1. Higher Ripeness barely moves: it is the drop and target rules there that kill runs, not the build. The user's call (16 Nov): Ripeness 1 is meant to be the easy level.
- Before the retune below, B won 27.5% on Ripeness 1.
- One jar at depth 7, base loadout Juicer, Honey Pot, Hot Streak, Heavyweight, 40 jars, fresh pile (noise about ±15%): Zest first measured ×1.50 at +0.6 (a common, Juicer ×1.2 to ×1.4), now +0.3 at ×1.42 against Juicer ×1.38 on the same run. Cherry Pit ×1.04 as ×2/×6, now +0.5 per Stone merge ×1.39. Medley ×1.06 as "last 3 merges 3 families", now ×0.15 per family ×1.54. Marmalade ×2.33 at +0.6, now +0.5. Jam ×1.77, Cider Mill ×2.05, Zest + Citrus Grove ×1.83, Cider Press + Hothouse ×1.82. Hive and Weeding ×1.2. Rich Soil ×1.63 (unchanged, but no longer takes a charm slot). Golden Hour and Prospector pay about 4.4 coins a jar.
- Zen Garden measured ×1.0 on a fresh pile: its rocks pile up over a depth in a real run, so it needs play. Forecast, Morning Dew, Crop Rotation, Second Helping and Lodestone score ×0.9 for a bot that can not use them: they are aim tools.

### Families
A tag on each size, on top of size. They jump across sizes, so a family build rewards a pattern, not a block (unlike Small Fry and the size-range charms).
- Stone fruit: Cherry (1), Peach (9)
- Berries: Strawberry (2), Grape (3)
- Citrus: Lemon (4), Orange (5)
- Orchard: Apple (6), Pear (7)
- Tropical: Pineapple (8), one member, could count as any family (wildcard)
- Melons: Rockmelon (10), Watermelon (11)

### Orchard row
- A second charm row, separate from the 5 scoring slots. 2 slots, a 3rd from an upgrade. Shown near Next, its own shop section.
- Orchard charms only change what drops and what state a drop arrives in. Never the score maths.
- Examples: Citrus Grove (Lemons drop twice as often), Weeding (Cherries never drop), Hothouse (1 drop in 12 is an Apple), Gilded Crate (every 8th drop arrives gold), Second Helping (every 5th drop matches the one before), Forecast (shows 2 more fruit after Next).
- Gilded Crate and Second Helping are the "deck enhancement" layer without a bag: the stream is upgraded, not a list of cards.

### Family scorers (main 5 slots)
- Charms that read families: +1 Mult per Citrus merge this jar, ×2 on Peach merges, Fruit Salad (×1.5 when the last 3 merges were 3 different families).
- Fusions join an Orchard charm with its scorer (Citrus Grove + a citrus scorer), so a build has a spine: shape the queue, then score what you shaped.
- A family is a broad axis, so more of each shop is partly useful.

### Bosses on the stream (built in v1.37)
Built as recommended (16 Nov): every boss jar draws one drop curse and one Orchard curse per depth. Sour Graft, on the user's call, makes each Orchard item work in the opposite direction (Citrus Grove: Lemons half as often; Weeding: Cherries twice as often; Rich Soil: one size smaller; Morning Dew: Lemons first; Hothouse: 1 in 12 a Cherry; Forecast: Next hidden; Second Helping: never the same; Beehive, Golden Hour, Prospector: mouldy drops; Hot Bed: a rock; Rubber Tree: Sticky; Lodestone and Crop Rotation, which have no plain opposite: rocks every 5th / 4th; Rock Garden: no rocks). Hardy and Pesticide are upgrades. The Ripeness curse was skipped, since every boss already brings two.

Curse retune (v1.37.1, after testing the merge): the first numbers were far too harsh. One depth 1 boss jar (The Taxman), no items, 60 to 80 jars, jar score against no curse: Blight on Berries or Citrus −52% (half of all drops became rocks), Frost −23% (it used the Frozen boss special, which freezes the fruit around it and shrinks it), Worms every 7th −19%, Blight on Stone −10%, Overgrowth −7%, Bramble −3%. Now: Blight hits one size, Cherry to Grape, every 3rd one (−6 to −10%), Worms every 12th, Frost freezes the drop itself where it lands for 3 seconds every 4th drop (−4%), Overgrowth −7%. Bot, buyer B, 400 runs: Ripeness 1 7.0% wins with the harsh curses, 15.3% (depth 6.66) after the retune; Ripeness 4 0.3% (depth 3.32, was 3.3% in v1.34); Ripeness 8 0% (depth 2.50). The curses take back about what the Orchard gave at Ripeness 1 (main was 14% before this series) and make the high levels harder. Boss preview (next depth's boss and its curses in the hub and shop) and the Detour skip reward are in; Bribe stays the paid reroll.
Phase 1 enchants the stream, phase 2 disenchants the player's Orchard row.
- Enchantments: Blight (one family stops dropping, replaced by rocks), Overgrowth (1 drop in 5 is a Cherry whatever the Orchard row says), Worms (every 7th drop arrives mouldy), Frost (every 6th drop is stuck in place for 2s), Bramble (Next hidden, Forecast too).
- Disenchantments: Uproot (Orchard charms switched off, the Thief's twin), Sour Graft (Orchard charms work backwards, its slot must show an obvious red flipped look or it is unreadable), Pest (steals the leftmost Orchard charm for the jar and uses it against you).
- Contracts can offer stream curses as handicaps. A Ripeness level could add a stream curse to every boss.
- Counter items: Hardy (Orchard charms can't be switched off), Pesticide (no mouldy drops). Only worth buying once the boss is seen coming.

### RNG relief to go with it
- Show the next depth's boss early, and a boss reroll (upgrade or skip reward). Required once bosses hit the Orchard row. Origin: a Sleight of Hand + Battery + Juggler + Cash Out + Fat Wallet money loop was ended by The Padlock with no answer available.
- Pity for fusion halves: superseded by the hidden weight in "Steering to fusions".
- Score table in Run info: what each size is worth with the current build, so the target can be planned against.
- Charm editions (already under Later).

### First slice and open points
- Family tags, the Orchard row with 2 slots, ~8 Orchard charms, ~6 family scorers, a few fusions. Boss layer after.
- Run save gains an Orchard list: version bump (`RV`) with a migration.
- Queue shaping makes runs more consistent, so re-run the balance bot, and give it a policy for Orchard charms or it will undervalue them.
- Each new item needs an icon grid, `ANIM` entry, Almanac rows, dev panel support and events through `rgEv`.

### Steering to fusions (added 15 Nov, built in v1.35)

Since v1.58.2 a held fusion's halves are never offered again (`RG.fz`). The five halves shared by two fusions (Lucky Clover, Sprout, Pip Collector, Busy Bee, High Wire) come back (v1.58.3) while the run holds the other half of their other fusion and not that fusion, so a second copy is only offered when it makes a fusion.
Built: the hidden weight as below (rarity is rolled first, the weight only acts within the half's rarity), Grafter (uncommon, 7: +2 Mult per fusion held, started below the +3 first suggested), Rootstock (common, 5: a fusion made gives a random seed 2 levels). The user kept recipes in the Almanac only and turned down the mark on halves in later runs (16 Nov). Measured over 400 runs of 24 shops, one half held, nothing bought: an uncommon half (Hot Streak) never offered in 60% of runs before, 0.5% after, first offered at shop 18.7 on average before, 7.1 after; a common half (Juicer) 8% never before, 0% after, first at 9.0 before, 2.4 after; a rare half (Melon Fever) 75% never before, 14% after.
Bot, buyer B (now also buying Grafter and Rootstock), Ripeness 1, 400 runs: v1.34 23.0% wins, depth 7.22, 0.69 fusions made a run; v1.35 27.0% wins, depth 7.13, 1.01 fusions a run. The win rate moved within noise, the fusion count by about half.

Goal: stop "drop this for a rare". Recipes stay hidden until both halves are held.
- Hidden weight (user accepted it on 15 Nov, was turned down before): while one half is held, the missing half's shop and crate weight starts at ×2 and gains +1 per shop it fails to show, resetting when it shows. Soft pity in place of a hard guarantee. Since v1.124 it is capped at ×4 and starting tools never count as a held half (see Rules, jars and fusions plan).
- Fusions should beat any rare on the power budget, so holding a half is a real bet.
- Found recipes stay in the Almanac. In later runs their halves carry a small mark in the shop. Undiscovered ones stay hidden.
- Fusion payoff charms: Grafter (+3 Mult per fusion held), Rootstock (making a fusion gives a random seed level).
- Optional: halves grow a little per jar held.

### Style items (added 15 Nov, built in v1.36)
Built, on the user's go (16 Nov): Ricochet (common 5, +0.2 Mult per thrown wall bounce this jar), Curveball (uncommon 6), Pinball (rare 9, ×1.25 per bounce up to 4 if the thrown fruit merges before resting 0.4s), Quick Hands (common 4, drop gap 0.3s), Slow Cook (uncommon 6, +0.5 Mult per second waited before the last drop, up to +4), Lingering (uncommon 6). Toggles: Slingshot (charge 6, now a tool, saves migrate), Moon Boots (8), Long Arm (6). Timed: Tilt (8, 3 drops), Twin Drop (10, 2 drops). Rubber Tree (Orchard, uncommon 6, every 5th drop bouncy for 4 bounces). Bank Shot dropped as a copy of Trick Shot. Lead Weight may target the held fruit (user, 16 Nov). The bot does not throw or wait, so none of this is measured: needs human playtests, above all Slow Cook (+4 for waiting 8 seconds a drop may be too generous) and Moon Boots with bouncy fruit.

Items that change how you play, like Slingshot and long combos played fast. No separate Style slot (the user found it narrows builds).
- As charms (change every drop): Ricochet (+1 Mult per wall bounce of a thrown fruit), Bank Shot (thrown fruit merging after a bounce ×2), Curveball (thrown fruit curve towards the nearest match), Quick Hands (drop gap 0.55s to 0.3s), Slow Cook (+Mult per second since the last drop, capped).
- As timed tools (bursts, counted in drops, shown with the countdown badge): Moon Boots (low gravity), Tilt (tip the jar), Long Arm (drop from any height; built as a toggle in v1.36, a timed tool of 3 drops since v1.40), Twin Drop (two fruit at once). Tune each with charge cost and length in drops. Tool charm Lingering: timed tools last 2 more drops.
- Needs human playtests, a bot can't judge feel.
- Toggle tools (third tool kind beside fire and armed): tap on, tap off. While on, each drop costs 1 charge; it switches off when charge runs out. Slingshot as a toggle: drags only throw while it is on, so a stray flick never throws by accident. Padlock switches toggles off. Fits Moon Boots and Long Arm too, letting the player pick the moment instead of a fixed length.
- Bouncy fruit (new fruit state, does not exist yet): high restitution, bounces off walls and fruit. Feeds Slingshot, Trick Shot, Ricochet and Bank Shot. Source: an Orchard charm, Rubber Tree (1 in 5 drops arrives bouncy), so the throwing build gets a queue-shaping piece like the family builds.
- Bounce ×Mult (rare charm, name open, e.g. Pinball): a thrown fruit gains ×1.25 per wall bounce, paid only if it merges before settling, lost on a miss. Accuracy traded for points. Cap the bounces counted (about 4), or bouncy fruit in low gravity farms it. Target combo: Rubber Tree + Slingshot + Moon Boots + Heavyweight.
- Several toggles may run at once (up to the 4 tool slots). Each drains its own charge per drop, merges refill all of them, so the limits are slots and charge. Check that Moon Boots + bouncy fruit still settle in reasonable time.

### Charm, Orchard or tool (rule proposed 15 Nov, not decided)
- Charm: has a scoring effect (points, Mult, ×), even if it also changes drops.
- Orchard: only changes what drops or the state it arrives in, no scoring text.
- Tool: the player chooses when (fire, armed, or toggle).
- Existing drop-shaping charms under this rule: Lodestone, Rich Soil, Prospector are pure and would move to Orchard. Fireworks, Bite Size, Volcano, Snack Pack, Sharpshooter, Treasure Hunter score, so stay charms. Alternative: leave every existing charm where it is and use Orchard only for new items (no migration, less tidy).
- Moving charms needs an `RV` bump: a migration moves them from `ch` to the Orchard list (overflow beyond the Orchard slots stays as a charm or is refunded).
- Orchard fusions: cross-row like tool fusions. Orchard + charm makes a charm when the result scores (Sharpshooter would become Lodestone + Bullseye, freeing the Orchard slot), Orchard + Orchard makes an Orchard item (e.g. Rubber Tree + Prospector: bouncy gold drops).

### Layout for the Orchard row (open)
- Worst case to fit at 360px CSS width: charms 5 + Charm Pouch + Charm jar + Stowaway (8), tools 4, Orchard 3, plus pause, i, Next, boss icon.
- (Superseded by the user's layout below.) Proposal: Orchard slots sit beside the Next preview, small, since they act on Next. The boss icon moves or shares that cluster. Header charm row and tool bar unchanged.
- Fallbacks if it crowds: header charms shrink past 6, or the Orchard cluster collapses into one icon that opens a card (like `tipShow`).
- Mock up with Playwright screenshots at phone widths (360 and 412) before building.
- User's layout (15 Nov, replaces the proposal above): pause and i leave the top row. The top row holds charms and, on the far right above Next, the Orchard slots with a green outer border (about 10 spots in all). Under the boss picture: the boss's stream enchantments and disenchantments.
- Pause and i merge (user, 15 Nov): one i button. It pauses the jar and opens a tabbed screen: Run info (default tab), Almanac, Options. Resume (and the sticky ×) returns to the jar, Quit run sits at the bottom of the screen. Replaces the pause screen, `#infoB` and the `G.inf` route. The empty-header tap opens the same screen. Where the i button sits is open (left end of the HUD score line suggested).
- Drops bar moves from the HUD to just above the tool bar (user, 15 Nov). The jar keeps its size and moves up into the space the drops bar leaves in the HUD, so play is unchanged.
- User's HUD draft (16 Nov, mock-up over the live game at 360px): top-left the depth and boss name, with the boss icon under it and the stream badges (orange = on the drops, red = on the Orchard row) beside the icon. Score and target centred with the score bar under them. Mult top right, Next under it. Drops bar and the single i button above the tool bar, as above. Under the score bar, centred: the Last line (points × Mult = score, kept for pillar 1), then the boss tag line (`bossIn`, e.g. "Make a Pear (7)") under it (user, 16 Nov). Layout decided.

### Parked ideas from the same talk (not adopted, not rejected)
- Consumables: cheap one-shot items (like tarot cards) that change a seed level or the next few drops.
- Online (feasibility only, 15 Nov): public profiles and a friends list fit the existing Firebase setup (a public `pub/$uid` slice, friend requests, a heartbeat for online status, rules change by hand). Multiplayer: async seeded challenges are easy and give the daily seeded run, live versus with separate jars (send rocks to the opponent) is moderate, a shared jar is hard and not recommended.
- Turned down: a fruit bag (deck) in place of the random queue; a separate single Style slot; a hold slot (overlaps Swap and weakens the random queue).


## Limbo (v1.42)

Rare, 8 coins, the user's idea. ×3 Mult with no condition, paid for with the line sitting 25% of the jar lower (The Lid is 14%, 22% in phase 2, and they stack). Builds: anything that wants a big ×, and the near-the-line pieces, since the gold line comes down with it: Hedgehog (climbs sooner, its gold line is 30% of the room below the line), Phoenix and Safety Net (they clear the top half of the room below the line, so they catch the overflows Limbo causes), High Wire, Brinkmanship, Harvest. The user named Hedgehog and Phoenix as its build. Its risk is a carried pile: bought with a tall pile, the jar starts over the line. Not measured by the bot yet.

## Pool expansion plan (agreed 18 Nov)

The user's call after a build-variety check: late runs converge on the same general rares and Legendaries, pets rarely come together, and fusions should open more builds, hybrids included. Measured over 4,000 simulated runs (shop only): any one uncommon is offered 0.4 times a run, a common 1.8, a rare 0.2. An eating pet (Caterpillar, Mole, Hedgehog) is offered by depth 3 in 41% of runs, and only 36% of those then see a pet payoff by depth 5. 54% of rares offered are build-neutral ×Mult. The Orchard was ruled out as the cause: it has its own shop slot and row.

Order of work: shop changes, editions, pet levels, then items in batches of about 12 (pets and bombs first), each batch with icons, ANIM entries and a bot check.

**Built in v1.43 (18 Nov):** shop 5 slots and rare 2.4%, shop crate fusions, editions, pet levels, batch 1 (the 7 pet and 6 bomb items, fusions Alpha, Feast, Honeycomb, Cluster Bomb). Changes from the plan: Alpha triples XP instead of starting pets at Lv2; Lv5 Bee is 5 at a time with no pollen carry-over and Lv5 Ladybird is ×2.5 with no second ladybird (both left for later); Zest Bomb hits up to 3 Citrus anywhere in the blast, since only touching Citrus would rarely fire; Shrapnel also hits 5 fruit instead of 3. Not bot-measured yet.

**Built in v1.44 (18 Nov), batch 2:** the 3 Wildcard items, the 5 family items, the 3 boss counters, fusions Full Deck, Carnival, Citrus Blast, Fondue. Changes from the plan: Fruit Salad and Carnival pay on the merge that brings a combo to 3 families (the last merge of a combo is not known when it scores); Citrus Blast keeps Citrus Squeeze's merge charge too; Blue Cheese merges mouldy with mouldy only, Fondue opens mouldy and frozen fruit to any fruit of their size. The bot pass waits for the end of the expansion (the user's call).

**Built in v1.45 (18 Nov), batch 3:** small fruit, big fruit, combo and the gold trio (pulled forward so the gold award had an item to open), fusions Playground, Skyscraper, Avalanche, Grand Finale, Big Bang, Fort Knox, Gold Digger. Changes from the plan: Piggyback became Golden Berry (1 in 8 Strawberries made are gold), Gold Rush became Pay Dirt (an award is already called Gold Rush), Rapid Fire gives +0.3 Mult for the jar each time 3 drops land within 2 s, Finisher pays when a combo ends (+25 per merge in it). Gold Standard is capped at +5, Fort Knox at +7, like Fat Wallet.

**Award locks (v1.45, the user's ask):** 11 awards each open one new item: Good Boy (clear a jar holding a pet) Pet Collar, The Very Hungry Caterpillar (Caterpillar level 5) Well Fed, Top of the Food Chain (4 level 5 pets at once) Alpha, Golden Thread (a fruit gold through 6 merges) Gold Standard, Kaboom (5 fruit from one Boom) Chain Blast, Wild Night (3 Wildcard merges in a jar) Masquerade, Cheese Course (beat The Rot) Blue Cheese, Thaw (beat Cold Snap) Ice Sculptor, Tiny Army (20 fruit of size 2 to 4 in a jar) Nursery, High Rise (3 fruit of size 8+ at once) Skyline, Domino Effect (a combo of 7) Domino. The items from before the expansion stay open (standing decision 2).

**Built in v1.46 (18 Nov), batch 4:** seeds, tools, position and rocks, economy and chance, Lob, fusions Harvest Festival, Workshop, Amphitheatre, Crystal Cave, Hedge Fund, All In, Catapult. Changes from the plan: Recycler makes every 4th tool use in a jar free (a tool can only be used at full charge, so "refund 1 when used at full charge" would always fire); Toolsmith makes targeted tools 2 charge cheaper instead of two uses at 1.5× (Workshop: every 3rd use free); Compost Bin reads the jar just played; Compound Interest is capped at +5, Hedge Fund at +7. Double or Nothing counts as a chance charm for Horseshoe and Rabbit's Foot; its chance (and All In's) is capped at 3 in 4 since v1.47, so Horseshoe can not make it certain.

## Orchard expansion (built in v1.47, 18 Nov)

The user's call: the Orchard was thin (17 items, mostly Common) and should grow by about 20, more Uncommons, each quietly feeding one of the new builds. 6 Common, 12 Uncommon, 2 Rare. Every one has a Sour Graft text (`rv`): the periodic ones become a rock, the size ones a Cherry (or a Lemon for Seed Rain). The Orchard shop roll moved from 70/26/4 to 55/41/4.

| Item | Rarity | Does | Feeds |
|---|---|---|---|
| Maple Tap | C | every 7th fruit Sticky | Sweet Tooth |
| Sugar Maple | C | every 10th fruit Candied: +40 points on its merge | any |
| Cherry Orchard | C | Cherries twice as often | Nursery, Small Fry, Playground |
| Mushroom Ring | C | every 12th drop mouldy | Blue Cheese, Fondue |
| Frost Pocket | C | every 10th drop freezes for 3 s | Ice Sculptor, Fondue |
| Wind Sock | C (needs Slingshot) | throws 25% further | Ricochet, Pinball |
| Grafting Vine | U | every 12th fruit a Wildcard | Wild Card, Masquerade (no Joker Seed needed) |
| Gunpowder Tree | U | every 9th fruit a Boom fruit | the bomb charms (no Fireworks needed) |
| Treat Tree | U (needs a pet) | every 8th fruit a Treat: pets eat it first, +1 XP | pet levels |
| Double Blossom | U | every 10th drop comes with a free copy | combo, small fruit |
| Spark Bush | U | every 8th fruit Charged: its merge gives every tool +1 | tools, Stage Fright |
| Money Tree | U | every 10th fruit carries a coin | economy, Compound Interest |
| Volunteer Seedlings | U | every 8th fruit one size below the best-seeded size | seeds, Harvest Moon |
| Termite Mound | U | every 12th fruit Brittle: crumbles 6 s after landing | Bonfire, Demolition, Compost |
| Tropical Breeze | U | every 20th fruit a Pineapple | Tiki Bar, Tropical Punch |
| Firefly Glade | U | every 6th fruit Glows: its merge always continues the combo | Finisher, Drumroll, Domino |
| Sinkhole | U | every 8th drop Heavy | Low Tide, Floor Show, Ballast |
| Seed Rain | U | every 6th fruit a Cherry or Strawberry | small fruit, Tiny Army |
| Gourd Vine | R | every 15th fruit a Pear | big fruit, Skyline |
| Golden Apple Tree | R | every 12th fruit a gold Apple | gold, big fruit |

### Shop and crates
- 5 charm slots in the shop (was 3), 6 with Bigger Shelf. The rare chance per slot goes from 4% to 2.4%, so rares offered per run stay at about 2.9. With the pool at about 52 commons and 79 uncommons, per-item offer rates come back to today's.
- Shop crates offer a ready fusion as their first pick, like boss crates: the Charm Crate a charm fusion, the Tool Crate a tool fusion, the Seed Crate a fusion with a seed half (Seed Vault, Greenhouse, Bloom, Honeycomb, Harvest Festival). Fusions free a slot, so getting them sooner eases slot pressure.
- Build steering (×2 weight on build-mates, like fusion steering) was the other option. Not built: 5 slots chosen instead.

### Editions (the user's idea, Balatro's foil and holographic)
Any charm, Orchard item or tool can come with an edition, rolled on shop and crate offers. Bonuses are passive and count towards every merge's score while the item is held and working (The Thief's switched-off charms lose it).
- **Candied** (the foil): +15 points on every merge. Sugar-glaze sheen. 2% of offers (4% until v1.47.2), +2 to the price.
- **Juiced** (the holographic): +1.5 Mult. Rainbow shimmer. 0.8% of offers (2% until v1.47.2), +3 to the price.
- **Ambrosia** (the polychrome, v1.48): ×1.5 Mult, joins the × product. Pale gold glow with drifting sparkles. 0.3% of offers (about 0.6 seen in a full run), +5 to the price. Legendaries never carry an edition.
  Bot check (v1.48, new bot kept out of the repo, weaker than the v1.39 one: aims at the lowest uncovered match, else the lowest column beside a size ±1, 75 frames a drop, buys ×Mult then +Mult charms, seeds 4 to 7, Charm Pouch, Seed Bag, Hot Sauce, Fertiliser, up to 3 rerolls at 14+ coins, no tools bought. Ripeness 1, Classic Jar, 100 runs each, wins ±4 points): no item 1% (depth 5.59). Juicer 3% (6.24), Juiced 11% (6.72), Ambrosia 17% (7.04). Tip Jar 3% (5.43), Ambrosia 12% (6.24). Limbo 20% (6.97), Ambrosia 40% (7.64). Ambrosia is about 1.5 times what Juiced adds on the same item and doubles a strong rare.
The point is to make a player take an item they would pass on. v1.47.2: the rates were set per offer when the shop held 3 charms. With 8 offers a shop (5 charms, 1 Orchard item, 2 tools) plus rerolls and crate picks, a full run showed about 8 Candied and 4 Juiced, and Juiced turned up more often than a rare charm (0.16 a shop against 0.12). Cut to 2% and 0.8%: about one Candied every 6 shops and 1.5 Juiced a full run. Bonuses unchanged. A fusion keeps the better edition of its halves (Ambrosia over Juiced over Candied). Sell value includes the edition's price.

### Pet levels (Vampire Survivors)
A pet gains 1 XP per jar cleared while held and 1 per 5 actions (meals, pollinations, ladybird hops). Levels at 2, 5, 9 and 14 XP (Lv1 to Lv5). Selling loses the level. Kept in the charm (`v` style field), no save bump. Level pip on the slot, sound and flash on level-up. Every pet at Lv5 also gives ×1.25 Mult (the ×Mult pets lack, earned over time like Snowball). Lv5 effects change how a pet behaves and never copy a fusion (Butterfly Garden's ×4 pollen, Feeding Frenzy, Truffle Hunt's coin). A fusion keeps its pet's level.

| Pet | Lv1 | Lv5 |
|---|---|---|
| Caterpillar | size ≤3 every 5 drops, 45 pts | size ≤4 every 4 drops, 70 pts |
| Mole | size ≤4 every 6 drops, 40 pts | size ≤5 every 4 drops, 65 pts |
| Hedgehog | size ≤6, at most every 3 drops | size ≤7, at most every 2 drops |
| Busy Bee | every 4 drops, 3 at a time | every 3 drops, 5 at a time, pollen survives one merge |
| Ladybird | ×2 | ×2.5 and a second ladybird |

Optional later: evolutions (a Lv5 pet plus a set charm becomes its fusion at the next crate without the other half).

### New items (C common, U uncommon). 24 C, 34 U
Checked against the pool on 18 Nov for crossovers. Fourteen first ideas clashed and were replaced (Powder Keg/Fireworks, Leftovers/Pet Treats, Cherry Picker/Cherry Pit, Pocket Change/Scratch Card, Swarm/Hoarder, Gold Dust/Alchemy, Aftershock/Cyclone, Overclock/Stage Fright, Corner Pocket/Wallflower, Bank Shot/Trick Shot, Mulch/Abacus, Spare Battery/Battery, Jam Jar/Jam, Hot Hands/Quick Hands).

- **Bombs**: Short Fuse C (Boom fruit go off on landing, +10 per fruit hit), Shrapnel C (blasts 50% further), Demolition C (+3 points to every merge per fruit destroyed this jar), Zest Bomb U (Boom fruit only hit Citrus, each gives +0.3 Mult for the jar), Bloom Bomb U (Boom fruit grow what they hit one size instead, those score half on their next merge), Chain Blast U (a fruit a Boom destroys has 1 in 3 to explode too).
- **Wildcards** (new special fruit: merges with any size, makes one size up from the bigger, scores half): Joker Seed U (every 10th fruit is a Wildcard), Wild Card C (Wildcard merges score full), Masquerade U (Wildcards count as every family).
- **Pets**: Pet Collar C (XP ×2), Doggy Bag C (each meal +0.1 Mult for the jar), Pollen Count C (+0.5 Mult per pollinated fruit in the jar), Truffle Hunt C (each Mole meal pays 1 coin), Well Fed U (after 3 meals in a jar, ×2 Mult for the rest of it), Pack Leader U (×1 Mult, +0.25 per pet held), Cross-Pollination U (a pollinated merge levels its size's seed, once per jar).
- **Small fruit**: Pip Squeak C (merges making a size 2 nudge nearby fruit apart), Piggyback C (the fruit Rewind or Swap puts back is gold 1 in 4), Kindling U (merges making size 2 or 3 give +1 tool charge, once per drop), Nursery U (+0.25 Mult per Cherry and Strawberry in the jar, Cherry merges ×2).
- **Big fruit**: Big Break C (the first size 7+ merge each jar ×3 Mult), Ballast C (Apples and up sink faster and push harder), Skyline U (×1, +0.25 per different size 6+ in the jar), Landslide U (making a size 8+ settles the pile and gives +2 Mult for the jar).
- **Combo**: Finisher C (the last merge of a combo +25 points per merge in it), Rapid Fire C (three drops within 2 s, the third +20 points), Domino U (a combo of 4+ gives 1 drop back), Drumroll U (every combo of 3+ gives +0.2 Mult for the jar).
- **Seeds**: Compost Bin C (a seed level costs 1 less per fruit destroyed this jar, up to 3), Harvest Moon U (the first time each jar you make a size with seed level 3+, ×3), Seed Bank U (seed prices stop rising after level 3).
- **Gold**: Gold Rush C (the first gold merge each jar pays 3 more), Gold Plating U (gold fruit never count as over the line), Gold Standard U (+0.1 Mult per coin earned from gold this run).
- **Tools**: Jump Start C (the first merge each jar gives every tool +2 charge), Tremor C (Shake and Rumble give +1 charge to the other tools), Recycler U (a tool used at full charge refunds 1), Toolsmith U (targeted tools can be used twice, at 1.5× the charge).
- **Position and rocks**: Floor Show C (floor merges +15 points), Balcony C (merges above the gold line +40 points), Pebble Polish C (each rock touching a merge +15), Centre Stage U (middle third ×2 Mult), Geode U (a rock touched by 3 merges cracks into a gold fruit).
- **Families**: Citrus Squeeze C (Citrus merges +1 tool charge), Tropical Punch C (Pineapple merges pay 3 coins), Berry Bowl C (Berry merges in a combo +20 points), Fruit Salad U (a combo with 3 families ×3 on its last merge), Orchardist U (+0.5 Mult per Orchard item held).
- **Economy and chance**: Tip Jar C (+1 coin every 10 merges), Loose Change C (selling a charm gives 2 more), Compound Interest U (+0.05 Mult per coin of interest this run), Double or Nothing U (each merge 1 in 2 ×2 Mult, else ×0.75).
- **Boss counters**: Blue Cheese U (mouldy fruit merge with each other at ×2), Ice Sculptor U (fruit that were frozen ×2 on their next merge), Sweet Tooth C (Sticky fruit +20 points when they merge).
- **Throwing**: Lob C (thrown fruit fly higher and land 0.5 s later). Changed in v1.55.3: Slingshot throws ×1.3.

Pack Leader, Skyline and the Lv5 pet ×1.25 break the "no unconditional ×Mult below rare" rule on purpose, each earned or gated. Bot-check them.

### New fusions (22)
New + new: Cluster Bomb (Shrapnel + Chain Blast), Citrus Blast (Zest Bomb + Citrus Squeeze), Big Bang (Bloom Bomb + Landslide), Full Deck (Joker Seed + Wild Card), Carnival (Masquerade + Fruit Salad), Alpha (Pack Leader + Pet Collar), Feast (Well Fed + Doggy Bag), Gold Digger (Truffle Hunt + Gold Rush), Honeycomb (Pollen Count + Cross-Pollination), Playground (Nursery + Kindling), Skyscraper (Skyline + Big Break), Avalanche (Domino + Drumroll), Harvest Festival (Harvest Moon + Seed Bank), Fort Knox (Gold Plating + Gold Standard), Workshop (Recycler + Toolsmith), Amphitheatre (Centre Stage + Floor Show), Crystal Cave (Geode + Pebble Polish), Hedge Fund (Compound Interest + Tip Jar), Fondue (Blue Cheese + Ice Sculptor).
New + existing: Grand Finale (Finisher + Crescendo), All In (Double or Nothing + Lucky Clover), Catapult (Lob + Curveball).
Each is about both halves plus a bit. Still without a recipe: Short Fuse, Demolition, Wild Card, Ballast, Rapid Fire, Compost Bin, Jump Start, Tremor, Balcony, Tropical Punch, Berry Bowl, Loose Change, Sweet Tooth, Pip Squeak.


## Bot pass for the pool expansion (v1.47.1, 18 Nov)

Run once at the end of the expansion, on the user's call. Bot rebuilt the same way as "Tool bot and v1.39 fixes" (kept out of the repo): 33-column aim (about 200 on a fresh jar, like before; it now pre-flips its aim under The Mirror), the same tool policy, Classic Jar, Ripeness 1. Its buyer values a charm or seed by how much it raises the score of a typical merge for sizes 2 to 8, leans 1.3× towards ×Mult charms like buyer B, takes the Orchard items buyer B took, sells its weakest charm for one clearly better, and never takes a crate pick worth nothing to it. The same bot was run on v1.42 (just before the expansion) and on main, so its quirks cancel out.

| Build | Runs | Wins | Depth |
|---|---|---|---|
| v1.42 | 800 | 25.6% | 7.09 |
| v1.47 | 1,100 | 21.6% | 7.03 |

The gap is about 2 standard errors and depth is the same: no real change in power. A small drop would fit the bigger pool thinning out this bot's best buys.

One item given at the start, 50 runs each (±6 points), confirmed at 150 (±3.7) where marked. No item: about 22%. Targets as before: commons and uncommons 20 to 30%, rares 25 to 35%, nothing above 40% (fusions may sit higher).

- **Pets now carry a run**, which was the point: Pet Caterpillar 35.3% (150; was 21.7% before levels), Mole 24.7% (150), Busy Bee 16%. With the Caterpillar: Pet Collar 34%, Doggy Bag 32%, Well Fed 28%, Pack Leader 36%, Demolition 38%, Feast 46%. Bee: Pollen Count 26%, Cross-Pollination 28%. Mole: Truffle Hunt 30%. The Caterpillar sits at the top of the band; watch it in human play before touching it.
- **Editions**: Juiced Juicer 38% (150) against a plain Juicer 28%; Candied Honey Pot 44% (150) against Honey Pot 28% (150). Candied cut from +15 to +10 points: 32.7% (150). Juiced left at +1.5. Both only turn up on 2 to 4% of offers.
- **Fusions**: Feast 46%, Skyscraper 38%, All In 32% (150), Grand Finale 32%, Hedge Fund 30%, Amphitheatre 28%.
- **Charms at or above the line**: Centre Stage 32%, Domino 30%, Drumroll 30%, Recycler 28%, Pip Squeak 28%, Golden Berry 28%, Double or Nothing 26.7% (150), Ballast 26%, Finisher 26%, Pay Dirt 26%, Nursery 24%, Compost Bin 24%, Jump Start 24%, Tremor 24%, Balcony 22%. Lucky Clover for comparison 20% (150).
- **Low for this bot, and why**: Rapid Fire 14% (it drops every 1.2 s, so 3 drops never land within 2 s), Joker Seed alone 14% (half points; with Wild Card 28%), Kindling 12% and Toolsmith 18% (the bot's tools are worth little to it), Big Break, Landslide, Skyline and Tropical Punch 16 to 18% (the bot rarely makes size 7+ fruit early), Pebble Polish 14% and Geode 10% (with Rock Garden, which alone drops it to 8%), Citrus Squeeze, Berry Bowl, Fruit Salad, Tip Jar, Compound Interest, Gold Plating 16 to 20%. Gold Standard with Prospector 44% = Prospector alone 44%: the bot earns too little gold for it to show.
- **Orchard, given at the start**: Volunteer Seedlings 34%, Golden Apple Tree 32%, Money Tree 29.3% (150), Seed Rain 28%, Sugar Maple, Frost Pocket, Grafting Vine, Double Blossom, Termite Mound 22%, Spark Bush, Firefly Glade 20%, Maple Tap 18%, Mushroom Ring, Treat Tree (no pet), Gourd Vine 16%, Cherry Orchard, Tropical Breeze, Sinkhole 14%, Gunpowder Tree 10% (the bot can not play Boom fruit, like Fireworks).
- **Not measured**: the bomb charms (the bot can not play Boom fruit), the boss counters (they need their boss), throwing (the bot never throws), Ripeness above 1, award difficulty.


## Jars that change play (v1.55)

The user's ask: jars that genuinely change how a jar plays, with a challenge, opened by challenges. The six before them change money and slots; these change the physics or the stream.

| Jar | Twist | Upside | Opened by |
|---|---|---|---|
| Seesaw | The jar leans towards the heavier side, every fruit slides that way | +3 drops, ×1.5 on merges made while level | Even Keel: beat a boss with as many drops on each half (12+) |
| Clockwork | No drop count: 2.5 s per drop on a clock, the fruit drops by itself after 2 s | Time left pays as unused drops | Quick Draw: beat a boss at depth 2+ in 12 drops or fewer |
| Giant | Drops are Grape to Orange only, the jar 25% wider | Bigger merges, worth more points; targets ×1.5 to match | Big Leagues: a jar of 10+ merges with no Strawberry or Grape made |
| Moon | Half gravity, bouncier floor | Starts with the Slingshot | Lift-off: 3 Trick Shots in a run |
| Hourglass | The walls pinch halfway down; a Pineapple (8) or bigger can not pass the neck | +1 Orchard slot | Pineapple Express: 3 Pineapples in a run |

Builds: Seesaw favours placement and position charms (Wallflower, Low Tide, Centre Stage). Clockwork favours combo and Rapid Fire, and hurts Slow Cook. Giant kills the small-fruit build and feeds big fruit (Trellis, Old Oak, Skyline). Moon is the throwing jar (Trick Shot, Ricochet, Pinball, Curveball). Hourglass splits the jar in two rooms, so the Hedgehog and the over-the-line tools (Harvest, Phoenix) matter more.

Not measured: the upsides are first guesses. Run the bot on each before judging them; Giant's ×1.5 targets are the likeliest to be off.

Measured (v1.124, bot aiming each fruit at the highest match, depth 1, no items, 40 jars each): Classic 191 against a target of 100, Giant 318 against 150, Deep (with no target penalty) 227 against 100. Giant's bigger fruit score 1.66 times as much, so its ×1.5 target is a little generous, not a penalty: kept. Deep's old ×1.15 made it even with Classic; without it Deep is about 19% easier per jar, the starter-deck pattern (a plain upside), the user's call to remove jar penalties.

## Rules, jars and fusions plan (agreed 30 Nov, v1.124 on)

The user's read: the game still feels dry, the same items seem to keep turning up, and jars only make a run harder where Balatro's decks change how you play.

Findings: the shop is uniform within a rarity (70% common, 56 commons), so the repetition is mostly in kind, not in id: about 115 of the 155 charms are "condition, then points or Mult", and most of the 49 fusions are their halves with bigger numbers (about 10 add a behaviour: Fondue, Big Bang, Cluster Bomb, Sharpshooter's Magnet, Zen Garden, Gold Digger...). Steering did repeat items: starting tools counted as halves, so Classic's Swap pushed Juggler (Sleight of Hand) at nearly every run, and a fusion is never sold, so the run was funnelled the same way every time.

Decisions (the user's picks):
- Steering only for halves the player chose (bought or picked from a crate). Starting tools carry `s:1` and never steer. The steering weight is capped at `FWC`=4. Crates still offer a ready fusion first.
- Jars are trade-offs, never a difficulty step (Ripeness is the difficulty). Each jar has one rule bend that points at builds without forcing them.
- Jar tilt: the items in a jar's theme (`JT`) weigh `JTW`=1.5 within their rarity in the shop and crates. Mild on purpose: every run still sees the whole pool.
- Every new or reworked charm and fusion gets a scene in the jar to the animation standard in `CLAUDE.md` (the user's rule: like the rest).

Order of work, one step at a time, the bot after each:
1. (v1.124, done) Remove the jar target penalties (Deep), steering on chosen halves only with a cap, the jar tilt for all 11 jars.
2. Four new jars, each a rule bend. Candidates: Greenhouse (start with 2 Orchard items, +2 Orchard slots, 1 charm slot fewer), Kennel (start with a level 3 pet, pets level twice as fast, 1 charm slot fewer), Quarry (every 6th drop a rock, rocks score when cleared), Jester (every 8th fruit a full-points Wildcard, Next hidden), Relay (combos last 2 s, merges outside a combo score half), Market (2 more charm slots in the shop, rerolls cost 1, no unused-drops pay), Graft (crates always offer a fusion, the first fusion each run takes no slot), Blender (points and Mult are averaged before they multiply). Each needs an award to open it, a title, a jar tilt and a look in the jar.
3. Fusions get rule bends, about 8 a batch: each keeps its halves' effect and adds one behaviour only the pair justifies (Grand Finale: the merges of a combo that ends score again at half; Four-Leaf Clover: a failed chance makes the next one certain; Still Water: fruit in the bottom third do not roll; Melon Mania: the first Watermelon each jar stays until merges touching it have scored ×2...). Each gets its own fused scene.
4. 10 to 15 new charms on verbs the pool lacks: retrigger (a merge scores twice), a looser merge rule (sizes one apart merge), growth carried on the fruit itself, destroy a neighbouring charm to grow, a different score formula. Each with its scene.
5. Rework the plain number commons over time (not cut: the overlap is on purpose).

Jars removed (v1.124, the user's go-ahead: only Classic was being played): Piggy, Deep and the Charm Jar, plain stat or slot trades. Their awards keep their titles; when the new jars land, To the Bottom (win a run) is meant to open Market, Still Going (depth 10 boss) Graft, Early Finish (boss with 8+ drops left) Relay, so players who earned them get the jar through `PF.heal`. The user picked all eight new jars (Greenhouse, Kennel, Quarry, Jester, Relay, Market, Graft, Blender), so step 2 is eight jars, after redoing the Hourglass and Seesaw art to the jar art rule in `CLAUDE.md`.

Step 2 as built (v1.128, overnight while the user slept): all eight jars, rules as listed above with these choices: Quarry's rocks score +25 each when a merge touching them breaks them, and count as destroyed (so the destruction charms pair with it); Relay halves a merge more than 2 s after the last; Graft's "first fusion takes no slot" is +1 charm slot while any charm fusion is held; Market's rerolls cost 1 (Loaded Dice keeps its free first reroll). Blender: the blended score (P+M)²/4 is never below P×M, so the jar is always generous; the depth 1 bot with no items scored 896 against Classic's 181, so targets are ×3.5 at depth 1 easing to ×1.2 from depth 8 (`GBQ`), a guess past depth 1 that needs a bot with items. Bot, depth 1, no items, 25 jars: Classic 181, Quarry 226, Relay 201, Jester 208. Awards: Green Fingers (4 Orchard items held, Green Thumb, Rare), Best in Show (a pet at level 6, Top Dog, Rare), Rock Solid (beat a boss with Gargoyle, Pebble Polish or Geode, Quarryman, Uncommon), Full Motley (5 Wildcard merges in a jar, Court Jester, Epic), Mixologist (3 Watermelons in a run, Rare); Early Finish, To the Bottom and Still Going now open Relay, Market and Graft.

Step 3, batch 1 as built (v1.129): Four-Leaf Clover (a miss makes the next merge's chances certain), Grand Finale (a combo of 3+ replays its merges at half), Still Water (no rolling in the bottom third), Melon Mania (the first Watermelon stays for 3 ×2 merges), Smoothie (blends in the smallest touching fruit of size 3 or less), Wildfire (burning fruit keep the combo going), Jam (Strawberry + Grape make a Lemon), Cider Mill (a falling Apple or Pear crushes a Cherry or Strawberry). The user's call with it: less leaning towards fusions, so the missing half weighs 1.25 + 0.25 per shop missed up to ×2 (was 2 + 1 per shop up to ×4) and shop crates no longer offered a ready fusion first. That crate change was never asked for (the user, 2 Dec: "I didn't say do that") and is undone in v1.143.1: shop crates offer a ready fusion first again; only the wooden crate from a skip leaves it out (except on the Graft Jar).

### Run bot measurement (v1.129, 30 Nov)

A new whole-run bot (kept out of the repo): drops on the highest fruit of the held size, else the lowest of 12 columns, one drop every 40 frames (0.64 s); buys the charm that most raises a typical merge of sizes 2 to 8 per coin (×Mult charms ×1.3, nothing under +3%), Orchard items at a flat value, seeds by the same test; takes the first crate pick it can, fuses whenever it can, never uses tools, never sells, never skips. Ripeness 1, 50 runs a setup (depth ±0.2, wins ±4 points). It is weaker than the v1.47 bot (Classic about 3% wins, depth 5.5), so read the numbers against each other, not as win rates.

Fusions given at the start, the same bot on main before v1.129 (old) and on v1.129 (new). No item: old depth 5.31, new 5.77.

| Fusion | Old depth (wins) | New depth (wins) |
|---|---|---|
| Four-Leaf Clover | 6.54 (8%) | 7.14 (4%) |
| Grand Finale | 7.01 (8%) | 6.91 (6%) |
| Still Water | 6.81 (4%) | 6.88 (12%) |
| Melon Mania | 6.14 (8%) | 6.69 (16%) |
| Smoothie | 6.58 (4%) | 6.55 (0%) |
| Wildfire | 6.76 (8%) | 6.94 (10%) |
| Jam | 6.58 (4%) | 6.42 (0%) |
| Cider Mill | 6.12 (2%) | 5.78 (4%) |

No bend broke a fusion. Four-Leaf Clover and Melon Mania gained about half a depth (2 to 3 standard errors), the rest moved within noise. Cider Mill may have lost a little: the bot never aims an Apple at a Cherry, and every crush is one small merge fewer.

Jars, Ripeness 1 (Classic and Tool Kit 100 runs):

| Jar | Depth | Wins | Jar | Depth | Wins |
|---|---|---|---|---|---|
| Clockwork | 7.84 | 24% | Moon | 5.72 | 4% |
| Blender | 7.76 | 20% | Graft | 5.58 | 4% |
| Seesaw | 6.52 | 10% | Giant | 5.57 | 0% |
| Jester | 5.78 | 4% | Classic | 5.37 | 2% |
| Relay | 5.35 | 0% | Market | 5.34 | 0% |
| Kennel | 5.00 | 2% | Tool Kit | 4.99 | 3% |
| Quarry | 4.96 | 0% | Greenhouse | 4.91 | 0% |
| Bare | 4.23 | 4% | Hourglass | 3.77 | 0% |

- Clockwork is the outlier, and not only because the bot is fast: at one drop every 1.2 s it still reached depth 7.2 (12% wins) against Classic's 5.4 (0%). 2.5 s a drop gives about two drops for every one at a human pace.
- Blender is well above Classic past depth 1, so `GBQ` from depth 3 on (a guess) is too low.
- Hourglass is far below: the neck stops the bot's pile from settling. It may be easier for a human who aims round it.
- Greenhouse and Kennel undersell here: the bot values Orchard items flatly and does nothing to help pets.
- Fixed in v1.129 (the user's go-ahead): Clockwork 1.8 s a drop (was 2.5): depth 6.7 at one drop every 1.2 s (was 7.2), still 8.0 for the 0.64 s bot, so fast play keeps its edge, which is the jar's point. Blender `GBQ` [3.5, 3.2, 3, 2.8, 2.6, 2.4, 2.2, 2.1] (was [3.5, 2.8, 2.2, 1.8, 1.5, 1.35, 1.25, 1.2]): depth 6.2, 2% wins. Hourglass +3 drops a jar: depth 4.7, 2% wins, still under Classic; +5 is the next step if players find it too hard.

Step 3, batch 2 as built (v1.130): Golden Goose (every 10th fruit a golden egg, paying half the new size in coins), The Mint (a size 6+ merge stamps the smallest fruit touching it into a coin fruit), Headliner (the first tool use each jar fires again, or an aimed, toggled or timed tool gets its charge back), Marathon (in the last 6 drops a size 5+ merge gives a drop back, 3 a jar), Climbing Ivy (fruit touching a wall never count as over the line), Skyscraper (the line rises 3% per different size 6+, up to 4), Playground (dropped Cherries and Strawberries bounce 4 times), Avalanche (the 5th merge of a combo shakes the jar).

Run bot, the same as batch 1 (50 runs a setup, Ripeness 1, depth ±0.2), main before v1.130 (old) against v1.130 (new). No item: old 5.15, new 5.07.

| Fusion | Old depth (wins) | New depth (wins) |
|---|---|---|
| Golden Goose | 5.89 (2%) | 6.34 (10%) |
| The Mint | 6.34 (8%) | 6.18 (2%) |
| Headliner | 5.14 (2%) | 5.21 (2%) |
| Marathon | 6.37 (0%) | 6.75 (12%) |
| Climbing Ivy | 6.59 (2%) | 6.47 (8%) |
| Skyscraper | 6.09 (4%) | 6.02 (4%) |
| Playground | 5.88 (0%) | 5.96 (2%) |
| Avalanche | 5.98 (2%) | 5.75 (2%) |

No bend broke a fusion. Golden Goose and Marathon gained about 0.4 depth (2 standard errors): the eggs' coins buy more, and the drops back stretch the last jar. Both stay inside the range batch 1's fusions sit in (6 to 7). The rest moved within noise. Headliner shows nothing here because the bot never uses tools; Climbing Ivy and Skyscraper help near the line, where this bot rarely plays.

Two sessions built a batch 3 in parallel (this one and `ccr-31cd371e-cle6mk`). The user's rule for merging them: keep whichever is cooler, more fun and has better synergy, and the art with more effort. Kept from the other: Treasure Hunter (two gold fruit skip a size; bot 7.13 depth, 12% wins) and Carnival (a 3-family combo makes Next a Wildcard; 5.65, 2%). Kept from this one: Keepsake, Feast, Greenhouse, Golden Hand. Marmalade and All In had the same rule in both. The other session's batch 3 rules for the record: Keepsake +10 points per merge in the chain behind a merge (7.00, 12%), Feast a drop back per meal after 3 (6.08, 4%), Greenhouse every 8th merge of a seeded size levels that seed, Golden Hand gold through 2 merges.

Step 3, batch 3 as built (v1.131, the user's go-ahead: "do the rest of the items we have planned"): Greenhouse (once a jar, making your best seeded size grows its seed 1 level), Snack Pack (every 8th drop every Cherry in the jar is eaten for 20 points each, counted as destroyed), Butterfly Garden (every 6 drops each butterfly it has made, up to 3, pollinates one of the highest fruit), Menagerie (every 5th pet meal in a jar rings a bell and every pet held comes at once), Feeding Frenzy (the caterpillar also eats up to 2 small fruit touching its meal, 90 points each), Treasure Hunter (two gold fruit merge into a gold fruit and pay 5 coins), Marmalade (a Lemon and an Orange merge into an Apple, like Jam), Golden Hand (the first fruit a Golden Hand fruit touches turns gold too). Not measured by the run bot yet. Each has a grand set piece (the user's new bar, see CLAUDE.md): a Wardian case on an abacus, a lunchbox, a butterfly arbour, a barn with a dinner bell, a fish tank, a treasure chest, a marmalade pan on a stove, a colossal golden hand.

Greenhouse nerf (v1.131, the user's call: the fusion is too strong; another session's run bot had it at depth 8.2 and 70% wins against 6 to 7 for other fusions): +0.3 Mult per seed level, up to +8 (was +0.75, uncapped). Not re-measured.

Step 3, batch 4 as built (v1.131): Seed Vault (once a jar, the first merge that makes an unseeded size plants it), Keepsake (the jar's first fruit is framed: never over the line, each merge it is in adds +0.12 and the new fruit stays framed), Alpha (once a drop, a pet's action calls the next pet held), Feast (a pet's meal grows the smallest fruit that was touching it one size), Honeycomb (a pollinated merge leaves the new fruit pollinated once), All In (a win streak adds ×0.5 a win, up to ×5; a miss resets), Cyclone (during its ×2 every merge keeps the combo), Philosopher's Stone (a merge with a gold fruit turns the rocks touching it gold). Set pieces: a vault door, a gilded portrait on an easel and an ornate frame on the fruit, a wolf howling on a rock, a banquet table, a skep and honeycomb, a casino table with a chip tower, a storm cloud and twister, an alchemist's bench. Not measured by the run bot.

Harvest Festival (each of its ×3 merges also pays 1 coin, a lantern lights for each) and Sleight of Hand (1 in 3 swaps make the held fruit a Wildcard, a rabbit pops out of a top hat) bent in v1.131 too, which finishes step 3 for the fusions that only had numbers. Left as they were, with a look at the ones that already bend something (Fondue, Big Bang, Cluster Bomb, Sharpshooter, Zen Garden, Gold Digger, Fortune Teller, Crystal Cave, Workshop, Hedge Fund, Carnival, Full Deck, Catapult, Citrus Blast, Fort Knox, Volcano, the tool fusions), which keep their rules and get set pieces in the animation pass.

Step 4 as built (v1.131): nine charms on verbs the pool lacked, none of them a plain number. Echo (Uncommon, every 5th merge in a jar scores twice), Double Take (Uncommon, a merge making the same size as the merge before scores twice), Close Enough (Rare, a dropped fruit can merge with a fruit one size apart on its first touch, making one above the bigger), Hat Trick (Rare, three fruit of a size touching at once merge two sizes up: a skill shot, since two that touch merge at once, so the third has to land between two apart), Ripening (Common, every fruit gains +2 points a drop it stays, up to +30, scored in its merge), Fertile Ground (Uncommon, a fruit resting on the floor 5 drops grows a size, once, up to size 9), Gobbler (Rare, selling another charm feeds it: no coins, +0.25 Mult a coin), Momentum (Uncommon, each merge also scores 1% of the jar score so far, added after Mult so it does not compound with Mult), Glass Blade (Uncommon, ×3 Mult; it shatters the moment the pile goes over the line and is gone after the jar). Not measured by the run bot. Not locked behind awards (ask the user if they should be). Each has an icon, an ANIM entry and a scene (s4... in fx.js).

Jar tilt themes (v1.124): Tool Kit tool charms, Seesaw position, Clockwork speed and combo, Giant big fruit, Moon throwing, Hourglass small fruit. Classic and Crate have none. The throwing charms need the Slingshot (`req`), so on the Moon Jar they are about 9% of the shelf against 2% on Classic.


## Slingshot pull-back (v1.55.2 and v1.55.3)

The user found the flick throw unclear and asked for pull back and release, with a line showing the pull. Press, drag away, let go: the fruit flies the other way from the press point at up to 950·K px/s (the flick capped sideways speed at 450·K), in any direction. A full sideways throw now hits the walls 4 times (2 before), 5 in the Moon Jar, 1 when fired down. Knock-on changes the user approved: the dotted path stops at the first wall (the full path made bank shots close to certain), Ricochet capped at +3 Mult a jar (it grows with every bounce of the jar and roughly doubled), Lob became Slingshot throws ×1.3 (aiming high made its extra lift pointless; Catapult follows). Left alone: Pinball (capped at 4 bounces already), Curveball, Wind Sock (now scales height too), the Trick Shot awards (easier, not broken).

## Paring Knife and Teppanyaki (v1.59)

The user's idea. **Paring Knife** (tool, 5 coins, 7 charge, not locked): tapped while a fruit is in the air (dropped, thrown, or any fruit that has not landed yet; size 2 or bigger, no special fruit), the most recent one splits into two fruit one size smaller, pushed apart sideways (±150·K), keeping its fall or throw speed. The first half keeps gold, pollen and mould. With nothing in the air it does nothing and spends no charge. Each half carries `kn` = the drop count it was cut on: the halves can not merge with each other until the next drop (otherwise every cut would undo itself on landing), and a merge of a half with another fruit before the next drop is ×3 (in the merge's one-off multipliers, beside gold and Double Down), with "Clean cut! ×3". Like Twin with an extra step: the skill is timing the tap and aiming each half at a match. Builds: aim, throwing (Slingshot), small fruit. Not measured by the bot.

**Teppanyaki** (award, Epic, title Teppan Chef): win a run holding the Paring Knife and the Slingshot. It is the first award that opens two looks (`un` can be a list, `unL(a)`): the Great Wave background (`bg.wave`: a red sun, a far mountain, two rolling seas with foam claws, a koi leaping out every 5 s) and the Oni jar skin (`jk.oni`: red lacquer with seigaiha waves, two horns on the frame, three blue spirit flames drifting round it). Both animated.

## Rock awards (v1.65)

The user's idea: awards for winning a rock build. All three ask for a win holding 5 rock items. Rock items: Rock Garden, Gargoyle, Pebble Polish, Geode, Petrify, Shatter. A fusion counts once for each rock item in it (Zen Garden and Crystal Cave 2, Medusa 1), so fusing never lowers the count. 5 was picked over 6: with Ripeness 7's charm slot gone, 5 still fits without fusions (3 charms, Rock Garden, a tool), and 6 would force fusions on Ripeness 8.

| Award | Ripeness | Rarity | Title | Opens |
|---|---|---|---|---|
| You Rock! | any | Rare | Stonemason | Cobblestone jar (`k:'cobble'`, cobbles in three greys in dark mortar, still) |
| Rock and/or Roll! | 4+ | Epic | Rolling Stone | Rock Concert background (`k:'rock'`, animated: dark stage, three sweeping spotlights, rising notes, a boulder rolling across every 8 s) |
| Rock and Roll Hall of Fame, you! | 8 | Legendary | Rock Star | Rock Star picture (`pf.rstar`, animated: the rock in sunglasses, singing, with a twinkling star and a bobbing note) |

Not measured: how often a run sees 5 rock items. Gargoyle and Geode are Uncommon, the rest Common or tools.

## Paring Knife as a swipe (v1.66)

The user meant the Paring Knife to be a Fruit Ninja swipe, and v1.59 built it as a button. Now: tap the tool to ready it, then swipe through a fruit in the air to cut it. A swipe cuts every falling fruit it crosses for one charge (usually one, two with Twin Drop or Double Blossom). Halves can not be re-cut by the same swipe. The knife stays ready until a swipe cuts, so you can drop, then slice. A tap or slow aiming drag still drops your fruit. A fast swipe that misses does nothing, so a miss does not also waste a drop. The Slingshot works while it is ready (throw, then slice). The ×3 for a half merging before the next drop is unchanged. Not measured by the bot: the skill is now aiming the swipe, not timing a button.

## Paring Knife as a button (v1.207)

Dee, 24 Dec: the knives cut at a press, with the swipe kept as a switch in Options, Game (`KNO`). In Button mode one press is one cut of the lowest falling fruit of size 2 or bigger (`kCut`); cuts per charge are as before (2, Hibachi 3), and a press with nothing to cut uses nothing, which the swipe's miss did. That makes it a little stronger than the swipe: not measured. The item texts follow the switch (`kwTx`).

## Paring Knife: 2 swipes per charge (v1.67)

The user's pick after comparing 1 and 2. A full charge (7) now buys 2 swipes, and a fast swipe that misses uses one, so missing costs something and a sharp player gets up to twice the old value. The second swipe is a retry on the same falling fruit, which is what makes it feel like Fruit Ninja. The knife does not charge while a swipe is left, and a leftover swipe is lost when the jar ends. 1 swipe at charge 4 or 5 was the alternative (simpler, no retry). Not measured by the bot.

## Hibachi (v1.68)

The user's pick of three proposed knife fusions (Hibachi, Julienne = Paring Knife + Small Fry, Fillet = Paring Knife + Bullseye). **Hibachi** (tool fusion, Paring Knife + Trick Shot, 12 coins, 7 charge): everything the knife does with 3 swipes per charge instead of 2, plus Trick Shot's ×3 for a thrown fruit that bounces off a wall and merges before touching anything else. Cutting a thrown fruit makes both halves count as wall-bounced, so a half that merges on its first contact gets the cut's ×3 and the trick's ×3: ×9. Only turns up in a Slingshot run (Trick Shot needs it), on purpose a rare find. Builds: throwing, aim. Not measured by the bot. Also in v1.68: a fast knife swipe that misses counts as a swipe even with the Slingshot on, so a miss no longer throws the held fruit.

## Slingshot: no roof for thrown fruit (v1.69)

The user found the roof janky: a fruit fired upwards hit an invisible ceiling, lost its speed (×-0.3) and dropped almost straight down. The roof never counted as a wall bounce (Trick Shot, Ricochet and Pinball read only the side walls) and still does not. Now a thrown fruit in flight ignores the roof, leaves the screen and falls back under gravity, with an arrow and a dot in its colour at the top edge. A full-power throw straight up rises about 0.7 of a jar width above the line and takes about 2 s to come back. Guards: a thrown fruit in flight is never over the line (`ovl`), so a high throw can not start an overflow or count for On the Brink, and Fruit Fly's airtime pauses off screen so it is not made trivial. Other fruit (Shake, Rumble, Whirl, bouncy) still stop at the roof.

## Pet skill trees (v1.74, 24 Nov)

The user's idea: pets should feel like yours. A tree per pet (Pokémon Gen 5 animated sprite plus a simplified Borderlands tree), points spent between jars, the look changing with the build. Every pet has one; more pets will be added.

Each level after the first gives 1 point (4 at most), against 9 nodes in three branches, so a run fills one branch and dips into another. The old fixed Lv3 to Lv5 perks moved into the nodes (sooner, reach, bee capacity, the ×1.25). Each tree has one plain-power branch ending in ×1.25 and two that bend rules or feed another build.

| Pet | Branch | 1 | 2 | 3 | Feeds |
|---|---|---|---|---|---|
| Caterpillar | Glutton | 1 drop sooner | one size bigger | Favourite Food (pick a size) | destruction, small fruit |
| | Gardener | 1 XP to other pets a meal | every 3rd meal levels that seed | seeded sizes ×2 | seeds, pets |
| | Butterfly | ×1.2 per pet held | +0.25 Mult a meal this jar | ×1.25 | pets, ×Mult |
| Busy Bee | Swarm | 1 drop sooner | +2 pollinated at a time | 2 fruit a visit | pollen |
| | Honey | pollen ×4 | pollinated merge pollinates the nearest | +0.3 Mult a pollination this jar | pollen, combo |
| | Queen | +1 tool charge a pollination | pollinated fruit never over the line | ×1.25 | tools, safety |
| Mole | Digger | 1 drop sooner | one size bigger | 2 meals a visit | destruction |
| | Prospector | 1 coin a meal | every 3rd meal gilds the nearest fruit | leaves a gold fruit one size smaller | gold, economy |
| | Tremor | +1 tool charge a meal | +0.2 Mult a meal this jar | ×1.25 | tools |
| Hedgehog | Guard | 1 drop sooner | one size bigger | overflow timer +1 s | safety |
| | Spiky | +0.3 Mult a meal this jar | pops the smallest fruit touching its meal | ×1.25 | destruction |
| | Forager | at the gold line, no wait | Apples first, ×2 | 1 XP to other pets a meal | pets, big fruit |
| Ladybird | Lucky | +0.1 Mult a hop this jar | 1 coin a hop | ×1.25 | economy |
| | Flyer | hops to the biggest fruit | a second ladybird | her fruit never over the line | big fruit, safety |
| | Garden | +1 tool charge a hop | 1 XP to other pets a hop | her fruit is pollinated | pollen, pets |

### Bot measurement (v1.74.1, 24 Nov)

Bot kept out of the repo: one Lv5 pet (4 points) plus Juicer, 24-drop jars with an endless target, aims at the highest fruit of the held size, else the lowest of 8 columns. 120 jars per setup. A branch = its 3 skills plus the first skill of the next branch. "Old" = the pet with its tree removed, so the old fixed Lv3 to Lv5 perks apply. No pet (Juicer only): 379. The bot never plays at the line, so safety skills (Hedge Wall, Royal Guard, Guardian Wings), XP, tool charge and seeds show no value here. Coins = coins earned per jar beyond the payout.

First pass (as built):

| Pet | Old | Branch 1 | Branch 2 | Branch 3 |
|---|---|---|---|---|
| Caterpillar | 945 | Glutton 752 | Gardener 877 | Butterfly 1185 |
| Bee | 623 | Swarm 644 | Honey 903 | Queen 624 |
| Mole | 1153 | Digger 883 (4.4 coins) | Prospector 866 (7.4 coins) | Tremor 1052 |
| Hedgehog | 485 | Guard 377 | Spiky 490 | Forager 412 |
| Ladybird | 650 | Lucky 750 (3.1 coins) | Flyer 651 | Garden 1049 |

Changes: Social ×1.2 to ×1.1 per pet, Rich Pollen ×4 to ×3.5, Honey Rush +0.3 to +0.1, Quick Dig 1 to 2 drops sooner (the old perks gave the mole two), Nugget and Spot of Gold a coin every 2nd action (flag `coin:.5`, fractions kept per jar in `jcf`), Strike Gold every 2nd meal, Pollinator every 3rd hop (`ldP`). After:

| Pet | Old | Branch 1 | Branch 2 | Branch 3 |
|---|---|---|---|---|
| Caterpillar | 947 | Glutton 753 | Gardener 809 | Butterfly 1091 |
| Bee | 651 | Swarm 618 | Honey 747 | Queen 602 |
| Mole | 1146 | Digger 941 (2.2 coins) | Prospector 843 (3.8 coins) | Tremor 1207 |
| Hedgehog | 485 | Guard 377 | Spiky 490 | Forager 412 |
| Ladybird | 641 | Lucky 750 (1.3 coins) | Flyer 657 | Garden 626 |

Every branch is now within about 25% of the old perks. The plain-power branch of each pet (the one ending in ×1.25) sits 5 to 17% above, the rule-bend branches up to about 25% below, which is the price of their utility (pile control, coins, seeds, safety). Glutton and Guard were left below on purpose: they are missing exactly the ×1.25 they do not carry, and what they give (pile control, safety) the bot can not see. Next check with human run data.

Hedgehog rework (v1.74.2, the user's call: the pile hardly ever reaches the gold line, so the hedgehog barely acted and the caterpillar was the better buy). It now also comes every 7 drops and eats the highest fruit it can; the gold line still calls it. Alert became 1 drop sooner, Sniffer comes at the gold line with no wait. Every 6 drops at 50 points measured 1173 with the old perks (25% over the caterpillar at the same price); every 7 drops, 40 points and Apple Carrier ×2 measured: old 1032, Guard 899, Spiky 964, Forager 965 (caterpillar, same run: old 942, branches 752 to 1081).

## Orchard bends (v1.133, the user's go of 1 Dec)

Queue item 1 of the 1 Dec handover: Orchard items that bend how drops work, not only what drops. Before this, all 37 were "every Nth fruit is X" or "size X twice as often". Each still never scores (the Orchard rule). Sour Graft turns each into a rock every 8th fruit (9th for Seed Drill and Dandelion Clock; `OSR` in the engine).

| Item | Rarity, price | Rule (engine) | Feeds |
|---|---|---|---|
| Root Cellar `cellar` | Rare 9 | A tap on the Next panel (`hud(x,y)`, raw unzoomed coordinates, called from the app's pointerdown) stores Next in `cel` and deals a new one; a second tap swaps them. Cleared each jar. | Control; Bumper Crop (set up pairs), family and size builds |
| Pick Your Own `pyo` | Uncommon 6 | Every 5th deal (`pyN`) also draws `alt` for the fruit in hand (`cur`, since v1.157.3; it was Next), never the same size (rerolled 6 times, then a size down). A popup picks between them. | Control, any size build |
| Terraces `terr` | Rare 9 | `terrT()` each frame: the held fruit's base size `curB` (1 to 4, no special) is -1 over the left third, +1 over the right third, up to an Orange. | Aiming skill, small or mid fruit builds |
| Four Seasons `seasons` | Uncommon 6 | By the fruit dealt, 8 each: spring 35% Cherry or Strawberry, summer every fruit +1 (to an Apple), autumn 1 in 4 an Apple; by the drop, winter freezes every 3rd (`fzq`). | Changes over time; Frost and Ice Sculptor, Pome |
| Windfall `wfall` | Common 5 | `died(n)` queues the sizes of the fruit just destroyed (not merged: merges set `mg`) in `wfQ` (3 at most, capped at an Orange); `deal()` serves them first. | Destruction (Boom, pets, Termite Mound, Spiky Ball, crushes) |
| Companion Planting `comp` | Uncommon 6 | Every 4th fruit dealt is the size of the highest landed fruit (`topL`), up to an Orange. | Stacking on the pile, combos |
| Bumper Crop `bump` | Uncommon 6 | `bumpC()` after every deal, cellar or pick: the held fruit and Next, the same size up to a Lemon and no specials, join into one a size bigger and a new Next is dealt. | Root Cellar, Pick Your Own, Second Helping, Seed Rain |
| Monoculture `mono` | Common 5 | The jar's first merge sets `monoT` (its size, up to an Orange); after that 30% of fruit dealt are that size (about twice as often). | Size builds, Cherry Pit, Berry Picker |
| Seed Drill `drill` | Uncommon 6 | The jar's first 5 fruit (`gN`, no specials) are the row `drl`; after them every 3rd fruit dealt repeats it in order (`drK`). | Morning Dew (a row of Cherries), Rich Soil, Crop Rotation |
| Dandelion Clock `dand` | Uncommon 6 | Every 7th drop gets `dn`: a quarter of the gravity, a fall speed cap of 150·K and a pull towards the aim `cx` until it lands. | Aiming skill, Balcony, position builds |

Size items join `SZO` (greyed out on The Swarm's and The Gambler's jars, where they do nothing). Scenes: the Orchard diorama (the user's pick, 1 Dec, after rim props crowded the rim): while an Orchard item is held, the jar's back wall is an orchard landscape and each item adds its piece to it (`orDio` in `fx.js`, cards in fxlab under the Orchard filter). The older 37 Orchard items are due pieces of their own. Not yet measured by the run bot (queue item 7 runs it over these too).


## Fruit variants (v1.134, batch 1 of the user's go of 1 Dec)

Queue item 2: a special form a fruit drops in, each with its own look (drawn on the fruit sprite's pixel grid by `drawVar` in `draw.js`) and one rule. Each comes from an Orchard item rolled per fruit in `vsp()` (`VSP` in `engine.js`: `[item, 1 in n, variant]`, Horseshoe's luck applies); sources of the same variant add their chances, which is what batch 3's second sources will stack on. Variants are `sp` values (names in `SPN`, colours in `SPC`, set `VSPS`), so they never stack with another special, and `snap` drops them (a carried pile loses them, like tar). Sour Graft: each source makes a rock 1 in n. All Uncommon, 6 coins.

| Variant (item) | Chance | Rule (engine) | Feeds |
|---|---|---|---|
| Ghost (Haunted Orchard `haunt`) | 1 in 9 | The collision loop skips any pair with an unlit ghost unless the sizes match; meeting its size (merge or not) or the floor (`trigger`) lights it (`ghS`); `gs` fades its push-out over 0.4 s, then it is a plain fruit. Event `vghost`. | Delivering a fruit to its match under the pile, small fruit, combos |
| Balloon (Balloon Vine `bvine`) | 1 in 10 | `bl`=5 drops; once landed its gravity is reversed at 0.3 (capped 170·K up), clamped just under the line, mass ×0.3, never over the line in `ovl`. `vDrop` counts it down, `bPop` at 0. Event `vpop`. | Keeping a match at the top, safety near the line |
| Glass (Glasshouse Graft `ggraft`) | 1 in 8 | A falling (not yet landed) bigger fruit touching it: `glX` breaks it into two of a size smaller (`glQ`, added after the collision loop) that may not merge with each other until the next drop (`gh`/`ghj` in `canM`); a Cherry just breaks (`died`). Event `vglass`. | Small fruit, destruction (a Cherry), Bonfire |
| Overripe (Late Harvest `lateh`) | 1 in 8 | `ov`=4, counted down per drop once landed; at 0 `ripeF` grows it a size (to a Pear at most). Event `vripe`. | Big fruit, growth without merges |
| Chameleon (Chameleon Plum `cplum`) | 1 in 9 | v1.181: stays a Chameleon until it merges; its mood (green, yellow, red with the pile's height) colours it; its merge scores the biggest fruit in the jar's chips at ×1.5, ×2 or ×3 Mult and makes a Chameleon (v1.181.1) (`RULES.md` "The Chameleon"). Events `vcham`, `chdis`. Until v1.181 it shifted size while it fell (kept for a boss, below). | Play high for the red ×3; keep a big fruit in the jar |
| Thorny (Bramble Hedge `bhedge`) | 1 in 10 | Its first fruit contact that is not a merge: `thX` pops the smallest touching fruit (not rocks, pets, gold, anchored, harvesting), `died(1)`, no points. Event `vthorn`. | Destruction: Bonfire, Windfall, Compost, Demolition |
| Seedpod (Seedpod Tree `podt`) | 1 in 10 | A merge with it (`m.sps`) adds a Cherry beside the new fruit (`podX`). Event `vpod`. | Small fruit, Crumbs, Nursery |
| Double Yolk (Twin Stem `tstem`) | 1 in 12 | A merge with it: `ykGo` finds the nearest fruit of the new size; both get `yk` (stuck, no collisions), it slides in over 0.4 s (`ykTick`) and they merge again through `merge`. Event `vyolk`. | Combos, big fruit |

Scenes: each source is a piece of the Orchard diorama (`ORP` slot and `dio`, `fx.js` after `orTuft`): a haunted tree with a lantern and a drifting ghost, a vine arch with three balloons, a glass cloche over a graft, a tipped crate of overripe fruit with flies, a plum tree with a colour-changing chameleon, a long bramble hedge, a seedpod tree dropping winged seeds, twin stems over a nest with a gold-seamed egg. Each reacts to `vdrop` (a variant dropped) and its own event. Balance not measured by the bot yet.

## Size boosters (v1.135, batch 2 of the user's go of 1 Dec)

The user: people stack items to raise the chance of the fruit they want. Nine Orchard items that push one size, built to stack with the old ones (Berry Patch, Citrus Grove, Hothouse, Gourd Vine, Tropical Breeze). In-game text stays plain (the user: no algebra).

| Item | Rarity, price | Rule (engine `genT`, `chR`) | Stacks with |
|---|---|---|---|
| Strawberry Runners `runner` | Common, 4 | Strawberry weight ×2 | Berry Patch (×2 × ×2 = ×4: Strawberries go from 23% to 49% of drops) |
| Vineyard `vineyd` | Common, 4 | Grape weight ×2 | Berry Patch |
| Lemon Terrace `lterr` | Common, 4 | Lemon weight ×2 | Citrus Grove, Marmalade |
| Orange Blossom `oblos` | Common, 4 | The base 5% Orange becomes 15% | Valencia Grove |
| Valencia Grove `valen` | Uncommon, 6 | 1 in 10 an Orange | Orange Blossom |
| Scrumping `scrump` | Uncommon, 6 | 1 in 14 an Apple | Hothouse, Cider Mill (the chances add: 1 in 12 + 1 in 14 = about 15%) |
| Pear Espalier `espal` | Rare, 8 | 1 in 15 a Pear | Gourd Vine (every 15th) |
| Bromeliad Bed `brom` | Rare, 8 | 1 in 18 a Pineapple | Tropical Breeze (every 20th) |
| Rich Mulch `mulch` | Rare, 8 | Every other drop-more-often item 50% stronger (`muK` 1.5): a doubling becomes ×2.5 (`mk`), Orange Blossom ×3 becomes ×4, a "1 in n" chance ×1.5, an "every nth" item every n/1.5th (`muN`: Gourd 10th, Tropical Breeze 13th, Golden Apple Tree 8th, Seed Rain 4th, Volunteer Seedlings 5th), Morning Dew's first 6 become 9, Monoculture 30% becomes 45%. Its card names an example from the run's own Orchard (`mulEx`, `MLX` in `rogue.js`), else Hothouse 1 in 12 becomes 1 in 8. | everything above |

`chR` makes one roll per fruit over every "1 in" size item (Hothouse and Cider Mill 1 in 12 Apple, Scrumping, Valencia, Espalier, Bromeliad), each × luck × Rich Mulch, so items for the same fruit add. It runs after Morning Dew and before Crop Rotation, as Hothouse did. Sour Graft: the doublers halve their fruit, Orange Blossom cuts Oranges to a third, each "1 in" item makes a Cherry 1 in n, Rich Mulch makes the others half as strong. All nine are in `SZO` (greyed on Swarm and Gambler jars).

Measured (1500 drops each, no luck items): no items 23/23/25/26/4% for sizes 1 to 5; Hothouse 8.1% Apples, with Rich Mulch 12.5%, with Scrumping too 23%; Orange Blossom 15% Oranges; Pear Espalier 6.4% Pears; Bromeliad Bed 5.3% Pineapples; Citrus Grove + Lemon Terrace + Rich Mulch 67% Lemons. Run bot not run yet (after batch 3).

Scenes: each is a piece of the Orchard diorama (end of `fx.js`) that shows its fruit and reacts when one is dropped (the engine's `drop` event carries `l`, `y`, `r`; `orHit`): strawberry plant with runners (berries glint), vineyard posts and wire with three bunches (they swing), stone terraces with lemon trees (lemons glint), an orange tree in white blossom with drifting petals (a puff of petals at the fruit), a round orange tree (an orange falls and bounces, `orDrop`), an apple tree behind a dry-stone wall with a ladder and a sack (the sack wriggles, an apple falls), a pear tree trained flat on a brick wall (a pear falls), a raised bed of bromeliads with a pineapple (the hearts flush), a steaming mulch heap with a fork and a worm. v1.134.1 put the whole diorama behind a wash of the jar's inside colour (`ORW` .55) after the user found its colours mingling with the fruit; `orLay` now keeps every piece inside the jar.

## Second variant sources (v1.135, batch 3 of the user's go of 1 Dec)

Eight Common Orchard items (4 coins), one for each fruit variant, at 1 in 14. They sit in `VSP` beside the Uncommon source, so holding both adds the chances (Haunted Orchard 1 in 9 plus Will-o'-Wisp 1 in 14 = about 18% of fruit are Ghosts). Sour Graft makes each a rock 1 in 14 (`vsp`).

| Item | Variant | Partner | Scene (diorama piece) |
|---|---|---|---|
| Will-o'-Wisp `wisp` | Ghost | Haunted Orchard | a marsh pool in the reeds, a wisp of blue-green fire bobbing over it; it flies into each Ghost dropped |
| Dandelion Field `dfield` | Balloon | Balloon Vine | three dandelion clocks shedding seeds; a puff of seeds flies to each Balloon, fluff bursts when one pops |
| Sugar Glass Pear `sglass` | Glass | Glasshouse Graft | a glass pear on a plinth with a sliding glint; it flashes when a Glass fruit shatters |
| Fruit Fly Trap `ftrap` | Overripe | Late Harvest | a bait jar on a post with flies; they buzz harder at an Overripe drop, one zips to a ripening fruit |
| Kaleidoscope Rose `krose` | Chameleon | Chameleon Plum | a rose bush whose blooms cycle colour, faster at a Chameleon drop; a rainbow of petals when it settles |
| Holly Bush `holly` | Thorny | Bramble Hedge | a dark holly with berries; its leaves bristle, a leaf spins to each popped fruit |
| Sunflower Row `sunf` | Seedpod | Seedpod Tree | three sunflowers turning with the sun; seeds fly to the Cherry a Seedpod drops |
| Siamese Squash `squash` | Double Yolk | Twin Stem | two squashes joined at the side on a vine; they wobble when a Double Yolk merges |

The diorama's horizon moved up to 30% of the jar (was 42%, the user's ask: push the orchard towards the top), so the pieces stand clear of the pile for longer.

## The older Orchard items in the diorama (v1.136)

The user: the older Orchard items had no art in the orchard backdrop; items that suit weather should change the backdrop rather than show an object. All 37 now draw (end of `fx.js`).

- Weather and land (`ORWX`): `wx` paints behind the pieces, `wx2` in front of them and over the wash (small moving specks never read as fruit). Morning Dew: a dawn mist on the horizon, stronger during its first 6 drops (`d`), dew glinting on the grass. Frost Pocket: frosted grass and ground, snowflakes falling. Wind Sock: gusts streaking across the sky. Firefly Glade: blinking fireflies over the fields. Golden Hour: a low sun on the horizon and a warm wash, stronger on the last 4 drops (`g`). Seed Rain: a cloud shedding seeds. Tropical Breeze: hibiscus petals and warm streaks drifting across. Crop Rotation: the field below the horizon in three crop strips. Rich Soil: darker earth over the ground (at .45 so it does not darken the pile's backdrop much).
- Pieces (28, `ORP` slots, back-to-front order `ORD0`): each reacts when its kind of fruit drops (`orRx` on the engine's `drop` event, which now carries `sp`, `g` gold, `pol`, `rot`, `hv`, `bn`, `fz`, `free`): Lodestone (a magnet on a boulder, filings spark at a Magnet), Prospector (a gold pan and pick, nuggets flash at a gold fruit), Maple Tap (a tapped maple and bucket, sap dripping), Sugar Maple (a red maple shedding leaves, a candy at its foot), Cherry Orchard, Mushroom Ring (spores puff at a mouldy fruit), Grafting Vine (an arch whose fruit cycle colour), Gunpowder Tree (bombs on fuses, one fizzes), Treat Tree, Double Blossom, Spark Bush, Money Tree, Volunteer Seedlings, Termite Mound (termites troop out), Sinkhole (a hole and a warning sign), Gourd Vine, Golden Apple Tree, Citrus Grove, Berry Patch, Rubber Tree (a ball bouncing, higher at a bouncy fruit), Forecast (a weathervane that swings at every drop), Rock Garden, Weeding (a hoe and a basket of weeds), Hothouse (a lean-to with steamy panes), Second Helping (a table with two matching bowls), Beehive (a skep, a bee flies to each pollinated fruit), Hot Bed (a steaming frame), Fortune Teller (a striped tent with a crystal ball). fxlab cards `od<id>` under the Orchard filter.

Speed (v1.136): drawn straight onto the jar, three or more Orchard items cost about 5 ms a frame headless (two cost 0.3 ms; the jump came from the number of items, whatever their art, and was already there in v1.133 to v1.135). `orDio` now draws the whole diorama (`orDio0`) into one offscreen canvas at one pixel per grid cell (`ORDC`, about 70 by 100 pixels), refreshed 12 times a second and on any change of box, grid, fade or jar skin, and scales it up with one `drawImage` a frame (smoothing off). Every set measured since: under 1 ms a frame (seven pieces 0.43, five with weather 0.37, Crop Rotation and Rich Soil 0.88). Anything new in the diorama must stay on the `Q` grid (`fq`, `fxR`, `fzC`), or it blurs when scaled.

### Run bot over the v1.133 to v1.136 Orchard items (1 Dec)

The v1.129 bot rebuilt (drops on the highest fruit of its size else the lowest of 12 columns, every 40 frames; buys the charm or seed that most raises a typical merge per coin, Orchard items when affordable; takes the first crate pick it can; fuses; no tools, sells or skips). Ripeness 1, the item held from the start. Depth reached (a win counts as 9); 150 runs for the baselines, 50 for the v1.133 items, 30 for the rest (±0.2 to ±0.35).

| Setup | Depth | Wins | Setup | Depth | Wins |
|---|---|---|---|---|---|
| No item, main v1.132 | 5.13 | 2% | No item, v1.136 | 5.42 | 6% |
| Valencia Grove | 5.67 | 3% | Windfall | 5.64 | 4% |
| Companion Planting | 5.50 | 0% | Bumper Crop | 5.50 | 6% |
| Glasshouse Graft | 5.50 | 3% | Root Cellar | 5.48 | 0% |
| Lemon Terrace | 5.47 | 0% | Pick Your Own | 5.38 | 2% |
| Sugar Glass Pear | 5.33 | 3% | Late Harvest | 5.30 | 3% |
| Orange Blossom | 5.30 | 0% | Siamese Squash | 5.30 | 0% |
| Haunted Orchard | 5.27 | 0% | Rich Mulch | 5.23 | 0% |
| Dandelion Field | 5.17 | 0% | Sunflower Row | 5.13 | 0% |
| Holly Bush | 5.07 | 3% | Monoculture | 5.06 | 0% |
| Will-o'-Wisp | 5.03 | 0% | Seedpod Tree | 5.03 | 3% |
| Four Seasons | 5.02 | 2% | Pear Espalier | 5.00 | 0% |
| Balloon Vine | 4.97 | 3% | Vineyard | 4.97 | 3% |
| Scrumping | 4.97 | 0% | Fruit Fly Trap | 4.93 | 0% |
| Chameleon Plum | 4.83 | 0% | Terraces | 4.82 | 2% |
| Dandelion Clock | 4.73 | 0% | Twin Stem | 4.70 | 3% |
| Seed Drill | 4.67 | 1% | Bramble Hedge | 4.63 | 0% |
| Kaleidoscope Rose | 4.63 | 0% | Bromeliad Bed | 4.60 | 0% |
| Strawberry Runners | 4.43 | 0% | | | |

- Nothing is too strong: no item beats the no-item baseline by more than its noise (Valencia Grove and Windfall +0.2).
- The baseline moved +0.3 from v1.132 to v1.136 with no item held (2 standard errors, probably noise: no-item play did not change).
- Below the baseline by 0.6 to 1.0 (2 to 3 standard errors): Strawberry Runners (a flood of small fruit fills the jar), Bromeliad Bed and Pear Espalier (big fruit the bot cannot place), Bramble Hedge, Kaleidoscope Rose and Chameleon Plum (random pops and sizes break the bot's matching), Twin Stem, Seed Drill, Dandelion Clock, Terraces. The bot never aims for a variant or plays round a rule, so a human should do better with these; they are the ones to watch in run summaries. Root Cellar and Pick Your Own show nothing because the bot never taps Next.

## Run bot over v1.131 (queue item 7, 2 Dec)

The v1.129 run bot rebuilt once more (scratch only): drops on the highest fruit of its size, else the lowest of 12 columns, every 40 frames; buys the charm or seed that most raises a typical merge per coin (×Mult ×1.3, nothing under +3%), Orchard items when affordable; takes the first crate pick it can; fuses (a random form for the two-form fusions); never sells or skips. New: it uses the tool being measured (a targeted tool on the biggest fruit, as soon as it is charged). Ripeness 1, the item held from the start, 50 runs a setup (depth ±0.2 to ±0.3), 150 for the baseline. Depth reached, a win counts as 9.

| Setup | Depth | Wins | Setup | Depth | Wins |
|---|---|---|---|---|---|
| **No item** | **5.49** | **9%** | | | |
| Greenhouse, Prize Bloom | 7.66 | 52% | Greenhouse, Hothouse | 7.64 | 32% |
| Seed Vault | 7.24 | 30% | Keepsake, Chain | 7.14 | 20% |
| Treasure Hunter, Hoard | 7.06 | 22% | Keepsake, Frame | 7.02 | 30% |
| Momentum (charm) | 7.02 | 30% | Glass Blade (charm) | 6.68 | 8% |
| Feeding Frenzy | 6.58 | 10% | Marmalade | 6.32 | 6% |
| Cyclone (tool used) | 6.32 | 6% | All In | 6.22 | 6% |
| Philosopher's Stone | 6.22 | 6% | Golden Hand, Gold Rush (used) | 6.16 | 8% |
| Treasure Hunter, Jackpot | 6.14 | 8% | Menagerie | 6.12 | 2% |
| Golden Hand, Midas Touch (used) | 6.06 | 6% | Butterfly Garden | 6.02 | 6% |
| Ripening (charm) | 5.90 | 4% | Harvest Festival | 5.88 | 8% |
| Snack Pack | 5.82 | 6% | Double Take (charm) | 5.64 | 4% |
| Alpha | 5.62 | 0% | Echo (charm) | 5.54 | 8% |
| Carnival | 5.50 | 4% | Honeycomb | 5.24 | 2% |
| Close Enough (charm) | 5.24 | 4% | Sleight of Hand (used) | 5.14 | 8% |
| Fertile Ground (charm) | 5.12 | 0% | Feast, Leftovers | 4.96 | 0% |
| Feast, Seconds | 4.94 | 2% | Gobbler (charm) | 4.92 | 2% |
| Hat Trick (charm) | 4.72 | 0% | | | |

- **Greenhouse is still the strongest fusion after the v1.131 nerf** (7.65 depth, 32 to 52% wins, against 6 to 7 for batches 1 and 2). Prize Bloom (the seed grows) is the stronger form. Candidates: lower its +0.3 a seed level, or its cap of +8.
- **Momentum is strong for an Uncommon charm** (7.0, 30% wins: as good as a fusion). It scores 1% of the jar score so far on every merge, so late merges in a big jar get a lot. Candidates: 0.5%, or Rare.
- Seed Vault, Keepsake (both forms) and Treasure Hunter's Hoard sit at the top of the fusion range (7.0 to 7.2), not above it. Treasure Hunter's Jackpot form is about a depth weaker than Hoard (6.1 against 7.1).
- Feast (both forms), Alpha, Honeycomb and Menagerie gain little or nothing: they need pets, and the bot never buys round them. Feast sits under the baseline because it takes a charm slot and does nothing until a pet is held.
- Hat Trick, Close Enough, Gobbler and Fertile Ground read low because the bot does not play for them (no three-fruit skill shots, no aiming a size apart, no selling, no keeping fruit on the floor). Read these in run summaries, not here.
- **Nerfed in v1.143 (the user's call):** Momentum 0.5% of the jar score (was 1%): 5.87 depth, 7% wins (was 7.02, 30%). Greenhouse: +0.2 Mult a seed level up to +5 (was +0.3 up to +8), Prize Bloom grows its seed only on boss and mini boss jars (was every jar), Hothouse every 12th merge (was 8th): Prize Bloom 7.15 depth, 17% wins (was 7.66, 52%), Hothouse 7.40, 17% (was 7.64, 32%), level with Seed Vault, Keepsake and Treasure Hunter's Hoard. Cutting only the Mult barely moved it (7.30, 25%): its power is the free seed levels. 60 runs each.

## Upgrades with rarity (v1.137, the user's go of 1 Dec)

The user: more upgrades, with rarity; Good Taste was too strong because it all landed at once. Upgrades now roll by rarity like charms (`UPW` [1, .4, .12] for Common, Uncommon, Rare; the shelf picks through `RG.pickW`).

- Good Taste (Uncommon, 8, was 6): its odds build up, a sixth of a copy per shop after buying (`R.gt`, raised in `RG.advance`, read by `RG.stock` and `RG.orPick` in place of `R.up.taste`). After 6 shops it is where one copy used to land at once (70/27.6/2.4 to 62.5/33.3/4.2; 55/39/6 with two). v1.150 (the user: rares felt common, near every shop with Good Taste and rerolls): 70/28.5/1.5 to 62.5/35.4/2.1 (55/42.3/2.7), the Orchard slot 4% to 2.5% (+1% a level), and one rare a shop visit, rerolls included. A shop showing a rare at one look: 15/25/34% before (0/1/2 Good Taste, 39/58/71% with 2 rerolls), 9.5/13/17% after.
- New, Common: Sale Rack `sale` (4: one charm, Orchard item or tool per shop half price, `S.sale`, `RG.pr`, chip Half price), Big Scoop `scoop` (4, instant: every rock out of the jar, `G.g.scoop()`, offered like Scrub), Magnifying Glass `mglass` (3: one more fruit after Next, in `deal`), Layaway `lay` (4: a Keep button holds an item for the next shop at its price, `R.lay`, `S.lp`, `RG.bought`).
- New, Uncommon: Trade-In `trade` (6: a charm sale also gives a free reroll through `R.tg.r`), Potting Shed `shed` (8: +1 Orchard slot in `RG.os`), Gardener's Almanac `alman` (6: `OSP` periodic items, the "every nth" size items and Golden Apple Tree act one fruit sooner; badges follow), Mint Condition `mintc` (6: editions twice as likely, `edR(k)`), Pressure Cooker `cook` (6: the first merge of each jar ×3 Mult, `c.jm===1` in `RG.score`), Bigger Bowls `bowls` (6: pets eat one size bigger, the `reach` flag in `RG.skf`).
- New, Rare: Second Wind `wind` (9: the first time each jar the pile goes over the line, the line rises 5% for 3 drops, `swN` in the engine), Late Bloomer `late` (8: seeds from depth 5 give 2 levels, `RG.buySd`), Spare Jar `spare` (10, locked behind Clean Sheet: win on Ripeness 4+ never going over the line, Legendary title Spotless; once per run an overflow clears the top half, `ro.spare`, `R.sjU`), Wishing Well `well` (10, locked behind Shopaholic: buy 30 things in a run, Rare title Shopaholic; once per run a Wish button makes the next item free, `R.wwA`, `R.wwU`).
- Tested by hand in the page (each rule fires); not measured by the run bot yet.
- **Legendary upgrades (v1.236, the user, 27 Dec):** Hardy is the first: 12 coins (was 6, Common), weight .04, a third of a Rare's. Offered in about 1 run in 20 with no rerolls (was 7 in 10), 1 in 10 with a reroll in every shop, so the Orchard curses now reach phase 2 in nearly every run. Upgrades are sold only on the shop shelf, so a Legendary one is too (Legendary charms still never are).
- **Good Taste to Rare (v1.236, the user, 27 Dec: it snowballs builds):** 10 coins then 12 (was 8 then 10), still two copies, its effect unchanged. Offered in about 14% of runs (was 36%), a second copy in about 1% (was 7%). Simulated over 24 shops with no rerolls, bought in the first shop: shops showing a Rare 2.3 a run with none, 3.1 with one, 3.7 with two; Uncommons seen 44, 53, 62. It never touches Legendaries.

## Amphitheatre's bend and the v1.138 fusion scenes (1 Dec, overnight)

- **Amphitheatre** was the last fusion with no bend. Now a merge in the middle third of the jar that also touches the floor gets a standing ovation and scores twice (a one-off ×2 in the merge's `xm`, merge flag `ovt`, engine event `ovat`). Both halves' effects (×2.5 in the middle, +25 points on the floor) still apply, so an ovation merge gets all three. Not measured by the run bot: the overlap zone is small (the middle third of the floor), so it should matter mostly to a player who aims for it. Easy to revert: the `ovt=m.ovt=...` term and `*(m.ovt?2:1)` in `engine.js`.
- Set pieces rebuilt or added in v1.138 (all on `fxBP`, in the back layer through `fxBX`, cells cached through `fzC`): Playground, Wildfire, Still Water, Big Bang, Full Deck, Honeycomb, Butterfly Garden's butterflies, Zen Garden, Hedge Fund (`fhedge`), Amphitheatre (`famph`), Nectar (`fnect`, engine event `nect` from `nectX`), and the tool fusions Bloom (`fbloom`, event `bloom`), Fine Mesh (`fmesh`, `mesh`), Hibachi (`fhib`, `kcut`), Medusa (`fmed`, `medusa`). Cyclone gained a front-layer whirlwind while it runs (event `cyc`, live `cy`).

## Variant ceiling and payoffs (v1.148, step 9 of the 7 Dec queue, the user's go of 8 Dec)

The user: variants should be able to reach near 100%, but only with effort, like Balatro's late decks. Each variant is capped at `RG.vcap` (30%); Hybrid Vigour levels it up (40/55/70/90%, Common to Legendary, one slot, IV locked behind Hybrid); the Terrarium Jar (opened by Hybrid Strain) is the grind: 95% and every source ×2, targets ×1.5. No Epic rarity was added (the user asked; Fused already sits between Rare and Legendary and a new tier touches every odds table).

| Item | Rarity | Rule | Opened by | Scene |
|---|---|---|---|---|
| Hybrid Vigour I to IV `hvig`..`hvig4` | C, U, R, L | variant ceiling 40/55/70/90% | IV: Hybrid | grafted sapling, a wrap per level, a gauge of the jar's variant share and the ceiling |
| Specimen Board `spec` | C | +0.5 Mult per variant kind dropped this jar (`c.vn`) | Mixed Bag | cork board, a pinned specimen per kind |
| Mutagen `mutag` (Orchard) | U | every 10th fruit (`muN`) a random variant of all 11; Sour Graft: a rock | Botanical Garden | bubbling flask in the diorama, a green spark to the fruit |
| Chimera `chim` | L | a merge with a variant in it makes a variant (from your sources, else any) | Full Catalogue | lion, goat and snake on the rim, roars and throws a seam of stitches |

Awards (33): per variant 25/200/1,000 drops (`vd.<v>`, progress bars), Variety 3/5/8 kinds in a jar, Hybrid 15/25/40% of a won run's drops (min 40 drops), Full Bloom (hold IV), Pure Strain (90% one variant in a jar of 15+ drops), Under Glass (Terrarium win on Ripeness 4+).
Double variants (v1.149, the user's go of 8 Dec): the user asked whether variants should double up; the four pairs come from Orchard fusions of each pair's two Uncommon sources (not a Legendary half: no fusion has one, and a Legendary roll is 4% of crates, so the pair would almost never form). The user: a source may fuse with several others later (pets).

| Item | Rarity | Rule | Opened by | Scene |
|---|---|---|---|---|
| Haunted Glasshouse `hglass` (Orchard) | F | Ghost 1/9, Glass 1/8, Wraithglass 1/12 | Glass Ghost (6 Ghost + 6 Glass in a jar) | glasshouse set piece, a ghost behind the ribs; panes flash and crack (up to 3) on the turn |
| Puffball Vine `pufv` (Orchard) | F | Balloon 1/10, Seedpod 1/10, Puffball 1/12 | Up and Away | staked vine of dandelion clocks, a striped balloon that bursts into a seedpod |
| Old Henhouse `hhen` (Orchard) | F | Overripe 1/8, Double Yolk 1/12, Rotten Egg 1/12 | Bad Eggs | coop on stilts, a hen in the door, a rotten egg in the nest that cracks on its yolk |
| Lizard Thicket `lthick` (Orchard) | F | Chameleon 1/9, Thorny 1/10, Bramble Lizard 1/12 | Spiky Customer | bramble mound, a seven-hue chameleon with a thorny back, tongue flick on the turn |
| The Splice `splice` | L | doubles ×2; 1 in 4 singles turn double on the drop | Spliced (250 doubles) | a gold and violet double helix up a stake, a gem on top, a twin beam to the fruit |

12 awards: the 4 above, Double Trouble (1), Strange Hybrids (2 kinds in a jar), Menagerie (all 4 in a run), Spliced, and 100 of each double opens its profile picture (`pf.wgl`, `pf.puf`, `pf.regg`, `pf.blz`). Measured (dev run, all four fusions and The Splice): every fruit a variant, about a third doubles. Not run through the run bot.

Yin and Tang (Uncommon upgrades): see `RULES.md` crates. Variant bends (opened by tier 2 of each ladder, `req` = a source of the variant or Mutagen), batch 1 in v1.148.2: Séance `seance` (R, `seGo` at the Ghost's floor light, through the `ykQ` pull), Party Popper `popper` (U, in `bPop`), Kintsugi `kintsugi` (R, gold halves in `glX`), Compote `compote` (U, `ripeF` pushes a merge). Measured over 6 Terrarium jars with random drops: Séance 19-22, Compote 12, Party Popper 2, Kintsugi 1 (Glass breaks are rare). Batch 2 in v1.148.3: Mimic `mimic` (R, in `chL`: copies a touching fruit within a size of its drop size), Briar Patch `briar` (U, `thX` re-arms the thorn 0.6 s after a pop, 3 pops), Pea Shooter `pea` (U, `podX` aims the Cherry at the nearest Cherry, 0.4 s flight), Triple Yolk `tyolk` (R: the pull's fruit carry `ykn`, so the merge keeps `ykc` whether the slide or a collision finishes it; `ykc`=1 pulls once more). Measured over 6 Terrarium jars: Briar 35-38, Pea 14-20, Mimic 8-11; Triple Yolk needs a second fruit of the new size (forced pile: Cherry pair to Orange). Looks in v1.148.4: `pf.balloon`, `pf.glass`, `pf.ovr`, `pf.cham`, `pf.thorn`, `pf.pod`, `pf.yolk` (tier 3 of each ladder; the Ghost's tier 3 is a title only, `pf.ghost` already existed), `fs.mutant` (Hybrid Swarm), `jk.spec` (Pure Strain), `bg.canopy` (Under Glass, pattern `canopy` in `drawBg`) and looks (7 variant profile pictures at tier 3, Mutant fruit look at Hybrid Swarm, Specimen jar look at Pure Strain, Rainforest Canopy background at Under Glass).

## Slingshot skill tree (v1.150, 8 Dec)

The user: a bank shot was hard to land for a small reward, while a common like Early Bird gives ×2 for free, so the Slingshot and its charms cost a lot for a payout that did not hold up. Their ideas: the Slingshot gains XP like a pet with a skill tree, a "high shot" that goes off the top and lands to merge (stacking with wall bounces), and a full-strength shot straight down that gets heavier while it moves fast (less than Heavyweight's Lead Weight ×8: ×3). Built as three branches: Bank (Rubber Band ×2 bank shots, Wide Rails one touch allowed, Sweet Spot charge back), Sky (High Shot ×2 on landing and 2 wall bounces, Homing so it needs no Ghost fruit, Meteor scores twice), Ground (Spike ×3 weight, Aftershock, Pile Driver 2 s of ×1.5). The base Slingshot now pays ×1.5 on a bank shot. Levels at 0/4/10/20/35/55 XP give 5 points of 9 skills, so a run picks about two branches. Not measured by the run bot (it does not throw): the user to judge the feel and the XP pace.

## Levelling tools: Slingshot to 15 skills, Stopwatch (v1.151, 8 Dec)

The user: a higher level cap and more skills are fine (up to about 10 a branch), and quick merging should get a levelling tool too. Both trees are 3 branches of 5, with 10 points by level 11 (140 XP), so a run finishes two branches or spreads. Slingshot additions are bends: Cushion (bouncier walls for throws), Carom (bank chains), Hang Time (steer the landing), Shooting Star (+2 sizes), Bulldozer (passes small fruit), Fault Line (pairs snap together). The Stopwatch is a fire tool whose 6 s Lap shortens the drop wait, widens the combo window and pays +0.5 Mult per combo merge; its tree covers tempo (time and speed), chain (combo rules and payoffs) and clockwork (charge, points, drop refunds, free Laps). Not measured by the run bot (it does not throw or time combos): the user to judge the feel, the XP pace (about 3 to 6 XP a jar in random play) and whether Fever and Photo Finish are too strong with Crescendo or Grand Finale.

## Queue notes, steps 12 to 16 (the user's own notes, 8 Dec; remove once the queue is done)

Kept word for word in meaning so later windows need not ask again. Items and systems still go list first.

**Step 12, items.** Cursed items: a buff with a debuff. Perishable items: cheaper, but they expire (turned down at first for stake 7, reconsidered). Stackable shop items: buy the same item up to 5 times (like Risk of Rain). Melon Fever animation: a watermelon in the background on a root in the ground, growing with no size limit. Toolshed (Charm, Rare): duplicate tools can turn up in the shop; if you sell it while holding a duplicate, all tools lock; stackable up to 4, one per tool slot (done in v1.158 as Toolshed I/II/III, see `RULES.md`). Monstera (Orchard): raises the Overripe chance (done in v1.161: a second 1 in 8 Overripe source that raises the growth cap, see `RULES.md`). Toolshed awards: Back to Monkey (win a run with all tools locked, title "Garn Munky Mode"); That's Illegal! (hold four of the same tool, title "Clone", and a backdrop?); C.R.E.A.M (use Cash Up four times in a row between drops, Wu-Tang profile picture and Boombap merge sounds).

**Step 13, the Pet Update.** Redo all pet art in the game's style (Claude designs it), Gen 5 Pokémon style. New Australian pets: Ghost bats (ghost fruit), Flying foxes (sticky fruit), Brushtail possum (carries and auto-merges large fruit for ×Mult, between drops or as an active), Ringtail possum (the same for small fruit), Cockatoo (cheeky, destroys fruit differently from the Mole and Caterpillar), Rainbow lorikeet (stackable up to 5, each adds a lorikeet to the jar), Peregrine falcon (diving, fastest animal on earth), Currawong (birdcall), Whipbird, Bell miner, Quokka (stands around looking cute and buffs merges, like the Magpie). Items: Boarding School (Orchard, hold one pet and swap it any time), Birdbath (more time between bird procs), Flock, Swoop, more. Awards: Birds of a Feather (hold five Rainbow Lorikeets), Birding (hold every bird in one run, Early Bird included). New pets work with the bend items and have several fusions; old pet items fuse with new pets and new pet items with fitting old pets; every new pet unlocks profile art.

**Step 13 batch 2, agreed 10 Dec (the user's list plus Claude's input; split 2a then 2b).** 2a: XP curve `PLX` 3/8/16/28 and +2 a level past 5; Magpie branch Flock renamed Mob (the Flock name goes to the new charm); stacking for any item (Toolshed system); the six birds; real birdcalls (CC0 or CC BY from Wikimedia Commons or Freesound, never xeno-canto NC, about 1 s mp3, credits in Options, synth fallback); level 5 award per bird with a title and profile picture (falcon title "390 km/h", since "Apex" is taken). Birds: Cockatoo (U 6, every 6 drops bites a fruit of size 6 or less down one size for points; Cheeky 2 bites, Screech +0.3 Mult a bite this jar, Crest bites the highest fruit when the pile nears the line; scene: lands on the rim, crest up, bites with crumbs, and headbangs with its crest raised). Rainbow Lorikeet (C 4, up to 5 copies, +1 Mult a copy, every 7 drops each lorikeet turns a small fruit Wild; Nectar Rush every 5, Rainbow its Wild fruit score full, Squabble two on one fruit make its merge ×2; one shared tree and XP; scene: one lorikeet a copy perched on fruit, hopping fruit to fruit, two on one fruit fight as they do in the wild, animated). Peregrine Falcon (R 8, every 5th drop dives: the dropped fruit falls instantly and straight, its merge ×3; with no merge it holds the stack in its talons and the next dive adds to it, so dives can be rigged merge after merge; Stoop every 4th, Talons a dive landing on its match skips a size, Apex ×4 on boss jars; scene: circles in the sky band, dives with speed lines). Currawong (U 6, every 8 drops calls and your last merge scores again; Duet sooner, Copycat (renamed from Mimic, a charm) repeats your best merge this jar, Dusk the repeat ×1.5; scene: on a post, yellow eye, rolling call with sound waves). Whipbird (U 6, every 7 drops cracks: every fruit hops, merges in the next 2 s ×2; Crack bigger hop, Answer a second crack a second later, Undergrowth the hop never lifts fruit over the line; scene: hides in a fern at the base, white whip-crack flash). Bell Miner (C 4, a favourite size each jar, a merge into it calls for +0.5 Mult this jar; Colony two sizes, Chime every 5th call pays a coin, Peal the third call in a row ×2; scene: flits fruit to fruit, sings a note on a call). 2b: Quokka (U 6, wanders the floor, merges in its third ×1.5; Selfie ×2, Wander toward the biggest pile, Happy +points a merge in a row near it); Boarding School (Orchard, holds one pet off the bar, swap any time, mid-jar too, a swap resets that pet's wait); Birdbath (charm, birds act sooner, they fly to the bath and bathe); Flock (charm, +0.3 Mult a bird held, Magpie, Early Bird and each Lorikeet copy count); Swoop (charm, a bird act gives the next merge ×2); Bottlebrush (Orchard, bees, lorikeets, flying foxes and other nectar pets 1 drop sooner, small fruit drop slightly more often); Gum Tree (Orchard, +1 skill point for possums, bats and other gum tree pets; not double XP, which Pet Collar does); stackable old items (add-ons only, up to 3: Juicer, Honey Pot, Piggy Bank, Big Basket, Wallflower, Floor Show, Scratch Card, Tip Jar; a "STACK 1/3" badge on shop and crate tiles); fusions Circus (the user, 10 Dec; Carnival is taken by a v1.131 fusion, Festival is too close to Harvest Festival; Lorikeet + Joker Seed: its Wild fruit score full and count as every family for item effects, never seeds), Bird of Prey (Falcon + Bullseye), Dawn Chorus (Flock + Early Bird), Mockingbird (Currawong + Echo), Rottnest (Quokka + Centre Stage), Dive Bomb (Swoop + Encore), Birdseed (Cockatoo + Crumbs), Change Ringing (Bell Miner + Double Take), Bush Garden (Bottlebrush + Gum Tree, Orchard), Sanctuary (Bush Garden + Boarding School); fusion-of-fusions are a new tier with their own colour (not the fusion red), the user's answer to score chasers; awards Birds of a Feather (5 Lorikeets, "Rainbow"), Birding (every bird in one run, Early Bird included, "Twitcher"), Headbanger, Terminal Velocity ("390 km/h"), Encore Encore, Ding Ding (title "Ting!", the user, 10 Dec: Bell Ringer is the Bell Miner's level 5 title, and "Tink" is a slur), Crack of Dawn, Happiest Animal, Wildlife Warrior (5 Australian pets at once, title "Wildlife Warrior", gum tree jar design), a Legendary award for the animated title "Crikey!" (Steve Irwin energy), Hoarder, Bird Bath Time. The user wants every new item to synergise with old charms, Orchard items and pets: the game is for experimenting with builds.

**Batch 2b, 14 Dec (the user's answers).** Pet rule: a pet's skill tree must not rely on other pets ("gives all other pets 1 XP" is lazy); multi-bird charms are fine, and so is synergy between two pets that fuse; the Lorikeet is meant to be held several times. Boarding School is the user's version (holds a pet off the bar). Flock grows with the birds held. Built in v1.171: Flock, Birdbath, Swoop, Bottlebrush, Gum Tree, Boarding School, the eight stackable old items (see `RULES.md` "Batch 2b items"). Changed from the list: the Bell Miner is not a Bottlebrush pet (it has no wait to shorten); the Birdbath scene shows a feather of the bird that acted landing in the bath with a splash, not the bird itself bathing (each bird's act happens at once in the jar, so it cannot detour to the bath first); the Gum Tree's possums do not climb it (its canopy rustles and drops leaves when a gum tree pet acts). **Waiting on the user:** (1) which of the 26 nodes go: 14 "Every X gives your other pets 1 XP" (Caterpillar Compost, Hedgehog Forest Friend, Magpie Chatter, Ghost Bat Squeak, Flying Fox Chatter, Brushtail Friendly, Ringtail Joeys, Cockatoo Flock Call, Lorikeet Pecking Order, Falcon Hunting Lesson, Currawong Mimicry, Bell Miner Bellbird, Quokka Good Mates, Ladybird Garden Friend) and 12 "×1.1 Mult for every pet you hold" (Caterpillar Social, Magpie One for Joy (its second magpie stays: the user), Ghost Bat Swarm, Flying Fox Camp, Brushtail Pair Bond, Ringtail Family Tree, Cockatoo Sulphur Crest, Lorikeet Screeching Flock, Currawong Chorus, Whipbird Rainforest, Bell Miner Big Colony, Quokka Best Mates); (2) the fusion bends and award conditions below. Proposed fusions: Circus (Lorikeet + Joker Seed: its Wild fruit score full and count as every family for item effects, never seeds; the user's), Bird of Prey (Falcon + Bullseye: a drop that merges before touching anything is a dive, dives every 3 drops), Dawn Chorus (Flock + Early Bird: birds act on each of the first 6 drops, Flock reaches every size then), Mockingbird (Currawong + Echo: it calls on every 5th merge, which scores three times), Rottnest (Quokka + Centre Stage: the middle third is always its patch too, ×3 there), Dive Bomb (Swoop + Encore: a bird act counts as using a tool; a tool use makes birds act 2 drops sooner), Birdseed (Cockatoo + Crumbs: bites every 4 drops, each +4 points to every merge this jar), Change Ringing (Bell Miner + Double Take: a merge making the same size as the last rings, every ring scores twice), Bush Garden (Bottlebrush + Gum Tree, Orchard: every pet is a nectar and gum tree pet, a pet action grows the smallest fruit one size), Sanctuary (Bush Garden + Boarding School, the first fusion of fusions, teal with a gold trim: the school holds 2, school pets still act every second time, every pet +1 skill point). Proposed awards: Birds of a Feather (5 Lorikeets, "Rainbow"), Birding (every bird in a run, Early Bird included, "Twitcher"), Headbanger (40 bites in a run), Terminal Velocity (3 dives on 3 drops in a row, "390 km/h"), Encore Encore (two Encore ×3 merges in a row, "Encore!"), Ding Ding (5 Peals in a jar, "Ting!"), Crack of Dawn (a crack in the first 6 drops leading to 4 merges, "Whipcrack"), Happiest Animal (10 merges in a row in the Quokka's patch, "Smile!"), Hoarder (30 gildings in a run, "Shiny!"), Bird Bath Time (15 baths in a jar, "Splish Splash"), Wildlife Warrior (5 Australian pets at once, its title and the gum tree jar design), Crikey! (Legendary, secret: win holding 5 Australian pets, an animated title).

**Step 14, bosses.** The Syrup phase 2: claps like a djinn and turns every fruit sticky; a dropped fruit that touches a sticky one sticks too. The Leech: baby leeches latch onto large fruit and turn them into anti-point fruit that take points away when they merge; citrus is immune, a leech that latches onto citrus dies; a counterpart to The Auditor.

**Step 15, social.** Friends-online icon on the game screen. Send friends an emoji that pops up as "[title] [name]: (emoji)" using game art (charm icons, boss faces); maybe once a run it fully recharges their tools. Profile backgrounds. A scrollable feed of friends' runs (wins and items held). Cooler titles: more variety in the glow or animation of rare and legendary titles. Added 23 Dec (the user's go, to be built after the bosses, unlockables and items; list the details first):
- **Challenge a friend** (first, as seeded runs exist): send your exact run (jar, seed, Ripeness) with your score to beat.
- **Weekly boss:** all your friends chip away at one huge health bar, and everyone who helped gets a skin.
- **Gifts and curses:** once a run, send a friend a small boost or a nasty rule.
- **Emoji pop-ups:** as above, the quickest to build.

**Social, the plan of 25 Dec** (the user's drawing). 1 to 4 were built in v1.225 (`challenge.js`, how it works in `ARCH.md`), 5 and 6 come after the other content. Rules agreed: the sender picks jar and Ripeness from what they have open, 4 depths, one try, furthest wins then score, 7 days, same items on both sides. Chosen while building, for the user to judge: up to 3 friends at once, one challenge run at a time, results hidden until everyone has finished, a win counts for no Ripeness.
1. **Quick access from the main screen:** Profile and Inbox each one tap away, with the count on Inbox. Today the main screen has the Profile button (`soprof`, upright and sideways `wuMain`), and Inbox (`soin`) is only reached through Profile.
2. **Challenge a friend:** "Would you like to challenge [name] to a challenge run?", yes or no, one or more friends. It goes to their inbox and pops up as "[name] sent you a challenge!" if the game is open. Both play the same seed, like the daily but only for the players picked, at the same time or later. Reuse the seeded run (`RG.new` with a seed, `jarCfg.fs`) and the `frs`/`freq` pattern; `beat()` polls once a minute, so an instant pop-up needs a live connection (Firebase streams over `EventSource`, no library needed).
3. **The running log** (the user: more important than replays): a short list of key moments, such as shop buys, jars cleared, bosses met and beaten, fusions, big merges. Record it from `rgEv` and the shop actions as ids and numbers, never text, so new items need no extra work.
4. **The winner screen,** once everyone has finished: pictures, stats, the log side by side ("At the Depth 3 shop Sare... while Dee..."), then the winner. Proposed, to confirm with the user: furthest wins, score breaks a tie.
5. **The live race:** the other player's log shows during your run, with the 26 emojis as reactions.
6. **Daily scores against friends,** easier to see (the Friends filter exists, it is a matter of placement).

Low priority: push notifications (needs a small server, Pages can not send them). Dropped by the user: watching a friend's game afterwards.
To know: luck rolled inside a jar (`Math.random` in `engine.js`) is not seeded, so two players on one seed can differ, as on the daily. Players must be on the same version, because new items change what a seed gives: a challenge has to carry its version. New database paths need new rules, published by hand.

**Step 16, endgame.** Expand Endless for score chasers. Legendary charms for small-fruit and large-fruit builds. Hardcore mode with much harder bosses (a different idea from the Hardcore Jar).

## Cursed charms (v1.155, step 12, the user's go of 8 Dec)

The user: legendary rarity but sold in the shop as "Cursed Item", powerful enough to tempt, and the curse makes you build around it. Bought at a Rare's price (10), sold for nothing. Odds: 1% a shop charm slot, one a visit, so about 5% of shop visits (about one a run). The user's notes: a scene per charm based on its boss without the background (the contract minions), and the item in the shop sits in drifting purple, dark purple and black motes (flames were tried and turned down as tacky) with red text. The hellfire around the scenes was cut (kept as `cuAura` for later, the user liked it). Curses need not stay boss rules.

| Charm | Bend | Curse (boss rule) | Scene |
|---|---|---|---|
| Cracked Mirror | every merge scores twice | The Mirror (aim flipped, clown swaps) | the clown minion (small, swapping fruit) |
| Iron Pact | ×1.5 per tool held | The Padlock (tools locked) | the gremlin minion and padlock |
| Lights Out | ×3 while the lights are out | The Blackout | the Blackout's imp (new) |
| Tarot Deck | 1 in 4 fruit a Wildcard | The Fog (Next hidden) | the wisp holding tarot cards |
| Pressure Cooker | ×3 in the top half | The Lid (line 14% lower) | the stone hand minion |
| Heart of Stone | ×1.2 per rock in the jar | The Quarry (every 5th drop a rock) | a stone heart lit per rock, and the miner |

Replaced in the list: Honey Trap (Syrup, the user: not punishing enough) by Lights Out. Renamed: Geode (an Uncommon already) to Heart of Stone, Hot Air (an award) to Pressure Cooker. Not measured with the run bot yet (it never buys rarity 5). v1.156: the Cursed Crate skip reward (3 Cursed charms) and 11 awards with titles (Hexed, Omen, Haunted, Warlock, Unlucky, Ironclad, Nocturnal, The Fool, Hothead, Stone Cold, Coven) and the Hex Eye picture; the charms stay open (the user: rerolls make them commoner than 1 in 20 shops, and a dry run is fine).

## Stackable charms (proposed 9 Dec, kept for later; the user wants balance first)

System: one slot, ×2 to ×5 badge, offered again while under 5 (needs the user's OK: it changes offering), base price per copy, sell one copy at a time; Toolshed stays tiered; the Pet Update's Rainbow Lorikeet (up to 5) can reuse it. Per copy: Wind Chime (U 6, 1 in 10 merges also merge the nearest other matching pair; chimes, one tube a copy), Lucky Pit (C 4, 1 in 14 merges score twice; a sprouting pit, a leaf a copy), Bubble Wrap (U 5, once a jar a fruit that would leave you over the line pops; a bubble a copy), Moss (C 4, a fruit still for 3 drops grows moss, +8 Chips when it merges), Pogo Spring (C 4, landing fruit bounce higher, a fruit that bounces off another before settling +1 Mult; springs under the posts), Sugar Rush (U 6, combos last 0.25 s longer; fizzing sugar cubes), Loose Change (C 4, the first merge into each fruit size in a jar pays 1 coin), Nesting Dolls (R 8, 1 in 4 merges into size 6+ leave a fruit 4 sizes smaller). Awards: Full Stack (a ×5), Stack Overflow (three ×5 in a run). Names already taken: Rubber Band, Juice Box, Tip Jar, Sweet Tooth.

## The user's notes of 10 Dec (given 14 Dec; remove each line once done)

Their words, condensed. Done in v1.174: Whipbird back, Lorikeet and Cockatoo flight size, Treasure Hunter icon, the Australian Magpie set, the Thief on the map, the splash. Done in v1.170.4: Ghost and Magnet combo, Twin Drop renamed Doubles, possum carries (mould, buffs, gold look, stuck between jars), The Wilt (Parched cannot merge), Zest Bomb rocks, one card per fusion (Yin/Tang screenshot was a two-form fusion), Slingshot XP once a shot, Stackable chips and Roman numerals, Classic/Wild off the profile, Blackout behind pets and rim items, Fog and HUD cost, startup 3.0 s to 0.8 s at 4x throttle, map: player in front of its sign, bats a drop sooner in the dark, dev run log.

- **Balance:** run bot against classic jar 1, 4 and 8 with the new items.
- **New charm:** all fruit size 6 and below are 30% larger (name needed).
- **Usables (new; the user's go of 14 Dec for a bag button next to Run info, not a tool):** Picker's Choice (uncommon, x1: pick which crate the shop offers), Early Restock (uncommon: 3 crates in the shop at 20% off), Voided Voucher (common, x2: remove an item from the shop and crates for the rest of the run; one use per purchase; shown in Run info), Skip Voucher (common, up to 3, one use: choose between the two items on the skip chart). Open: a section for usables, a bag button by Run info, or a bag tool (risk: the bag becomes the meta). Worry: another layer for new players.
- **Pets:** check they do not overpower the shop and that no-pet builds stay viable; appear too much, too powerful, too similar? Pets stand alone: no "gives other pets XP" or "per pet you own" skills, every tree unique; owning one pet must not push you to own more. XP branches are not worth it at the low skill point cap. Another pet should have a rock branch.
- **Blackout:** no mini sprite when it is a contract, the user thinks (check the contract sheet and its icons).
- **Cursed** (the user's go of 14 Dec on the final Pressure Cooker numbers below): more powerful for their rarity; a cool animation. Tarot Deck too strong (1 in 8, or size 3 and below score nothing). Pressure Cooker (cursed) redone: every 5 drops +1 Mult up to x4 for the jar (starts x1.5), every 5 drops the line lowers 7.5% (max 25%), fruit over the line when it lowers counts as over; the upgrade Pressure Cooker renamed (maybe "Quick Thinking"). Spiked Collar (new cursed): pets take no charm slot and are level 3 when bought; you lose your remaining charm and Orchard slots and current charms are sold at once.
- **Cursed award:** hold 5 cursed in one run (Legendary, secret): animated purple title with the cursed particles, the purple watermelon player sprite, a profile picture border (purple particles; profile frames are new), a purple watermelon profile picture, a purple/black slow-wisp flame jar skin.
- **Suggestions wanted (the user, 14 Dec):** balance suggestions on everything, from the run bot and the data (pets, cursed, rares, economy), not just the items they named.
- **Leaderboard:** show more, maybe the run and the jar.

## Pet skills that stand alone (v1.172, 14 Dec)

The user's rule: a pet's tree never pays for holding other pets. The 26 replacements (list agreed 14 Dec, the user: wording easy to understand; Vandal pays the rock's size in points) are in `RULES.md` "Pets stand alone". Pet bot (the v1.74.1 method, rebuilt: one Lv5 pet with 4 points plus Juicer, 24-drop jars with an endless target, aims at the highest fruit of the held size else the lowest of 8 columns, 80 jars a setup; a branch = its 3 skills plus the first of the next). "Old" = the branch without the replaced nodes, ×1.1 for each removed ×1.1-a-pet node (one pet held). No pet: 374. Lorikeet with 3 copies. Tool charge, safety and coins show no score here.

| Pet | Branches (new, [old]) |
|---|---|
| Caterpillar | Butterfly 1017 [1112], Gardener 755 [796], Glutton 796 [802] (Flutter and Compost are utility) |
| Hedgehog | Forager 825, 5 coins a jar [797], Guard 756, Spiky 934 |
| Magpie | Mob 534 [539], Hoarder 644, Thief 688 [652] |
| Ghost Bat | Haunt 812, Moon 651 [641], Night 541 [424] (Afterlife ×1.25 added after a first pass at 433) |
| Flying Fox | Camp 672 [432] (Camp +0.5 a Sticky merge after a first pass at +0.2 gave 539), Juicy 1055 [873], Sticky 1525 |
| Brushtail | Night Shift 550 [533], Raider 544, Tame 534 [441], Tame with a Ringtail held 1020 |
| Ringtail | Drey 988 [951], Family 971 [858], Family with a Brushtail 1269, Grip 1225 |
| Cockatoo | Cheeky 1282, Crest 982 [796], Screech 890 |
| Lorikeet (3) | Nectar 1456, Squabble 2028 [1421], Rainbow 2077 |
| Falcon | Apex 685 [700], Stoop 804, Talons 855 |
| Currawong | Copycat 573 [522], Duet 546 [518], Dusk 690 |
| Whipbird | Answer 941, Crack 671, Undergrowth 816 [560] |
| Bell Miner | Colony 953 [871], with 104 rings banked (about mid-run) 1140, Chime 720, Peal 685 |
| Quokka | Happy 1570 [1226], Selfie 699, Wander 1391 |
| Ladybird | Flyer 608, Garden 613 [647] (no bad fruit for the bot), Lucky 716 |

Big Colony: about 9 rings a jar with Colony and Bellbird; +0.05 a ring (the list's number) gave ×6 Mult at 100 rings in the score test, +0.02 gave +38% at mid-run in the bot, so it ships at +0.01 (+20% mid-run, about +2.3 Mult by the end). For the pet review (next in the queue): the Quokka's Selfie branch (699) is far under Happy and Wander, Ghost Bat Night and Magpie Mob hold tool-charge nodes the bot cannot value, and Sticky (1525) stands well above the rest of the Flying Fox.

## Batch 2b fusions and awards as built (v1.173, 15 Dec, the user's go of 14 Dec)

Built as proposed in "Batch 2b, 14 Dec" (rules in `RULES.md` "Batch 2b fusions"). Choices made while building: Circus is a pet (it counts as one lorikeet, the rest of a stack stays as Lorikeets); Bird of Prey's Bullseye dive needs no dive charge; Dawn Chorus makes the magpie fly too; Mockingbird's three times is Echo's twice plus the currawong's call (no repeat of the repeat); Dive Bomb never makes a bird skip its turn (2 or fewer drops left: it comes at once); Sanctuary gives +2 skill points in all (Bush Garden's +1 and its own), and a pet at school with no visit timer (Bell Miner, Quokka, Ladybird) does nothing there. Rewards: Birding a background (Daybreak), Ding Ding a sound set (Church Bells), Hoarder a fruit skin (Silverware), Wildlife Warrior a jar skin (Gum Tree), Crikey! an animated title; the rest give their title only (the user: simple awards need give nothing). Australian pets for the two pet awards: Magpie, Ghost Bat, Flying Fox, both possums, Cockatoo, Lorikeet, Falcon, Currawong, Whipbird, Bell Miner, Quokka (`ausN`).

### Whole-run bot (v1.173, rebuilt 15 Dec)

Scratchpad `rbot.js`, one Playwright page per worker, 4 workers. Each run: Classic jar, Ripeness 1, real (not dev) so pets level and learn (the bot spends points down the first branch, then the next). Drops on the highest fruit of the held size, else the lowest of 12 columns, one drop every 40 frames. Shop: buys the charm that most raises a typical merge of sizes 1 to 7 per 5 coins (×Mult charms ×1.3, nothing under +3%), an Orchard item when it has 3 coins to spare, then upgrades (8 spare) and seeds (5 spare); takes the first crate pick it can, fuses whenever it can, never uses tools, sells, rerolls or skips. A setup gives a start item; `noPet` stops the bot buying pets, so the start item is the only pet. Score: depth reached (a jar is a third), wins of 30.

### Balance pass (v1.173.1, 15 Dec, overnight, the user's go: "go with it all including balancing")

The user's worry (14 Dec): pets are over-represented and the game leans towards "get a pet to win"; some new mechanics are too strong for what they are, stackables most of all. First pass, v1.173 as built, every setup with `noPet` (the start item is the only pet), 30 runs each:

| Group | Depth (wins of 30) |
|---|---|
| None | 5.36 (1) |
| Pets | rpos 6.69 (5), bmin 6.63 (1), magpie 6.33 (5), qok 6.02 (1), falc 6.01 (1), lori 5.89 (0), pet 5.78 (2), whip 5.74 (2), ckt 5.57 (1), bee(ref) 5.49 (1), curr 5.46 (2), hog 5.36 (1), ffox 5.31 (0), bpos 5.31 (0), lady 5.2 (1), mole 5.16 (0), bee 5.11 (0), gbat 4.97 (0) |
| Charms | echo 6.2 (2), hot 6.18 (1), juicer 5.88 (0), bull 5.7 (1), crumbs 5.6 (2), cstage 5.44 (0), early 5.26 (1), heavy 4.97 (0), joker 4.92 (2), encore 4.78 (2), dtake 4.66 (0) |
| Stacks (1 copy / 3 copies) | honey 5.93 / 6.21 (1), bag 5.56 / 6.04 (2), fshow 5.16 / 5.49 (0), tjar 4.8 / 5.49 (2), juicer 5.33 / 6.21 (0), piggy 5.48 / 6.53 (4), wall 5.52 / 6.01 (0), scratch 5.32 / 5.84 (3) |
| Fusions | bprey 7.46 (12), bseed 7.4 (5), cring 6.98 (4), rottn 6.88 (4), circus 6.39 (0), sanct 6.36 (3), bushg 6.29 (2), mockb 6.08 (2), dawn 5.46 (0), dbomb 4.61 (0) |

Noise: the same setup run twice came out 0.4 apart (the Bee 5.11 and 5.49; None 5.36 here, 4.9 in the second pass), so read only gaps of about half a depth or more. Shop share: pets are 17 of the 186 charms in the shop pool and 8.8% of charm offers, 0.44 a shop (`RG.stock`, 3000 shops); the items that need a pet or a bird (`req`) add to that once one is held.

What it says: the pets average 5.68 against 5.42 for the comparable charms (Common and Uncommon, 4 to 7 coins; Encore and Double Take suffer because the bot never uses a tool, and the bot never aims for Double Take's sizes), so the pet field as a whole is only a little ahead. The pull towards pets comes from a few: Ringtail, Bell Miner and Magpie near 6.5 with up to 5 wins, against the best charms (Echo, Hot Streak) at 6.2. Among the fusions Bird of Prey (every Bullseye became a ×6 dive, and the bot drops straight onto twins) and Birdseed (+4 a bite) were far ahead; Change Ringing and Rottnest next. Three copies of a stackable gave +0.3 to +1.0 depth over one; Piggy Bank most (+9 coins a jar from the first jar).

Changes made (v1.173.1, each a number, easy to put back): Bird of Prey's Bullseye uses a held dive (was free); Birdseed +2 points a bite (was +4); Rottnest's middle third ×2.5 (was ×3); Ringtail Possum every 6 drops (was 5); Bell Miner +0.4 Mult a ring (was 0.5; its Ring skill +0.6, was 0.75); Magpie +0.75 Mult a gold fruit (was 1) and every 9 drops (was 8; Treasure Hunter unchanged); Piggy Bank 3 coins, then 2 a copy (3, 5, 7; was 3 a copy); Ghost Bat, the weakest pet, Ghost and Glow merges ×1.75 (was 1.5; Poltergeist ×2.25, was 2). Second pass (bot run on the first five changes and Ghost Bat at ×2.5 Poltergeist): None 4.9; Bird of Prey 6.73 (5 wins), Birdseed 6.81, Change Ringing 7.09, Rottnest 6.34, Ringtail 5.8, Bell Miner 6.03, Magpie 6.4 (4 wins, then cut to every 9 drops, not re-run), Quokka 6.02, Ghost Bat 6.16 (then Poltergeist cut to ×2.25, not re-run), Piggy Bank ×3 5.83.

Not changed, for the user to decide: (1) the pet share of offers (8.8%, 0.44 a shop) could be lowered in `RG.stock` (a weight of 0.7 on `PLK` items would make it about 6%), which changes how items are offered, so it needs the user's word; (2) Change Ringing stays the strongest fusion (7.1, every ring scores twice); (3) the stackables otherwise look fair for three purchases; (4) Dive Bomb, Dawn Chorus, Encore and Double Take need a tool-using, aiming bot to judge.


## Clearer descriptions, v1.174.1 (15 Dec)

A friend of the user was confused by the Greenhouse crate card: a two-form fusion squeezed its base effect and both forms into one narrow column beside two stacked buttons. Now the base effect sits beside the icon and each form gets its own full-width box with its own Take button (`rogue-ui.js` `rgCrate`, `.fvo`/`.fvf` in `style.css`); the Almanac puts each form on its own line (`fvD`). Text rewritten from the code (every number checked): Paring Knife and Hibachi (cut to the effect: the missed-swipe cost, multi-cut, leftover swipes and the halves rule left out), Slingshot, Stopwatch, Sleight of Hand, Wildfire, Melon Mania ("not harvested" was jargon), Sanctuary ("at school"), Bird of Prey, Dive Bomb ("×2 and ×3 more" is ×6: Swoop ×2 times Encore ×3), Dawn Chorus, Flock, Headliner, Skyscraper, Change Ringing, Harvest Moon, Harvest Festival, Lorikeet and Circus ("Wild" is a Wildcard), Volunteer Seedlings, Seed Drill, Lodestone, Greenhouse, Good Taste, and the forms Frame (+0.12 is Keepsake's Mult), Chain, Prize Bloom ("best seeded size" is the size with the highest seed level), Cold Frame, Midas Touch, Gold Rush. Greenhouse form b renamed Hothouse to Cold Frame (it clashed with the Hothouse Orchard item; saves store the form letter, so nothing migrates).

## v1.175 art: icons and set pieces (15 Dec, the art window; the user to judge)

- **Icons** (`icons.js`, block "v1.175 Fusion II and multi-part Fusion I"): all 14, checked on 10x sheets and real tiles.
- **Set pieces** (`fx.js`, after `FXH.circus`; fxlab cards `f2<id>`, filter 1.175): Singularity (broken volcano, black hole), Golden Age (gold temple, coin press, Philosopher's Stone), Supercell (gantry, supercell with anvil, lightning), Eden (gate, river, serpent tree, fruit by seed level), Wheel of Fortune (prize wheel, marquee of streak lamps), Hanging Gardens (ziggurat, flowers per high fruit, waterfall), Masquerade Ball (gold mask, plume, card fan), Spectral Orchard (ghost tree through a broken glasshouse, twin fruit per double variant, ghost lizard), Stonehenge (trilithons, rising sun, crystal veins per rock), Powder Keg (keg, fuse spark by Boom state, cannonballs, smoke), Time Machine (clock tower, 6 windows record and replay, swirl face), Slot Machine (cabinet, 7 bulbs, dice reels, lever, coins), Picnic (blanket, basket, honey pot, bee, crumbs and ants), Orchestra (bandstand, drum, cymbal, metronome, scroll of 8 notes).
- **Black hole landing**: `fxHole` on `fx.ev('hole')` (Singularity's `ev`).
- **Engine events added**: `mball` (Wildcard merge two up), `sporch` (variant turned double), `sth` (two rocks to gold), `pic` (every Picnic merge, `fl` floor), `orch8` (full tune), `slot` gains `{q,k}` on the Slot Machine roll. `FXH.fourleaf`/`allin` also hit `fwfort`.
- **`f2Lv`** (`engine.js`): a Fusion II hides its parts' set pieces (by `FXH`, the id, `f`/`g` + id, recursing into parts' parts), never its own scenes. Charm scenes (the Gargoyle) stay.
- Checked in the real game (all 14, no page errors). The in-jar `hole` fruit keeps the vector style every variant overlay uses.

**After the user's first look (15 Dec, released in v1.175):** the Stonehenge sun has tapered licks of flame all round (red edge, orange body, yellow tip, long and short in turn, bending with the flicker; none straight down, it would hang in the arch). Every Fusion II set piece wears a subtle silver aura in the jar, the tile aura's layers and colours (`fzAu`, end of `fx.js`): a rim with flowing highlights, a dithered halo and rising wisps, round the outside only (never in the gaps between parts), at .75. It is built per drawn state at one pixel a cell; the wrapped `back()` runs once dry (`FXNC`) to book each part's aura, so the auras sit behind every part (a full-screen layer cost 5 ms; the dry pass costs nothing measurable). The black hole landing (`fxHole`) is now see-through: the hole .7, haze and arms .45, streaks .55.

**v1.175.1 (15 Dec, the user's notes):** Double Yolk fruit (`drawVar` 'yolk', `draw.js`) were a crease down the middle with a forked stem, which players read as a butt and could not place. Now a fried egg with two yolks sitting on the fruit, matching the Double Yolk icons and profile picture: a hand-drawn sprite in four sizes (`YEG` X 9x7, S 11x8, M 15x11, L 20x14, palette `YEP`) on the fruit's own grid with its own outline. It never spills over the fruit (the user): `yeFit` picks the biggest egg no wider than the fruit's radius that fits wholly inside its outline and places it as near the top as it fits (once a size); on the Cherry and Strawberry it has to sit over the face, the two yolks apart on a slant (side by side, or touching, they read as eyes or a squiggle). Singularity's black hole drop (`drawSp` 'hole') is pixel art on the fruit's grid, the set piece's black hole in small (face-on ring white-hot to red with three hot clumps turning at 8 fps, a dark core with the disk's cream band across it, purple wings with gold tips, a dark outline); an edge-on disk was tried first and dropped because it did not match the set piece.

**v1.175.2 (15 Dec, the user):** the Almanac's Fusions tab has two subsections, Fusion I and Fusion II (`almanac` in `rogue-ui.js`, split by `fuR`). An unmade Fusion II keeps its blank silver card without the silver flame (`.tile.un.r6::before`). The splash plays at 12 fps with a 0.4s hold and a 0.25s fade (was 10 fps, 1s, 0.35s): about 3.3s instead of 4.5s.

**v1.175.3 profile frames (15 Dec, the user):** a new look kind `fm` (`COS.fm`, `COSK.fm` 'profile frame'), worn as `LK.fm` (`myFm()`), picked under the pictures in Profile's picture editor (`pfFms`, action `pffm`), listed in the Almanac's Looks tab (not in the Options Looks picker), published as `pub.fm` and shown on friends' rows and popups. `avH(pic,size,frame)` wraps the picture in `.avf`: the frame's band fills the size asked for (22 cells) and the picture shrinks to the 18 inside; only the crest and aura rise past the slot. Each frame is a sheet in `FMD` (`app.js`), drawn once on first use (`fmB`, `fmE` adds its CSS), 12 frames at 8 fps. The first frame, **Fusion II** (the user's name; id `f2`), is Ascended's unlock: a carved silver frame lit from the upper left with an inner bevel, blue gems on the corners, a spiked silver crest on top and the Fusion II aura (halo, wisps, twinkles). **v1.175.4 (the user):** on the leaderboards too. Score and daily entries carry `av` and `fm` (`lkF()` in `core.js`, sent first, falling back to the older field sets if the rules refuse them; `database.rules.json` allows both on `scores` and `daily`). `lbTop` gives each name the picture of its newest fetched entry, the friends board reads `pub.av`/`pub.fm`, and `rows()` draws the picture (22 px) before the title; your own rows (your name, or the local board) show what you wear now. Old entries show the Cherry until that player posts again.

## v1.176 award unlocks (15 Dec; the user to judge; audited at 5x, the user's call for this window)

Each Fusion II award now opens a look (`un` in `ACH`; `PF` heals awards already earned on load):
- Sanctuary: Treehouse background (`BGF.tree`: cabin, rope bridge, lanterns, a lorikeet in the birdhouse, fireflies, falling leaves).
- Golden Age: Gilded jar (`JSK.gild`: egg-and-dart band, crest, corner rosettes, a glint round the band, gold flakes).
- Supercell: Thunderhead background (`BGF.thunder`: a bell-shaped supercell over fields, rain curtain, windmill, lightning every 2.6 s).
- Eden: Eden fruit (`FSX.leaf`: ivy and blossoms over the fruit's own colours).
- Singularity: Event Horizon jar (`JSK.void`: starfield band, halo, an accretion stream round the frame, stars spiralling in).
- Wheel of Fortune: Carnival sounds (calliope merge, steam puff, a fifth and a bell on combos).
- Hanging Gardens: Babylon background (`BGF.babylon`: four terraces, blue gate towers with gold lions, two waterfalls, doves).
- Masquerade Ball: Masked picture (`AVD.mask`, 32x32, 8 frames: plumes sway, the eyes behind look round and blink).
- Spectral Orchard: Spectral fruit (`FSX.ghost`: see-through, wavy hem, glowing eyes, wisps).
- Stonehenge: Monolith jar (`JSK.mono`: stone blocks, lintel, base stones, lichen).
- Powder Keg: Cannonade sounds (cannon boom, debris, an echo on combos).
- Ascended: `fm.f2` frame (v1.175.3) and the Ultra Instinct Cherry picture (`AVD.uich`, 32x32, 12 frames: the default Cherry with its stems and leaf gone silver, calm silver eyes, a blue flame aura). The title Ascended has its own look (`.ttl.tui`: silver shimmer, a flickering blue glow, sparks; still under reduced motion).
- `avB` takes drawn pictures (`d`, `N`, `F`) as well as grids. Background Looks previews draw at one pixel a cell so the whole scene shows. Sound previews gained colours for Church Bells, Boom Bap, Carnival and Cannonade.


## Items list draft (16 Dec; the bag, usables, Specials and the fixed shop bar built in v1.179, the rest waits)

Mockups (scratchpad, not in the repo): bag beside the i (A), in the hub menu and shop header (B), inside the coin box (C), the bag screen, the Usables section. The pouch is a placeholder icon.

**Usables and the bag.** Recommended: A, a bag button beside the i on every screen, hidden until the first usable is bought. The bag only shows what you hold. Each usable is used where it works (a Void button on shop and crate cards, a Use button on the skip tickets, a Use button by the crate shelf), so there is no "use from the bag" step to learn. The bag holds 3.
- Picker's Choice (Uncommon, 3 coins, hold 1): choose this shop's crate (charms, tools or seeds).
- Early Restock (Uncommon, 4, hold 1): the crate shelf holds all 3 crates at 20% off (5, 4, 3).
- Voided Voucher (Common, 2, hold 2): Void an item in the shop or a crate: it never turns up again this run and a new item takes its slot. Listed in Run info. Alone, a ban is about 1 in 166 of the charm pool, so the refill is what makes it worth buying.
- Skip Voucher (Common, 3, hold 3): on a skip, take the scribbled ticket instead. Never offered while Hall Pass is held.
- The Usables shelf (its own section at the top of the shop): 1 item in half the shops, rolled when the shop is stocked. Rerolls leave it alone so it cannot be fished for. Rarity weights as upgrades (`UPW`: Common 1, Uncommon 0.4): each Common is on about 18% of shops, each Uncommon about 7%. Not in the first shop of a run or the tutorial. Not in crates or on the skip chart. Wishing Well and Layaway skip it. Sells for nothing. Ripeness 5 adds 1 coin as usual.

**Size charms.** The user's two notes both read "size 6 and smaller 30% larger". Asked: is the opposite (a) size 6 and smaller 30% smaller, or (b) size 7 and bigger 30% smaller? At 30% a size 6 (radius .179) is wider than a size 7 (.158), so a merge would make a smaller fruit. Proposed taper: +30% at size 1 falling to +14% at size 6, so the ladder never shrinks. Names: Puffed Up (larger), Shrinkflation (a), Bonsai (b). Scenes: a bicycle pump on the rim that puffs each small drop. For (a) a shrink ray that zaps. For (b) a bonsai in a pot with tiny melons, snipped when a big fruit is made. Uncommon, 6. Larger small fruit only crowds the jar, so it may need an upside (asked).

**Cursed.**
- Tarot Deck: 1 in 8 Wildcards (recommended over "size 3 and below score nothing", which adds a second curse). The bot reads 3.80, but it cannot use Wildcards.
- Pressure Cooker (cursed), the user's numbers: every merge in the jar gets ×1.5 at the start, +1 every 5 drops up to ×4 (×1.5, 2.5, 3.5, 4). Every 5 drops the line lowers 7.5% of the jar (7.5, 15, 22.5, 25 max). Fruit over the line as it drops counts as over. Scene: the pot's gauge needle climbs and the whistle blows at each step.
- The Pressure Cooker upgrade renamed: First Bite (or Quick Thinking, Hot Start).
- Spiked Collar (new): pets take no slot and come at level 3. On buying, every charm and Orchard item you hold is sold at once and both rows close. Asked: no cap on pets? Do pets already held jump to level 3? No borrowed boss rule (the slots are the curse)?
- Bot numbers: Heart of Stone 4.33 and Lights Out 4.60 sit under Rare charms (4.46 mean) and Fusion I (4.90). Suggested: Heart of Stone ×1.3 a rock, Lights Out ×4.
- Award: 5 cursed in one run is close to never (shop 1 in 150, Cursed Crate about 3% a ticket). Suggested: hold 3 cursed at once.

The user's answers (16 Dec): the bag goes beside the i (A); the corner style is still open (option 2, one split capsule, is suggested). Puffed Up's upside is how it works with the items that lower the line or give ×3 near the top. Both size charms taper; the second is Deflated. The cursed award waits. Spiked Collar: no pet limit; you lose the Orchard and charm rows (fusions are blocked, which the user wants). Build the bag first. Shop: measured 1427 px of content in a 627 px view (13 cards, about 2.3 screens), with Reroll and Continue at the bottom.
More answers (16 Dec): the bag and i share one split capsule (option 2), with the bag's count drawn as pixel digits on the pouch, not a badge. Spiked Collar pets start at level 1 (the level 3 rule is dropped). The shop gets a fixed bottom bar (Reroll, Continue), and the usable sits in the Crate section, renamed Specials.
Idea to keep (the user, 16 Dec): charms that give usables, new or by changing old ones. Example: Tree of Death, "1 in 12 merges gives you a Voided Voucher" (Uncommon or Rare). List these with the next charm batch.

Idea to keep (the user, 28 Dec): the Mealybugs' sticky wool is too good a mechanic for one curse. Use it again in a future charm or boss. What it does now: a woolly fruit can not merge for 3 drops, it sticks to what it lands on, and what lands on it sticks, turns woolly too and moves with it until the wool is gone (v1.267.2). The parts are in `engine.js`: `f.wl` (drops of wool left), `cuWst` (what lands sticks, `f.wst` says to what and where), `cuWs` (the two move as one). The sticking (`cuWst`, `cuWs`) runs only behind `eH('mealy')`, and the marks (`cuMk`, `C_en`, `mealy-wool.js`) draw only while a drop curse is on the jar: a charm or boss has to open both gates, or bring its own scene. List first.

## Boss idea: The Chameleon's shift (kept 16 Dec, the user: "it would be cool to make a new boss that uses it")

Until v1.181 a Chameleon shifted between one size smaller, its size and one bigger every 0.2 s while it fell and kept the size it first touched with. As a player item it only made the game harder, so it now belongs to a boss: for example a chameleon boss whose rule makes some of your drops (every 4th, every 3rd in phase 2) shift like that, or your held fruit shift until you drop it. The code is kept in `vTick` (`engine.js`): give the fruit `shf=1`, `cb` (its base size) and `ct` (the time it starts), and clear `shf` when it lands. Not built: options first, like every boss.


## Awards for the 14 new bosses (built, v1.285, 30 Dec)

The user (30 Dec): creative, and the hardest ones open a new look from the Duet branch. This replaces the draft of 23 Dec (in git, 24 rows). Counting: only the boss jar at the end of a depth (no mini bosses, no Orchard Queen pair, except her own award), never with White Flag, from the update on (own counters). Measured with the bot on saved boss jars (depths 3, 5 and 7, the finals at depth 8 on Ripeness 4): how often a win earns it when nobody aims for it is in the last table. Names and titles checked free in `rogue.js`.

| Boss | Award | What you do | Title | Tier | Opens |
|---|---|---|---|---|---|
| Mooleywonk | Nice Bit of Bait | Let him take 3 gold fruit in one jar, and beat him (`o.gold` is always taken, never the last 3 drops) | River Rat | Rare | picture `ba_moo` |
| Lodestone | Opposites Attract | Make 4 merges during one Flip, and beat him (was 3: the bot did that in 6 of 16 wins without trying) | Magnetic Personality | Rare | picture `ba_lodes` |
| Helix | Set in Stone | Stun her twice in one jar by turning a held fruit to stone, and beat her | Weed Killer | Rare | picture `ba_helix` |
| Kraken | A Bigger Boat | Merge 3 fruit that landed a size bigger than you dropped them, in one jar, and beat it | Sea Legs | Epic | picture `ba_kraken` |
| Sky Whale | Perfect Storm | Burst 4 Clouds with one merge, and beat it | Rainmaker | Epic | picture `ba_whale` |
| Portrait | Primary School | Merge a red, a blue and a yellow fruit in one jar without making mud, and beat her (was two of each: she does not paint enough fruit in a jar for that) | Colour Theorist | Epic | picture `ba_paint` |
| Masks | Laugh Till You Cry | Beat them with each jar scoring at least 45% of your points | Two-Faced | Epic | picture `ba_masks` |
| Negative | Monkey See, Monkey Do | Make it copy 3 of your rocks, and beat it | Bad Influence | Epic | picture `ba_neg` |
| Maestro | Note Perfect | Beat him with every tap on the beat (12 or more) | Virtuoso | Epic | picture `ba_beat` |
| Slime Mould | Slime Doesn't Pay | Beat it with no merge inside the slime (10 merges or more) | Slime Proof | Epic | picture `ba_slime` |
| Weaver | The Fly That Got Away | Beat her without a single fruit getting Wrapped (3 strands or more, was 2: in phase 2 she throws two at once, so a quick win earned it). Thorny, Boom, Ghosts, Balloons and rocks get past her silk | Unswattable | Legendary | picture `ba_web` |
| Anansi | Nine Tales | Make all nine sizes from Strawberry (2) to Rockmelon (10) in his jar, and beat him | Folklorist | Legendary | picture `ba_collect` |
| Bleak Night | All That Glitters | Beat it with 5 fruit or more in the jar, every one of them gold | Goldilocks | Legendary | picture `ba_bleak` |
| Grandmaster | None Shall Pass | Beat him after 10 of his Black fruit or more (was 8: 2 of 17 wins by luck), without him scoring a point | Checkmate | Legendary | picture `ba_rival` |
| Melon Queen | Heir Apparent | On Ripeness 4 or higher: make a Watermelon of your own in her jar, and beat her | Pretender | Legendary | picture Conquest (`h_conq`) |
| Orchard Queen | Over by Christmas | On Ripeness 4 or higher: beat her before her bosses reach phase 2 (one merge takes you from under half to the target; not possible on Ripeness 8) | Armistice | Legendary | picture War (`h_war`) |
| Spawn | Hunger Strike | On Ripeness 4 or higher: beat him without his bar passing 40% | Rationed | Legendary | picture Famine (`h_fam`) |
| Reaper | On Borrowed Time | On Ripeness 4 or higher: beat him with more drops left than you started the jar with | Never Say Die | Legendary | picture Death (`h_death`) |

**The user, 30 Dec: the four Horsemen awards only count on Ripeness 4 or higher** (1 is too easy). So Over by Christmas is for Ripeness 4 to 7: on 8 her bosses start in phase 2.

**The 14 pictures** are the user's, from `claude/boss-award-pictures-txy0e3` (`art/profile/boss-awards/NOTES.md`; never merge it whole). The descriptions end in "No White Flag.", so that rule is never hidden.

**The looks (the user, 30 Dec): only the art on `claude/unlockables-left-art-leaj6a`** (`art/unlockables-left/NOTES.md`: files, wiring order, what main already has; copy from it, never merge it). The fly, fox, dragon and lion are drafts: never use them. The Horsemen's first award (beat that boss 5 times) is replaced by the four above if the user agrees. War beside the Orchard Queen's face of today: still reads as her (brown face, leaves, crown).

**The jar pictures and the Hardcore set, 19 awards, all Legendary: win a run on Ripeness 8 with that jar.** Own counter from the update on (never `stakes`). The title is the picture's name; four are renamed because the name was taken.

| Jar | Award | Title and picture | id |
|---|---|---|---|
| Classic | Cherry on Top | Cherry Royalty | `r8_classic` |
| Tool Kit | Some Assembly Required | Master Mechanic | `r8_kit` |
| Crate | Special Delivery | Crate Diver | `r8_bare` |
| Seesaw | Tipping Point | Balancing Act | `r8_see` |
| Clockwork | Against the Clock | Right on Time | `r8_clock` |
| Giant | Go Big or Go Home | Big Fruit Energy | `r8_giant` |
| Moon | One Small Step | Nightcap (was Moonwalker) | `r8_moon` |
| Hourglass | Tight Squeeze | Sands of Time | `r8_hour` |
| Greenhouse | The Grass Is Greener | Hothouse Flower (was Green Thumb) | `r8_green` |
| Kennel | Sit. Stay. Win. | Sausage Dog (was Top Dog) | `r8_kennel` |
| Quarry | Between a Rock | Rock Breaker | `r8_quarry` |
| Jester | No Joke | Bells On (was Court Jester) | `r8_jester` |
| Relay | Last Leg | Combo Keeper | `r8_relay` |
| Market | Everything Must Go | Market Mogul | `r8_market` |
| Graft | Hard Graft | Grafted | `r8_graft` |
| Terrarium | Life in a Bubble | Bottled Garden | `r8_terra` |
| Random | Against All Odds | Roll the Dice | `r8_rand` |
| Blender | Smoothie Operator | Smoothie Master | `r8_blend` |
| Hardcore | Nothing to Lose | Bare Bones (moving title `tx-hbb`), with the picture and the frame | `hard8`, `bones` |

**How often a win earned it with nobody aiming (30 Dec, `nbA` read at the end of each won jar):** Weaver 0 of 16, Grandmaster 1 of 17 (at 10), Lodestone 3 of 16 (at 4), Portrait 1 of 8, Masks 0 of 8 (best 37% against 45%), Maestro 1 of 8 (a bot on the beat 9 times in 10), Slime Mould 1 of 8, Kraken 0 of 8 (at most 1 of 3), Sky Whale 0 of 8 (at most 1 of 4), Anansi 0 of 2 (6 sizes at most), Bleak Night 0 of 6, Orchard Queen 1 of 6, Spawn 1 of 1, Reaper 0 of 4 (13 of 14 drops left once), Melon Queen 0 of 1. **With a build for it:** Mooleywonk 9 of 15 (Prospector, Horseshoe, Gold Leaf), Helix 6 of 15 (Petrify used on what she holds), Negative 3 of 10 (Rock Garden, Heart of Stone). Not shown to be possible by the bot, only by the rules: Weaver, Anansi, Bleak Night, Kraken, Sky Whale, Melon Queen, Reaper. The two furthest off need a big pile carried in: a Rockmelon (Anansi) is 512 Cherries of fruit and a Watermelon (Melon Queen) 1,024, against about 160 dropped in a jar and a carried pile of 124 at depth 5 and 166 at depth 8 in the middle bot run (most seen 637 and 692). So both ask for growth items and a pile saved up. If nobody gets them, Anansi's could stop at size 9.

## Fellas, the profile pets (the user's idea, 29 Dec; go 31 Dec, built v1.295)

Looks only, no power. A Fella is a small animated creature that stands on your profile card; others see it by tapping your profile, and a tap plays its move. Never called pets in the game: those are the pet charms. Code: `ARCH.md` "Fellas". Pictures: `docs/fellas`.

- **The scratchy (one), scratchies (more), the user's name since v1.301, was scratch card. The charm Scratch Card keeps its name:** every finished daily run gives one card, however deep you got (a run given up before a depth is cleared gives none, as with Buds). Nine boxes, three of the same Fella in the same colour wins it. Decided and saved when the run ends, so closing the game never rolls it again. It counts only once it is scratched, and cards wait as long as you like. Never retroactive.
- **More cards (v1.296, the user, 31 Dec: "certain hard dailies could be rewarded with scratch cards every now and then and maybe putting scratch cards in the store", the numbers are Claude's: "do whatever you recommend"):** the five hardest missions (`MSC`: Coiled in the air, gold Apple, two gold together, a double variant, a win on Ripeness 4) give one on top of their 20 Buds, about one day in three, 1 in 4. The Daily shop sells one a day for 40 Buds, 1 in 8. A card of 1 in 8 is worth about 21 Buds if everything is cashed in, so buying them never makes Buds, and a Fella from the shop costs about 285 Buds, near a 300 Bud picture. A code can give cards, 1 in 4 each (`BUDC`, by hash: never write a code in the repo).
- **One every day from missions (v1.302, the user, 1 Jan: "at least one scratchy each day ... another scratchy if they complete all three missions"):** all three missions of a day give a scratchy, 1 in 4. Seven of the 31 new missions give one too (12 of 25 hard ones now, nearly every second day). So a day can hold up to four: the daily run's, a hard mission's, all three, the shop's.
- **Is it a Fella:** the daily run has **4 depths** (the list of 31 Dec wrongly gave odds for 8). 1 in 20 at depth 1, 1 in 12 at 2, 1 in 8 at 3, 1 in 6 at 4, 1 in 4 for a win. Measured on 120,000 cards each: 20.1, 12.1, 8.0, 6.0, 4.0.
- **Which colour, of the Fellas won:** 1 in 20 gold, 1 in 20 cursed, 1 in 20 Fusion, 1 in 40 Fusion II, the rest normal. (The user's first odds were flat: 1 in 20, 200, 400, 800 a card. One card a day made the rarest over 2 years.)
- **A losing card** pays 5 Buds. It nearly always shows a pair.
- **A duplicate** (same Fella, same colour) is kept or cashed in: 50 Buds normal, 300 gold or cursed, 600 Fusion, 1,200 Fusion II. The last one of a kind can not be cashed in.
- **Any 5 spare normal ones turn one of them gold, and you pick which** (v1.299, the user, 31 Dec: "it should just make a gold one of one of the spares you have"; from v1.295 to v1.298 it was a random one). Make gold stands on every normal one with a spare once you have 5 spares. The one you pick goes in, and four more: the kinds you have most of first, rare characters last. A spare is every normal copy past the first of its kind, so one of each always stays. A rare one can be turned gold too, if you have a spare of it. Cursed, Fusion and Fusion II are drop only.
- No trading or gifts for now.
- **The 21** (the user renamed ten of the 36 in the Fellas tab, 31 Dec, v1.300.2, Big Dill got his old name back in v1.300.3: the names here are the new ones). From the curse minions: Slushi (Frost), Half Pint (Blight), Stumpy (Uproot), Fluff (Mealybugs), Dawdle (Slugs and Snails), Wibbit (Waterlogged), Dribble (Overwatered), Your Majesty (Crown Rot), Dizzy Daisy (Cross-Pollination), Snippa (Pruning Goblin), Wriggles (Worms), Mitey (Spider Mites), Bludger (Cuckoo), Squatter (Hermit Crab), Parched (Underwatered). New: Civil Spud, Boo Berry, Big Dill, Beatroody, Jammy, Button.
- **The glow (the user, 31 Dec: "add a glow to the other rare ones"):** gold, cursed, Fusion and Fusion II have a dark line and three flat rings of light that breathe, with glints, wisps or sparks. A normal one has none.
- **On the main menu (v1.298, the user: "it's really hidden", then "build the Fellas tile and my Fella on the menu together"):** a fifth tile with the number of cards that wait, and the one you show stands on the menu's top edge upright, on the Watermelon sideways and on a PC. A tap opens the collection. Nobody stands there before you own one, or where there is no room over the menu (360x640).
- **On the leaderboard (v1.303, the user: "make the fella more apparent on the leader board", then ideas 1 and 3):** every row of every board has a place for that player's Fella just before the score, empty without one; a tap plays its move. Gold, cursed, Fusion and Fusion II give the whole row their border, a tint and a light that crosses it now and then; a normal one leaves the row plain. Your own row keeps its teal. Ideas not built: a podium for the top three, its name and odds on a tap, your Fella on the result of a run.
- **Scratching (v1.298, the user: "you scratch a little of each panel and then it completes itself"):** 14% of a box (`FLSC`), about half a stroke across it, and the rest of its foil tears off. A tap is 7%. One line across a row opens three.
- **A box of a better colour (v1.298, the user: "a little more special"):** turning rays, the glow, a coloured rim with a light that runs round it, sparks and a chime as it opens. The rim stays plain until then, so the foil gives nothing away. When one wins, the card's frame takes its colour.
- **Rates (?) (v1.298, the user):** on the card and in the collection: each card's chance, the colours, each Fella in each colour. Worked out from the same numbers as the roll (`FLO`, `FLCO`, `flRt`), so it can not go out of date.
- **The outline (v1.298, the user: "some don't have them"):** every Fella has the dark line in every colour (`flLine`). Duet draws its own.
- **Duet's first three (v1.298, from `claude/project-thread-7m6qdm`, never merge it):** Weepy, Count Clovular and Sir Slice (rare, 13 frames). To bring in the next ones: `tools/fellas/import.py`.
- **Duet's other twelve (v1.300, same branch):** Pip, Crumbs, Popper, Toasty, Steep, Chilli Billy, and six rare: Honahlee (`drago`), Pumpenn Teller (`pumpk`), Disco Lemon, Piña Rocks, Habibi Juice (`genie`), What Kraken (`krak`, a cherry in a Kraken outfit). 36 in all. Each has the timing of its own move (`HOLD` in its drawing, the last part of a row in `L`). A still one is centred by its standing body (`ct` in `flH`), as the canvas is taller for the move.
- **Rare characters, finer drawn (the user, 31 Dec: from Duet):** the prompt is `docs/fellas/DUET-PROMPT.md`. When they come: `h:1` (half cells) and `r:1` (rare) in `FLA`; each rare character is 1 in 48 of the Fellas won, all of them together at most 1 in 8 (`FLRE`, `FLHI`): with one alone at 1 in 8 it would be the most common Fella of all. With seven in, each is 1 in 56. They are the last spares to go into a gold one.
- **No new database rules:** the one you show is a number under `pub/<uid>/v/fella`.

## The first four variant charms (v1.270, 29 Dec, built)

From the user's notebook and the 16 they passed. All need a source of their variant or Mutagen to be offered (`req`).

| Charm | Rarity | What it does | Scene |
|---|---|---|---|
| Smash Hit `smash` | Uncommon | +0.25 Mult for the run every time a Glass shatters (`glX`) | A mallet strikes, shards fly |
| High Flyer `flyer` | Uncommon | +0.25 Mult for the run every time a Balloon merges above the gold line (`hiY`, top 30%, drawn on the jar: the user's "top third") | Three winged balloons take off |
| Double Bubble `dbub` | Common | Two Balloons merging get ×8 (`c.bub`) | Two gum bubbles blow up and burst |
| Cactus Garden `cactus` | Uncommon | +0.1 Mult for the run every time a Thorny pops a fruit (`thX`) | Cacti shoot up and flower |

Changed from the passed list after the bot (`BALANCE.md` "The first four variant charms"): Smash Hit and High Flyer were +0.15, Double Bubble ×4.

## Batch 6 of the 64 ideas (v1.282, 30 Dec, built)
The user's go on 30 Dec ("Yes" to all ten as listed). Scenes in `splash8.js`, tests `b6ch` in `tools/bot/unit.js`.

| Charm | Rule | How it works in the code | Scene |
|---|---|---|---|
| Rainy Day Fund `rainy` (Common) | Its sell price goes up 1 coin every jar cleared | `ch.v` goes up in `RG.advance`, `RG.sv` adds it after the half price. Gobbler eats the whole of it | Rim: a jar of coins under an umbrella, fuller each jar |
| Antiques Fair `antique` (Uncommon) | +0.1 Mult for every coin your charms would sell for, itself included | `RG.svA`. Haggler doubles it, Cursed charms count 0 | Rim: a stall, clock, vase and lamp, a tag with the total |
| First Pancake `pancake` (Rare) | The first merge of a jar scores nothing, its size gets +1 seed level | The seed counts from the next merge on. The merge still feeds combos and counters | Rim: a stove and pan, the pancake flips, misses and hangs over the edge for the jar |
| Lemonade `lemonade` (Uncommon) | A boss or curse destroys or changes a fruit: Next is a gold Apple (6), once a drop (a gold Lemon (4) before v1.286) | `lmH(f)` marks a fruit a boss or curse is taking, `lmGo()` pays. All 44 bosses and 35 curses were run one by one to check each reports it. **A new boss or curse that takes or changes fruit must call `lmH`.** Your own Thorny pops do not count | Rim: a lemonade stand, a glass poured each time |
| Golden Delicious `gdel` (Rare) | Every Apple (6) you make is gold | On the merge, not on dropped Apples | Bits: gold flecks and fruit stickers |
| Technically a Berry `techb` (Uncommon) | Lemon, Orange and Rockmelon pairs are Berry merges too, and keep their own family | `c.be` in `RG.score`: the four Berry charms read it, not `fa`. Watermelons are not in the text: two never merge | Bits: blueberries tumble out |
| Underdog `under` (Uncommon) | +0.5 Mult for every size the smallest fruit is above a Cherry | `smlF()`, no rocks or boss pieces | Rim: a podium with that fruit on top, a block higher for each size |
| Stepladder `ladder` (Rare) | One size bigger than the last merge: ×1.5, ×2, ×2.5, up to ×4. Any other size starts it over | `ldL` the last size, `stpC` the steps. Over drops, not over jars | Rim: the last fruit you made climbs a stepladder, and falls when it starts over |
| Upside-Down Cake `cake` (Legendary) | Merge points turned over: a Strawberry 66, a Watermelon 3 | `RG.bp(R,l)`, read by merges, blasts, the score table and the fruit card. A Chameleon never pays less than its own size | Rim: a cake turns over on its stand with each merge |
| Musical Chairs `chairs` (Rare) | Every 8 drops the biggest fruit in the top half of the pile and the smallest in the bottom half swap, if the top one is bigger | `chTk`: the pile, not the jar, so it works on a low pile. Waits .7 s, picks again if one of them merged, never moves rocks or anchored fruit | Rim: a record player with 8 lamps and two chairs whose fruit trade places |

## Batch 7 of the 64 ideas, the last 4 (v1.283, 30 Dec, built)
The user's go on 30 Dec ("yes, build all four as listed"). Scenes in `splash9.js`, tests `b7ch` in `tools/bot/unit.js`.

| Charm | Rule | How it works in the code | Scene, all on the rim |
|---|---|---|---|
| Breathing Room `room` (Rare) | Starts at ×1 Mult, +0.5 for every empty charm slot | `RG.emp(R)`. Stowaway and Phoenix take no slot, so they cost nothing | A sash window: a notch higher and the curtains blow harder for each empty slot, shut when full |
| Cuttings `cutting` (Rare) | Pick another charm between jars: it counts twice for points and Mult until you pick again. Not pets, Legendary, Cursed or fused charms | `ch.cut` = the picked id, scored again after Carbon Copy's pass. Stowaway on the same charm makes three. Picker: `cuCard()`. Charms that do not score are greyed out | A stem in a glass of water: a bud, then a leaf that opens with the picked charm's icon |
| Egg Timer `timer` (Rare) | Active, 10 charge: 10 seconds, every merge adds ×0.5, up to ×6. After it rings, the first dropped fruit that merges gets it all | `etT` `etN` `etX` in the engine. A merge of two fruit already in the jar does not take it: `m.fd` is the drop number of the newer fruit. Lost when the jar ends | An egg timer in its cup. Ten lamps: gold for charge, red for merges. It rings, opens on its yolk and waits |
| Still Life `still2` (Uncommon) | +0.4 Mult for every fruit of size 6 or bigger that has not moved for 6 drops | `stTk`: under 2% of the jar's width a drop, 6 drops in a row. Growing starts it over. It stops counting at once when pushed more than 4%. Rocks do not count | An easel, a brush paints each fruit as it counts and it is wiped off when it moves. Small gold corners on those fruit (`stcor`) |

Changed from the ideas: Cuttings counts twice the way Stowaway does (`chip`, `add`, `x` read again), so only charms that score can be picked. Egg Timer pays a dropped fruit's merge, not simply the next one, or a stray Cherry pair takes it. Still Life's frames are not drawn over the fruit (the user's rule for scenes).

## The twelve hybrids (v1.279, 30 Dec, built)

Duet drew them (`var-hybrids.js`, from `claude/variant-hybrids-art-iovelc`, only that file was taken). Painted Egg is the user's name, the rest were suggested with the rules. Each has an Orchard fusion since v1.280 (below). **The Splice** also turns a variant into any double it is in (`DVL`, was one fixed double each; the four old ones still start as the variant it was) and **Odd Couple** makes the double of the two that merged. Rules in `engine.js` from "v1.279 the twelve hybrids", all twelve are in `D4` (the look stays to the end), effects `hybfx` at the end of `splash6.js`: small bits only, in every jar.

| Key | Fruit | Rule as built |
|---|---|---|
| `dop` | Doppelgänger (Ghost, Chameleon) | At the floor it turns into the size of the last fruit it passed (10 at most), then is a Chameleon |
| `twn` | Twin Spirits (Ghost, Double Yolk) | The match its new fruit pulls in turns into a Ghost on the way, so that merge is a Ghost's merge (Belfry, Ghost Stories count it) |
| `pip` | Pip Ghost (Ghost, Seedpod) | A Cherry for each fruit it sinks through, 3 at most, then a Seedpod |
| `geo` | Amethyst (Overripe, Glass; suggested as Geode, but a charm has that name) | Grows a size every 3 drops up to a Pear (7), Glass from the start. Shattered, it leaves two of its own size |
| `chd` | Chandelier (Glass, Thorny) | Shatters into two Thorny halves, each pops the smallest fruit it lands on, never each other or the fruit that broke it |
| `aut` | Autumn Leaf (Overripe, Chameleon) | Grows a size every 4 drops up to a Pear (7), then is a Chameleon. ×0.5 Mult more on its merge for each time it grew |
| `hot` | Hot Air Balloon (Balloon, Double Yolk) | Its new fruit goes up to the line and takes its match with it. It never goes over the line |
| `pnt` | Painted Egg (Chameleon, Double Yolk) | Its new fruit is a Chameleon, so the merge it pulls in scores as the biggest fruit too |
| `con` | Conker (Thorny, Seedpod) | Pops the smallest on landing. Merged, it drops a Thorny Cherry, which pops up to size 4 only and never the new fruit |
| `pom` | Pomegranate (Seedpod, Double Yolk) | Drops two Cherries that are pulled together, and its new fruit pulls in a match |
| `brb` | Barbed Wire (Bridge, Thorny) | Each pair it joins pops the smallest fruit touching it. After the third it is Thorny |
| `mse` | Mousetrap (Coiled, Thorny) | Pops the smallest fruit on top of it, then springs if nothing else is on it. After its last spring it is Thorny |

**The twelve fusions (v1.280, 30 Dec, built; the user's go).** Each a Fusion I, 12 coins, Orchard: each half's variant 1 in 12 and its hybrid 1 in 12 (`VSP`, `DVS`, `HYO` = hybrid to fusion), `rv` as batch 4. Scenes in `splash7.js`. Bits = small bits in place of `hybfx` while held. Rim = a solid piece on the jar rim. **What a Conker (and its Cherry), a Chandelier's halves, Barbed Wire, a Mousetrap, a Flytrap and a Headless fruit pop counts as a merge** (the user, 30 Dec; `thM`), Briar Patch or not. A Devilled Egg's does too since v1.281. A plain Thorny fruit's does not.

| Fusion | Halves | Fruit | Scene |
|---|---|---|---|
| Stunt Double `stunt` | `wisp`+`krose` | Doppelgänger | Rim: a clapperboard, chalks up the fruit it passed last, snaps at the floor |
| Spirit Level `slevel` | `wisp`+`squash` | Twin Spirits | Rim: a spirit level, two bubbles slide together as the match comes |
| Trail Mix `tmix` | `wisp`+`sunf` | Pip Ghost | Bits: nuts and raisins fall with each Cherry |
| Rock Candy `rcandy` | `ftrap`+`sglass` | Amethyst | Bits: sugar crystals as it grows, a burst as it shatters |
| Opera House `ophouse` | `sglass`+`holly` | Chandelier | Rim: a small stage, the curtain is up while one is in the jar and falls as it shatters |
| New Leaf `nleaf` | `ftrap`+`krose` | Autumn Leaf | Bits: leaves, green, then gold, then red as it grows |
| One Basket `obask` | `dfield`+`squash` | Hot Air Balloon | Rim: a small balloon tied to the rim, both eggs in its basket. The burner roars and it lifts as the pair goes up |
| Egg Hunt `ehunt` | `krose`+`squash` | Painted Egg | Rim: an egg in a cup, its paint is the colour a Chameleon pays now |
| Horse Chestnut `hchest` | `holly`+`sunf` | Conker | Rim: two conkers on strings under a frame of branches. The left one hits the right one, which cracks. The third hit breaks it |
| Grenadine `grena` | `sunf`+`squash` | Pomegranate | Bits: red syrup splashes and runs down the glass |
| On the Fence `ofence` | `sbirch`+`holly` | Barbed Wire | Rim: two posts, a strand of wire for each pair joined, 3 |
| Cheese Board `cboard` | `cwill`+`holly` | Mousetrap | Rim: a trap with cheese, set while one is ready, snaps |

Still without a double: Bridge and Glass (Stained Glass: after its 3rd pair it shatters into two), and every pair with Static, which only comes from the Polarity tool.

## Batch 5 of the 64 ideas (v1.278, 30 Dec, built)

Ten charms. The rim pieces are objects: animals are pets (the user, 29 Dec), Parasitic's tick is the user's own idea. Rules in `engine.js` from "v1.278 batch 5", scenes in `splash6.js`, icons in `tools/icons/draw/g8.py`. Numbers: `BALANCE.md` "Batch 5".

| Charm | Rule | How it works in the code | Scene |
|---|---|---|---|
| Herbarium `herb` (Rare) | +×0.1 Mult the first time you merge each kind of variant this run. Doubles are kinds of their own | `hbK` = the kinds in a merge, `ch.ks` keeps the ones pressed | Bits: pressed leaves and petals |
| Odd Couple `couple` (Rare) | Two different variants merge: the new fruit is both, one after the other. v1.281: a variant that merges with a plain fruit is passed on | `cpGo`, `cpO` (the one passed on). A pair that is a double becomes that double with its rule, any other acts in the order of `CPO` | Bits: two hats pop out and fall |
| Parasitic `para` (Rare) | Every 6 drops it drinks the highest variant, which turns plain: +×0.02 Mult | `paGo`. Not a fruit in the air on a spring, a rival's or a boss's | Rim: a tick hops about, bigger with each one |
| Breeder's Licence `breeder` (Rare) | After 6 variants dropped in a jar: ×2.5 Mult for the rest of it | `jvd` | Rim: a licence, stamped 1 to 6 |
| Practice Makes Perfect `practice` (U) | +0.04 Mult for each time you have made that size this run | `R.st['made.'+l]` through `c.mdn` | Rim: a chalkboard tally |
| Elbow Grease `elbow` (U) | +0.04 Mult for every tool use, free ones too | `spent()` | Rim: a glove polishes a spanner, rust to gold |
| Window Shopping `window` (U) | +0.1 Mult for every shop reroll, free ones too | `RG.reroll` | Rim: a shop window that changes |
| Beckoning Cat `beckon` (U) | +0.04 Mult when a "1 in" chance on a merge wins | `win(c,v)`, `MS.w`, two wins on a merge are two | Rim: a golden cat statue waves |
| Shopping List `slist` (U) | Make the 3 listed sizes in a jar: 2 coins and +0.15 Mult | `shLg` draws one size of 3 or 4, one of 4 to 6, one of 6 or 7, `shLk` ticks | Rim: a list, ticked off |
| Low Profile `lowp` (U) | +0.02 Mult for each merge in a row that makes nothing of size 6 or bigger | `b5Mg` | Rim: a cardboard box creeps along, caught when it resets |

## Batch 4 of the 64 ideas (v1.275, 29 Dec, built)

Ten Orchard fusions (the user, 29 Dec: "build all ten as long as they're fun"). Seven are doubles, 1 in 12 beside each half at 1 in 12. Growth Spurt counts each fruit once (the user, 29 Dec: `f.gsp`). Rules in `engine.js` from "Batch 4" (`D4`, `D4R` = drops between turns), fruit looks in `drawMix` (`draw.js`), scenes in `splash5.js`, icons in `tools/icons/draw/g7.py`. Numbers: `BALANCE.md` "Batch 4".

| Fusion | Fruit | How it works in the code | Scene |
|---|---|---|---|
| Wine Cellar `wine` (wisp, ftrap) | Spirit `spi` | A Ghost to the floor, then a size every 2 drops (`ripeF`, `d4Up`), up to a Pear (7) | Bits: a cork pops, wine splashes and runs down the glass |
| Soufflé `souffle` (ftrap, dfield) | `sfl` | Floats with no end (`bl` 99), a size every 2 drops, up to a Pineapple (8). A dropped fruit that hits it: `sflX`, it falls and stops growing | Bits: steam as it grows, golden crumbs as it falls |
| Sourdough Starter `starter` (ftrap, sunf) | `str` | `strB`: a fruit a size smaller every 3 drops, 3 at most (`f.bud`). Its merge: +30 a bud | Bits: a blob of dough stretches off, flour |
| Devilled Eggs `eggs` (squash, holly) | `dev` | `devX`: the new fruit pops the smallest fruit between it and its match, then pulls it in. No match: the smallest it touches. The pop counts as a merge (v1.281) | Bits: small flames and paprika along the way |
| Apple Crumble `crumble` (scrump, term) | Crumble Apple `crum`, 1 in 10 | `crumX` 4 drops after landing: destroyed, up to 2 fruit under it grow a size | Bits: crumbs and steam fall on those two |
| Sleepy Hollow `hollow` (wisp, holly) | Headless `hdl` | `hdT` notes what it passes, `hdX` pops the smallest at the floor and it grows a size. Passed none: Thorny. Merged on the way: no pop | Rim: a headless rider, the horse rears |
| Venus Flytrap `flytrap` (ftrap, holly) | `fly` | `flyE` every 4 drops: eats the smallest fruit touching it, an Orange (5) at most, and grows, up to a Pineapple (8). Nothing in reach: it tries again next drop | Rim: a potted flytrap, its jaws open as it gets hungry, then snap |
| Confetti Cannon `confetti` (krose, sunf) | Party Popper `crk` | `podX`: the Cherry it drops is a Chameleon half the time (always before v1.286) | Rim: a cannon fires at each Cracker merge |
| New Year's Eve `nye` (glade, gtree) | Rocket `rkt`, every 6th | Goes off as it lands, each fruit it blows up is a merge, `nyG` lights every plain fruit left in reach | Rim: a board counts 6 to 1, then a firework |
| Monster Mash `mash` (monst, mutag) | none of its own | 1 in 8 Overripe, up to a Pineapple (8), every 10th a random variant. `mshV`: a fruit that grows by itself turns into one, unless it still has a variant | Rim: a laboratory table, lightning strikes |

## Batch 3 of the 64 ideas (v1.273, 29 Dec, built)

Five fusions whose fruit is two variants in one (doubles: `DVP`, `DVS`, 1 in 12 each, and both halves at 1 in 12), and five Uncommon charms that grow all run. Two rules of the user's go (29 Dec): a Bubble splits 3 times at most, and a Piñata's Cherries count for Loose Seeds. Scenes in `splash4.js`, looks of the fruit in `drawMix` (`draw.js`), icons in `tools/icons/draw/g6.py`. Numbers: `BALANCE.md` "Batch 3".

| Item | How it works in the code | Scene |
|---|---|---|
| Piñata `pinata`, fruit `pin` (Glass, Seedpod) | `glX` calls `pinX`: Cherries through `glQ`, 1 a size, 6 at most, each `f.sd`. Merged it drops one Cherry, as a Seedpod | Streamers, sweets and confetti fly out and fall |
| Bubble Bath `bubble`, `bub` (Balloon, Glass) | Floats 3 drops (`f.bl`), then `bubX`: two fruit a size smaller, `f.bbn` splits so far, plain after the 3rd. The two of one pop carry `f.nk` and do not merge with each other while they float | Small bubbles rise, foam climbs both walls |
| Nesting Dolls `dolls`, `doll` (Glass, Double Yolk) | A merge keeps the sizes in `m.dol`, `dolX` puts a Doll a size smaller beside it. Shattered, `glX` leaves one the same way. Pulls in a match through `ykQ` | The painted shell opens, its halves turn over and fall |
| Disco Ball `disco`, `mir` (Glass, Chameleon) | `glX`: two Chameleons a size smaller, and `f.dsc` on every fruit it touched: x2 on its next merge | Mirror tiles tumble, squares of light run up the jar, the lit fruit keep their lights |
| Pufferfish `puffer`, `pfr` (Balloon, Thorny) | Floats 5 drops, then `pufX`: the 3 smallest within 46 px of it, each through `thPp` and `bmM` (a merge). With none near it turns Thorny, falls and goes off where it lands | It swells each drop, its spikes fly out |
| Ghost Stories `stories` | +0.02 for each fruit a Ghost sinks through, once a Ghost (`gsT`) | Rim: a ghost with a torch by a campfire that burns taller |
| Growth Spurt `spurt` | +0.06 for each fruit that grows by itself (`spurt()`: Overripe, Compote, Fertile Ground) | Rim: a seedling at a door frame, a new pencil mark each time |
| Second Breakfast `second2` | +0.1 for each pulled merge of a Double Yolk after its first | Rim: a pan flips its egg, the stack beside it grows |
| Loose Seeds `loose` | +0.08 when a Cherry with `f.sd` merges | Rim: seeds hop into the packet, the heap grows |
| True Colours `colours` | +0.03, +0.04 or +0.06 by the Chameleon's colour (`chMd`; red was +0.12 and yellow +0.06, lowered by the user, 29 Dec) | Rim: a paint box, the brush paints a rainbow on its lid |

## The new items, first ten (v1.307, 2 Jan, built)

Ten tools. Their code is one block in `engine.js` (`NW` = what is running, `NWT`, `nwUse` after the tap, `nwTap` for a place or a swipe, `nwTk` each frame, `nwDrop` after each drop, `nwBz` = the end of the jar waits for it). `f.nwh` = a tool holds the fruit: it does not fall, merge or push. Scenes `splash10.js`, art `new-art.js`. Rules in a real jar: `node tools/bot/newtools.js`. Numbers: `BALANCE.md` "The new tools".

| Tool | How it works in the code | Scene |
|---|---|---|
| Kitchen Scales `scales2`, 8 charge | Two taps (`nwA`, then `NW.sc`). Two of one size are refused, the charge is kept | Rim: brass scales, a pan goes down |
| Skewer `skewer`, 9 | A swipe. The first 5 fruit on the line are packed along it round their middle, then neighbours merge one at a time from the start of the swipe (`nwSkT`), one combo | The stick goes in with the juice of the first fruit |
| Trapdoor `trapd`, 9 | `NW.td`, open from 0.4 to 1.4 s. Size 7 or smaller, 3 at most. They go to Next and the queue `fq` with their variant and gold, the old Next comes behind them | A hatch in the jar's own colours |
| Bowling Ball `bowl2`, 8 | `NW.bb` balls in hand, `NW.bo` the one rolling. Not a fruit: no drop used, it ends nothing. The 10th fruit hit fills every other tool | Gutter in the wall it leaves by. Rim: skittles |
| Burning Glass `sunglass`, 9 | Hold (`NW.su`). Spent at the first growth, so letting go before 1 second costs nothing. At 4 seconds `died(1)` | A lens, a beam, ash |
| Time Capsule `capsule`, 10 | `R.cap` = `{x,l,sp,g,p,b2,n}`, `n` drops left. Keeps its variant. Comes up through the floor and pushes what is there aside | The can, a flag with the drops left, earth |
| Snow Globe `globe`, 10 | `NW.gl`. The picture turns (`nwTu`), then every fruit's place is mirrored both ways and falls. After 4 drops and a second it turns back | A stand, snow |
| Freeze Frame `freeze2`, 10 | `NW.fz`. `nwHold` stops the physics and the clock. A tap puts the fruit there or in the nearest free place (`nwFp`) | Camera corners, a flash |
| Claw Machine `claw`, 8 | `NW.cl`. The fruit leaves the pile while it hangs (`airF` keeps it in saves), let go it counts as dropped but uses no drop. Size 8 and up slips after 2 seconds | Claw, rail and trolley, three sizes |
| U-Bend `ubend`, 8 | `NW.ub`, two mouths for 6 drops. Size 5 or smaller, keeps its speed | Two pipe ends. Rim: the pipe |

## Batch 2 of the 64 ideas (v1.272, 29 Dec, built)

Seven ideas of the user's and three that share their code (Northern Lights, Wrecking Ball, Lava Lamp). Coiled, Bridge and Static are fruit variants like the other eight and count everywhere, old awards included (the user, 29 Dec: two players only). Scenes in `splash3.js`, looks of the fruit in `drawVar` (`draw.js`), icons in `tools/icons/draw/g5.py`. Numbers: `BALANCE.md` "Batch 2".

| Item | How it works in the code | Scene |
|---|---|---|
| Corkscrew Willow `cwill`, Orchard | 1 in 10 `coil`. `vDrop` calls `coGo` on each drop once it has landed: `f.cs` 1 up, 3 hanging, 2 falling (`coTk`). v1.277 (the user, 30 Dec): 3 springs (`f.spn` left, a copper turn for each; Pogo Stick has no limit), none while a fruit sits on it (`coT`, the spring is kept), and a jump a third faster (`CSP`): a match dropped straight onto it meets it 5 to 16% of the jar under the line, the gold line is at 30%. It passes through the pile on the way up and stops under the line. `f.ctp` is its top, read by `chMood` | The fruit is wound in copper, the spring stretches, wood curls fall |
| Silver Birch `sbirch`, Orchard | 1 in 12 `bridge`, `f.bu` joins left. `brTk` looks for two matching fruit that touch it and pulls them together through `ykQ`, as the Double Yolk does. `f.bm` / `f.bs`: touching a Magnet or a Static fruit | Solid silver, made like the gold fruit (`silvSpr`; the user, 29 Dec: "like golden fruit but silver"), duller with each join. Red glints beside a Magnet, blue beside a Static fruit. Silver sparks run from one match to the other |
| Polarity `polar`, tool, 5 charge | `magnet` and `static` swap (`sp` and `sp2`). With neither in the jar the held fruit turns Static | Red and blue sparks off each one |
| Tether `tether`, tool, 5 charge | Two taps (`ttA`, then `ttS`). `thTk` shortens the string a drop at a time, follows `f.mz.nf` (what a merge made) and pulls two of a size in | A string that sags, tightens and snaps |
| Pogo Stick `pogo` | Coiled springs every drop, `f.pg` counts, x(1 + 0.25 a spring), 3 at most | Rim: a pogo stick hops |
| Jack-in-the-Box `jackbox` | `f.jk`, a Chameleon from the jump on, hangs 2 seconds (`f.hg`), pays by the top of its jump: always red | Rim: a jester chameleon springs out of his box |
| Power Line `power` | Every Bridge pulls (`brT`), Bridges that touch are one group | Rim: two poles, a transformer, somebody's sneakers on the wire |
| Northern Lights `aurora` | Every Chameleon, whatever made it, floats for 5 drops (`f.au`) and counts as the top of the pile | Curtains of light on the fruit, lights rise from its merge |
| Wrecking Ball `wreck` | Every 7th drop Heavy with 4 bounces (`f.wkb`), merges before it stops are `m.wk`, x2 | Rim: a crane swings its ball |
| Lava Lamp `lava` | Every Ghost, whatever made it, is a Lava Blob: `f.lvn` drops left, `f.lvu` on its way up | Rim: a lamp that glows |

A Chameleon's merge makes a Chameleon (the user, v1.181.1), so Jack and Northern Lights leave a plain one behind.

**Where a variant lives (for the next batches):** `engine.js`: `VSP` (sources), `VSPS` (the set: awards, Mutagen, Chimera), `SPC` colour, `vTick`, `trigger` (on landing), `vDrop` (once a drop), `ovl` (over the line), `chMood`, the merge push (`sps`), `bPop` and `nxS` for doubles. `draw.js`: `VLOOK` and the look from line 214. `fx.js`: `VORD` (line 8689). `rogue.js`: `CH`, `TL`, awards `vd.<variant>`. `rogue-ui.js`: `ANIM`, `BBF`. A tool: `TL`, `use()` and `okTg` in `engine.js`. The helpers of batch 2 are above `vFx` in `engine.js` (`coGo`, `coTk`, `brTk`, `brGo`, `thTk`, `vNew`, `flo`), its events `vcoil` `vtop` `vbridge` `polar` `tether` `tsnap` `lavup` `wreck`, its scene state `vnew`. A double (two variants in one fruit): `DVS`, `DVP`, `DVK`, `DVF` at the top of `engine.js`. Test sideways at density 2: at 1 the line is off the screen.

## Batch 1 of the 64 ideas (v1.271, 29 Dec, built)

The eight fusions of list 1 below, and Helium and Full Punnet from the Ideas tab. Scenes in `splash2.js`, icons in `tools/icons/draw/g4.py`. Numbers: `BALANCE.md` "Batch 1".

| Item | How it works in the code | Scene |
|---|---|---|
| Recess `recess` | Nursery and Pip Squeak in one (`c.ncs`). A merge that makes a Strawberry pulls size 1 and 2 in and pushes the rest off | Rim: the school bell in its frame rings |
| Belfry `belfry` | Keeps both halves. Every 6th drop's Ghost is the bat's own visit, so the Ghost Bat's skill tree works on it. A Ghost merge makes a Ghost | Rim: a bell tower, its bell swings and three bats fly round the roof and home. The Ghost Bat and its lamp-post stay too, it is a pet |
| China Shop `china` | `glX` calls itself for every Glass touching. +0.2 Mult a Glass, for the run | Rim: a bull butts a pile of plates, they fly up and land back |
| Prickly Pear `ppear` | `thX` puts the popped fruit in Windfall's queue (`wfQ`), a size up, never above 5, 3 at most | Rim: a prickly pear in a pot, its buds open |
| Balloon Festival `bfest` | Balloons steer to their size, `c.hi` ×2.5 | Three hot air balloons rise (`hit`) |
| Maple Syrup `syrup` | `f.syr` on every 6th fruit (Sticky), fruit that touch it hang on (`f.syo`, `syOn`, `sySt`) until it merges | Rim: a jug pours over pancakes |
| Trigger Finger `trigger` | Both halves' cooldowns, no wait after a merge | Rim: a popgun on a stand fires its cork on a string |
| Day Off `dayoff` | `RG.skip`: both tickets, `v` +0.2, `xd` = 3 drops for the next jar only | Rim, at the start of the jar: a deckchair and a kite |
| Helium `helium` | Balloons get 10 drops, +10 points for each one floated | Rim: a gas bottle blows up its balloon |
| Full Punnet `punnet` | 1 in 4 (`ro.luck`) small drops skip `dl--`. Does nothing on the Clockwork Jar | A punnet fills |

## New fusions, list 1 (29 Dec, all built in v1.271)

The first is the user's own pair from the Fusions tab (`fz_my810nve`, ability left to Claude). Numbers are first guesses, not measured. A fusion's size follows the user's power sketch (C+C weakest). Uses items that had no fusion, the Common variant sources first.

| Name | From | What it does | Scene |
|---|---|---|---|
| Recess | Pip Squeak + Nursery (C+U) | +0.25 Mult for every Cherry and Strawberry in the jar. Two Cherries or two Strawberries merging get ×2 Mult. A merge that makes a Strawberry pulls nearby Cherries and Strawberries in and pushes bigger fruit away. | A school bell rings, small fruit run in |
| Belfry | Will-o'-Wisp + Ghost Bat (C+U) | A pet. 1 in 14 fruit is a Ghost, and every 6 drops the bat makes another. Ghost merges get ×1.75 Mult and make a Ghost, which sinks on to its next match. | A bell tower, bats leave with each Ghost |
| China Shop | Sugar Glass Pear + Demolition (C+C) | 1 in 10 fruit is Glass. When one shatters, every Glass touching it shatters too. Each gives +0.2 Mult for the rest of the jar. | A bull among shelves of plates |
| Prickly Pear | Holly Bush + Windfall (C+C) | 1 in 10 fruit is Thorny. The fruit it pops comes back after Next, one size bigger, up to an Orange (5). | A cactus that flowers with each pop |
| Balloon Festival | Dandelion Field + Balcony (C+C) | 1 in 10 fruit is a Balloon. Balloons drift to a fruit of their size near the top. Merges above the gold line get ×2.5 Mult. | Hot air balloons rise with each merge up there |
| Maple Syrup | Maple Tap + Sugar Maple (C+C) | Every 6th fruit is covered in syrup: it stays where it lands, and fruit that touch it stick to it. Its merge scores +40 points, +20 for each fruit stuck to it, and lets them go. Reuses the Mealybugs' sticking (the user, 28 Dec). | Syrup poured over a pancake stack |
| Trigger Finger | Rapid Fire + Quick Hands (C+C) | You can drop again 0.3 seconds after a drop, and at once after a merge. Drop 3 fruit within 2 seconds: +0.4 Mult for the rest of the jar. | A cherry popgun that smokes |
| Day Off | Truant's Note + Hall Pass (U+R) | When you skip a jar you take both tickets, it gains ×0.2 Mult, and your next jar has 3 more drops. | A deckchair and a kite |

To check while building: Recess empties the jar it counts; Trigger Finger on the Clockwork Jar; Belfry with Séance (both change where a Ghost merges).

## Variants, the user's notebook (2 pages, given 29 Dec, nothing built)

Their words, spelling kept close:

- Balloon and Thorny need a buff. Variant Orchard charms only make up 23% of all Orchard charms (checked: 18 of 76, fusions left out).
- Glass buffs: charms, gains +/x for each Glass fruit smashed throughout the run.
- Balloon: Balloons merged in the top 1/3 of the jar give this charm x/+ for the rest of this run. Two Balloons that merge get x.
- New variants. **Boxed**, comes out as a square. **Static**, a tool/charm reversing the polarity of the magnetic tool. **Bridge**, two matching fruit either side can join if connected by a Bridge fruit (silver), if touching a Magnet it gains Magnet, if touching Magnet and Static it gains Static. **Tethered** fruit connected by string (tool). **Coiled** fruit springs up in the air next drop (helps for playing the line, can dual up with Chameleon).

How each could work, with our first numbers and the open questions, is in `tools/icons/page/ideas.json` (the Ideas tab). New charms are fine by the user (29 Dec). **Boxed is dropped (the user, 29 Dec: too big a change, no real upside).** A Chameleon pays by the height of the pile (`chMd`), so a sprung fruit has to count towards it for the two to work together.

## Ideas, round 2 (29 Dec, on the Ideas tab, nothing built)

The user passed all 16 of round 1 (`tools/icons/ideas-go.json`), then asked for "a lot more charms and orchard/orchard fusions that start merging the orchard variants that can", more creative, with Balatro's jokers as a source, and more snowballing items. The 52 are in `tools/icons/page/ideas.json`: 14 double variants, 7 other Orchard pairs, 10 charms for the variants, 8 snowballing charms, 13 that bend a rule.

- Double variants in the code: The Splice reads `DVL`, every double a variant is in (v1.279). Spectral Orchard still reads `DVK`, one each.
- Left out on purpose: jokers that melt away (perishables are on hold), and anything a charm of ours already does (Snowball, Truant's Note, Gobbler, Sweet Spot, Rabbit's Foot, Full House).
- All the numbers are first guesses, sized for a run of about 24 jars. Run the bot on each before release.
