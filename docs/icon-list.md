# Icon list for the 24x24 redraw (25 Dec 2026, v1.217)

All 558 grids in `PXD` (`icons.js`), each listed once, in the order to draw them. The rules are in `docs/icon-style.md`. Made by script from the game's own tables. Do not show recipes to players: this file is for drawing only.

Some grids are shared, so the drawing has to suit every name: `bribe` (Bribe, Detour); `dice` (Loaded Dice, Free Rolls); `fog` (The Fog, Blindfold); `sticky` (The Syrup, Sticky Fingers); `lock` (The Padlock, Hands Off); `mirror` (The Mirror, Looking Glass); `clock` (The Clock, Rush Job); `rock` (The Quarry, Rubble); `prune` (The Pruner, Big Game); `lid` (The Lid, Low Ceiling); `crate_gold` (Gold crate, Bigger Haul).

## Batch 1: the test (12)

Stop after these and show the user. Nothing else is drawn until they say yes.

| grid | name | rarity | what it does |
|---|---|---|---|
| `juicer` | Juicer | Common | +1 Mult. |
| `honey` | Honey Pot | Common | Every merge scores +8 points. |
| `chain` | Chain Reaction | Common | In a combo (merges less than 1 second apart), the 2nd merge gets +0.5 Mult, the 3rd +1, and so on (up to +4). |
| `magpie` | Magpie | Uncommon | A pet. +0.75 Mult for every gold fruit in the jar. Every 9 drops it flies off and brings back something shiny: a fruit of size 3 or less turns gold. |
| `kintsugi` | Kintsugi | Rare | Glass shatters under any fruit that lands on it. Its two halves turn gold and join back into one gold fruit. That counts as a merge. |
| `corch` | Cherry Orchard | Common | Cherries (1) drop twice as often. |
| `shears` | Shears |  | Tap a fruit of size 2 or bigger. It shrinks one size. |
| `midas` | Midas |  | Tap a fruit. It turns gold. When it merges it scores ×2 and pays 2 coins. |
| `cbomb` | Cherry Bomb |  | The fruit you are holding becomes a Boom fruit. |
| `sauce` | Hot Sauce |  | +0.25 Mult for the rest of the run. |
| `volcano` | Volcano | Fusion I | Every 5th drop is a Boom fruit. Every fruit it blows up counts as a merge and scores 40 more points. Gains +0.1 Mult every time a fruit is destroyed (removed without merging). |
| `phoenix` | Phoenix | Legendary | Takes no charm slot. If the pile overflows, the top half of the jar is cleared instead, once in every jar: each fruit cleared scores twice its size's base points and Phoenix gains ×0.5 Mult. Starts at ×1. |

## Batch 2: the bag items in the game now (4), and Spanna's junk (5, 28 Dec)

The new bag items have no grid yet: their names, scenes and ids are in `docs/shop-bag-plan.md` parts 3 and 4. Same batch.

| grid | name | rarity | what it does |
|---|---|---|---|
| `us_pick` | Picker's Choice | Uncommon | In the shop, choose which crate it sells: charms, tools or seeds. |
| `us_rst` | Early Restock | Uncommon | In the shop, the crate shelf holds all 3 crates, at 20% off. |
| `us_void` | Voided Voucher | Common | Void one item in the shop or a crate. It never turns up again this run, and a new item takes its place. |
| `us_skv` | Skip Voucher | Common | When you skip a jar, take the scribbled ticket instead of the first. |
| `us_thong` | Single Thong | Common | Junk from Spanna. Just the one. It does nothing. |
| `us_tin` | Empty Pie Tin | Common | Junk from Spanna. The pie is long gone. It does nothing. |
| `us_stub` | Stubby Holder | Common | Junk from Spanna. Keeps nothing cold. It does nothing. |
| `us_fork` | Bent Fork | Common | Junk from Spanna. It was like that. It does nothing. |
| `us_sock` | Footy Sock | Common | Junk from Spanna. With a hole for the big toe. It does nothing. |

## Batch 3: charms (219)

