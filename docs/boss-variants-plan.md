# Fruit variants against bosses (26 Dec, a proposal, nothing built)

**The ask (the user, 26 Dec):** variants should affect bosses the way they do Helix when she grabs one. Attention to detail.

**Today:** Helix reacts to about 18 kinds of fruit. The Weaver and The Reaper react to about 5. `BOSSES.md` gives most of the other 41 none or one, usually the boss's own fruit or gold. Check the engine for each boss before building it.

**Rules:** a reaction follows from what the fruit is, so a player can guess it. Some help, some hurt. Each is drawn and heard on the boss, in both screen directions. None is explained in the update notes. Helix's list is the model.

## First batch (a proposal, checked against the engine's code 26 Dec; waits on the user's go)
| Boss | Fruit | What happens |
|---|---|---|
| **The Glutton** | Thorny (also after it has pricked) | He spits it out and skips his next meal |
| | Boom | A blast that reaches him while he eats makes him drop the fruit and miss 2 meals |
| | Sticky | He bites it, his jaws stick: the fruit is safe and he skips his next meal |
| | Ghost still sinking | His bite goes straight through |
| **Mooleywonk** | Thorny | He lets go, and it falls into the jar |
| | Boom | It goes off, and he drops everything he is dragging |
| | Balloon | It pulls him up: he misses his next swim |
| | Glass | It shatters in his grip, and he keeps nothing to drag |
| **The Sky Whale** | Thorny | Pops a Cloud it lands on, and no merge is lost |
| | Charged | A Charged merge that touches a Cloud bursts it and still scores |
| | Balloon | A Cloud touching it does not swell while it floats |
| **Slime Mould** | Mouldy | Bait: the slime crawls to it first |
| | Sticky | The slime is stuck to it for 2 drops |
| | Ghost | Its merge inside the slime scores in full |
| **Anansi** | Chameleon | It fools the trickster: a merge one size too small still counts |
| | Wildcard | He sees through it: it does not count |
| **The Miser** | Gold fruit | His goblins take its gold and leave your coins alone |

**What the check changed (26 Dec):**
- Glutton, Thorny: a Thorny fruit turns ordinary at its first touch (`thX`) and he only eats fruit over 1 s old, so the first draft would hardly ever have happened. He has to remember that it was Thorny.
- Glutton, Boom: it goes off 1.3 s after landing and a meal takes 1.6 s, so it would hardly ever reach his belly. The blast counts instead.
- Glutton, Sticky: today he never picks a stuck fruit (`pickTg`, `isSt`). He would have to start picking them.
- Sky Whale, Charged: a Charged fruit has no zap in the game, it only gives tools a charge when it merges.
- Anansi, Wildcard: it takes away a way to win that works today (the wiki: "One Wildcard and an Apple make a Pear"). The user's call.

## New phase 2 moves for the first batch (a proposal)
The Sky Whale, Slime Mould and Mooleywonk already have a new move in phase 2 and keep it. The other three only get faster or bigger; these replace that:
- **The Glutton:** still eats every 3 drops, but his meal is marked a drop ahead. Merge it in time and he goes hungry. If he gets it, he also eats every fruit of its size touching it.
- **Anansi:** still wants a Pear, but it must be made in the half of the jar he points at. He switches sides every 4 drops.
- **The Miser:** tools still charge at half speed, but every 4 drops his goblins steal a charge from your fullest tool. Use the tool first and they leave with nothing.

Each one changes how hard its boss is: run `tools/bot/bosses.js` old against new after the batch.
