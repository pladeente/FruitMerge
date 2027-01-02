# Run bot (balance measurement)

Kept in the repo (the user, 15 Dec) so every session measures with the same bot and old numbers stay comparable. The game never loads these files. How the bot plays: `DESIGN.md` "Whole-run bot". Findings: `BALANCE.md` at the repo root; re-measure only items or mechanics that changed since.

**The bot's browsers have no internet** (`--proxy-server=127.0.0.1:9`, only localhost works): since v1.284 a finished run sends its own score, and on 30 Dec the bots put 2,398 "Player" scores on the real leaderboard. Keep it in every new script.

Run from this folder (Playwright and Chromium are pre-installed in the cloud container; `NODE_PATH=$(npm root -g)`):

1. `node srv.js &` serves the repo on port 8123 (run it as a background task).
2. `node gen.js` and `node genT.js` refresh `items.json` and `tools.json` after items change.
3. `node rbot.js <setups.json> <runs> <workers> <out.json> > out.txt 2> out.log`: 4 workers, about 0.8 runs a second. Pages reload every 10 runs, so do not edit the game while a sweep runs.
4. `node ana.js <out.json> all` prints tier means and outliers; `python3 bal.py <out.json> <section.md> [setups.json]` writes the tables for `BALANCE.md`.

Raw results: `res-2026-12-15-items.json` (the item sweep in `BALANCE.md`, every run with its end charms) to pool with reruns or compare later.

Setups: `sAll.json` every charm, pet and Orchard item alone (333); `sT.json` tools and active charms with `tools:true` (the bot then uses actives and tools); `sF2.json` each new fusion (v1.175) against its parts. A setup is `{name, start:[ids], noPet, ban, tools}`.

`PRE='...'` (an environment variable) is JavaScript run in each page before the runs, to try a rule change without editing the game. `sJS.json` is every Ripeness on the Classic Jar and every starting jar at Ripeness 1, with pets and tools. To keep editing while a sweep runs, serve a copy of the repo (`git archive`) and point `PORT` at it.

Overnight sweep: `python3 tools/bot/night.py 2026-12-22T21:00` (stop time in UTC) runs every setup in `sAll.json` with tools, active charms and aimed Booms (`aim:1`) in small chunks until then, or for 108 minutes a call (a command here can last 2 hours), and picks up where it stopped. State in `tools/bot/night/` (`res.json`, `sha` = the commit measured).

`seeded:1` in a setup plays run i on seed `bot<i>` (`from` = the first seed), the same for every setup: use it for old against new (`BALANCE.md` "Seeded runs").

Old against new, step by step: put the same setups with `seeded:1` in one JSON file, unpack each version into its own folder (`git archive <commit> | tar -x -C <folder>`), serve each on its own port (`srv.js`), run `rbot.js` once per version with `PORT` set to it, then compare run i with run i (same seed). Both versions must have the same bosses: v1.197 added 14, so older runs do not compare with newer ones, even on the same seeds.

`node newtools.js` (v1.307) tests every rule of the new tools in a real jar, drawing on, on six bosses too: run it after a change to them.

## Three bots (24 Dec, the user) and one-jar tests

`skill` in a setup picks the player. **1 simple:** a new player, aims loosely, misses pairs, buys on a whim, no tools. **2 average** (the default): the bot of every result before 24 Dec. **3 great:** plans each drop (the merge, the chain it could start, the next fruit, the height), swaps its weakest charm for a better one, rerolls, takes the best charm of a crate. Put the same setup in three times with a different `skill` and `seeded:1`: all three play the same seeds, in one run of `rbot.js`. They get the same shops, crates, bosses and fruit order, then their choices part ways. `skills.json` is the three with no start item. First check, no start item, Ripeness 1: simple 2.3 depths and 0 wins of 20, average 5.3 and 5 of 40, great 5.7 and 11 of 40. Great against average on the same 40 seeds: +0.36 ±0.72 depths, so its lead is not proven yet: it needs more seeds, and probably a better shop. All three on 20 seeds take about 4 minutes with 4 workers.