| grid | name | rarity | what it does |
|---|---|---|---|
| `bull` | Bullseye | Common | A dropped fruit that merges before it touches anything else gets ×2 Mult. |
| `early` | Early Bird | Common | ×2 Mult for your first 6 drops of each jar. |
| `clutch` | Photo Finish | Common | ×2.5 Mult for your last 5 drops of each jar. |
| `lucky` | Lucky Clover | Common | 1 in 4 merges get ×3 Mult. |
| `scratch` | Scratch Card | Common | 1 in 6 merges pays 1 coin. |
| `piggy` | Piggy Bank | Common | +3 coins every time you clear a jar. |
| `bag` | Big Basket | Common | +3 drops in every jar. |
| `juggle` | Juggler | Common | When you use a tool, your other tools each gain 1 charge. A tool can only do this once per drop. |
| `spark` | Spark Plug | Common | Every tool starts each jar fully charged. |
| `coupon` | Coupon | Common | Everything in the shop costs 1 coin less. |
| `heavy` | Heavyweight | Uncommon | Merges that make a size 6 fruit or bigger get ×2.5 Mult. On the Seesaw Jar, size 6 fruit and bigger weigh double. |
| `crumbs` | Crumbs | Uncommon | Every merge that makes a size 4 fruit or smaller adds +2 points to every merge for the rest of the jar. |
| `hot` | Hot Streak | Uncommon | +0.15 Mult for every merge you have made this jar. |
| `vintage` | Vintage | Uncommon | Gains +0.08 Mult every time you clear a jar. |
| `tnote` | Truant's Note | Uncommon | Gains ×0.12 Mult every time you skip a jar. Starts at ×1. |
| `hpass` | Hall Pass | Rare | When you skip a jar, you take both tickets. |
| `hoard` | Hoarder | Uncommon | +0.15 Mult for every fruit in the jar. |
| `tidy` | Clean Plate | Uncommon | ×2 Mult while the jar holds 6 fruit or fewer. |
| `wallet` | Fat Wallet | Uncommon | +0.1 Mult for every coin you hold (up to +4). |
| `bomb` | Fireworks | Uncommon | Every 6th drop is a Boom fruit. Every fruit it blows up counts as a merge. |
| `cat` | Pet Caterpillar | Uncommon | Every 5 drops it eats a small fruit (size 3 or less) for 45 points. |
| `compost` | Compost | Uncommon | Gains +0.05 Mult every time a fruit is destroyed (removed without merging: Boom, pets, Sieve, Harvest, Scrub, Safety Net). |
| `show` | Showman | Uncommon | The first time you use each tool in a jar gives +1 Mult until the jar ends. |
| `drive` | Overdrive | Uncommon | +0.3 Mult for every tool use this jar. |
| `crowd` | Crowd Pleaser | Uncommon | Every tool use scores 25 points. |
| `encore` | Encore | Uncommon | After you use a tool, your next merge gets ×3 Mult. |
| `battery` | Battery | Uncommon | Tools gain double charge. |
| `shoe` | Horseshoe | Uncommon | Every "1 in" chance on your items happens twice as often: 1 in 4 becomes 1 in 2. |
| `metro` | Metronome | Uncommon | Combos stay alive for 2.5 seconds instead of 1. |
| `net` | Safety Net | Uncommon | If the pile overflows, the top half of the jar is cleared instead. Works once. |
| `bank` | Savings Account | Uncommon | Interest can pay up to 8 coins per jar instead of 4. |
| `gold` | Golden Touch | Uncommon | Earn 1 coin whenever you make a size 6 fruit or bigger. |
| `dynamo` | Dynamo | Rare | Every drop gives each tool 1 charge. |
| `snake` | Snake Eyes | Common | 1 in 6 merges get ×4 Mult. |
| `gbat` | Ghost Bat | Uncommon | A pet. Every 6 drops a ghost bat haunts your next fruit: it drops as a Ghost. Ghost and Glow merges get ×1.75 Mult. |
| `ffox` | Flying Fox | Uncommon | A pet. Every 6 drops a flying fox licks your next fruit: it drops Sticky. Sticky merges get ×2 Mult. |
| `bpos` | Brushtail Possum | Uncommon | A pet. Every 7 drops a brushtail possum carries a fruit of size 5 or bigger to its twin and they merge, with ×1.5 Mult. |
| `rpos` | Ringtail Possum | Uncommon | A pet. Every 6 drops a ringtail possum carries a fruit of size 4 or less to its twin and they merge, for +30 points. |
| `ckt` | Cockatoo | Uncommon | A pet. Every 6 drops a cockatoo bites a fruit of size 6 or less down one size, for 40 points. |
| `lori` | Rainbow Lorikeet | Common | A pet. You can hold up to 5. +1 Mult for each. Every 7 drops each lorikeet turns a fruit of size 3 or less into a Wildcard. |
| `falc` | Peregrine Falcon | Rare | A pet. Every 5 drops it gets a dive, up to 3. When a fruit you drop would land on its twin, the falcon carries it straight down and the merge gets ×3 Mult. |
| `curr` | Currawong | Uncommon | A pet. Every 8 drops a currawong calls, and your last merge scores again. |
| `whip` | Whipbird | Uncommon | A pet. Every 7 drops a whipbird cracks its call: every fruit hops, and merges in the next 2 seconds get ×2 Mult. |
| `bmin` | Bell Miner | Common | A pet. Each jar it picks a favourite fruit size. Every merge that makes that size rings: +0.4 Mult for the rest of the jar. |
| `qok` | Quokka | Uncommon | A pet. A quokka wanders the floor of the jar. Merges in its third of the jar get ×1.5 Mult. |
| `flock` | Flock | Uncommon | When a bird acts, every fruit of size 2 or less hops towards its nearest twin. Each bird you hold raises that by 1 size, up to size 6. |
| `bbath` | Birdbath | Uncommon | Your birds come 1 drop sooner. |
| `swoop` | Swoop | Uncommon | When a bird acts, your next merge gets ×2 Mult. |
| `ash` | Ashes | Uncommon | Every fruit that is destroyed (removed without merging) scores 15 points. |
| `crit` | Sweet Spot | Rare | Every 5th merge of a jar gets ×5 Mult. |
| `abacus` | Abacus | Rare | +0.2 Mult for every seed level you hold. |
| `crew` | Full House | Rare | ×2 Mult while every charm slot is filled. |
| `garg` | Gargoyle | Uncommon | Rocks never count as over the line. +0.5 Mult for every rock in the jar. |
| `wire` | High Wire | Rare | ×3 Mult while the pile reaches the gold line near the top of the jar. |
| `limbo` | Limbo | Rare | ×3 Mult. The line sits lower, by 25% of the jar. |
| `ribbon` | Blue Ribbon | Rare | Starts at ×1 Mult, +0.2 for every charm you own, this one included (5 charms: ×2). |
| `snow` | Snowball | Rare | Gains ×0.04 Mult every time you clear a jar with 5 or more drops left. Starts at ×1. |
| `oak` | Old Oak | Rare | Gains ×0.06 Mult every time you make a size 7 fruit or bigger. Starts at ×1. |
| `fever` | Melon Fever | Rare | Gains +1.5 Mult every time you make a size 8 fruit or bigger. |
| `fry` | Small Fry | Common | Merges that make a size 4 fruit or smaller get ×2 Mult. |
| `pip` | Pip Collector | Uncommon | Gains +0.03 Mult every time you make a size 3 fruit or smaller. |
| `bite` | Bite Size | Uncommon | Fruit you drop are never bigger than size 3. Every merge scores +4 points. |
| `gard` | Gardener | Common | Every boss you beat (mini bosses too) gives +1 level to the seed of a random fruit size. |
| `packet` | Seed Packet | Common | Seeds cost 1 coin less. |
| `sprout` | Sprout | Uncommon | The first time you make each fruit size in a jar, that merge gets its seed bonus twice. |
| `leaf` | Gold Leaf | Common | The first fruit you drop in each jar is gold. |
| `alch` | Alchemy | Uncommon | 1 in 3 times a gold fruit merges, the fruit it makes is gold too. |
| `wall` | Wallflower | Common | Merges touching a wall score +20 points. |
| `low` | Low Tide | Uncommon | Merges in the bottom third of the jar get ×2 Mult. |
| `bee` | Busy Bee | Uncommon | Every 4 drops a bee pollinates a fruit (up to 3 at a time). A pollinated fruit scores ×3 when it merges. Your pets leave pollinated fruit alone. |
| `mole` | Mole | Uncommon | Every 6 drops a mole eats a fruit on the floor (size 4 or less) for 40 points. |
| `hog` | Hedgehog | Uncommon | Every 7 drops a hedgehog climbs the pile and eats the highest fruit (size 6 or less) for 40 points. It also comes when the pile reaches the gold line, at most once every 3 drops. |
| `lady` | Ladybird | Common | A ladybird rides one fruit. When that fruit merges, the merge scores ×2 and she moves to the new fruit. |
| `bowl` | Pet Bowl | Common | +0.3 Mult for every fruit your pets have eaten this jar. |
| `treats` | Pet Treats | Common | Every fruit your pets eat scores 30 more points. |
| `chrys` | Chrysalis | Uncommon | Every 4th fruit your caterpillar eats, it turns into a butterfly: +0.5 Mult for the rest of the run. |
| `appetite` | Big Appetite | Uncommon | Your pets can eat bigger fruit: the caterpillar and mole up to size 5, the hedgehog up to size 7. Eating a size 4 or bigger fruit scores 3 times as much. |
| `collar` | Pet Collar | Common | Your pets gain levels twice as fast. |
| `dbag` | Doggy Bag | Common | +0.1 Mult for every fruit your pets have eaten this jar. |
| `pcount` | Pollen Count | Common | +0.5 Mult for every pollinated fruit in the jar. |
| `truffle` | Truffle Hunt | Common | Every fruit your Mole eats pays 1 coin. |
| `wfed` | Well Fed | Uncommon | Once your pets have eaten 3 fruit in a jar, ×2 Mult for the rest of the jar. |
| `pack` | Pack Leader | Uncommon | Starts at ×1 Mult, +0.25 for every pet you hold. |
| `xpol` | Cross-Pollination | Uncommon | The first pollinated merge of each jar gives the seed of the size it makes +1 level. |
| `shortf` | Short Fuse | Common | Boom fruit go off the moment they land. Every fruit they hit gives +0.2 Mult for the rest of the jar. |
| `shrap` | Shrapnel | Common | Boom blasts reach 50% further and hit up to 5 fruit instead of 3. |
| `demo` | Demolition | Common | Every merge scores +3 points for every fruit destroyed (removed without merging) this jar. |
| `zbomb` | Zest Bomb | Uncommon | Boom fruit only hit Citrus (Lemons and Oranges), up to 3 anywhere in the blast. Every Citrus destroyed gives +0.3 Mult for the rest of the jar. |
| `bbomb` | Bloom Bomb | Uncommon | Boom fruit grow the fruit they hit one size instead of destroying them, then turn into a Wildcard. |
| `cblast` | Chain Blast | Uncommon | 1 in 2 fruit destroyed by a Boom explode too, and can set off more, up to 3 in a row. |
| `joker` | Joker Seed | Uncommon | Every 10th fruit is a Wildcard: it merges with a fruit of any size and makes one size up from the bigger of the two. Wildcard merges score half. |
| `wcard` | Wild Card | Common | Wildcard merges score full points instead of half. |
| `masq` | Masquerade | Uncommon | A merge with a Wildcard counts as every family, for family charms. |
| `csq` | Citrus Squeeze | Common | Citrus merges (two Lemons or two Oranges) give every tool +1 charge. |
| `tpunch` | Tropical Punch | Common | Two Pineapples (8) merging pay 3 coins. |
| `bbowl` | Berry Bowl | Common | Berry merges (two Strawberries or two Grapes) in a combo score +20 points. |
| `fsalad` | Fruit Salad | Uncommon | In a combo (merges less than 1 second apart), the merge that brings it to 3 different families gets ×3 Mult. |
| `orch` | Orchardist | Uncommon | +0.5 Mult for every Orchard item you hold. |
| `bcheese` | Blue Cheese | Uncommon | Mouldy fruit can merge with each other, and those merges get ×2 Mult. |
| `isculpt` | Ice Sculptor | Uncommon | A fruit that has been frozen gets ×2 Mult on its next merge. |
| `stooth` | Sweet Tooth | Common | Sticky fruit score +20 points when they merge. |
| `psq` | Pip Squeak | Common | Every merge that makes a Strawberry (2) pushes the fruit around it apart a little. |
| `gberry` | Golden Berry | Common | 1 in 8 merges that make a Strawberry (2) make it gold. |
| `kindl` | Kindling | Uncommon | Merges that make a Strawberry (2) or Grape (3) give every tool +1 charge, once per drop. |
| `nurs` | Nursery | Uncommon | +0.25 Mult for every Cherry and Strawberry in the jar. Two Cherries merging get ×2 Mult. |
| `bbrk` | Big Break | Common | The first merge of each jar that makes a size 7 fruit or bigger gets ×3 Mult. |
| `ball` | Ballast | Common | Apples (6) and bigger fall 30% faster and push other fruit harder. |
| `sky` | Skyline | Uncommon | Starts at ×1 Mult, +0.25 for every different size from 6 up in the jar. |
| `lslide` | Landslide | Uncommon | Making a size 8 fruit or bigger settles the pile (a free Rumble) and gives +2 Mult for the rest of the jar. |
| `fin` | Finisher | Common | When a combo of 2 or more merges ends, it scores +25 points for every merge in it. |
| `rfire` | Rapid Fire | Common | Drop 3 fruit within 2 seconds: +0.3 Mult for the rest of the jar. |
| `dom` | Domino | Uncommon | The 4th merge of a combo gives 1 drop back. |
| `droll` | Drumroll | Uncommon | The 3rd merge of every combo gives +0.2 Mult for the rest of the jar. |
| `pdirt` | Pay Dirt | Common | The first gold merge of each jar pays 3 more coins. |
| `gplate` | Gold Plating | Uncommon | Gold fruit never count as over the line. |
| `gstd` | Gold Standard | Uncommon | +0.1 Mult for every coin gold fruit have paid you this run (up to +5). |
| `cbin` | Compost Bin | Common | In the shop, seeds cost 1 coin less for every fruit destroyed (removed without merging) in the jar you just played, up to 3 less. |
| `hmoon` | Harvest Moon | Uncommon | In each jar, the first merge that makes a size with a seed of level 3 or higher gets ×3 Mult. |
| `sbank` | Seed Bank | Uncommon | Seed prices stop rising once a seed reaches level 3. |
| `jstart` | Jump Start | Common | The first merge of each jar gives every tool +2 charge. |
| `tremor` | Tremor | Common | Using Shake or Rumble gives your other tools +1 charge. |
| `recyc` | Recycler | Uncommon | Every 4th tool use in a jar is free: the tool keeps its charge. |
| `tsmith` | Toolsmith | Uncommon | Tools you aim at a fruit (Ripen, Twin, Midas, Anchor, Lead Weight, Shears, Petrify...) need 2 less charge, never less than 2. |
| `fshow` | Floor Show | Common | Merges touching the floor score +15 points. |
| `balc` | Balcony | Common | Merges above the gold line near the top of the jar score +40 points. |
| `ppol` | Pebble Polish | Common | Every rock touching a merge adds +15 points to it. |
| `cstage` | Centre Stage | Uncommon | Merges in the middle third of the jar get ×2 Mult. |
| `geode` | Geode | Uncommon | A rock touched by 3 merges cracks open into a gold fruit of its size. |
| `tjar` | Tip Jar | Common | Every 10th merge of a jar pays 1 coin. |
| `lchange` | Loose Change | Common | Selling a charm gives 2 more coins. |
| `cint` | Compound Interest | Uncommon | +0.05 Mult for every coin of interest you have earned this run (up to +5). |
| `dnoth` | Double or Nothing | Uncommon | Every merge has a 1 in 2 chance of ×2 Mult. Otherwise it gets ×0.75. |
| `lob` | Lob | Common | Slingshot throws are 30% faster. |
| `horn` | Cornucopia | Legendary | ×1.5 Mult. Every merge that makes an Orange (5) or bigger gives 1 drop back. |
| `heir` | Heirloom | Legendary | Gains ×0.1 Mult every time you clear a jar. Starts at ×1.25. |
| `stow` | Stowaway | Legendary | Takes no charm slot. ×1.75 Mult. +1 Orchard slot. The charm furthest right, other than this one, counts twice for points and Mult. |
| `flag` | White Flag | Legendary | Bosses never reach phase 2 and bring no curses. Boss targets are 10% lower. Gains ×0.08 Mult for every boss you beat (mini bosses too). Starts at ×1. |
| `grain` | Golden Rain | Legendary | Active (tap it in a jar, then Use; 10 charge, 1 per merge): every fruit in the jar turns gold. Each scores ×3 and pays 4 coins when it merges. |
| `nova` | Supernova | Legendary | Active (tap it in a jar, then Use; 8 charge, 1 per merge): every fruit with a partner of its size merges with it at once, all sizes, and those merges score ×10. |
| `lime` | Limelight | Legendary | Active (tap it in a jar, then Use; 10 charge, 1 per merge): your next 8 merges score ×4. |
| `passer` | Passerby | Legendary | Active (tap it in a jar, then Use; 6 charge, 1 per merge): a Russian Blue cat carries your next 6 fruit through the jar and sets each one down on a fruit of its size. If there is none of its size, it ripens the fruit up to the nearest bigger size in the jar and sets it on that. Those drops are free. Takes no charm slot. |
| `trick` | Trick Shot | Uncommon | A thrown fruit that bounces off a wall and merges before touching anything else gets ×3 Mult. |
| `ricochet` | Ricochet | Common | +0.2 Mult for every wall bounce of a thrown fruit this jar, up to +3. |
| `curve` | Curveball | Uncommon | A thrown fruit curves towards the nearest fruit of its size. |
| `pinball` | Pinball | Rare | A thrown fruit gets ×1.25 Mult for every wall bounce (up to 4) if it merges before it comes to rest. |
| `quick` | Quick Hands | Common | You can drop again 0.3 seconds after a drop, instead of 0.55. |
| `slow` | Slow Cook | Uncommon | +0.5 Mult for every second you waited before your last drop (up to +2). |
| `linger` | Lingering | Uncommon | Timed tools last 2 more drops. Switch-on tools (Slingshot, Moon Boots) use 1 charge every 2 drops instead of every drop. |
| `cresc` | Crescendo | Uncommon | In a combo (merges less than 1 second apart), the 2nd merge and every merge after it get ×2 Mult. |
| `echo` | Echo | Uncommon | Every 5th merge in a jar scores twice. |
| `dtake` | Double Take | Uncommon | A merge that makes the same fruit size as the merge before it scores twice. |
| `close` | Close Enough | Rare | A fruit you drop can merge with a fruit one size bigger or smaller on its first touch, making one size above the bigger one. |
| `htrick` | Hat Trick | Rare | When two fruit merge, a third of their size close by jumps in and they merge twice: one size up, then one more. Both merges score. |
| `ripe` | Ripening | Common | Every fruit gains +2 points each drop it stays in the jar (up to +30). A merge scores the points of both fruit. |
| `fertile` | Fertile Ground | Uncommon | A fruit resting on the jar floor for 5 drops grows one size (once each, up to size 9). |
| `gobble` | Gobbler | Rare | When you sell another charm, Gobbler eats it: no coins, but +0.25 Mult for every coin it was worth. |
| `moment` | Momentum | Uncommon | Every merge also scores 0.5% of your jar score so far. |
| `glass` | Glass Blade | Uncommon | ×3 Mult. It shatters (and is gone after the jar) the moment your pile goes over the line. |
| `knock` | Knockout | Uncommon | In a combo (merges less than 1 second apart), every merge from the 3rd is a Knockout: ×2 Mult, and it punches the fruit touching it away. |
| `bonfire` | Bonfire | Uncommon | After a fruit is destroyed (removed without merging), your next 3 merges get ×2 Mult. |
| `spender` | Big Spender | Uncommon | Starts at ×1 Mult, +0.1 for every 2 coins you spent in the last shop (up to ×2). |
| `poly` | Polyculture | Uncommon | Starts at ×1 Mult, +0.1 for every fruit size you hold a seed for. |
| `hall` | Hallmark | Uncommon | Starts at ×1 Mult, +0.5 for every gold fruit merged this jar (up to ×3). |
| `fright` | Stage Fright | Rare | ×2 Mult while every tool you hold is fully charged. |
| `foot` | Rabbit's Foot | Common | Every time Lucky Clover, Snake Eyes or Four-Leaf Clover fails to trigger on a merge, +0.15 Mult until the jar ends. |
| `brink` | Brinkmanship | Rare | Merges made while the pile is over the line get ×3 Mult. |
| `ftree` | Family Tree | Uncommon | Fruit in the same family share seeds: each also gets half the other's seed levels (Lemon and Orange, Strawberry and Grape, Apple and Pear, Melon and Watermelon). Peach and Pineapple get nothing. |
| `spec` | Specimen Board | Common | +0.5 Mult for each different fruit variant dropped in this jar. |
| `chim` | Chimera | Legendary | Fruit variants can also merge with a fruit one size bigger or smaller. When a fruit variant merges, the fruit it makes is a variant too: one your Orchard makes. |
| `splice` | The Splice | Legendary | Every fruit variant comes as a double: a Ghost or Glass as a Wraithglass, a Balloon or Seedpod as a Puffball, Overripe or a Double Yolk as a Rotten Egg, a Chameleon or Thorny as a Bramble Lizard. The variant it was comes first, then the other. Doubles from your Orchard come twice as often. |
| `seance` | Séance | Rare | Every Ghost sinks to the floor, past its own size too. Then it rises to the nearest fruit of its size and merges with it into a fruit two sizes up. |
| `popper` | Party Popper | Uncommon | When a Balloon pops, every fruit touching it grows one size. |
| `compote` | Compote | Uncommon | An Overripe fruit that grows by itself scores as a merge and keeps your combo going. |
| `mimic` | Mimic | Rare | When a Chameleon lands, it copies the biggest fruit it touches, whatever the size, and merges with it. |
| `briar` | Briar Patch | Uncommon | Thorny fruit pop up to 3 fruit instead of 1, one at a time. Each one popped counts as a merge. |
| `pea` | Pea Shooter | Uncommon | The Cherry from a Seedpod is fired at the nearest Cherry in the jar. |
| `tyolk` | Triple Yolk | Rare | After a Double Yolk merge, the new fruit keeps pulling in fruit of its size and merging. When none are left, it takes fruit one size smaller. |
| `hvig` | Hybrid Vigour | Common | Each fruit variant can be up to 40% of your drops, not 30%. |
| `hvig2` | Hybrid Vigour II | Uncommon | Takes the place of Hybrid Vigour. Each fruit variant can be up to 55% of your drops. |
| `hvig3` | Hybrid Vigour III | Rare | Takes the place of Hybrid Vigour II. Each fruit variant can be up to 70% of your drops. |
| `hvig4` | Hybrid Vigour IV | Legendary | Takes the place of Hybrid Vigour III. Each fruit variant can be up to 90% of your drops. |
| `tsh` | Toolshed | Common | You can hold 2 of the same tool, and tools you hold can turn up in the shop. Sell it while holding 2 of a tool and every tool locks for the rest of the run. |
| `tsh2` | Toolshed II | Uncommon | Takes the place of Toolshed. You can hold 3 of the same tool. Sell it while holding 2 of a tool and every tool locks for the rest of the run. |
| `tsh3` | Toolshed III | Rare | Takes the place of Toolshed II. You can hold 4 of the same tool. Sell it while holding 2 of a tool and every tool locks for the rest of the run. |
| `zest` | Zest | Common | +0.3 Mult for every Citrus merge this jar (two Lemons or two Oranges). |
| `picker` | Berry Picker | Common | Berry merges (two Strawberries or two Grapes) score +15 points. |
| `pit` | Cherry Pit | Uncommon | +0.5 Mult for every Stone fruit merge this jar (two Cherries or two Peaches). Two Peaches merging get ×5 Mult. |
| `cider` | Cider Press | Uncommon | Pome merges (two Apples or two Pears) get ×3 Mult. |
| `medley` | Medley | Uncommon | Starts at ×1 Mult, +0.15 for every family you have merged this jar. |
| `tiki` | Tiki Bar | Rare | Gains ×0.25 Mult every time two Pineapples (8) merge. Starts at ×1. |
| `graft` | Grafter | Uncommon | +2 Mult for every fusion you hold. |
| `root` | Rootstock | Common | Making a fusion gives +2 levels to the seed of a random fruit size. |
| `cmir` | Cracked Mirror | Cursed | Every merge scores twice. |
| `ipact` | Iron Pact | Cursed | Every merge gets ×1.5 Mult for each tool you hold. |
| `lout` | Lights Out | Cursed | Merges made while the lights are out get ×3 Mult. |
| `tarot` | Tarot Deck | Cursed | 1 in 4 fruit is a Wildcard. |
| `pcook` | Pressure Cooker | Cursed | Merges in the top half of the jar get ×3 Mult. |
| `hstone` | Heart of Stone | Cursed | Every merge gets ×1.2 Mult for each rock in the jar. |
| `smash` | Smash Hit | Uncommon | Gains +0.25 Mult every time a Glass fruit shatters. |
| `flyer` | High Flyer | Uncommon | Gains +0.25 Mult every time a Balloon merges above the gold line near the top of the jar. |
| `dbub` | Double Bubble | Common | Two Balloons merging get ×8 Mult. |
| `cactus` | Cactus Garden | Uncommon | Gains +0.1 Mult every time a Thorny fruit pops another fruit. |
| `helium` | Helium | Common | Balloons float for 10 drops instead of 5. Each drop a Balloon floats adds +10 points to its merge. |
| `punnet` | Full Punnet | Uncommon | 1 in 4 fruit of size 4 or smaller that you drop does not use up a drop. |
| `stories` | Ghost Stories | Uncommon | Gains +0.02 Mult for every fruit a Ghost sinks through. |
| `spurt` | Growth Spurt | Uncommon | Gains +0.06 Mult for every fruit that grows by itself (Overripe fruit, or Fertile Ground). Each fruit counts once. |
| `second2` | Second Breakfast | Uncommon | Gains +0.1 Mult every time a Double Yolk's new fruit pulls in another and merges again. |
| `loose` | Loose Seeds | Uncommon | Gains +0.08 Mult every time a Cherry that fell out of another fruit merges. |
| `colours` | True Colours | Uncommon | Gains Mult every time a Chameleon merges: +0.03 when it is green, +0.04 when yellow, +0.06 when red. |
| `herb` | Herbarium | Rare | Gains ×0.1 Mult the first time you merge each kind of fruit variant. Two variants in one fruit count as a kind of their own. |
| `couple` | Odd Couple | Rare | When two different fruit variants merge with each other, the new fruit is both of them, one after the other. When a variant merges with a plain fruit, the new fruit is that variant too. |
| `para` | Parasitic | Rare | Every 6 drops it drinks the highest fruit variant in the jar, which turns plain. Gains ×0.02 Mult each time. |
| `breeder` | Breeder's Licence | Rare | Once you have dropped 6 fruit variants in a jar, ×2.5 Mult for the rest of it. |
| `practice` | Practice Makes Perfect | Uncommon | Every merge gets +0.04 Mult for each time you have made that size this run. |
| `elbow` | Elbow Grease | Uncommon | Gains +0.04 Mult every time you use a tool. |
| `window` | Window Shopping | Uncommon | Gains +0.1 Mult every time you reroll the shop. |
| `beckon` | Beckoning Cat | Uncommon | Gains +0.04 Mult every time a "1 in" chance on a merge wins. |
| `slist` | Shopping List | Uncommon | Each jar has a list of 3 fruit sizes. Make all 3 for 2 coins and +0.15 Mult for the rest of the run. |
| `lowp` | Low Profile | Uncommon | Gains +0.02 Mult for every merge in a row that does not make an Apple (6) or bigger. Making one starts it over. |
| `rainy` | Rainy Day Fund | Common | Its sell price goes up by 1 coin every time you clear a jar. |
| `antique` | Antiques Fair | Uncommon | +0.1 Mult for every coin your charms would sell for, this one included. |
| `pancake` | First Pancake | Rare | The first merge of each jar scores nothing, but the seed of the size it makes gets +1 level. |
| `lemonade` | Lemonade | Uncommon | When a boss or a curse destroys or changes a fruit in your jar, your Next fruit becomes a gold Apple (6). Once per drop. |
| `gdel` | Golden Delicious | Rare | Every merge that makes an Apple (6) makes it gold. |
| `techb` | Technically a Berry | Uncommon | Merges of two Lemons (4), two Oranges (5) or two Rockmelons (10) count as Berry merges too. |
| `under` | Underdog | Uncommon | +0.5 Mult for every size the smallest fruit in the jar is above a Cherry (1). Rocks do not count. |
| `ladder` | Stepladder | Rare | A merge that makes a fruit one size bigger than your last merge did gets ×1.5 Mult, then ×2, ×2.5, up to ×4. Making any other size starts it over. |
| `cake` | Upside-Down Cake | Legendary | Merge points are turned over. Making a Strawberry (2) is worth 66 points and making a Watermelon (11) is worth 3. |
| `chairs` | Musical Chairs | Rare | Every 8 drops, the biggest fruit in the top half of the pile swaps places with the smallest fruit in the bottom half, if it is the bigger one. |
| `room` | Breathing Room | Rare | Starts at ×1 Mult, +0.5 for every empty charm slot. |
| `cutting` | Cuttings | Rare | Tap it between jars and pick another charm you hold. That charm scores twice until you pick again. Not pets, Legendary, Cursed or fused charms. |
| `timer` | Egg Timer | Rare | Active (tap it in a jar, then Use; 10 charge, 1 per merge): it runs for 10 seconds, and every merge in that time adds ×0.5, up to ×6. After it rings, the first fruit you drop that merges gets it all. |
| `still2` | Still Life | Uncommon | +0.4 Mult for every fruit of size 6 or bigger that has not moved for 6 drops. |

