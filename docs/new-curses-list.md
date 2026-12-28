# The newer boss curses (v1.257, reworked and finished in v1.258, contracts in v1.259, 28 Dec)

The user's 16 names, 5 extra (all 21 kept by the user, 28 Dec) and the 7 ideas they ticked. On main since v1.259. Every boss brings two curses: one on your drops from the start (left twig), one on your Orchard from phase 2 (right twig). To try one: `?dev`, Curses, then start a boss jar.

"Cost" is what the curse took off a plain bot's score on 24 seeded boss jars, give or take 3 or 4 points. The bot matches fruit and nothing more: it never plans, never pays the Toll, never avoids the water. The old ones on the same jars: Blight -12%, Worms -10%, Overgrowth -9%, Frost 0%, Pest and Sour Graft -8%.

## On your drops

| Curse | Rule | Cost | How to beat it, or use it |
|---|---|---|---|
| Aphids | Every 5th fruit comes Sticky and one size smaller | -12% | Sweet Tooth and Flying Fox pay for Sticky merges |
| Ants | Every 6 drops they carry off one fruit of the smallest pair in your jar | -6% | Merge your pairs before the 6th drop, or leave a pair of Cherries as bait |
| Spider Mites | Every 4th fruit comes Brittle | -1% | Drop it on its match at once. Compost and Ashes gain when it crumbles |
| Slugs and Snails | A slug crawls over your fruit. Every 3 drops it slimes the top of one: nothing merges on the slimy side until the fruit turns | -8% | Bring the match in from the side, or knock the fruit round |
| Mealybugs | Every 5th drop is wrapped in sticky wool for 3 drops: it can not merge, and what lands on it sticks | -9% | Use it as a shelf for a fruit you want held |
| Scale | Every 8th drop has a hard shell, cracked by a merge next to it | -13% | Drop it beside a pair that is about to merge |
| Citrus Leafminers | Every Lemon and Orange is Sugar Glass: it shatters into two fruit 2 sizes smaller if it lands on a bigger fruit, or one falls on it | -1% | Land it on the floor or on small fruit. Kintsugi turns the pieces gold |
| Earwigs | Every 12th drop is spiky: it pops the first fruit it touches, stays, and pops whatever you drop on it | -14% | Pick what you can spare, then roll the match into it |
| Queensland Fruit Fly | Every 6th drop is stung, mouldy after 5 drops if not merged | -4% | Merge it in time. Fondue and Blue Cheese want the mould |
| Codling Moth | Every 6 drops a grub falls into your biggest fruit: its next merge comes out one size smaller | -4% | Spend the grub on a cheap merge first |
| Goblin Swap | Every 6 drops a goblin swaps the fruit in your hand with one from your jar | 0% | Count to 6 and plan two spots |
| Cuckoo | Every 7th drop is an egg that hatches into a random size, 1 to 6 | -1% | Drop it where any size does |
| Gall Wasp | Every 6th drop has a lump: when it merges, a small rock falls out | -3% | Gargoyle, Zen Garden, Geode and Pebble Polish want the rocks |
| Locusts (new) | Every drop without a merge brings a locust. At 4 they eat your 3 smallest fruit | -9% | Merge the fruit one sits on to squash it |
| Hermit Crab (new) | Every 8 drops a crab moves into a fruit and walks it one spot sideways after every drop. It only merges if you drop its match right on it | -9% | Aim one spot ahead of it |
| Magpie's Debt (new) | A magpie lends you 5 coins. Clear the jar with at least 6 drops left or it takes back 10 | coins only | Free coins for a fast build |
| Fruit Bat Colony (new) | Bats hide the top quarter of the jar until a combo of 4 | sight only | Keep the pile low, or set up a combo of 4 early |

## On your Orchard

