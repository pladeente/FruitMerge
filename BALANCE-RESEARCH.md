# Balance research: item rarity and Ripeness against Balatro (22 Dec)

Written for the balancing window. Research and measurements only, nothing in the game was changed, and **the user has not approved any change below**. Local numbers are v1.188 unless noted. "Judgement" marks an opinion, everything else is measured or sourced. The wiki pages were blocked by the network, so outside figures come from search extracts of the pages listed at the end.

## Summary

1. **Rarity odds are fine, leave them.** A given Rare is offered about 0.10 times a run here and about 0.09 in Balatro.
2. **Item power is the problem at the bottom of each tier.** The best items step up properly by rarity. The weak Rares and Legendaries are no better than weak Commons, and the median Legendary is below the median Common.
3. **Ripeness is front-loaded.** Balatro's higher stakes leave the first ante alone and raise the last. Ours are hardest at depth 1 and barely touch a strong build until Ripeness 8.
4. **Order (judgement):** Ripeness 1 and the weak items first, the Ripeness ladder last, because the first two shift every Ripeness result.

## 1. How often items are offered

Per full run, no rerolls. Ours: `RG.stock` and `RG.crate` simulated over 250 empty-handed runs with everything unlocked (24 shops, 7 boss crates), pets included, Orchard slot left out. Balatro: arithmetic from its published odds (24 shops, 2 cards each, 71.4% Jokers), shop only, no Buffoon Packs.

| | Balatro | Overripe |
|---|---|---|
| Odds per slot, Common / Uncommon / Rare | 70 / 25 / 5% | 70 / 28.5 / 1.5% |
| Pool | 61 / 64 / 20, Legendary 5 | 62 / 99 / 25, Legendary 12 |
| Items offered a run, C / U / R | 24 / 8.6 / 1.7 | 86.6 / 37.4 / 2.6 (Rare: 1.65 shop, 0.95 crates) |
| One given Common | 0.39 | 1.40 |
| One given Uncommon | 0.13 | 0.38 |
| One given Rare | 0.09 | 0.10 |
| Legendary | 0.3% per Arcana or Spectral pack card | 0.044 a run from boss crates, about 1 run in 23. Bought Charm Crates (4% a charm) not counted |

94% of runs are offered at least one Rare. Our 1.5% only looks harsh: the shop shows 5 charms, Balatro shows 2 cards.

## 2. How much better a rarer item should be

**Other games**
- **Balatro:** rarity is mostly a higher ceiling behind a build condition, not a better average. Joker (Common) is +4 Mult. The Duo, Trio and Family (Rare, $8) are ×2, ×3 and ×4 Mult, only if the hand holds a pair, three or four of a kind. One guide rates Cavendish, a Common, above most Rares. No published win rate by rarity was found.
- **Hades:** rarity raises the number itself. The one boon checked: ×1.5 at Rare, ×2 at Epic, ×2.5 at Heroic.
- **Slay the Spire 2:** the top win-rate cards are mostly Rare. The biggest effect of any one card over about 1.1 million runs was +10.3%.

**Ours:** `tools/bot/res-2026-12-15-items.json` (v1.174.2), regrouped with pets included and Orchard items left out. Mean depth of runs that start with the item.

| Tier | Items | Lowest quarter ends at | Median | Best quarter starts at | Mean of the best quarter |
|---|---|---|---|---|---|
| Common | 60 | 3.87 | 4.23 | 4.62 | 4.92 |
| Uncommon | 95 | 3.80 | 4.32 | 4.77 | 5.21 |
| Rare | 22 | 3.85 | 4.58 | 5.05 | 5.62 |
| Fusion I | 56 | 4.33 | 5.43 | 5.82 | 6.14 |
| Legendary | 11 | 3.80 | **4.07** | 5.28 | 5.61 |