## Batch 4: Orchard items (77)

| grid | name | rarity | what it does |
|---|---|---|---|
| `magnet` | Lodestone | Common | Every 5th drop is a Magnet: it pulls in fruit of its size. |
| `soil` | Rich Soil | Rare | Every fruit you drop is one size bigger. |
| `prosp` | Prospector | Uncommon | 1 in 10 fruit you drop is gold. |
| `mtap` | Maple Tap | Common | Every 7th fruit is Sticky and stays where it lands. |
| `smaple` | Sugar Maple | Common | Every 10th fruit is Candied: when it merges, the merge scores +40 points. |
| `mring` | Mushroom Ring | Common | Every 12th fruit you drop arrives mouldy. |
| `fpock` | Frost Pocket | Common | Every 10th fruit you drop freezes where it lands for 3 seconds. |
| `wsock` | Wind Sock | Common | Thrown fruit fly 25% further. |
| `vine` | Grafting Vine | Uncommon | Every 12th fruit is a Wildcard: it merges with a fruit of any size and makes one size up from the bigger, for half the points. |
| `gtree` | Gunpowder Tree | Uncommon | Every 7th fruit is a Boom fruit. Every fruit it blows up counts as a merge. |
| `treat` | Treat Tree | Uncommon | Every 8th fruit is a Treat. Your pets eat Treats first, and every Treat eaten gives that pet 1 XP towards its next level. |
| `dblos` | Double Blossom | Uncommon | Every 10th fruit you drop comes with a free copy beside it. |
| `sbush` | Spark Bush | Uncommon | Every 8th fruit is Charged: when it merges, every tool gets +1 charge. |
| `mtree` | Money Tree | Uncommon | Every 10th fruit carries a coin: when it merges, it pays 1 coin. |
| `vol` | Volunteer Seedlings | Uncommon | Every 8th fruit is one size below the size of your highest seed (up to an Orange), so two of them merge into that size. |
| `term` | Termite Mound | Uncommon | Every 12th fruit is Brittle: if it has not merged 6 seconds after landing, it crumbles away (counts as destroyed). |
| `tbrz` | Tropical Breeze | Uncommon | Every 20th fruit is a Pineapple (8). |
| `glade` | Firefly Glade | Uncommon | Every 6th fruit Glows: a merge with a glowing fruit always counts as part of a combo, however long it has been. |
| `sink` | Sinkhole | Uncommon | Every 8th fruit you drop is Heavy, like Lead Weight: 8 times the mass, it sinks and pushes other fruit aside. |
| `srain` | Seed Rain | Uncommon | Every 6th fruit is a Cherry (1) or a Strawberry (2). |
| `gourd` | Gourd Vine | Rare | Every 15th fruit is a Pear (7). |
| `cellar` | Root Cellar | Rare | Adds a Hold box under Next. Tap it to put your Next fruit in the box. Tap it again to swap Next with the fruit in the box. The box empties at the end of each jar. |
| `pyo` | Pick Your Own | Uncommon | Every 5th fruit comes with a second one. Pick which to drop. |
| `terr` | Terraces | Rare | The fruit you hold (sizes 1 to 4) is a size smaller over the left third of the jar and a size bigger over the right third (up to an Orange (5)). |
| `seasons` | Four Seasons | Uncommon | The season turns every 8 fruit. Spring: more Cherries and Strawberries. Summer: every fruit a size bigger. Autumn: 1 in 4 an Apple (6). Winter: every 3rd fruit freezes where it lands. |
| `wfall` | Windfall | Common | A fruit that is destroyed comes back as the fruit after Next (up to an Orange (5), 3 waiting at most). |
| `comp` | Companion Planting | Uncommon | Every 4th fruit is the size of the highest fruit in the jar (up to an Orange (5)). |
| `bump` | Bumper Crop | Uncommon | When the fruit you hold and Next are the same size (up to a Lemon (4)), they join into one fruit a size bigger and a new Next is drawn. |
| `mono` | Monoculture | Common | The first size you merge in a jar (up to an Orange (5)) drops about twice as often for the rest of the jar. |
| `drill` | Seed Drill | Uncommon | Remembers your first 5 fruit of each jar. After them, every 3rd fruit is the next of those 5, in order. |
| `dand` | Dandelion Clock | Uncommon | Every 7th fruit floats down slowly on a seed tuft and drifts towards where you aim until it lands. |
| `haunt` | Haunted Orchard | Uncommon | 1 in 9 fruit is a Ghost: it sinks through every fruit that is not its size until it meets one (or the floor), then turns solid. |
| `bvine` | Balloon Vine | Uncommon | 1 in 10 fruit is a Balloon: once it lands it floats up to just under the line and waits there for 5 drops, never counting as over the line. Then it pops and falls. |
| `ggraft` | Glasshouse Graft | Uncommon | 1 in 8 fruit is Glass: drop a bigger fruit onto it and it shatters into two fruit one size smaller (a Cherry just breaks). |
| `monst` | Monstera | Uncommon | 1 in 8 fruit is Overripe: if it has not merged 4 drops after landing, it grows one size by itself. Overripe fruit can grow up to a Pineapple (8). |
| `lateh` | Late Harvest | Uncommon | 1 in 8 fruit is Overripe: if it has not merged 4 drops after landing, it grows one size by itself (up to a Pear (7)). |
| `cplum` | Chameleon Plum | Uncommon | 1 in 9 fruit is a Chameleon. It is green, yellow or red by how high it is (yellow above half the jar, red above three quarters). Its merge scores as if it made the biggest fruit in the jar, with ×1.5 Mult when green, ×2 when yellow and ×3 when red. The new fruit is a Chameleon too. |
| `bhedge` | Bramble Hedge | Uncommon | 1 in 10 fruit is Thorny: when it first lands on fruit, it pops the smallest fruit it touches (counts as destroyed). |
| `podt` | Seedpod Tree | Uncommon | 1 in 10 fruit is a Seedpod: when it merges, a Cherry (1) drops out beside the new fruit. |
| `mutag` | Mutagen | Uncommon | Every 10th fruit is a random fruit variant, any of the 11. |
| `bbrush` | Bottlebrush | Common | Bees, flying foxes and lorikeets come 1 drop sooner. Cherries, Strawberries and Grapes drop a little more often. |
| `gumt` | Gum Tree | Uncommon | Possums, flying foxes, cockatoos and lorikeets get 1 more skill point. |
| `school` | Boarding School | Uncommon | Holds one pet off your bar. Swap it with a pet on your bar at any time, even during a jar. A pet that comes back starts its wait again. |
| `tstem` | Twin Stem | Uncommon | 1 in 12 fruit is a Double Yolk: when it merges, the new fruit pulls in the nearest fruit of its size in the jar and merges again. |
| `wisp` | Will-o'-Wisp | Common | 1 in 14 fruit is a Ghost (it sinks through other sizes until it meets its own). |
| `dfield` | Dandelion Field | Common | 1 in 14 fruit is a Balloon (it floats up under the line for 5 drops, then pops). |
| `sglass` | Sugar Glass Pear | Common | 1 in 14 fruit is Glass (a bigger fruit dropped on it shatters it into two smaller ones). |
| `ftrap` | Fruit Fly Trap | Common | 1 in 14 fruit is Overripe (it grows a size by itself if it has not merged 4 drops after landing). |
| `krose` | Kaleidoscope Rose | Common | 1 in 14 fruit is a Chameleon (its merge scores as if it made the biggest fruit in the jar, more when the pile is high, and makes another Chameleon). |
| `holly` | Holly Bush | Common | 1 in 14 fruit is Thorny (it pops the smallest fruit it first lands on). |
| `sunf` | Sunflower Row | Common | 1 in 14 fruit is a Seedpod (a Cherry drops out when it merges). |
| `squash` | Siamese Squash | Common | 1 in 14 fruit is a Double Yolk (its merge pulls in a fruit of the new size and merges again). |
| `runner` | Strawberry Runners | Common | Strawberries (2) drop twice as often. |
| `vineyd` | Vineyard | Common | Grapes (3) drop twice as often. |
| `lterr` | Lemon Terrace | Common | Lemons (4) drop twice as often. |
| `oblos` | Orange Blossom | Common | Oranges (5) drop three times as often (1 in 20 becomes 3 in 20). |
| `valen` | Valencia Grove | Uncommon | 1 in 10 fruit you drop is an Orange (5). |
| `scrump` | Scrumping | Uncommon | 1 in 14 fruit you drop is an Apple (6). |
| `espal` | Pear Espalier | Rare | 1 in 15 fruit you drop is a Pear (7). |
| `brom` | Bromeliad Bed | Rare | 1 in 18 fruit you drop is a Pineapple (8). |
| `mulch` | Rich Mulch | Rare | Your other Orchard items that make a fruit drop more often are 50% stronger. |
| `gapple` | Golden Apple Tree | Rare | Every 12th fruit is a gold Apple (6). It scores ×3 and pays 4 coins when it merges. |
| `citrus` | Citrus Grove | Common | Lemons (4) drop twice as often. |
| `berry` | Berry Patch | Common | Strawberries (2) and Grapes (3) drop twice as often. |
| `rubber` | Rubber Tree | Uncommon | Every 5th fruit you drop is bouncy: it springs off walls and fruit until it has bounced 4 times. |
| `fore` | Forecast | Common | Shows the 2 fruit that come after Next. |
| `dew` | Morning Dew | Common | Your first 6 fruit of each jar are Cherries (1). |
| `crop` | Crop Rotation | Common | Drops take turns by family: a Cherry (1), then a Strawberry (2) or Grape (3), then a Lemon (4). |
| `rgard` | Rock Garden | Common | Every 8th fruit is a rock. |
| `weed` | Weeding | Uncommon | Cherries (1) never drop. |
| `hothouse` | Hothouse | Uncommon | 1 in 12 fruit you drop is an Apple (6). |
| `second` | Second Helping | Uncommon | Every 5th fruit is the same as the one before it. |
| `hive` | Beehive | Uncommon | Every 6th fruit you drop arrives pollinated: it scores ×3 when it merges. |
| `ghour` | Golden Hour | Uncommon | Your last 4 drops of each jar arrive gold. |
| `hotbed` | Hot Bed | Uncommon | When a combo (merges less than 1 second apart) reaches 3 merges, your Next fruit becomes a Magnet. |
| `cwill` | Corkscrew Willow | Uncommon | 1 in 10 fruit is Coiled. On your next drop it springs up to the line, then falls again. It goes up through the pile and merges with its size on the way. It never counts as over the line in the air. |
| `sbirch` | Silver Birch | Uncommon | 1 in 12 fruit is a Bridge. Two matching fruit that both touch it merge, 3 times. Then it is a plain fruit. While it touches a Magnet, it pulls in the match of any fruit touching it. While it touches a Static fruit, it is Static too. |

