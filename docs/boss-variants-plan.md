# Fruit variants against bosses (four batches built 27 Dec, v1.237 to v1.242)

**The ask (the user, 26 Dec):** variants should affect bosses the way they do Helix when she grabs one. Attention to detail.

**Today:** Helix reacts to about 18 kinds of fruit. The Weaver and The Reaper react to about 5. `BOSSES.md` gives most of the other 41 none or one, usually the boss's own fruit or gold. Check the engine for each boss before building it.

**Rules:** a reaction follows from what the fruit is, so a player can guess it. One helps, the others hurt (the user, 26 Dec). Each is drawn and heard on the boss, in both screen directions. None is explained in the update notes. Helix's list is the model.

## First batch (built 27 Dec, v1.237; the user's go 26 Dec)
**The user turned down the first draft (26 Dec): nearly every reaction made its boss easier** (16 of 17). From now on, for every boss: **one fruit is the way out, the others feed the boss**, and phase 2 is never softer than it is today. Knowing what not to drop is the skill.

| Boss | Way out (helps you) | Feeds the boss (hurts you) |
|---|---|---|
| **The Glutton** | Thorny: he spits it out, that meal is wasted (even after it has pricked) | Candied or Treat: he goes for it first and eats again next drop. Double Yolk: he eats a second fruit of that size too |
| **Mooleywonk** | none (the user, 27 Dec: the Boom reaction came out again, he is not hard to a player who watches him) | Gold: he always takes it. Chameleon: in phase 2 it costs you what its Chameleon merge would have scored |
| **The Sky Whale** | Thorny: pops a Cloud of size 3, takes a size off a bigger one, no merge lost | Charged: its merge is lightning, and every Cloud swells a size. Balloon: a Cloud touching it floats up towards the line with it |
| **Slime Mould** | Charged: its merge inside the slime scores in full and the slime shrinks for 2 drops | Mouldy: the slime crawls to it and grows for 3 drops. Overripe: it never ripens under the slime |
| **Anansi** | Chameleon: a merge one size too small still counts | Wildcard: he sees through it, its merge does not count |
| **The Miser** | Boom: a blast scares the goblins off their next raid | Gold: each raid also strips the gold off one gold fruit. Charged: its charge goes into his jar, not your tools |

**To know when building:**
- Thorny turns ordinary at its first touch (`thX`), so The Glutton has to remember it was Thorny.
- Anansi's Wildcard ends a way to win that works today (`links.txt`, joker and collect): change that line in the same commit.
- A Charged fruit has no zap of its own in the game, only a charge for the tools when it merges.

## New phase 2 moves for the first batch (built 27 Dec, v1.237)
The Sky Whale, Slime Mould and Mooleywonk already have a new move in phase 2 and keep it. For the other three, never softer than today:
- **The Glutton:** eats every 3 drops, but his meal is marked a drop ahead and he also eats every fruit of size 5 or smaller touching it. Merge the marked one and he takes the nearest instead.
- **Anansi:** wants a Pineapple, as now, and it must be made in the half of the jar he points at. He switches sides every 4 drops.
- **The Miser:** tools stop charging, as now, and every 4 drops his goblins steal a charge from your fullest tool. No charge to steal, they take a coin, as now.

**The check before release:** no boss may come out easier than it is today, played with builds that drop these fruits as well as without them.

Each one changes how hard its boss is: run `tools/bot/bosses.js` old against new after the batch.

## Art audit of the first batch (27 Dec)
All 17 reactions filmed in the real jar, upright (411x844) and sideways (844x411), at 2x, looked at frame by frame. Pictures in `boss-react.js`, whole-body poses in `fx.js` and `boss-slime.js`.
- **Fixed:** the Glutton's jaws round his marked meal (each pincer redrawn whole, closed outline, thorns on the outside); the red rings round the fruit he will eat too (no cells over the marked fruit); spit drops that were hollow rings; hairline seams between cells (each cell overlaps its neighbour a little); the hiding goblins' hands, which came out as a chequer; float texts too long for the jar.
- **Checked and left:** gold claws and dust, the lightning to the Clouds, the balloon's string, Anansi's pointing hand and side panel, the red cross on his Wildcard, the charge that flies to the Miser's jar.
- **Frame cost, old and new, same jar, Ripeness 8, median ms headless:** Glutton 1.8 and 1.6, Mooleywonk 0.7 and 0.8, Sky Whale 0.8 and 0.8, Slime Mould 2.7 and 2.9, Anansi 0.6 and 1.2, Miser 0.8 and 0.8.

