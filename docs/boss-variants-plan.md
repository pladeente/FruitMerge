# Fruit variants against bosses (two batches built 27 Dec, v1.237 and v1.238)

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

## The bosses still to do (27 Dec, 29 of 44 after batch 2; a proposed order, the user picks)
Boss curses come after all of these. Each batch: the list is checked in the code, shown to the user, built after their go. Done besides the first six: Helix, The Weaver (reactions and phase 2 already there), The Orchard Queen (takes hers from her two bosses).
- **New phase 2 move and reactions:** 2) Twins, Rot, Quarry, Storm, Gambler, Wilt. 3) Hourglass, Clock, Tide, Lid, Vise, Blackout. 4) Swarm, Taxman, Pruner, Thief, Auditor. 5) finals: Reaper, Spawn, and Melon Queen (reactions only).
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