## Batch 5: tools (45)

| grid | name | what it does |
|---|---|---|
| `swap` | Swap | Swap the fruit you are holding with the next one. |
| `shake` | Shake | Throw the whole pile into the air. |
| `whirl` | Whirl | Swirl the whole pile around the jar. |
| `rumble` | Rumble | Jiggle the pile for 3 seconds so it settles. |
| `ripen` | Ripen | Tap a fruit. It grows one size. |
| `twin` | Twin | Tap a fruit of size 6 or smaller. The fruit you are holding becomes a copy of it. |
| `blend` | Blender | Every fruit of the smallest size that has a pair merges at once, two by two. |
| `sample` | Free Sample | Your next 2 drops do not use up drops. |
| `lodestar` | Lodestar | The fruit you are holding becomes a Magnet that pulls its matches in. |
| `rewind` | Rewind | Take back your last drop, if that fruit has not merged. |
| `ddown` | Double Down | Costs 2 drops. Your next merge scores ×4. |
| `sieve` | Sieve | Clears every Cherry (1) out of the jar. |
| `anchor` | Anchor | Tap a fruit. It cannot move until the jar ends, but it still merges. |
| `lead` | Lead Weight | Tap a fruit, or the one you hold. It becomes 8 times heavier until it merges or the jar ends. It pushes lighter fruit aside and sinks. |
| `petrify` | Petrify | Tap a fruit. It turns to stone: it can not move or merge, and never counts as over the line. It crumbles away when the next jar starts. |
| `shatter` | Shatter | Tap a rock. It turns into a fruit of the same size. |
| `cash` | Cash Out | Pays 2 coins. |
| `stopw` | Stopwatch | Starts a Lap of 6 seconds or 8 drops. During a Lap you can drop sooner, combos stay alive 1.5 seconds between merges, and every combo merge gets +0.5 Mult. Combo merges in a Lap give it XP for its skill tree. |
| `sling` | Slingshot | Switch it on, then press, pull back and let go: your fruit flies the other way, faster the further you pull. A bank shot (a thrown fruit that bounces off a wall and merges before it touches anything else) gets ×1.5 Mult. Thrown fruit that merge give it XP for its skill tree. |
| `moon` | Moon Boots | Switch on or off. While on, fruit fall at half the gravity. |
| `reach` | Long Arm | For your next 3 drops, your fruit drops from where you tap in the jar, not from the top. |
| `tilt` | Tilt | For your next 3 drops the jar tips towards the side your fruit is on, and the pile slides that way. |
| `tdrop` | Doubles | Your next 2 drops each drop two of your fruit side by side. The second one is free. |
| `knife` | Paring Knife | Tap it to cut the lowest falling fruit (size 2 or bigger) into two fruit one size smaller. 2 cuts a charge. A half that merges with another fruit before your next drop scores ×3. |
| `harvest` | Harvest | Every fruit over the line is removed and scores the points of its size. |
| `cyclone` | Cyclone | Swirl the whole pile around the jar. Every merge scores ×2 for 6 seconds. While it lasts, every merge keeps the combo going. |
| `sleight` | Sleight of Hand | Swap the fruit you are holding with the next one. Your other tools each gain 2 charge (once per drop). 1 in 3 times, the fruit you swap in becomes a Wildcard. |
| `bloom` | Bloom | Tap a fruit. It grows one size. The first use in each jar also gives the seed for its new size 1 level. |
| `mesh` | Fine Mesh | Clears every Cherry (1) and Strawberry (2) out of the jar. Each one cleared scores 15 points. |
| `hibachi` | Hibachi | Tap it to cut the lowest falling fruit (size 2 or bigger) into two fruit one size smaller. 3 cuts a charge. A half that merges with another fruit before your next drop scores ×3. A thrown fruit that bounces off a wall and merges before it touches anything else gets ×3 Mult. Halves cut from a thrown fruit count as bounced, so they can score ×9. |
| `medusa` | Medusa | Tap a fruit. It and every fruit touching it turn to stone: they can not move or merge, and never count as over the line. They crumble away when the next jar starts. |
| `whistle` | Whistle | Tap a fruit (size 3 or less). Your caterpillar comes out now and eats it. |
| `ghand` | Golden Hand | Tap a fruit. It turns gold. When it merges it scores ×3 and pays 4 coins. |
| `polar` | Polarity | Every Magnet in the jar turns Static, and every Static fruit turns into a Magnet. Static pushes away every fruit that is not its size. With neither in the jar, the fruit you are holding becomes Static. |
| `tether` | Tether | Tap two fruit. A string ties them together and gets shorter with every drop. When one merges, the string moves to the new fruit. Two of the same size are pulled in until they merge. |
| `scales2` | Kitchen Scales | Tap two fruit. The bigger one gives a size to the smaller one. A 6 and a 4 become two 5s. |
| `skewer` | Skewer | Swipe a line through the pile. Up to 5 fruit on it are pushed together along the skewer, and neighbours of the same size merge. |
| `trapd` | Trapdoor | Tap a place on the floor. A hatch opens there for a second. Up to 3 fruit of size 7 or smaller fall through and become your next fruit, in the order they fell. |
| `bowl2` | Bowling Ball | Your next drop is a bowling ball and uses no drop. It crashes through the pile, rolls along the floor and out through a gutter. If it hits 10 fruit it is a strike: your other tools are full. |
| `sunglass` | Burning Glass | Hold it over a fruit. It grows one size after 1 second and another after 3. Hold for 4 seconds and it burns up. |
| `capsule` | Time Capsule | Tap a fruit of size 7 or smaller. It is buried and leaves the jar. After 10 drops it comes back up through the floor there, 2 sizes bigger, and pushes everything aside. It can come back in the next jar. |
| `globe` | Snow Globe | The jar turns over for your next 4 drops. What was at the bottom is now on top, and you drop straight onto it. Then it turns back. |
| `freeze2` | Freeze Frame | Everything in the jar stops. Put your next 3 fruit anywhere in the air, by tapping where they go. Then it all moves at once. |
| `claw` | Claw Machine | Tap a fruit. A claw lifts it out of the pile and swings it over the jar. Tap again to let go. A fruit of size 8 or bigger slips out after 2 seconds. |
| `ubend` | U-Bend | Tap two places. A pipe end opens at each for 6 drops. A fruit of size 5 or smaller that touches one comes out of the other at the same speed. |