## The bosses still to do (27 Dec, 13 of 44 after the finals, all reactions only; a proposed order, the user picks)
Boss curses come after all of these. Each batch: the list is checked in the code, shown to the user, built after their go. Done besides the first six: Helix, The Weaver (reactions and phase 2 already there), The Orchard Queen (takes hers from her two bosses).
- **New phase 2 move and reactions:** 2) Twins, Rot, Quarry, Storm, Gambler, Wilt. 3) Hourglass, Clock, Tide, Lid, Vise, Blackout. 4) Swarm, Taxman, Pruner, Thief, Auditor. 5) finals: Reaper and Spawn, done. The Melon Queen stays as she is (the user, 27 Dec).
- **Reactions only (13):** Fog, Padlock, Mirror, Cold Snap, Masks, Grandmaster, Portrait, Kraken, Maestro, Slick, Lodestone, Bleak Night, Negative.
- **To ask:** The Syrup (phase 2) and The Leech were dropped earlier until the user brings them up.

## Batch 2 (built 27 Dec, v1.238; the user's go 27 Dec)
| Boss | Way out | Feeds the boss |
|---|---|---|
| **The Twins** | Candied: the heads fight over it, so its merge drops no Evil Cherry | Seedpod: the Cherry it drops is an Evil one. Double Yolk: its second merge drops one Evil Cherry more |
| **The Rot** | Glowing: where it lands, its light cures the mouldy fruit it touches | Overripe: goes mouldy the moment it rests on the floor. Candied: goes mouldy anywhere in the jar, not only on the floor |
| **The Quarry** | Charged: its merge splits one rock touching it into two small ones, and breaks a small one for good | Gold: while a gold fruit is in the jar, his rocks come a drop sooner. Magnet: pulls rocks onto itself as well |
| **The Storm** | Seedpod: its merge soaks up a third of the water | Charged: its merge calls a bolt down, and the fruit touching it can't merge for 2 drops. Candied: melts under water, loses its bonus and raises the water |
| **The Gambler** | Coin: its merge pays the machine, and his next bad spin is spun again | Gold of your own (not from his reels): its merge takes Cherries and 777 out of his next spin. Wildcard: cheating, its merge makes him spin at once |
| **The Wilt** | Balloon: a parasol while it floats, his next beam pops it and nothing else. In phase 2 it only buys a drop, he fires again on the next | Glass: a lens, his beam also parches the fruit touching it. Overripe: shrinks a size where it would have grown |

**Phase 2 moves, in place of the faster number:**
- **The Twins:** the 2 Evil Cherries come joined by a stem and hook onto the first fruit they touch, which can't merge while they hang there. A merge touching them snaps the stem. At most 3 pairs hang at once. (Today: 2 loose Evil Cherries.)
- **The Rot:** still 12 seconds, but he makes one fruit mouldy as the phase starts, and every 3 drops each mouldy fruit passes it to one fruit of size 6 or smaller touching it, anywhere in the pile. (Today: 6 seconds.)
- **The Quarry:** a rock every 3 drops with a lit fuse (first built as every 4, which came out easier than today). After 4 drops it bursts into 3 small rocks. A merge touching it puts the fuse out, and the rock stays whole. (Today: a plain rock every 3 drops.)
- **The Storm:** water as in phase 1, and every 4 drops his bolt hits your highest fruit, marked a drop ahead. It and every fruit touching it can't merge for 3 drops. Merge the marked one and he misses. (Today: 9% water a drop, a whirlpool every 4.)
- **The Gambler:** sizes up to 7 and a spin every 4 drops, as now, but a bad result shows 2 drops early. Make a fruit of size 5 or bigger in time and it misses, else it hits twice.
- **The Wilt:** every 3 drops (first built as every 4, which came out easier than today) his beam burns straight down through your biggest fruit: it and every fruit of size 2 or bigger above and below it shrink a size and are Parched. (Today: only the biggest, every 3 drops.)

**To know when building:** Boom already breaks rocks of size 6 or smaller, Evil Cherries too, so the Twins and the Quarry get no new Boom reaction. `noMerge` (`engine.js`) takes the new "can't merge" states. Under the Quarry his rock takes the drop before any variant is rolled. His own Cherries and 777 also make gold: mark it so it does not feed him.

