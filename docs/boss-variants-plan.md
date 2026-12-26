# Fruit variants against bosses (first batch built 27 Dec, v1.237)

**The ask (the user, 26 Dec):** variants should affect bosses the way they do Helix when she grabs one. Attention to detail.

**Today:** Helix reacts to about 18 kinds of fruit. The Weaver and The Reaper react to about 5. `BOSSES.md` gives most of the other 41 none or one, usually the boss's own fruit or gold. Check the engine for each boss before building it.

**Rules:** a reaction follows from what the fruit is, so a player can guess it. One helps, the others hurt (the user, 26 Dec). Each is drawn and heard on the boss, in both screen directions. None is explained in the update notes. Helix's list is the model.

## First batch (built 27 Dec, v1.237; the user's go 26 Dec)
**The user turned down the first draft (26 Dec): nearly every reaction made its boss easier** (16 of 17). From now on, for every boss: **one fruit is the way out, the others feed the boss**, and phase 2 is never softer than it is today. Knowing what not to drop is the skill.

| Boss | Way out (helps you) | Feeds the boss (hurts you) |
|---|---|---|
| **The Glutton** | Thorny: he spits it out, that meal is wasted (even after it has pricked) | Candied or Treat: he goes for it first and eats again next drop. Double Yolk: he eats a second fruit of that size too |
| **Mooleywonk** | Boom: it goes off, and he drops what he is dragging | Gold: he always takes it. Chameleon: in phase 2 it costs you what its Chameleon merge would have scored |
| **The Sky Whale** | Thorny: pops a Cloud it lands on, no merge lost | Charged: its merge is lightning, and every Cloud swells a size. Balloon: a Cloud touching it floats up towards the line with it |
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

## The bosses still to do (27 Dec, 35 of 44; a proposed order, the user picks)
Boss curses come after all of these. Each batch: the list is checked in the code, shown to the user, built after their go. Done besides the first six: Helix, The Weaver (reactions and phase 2 already there), The Orchard Queen (takes hers from her two bosses).
- **New phase 2 move and reactions:** 2) Twins, Rot, Quarry, Storm, Gambler, Wilt. 3) Hourglass, Clock, Tide, Lid, Vise, Blackout. 4) Swarm, Taxman, Pruner, Thief, Auditor. 5) finals: Reaper, Spawn, and Melon Queen (reactions only).
- **Reactions only (13):** Fog, Padlock, Mirror, Cold Snap, Masks, Grandmaster, Portrait, Kraken, Maestro, Slick, Lodestone, Bleak Night, Negative.
- **To ask:** The Syrup (phase 2) and The Leech were dropped earlier until the user brings them up.