## Batch 6: upgrades (48)

| grid | name | rarity | what it does |
|---|---|---|---|
| `fert` | Fertiliser |  | Every merge scores +2 points for the rest of the run. |
| `can` | Watering Can |  | +2 drops in every jar for the rest of the run. |
| `scrub` | Scrub |  | Right now: clears every Cherry (1) and Strawberry (2) out of the jar. |
| `bribe` | Bribe |  | Right now: swaps the next boss for a different one. |
| `belt` | Tool Belt |  | +1 tool slot (up to 4). |
| `pouch` | Charm Pouch |  | +1 charm slot. |
| `bed` | Raised Bed |  | +1 Orchard slot. |
| `hardy` | Hardy |  | Bosses can not switch off or sour your Orchard. |
| `pesti` | Pesticide |  | Your fruit never go mouldy. |
| `shelf` | Bigger Shelf |  | The shop offers 1 more charm. |
| `seedbag` | Seed Bag |  | The shop offers 1 more seed. |
| `cata` | Catalogue |  | The shop offers 1 more upgrade. |
| `dice` | Loaded Dice |  | The first reroll in every shop is free. |
| `yin` | Yin | Rare | 1 in 2 crates: the first pick is the missing half of a fusion you hold one half of. |
| `tang` | Tang | Rare | 1 in 2 crates: the first pick is the missing half of a fusion you hold one half of. |
| `taste` | Good Taste | Uncommon | Each shop after you buy it, rarer charms turn up a little more often. After 6 shops the odds are Common 62.5%, Uncommon 35.4%, Rare 2.1% (from 70%, 28.5%, 1.5%). With two: 55%, 42.3%, 2.7%. |
| `haggle` | Haggler |  | Charms and tools sell for their full price. |
| `vault` | Vault |  | Interest can pay 2 more coins per jar. |
| `lunch` | Packed Lunch |  | +1 coin every time you clear a jar. |
| `whet` | Whetstone |  | Every tool needs 1 less charge (never less than 2). |
| `fuse` | Slow Fuse |  | The pile can sit over the line 1 second longer before the run ends. |
| `drum` | Tambourine |  | Combos stay alive 0.5 seconds longer. |
| `crowbar` | Crowbar |  | Every crate offers 1 more choice. |
| `trellis` | Trellis |  | Merges that make a size 7 fruit or bigger score +30 points for the rest of the run. |
| `clean` | Spring Clean |  | Right now: clears the top half of the jar. |
| `sign` | Signing Bonus |  | Every contract you clear pays 2 more coins. |
| `road` | Back Road |  | Skipping a jar pays 3 coins. |
| `key` | Crate Key |  | The crate in the shop costs 2 coins less. |
| `thick` | Thick Skin |  | Bosses reach phase 2 later: at 60% of the target instead of 50% (70% with two). |
| `scales` | Gold Scales |  | A gold fruit pays 1 more coin when it merges. |
| `ledger` | Ledger |  | Interest pays 1 coin per 3 coins held instead of per 5. |
| `ot` | Overtime |  | Unused drops can pay up to 5 coins instead of 3. |
| `sale` | Sale Rack |  | In every shop, one charm, Orchard item or tool is half price. |
| `scoop` | Big Scoop |  | Right now: takes every rock out of the jar. |
| `mglass` | Magnifying Glass |  | You see one more fruit after Next. |
| `lay` | Layaway |  | Tap Keep on a charm, Orchard item or tool in the shop: it waits on the shelf for the next shop at the same price. |
| `trade` | Trade-In | Uncommon | Selling a charm also gives you a free reroll. |
| `shed` | Potting Shed | Uncommon | +1 Orchard slot. |
| `alman` | Gardener's Almanac | Uncommon | Orchard items that act on every so many fruit act one fruit sooner (every 8th becomes every 7th). |
| `mintc` | Mint Condition | Uncommon | Candied, Juiced and Ambrosia items turn up twice as often in the shop and in crates. |
| `cook` | Pressure Cooker | Uncommon | The first merge of every jar gets ×3 Mult. |
| `bowls` | Bigger Bowls | Uncommon | Your pets can eat fruit one size bigger. |
| `wind` | Second Wind | Rare | The first time each jar your pile goes over the line, the line rises by 5% of the jar for the next 3 drops. |
| `late` | Late Bloomer | Rare | From depth 5 on, every seed you buy gives 2 levels. |
| `spare` | Spare Jar | Rare | Once per run, when your pile would end the run by going over the line, the top half of the jar is cleared instead. |
| `well` | Wishing Well | Rare | Once per run, tap Wish in the shop: the next charm, Orchard item, tool or upgrade you take is free. |
| `cookbk` | Cookbook | Uncommon | A grey F marks every charm, Orchard item and tool with a fusion you have not found. |
| `rim` | Raised Rim | Uncommon | The line sits higher, by 5% of the jar. |

## Batch 7: fusions (106)

Grander than the two halves they are made of: one new object, never the two icons side by side.

