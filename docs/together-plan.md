# Play together: the hub, the lobby, the race, co-op, ranks (plan of 26 Dec 2026)

Asked for by the user on 26 Dec, to be planned whole so the hub is not redone later. Pictures (sideways, 844x411, drawn with the game's own `wu*` writers; the numbers in them are samples): `docs/together/`. Status: **part 1 (everything but co-op) built in v1.232, `together.js`; co-op built in v1.233, `coop.js`. The go was given on 26 Dec, with every screen in both upright and sideways**. Turned down: a stake for the loser.

## The hub
The Inbox button on the main menu stays, with its count. It opens one page with four tabs, on Inbox when something new waits, else on Play. Upright, the same parts stacked, tabs along the top.
- **Play:** a Race card and a Co-op card (each makes a lobby), then "Waiting for you": open lobbies to join, a run to continue, challenges to play in your own time.
- **Friends:** each friend with status, rank, head to head and Invite (online) or Challenge (offline). Requests and Add a friend beside it. The Friends tab in Profile opens this page, so there is one list.
- **Inbox:** invites, results, friend news. Challenges from v1.225 keep working and live here.
- **Ranks:** your rank and rating, last games, the ladder of friends, head to head.

## The lobby
- Race: 2 to 4 players. Co-op: 2. Invited friends get the pop-up with Join, from anywhere in the menu.
- The host sets the options, everyone sees them change. Any change makes everyone Not ready. Rules opens the full rules. Six emojis along the bottom, all 26 behind a hold.
- When every player is Ready: 3, 2, 1, on the server's clock, then all start together. Un-readying stops the count. The host can start with 2 or more seats filled.
- Leaving gives the seat back; if the host leaves the next player is host. No sign of a player for 20 seconds shows "Lost connection", and they can come back.

| Option | Race | Co-op |
|---|---|---|
| Length | 4 depths, 8 depths (the main game, the default), Endless | the same |
| Jar and Ripeness | what the host has open | the same |
| Who wins | Points (the most points, v1.303) or Fastest (first to beat the last boss, else furthest). Endless: Points only | |
| Sabotage | On or Off | |
| Rated | Yes or No | never rated |
| Target | | Easy ×1.6, Normal ×2, Hard ×2.4 of one player's target |
| Gifts | | On or Off |

## The race
- Everyone plays the same seeded run, each at their own pace, on their own phone.
- A panel beside the jar: a small picture of the rival's pile (sent every 1.5 s), depth and jar, share of the target, drops left, who is ahead. With 3 or 4 players it shows one and a tap goes to the next.
- Pop-ups over the jar when they clear a jar, beat a boss, fuse, or make a big fruit. In the shop and on the map the panel is a thin strip.
- Emojis: one tap, over their jar for 3 seconds, one every 2 seconds, with a mute.
- Out first: you watch the others' panels and can still send emojis, then the winner screen (as in v1.225, plus the rating change and Rematch, which takes everybody back to the lobby).
- **The end (v1.303, the user: "it should stop you at the jar the person lost and then give you a summary on who won based on the points"):** once everybody else is out, the last one in plays up to and with the furthest jar the others lost (`tgLim`), then the race is over. Already past it: a pop-up, then the result as it stood at that jar (`R.tgs`, a copy kept after each jar; `tgCut`). Points up to there decide (`tgPts`, `chMost`), with or without a length; a Fastest race goes by furthest and stops the same way. Who goes out early with more points can win. Beating the last depth still ends your own race. A room made before v1.303 keeps furthest wins.
- **The rules while you play (v1.303):** one list (`vsRu`, `challenge.js`) for the card at the start of a race or a challenge, a tap on the rival's bar (sideways the small strip opens first) and the Rules tab of Run Info. The bar says the points ahead or behind, and the last jar once it is known.
- A phone call or a lost connection does not end it: the run is saved and can be continued. Once everybody else has finished, a player who is away has 30 minutes, then counts as far as they got.

### Sabotage
Beat a mini boss or a boss to earn one at random, hold up to 2, throw it when you like. The target sees who sent it 2 seconds before it lands. One at a time on a jar; the next waits.

| Name | What it does to them |
|---|---|
| Rock | a stone lands in the jar |
| Blindfold | the Next fruit is hidden for 5 drops |
| Mirror | the aim is flipped for 3 drops |
| Padlock | tools are locked for 5 drops |
| Lights Out | the jar is dark for 3 drops |
| Gift | 3 extra drops |

All but the Gift reuse a boss's rule for a few drops, with that boss's minion as the scene.

## Co-op
- A jar each on your own phone, the same boss and fruit, **one shared target**. Both scores fill one bar in two colours, and both jars clear together.
- **Down, not out:** if your jar overflows or runs out of drops you are down. If your partner still clears it you are back for the next jar. Both down: the run ends.
- **High Five:** both merge within a second of each other: both merges ×1.5.
- **Send a drop:** give your partner one of yours during a jar. **Gifts:** in each shop send one charm or up to 5 coins.
- Shops are separate. The next jar starts when both have tapped Ready.
- Bosses with a win of their own (The Negative, The Rival kind, Helix, the toads) need their own co-op rule: left out of co-op runs (`CONO`, `rogue.js`). Anansi stays: whoever makes the fruit makes it for both.
- As built (v1.233): a jar starts, or is skipped, when both want it. Each player's own jar gives half of the target, so a contract moves only its holder's half. A gift is once before each jar, a drop as often as you like. A partner who is gone for 15 seconds in a jar leaves that jar at one player's target; one who quits leaves the rest of the run so. Not measured for balance: Easy ×1.6, Normal ×2, Hard ×2.4 are the plan's numbers.
- One shared jar on two phones was looked at and is not planned: the physics can not be kept the same on both phones over the internet, so it would lag and drift.

## Ranks (Elo)
- Everybody starts at 1000. Expected share `1/(1+10^((them-you)/400))`. K is 48 for your first 10 rated games, then 32. A draw is a half. With 3 or 4 players each pair counts and the change is averaged. Floor 100.
- Both ratings are read when the game starts, so both phones work out the same change. Races only, with Rated on. Results from before the update do not count.
- Ranks: Pip under 900, Seedling 900, Sapling 1000, Blossom 1100, Ripe 1200, Golden 1350, Overripe 1500.
- **Head to head** counts every race and challenge between two friends, rated or not, from this update.
- As before, a win here counts for no Ripeness. **No awards at all in a race or a challenge** (the user, 26 Dec): only solo runs and the daily earn them or move their counts. Co-op the same, until the user says otherwise.

## How it is built
- New file `together.js` (rooms, lobby, live line, ranks); `challenge.js` keeps challenges, the log and the winner screen. Tables for options and sabotage, so a new one is one row.
- New database path `room/<id>`: host, mode, options, players `{name, ready, seen, rating}`, start time, one live line a player (depth, jar, score, drops, pile, log) and one short list a player for emojis, sabotage and gifts. Only its players read it. **One new block of rules for the user to publish, written to cover co-op as well, so it is published once.** Rating goes in `pub/<uid>/v`, which the rules allow already.
- The co-op target is the one check in `engine.js` where `js>=J.quota` clears a jar, plus phases and bars that read the share of the target.
- Tests: two browsers against a pretend database, both shapes, a lost connection, a quit at each step. Then two real phones.

## Order
1. Hub, Friends, lobby, race with emojis, sabotage, the three lengths, ranks and head to head. For 27 Dec.
2. Co-op, in its own window: it touches how every jar and boss is won. Its card and lobby are designed above, so nothing in the hub moves; the card appears when co-op works. Done 26 Dec, v1.233.

## Challenger Score and accept first (the user, 27 Dec: go; not built yet)
**The ask:** a score of its own when playing against somebody, apart from the points in the jar, revealed at the end. Never the highest merge or the biggest fruit (it shuts out small builds), only what every build can do. The user's own ideas: fewer drops, tiers over the target, the boss beaten in fewer drops. Their worry: fewer drops is not always better, a player may be building up a jar on purpose.

**Proposed, per jar:**
| What | Points |
|---|---|
| Jar cleared | 100, mini boss 150, boss 200 |
| Over the target | 10 at 125%, 20 at 150%, 30 at 200%, 40 at 300% or more |
| Boss beaten in fewer drops than the rival | 40. Drops count on bosses only, so building up a normal jar costs nothing |
| Style, only your best one each jar | 30: Quick (a third of the drops left), Big Finish (half the target in one combo), Skyscraper (cleared with the pile over half the jar), Tidy (5 fruit or fewer left), Demolition (10 fruit destroyed), Chain (a combo of 5) |
| Contract signed and cleared | 30 |
| Close Call: cleared on the last drop | 20 |
| New best %: a higher share of the target than any of your jars before it (140%, then 180%) | 15 |

Never counted: biggest fruit, highest merge, raw score, fusions, coins.
**The reveal:** the winner screen counts one row at a time for both players, the total last. During the run nobody sees it.
**Decided (the user, 27 Dec):** the highest Challenger Score wins.
- **At the start** of a challenge a screen defines every row, so you know what to aim for.
- **During the run** a page shows your own score only, row by row, each with an (i) that explains it. The row that needs the rival (boss in fewer drops) reads *hidden* until the end.
- **After every jar** (or depth) a screen shows your progress: what this jar paid and the total.
- The page, as the user drew it: Jar cleared (i), Over the target (i), Boss beaten in fewer drops than your rival (i): hidden, Style, only your best one each jar (i), Contract signed and cleared (i), Cleared on the last drop (i), New best % (i).

**Accept first:** a challenge is sent and waits. Nobody can start, the sender included, until one friend has accepted. The 7 days start then. Not answered in 48 hours: it ends, nothing lost. A race already works like this (everybody is in the lobby). Needs new rules for `chal` in `database.rules.json` (an accept entry, no start before one, room for the score): published once by the user, for both parts together.
