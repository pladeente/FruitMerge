# Ripeness 8: research and plan (26 Dec, a proposal, nothing built)

**The aim (the user, 26 Dec):** genuinely hard, won by knowing the game and building creatively, not by luck, and not set by a win percentage. The model is Balatro's Gold Stake.

**How far to trust this:** third pass, 26 Dec. **[read]** = the whole page, talk slides or transcript was read. **[summary]** = only a search summary. Blocked to us: the Hades, Dead Cells and Slay the Spire wikis and the GMTK article. Still wanted: the full Slay the Spire and Into the Breach talks, and Monster Train's makers on Covenant.

## What the makers say

### Hard through decisions, not size
- **Balatro 1.0.1 [read]:** Gold Stake's 1 card smaller hand and Orange Stake's rising pack prices were scrapped for Rental and Perishable jokers. Both make you choose, where the old ones only took something away. [Notes](https://store.steampowered.com/news/app/2379780/view/4208127528883891675)
- **The same patch moved the difficulty later [read]:** on Purple Stake, antes 2 to 4 got easier (10,000 to 9,000 at ante 4) and antes 6 to 8 harder (180,000 to 200,000 at ante 8). White Stake's antes 3 and 4 were lowered.
- **Into the Breach [read]:** flooding the board with enemies was "the only way to make it difficult" with the old rules, and its makers called that "needlessly complex". They changed what the enemies attack instead, so every turn became a choice. [Article](https://www.gamedeveloper.com/design/reimagining-failure-in-strategy-game-design-in-i-into-the-breach-i-)
- **The Binding of Isaac [read]:** Edmund McMillen used no difficulty setting. The game gets harder by adding new bosses, chapters and items as you win. [Postmortem](https://www.gamedeveloper.com/business/postmortem-mcmillen-and-himsl-s-i-the-binding-of-isaac-i-)
- **Hades [summary]:** Extreme Measures gives bosses new fights. Its maker says the whole system came from Slay the Spire's Ascension [read]. So did Balatro's stakes, by its maker's own account [read]. [Interview](https://www.tomsguide.com/features/hades-exclusive-interview-supergiant), [Balatro timeline](https://localthunk.com/blog/balatro-timeline-3aarh)

### Fair when it is hard
- **Dead Cells [read]:** "You need to know why it was your fault." And punishing a player for something they could not have known does not feel fair. [Interview](https://gameinformer.com/interview/2018/12/30/dead-cells-designer-discusses-scrapped-ideas-roguelikes-and-the-potential-for), [article](https://www.gamedeveloper.com/business/tuning-i-dead-cells-i-to-appeal-to-players-both-fast-and-slow)
- **Balatro 1.0.1 [read]:** upcoming blinds can be seen in the shop as soon as the boss is beaten, so the player shops knowing what is next.
- **Hades [read]:** roguelikes have to "live by their own rules and feel fair", because dying has to make you want to start again.

### Skill against luck
- **Balatro's maker [read]:** the deeper strategy is "mitigating risk and having a build that can't be easily countered while still being powerful enough to win". [Interview](https://rogueliker.com/balatro-interview/)
- **He also says** play past ante 8 is "a lot more shallow" in play styles [read, podcast transcript]. Very high targets leave few builds standing. The warning for our late depths. [Transcript](https://sozai.app/transcript/balatro-creator-localthunk-inspirations-jokers/)
- **Bosses that shut down one build are the risky kind [summary]:** Slay the Spire's Time Eater and Awakened One each punish one style, and players still argue about whether that is fair. A boss should have a way out inside your build. [Thread](https://steamcommunity.com/app/646570/discussions/0/1620600279658242722/)

### Many builds
- **Slay the Spire [read]:** "Every card should have a place", and nothing too warping. They watched two numbers: how often a card is picked when offered, and how often it is in winning decks. [Slides](https://media.gdcvault.com/gdc2019/presentations/Giovannetti_Anthony_SlayTheSpire.pdf), [article](https://www.gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder)
- **Their trap [read]:** the card Madness looked too strong because it turns up late, when the weak runs are already dead. [Article](https://www.pcgamesn.com/slay-the-spire/slay-the-spire-balance)
- **Vampire Survivors [read]:** "I want everything to be viable." Its maker does not mind a broken weapon if it is fun. [Interview](https://www.pcgamer.com/vampire-survivors-creator-didnt-have-a-vision-when-he-started-making-the-game-that-allowed-him-to-quit-his-job/)

### What this means for Overripe
1. **Our wall is early and our end is soft.** In the real runs up to 22 Dec, depths 2 to 4 killed most Ripeness 1 runs, and a run past depth 6 nearly always won. Balatro had to fix the same shape. Check it on newer runs.
2. **New moves, not faster ones** (next section).
3. **Every boss needs a way out you can find:** a variant, a tool, a way of playing.
4. **Count picks and wins from real runs** as well as bots: the run reports already hold the builds.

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