| Curse | Rule | Cost | How to beat it, or use it |
|---|---|---|---|
| Root Rot | Every 4 drops your leftmost working item switches off | -7% | End phase 2 fast, or keep the best item last |
| Waterlogged | Your Orchard only works on half of your fruit | -1% | Lean on charms |
| Underwatered | Your Orchard is asleep, 3 merges in one combo wake it for 4 drops | -1% | Combo builds keep it awake |
| Overwatered | Your items give their fruit twice as often, but every 3rd fruit is Heavy. Half the floor is flooded, and more every 3 drops: a merge in the water scores half | -10% | Build on the dry side |
| Crown Rot | Your rarest item works backwards | -2% | Two items of the same kind |
| Mineral Imbalance | Your highest seed level trades places with the size above it | -5% | Merge the bigger size for a while |
| Cross-Pollination | Every special fruit comes as a different one, at random | not measured | Specimen Board loves it |
| Goblin Toll | Every item is switched off. Tap one to pay for it: 2 coins at depths 1 and 2, then 3, 4, and 5 at depths 7 and 8. You can go into debt | -5% unpaid | Pay for the one the build needs |
| Goblin Bookie (new) | He bets you can not make one fruit twice in 10 drops. He waits until the jar has 3 fruit. Win and your Orchard works twice as often, lose and it switches off | -5% (won 9 of 24) | It is always a size you hold half of. Drop everything and make it |
| Pruning Goblin (new) | Every 5 drops he shuffles your Orchard. Only the first half works | -4% | Few items, all good |

## Two that go together (Ripeness 7 and 8)

A boss whose drop curse is one of these brings the other too. Ripeness 7 and 8 only.

| Pair | Cost | Why |
|---|---|---|
| Aphids and Ants | -22% | The aphids fill the jar with small fruit, the ants take the pairs. They never take a Sticky one |
| Mealybugs and Scale | -18% | Two kinds of fruit that will not merge yet |
| Fruit Fly and Codling Moth | -8% | Merge the stung one in time, but not into the grub |
| Spider Mites and Leafminers | -3% | Brittle and Sugar Glass: a person feels it more than the bot |
| Magpie's Debt and Cuckoo | about 0% | The two nest robbers: a loan to beat with eggs in the way |
| Slugs and Hermit Crab | -2% | Drop on the crab, but not on the slime |

## To know when judging

- Goblin Swap, Cuckoo, Leafminers and the bats cost a person more than the numbers say.
- Debt: only the Toll and the Magpie can cause it. In debt you can not buy, earn no interest, and pay it off with what you earn next.
- The ladybird's Aphid Patrol skill cleans wool, shells, stings, grubs, locusts and crabs too.
- Not made yet: sounds (the user composes).

## As contracts (v1.259)

**Pay changed in v1.262**, on about 300 jars each (`BALANCE.md` "Difficulty curve, curses and contracts"): Overwatered 5 coins, Aphids 4, Cuckoo and Gall Wasp 3, Cross-Pollination 3 coins in place of the seed level. The table below is the pay of v1.259.

On jars 1 and 2, for the whole jar. An Orchard curse only comes with 2 Orchard items or more. Cost: score lost by the plain bot with a strong Orchard, 24 seeds.

| Pay | Contracts, with the cost |
|---|---|
| 2 coins | Magpie's Debt (coins only) |
| 3 coins | Ants -5%, Goblin Swap -5%, Fruit Fly -3%, Fruit Bats (sight only), Codling Moth +3%, Overwatered +4%, Goblin Bookie +11% (won 16 of 24), Mineral Imbalance +15% |
| 4 coins | Cuckoo -11%, Leafminers -10%, Gall Wasp -8%, Mealybugs -8%, Spider Mites -7%, Locusts -6% |
| 5 coins | Aphids -16% |
| A seed level | Earwigs -12%, Slugs -12%, Hermit Crab -11%, Cross-Pollination -10% |
| A wooden crate | Goblin Toll -38% unpaid, Scale -18% |
| 2 coins and 1 for each Orchard item, 8 at most | Crown Rot -34%, Root Rot -33%, Underwatered -26%, Pruning Goblin -25%, Waterlogged -23% |

A plus means the curse can be turned to your side with the right Orchard. For comparison: Worms -23%, Blight -11%, Bramble 0%.