- **Rares:** Abacus 6.73, Melon Fever 6.03, Stage Fright 5.38, Sweet Spot 5.28, Limbo 5.27, Blue Ribbon 5.05, Peregrine Falcon 4.87, High Wire 4.68, Full House 4.67, Snowball 4.63, Old Oak 4.58, Close Enough 4.55. **Below the median Common:** Mimic 4.13, Gobbler 4.07, Kintsugi 3.93, Hall Pass 3.85, Brinkmanship 3.78, Hat Trick 3.73, Tiki Bar 3.60, Dynamo 3.53, Triple Yolk 3.28, Séance 2.95.
- **Legendaries:** Heirloom 5.90, Stowaway 5.63, Cornucopia 5.28, Chimera 4.75, White Flag 4.63. **Below the median Common:** Phoenix 4.07, Golden Rain 3.95, Limelight 3.80, Supernova 3.73, Passerby 3.48, The Splice 3.13.
- **Do not buff from this list alone.** 20 runs an item is about ±0.4, and that bot did not aim for conditions or use tools and active charms. Passerby scored 3.48 unused and 5.96 when used. Re-run the low ones at 100 runs with tools on, then read each rule.

**Targets (judgement):** median depth Common 4.2, Uncommon 4.6, Rare 5.1, Fusion I 5.5, Legendary 6.0. Each step is worth very roughly 25% more score. No Rare or Legendary below the median Common. Strong Commons may stay strong, as in Balatro. These sit on the 15 Dec bot's scale: shift them if the baseline moves.

## 3. Stakes against Ripeness

