# Ripeness 8: research and plan (26 Dec, a proposal, nothing built)

**The aim (the user, 26 Dec):** genuinely hard, won by knowing the game and building creatively, not by luck, and not set by a win percentage. The model is Balatro's Gold Stake.

**How far to trust this:** made from web search summaries. The pages themselves could not be opened from the cloud session. Player posts are opinions.

## What other games show
- **Balatro replaced flat penalties with decisions.** Update 1.0.1 took out Gold Stake's 1 card smaller hand and Orange Stake's rising pack prices. In their place: charms that die after 5 rounds (Perishable) and charms that cost $3 a round (Rental). It also lowered score scaling on several stakes. [Update notes](https://store.steampowered.com/news/app/2379780/view/4208127528883891675)
- **A tight economy is the common complaint.** Players say less money means fewer shop decisions, so they restart until they get lucky. [Thread](https://steamcommunity.com/app/2379780/discussions/0/4293691486113242157/?ctp=3)
- **What guides say wins Gold Stake:** do not force a build, get the economy going early, have the multiplying part ready by the middle of the run. All knowledge. [Guide](https://hardcoregamer.com/ten-tips-for-dominating-gold-stake-in-balatro/), [guide](https://balatrohq.com/guides/gold-stake-guide/)
- **Its bosses punish narrow builds, but can be planned for.** Some have an answer you must know: selling a Joker switches Verdant Leaf off. [Bosses](https://balatrowiki.org/w/Blinds_and_Antes)
- **Slay the Spire shows skill as a gap between players.** On its hardest level, players report 40 to 63% wins for the best, and a streak of 20 with changing characters. [Win rates](https://steamcommunity.com/app/646570/discussions/0/1649917420738438378), [streaks](https://www.resetera.com/threads/slay-the-spire-streamer-lifecoach-going-for-50th-win-in-record-breaking-streak-as-watcher-a20-heart.771584/)
- **Its makers: "data is evidence, but not a conclusion".** One card looked strong only because it turned up in winning decks. The same trap as our item sweep. [Slides](https://media.gdcvault.com/gdc2019/presentations/Giovannetti_Anthony_SlayTheSpire.pdf), [article](https://www.gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder)
- **Luck before a choice feels fair, luck after it does not.** [Article](https://www.gamedeveloper.com/game-platforms/the-2-types-of-randomness-and-how-to-apply-them-to-your-board-game)

### Wider than Balatro (second pass, 26 Dec)
- **Hades:** its Extreme Measures option changes the boss fights themselves: all three Furies at once, a chariot for Theseus, a third phase for Hades. Players choose which difficulty rules to switch on. Some still call the last one artificial. [Wiki](https://hades.fandom.com/wiki/Pact_of_Punishment), [thread](https://steamcommunity.com/app/1145360/discussions/0/2980782118455128257)
- **Dead Cells:** harder levels bring more kinds of enemies and change early boss phases. Its first step up was too steep and was later flattened. [Wiki](https://deadcells.wiki.gg/wiki/Boss_Stem_Cells), [notes](https://tvtropes.org/pmwiki/pmwiki.php/YMMV/DeadCells)
- **The Binding of Isaac:** one analysis calls it won mainly by knowing how items interact, and Spelunky mainly by execution. Overripe wants to be the first kind. [Analysis](https://a327ex.com/posts/roguelite-design-analysis)
- **Vampire Survivors:** evolutions are hidden pairs the player finds, as our fusions are. Nothing useful found on its harder modes. [Review](https://www.nme.com/reviews/game-reviews/vampire-survivors-review-3332668)
- **More health is the weak way to make a boss harder:** it makes the fight longer and asks nothing new. [Essay](https://onemanmmo.com/difficulty-is-a-conversation-not-a-slider/), [article](https://gameruckus.com/the-unforgivable-laziness-of-bullet-sponge-enemies/)
- **Still missing:** the developers' own words on Hades, Dead Cells, Vampire Survivors and Monster Train. Enough to start the work, not to settle Ripeness 8.

## Our own bosses: phase 2 is mostly the same rule, faster
Read from the rule texts in `rogue.js`. Ripeness 8 starts every boss in phase 2, so this decides how it feels. Our version of more health is a higher target.
- **Only faster or bigger (24 of 44):** Glutton, Syrup, Hourglass, Swarm, Rot, Taxman, Clock, Twins, Quarry, Pruner, Storm, Thief, Tide, Wilt, Blackout, Lid, Auditor, Vise, Leech, Reaper, Gambler, Miser, Anansi, Spawn.
- **Something new (19):** Fog, Padlock, Mirror, Cold Snap, Masks, Grandmaster, Portrait, Kraken, Maestro, Slick, Lodestone, Bleak Night, Weaver, Negative, Sky Whale, Helix, Slime Mould, Mooleywonk, Melon Queen. The Orchard Queen takes hers from her two bosses.
- **To do:** give the 24 a new move in phase 2 in place of the faster number, not on top of it. Same visit to each boss as its variant reactions.

## Rules to judge any Ripeness 8 idea by
1. It gives the player something to work out, not only a bigger number.
2. It is shown early enough to plan for.
3. It leaves coins and shop choices alone.
4. A lost run should have a decision the player can point to.

## Proposed for Ripeness 8 only
1. **See all 8 bosses from the start of the run.** Today the hub and shop show the next one. Harder rules are fair when you can build for them.
2. **From depth 5 each boss brings a second rule, and you pick it from two.** Today only the final boss has a second. Picking well needs knowledge of the bosses and of your build.
3. **Boss counters stun for 3 drops, not 5,** so knowing how variants affect bosses (`docs/boss-variants-plan.md`) is worth more than owning a counter.
4. **No more target increases,** and no flat lower line.
5. **The name:** "Ripeness 8: Overripe". The number stays, because Overripe is also a fruit variant. A win there already gives the title Overripe.

## How to test skill against luck
Same seeds, several players: simple, average and great bots, then scripted builds from the synergy list.
- **The gap:** the better player should do clearly better at Ripeness 8. (On Ripeness 1 the great bot's lead over the average one is not proven yet, so it needs work first.)
- **Dead seeds:** seeds no player or build can win are luck. Look at each and find out why.
- **More than one way:** several different builds should be able to win, not one.
- Then real runs: the bots do not invent plans, the user does.

## Order of work (new items and bosses wait until step 5 is done)
1. **Item list and check:** every item, fusion and form does what its text says. Fix what is broken. Nothing measured before this can be trusted.
2. **Synergy map, with the user:** what each item gives and wants, scorer or enabler, the pairs worth building.
3. **Bosses, six at a time:** a new move in phase 2 for the 24, and the variant reactions, in one visit each. The user sees the list first.
4. **Ripeness, all 8 levels:** rules that ask for decisions, on top of the finished bosses.
5. **Measure and tune numbers last:** the pairs, then skill against luck.