| grid | name | rarity | what it does |
|---|---|---|---|
| `hglass` | Haunted Glasshouse | Fusion I | 1 in 9 fruit is a Ghost, 1 in 8 is Glass and 1 in 12 is a Wraithglass: it sinks like a Ghost, then turns to Glass when it turns solid. |
| `pufv` | Puffball Vine | Fusion I | 1 in 10 fruit is a Balloon, 1 in 10 is a Seedpod and 1 in 12 is a Puffball: it floats up like a Balloon, then pops into a Seedpod. It drops a Cherry when it merges, popped or not. |
| `hhen` | Old Henhouse | Fusion I | 1 in 8 fruit is Overripe, 1 in 12 is a Double Yolk and 1 in 12 is a Rotten Egg: it grows by itself like an Overripe fruit, then turns into a Double Yolk. After a Double Yolk merge, the new fruit keeps pulling in fruit of its size and merging, until none are left. |
| `lthick` | Lizard Thicket | Fusion I | 1 in 9 fruit is a Chameleon, 1 in 10 is Thorny and 1 in 12 is a Bramble Lizard: it pops the first fruit it touches like a Thorny fruit, then stays a Chameleon. |
| `fourleaf` | Four-Leaf Clover | Fusion I | 1 in 2 merges get ×3 Mult. Your other "1 in" chances happen twice as often. When a "1 in" Mult chance misses, the next merge's chances are certain. |
| `goose` | Golden Goose | Fusion I | +4 coins every time you clear a jar. Interest can pay up to 10 coins per jar. Every 10th fruit is a golden egg: when it merges it pays half the new fruit's size in coins, rounded up. |
| `headline` | Headliner | Fusion I | Every tool use gives +0.5 Mult until the jar ends, and gives your next merge ×3 Mult. The first tool you use each jar works twice: it fires again a second later (a tool you aim, switch on or time gets its charge back instead). |
| `smoothie` | Smoothie | Fusion I | +1.5 Mult. Every merge scores +12 points. Each merge blends in the smallest fruit touching it, if it is size 3 or less: it adds twice its points and counts as destroyed. |
| `marathon` | Marathon | Fusion I | ×3 Mult for your first 7 and last 6 drops of each jar. In your last 6 drops, a merge that makes a size 5 fruit or bigger gives 1 drop back (up to 3 per jar). |
| `wildfire` | Wildfire | Fusion I | +0.3 Mult for every merge you have made this jar. In a combo (merges less than 1 second apart), the 2nd merge gets +1 Mult, the 3rd +2, and so on (up to +8). From the 3rd merge of a combo, the new fruit burns for 3 seconds: a merge with a burning fruit always keeps the combo going. |
| `mania` | Melon Mania | Fusion I | Merges that make a size 6 fruit or bigger get ×3 Mult. Gains +2 Mult every time you make a size 8 fruit or bigger. Your first Watermelon each jar stays for 3 merges, and merges touching it get ×2 Mult. On the Seesaw Jar, size 6 fruit and bigger weigh double. |
| `mint` | The Mint | Fusion I | 1 in 4 merges pays 1 coin. Earn 2 coins whenever you make a size 6 fruit or bigger, and the smallest fruit touching it is stamped into a coin fruit (1 coin when it merges). |
| `snack` | Snack Pack | Fusion I | Fruit you drop are never bigger than size 3. +0.25 Mult for every fruit in the jar. Every merge scores +6 points. Every 8th drop, every Cherry in the jar is eaten for 20 points each. |
| `svault` | Seed Vault | Fusion I | Seeds cost 2 coins less. The first time you make each fruit size in a jar, that merge gets its seed bonus three times. Once a jar, the first merge that makes a size with no seed plants it (level 1). |
| `phil` | Philosopher's Stone | Fusion I | The first 2 fruit you drop in each jar are gold. 1 in 2 times a gold fruit merges, the fruit it makes is gold too (Horseshoe does not change this). A merge with a gold fruit turns the rocks touching it into gold fruit. |
| `keep` | Keepsake | Fusion I | Gains +0.04 Mult every time you make a size 3 fruit or smaller, and +0.12 every time you clear a jar. |
| `bfly` | Butterfly Garden | Fusion I | Every 3rd fruit your caterpillar eats, it turns into a butterfly: +0.5 Mult for the rest of the run. Every 3 drops a bee pollinates a fruit, and pollinated fruit score ×4 when they merge. Every 6 drops, each butterfly (up to 3) pollinates one of the highest fruit. |
| `nectar` | Nectar | Fusion I | Every 4 drops a bee pollinates a fruit (up to 3 at a time). A pollinated fruit scores ×3 when it merges. Pets eat pollinated fruit first, and a pollinated meal scores ×3 too. Every fruit your pets eat scores 30 more points. |
| `zoo` | Menagerie | Fusion I | +0.5 Mult for every fruit your pets have eaten this jar. Every 5 drops a mole eats a fruit on the floor (size 4 or less) for 60 points. Every 5th meal in a jar rings the dinner bell: every pet you hold comes at once. |
| `sharp` | Sharpshooter | Fusion I | Every 4th drop is a Magnet. A dropped fruit that merges before it touches anything else gets ×4 Mult. |
| `frenzy` | Feeding Frenzy | Fusion I | Merges that make a size 4 fruit or smaller get ×3 Mult. Every 4 drops a caterpillar eats a small fruit (size 3 or less) for 90 points, and up to 2 small fruit touching it for 90 each. |
| `green` | Greenhouse | Fusion I | Every boss you beat (mini bosses too) gives +1 level to the seeds of 2 random fruit sizes. +0.2 Mult for every seed level you hold (up to +5 Mult). |
| `circus` | Circus | Fusion I | A pet: lorikeets that perch and hop, +1 Mult for each one in it. Every 7 drops each turns a fruit of size 3 or less into a Wildcard, and every 10th fruit is a Wildcard. Wildcard merges score full points and count as every fruit family. |
| `bprey` | Bird of Prey | Fusion I | A pet. Every 3 drops a falcon gets a dive (it holds up to 3). When a fruit you drop would land on its twin, the falcon carries it straight down and the merge gets ×3 Mult. A dropped fruit that merges before it touches anything else gets ×2 Mult, and ×3 more if a dive is held (it uses the dive). |
| `dawn` | Dawn Chorus | Fusion I | ×2 Mult for your first 6 drops of each jar, and every bird you hold acts on each of them. When a bird acts, fruit of size 2 or less hop towards their nearest twin (1 size more for each bird you hold). In the first 6 drops, fruit of every size hop. |
| `mockb` | Mockingbird | Fusion I | A pet. Every 8 drops a currawong calls and your last merge scores again. On every 5th merge in a jar it calls too, and that merge scores three times. |
| `rottn` | Rottnest | Fusion I | A pet. A quokka wanders the jar floor: merges in its third of the jar get ×1.5 Mult. The middle third is always its patch too, and merges there get ×2.5 Mult. |
| `dbomb` | Dive Bomb | Fusion I | When a bird acts, your next merge gets ×6 Mult. After you use a tool, your next merge gets ×3 Mult and your birds come 2 drops sooner. |
| `bseed` | Birdseed | Fusion I | A pet. Every 4 drops a cockatoo bites a fruit of size 6 or less down one size, for 40 points. For the rest of the jar every merge scores +2 points for each bite, and +2 for each merge that made a size 4 fruit or smaller. |
| `cring` | Change Ringing | Fusion I | A pet. Each jar it picks a favourite fruit size. A merge that makes that size rings: +0.5 Mult for the rest of the jar. A merge that makes the same size as the merge before it rings too. A merge that rings scores twice. |
| `bushg` | Bush Garden | Fusion I | Every pet comes 1 drop sooner and gets +1 skill point. Cherries, Strawberries and Grapes come more often. Once a drop, a pet acting grows the smallest fruit in the jar one size. |
| `sanct` | Sanctuary | Fusion II | Every pet comes 1 drop sooner and gets +2 skill points. Cherries, Strawberries and Grapes come more often. Once a drop, a pet acting grows the smallest fruit in the jar one size. Holds 2 pets off your bar: they still come (half as often) and still score. |
| `gage` | Golden Age | Fusion II | Does everything Philosopher's Stone and The Mint do. Also, every merge with a gold fruit makes a gold fruit, pays 1 coin and gets ×3 Mult. |
| `scell` | Supercell | Fusion II | Does everything Wildfire and Grand Finale do. Also, a combo never ends while a fruit is burning, and the combo is scored again at full points, not half. |
| `eden` | Eden | Fusion II | Does everything Greenhouse and Harvest Festival do. Also, every jar you clear gives +1 level to your 2 lowest seeds, and seeds give their bonus twice. |
| `sing` | Singularity | Fusion II | Does everything Big Bang and Volcano do. Also, every 5th drop is a black hole: when it lands, every fruit of its size merges in pairs at once, one size up. |
| `wfort` | Wheel of Fortune | Fusion II | Does everything Four-Leaf Clover and All In do. Also, every "1 in" chance is certain on the first merge of a combo, and wins in a row go up to ×8. |
| `hgard` | Hanging Gardens | Fusion II | Does everything Skyscraper and Climbing Ivy do. Also, the line rises 15% of the jar, and merges above where it was get ×3 Mult. |
| `mball` | Masquerade Ball | Fusion II | Does everything Carnival and Full Deck do. Also, a Wildcard merge makes a fruit two sizes up from the bigger fruit. |
| `sporch` | Spectral Orchard | Fusion II | Does everything Haunted Glasshouse and Lizard Thicket do. Also, every Ghost, Glass, Chameleon and Thorny fruit arrives as a double variant, and merges with a double variant get ×2 Mult. |
| `sthenge` | Stonehenge | Fusion II | Does everything Zen Garden and Crystal Cave do. Also, two rocks of the same size merge into a gold fruit one size up, and every rock in the jar gives +0.4 Mult. |
| `pkeg` | Powder Keg | Fusion II | Does everything Cluster Bomb and Citrus Blast do, but Boom fruit hit every fruit, not only Citrus. Also, every 4th drop is a Boom fruit. A Boom touching a fruit of its size grows it one size, then blasts 50% further and hits 2 more. Each fruit a Boom destroys scores 60 more points, not 20, and gives +0.2 Mult for the rest of the jar. |
| `tmach` | Time Machine | Fusion I | Does everything Early Bird, Metronome and Slow Cook do. Also, your last 6 drops in each jar are the same sizes as your first 6, in the same order, and merges they make get ×2 Mult. |
| `slotm` | Slot Machine | Fusion I | Does everything Scratch Card, Snake Eyes and Tip Jar do. Also, every 7th merge in a jar spins three reels: two of a kind pays 2 coins, three of a kind pays 7 coins and scores that merge ×7. |
| `picnic` | Picnic | Fusion I | Does everything Honey Pot, Crumbs and Floor Show do. Also, every merge adds +3 points to every merge after it in the jar, and merges touching the floor get ×2 Mult. |
| `orchs` | Orchestra | Fusion I | Combos stay alive for 1.75 seconds instead of 1. In a combo, the 2nd merge and every merge after it get ×1.5 Mult, and the 3rd gives +0.1 Mult for the rest of the jar. Every 5th merge in a jar scores twice. A combo of 8 merges plays a whole tune and scores all 8 merges again. |
| `hunter` | Treasure Hunter | Fusion I | 1 in 6 fruit you drop is gold. +0.5 Mult for every gold fruit in the jar. Its magpie turns a fruit of size 3 or less gold every 9 drops. |
| `still` | Still Water | Fusion I | Merges in the bottom third of the jar get ×2.5 Mult. ×2 more while the jar holds 8 fruit or fewer. Fruit in the bottom third do not roll. |
| `ivy` | Climbing Ivy | Fusion I | Merges touching a wall score +30 points and get ×1.5 Mult. ×3 Mult while the pile reaches the gold line near the top of the jar. Fruit touching a wall never count as over the line. |
| `marm` | Marmalade | Fusion I | Lemons (4) drop twice as often. A Lemon and an Orange merge into an Apple. +0.5 Mult for every Citrus merge this jar. |
| `jam` | Jam | Fusion I | Strawberries (2) and Grapes (3) drop twice as often. Berry merges score +25 points and get ×1.5 Mult. A Strawberry and a Grape that touch merge into a Lemon (4). |
| `mill` | Cider Mill | Fusion I | 1 in 12 fruit you drop is an Apple (6). Pome merges get ×4 Mult. An Apple or Pear that lands on a Cherry or Strawberry crushes it: it scores its points and counts as destroyed. |
| `zen` | Zen Garden | Fusion I | Every 6th fruit is a rock. Rocks never count as over the line. Two rocks that touch join into a boulder, which counts as 3 rocks. A boulder swallows every rock it touches: a size up, and 3 more rocks. Starts at ×1 Mult, +0.25 for every rock in the jar. |
| `alpha` | Alpha | Fusion I | Starts at ×1 Mult, +0.35 for every pet you hold. Your pets gain levels three times as fast. Once a drop, when a pet eats, pollinates or steals, the next pet you hold comes too. |
| `feast` | Feast | Fusion I | +0.15 Mult for every fruit your pets have eaten this jar. Once they have eaten 3, ×2.5 Mult for the rest of the jar. |
| `hcomb` | Honeycomb | Fusion I | +0.6 Mult for every pollinated fruit in the jar. The first 2 pollinated merges of each jar give the seed of the size they make +1 level. A pollinated merge leaves the new fruit pollinated (once). |
| `cluster` | Cluster Bomb | Fusion I | Boom blasts reach 50% further and hit up to 5 fruit. Every fruit a Boom destroys counts as a merge, scores 20 more points and explodes too. |
| `fdeck` | Full Deck | Fusion I | Every 7th fruit is a Wildcard. Wildcard merges score full points and get ×1.5 Mult. |
| `carnival` | Carnival | Fusion I | A merge with a Wildcard counts as every family. In a combo, the merge that brings it to 3 different families gets ×4 Mult and makes your Next fruit a Wildcard. |
| `citblast` | Citrus Blast | Fusion I | Boom fruit only hit Citrus, up to 3 anywhere in the blast. Every Citrus destroyed counts as a merge and gives +0.4 Mult for the rest of the jar and every tool +1 charge. Citrus merges give every tool +1 charge. |
| `fondue` | Fondue | Fusion I | Mouldy and frozen fruit can merge with any fruit of their size. Those merges, and the next merge of a fruit that has been frozen, get ×2 Mult. |
| `play` | Playground | Fusion I | +0.3 Mult for every Cherry and Strawberry in the jar. Two Cherries merging get ×2 Mult. Merges that make a Strawberry or Grape give every tool +1 charge, once per drop. Cherries and Strawberries you drop bounce off what they land on (4 bounces). |
| `skyscr` | Skyscraper | Fusion I | Starts at ×1 Mult, +0.35 for every different size from 6 up in the jar. The first merge of each jar that makes a size 7 fruit or bigger gets ×4 Mult. The line rises 3% of the jar for each of those sizes in the jar (up to 4). |
| `aval` | Avalanche | Fusion I | The 4th merge of a combo gives 1 drop back. The 3rd merge of every combo gives +0.3 Mult for the rest of the jar. The 5th merge of a combo shakes the jar, like the Shake tool. |
| `gfin` | Grand Finale | Fusion I | In a combo, the 2nd merge and every merge after it get ×2 Mult. When a combo of 2 or more ends, it scores +30 points for every merge in it. A combo of 3 or more then scores every merge in it again at half. |
| `bigbang` | Big Bang | Fusion I | Boom fruit grow the fruit they hit two sizes instead of destroying them, then turn into a Wildcard. Making or growing a size 8 fruit or bigger settles the pile and gives +2 Mult for the rest of the jar. |
| `fknox` | Fort Knox | Fusion I | Gold fruit never count as over the line. +0.15 Mult for every coin gold fruit have paid you this run (up to +7). |
| `gfry` | Golden Fry | Fusion I | Merges that make a size 4 fruit or smaller get ×3 Mult. 1 in 8 of those fruit are gold. |
| `recess` | Recess | Fusion I | +0.25 Mult for every Cherry and Strawberry in the jar. Two Cherries or two Strawberries merging get ×2 Mult. A merge that makes a Strawberry pulls Cherries and Strawberries in and pushes bigger fruit away. |
| `belfry` | Belfry | Fusion I | A pet. 1 in 14 fruit is a Ghost (it sinks through other sizes until it meets its own), and every 6 drops the bat makes your next fruit a Ghost. Ghost and Glow merges get ×1.75 Mult. A Ghost merge makes a Ghost. |
| `china` | China Shop | Fusion I | 1 in 10 fruit is Glass (a bigger fruit dropped on it shatters it into two smaller ones). When one shatters, every Glass touching it shatters too. Each gives +0.2 Mult for the rest of the run. |
| `ppear` | Prickly Pear | Fusion I | 1 in 10 fruit is Thorny (it pops the smallest fruit it first lands on). The popped fruit comes back after Next, one size bigger, up to an Orange (5). 3 can wait at most. |
| `bfest` | Balloon Festival | Fusion I | 1 in 10 fruit is a Balloon (it floats up under the line for 5 drops, then pops). Balloons drift to a fruit of their size near the top. Merges above the gold line get ×2.5 Mult. |
| `syrup` | Maple Syrup | Fusion I | Every 6th fruit is covered in syrup: it stays where it lands, and fruit that touch it stick to it. Its merge scores +40 points, and +20 for each fruit stuck to it, then lets them go. |
| `trigger` | Trigger Finger | Fusion I | You can drop again 0.3 seconds after a drop, and at once after a merge. Drop 3 fruit within 2 seconds: +0.4 Mult for the rest of the jar. |
| `dayoff` | Day Off | Fusion I | When you skip a jar, you take both tickets, this gains ×0.2 Mult, and your next jar has 3 more drops. Starts at ×1. |
| `gdig` | Gold Digger | Fusion I | Every fruit your Mole eats pays 2 coins and turns a fruit next to it gold. The first gold merge of each jar pays 3 more coins. |
| `hfest` | Harvest Festival | Fusion I | In each jar, the first merge that makes each size with a seed of level 3 or higher gets ×3 Mult and pays 1 coin. Seed prices stop rising once a seed reaches level 2. |
| `wshop` | Workshop | Fusion I | Every 3rd tool use in a jar is free. Tools you aim at a fruit need 2 less charge, never less than 2. |
| `amph` | Amphitheatre | Fusion I | Merges in the middle third of the jar get ×2.5 Mult. Merges touching the floor score +25 points. A merge in the middle third that touches the floor gets a standing ovation: it scores twice. |
| `ccave` | Crystal Cave | Fusion I | A rock touched by 2 merges cracks open into a gold fruit of its size. Every rock touching a merge adds +20 points to it. |
| `hfund` | Hedge Fund | Fusion I | +0.08 Mult for every coin of interest you have earned this run (up to +7). Every 8th merge of a jar pays 1 coin. |
| `allin` | All In | Fusion I | Every merge has a 1 in 2 chance of ×2.5 Mult, with no downside. Each win in a row adds ×0.5 to the next (up to ×5); a miss starts it over. |
| `cpult` | Catapult | Fusion I | Slingshot throws are 30% faster and curve towards the nearest fruit of their size. |
| `fortune` | Fortune Teller | Fusion I | Shows the 3 fruit that come after Next. Every 4th fruit is the same as the one before it. |
| `pogo` | Pogo Stick | Fusion I | 1 in 8 fruit is Coiled. It springs up to the line on every drop until it merges. Each spring adds ×0.25 Mult to its merge, up to ×3. |
| `jackbox` | Jack-in-the-Box | Fusion I | 1 in 8 fruit is Coiled. When it springs up it turns into a Chameleon and hangs at the line for 2 seconds. It pays by the top of its jump, so it is always red (×3 Mult). |
| `power` | Power Line | Fusion I | 1 in 10 fruit is a Bridge, and every Bridge is a Magnet: it pulls in the match of any fruit touching it. Bridges that touch work as one. |
| `aurora` | Northern Lights | Fusion I | 1 in 10 fruit is a Chameleon. It floats up under the line for 5 drops and pays by its own height, so it is red (×3 Mult) even in a low jar. |
| `wreck` | Wrecking Ball | Fusion I | Every 7th fruit is a Wrecking Ball: 8 times the weight, and it bounces 4 times. Every merge before it stops gets ×2 Mult. |
| `lava` | Lava Lamp | Fusion I | 1 in 10 fruit is a Lava Blob. It sinks through the pile to the floor and floats back up to the line, again and again for 6 drops. It merges with the first fruit of its size it meets. |
| `pinata` | Piñata | Fusion I | 1 in 12 fruit is Glass, 1 in 12 is a Seedpod and 1 in 12 is a Piñata. Drop a bigger fruit on a Piñata and it bursts into Cherries: 1 for each size it is, up to 6. Merge it and it drops one Cherry, like a Seedpod. |
| `bubble` | Bubble Bath | Fusion I | 1 in 12 fruit is Glass, 1 in 12 is a Balloon and 1 in 12 is a Bubble. A Bubble floats up for 3 drops, then pops into two Bubbles one size smaller. They pop too, 3 times at most. |
| `dolls` | Nesting Dolls | Fusion I | 1 in 12 fruit is Glass, 1 in 12 is a Double Yolk and 1 in 12 is a Doll. When a Doll merges or shatters, there is another Doll inside, one size smaller, down to a Cherry. It pulls in a match like a Double Yolk. |
| `disco` | Disco Ball | Fusion I | 1 in 12 fruit is Glass, 1 in 12 is a Chameleon and 1 in 12 is a Mirrorball. Drop a bigger fruit on a Mirrorball and it shatters into two Chameleons one size smaller. Every fruit it touched gets ×2 Mult on its next merge. |
| `puffer` | Pufferfish | Fusion I | 1 in 12 fruit is a Balloon, 1 in 12 is Thorny and 1 in 12 is a Puffer. A Puffer floats up for 5 drops, then its spikes pop the 3 smallest fruit near it. Each one counts as a merge. With none near, it falls first. |
| `wine` | Wine Cellar | Fusion I | 1 in 12 fruit is a Ghost, 1 in 12 is Overripe and 1 in 12 is a Spirit. A Spirit sinks through the pile to the floor. There it grows one size every 2 drops, up to a Pear (7). |
| `souffle` | Soufflé | Fusion I | 1 in 12 fruit is Overripe, 1 in 12 is a Balloon and 1 in 12 is a Soufflé. A Soufflé floats under the line and grows one size every 2 drops, up to a Pineapple (8). If a fruit you drop hits it, it collapses: it falls and stops growing. |
| `starter` | Sourdough Starter | Fusion I | 1 in 12 fruit is Overripe, 1 in 12 is a Seedpod and 1 in 12 is a Starter. Every 3 drops a Starter buds off a fruit one size smaller, 3 times at most. Its merge scores +30 points for each bud. |
| `eggs` | Devilled Eggs | Fusion I | 1 in 12 fruit is a Double Yolk, 1 in 12 is Thorny and 1 in 12 is a Devilled Egg. When a Devilled Egg merges, the new fruit pops the smallest fruit between it and its match (this counts as a merge), then pulls the match in and merges again. |
| `crumble` | Apple Crumble | Fusion I | 1 in 10 fruit is a Crumble Apple (6). If it has not merged 4 drops after landing, it crumbles away (counts as destroyed), and up to 2 fruit touching it from below grow one size. |
| `hollow` | Sleepy Hollow | Fusion I | 1 in 12 fruit is a Ghost, 1 in 12 is Thorny and 1 in 12 is Headless. A Headless fruit sinks to the floor, pops the smallest fruit it passed and grows one size. If it passed none, it turns Thorny. |
| `flytrap` | Venus Flytrap | Fusion I | 1 in 12 fruit is Overripe, 1 in 12 is Thorny and 1 in 12 is a Flytrap. Every 4 drops a Flytrap eats the smallest fruit touching it, up to an Orange (5), and grows one size, up to a Pineapple (8). |
| `confetti` | Confetti Cannon | Fusion I | 1 in 12 fruit is a Chameleon, 1 in 12 is a Seedpod and 1 in 12 is a Cracker. When a Cracker merges, a Cherry drops out, and that Cherry is a Chameleon. |
| `nye` | New Year's Eve | Fusion I | Every 6th fruit is a Rocket, a Boom fruit that explodes when it lands. Every fruit it blows up counts as a merge. Every fruit left near the blast Glows (its merge always counts as part of a combo). |
| `mash` | Monster Mash | Fusion I | 1 in 8 fruit is Overripe, up to a Pineapple (8). Every 10th fruit is a random fruit variant. A fruit that grows by itself turns into a random fruit variant too, and it works at once. |
| `stunt` | Stunt Double | Fusion I | 1 in 12 fruit is a Ghost, 1 in 12 is a Chameleon and 1 in 12 is a Doppelgänger. A Doppelgänger sinks through the pile to the floor. There it becomes the size of the last fruit it passed, and turns into a Chameleon. |
| `slevel` | Spirit Level | Fusion I | 1 in 12 fruit is a Ghost, 1 in 12 is a Double Yolk and 1 in 12 is Twin Spirits. When Twin Spirits merge, the new fruit turns its match into a Ghost. It sinks or rises through everything to reach the new fruit and merges again. |
| `tmix` | Trail Mix | Fusion I | 1 in 12 fruit is a Ghost, 1 in 12 is a Seedpod and 1 in 12 is a Pip Ghost. A Pip Ghost leaves a Cherry behind for each fruit it sinks through, 3 at most. Then it turns into a Seedpod. |
| `rcandy` | Rock Candy | Fusion I | 1 in 12 fruit is Overripe, 1 in 12 is Glass and 1 in 12 is an Amethyst. An Amethyst grows one size every 3 drops, up to a Pear (7). Drop a bigger fruit on it and it shatters into two fruit of its own size. |
| `ophouse` | Opera House | Fusion I | 1 in 12 fruit is Glass, 1 in 12 is Thorny and 1 in 12 is a Chandelier. Drop a bigger fruit on a Chandelier and it shatters into two Thorny fruit one size smaller. Each one pops the smallest fruit it lands on, and that counts as a merge. |
| `nleaf` | New Leaf | Fusion I | 1 in 12 fruit is Overripe, 1 in 12 is a Chameleon and 1 in 12 is an Autumn Leaf. An Autumn Leaf grows one size every 4 drops, up to a Pear (7). Its merge gets ×0.5 Mult more for each time it grew. Then it turns into a Chameleon. |
| `obask` | One Basket | Fusion I | 1 in 12 fruit is a Balloon, 1 in 12 is a Double Yolk and 1 in 12 is a Hot Air Balloon. A Hot Air Balloon floats up for 5 drops. When it merges, the new fruit rises to the line and takes its match with it. They merge above the gold line. |
| `ehunt` | Egg Hunt | Fusion I | 1 in 12 fruit is a Chameleon, 1 in 12 is a Double Yolk and 1 in 12 is a Painted Egg. A Painted Egg is a Chameleon. When it merges, the new fruit pulls in its match and merges again. Both merges score as the biggest fruit in the jar. |
| `hchest` | Horse Chestnut | Fusion I | 1 in 12 fruit is Thorny, 1 in 12 is a Seedpod and 1 in 12 is a Conker. A Conker pops the smallest fruit it lands on. When it merges it drops a Thorny Cherry, which pops a fruit of size 4 or smaller. Each fruit they pop counts as a merge. |
| `grena` | Grenadine | Fusion I | 1 in 12 fruit is a Seedpod, 1 in 12 is a Double Yolk and 1 in 12 is a Pomegranate. When a Pomegranate merges it drops two Cherries, and they merge with each other. The new fruit also pulls in its match and merges again. |
| `ofence` | On the Fence | Fusion I | 1 in 12 fruit is a Bridge, 1 in 12 is Thorny and 1 in 12 is Barbed Wire. Two matching fruit that both touch Barbed Wire merge, 3 times. Each time it also pops the smallest fruit touching it, which counts as a merge. Then it turns Thorny. |
| `cboard` | Cheese Board | Fusion I | 1 in 12 fruit is Coiled, 1 in 12 is Thorny and 1 in 12 is a Mousetrap. On each of your next 3 drops a Mousetrap pops the smallest fruit on top of it, which counts as a merge. Then it springs up to the line. After that it turns Thorny. |