Since 24 Dec a seeded run repeats exactly (the dice and the jar's zoom follow the seed), so older seeded results do not pair with new ones: measure old and new again together.

`node jar.js <port> <seeds> <out.json> [sets.json]` measures what an item does to one jar (`BALANCE.md` "One jar at a time"). Use it first: it shows in minutes if an item fires at all or costs points.

## Boss placement test (`bosses.js`, 23 Dec)

Spawn (25 Dec): `SPAWN='{"pe":2,"vp":1.5,"vt":3}' node bosses.js play ... spawn` plays his jars with other numbers than `BOSS.spawn`. `spawnstun` aims at the match with the most toads round it. His rows carry `sp` = [his bar, toads, toads stunned] at the end.

Which boss is how hard at which depth, on the same builds. `collect` plays whole bot runs on seeds `bot0`, `bot1`... and saves every boss jar at its start. `play` puts every boss on the same saved jars, seeded: same fruit order, curses and dice for each. `table` prints the share of jars lost. Commands and the player variants are at the top of the file. Before a long run, check that a jar with an impossible target counts as lost: the first version read every loss as a win, because `G.over` is only set after the defeat scene.

The jar's zoom runs on `performance.now()`, so a jar played twice drifted a little. `bosses.js` now runs that clock on game time and repeats exactly (114 of 114 jars). `rbot.js` does too since 24 Dec. Results of the night of 23 to 24 Dec: `res-2026-12-24-bosses.json`, `{boss:{depth:[jars, lost, {reason: jars}]}}`, table in `BALANCE.md` "Boss placement".

The Reaper's Mark of Death (24 Dec 2026): `MARK=n,take node bosses.js play <states> <per depth> <workers> <out.json> reaper,reapmark` plays his jars with other numbers than `RPMK` (`MARK=5,0` = marks that cost nothing, the baseline). `reapmark` drops a match on the marked fruit, `reaper` ignores the mark. Each result has `mk` = `[marked, saved, taken]`. To get more jars from few builds, repeat the states in the file: each copy plays its own seed.

## A changed boss, old against new (`oldnew.js`, 27 Dec)

Makes builds full of chosen fruit out of saved boss jars and compares two copies of the game on them, jar by jar. Commands at the top of the file. Used for each batch of `docs/boss-variants-plan.md`.

## Item check (`check.js` and `unit.js`, 26 Dec)

- `node check.js <port> <seeds> <out.json> [ids or i/n]` plays the same seeded jars with and without each item and lists the ones that change nothing. `KITS=gold,rocks,pets,boom,high,over,big,odd,throw,fast` picks jars that suit an item, `WITH=id,id` adds partners to both sides, `SEC=60` stops after a minute (run it again to go on). An item listed as "nothing changed" usually needs the right kit: try that before calling it broken.
- `node unit.js <port>` tests shop prices, coins, levels, growth and caps directly. Run both after any change to items.
- Never set `R.dev` in a jar that tests items: a dev run counts no events, so Gold Standard, Fort Knox and Compound Interest look dead (`bosses.js` and `jar.js` still set it).
- A skill node can also point at the wrong id (Tail Grip, v1.233.2): compare every `ro.sk('kind','id')` with `PTR`.

## Builds (26 Dec)

`node builds.js <port> <seeds> <out.json> builds.json [names]` plays a whole build against each of its items alone and against the build without each one, on the same jars. `link` over 1 means the items help each other. `w` in `builds.json` says how a build is played (stack high, wait, drop fast, leave the tools alone). `SEC=60` stops after a minute, and the same command goes on from there.

**The pile starts four jars old.** The pile stays in the jar for the whole run, and in an empty jar even a player who avoids every merge only gets about halfway to the line. So `jar.js`, which starts empty, can not judge High Wire, Balcony, Brinkmanship, Gargoyle or anything else about height.

Then `node tools/synergy/make.js <out.json>` puts the numbers in `docs/synergy-map.md` and on the page.

## The wiki's chances

`node tools/synergy/odds.js` runs the game's own shop and crate code (about a minute, four processes) and writes `tools/synergy/odds.json`. Run it again after any change to rarities, slots or offers, then `node tools/synergy/make.js`.

## Contracts and curses one jar at a time (`jars.js`, 28 Dec) and the graph

`collect` saves jars from whole runs, `ct` and `cu` play each saved jar without anything and then with every contract or curse, on the same seed, `table` prints drops and jars lost. The steps are at the top of the file. `sign` in an `rbot.js` setup makes the bot sign contracts (1 = all, or a list of ids), and each run keeps `lg`, its jars one by one. `python3 graph.py <folder>` turns the results into the wiki's Balance page (`tools/synergy/page/balance.json`); the file names it wants are at its top. A command here ends after 2 hours: every step carries on from its own output.