**Art audit of batch 2 (27 Dec):** every reaction and phase 2 move filmed in the real jar upright, and most of them sideways, at 2x.
- **Fixed:** the stem ran round the wrong side of the fruit when both cherries hung low; the Rot's spreading root was thin and dark on dark (now fat, lit and haired, with toadstools where it takes); the mouldy fruit's spores read as loose squares; zap counters read as slashes (redrawn as bolts); the split rock was on a coarser grid than the jar; the warning lamps were too small; the siren hid the 777; his coin was behind the held fruit; the sprout stayed in the air when its fruit fell. Text moved off the merges it covered.
- **Older faults found and fixed:** a dark line across the Rot's face each time it breathed (a missing row), the Quarry's cliff cut off sideways.
- **Rules changed while filming:** a Glowing fruit bounced off before its light counted, so it now works for its first 75 frames in the pile; a merge next to a rock counts if the new fruit bumps it within 0.7 s.

## Batch 3 (built 27 Dec, v1.239)
**The user, 27 Dec:** a pop-up on the screen whenever a boss gains or loses a % (score taken, line, swing). It shows in the news box (v1.240, `ARCH.md`). Difficulty and any imbalance between the variants are looked at together later.

Bug scan first, six faults fixed (v1.239): the Hourglass gave a drop back when phase 2 began with none left; on the Clockwork Jar at Ripeness 8 his 2 drops were never taken; The Clock was slower (3 s) than the Clockwork Jar's own 2 s; the Tide's line jumped 52 px in one frame at phase 2; the Lid's rubble hung in mid-air as the jar rose; the Blackout's dim stopped short of the rim held sideways.

| Boss | Way out | Feeds the boss |
|---|---|---|
| **The Hourglass** | Sticky: its merge gums up his neck, the next drop is free | Brittle: when it crumbles, the dust is sand for him, one drop gone. Glass: when it breaks, he mends a crack with it, 3% of the target off your score |
| **The Clock** | Magnet: its merge stops his works, no timer for 2 drops | Charged: its merge winds him up, the next 2 fruit get 1 second less. Heavy: a weight for his works, half a second less while one is in the jar |
| **The Tide** | Balloon: a buoy, while it floats the line swings half as far (a quarter less in phase 2) | Glowing: a second moon, the line swings 5% further while one is in the jar. Treat: bait, he lunges for it and the line drops to its lowest at once |
| **The Lid** | Boom: he snatches his hand away, the line is back up for 2 drops | Rock: stone calls to stone, each rock presses the line 2% lower, up to 6%. Balloon: pops against his palm at once |
| **The Vise** | Rock: jams a wall it touches for 3 drops, then it is crushed | Glass: shatters when a closing wall touches it. Sticky: glues a wall it touches, which stays shut the next time they open |
| **The Blackout** | Glowing (as today): stays lit. New: it also lights the fruit touching it | Charged: its merge blows the bulb, his next light does not come. Chameleon: takes the colour of the dark, you can't see it even when the lights are on |