## Batch 8: bosses and curses (52)

Drawn from the boss as it looks in the game now, face first, not from its rule.

| grid | name | what it does |
|---|---|---|
| `fog` | The Fog | The Next box is hidden. |
| `glut` | The Glutton | A caterpillar eats one of your fruits every 3 drops. |
| `sticky` | The Syrup | Every 3rd fruit is Sticky and stays where it lands. |
| `lock` | The Padlock | Tools are locked. |
| `mirror` | The Mirror | Your aim is flipped left to right, and every 6 drops a clown swaps two fruits across the jar. |
| `hour` | The Hourglass | 6 fewer drops. |
| `swarm` | The Swarm | Only the two smallest fruits drop, whatever your Orchard says. |
| `b_rot` | The Rot | Fruit of size 6 or smaller that rest on the floor for 12 seconds go mouldy and stop merging. |
| `tax` | The Taxman | Takes a coin every 4 drops. |
| `clock` | The Clock | Your fruit drops by itself after 3 seconds. |
| `b_gamble` | The Gambler | Every fruit is a random size from 1 to 6, whatever your Orchard says. Every 5 drops it spins its reels: Skulls drop a rock in, Bust takes 2 drops, Lemons halve your next 3 merges, Cherries make the next fruit gold, 777 pays 3 coins and 2 gold fruit. |
| `b_twins` | The Twins | Every merge that makes a size 3 fruit or bigger drops an Evil Cherry into the jar: a rock the size of a Cherry that never merges. |
| `miser` | The Miser | Tools charge at half speed. Every 6 drops his goblins steal a coin. |
| `b_ice` | Cold Snap | Every 4th fruit is Frozen: when it lands it freezes up to 4 fruit it touches for 3 seconds, then shatters. Each frozen fruit shrinks one size when it thaws, and a Cherry vanishes. |
| `rock` | The Quarry | Every 5th drop is a rock that never merges. |
| `prune` | The Pruner | Merges of one fruit family score nothing. |
| `b_storm` | The Storm | Rain raises the water every drop and the fruit float on it. A whirlpool every 6 drops drains it. |
| `thief` | The Thief | Your leftmost charm does nothing. |
| `tide` | The Tide | The line moves up and down, by up to 13% of the jar. |
| `wilt` | The Wilt | Every 4 drops your biggest fruit shrinks one size and is Parched for 3 drops: half as heavy and it cannot merge. |
| `dark` | The Blackout | The lights go out. They come back on for a moment every 3 to 5 drops. You can still see the fruit you drop. |
| `masks` | The Masks | You play two jars at once, Comedy and Tragedy. Every 3 drops the curtain falls and you swap to the other one. Both score toward the target, and either one can overflow. |
| `rival` | The Grandmaster | Every 2nd drop he drops a Black fruit the size of yours. Two Black fruit merging score their new size for him, and at 10 he wins and the run ends. Merge your fruit into a Black one to take it back, but that merge scores nothing. |
| `paint` | The Portrait | Every 3rd drop she paints your highest plain fruit red, blue or yellow. Merging two different paints scores nothing. Two painted fruit always merge clean. |
| `collect` | Anansi | The jar only clears once you have also made a Pear (7). |
| `kraken` | The Kraken | Every 4th fruit shifts as it falls, between one size smaller and one size bigger. It keeps the size it has when it first touches a fruit or the floor. |
| `beat` | The Maestro | Tap on his beat and your fruit scores as normal. Tap off it and the fruit waits for the next beat and its merges score half. |
| `slick` | The Slick | Every fruit is Slippery: it slides with almost no grip. Every 5 drops it spits tar on a fruit near the top: a Tarred fruit can't merge for 3 drops. |
| `lodes` | The Lodestone | Every 4 drops he plays the next of 3 magnet tricks. Clump: 4 different fruit drag together and can't merge. Flip: 4 fruit of one kind shove everything near them away. Slam: every fruit is pinned and can't merge for 2 drops. |
| `bleak` | Bleak Night | Everything is black and white but gold. Fruit drop fast, stop dead where they land and never roll. Every seed counts as your lowest seed level. |
| `lid` | The Lid | The line sits lower, by 14% of the jar. |
| `audit` | The Auditor | Mult above ×6 counts only half. |
| `web` | The Weaver | After 4 drops with no silk in the jar, she spins a strand across it. Fruit that land on it are Wrapped: they can't merge until it snaps. It snaps when the sizes it holds add up to 10, or after 6 drops. |
| `vise` | The Vise | The walls close in with every drop. Making a size 6 fruit or bigger opens them again. |
| `b_negative` | The Negative | A race to the target. After every 4 drops the jar flips over and The Negative plays 4 copies of your drops, on its own pile, with your charms and pets. If it gets there first, you lose. |
| `whale` | The Sky Whale | Every 4 drops it blows a Cloud into the jar. A Cloud swells a size every 2 drops, up to size 6. If a merge's new fruit touches a Cloud, the Cloud bursts and that merge scores nothing. |
| `helix` | Helix | Every 3rd drop her roots drink 5 to 7% from each fruit they hold, then take another. At 100% the run ends. Free a held fruit by making one at least as big against it. If you turn one to stone, she drops them all and is stunned for 3 drops. |
| `vamp` | The Leech | Your jar score drains away: 0.5% of the target every second. |
| `slime` | Slime Mould | A blob of slime sits on your biggest cluster of fruit and crawls after it every drop. Merges inside the blob score half. |
| `moo` | Mooleywonk | He takes 1 in 8 fruit as they fall, never your last 3 drops. Drop another while he drags one out and it is 1 in 3, or 1 in 2 while he drags two. Every 6 drops he swims across the jar and takes every fruit you drop. |
| `king` | The Melon Queen | A Watermelon (11) drops into your jar and stays. It never counts as over the line. |
| `queen` | The Orchard Queen | Two bosses at once. |
| `spawn` | Spawn | Every 2nd drop, fruit touching his toxin drop a size. So do fruit his toads jump on. Each one fills his bar. At 100%, or with 25 toads in the jar, the run ends. |
| `b_reaper` | The Reaper | Half the drops. Merges that make a size 4 fruit or bigger give 1 drop back. |
| `blight` | Blight |  |
| `overg` | Overgrowth |  |
| `mould` | Worms |  |
| `ice` | Frost |  |
| `bramble` | Bramble |  |
| `uproot` | Uproot |  |
| `pest` | Pest |  |
| `sour` | Sour Graft |  |

