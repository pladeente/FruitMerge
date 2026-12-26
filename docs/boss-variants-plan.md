# Fruit variants against bosses (26 Dec, a proposal, nothing built)

**The ask (the user, 26 Dec):** variants should affect bosses the way they do Helix when she grabs one. Attention to detail.

**Today:** Helix reacts to about 18 kinds of fruit. The Weaver and The Reaper react to about 5. `BOSSES.md` gives most of the other 41 none or one, usually the boss's own fruit or gold. Check the engine for each boss before building it.

**Rules:** a reaction follows from what the fruit is, so a player can guess it. Some help, some hurt. Each is drawn and heard on the boss, in both screen directions. None is explained in the update notes. Helix's list is the model.

## First batch
| Boss | Fruit | What happens |
|---|---|---|
| **The Glutton** | Thorny | He spits it out and skips his next meal |
| | Boom | It goes off in his belly: he misses 2 meals |
| | Sticky | His jaws stick: he skips his next meal |
| | Ghost still sinking | His bite goes straight through |
| **Mooleywonk** | Thorny | He lets go, and it falls into the jar |
| | Boom | It goes off, and he drops everything he is dragging |
| | Balloon | It pulls him up: he misses his next swim |
| | Glass | It shatters in his grip, and he keeps nothing to drag |
| **The Sky Whale** | Thorny | Pops a Cloud it lands on, and no merge is lost |
| | Charged | Its zap makes the Clouds it reaches rain down a size |
| | Balloon | A Cloud touching it does not swell while it floats |
| **Slime Mould** | Mouldy | Bait: the slime crawls to it first |
| | Sticky | The slime is stuck to it for 2 drops |
| | Ghost | Its merge inside the slime scores in full |
| **Anansi** | Chameleon | It fools the trickster: one size too small still counts |
| | Wildcard | He sees through it: it does not count |
| **The Miser** | Gold fruit | His goblins take its gold and leave your coins alone |

Each one changes how hard its boss is: run `tools/bot/bosses.js` old against new after the batch.