**Phase 2 moves (today's numbers all stay, the move comes on top):**
- **The Hourglass:** takes 2 drops, as now, and turns himself over every 4 drops: the biggest fruit made since his last turn, marked, splits back into two a size smaller. Merge it on in time and nothing is undone. The points stay, but the two halves score nothing on their next merge (added after measuring: scoring them twice made him easier).
- **The Clock:** 2 seconds, as now, and the big hand on the jar's clock face moves on an hour each drop, back and forth over the lower half. Every 3rd drop it strikes: the fruit under it can't merge for 2 drops.
- **The Tide:** 24%, as now, and a current runs across the jar: a falling fruit drifts to one side. It turns every 3 drops. The streaks in the water show which way.
- **The Lid:** 22%, as now, and one hand lies over a third of the jar's mouth: nothing can be dropped there. It moves every 3 drops, its fingers show where a drop ahead.
- **The Vise:** closes twice as fast, as now, and each wall only opens for a size 6 or bigger made in its own half.
- **The Blackout:** lights every 4 to 6 drops, as now, and every 3 drops in the dark he swaps two fruit, taking one away from its match. Two pairs of red eyes blink where he did it.

**To know when building:** each wall needs its own closing (`vz` is one number, `Rw=W-L` in `bossTick`). The Hourglass at depth 7 is already the hardest of the six (55% lost), The Vise can be met at depth 1: measure those two first. Held sideways, The Clock's, The Tide's and The Blackout's defeats run off the top as the jar grows back (`zK`): hold the zoom when this batch is built.

## Batch 4 (built 27 Dec, v1.242; the user's go 27 Dec)
**Bug scan, tested in the running game (v1.241), all fixed with the batch but the curse charms, left as they are:**
- **The Swarm:** Rich Soil still adds a size, so sizes 2 and 3 drop, not 1 and 2 (`genT`, `t+=h('soil')`). His text says "whatever your Orchard says".
- **The Thief:** charms that act before he is there keep working when he takes them, as `ro.off` runs after them (`jar`, and `RG.jarCfg` before that): Spark Plug, Gold Leaf, Bell Miner, Change Ringing, Big Basket and White Flag. All 273 charms were tried in the leftmost slot.
- **The Thief and curse charms:** Cracked Mirror, Lights Out, Pressure Cooker and Heart of Stone lose their reward but keep their curse. Proposed: leave it, he takes the good half.
- **The Auditor in the Blender Jar:** her cut uses points × Mult, not the jar's own sum: a merge that should pay 211 paid 168 (`sc`). The same line loses the Gambler's halved merges when the Queen pairs the two (read in the code, not played).
- `BOSSES.md` has the wrong first depth for The Swarm, The Taxman and The Auditor (1) and The Thief (4).

**Lost by the bot today, average of depths 1 to 7:** Auditor 1.6%, Swarm 4.2%, Taxman 9%, Pruner 28%, Thief 30%. The first three have room for a harder move, the last two get a mild one.

| Boss | Way out | Feeds the boss |
|---|---|---|
| **The Swarm** | Charged: its merge is a bug zapper, your next 2 fruit come from your Orchard as normal | Treat or Candied: sweet, the gnats breed on it, your next 3 fruit are all Cherries. Overripe: they eat it, it shrinks a size instead of growing |
| **The Taxman** | Ghost: off the books, its merge starts his count again | Gold or Coin: the coins it pays go to him. Overripe: a late fee, 1 coin when it ripens by itself |
| **The Pruner** | Rock: a merge touching a rock can't be cut, the blades chip on it | Wildcard: it is in every family, so its merge is always cut. Overripe: overgrown, once it has ripened its next merge is cut whatever its family |
| **The Thief** | Glowing: caught in the light, when it lands he gives back what he took for 3 drops | Gold: he pockets the gold the moment it lands. Chameleon: his disguise, he takes one more charm until it merges |
| **The Auditor** | Chameleon: false papers, its merge is not cut | Treat: a bribe, her limit is 1 lower for the next 3 merges. Double Yolk: claimed twice, its second merge scores nothing |

**Phase 2 moves (today's numbers stay, the move comes on top):**
- **The Swarm:** only Cherries, as now, and every 4 drops they lay eggs on your biggest fruit of size 3 to 6. Merge it within 4 drops or it hatches into Cherries, one for every 2 sizes, rounded up.
- **The Taxman:** a coin every 2 drops, as now, and every 6 drops he puts a red tag on your biggest fruit. Merge it within 4 drops, or he takes 3 coins. If you can't pay, he takes the fruit.
- **The Pruner:** two families, as now, and the second one follows you: every 5 drops it becomes the family you last scored with. Shown a drop ahead.
- **The Thief:** 2 charms, as now, and every 4 drops he swaps your Next fruit for the one in his sack. The sack starts with a rock and always shows what is in it.
- **The Auditor:** a quarter above ×4, as now, and every 5 drops she asks for a receipt: make the size she shows (3 to 6, the one you have made least) within 5 drops, or she fines you 5% of the target.

**Changed while building:** in phase 2 the Swarm already drops only Cherries, so a Treat or Candied fruit makes the eggs hatch a drop sooner there (or the next eggs come at once). The countdown for each move is on the boss's badge and in the jar.

**Art audit (27 Dec), each drawing at 5x, then the real jar upright (411x844) and sideways (844x411):**
- Found and fixed: the zapper hung over the fruit it lit, the eaten fruit left a whole disc behind it (now the old fruit is bitten away in four mouthfuls), the tag was on the fruit before it had flown there, the claw's rope ended in mid-air, faint lines through the letters of the stamps, the Auditor's long label covered her hair (the receipt says it now), the Pruner's countdown sat behind his label, her sweets were under the fruit in your hand, the mask's tails went through the jar's wall, and sideways the swapped fruit and the charms given back flew to where those boxes are upright.
- Passed: outlines closed all round, light from the upper left, nothing cut off, every countdown readable, no page errors.
- Cost: 1 to 2.5 ms on a typical frame, about 1 ms at most over v1.241.
- **Sounds:** each move and reaction uses the game's shared sounds, on the move only. The bosses' own set stays off (`BSOFF`) until the user's are in.

## Batch 5, the finals (built 27 Dec, v1.243: The Reaper and Spawn only)
**The user's go, 27 Dec: "So reaper and spawn will need a buff, do that."** After seeing how often each final beats the bot. The Melon Queen is left as she is, and Heavy, bouncy, anchored and frozen fruit stay safe from Spawn ("I'd leave them the way they are currently"). Changed while building: The Reaper holds 5 fruit at most, one in each key of his crown. A fruit he takes costs a drop too, and Spawn spits every 3 drops, each turn of it filling his bar by 5%, and his bar fills faster all through the jar (toxin 2%, toad 4%, from 1.5 and 3): as listed neither was any harder, because a fruit gone or smaller is room in the jar.
**The user, 27 Dec, after the first list: "These are the final bosses, there should be no way out for any of them."** So every reaction feeds the boss. Dropped from the list: Ghost under the Reaper, Glass under Spawn, Wildcard on the Melon Queen's Watermelon.

**Bug scan (v1.242.2, 44 checks in the running game, no script errors):** one fault. **Spawn and Rewind:** a drop taken back in mid-air still counts for him (bar +1.5%, his eggs a drop older), where the Reaper's Mark gives it back. Fix with the batch. Working as written: the Reaper's drops back at every size in both phases, his Mark on 15 kinds of fruit, his drops on the Clockwork Jar (read in the code), the toxin on 22 kinds, Spawn's phase 2 and White Flag, the Melon Queen's Watermelon and rock beside 13 kinds, all three at Ripeness 8.

**Lost by the bot today at depth 8:** Reaper 27%, Spawn 37%, Melon Queen 54%.

| Boss | Feeds the boss |
|---|---|
| **The Reaper** | Glass: a death, each one that breaks costs a drop. Overripe: its time is up, when it ripens by itself he puts his Mark on it, in any phase (one Mark at a time) |
| **Spawn** | Glowing: toads come to a light, one more of them strikes each drop while one is in the jar. Candied: sugar melts, the toxin takes 2 sizes at once and pays him for both |
| **The Melon Queen** | Chameleon: only she wears that crown, it no longer copies her Watermelon, a way out today (change `cplum` and `krose` in `links.txt`). Seedpod: its seed is one of hers, a rock of size 1 in place of the Cherry |

**Asked and answered (leave them): ways out that Spawn has today.** The toxin and the toads leave Heavy, bouncy, anchored and frozen fruit alone (`spwOk`). Proposed: they shrink like any other. Rocks (they never merge), a floating Balloon and a sinking Ghost (out of reach) stay as they are. Links to change if so: `sink`, `anchor`, `fpock`, `frost`, `rubber` with spawn.

**Phase 2 moves (today's numbers stay, the move comes on top):**
- **The Reaper:** every 3 drops he takes the soul of a fruit of size 3 to 6 that has a twin in the jar, marked a drop ahead. Merge it first and he gets nothing. The souls hang on his keys: making a size 6 or bigger lets one fall back in. He stops when the Mark begins (phase 3), and what he holds stays held.
- **Spawn:** every 5 drops he spits on your biggest fruit outside the pool. It drips, and loses a size with each turn of the toxin, 3 at most, until it merges.
- **The Melon Queen:** none, she already has her rock.

**To know when building:** `rpTick` returns before phase 3, the Mark for an Overripe fruit needs it to run. `chBig` must leave out her `safe` Watermelon only (a player's own is harvested at once). The Reaper's stolen fruit is out of `fr`: Hoarder, Clean Plate and `snap` see it gone. First to measure: the Melon Queen with Chameleons and Seedpods (she is already the hardest final) and Spawn's spit (the toxin is what makes him hard).
