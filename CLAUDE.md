# START HERE (every session reads this; keep it short)

This file is loaded into every message: keep it under about 20 KB and put reference material in the topic files below, never here. The user starts each window with `/pickup` (`.claude/commands/pickup.md`).

1. **Find the latest work first.** `git fetch origin`, `git branch -r --sort=-committerdate | head`, `git log --oneline origin/main -3`. A session branch (`ccr-` or `claude/`) newer than main may hold unmerged work: read its last commits and its "Now". If two disagree, ask the user which is current.
2. **Read "To do next" and "Now"** below.
3. **Read only the topic file the task needs** (table below), and only the part needed: grep the heading or name (art is the exception: read the art sections in full). Lines are long; use `grep -n -o '.\{0,80\}name.\{0,80\}' file` instead of printing whole lines.
4. **The standard is the bosses:** time, effort and care in everything (checklist below, detail in `ART.md`).
5. **The wiki (`docs/synergy-map.md`, `/wiki`) comes first for anything about play:** before proposing or changing an item, boss, curse, contract, jar, fusion or skill, before any balance work or reading of run data, and when hunting a bug in an item, grep each name involved and read what it connects to. A change to an item changes its lines there in the same commit (the Almanac's boss pages are made from them). **The page itself is only updated when the user runs `/updatewiki`** (the user, 27 Dec: saves tokens): suggest it when a few changes have piled up, never do it at a merge. Not needed for art, music, menus or accounts.
6. **"Bends" means Balatro-style rule bending:** an item that changes how the game works (what merges, what counts as what, scores twice, changes over time, changes the physics, growing multipliers based on meeting charm requirements.) and is more fun, not always just bigger numbers. New items go list first (name, what it does, its scene), build after the user's go, then the run bot old against new.
7. **The moment a task is done, tick it in "To do next"**, commit and push. **Before the window fills up** (or on "handover"): update both lists, commit, push, tell the user to open the next window with `/pickup`. Finished work leaves "Now" (the `LOG` in `app.js` and git keep it).

## To do next (the one list; `/pickup` starts at the top open line)

The user (22 Dec): one task per context window (token use), a bug scan before anything new is built, and a task is crossed off the moment it is done: tick it (`[x]`, date, version) in the same commit as the work and push, never at the end of the window. Ticked lines go once the next task is done (keep the last two). A new ask goes on this list straight away, as the next plain number where it belongs. **Plain numbers only, never letters, and call a task by its name to the user** (28 Dec: they could not follow 0o and 0k). A ticked line loses its number.

- [x] 29 Dec, v1.269, on main: **the 21 awards and looks** kept out of the Daily shop (`docs/daily-shop-stock.md`, last section; `award-looks.js`), counted from the update, and **Mooleywonk** 1 in 8, never the last 3 drops (his phase 2 odds are as before). To judge on the phone
- **To judge on the phone, on main:** the loading screen (v1.267.3; never merge `claude/loading-screen-art-dkfdg9`, its `art/loading-screen/film/NOTES.md` says how to remake it), Helix and Booms and the Cuckoo's falling egg, the Hermit Crab and the Mealybugs' wool, Golden Fry, Spawn past 40 drops (50 toads can hide the fruit), and the 3 "Show me" demos (`demo.js`: Spawn, The Masks, Citrus Leafminers; no more are made before the user has judged them, 44 bosses, 35 curses)
- **Pinned (the user, 29 Dec), do not bring it up until more play testing: Helix and Booms in a row.** Boom Fruit may counter her: few players hold many, and it was a Ripeness 1 run. If it needs an answer, the user's thought is something later in the run that counters Boom, not a change to her. Facts: once she holds nothing, each Boom drop costs her about 7.5% (5% starving, and she grabs every 2nd one for 5%)
- [x] 29 Dec, v1.268, on main: **Golden Fry**, the user's fusion (Golden Berry + Small Fry, `BALANCE.md`), and Lucky Clover redrawn like its Daily shop picture. To judge on the phone
- [ ] **1. The user's dialogue edits:** the Dialogue tab is live on the icon audit page (28 Dec). When they say they are done, or at a release: `db_list` of `talk`, then `node tools/talk/talk.js pull <file> --write`
- [ ] **2. The contract's new look (the user, 28 Dec):** they draw it on the page of `/iconeditor` (kind Screens, Contract, 214x262). When they say it is done: `tools/icons/README.md` "A screen", both ways up
- [ ] **3. Sideways map text cut off, waiting on the user's pick (mock-ups shown 28 Dec, nothing built).** Not on the user's Pixel (844x411 at density 2.625, all tickets and curses fit): measure at that density, at 1 the text is far bigger. It shows on small phones (640x360 with Hall Pass), short windows and, names only, on PC shapes (1280x720). `wuMap` in `wide-ui.js`. Curse names: two lines in the half rows. The ticket's rule: 1, Run map becomes a small button beside the map (two tickets still cut at 640x360), or 2 (suggested), on screens under 312 cells high the button has only the ticket's name and "Tap for the rule", and opens the ticket card that is already there (`wusk`)
- [x] 29 Dec, v1.269: **Dailies**, all built (Buds, the streak, the Daily shop, Daily all time, the award looks)
- [ ] **5. Every icon at 24x24** (the user, 25 Dec). Rules `docs/icon-style.md`, list `docs/icon-list.md`, workshop `tools/icons` (its `README.md`; **`/iconeditor`** opens the page, reads what the user did and saves it). **Upgrades are the normal object, no joke; charms and fusions can be a little silly. Every icon the user passed or drew is locked in `add.py`: never redraw one unless they fault it**
  - [ ] The user goes through them in their own time: `/iconeditor` brings in drawings and faults (28 Dec, v1.259: 30 drawings in, 55 of 577 checked). What they pass or draw moves to the page's purple Reviewed by itself. The crates match the opening animation (`CRSP`, `icons.js`): change one, change the other. Seven skip tickets move (`PXA24`, `tools/icons/draw/anim.py`)
  - [ ] Then the skins' awards (New unlockables, 10)
- [ ] **6. Item check, then the synergy map (the user, 26 Dec).** Tools: `tools/bot/check.js` and `unit.js` (`tools/bot/README.md`)
  - For the balance step (item check of 26 Dec): Treasure Hunter (Magpie 0.75 to 0.5 a gold fruit), Cyclone (Metronome's long combos only while it runs), Sleight of Hand (Juggler only when it is used itself), Bloom (no Sprout), Greenhouse (Abacus capped at +5)
  - [ ] **The wiki (the user, 26 Dec: "the core and fundamentals of this game").** Never an audit: no cuts, no verdicts, every line true in the code. Fix nothing it turns up until it is built (27 Dec): list it. The user reads it bit by bit, so it never holds up the next step. How it is made: `ARCH.md` "The wiki". Page: https://claude.ai/artifact/Whc84Z15PmWNRpK5Ec2LRm. A new item needs a line in `links.txt` and a place in `mechanics.txt` or `themes.json`, then `node tools/synergy/make.js`. Listed, not fixed: `RULES.md` has old numbers (16 jars, now 19)
  - [ ] When the user uploads an export of runs: check `runlog` is filling, then `node tools/synergy/plays.js <file>`, check each pair in the code and add it to `links.txt`. For the balance step: aimed items a little higher (`BALANCE.md` "Still to measure")
- [ ] **7. Ripeness 6 to 8 harder.** Ripeness 6 and 7: once the user has played v1.262, a short list of ideas for them to pick from (new decisions, not higher targets), nothing built or tested before the pick
  - [ ] **Ripeness 8 truly hard (the user, 26 Dec; after the bosses).** Won by knowledge and creative building, never set by a win percentage. `docs/ripeness-8-plan.md`, its proposals wait on the go. The user's idea (27 Dec): fewer items in a shop as a way to make it harder
  - The easier start (v1.262, `RULES.md`) keeps two ideas in reserve (the user): phase 2 a little later at the first Ripenesses, 1 more charm in the shop
- [ ] **8. Every boss: fruit variants set it off, and a new phase 2 move where phase 2 was only faster (the user, 26 Dec).** `docs/boss-variants-plan.md` (batches 1 to 4 and the finals done; 13 to go, on hold). **Reactions must not make bosses easier: one fruit is the way out, the rest feed the boss, phase 2 never softer than today. A final boss has no way out at all, every reaction feeds it (the user, 27 Dec).** Check each batch old against new (`tools/bot/oldnew.js`)
  - **On hold (the user, 27 Dec: pin it), start only when they bring it up:** the 13 bosses with reactions only (Fog, Padlock, Mirror, Cold Snap, Masks, Grandmaster, Portrait, Kraken, Maestro, Slick, Lodestone, Bleak Night, Negative): list first, build on the go. Later, with the user: the difficulty and the fruit (rocks against the Vise)
- [ ] **9. Music and sounds (the user is composing, 23 Dec):** a track for every boss, sounds for each boss's moves (only on a move, never at random; the v1.199 set is off), crates (one sound for each part and rarity) and new merge sounds and sound sets. The user works from a private page of clips and timings (Overripe music desk, https://claude.ai/artifact/KAdAWmCKcevXJMumnjS486). One song a boss, playing straight through phase 2 (the user, 23 Dec: no fades, and it can be an OST), named after the clip (`kraken`). Only The Maestro has a second file, his faster phase 2. When files arrive: a music player in the game, files loaded only when needed, a music volume in Options. Full songs that loop, not clips. Made so far: Bleak Night 2:46, The Weaver 3:02, The Maestro 2:11 plus a faster phase 2. The Maestro's tempo is fixed: 102 bpm, then 136 (`music/README.md` on the Duet branch; his player `MAEM` is in the game).
- [ ] **10. The new unlockables (the user, 23 Dec; no longer waiting on balance, 25 Dec).** Drawn, not wired in, on `claude/overripe-art-pack` (never merge it whole). Each folder's notes have the ids, wiring steps and unlock ideas. The user picks the award for each first: list them, wait for the go. A look can also go in locked with no award through `SOON`.
  - [ ] 19 profile pictures for a Ripeness 8 win with each jar (`art/profile/NOTES.md`)
  - [ ] The Hardcore set: picture, frame and the new title Bare Bones (same notes; its look `tx-hbb` is in `art/profile/titles.css`)
  - [ ] Awards for the 14 new bosses (the user, 23 Dec): 24 drafted in `DESIGN.md` "Awards for the 14 new bosses", waiting on the user's pick
- [ ] **11. The rest of the Duet branch** (`claude/awesome-heisenberg-64yxr6`, never merge it whole):
  - [ ] To ask: the Animated label for the six older backgrounds (redrawn in v1.198) that did not move before
  - [ ] The mascot: tips at Ripeness 1 only, named Cocky (24 Dec). The red-tailed black cockatoo replaces the fruit fly (Dee, 23 Dec): ten sprites and wiring notes on `claude/project-thread-3kxrss` (`art/mascot/cockatoo/NOTES.md`), art only; the older plan is `art/mascot/fruit-fly-notes.md`
  - [ ] Dee's mechanic ideas (end of `art/bosses/README.md`): list first
  - [ ] 28 Dec, two Duet prompts given to the user, art only: 8 charm scenes (`art/charm-scenes`) and three map characters, one portrait each (`art/characters`). See if a branch came back. 61 charms still have no scene of their own (`docs/item-animation-audit.md`, list checked in the code on 28 Dec)
- [ ] **12. Items** ("Items after that" in "Now"). List first. Also the user's (27 Dec): more items of the kind "every time you do X, Y gains +Z Mult", and charms whose active is based on time. And (28 Dec, "might"): a chance charm, 1 in 4 fruit of size 4 or smaller you drop takes no drop, to fuse with Lucky Clover or another
- [ ] **13. The rest of Social, after all the content above (the user, 23 Dec):** a weekly boss, gifts and curses, and 5 social frames, drawn (`art/social/NOTES.md` on the Duet branch) (`DESIGN.md` "Step 15, social").
  - [ ] Daily scores against friends (step 6 of the plan of 25 Dec)
  - [ ] Low priority: push notifications (only two people play for now). Dropped: watching a friend's game afterwards
  - [ ] **Challenger Score and accept first (the user, 27 Dec):** a score of its own against other players, revealed at the end, and a challenge must be accepted before anybody can start. The user's go and rules are in `docs/together-plan.md` (last section): highest Challenger Score wins. Next up, batch 3 is done. A target screen with only your own score (rival rows read *hidden*), and a progress screen after every jar. Needs new database rules
- [ ] **14. Balance, on hold (the user, 25 Dec: too much of it lately; skip it until they bring it up).** What is left: whole runs old against new with the three bots (`skill` in `tools/bot/README.md`) on the same seeds, then a full seeded sweep, overnight. Drumroll (Uncommon) won 42% alone but 13% at +0.15: measure it on more runs before a nerf.
  - **Pinned for then (the user, 27 Dec):** The Storm and The Wilt are too easy (the user: a 92% win rate). Builds with good synergy somewhat harder to get (this changes offers: list how first)
- [ ] **15. PC and Steam:** on the shelf, no rush (the user, 23 Dec). Plan: `docs/pc-steam-plan.md`.
- [ ] **16. The user's fusion ideas:** they fill in the Fusions tab. When they say they are done: `/iconeditor` reads them (`tools/icons/README.md` "The Fusions tab"), list first, build on the go. 93 of 199 charms have no fusion
  - **Pinned (the user, 29 Dec: "I'll keep playing and think about it later"), do not bring it up:** how charms show in a full jar when all fire on one merge, each keeping the Early Bird idea. The five options are in `docs/charm-clutter.md`. Build nothing before their pick
  - [x] 29 Dec, v1.270, on the session branch, not on main yet: **the first four charms** (Smash Hit, High Flyer, Double Bubble, Cactus Garden). To judge on the phone
  - [ ] **Build all 64 ideas on the Ideas tab (the user, 29 Dec: "You can build all of the ones in the audit. Do them 10 at a time, focus on merge animations but if you can't do merge animations you can make a jar animation").** List: `tools/icons/ideas-go.json` (`b` = batch, `u` = their note, `r` = a settled question), an idea leaves it when built. Every scene is a splash where it fires (`splash.js`), a jar animation only where nothing merges. Each batch: rules, scenes, icons, both ways up, bot, wiki lines, then push. **Batch 1:** the 8 fusions of the first list, Helium, Full Punnet. **Batch 2:** Coiled, Bridge, Static, Tether, Pogo Stick, Jack-in-the-Box, Power Line and 3 more
- [ ] **17. A power scale on the wiki (the user, 28 Dec: "I'll need to do a power scale", start only when they bring it up):** a fusion's power by how likely it is to be had, two Commons lowest. Their sketch, weakest first: CxC, then CxU and UxU, then CxR and UxR, then anything with a Legendary, then Fusion II. The odds are in `BALANCE.md` "Golden Fry"
- [ ] **18. An animated name for Sare:** the user draws it (sent: her name in the game's font, 45x15, and a 64x32 canvas, 29 Dec). When frames or a GIF come: `PTL` in `app.js`
- **The order for play changes (the user, 26 Dec: go):** the item check and wiki (6), the bosses six at a time (8), Ripeness 8 (7), then balance (14). No new items or bosses until it is done; looks, music and co-op may go on (`docs/ripeness-8-plan.md`, "Order of work").
- To judge on two real phones: a race, a co-op run, whether co-op's targets feel right (`docs/together-plan.md`)
- **Code sweep: shelved (the user, 28 Dec), do not suggest it again.** Dead code and working scenes stay as they are: a sweep risks new bugs for nothing the user would notice. Speed work only where the user feels it slow on the phone, one scene at a time (`cost.js boss=<name> v=1`)

## Now

- **Branch:** `claude/admiring-newton-oepbhe` (main is at v1.269, 29 Dec). Before it: `claude/zealous-mayer-v75w6j`, `claude/modest-clarke-50je8s`, `claude/vigilant-hamilton-awo1v5`, `claude/tender-fermat-i92si4`, `claude/wonderful-goodall-vmcuac`, these on main. The wiki page is at v1.268. Spanna's and Dodgy's art sources (`art/regular`, `art/swindler`, needed to redraw a pose) are only on `claude/amazing-albattani-jk2gr3`: never merge that branch whole. To judge on the phone: following Dodgy's cups at each speed, the five junk icons. To judge on the phone: the curses and their contracts (they have no sounds yet: the user composes). To ask: should the pay of the 16 older contracts be graded the same way. The icon window is `claude/great-ptolemy-kmdmpw`: `icons24.js` and `tools/icons` belong to it while it is open. UI size Large is out for now (the user). For the user to judge: v1.144.6 to v1.240, the bag items' scenes and sounds (`counters.js`, `bagfx.js`) included. The Duet art (`art/`, `music/`) is on `claude/awesome-heisenberg-64yxr6`, `claude/overripe-icons-wxwmxn` and `claude/overripe-art-pack`, not on main (Pages would publish it): never merge those branches whole.
- **The user's phone is a Pixel (Android)**, played with Screen direction on Horizontal: test at 411x844 turned. Bleak Night's 1 fps is fixed there (v1.208.1, confirmed by the user: a short dip to 32 fps as he arrives, then back up).
- **v1.253, to judge on the user's phone:** no more frame dip as a fruit is dropped.
- **v1.197, to judge on a real phone:** the Maestro's tap timing, reading the Masks in phase 3, Bleak Night on a full pile, the Portrait's fixed art. Never paired under the Orchard Queen: the pairs in `CLASH`. Know-It-All and the other every-boss awards now need the new ones. Handover notes and each boss's own bot numbers: `docs/boss-wip/<boss>.md` (kept, the user, 23 Dec).
- **The user's call:** 12 regular bosses have no counter (Mirror, Hourglass, Rot, Gambler, Twins, Quarry, Wilt, Masks, Grandmaster, Lid, Sky Whale, Mooleywonk).
- **Offered, not asked for** (v1.186.4): on the Clockwork Jar, Free Sample does nothing and Photo Finish still says drops.
- **Items after that** (`DESIGN.md` "Items list draft", list first, built nowhere yet): the size charms Puffed Up and Deflated (both tapered); the cursed batch (Tarot 1 in 8, the Pressure Cooker redo, the upgrade renamed First Bite, Spiked Collar: no pet limit, pets start at level 1); then the cursed award. Ideas kept: charms that give usables (Tree of Death); the Mealybugs' sticky wool used again in a charm or a boss (the user, 28 Dec).
- **Queue:** steps 1 to 13 done (stackable charms too). 14 (The Syrup phase 2, The Leech) dropped until the user brings it up. 15 social waits (started on the Duet branch). 16 on hold. Perishables on hold, exotic fruit charms on the backburner. Notes: `DESIGN.md` "Queue notes, steps 12 to 16".
- **Balance:** on hold. When it comes back, its own window (`BALANCE.md` "Still to measure", bot in `tools/bot`). The pet share of shop offers stays (the user, 15 Dec).
- **Run reports:** the user may paste an `OVR1:` code (account Dee): decode as `ARCH.md` "Run report" says and analyse it for balance.
- **Do not:** turn the boss layer cache back on (`FXLC=0`); change how items are offered (crates, shop, steering) without being asked; build or delete The Chef (shelved, the user may use him later: art in section 15 of `art/bosses/README.md` on `claude/awesome-heisenberg-64yxr6`).

## Where things are documented

| File | Read it for |
|---|---|
| `ARCH.md` | The file table (what each `.js` holds), split-file rules, code conventions in full, architecture (store keys, `G`, engine, `RG`, profile, awards, looks, UI screens, social, accounts, leaderboard, run object and save version). |
| `RULES.md` | How each Rogue system works now: scoring, charms, Orchard, tools, fusions and their bends, pets and skill trees, legendaries, crates, skips, contracts, bosses, curses, upgrades, stakes, jars, seeds, editions, economy. Design pillars, roadmap and "Later". |
| `ART.md` | The animation and art standard in full, jar art rules, boss sky and zoom, the wider world, the fxlab and Playwright workflow, the boss rework history. |
| `docs/icon-style.md` | How every 24x24 icon is drawn: shape, outline, light, palette, checks. Read in full before any icon. |
| `BOSSES.md` | Every boss: rule, scene, arena, code locations. Read before changing a boss. |
| `docs/characters-plan.md` | The map's characters: the two built, six more ideas, the rating rules. |
| `DESIGN.md` | Builds, power budget, item measurements, run bot results, candidate items. Read before proposing items. |
| `BALANCE.md` | Run bot results per item and per boss ("Boss placement": how hard each boss is, by depth), and what is still to measure. Read before any balance change. |
| `HISTORY.md` | Old session notes (v1.131 to v1.144.4). Rarely needed. |
| `docs/synergy-map.md` | The wiki in text: every item, boss (exact rules), curse, contract, jar, skill and mechanic, with links and reasons, and 58 builds. Very large: grep the name. Read before proposing or balancing anything. |
| `docs/together-plan.md` | The hub, lobby, race, co-op and ranks: the plan and its pictures. |

# Overripe

A drop-and-merge physics game (drop fruit, matching pairs merge one size up, 11 sizes, the last a watermelon). Static site, no build step, no dependencies, installable PWA, hosted from the repo root (GitHub Pages). Rogue mode is the main game: a full roguelite (charms, Orchard, tools, fusions, seeds, crates, bosses with phases, awards, Ripeness, starting jars). Classic and Wild are finished: do not change them unless asked.

Scripts, in load order (one global scope): `load-film.js` (the loading screen, plays before the rest loads), `icons.js`, `icons24.js`, `rogue.js` (rules and data), `core.js`, `turn.js` (screen direction), `draw.js`, `backs.js` (backgrounds), `shop-backs.js` (the shop's backgrounds), `jars.js`, `fx.js` (scenes), `engine.js` (`makeGame`), `app.js`, `social.js`, `menus.js` (the menu frame, Skins, Options), `pets.js` (skill tree portraits), `maps.js` (the depth map), `shop-looks.js` (the shop's players, pictures and frames), `award-looks.js` (the looks awards open), `mapkit.js` and `mapset.js` (the older boss maps), `lodestone.js`, `kraken.js`, `bossbook.js` (the Almanac's boss pages, made by the wiki), `rogue-ui.js`, `wide.js`, `wide-ui.js`, `challenge.js` (challenges between friends), `emoji.js`, `together.js` (the friends hub, lobbies, live races, ranks), `coop.js` (co-op) and `shopfront.js` (phone held sideways: the jar, the screens, the shop), the other new bosses (`boss-slime.js` to `boss-helix.js`, then `boss-melon.js` and `boss-spawn.js`, each whole but for its rule), `boss-react.js` to `boss-react5.js` (how fruit sets twenty-five bosses off), `boss-snd.js` (all boss sounds), `pxui.js` (pixel buttons and the shop stall), `bag.js` (the bag), `counters.js` (the counters' scenes), `bagfx.js` (the other bag items' scenes), `curses.js` and `curses2.js` (the boss curses as minions), `mealy-wool.js` (the Mealybugs' wool), `splash.js` (charms that splash where they fire), `lines.js` (what the map's characters say), `scalper.js` (the Scalper), `regular.js`, `swindler.js` and `npc.js` (Spanna and Dodgy), `ends.js` (end screens), `daily.js` (Buds, the daily shop, Daily all time), `demo.js` (the "Show me" demos), `glue.js`, `tutorial.js`, `dev.js`, `boot.js` (last). `index.html` is the shell, `style.css` all CSS (very long lines: grep the selector), `font.css` the base64 font (never open or grep it with output), `sw.js` the service worker, `fxlab.html` the scene preview page. Details per file: `ARCH.md`.

## Run and test

- Serve with a tiny Node static server (`fs.readFile`, `Connection: close`, `Cache-Control: no-store`) as a background task: `python3 -m http.server` stalls under Chromium here. Load with `waitUntil:'domcontentloaded'`, retry up to 4 times, contexts with `serviceWorkers:'block'`.
- The release check (`tools/check`) plays the whole game: use its parts while working (`play.js boss=fog only=jars`, `cost.js boss=fog`). For anything else drive the page with Playwright, fail on any `pageerror`. Step the engine by hand: `G.g.up(x)` drops, `G.g.update(.016)` one frame, `G.g.peek()` hidden state, `G.g.snap()`/`load()` the pile. A drop is ignored while `cool>0` (0.4 s at jar start, 0.55 s after a drop). Top-level `const`s (`G`, `RUN`, `RG`, `PF`) are reachable from `page.evaluate`.
- Boss jar test: `const R=RG.new('classic',1);R.dev=1;rgStart(R);RUN.depth=5;RUN.jar=2;RUN.bs[4]=boss;RUN.bs[5]=boss;RUN.sc={};rgGo();`
- `?dev` opens the dev panel (any depth, jar, boss, items, crates, coins; marks the run `R.dev`). `?perf` shows fps and the costliest scenes. Slow only on a phone: test the graphics path (`ARCH.md` "The phone's graphics path").
- Tests that need locked content: `for(const k in LOCK)PF.d.unlocked[k]=1`.
- The run bot lives in `tools/bot` (the user, 15 Dec: kept so numbers stay comparable; its `README.md` says how to run it). Balance findings go in `BALANCE.md`: re-measure only what changed. Other scratch scripts (contact sheets, perf) live in the scratchpad, never the repo (`ART.md` says how).

## Every release

A `LOG` entry in `app.js` (player-facing, newest first; name new items but never say what they do, they are surprises: the user, 8 Dec) and a version bump, a `sw.js` `CACHE` bump (and `CORE` if a file is added or renamed), `BOSSES.md`/`DESIGN.md`/the topic file current, the game test, `node tools/check/run.js` (about 4 min, in the background, before the merge: it compares with main; no FAULT), push to the dev branch, merge to main only when the user says so.

## Code conventions (full list in `ARCH.md`)

- Hand-written dense style: short names, many statements per line. Match it. Never reformat existing lines.
- No frameworks, bundler or npm. Function declarations hoist only within their own file; code run at load time can use only earlier files. Startup calls go in `boot.js`.
- UI screens are HTML strings passed to `show(html)`; buttons carry `data-a`, Rogue actions start with `r` (`rgAct`), social ones with `so`.
- Icons: `ic('name')`, 24x24 letter grids in `PXD24` (`icons24.js`, `docs/icon-style.md`), 12x12 in `PXD` (`icons.js`) for kinds not redrawn yet and for scenes; every new item needs a grid or an `ICN` entry. Every new charm needs an `ANIM` entry and a scene.
- Canvas text through `T()`, score pop-ups `dmg()`, floating text `floatTxt()` (words go into the news box). Sounds `snd('name')` from `SFX`.
- Read limits and prices through the `RG` helpers (`slots`, `ts`, `need`, `sellV`, `rrCost`, `upCost`, `sdCost`), never the raw tables. New mechanics fire an event through `rgEv`. All meta progress lives in the profile `PF`.
- The run save has a version (`RV`, 19): any change to its shape needs a bump and a migration in `RG.saved`. New `up` keys need none.
- The loop wraps update and draw in try/catch: an exception skips the rest of that frame, which looks like animations flickering. Check the console first; `errLog` keeps the last error for Options.
- In-game text is short, plain and literal, with numbers. Never say what an item stacks with or adds to; no algebra ("N"). Fruit names via `FN`/`fnm`; size 11 is the Watermelon.
- Charm order never matters to scoring (The Thief is the one exception).

## The standard: quality over quantity, always (the user, 10 Dec)

TIME, EFFORT AND CARE IN EVERYTHING (the user, 1 Dec). The bosses are the bar, and small art gets the same process as a boss, never less: the user found more errors in a 10-cell bird than in the 45-cell bosses, because the small ones were rushed.
- **Never ration effort to save tokens or credits.** Rushing and having the user find errors costs far more than doing it right once. Take every screenshot, contact sheet and re-render the work needs. Quality beats any token-saving preference.
- **Before any art, read `ART.md` "The look now", "Sprite checklist" and "Animation standard" in full** (not a grep).
- **Draw, never derive.** Every pose and variant is drawn as its own whole sprite. Never slice rows off another sprite, never patch pixels by script to make a variant, never fake a pose by squashing or splitting. Accessories are whole objects in every view (sunglasses: two lenses, a bridge, arms to the ears).
- **Audit every frame before the user sees it**, one by one at 5x (the user, 25 Dec): outline closed on every edge (no raw cut), no stray pixels, symmetric where it should be and centred on its anchor, facing, anatomy and colours match the photo, every accessory complete, nothing wrongly hidden by what draws over it (bush, rim, fruit) in each state. Then the real jar at phone size in each state (resting, moving, acting, overlapping). Write the audit down; fix and re-render until a pass finds nothing.
- **One fault reported means that sprite sheet is re-audited** (every frame of it) before replying, not every asset of the creature.
- Animals from photos (ask for them). Side views to move and act, front-on views to sit, idle life (blink, bob, look). Jar sprites simple on whole cells (the user likes them); half-cell detail for skill tree portraits and close-ups. Real anatomy (folded wings with coverts and primaries, never an oval). Redo a whole set together (jar, portraits, icons, profile pictures). Never call art "good enough".
- Never cut art off to fit a grid: make the grid bigger, or draw finer (32x32 at half size) for extravagant pieces (`ART.md` "Grid size and clipping").
- Pixel art on one grid (`P`, boss grid `fxBP`), dark outlines, saturated colours, three or more shades per colour, stepped motion (6 to 12 fps), dithered fades, no smooth gradients or blurred glows.
- Fusions get set pieces on the scale of a boss (25 to 45 cells on `fxBP`, through `fxBX`), never a rim prop. Every item, Orchard item and fruit variant gets a scene; icons get boss-level care, checked on a contact sheet against the best.
- Charm scenes are feedback that the item works (the "Early Bird formula": show what it boosts and its state). Charms never change play; tools and bosses may.
- Jar art is flair on the frame (rim band at most 5 cells, posts, small corner pieces), never a scene in the sky band, which belongs to charm scenes and bosses.
- Bosses are big, evil and move with real drawn poses; each brings an arena. Size them in the real game on a boss jar after the zoom settles, both side strips in view; full-width fills span `-g.W` to `2*g.W`, anything aimed at a screen spot goes through `g.sw`.
- Keep the heaviest boss under about 5 ms a frame headless; cache static art as images.

## Design intent (the user's)

- The run: 8 depths to the final boss; the build grows into an engine that keeps up with multiplying targets. Endless is for pushing a finished engine.
- The pool is large on purpose: you can not always get what you want, so builds are creative, not recipes. Overlapping items are meant to stack, not duplicates to cut.
- The Orchard is the deck: items skew the odds of what drops; stacking them shapes your drops, always a chance, never a certainty. A fruit bag was turned down.
- Fusions reward committing to a pair (hidden steering, crates offer a ready fusion first). Recipes are found by playing, never shown in advance.
- Items should be felt: a visible effect in the jar or a rule bend. Plain number charms are the exception.
- Meta progression is content, not power: never add permanent power without asking.

## Standing decisions and working rules

- Charm order is irrelevant to scoring (The Thief excepted). Charms from before the expansion are never locked.
- Lock good items behind hard awards (`ACH` with `un`, `LOCK`, `PF.lk`); the better the item, the harder the award. Every award needs a title. Awards can also open looks in `COS`, profile frames (`COS.fm`) included.
- New unlocks are never retroactive (the user, 25 Dec, for every update unless they say so): give the award its own new counter, starting at 0 for everyone, that a player who has done everything can still fill. Never test an old lifetime total.
- Never change how items are offered (crates, shop, steering) without the user asking.
- Ask before starting anything under "Later" in `RULES.md`.
- `database.rules.json` is applied by hand in the Firebase console: call out any change to it. Never put an email in `PTL`.
- `README.md` is only the game's name (the user, 27 Dec: no setup steps on GitHub, as few words as possible). Never add to it.
- Keep `DESIGN.md` and the topic files current when rules, items or tables change.
- **Everything new is built, tested and shown in both upright and sideways** (the user, 26 Dec).
- Do not create pull requests unless asked. Push only to this session's dev branch.
