# Lou and Big Bev, two drafts (1 Jan 2027)

Four stills for Dee to judge. **Art only, nothing in the game uses it, nothing is animated. Waiting on Dee's yes.** Never merge this branch: `art/` on main would be published by Pages. Drawn against v1.301 with the kit of the other four (`tools/tygar/kit.py`).

| File | What it is |
|---|---|
| `lou-1-meeting.png`, `lou-2-flush.png` | Lou: met outside her dunny, then the flush |
| `bev-1-meeting.png`, `bev-2-seeds.png` | Big Bev: met in the rainforest, then the seed tray |
| `src/` | `python3 stills.py <folder>` draws all four. `lou.py`, `bev.py` the portraits (136x114, Bev 138x132: bigger on purpose), `places.py` the two places, `close.py` the two screens, `ui.py` mock-up boxes in the game's font |

Stills are sideways only, 246x120 cells seen (270x144 with the 12 spare), 6 times as big. Upright comes with the animation.

## From Dee
- Lou must be more than "removes an item", "maybe something behind a minigame".
- Bev: the rarer the Orchard item, the more seed levels, and the player gives them out with + and -, in any order. 
- Two frames of each before the go-ahead.

**Everything below is a suggestion, and so are the names and every line they say.**

## Lou, a green tree frog
Marks from Australian Museum photos: gold eye with a level pupil, fold of fat over the eardrum, pale lip, white flecks, round toe pads. Headscarf, cat's eye glasses on a chain, housecoat, one rubber glove. Her animal is a redback (the others have a hen, an ibis, baby rabbits, a seagull). Smooth and bright green, so never taken for Spawn.

**The flush.** You pick what goes in: one of the next boss's two curses, or a piece of Spanna's junk. It goes round the bowl. Pull as it crosses the gold. Three pulls, each round faster and the gold shorter, about 12 seconds. One button: tap, click or A.

| Good pulls | What you get |
|---|---|
| 0 | It comes back up, you keep it. Nothing else lost |
| 1 | It is gone |
| 2 | Gone, and the pipes cough up 1 Uncommon thing |
| 3 | Gone, and you take 1 of 3 Rare things from the pipes |

- Nothing bad to flush (rare: every boss brings two curses): the same game for the prize alone.
- No coins go in and nothing is staked, so it stays clear of the gambling rule in `docs/characters-plan.md`.
- What you owe Tygar can not go down: with loans up to 500 it would be free money.
- The other minigame thought of: redbacks pop up under three seats and you flick her tongue at them.
- To settle when built: a pair of curses (Ripeness 7 on), does one flush take both.

## Big Bev, a southern cassowary
Marks: tall casque, pale blue face, cobalt neck, red nape, two long red wattles, loose black feathers, a dagger on the inner toe. The hen really is bigger with a taller casque, and the male really does mind the chicks: he is behind her with three. Her feathers are worn like a fur coat, with pearls and a hibiscus. She holds a blue quandong, what they eat.

**The trade.** She swallows one Orchard item for good. Its rarity sets the seed levels:

| Common | Uncommon | Rare | Fusion I | Fusion II |
|---|---|---|---|---|
| 3 | 4 | 6 | 8 | 10 |

Rests on `rogue.js`: a first seed level costs 3 coins (`SDC`), an Orchard item 4 to 5, 5 to 6, 8 to 9, 12 and 15. So about twice what the item's price buys in first levels. All on one fruit is worth more (6 levels from nothing cost 48 in the shop): that is the good play. Not run through the bot.

- Ten fruit, Strawberry to Watermelon (Cherry has no seed). Nothing counts until Plant is pressed, and it waits until every level is given out.
- She can not come when you hold no Orchard item: her turn goes to another, as the others do.

## Checked
Every picture looked at in full and in parts at 9 to 12 times. Not checked: a phone, the game itself, upright.