## Batch 9: crates, skips, contracts, jars and buttons (61)

No name: a button, a starting jar (`jar_`), a menu tab (`tb_`) or the bag (`bag0` to `bag3`, 0 to 3 items inside). See the grid itself for what it shows.

| grid | name | what it does |
|---|---|---|
| `crate_wood` | Wooden crate |  |
| `crate_rare` | Rare Find |  |
| `crate_curse` | Cursed Crate |  |
| `crate_gold` | Gold crate |  |
| `crate_melon` | Melon crate |  |
| `sk_amb` | Ambrosia Ticket | The first charm in the next shop is Ambrosia (×1.5 Mult), at no extra cost. |
| `sk_juice` | Juice Box | 2 charms in the next shop are Juiced (+1.5 Mult), at no extra cost. |
| `sk_dbl` | Double Up | Doubles your coins right now, up to 20 more. |
| `sk_seed` | Seed Sale | Your next 3 seeds from the shop are free. |
| `sk_fine` | Fine Goods | Every charm in the next shop is Uncommon or better, rerolls too. |
| `melon` |  |  |
| `coin` |  |  |
| `trophy` |  |  |
| `snd_on` |  |  |
| `snd_off` |  |  |
| `check` |  |  |
| `drop` |  |  |
| `times` |  |  |
| `pin` |  |  |
| `pinx` |  |  |
| `yinyang` |  |  |
| `reaper` |  |  |
| `monarch` |  |  |
| `jar_classic` |  |  |
| `jar_green` |  |  |
| `jar_terra` |  |  |
| `jar_kennel` |  |  |
| `jar_quarry` |  |  |
| `jar_jester` |  |  |
| `jar_relay` |  |  |
| `jar_hard` |  |  |
| `jar_rand` |  |  |
| `jar_market` |  |  |
| `jar_graft` |  |  |
| `jar_blend` |  |  |
| `jar_kit` |  |  |
| `jar_bare` |  |  |
| `jar_see` |  |  |
| `jar_clock` |  |  |
| `jar_giant` |  |  |
| `jar_moon` |  |  |
| `jar_hour` |  |  |
| `pcat` |  |  |
| `bag0` |  |  |
| `bag1` |  |  |
| `bag2` |  |  |
| `bag3` |  |  |
| `skins` |  |  |
| `tb_all` |  |  |
| `tb_pl` |  |  |
| `tb_bg` |  |  |
| `tb_ss` |  |  |
| `tb_ti` |  |  |
| `tb_pf` |  |  |
| `tb_sc` |  |  |
| `tb_gm` |  |  |
| `tb_op` |  |  |
| `tb_info` |  |  |
| `crate_ch` |  |  |
| `crate_tl` |  |  |
| `crate_sd` |  |  |