| Level | Balatro (1.0.1 on) | Overripe |
|---|---|---|
| 2 | Small Blind pays no money | 1 coin less a jar |
| 3 | Targets climb faster | Every target +25% |
| 4 | 30% of Jokers Eternal (can't be sold or destroyed) | 3 fewer drops a jar |
| 5 | 1 fewer discard | Shop +1 coin |
| 6 | Targets climb faster again | Mini boss every depth from 5 |
| 7 | 30% Perishable (stop working after 5 rounds) | 1 fewer charm slot |
| 8 | 30% Rental ($1 to buy, $3 a round) | Bosses start in phase 2, a second final boss |

Base targets by ante or depth, with the first as 1:

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Balatro White (300 chips) | 1 | 2.7 | 6.7 | 16.7 | 36.7 | 66.7 | 117 | 167 |
| Overripe (`RSC`) | 1 | 2.6 | 6 | 13 | 27 | 55 | 100 | 180 |
| Balatro Green against White | ×1 | ×1.13 | ×1.3 | ×1.6 | ×1.82 | ×1.8 | ×1.71 | ×2 |
| Balatro Purple against White | ×1 | ×1.25 | ×1.6 | ×1.8 | ×2.27 | ×3 | ×3.14 | ×4 |
| Ripeness 3 and up against 1 | ×1.25 | ×1.25 | ×1.25 | ×1.25 | ×1.25 | ×1.25 | ×1.25 | ×1.25 |

The normal game's curve is close to Balatro's. Inside a depth ours is gentler: ×1, ×1.3, ×1.6 against ×1, ×1.5, ×2.

**Bot by Ripeness.** Two separate sweeps: this one (v1.188, 40 runs a cell, bot tools off) and the balancing window's (v1.189, 50 runs, pets and tools on, `BALANCE.md` on `claude/nifty-brown-ojoa6f`). "Strong" starts with Treasure Hunter and Grand Finale (`hunter`, `gfin`), two of the best Fusion I charms.

| Ripeness | Normal start, v1.188 | Dies on depth 1 | Normal start, v1.189 | Strong start, depth | Strong start, wins |
|---|---|---|---|---|---|
| 1 | 5.08 ±0.30 | 0% | 4.87 ±0.28 | 6.88 ±0.33 | 28/40 (70%) |
| 2 | 4.55 ±0.31 | 0% | 4.39 ±0.26 | 7.40 ±0.28 | 35/40 (88%) |
| 3 | 3.62 ±0.28 | 0% | 3.91 ±0.31 | 6.99 ±0.28 | 28/40 (70%) |
| 4 | 2.06 ±0.30 | 30% | 2.85 ±0.32 | 6.32 ±0.40 | 24/40 (60%) |
| 5 | 1.73 ±0.24 | 33% | 1.99 ±0.22 | 7.47 ±0.13 | 25/40 (63%) |
| 6 | 1.75 ±0.25 | 43% | 2.41 ±0.25 | 7.16 ±0.27 | 27/40 (68%) |
| 7 | 1.83 ±0.24 | 33% | 1.97 ±0.23 | 7.22 ±0.21 | 25/40 (63%) |
| 8 | 1.90 ±0.21 | 20% | 1.84 ±0.20 | 6.30 ±0.30 | 10/40 (25%) |

- **Both sweeps agree:** the big step is Ripeness 3 to 5, and 5 to 8 look the same from a normal start, because most runs die before the later rules matter.
- **3 fewer drops is the main early killer.** It costs the most before the run owns anything. A person aims better than the bot, so expect fewer depth 1 deaths, though the real runs also show 30% dying on depth 1 at Ripeness 6 to 8.
- **A strong build hardly notices Ripeness 2 to 7.** Those win rates are within noise (about ±7 points each). Only 8 clearly bites.
- **None of our levels touch the items themselves.** Three of Balatro's do, which changes what you buy.
- Balatro moved the same way in 1.0.1: Gold lost its smaller hand size and gained Rental, and the early antes on harder stakes were eased.

**Ladder to test (judgement, list first, needs the user's go):**

1. The normal game.
2. 1 coin less a jar (as now). Check it again if jar pay changes.
3. Targets climb: ×1 at depth 1 to ×1.5 at depth 8.
4. Some shop charms can't be sold (30%, as Balatro).
5. 2 fewer drops (now 3, at level 4).
6. Mini boss every depth from 5 (as now).
7. Targets climb more: up to ×2.5 at depth 8.
8. Bosses start in phase 2, a second final boss (as now).

It drops the +1 shop cost and the lost charm slot. ×1.5 and ×2.5 are starting guesses. They stay under Balatro's ×2 and ×4 because our level 8 adds boss rules on top.

## 4. How this fits the real runs

From the balancing window's `BALANCE.md`: Ripeness 1 is won 17% of the time since v1.80, depths 2 to 4 are the wall, and a run past depth 6 nearly always wins.

- That is the same shape: too hard early, too easy late. A flat change (+25%, fewer drops) makes the hard part harder. A climbing target adds difficulty where runs are already safe.
- **Ripeness 1 may need the same treatment (judgement).** More coins helps the wall. If wins then climb too far, raise the last depths of `RSC` instead of taking the coins back.

## 5. Suggested order of work

1. Settle Ripeness 1 (coins or targets), since every other number moves with it.
2. Re-run the 10 low Rares and 6 low Legendaries at 100 runs with tools on, then propose changes.
3. Test the ladder with a normal and a strong start. A normal start alone can't tell 5 to 8 apart. To repeat the strong start: a `rbot.js` setup of `{"name":"strong R4","stake":4,"start":["hunter","gfin"]}` for each stake.

## Sources

- Rarity odds: <https://gameplay.tips/guides/balatro-rng-mechanics-guide.html>
- Pool sizes, Cavendish: <https://www.switchbladegaming.com/strategy-games/balatro-jokers-guide/>
- Jokers: <https://balatrowiki.org/w/Jokers>, <https://balatrowiki.org/w/Rare_Jokers>
- Shop weights: <https://balatrowiki.org/w/The_Shop>. Legendary odds: <https://balatrowiki.org/w/The_Soul>
- Targets: <https://balatrowiki.org/w/Blinds_and_Antes>, <https://balatrowiki.org/w/Green_Stake>
- Stakes: <https://dotesports.com/indies/news/all-balatro-stakes-in-unlock-order>, <https://www.pcgamesn.com/balatro/patch-1-0-1-experimental>, <https://balatrogame.fandom.com/wiki/Update_1.0.1f>
- Hades: <https://hades.wiki.fextralife.com/Boons>
- Slay the Spire 2: <https://gamerofpassion.com/slay-the-spire-2-card-win-rates/>, <https://metabot.gg/en/slay-the-spire-2/cards/win-rate>
