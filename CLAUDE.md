# START HERE (every session reads this; keep it short)

This file is loaded into every message: keep it under about 20 KB and put reference material in the topic files below, never here. The user starts each window with `/pickup` (`.claude/commands/pickup.md`).

1. **Find the latest work first.** `git fetch origin`, `git branch -r --sort=-committerdate | head`, `git log --oneline origin/main -3`. A session branch (`ccr-` or `claude/`) newer than main may hold unmerged work: read its last commits and its "Now". If two disagree, ask the user which is current.
2. **Read "To do next" and "Now"** below.
3. **Read only the topic file the task needs** (table below), and only the part needed: grep the heading or name (art is the exception: read the art sections in full). Lines are long; use `grep -n -o '.\{0,80\}name.\{0,80\}' file` instead of printing whole lines.
4. **The standard is the bosses:** time, effort and care in everything (checklist below, detail in `ART.md`).
5. **"Bends" means Balatro-style rule bending:** an item that changes how the game works (what merges, what counts as what, scores twice, changes over time, changes the physics) and is more fun, never just bigger numbers. New items go list first (name, what it does, its scene), build after the user's go, then the run bot old against new.
6. **The moment a task is done, tick it in "To do next"**, commit and push. **Before the window fills up** (or on "handover"): update both lists, commit, push, tell the user to open the next window with `/pickup`. Finished work leaves "Now" (the `LOG` in `app.js` and git keep it).

## To do next (the one list; `/pickup` starts at the top open line)

The user (22 Dec): one task per context window (token use), a bug scan before anything new is built, and a task is crossed off the moment it is done: tick it (`[x]`, date, version) in the same commit as the work and push, never at the end of the window. Ticked lines go once the next task is done (keep the last two). A new ask goes on this list straight away.

- [ ] **0. Landscape audit** (the user, 24 Dec: "a lot of errors and over sites"), before anything else sideways: every screen and animation, played and filmed at the user's setup, faults listed, then fixed. Method, areas to tick and what is known: `docs/pc-layout/LANDSCAPE-AUDIT.md` (read it whole). It may take more than one window: commit after each area. Done: the first 9 areas, Main menu to Shop. Next: Item card and skill tree.
- [x] 24 Dec, v1.210, on main: **0a. A smaller sideways UI** (the user, with Balatro on a phone as the inspiration, not to copy; `ARCH.md` "Mobile landscape", Sizes). v1.211, on main: the user's notes from playing it ("the size of the shop is really good", "the text size is fine"): the shop from top to bottom with a bay for each kind, the map screen tidied, bigger recipes. For the user to judge.
- [ ] **0b. The sideways screens not built yet, after the audit:** Duet drew the other screens (24 Dec), `docs/pc-layout/mobile-landscape` 17 to 33 and `DUET-BRIEF.md` "Drawn, waiting for Dee's yes" (4 new ideas to say yes or no to). The user says they look fine (24 Dec) but plays v1.209 first: build after that. **Built here, not by Duet** (the user, 24 Dec: Duet only does design and animations), as `DUET-BRIEF.md` "Round two" says. Keep the layouts separate.
- [x] 24 Dec, v1.212, on main: **0c. The Reaper redrawn**, three forms and the Mark of Death (`BOSSES.md` "The Reaper"; numbers in `RPMK`, `rogue.js`). For the user to judge on the Pixel.
- [x] 25 Dec, v1.212.1, on main: **0d. The Mark's numbers:** 3 drops (the user's pick, was 5), still takes 2. `BALANCE.md` "The Reaper's Mark of Death".
- [x] 25 Dec, bot only, no release: **1a. The three-bot night sweep**, 7,677 seeded runs (`BALANCE.md` "Three bots, seeded sweep"). The Abacus, Treasure Hunter and Orchestra nerfs work.
- [ ] **1. Balance, what is left:** the user picks what to change from that sweep (list first): Fusion II too strong (Eden, Powder Keg, Supercell, Golden Age), Rare no stronger than Uncommon, Phoenix, Chimera and The Splice weak for a Legendary, Bloom Bomb, Masquerade. Then old against new with `night3.py`.
- [ ] **2. One last new boss** (the user, 24 Dec), in place of The Chef, who is shelved for now (his art stays in section 15 of `art/bosses/README.md`: do not build or delete it). Waiting on the user's idea. Agree the mechanics first, then Duet draws and animates, then build with `/boss`. It needs its own 12x12 icon and map.
- [ ] **2b. Music and sounds (the user is composing, 23 Dec):** a track for every boss, sounds for each boss's moves (only on a move, never at random; the v1.199 set is off), crates (one sound for each part and rarity) and new merge sounds and sound sets. The user works from a private page of clips and timings (Overripe music desk, https://claude.ai/artifact/KAdAWmCKcevXJMumnjS486). One song a boss, playing straight through phase 2 (the user, 23 Dec: no fades, and it can be an OST), named after the clip (`kraken`). Only The Maestro has a second file, his faster phase 2. When files arrive: a music player in the game, files loaded only when needed, a music volume in Options. Full songs that loop, not clips. Made so far: Bleak Night 2:46, The Weaver 3:02, The Maestro 2:11 plus a faster phase 2. The Maestro's tempo is fixed: 102 bpm, then 136 (`music/README.md` on the Duet branch; his player `MAEM` is in the game).
- [ ] **3. The new unlockables, after the balance tests and the Duet bosses (the user, 23 Dec).** Drawn, not wired in, on `claude/overripe-art-pack` (never merge it whole). Each folder's notes have the ids, wiring steps and unlock ideas. The user picks the award for each first: list them, wait for the go. A look can also go in locked with no award through `SOON`.
  - [ ] Awards for the four skins already in the game: Fresh Cut, Sweet Tooth, Low Tide, Rogues' Gallery (`art/fruit-skins/NOTES.md`)
  - [ ] 12 backgrounds (`art/backgrounds/NEW-BACKGROUNDS-NOTES.md`)
  - [ ] 12 map players (`art/players/NOTES.md`)
  - [ ] 31 profile pictures, 19 of them for a Ripeness 8 win with each jar, and 9 frames (`art/profile/NOTES.md`)
  - [ ] The Hardcore set: picture, frame and the new title Bare Bones (same notes; its look `tx-hbb` is in `art/profile/titles.css`)
  - [ ] Awards for the 14 new bosses (the user, 23 Dec): 24 drafted in `DESIGN.md` "Awards for the 14 new bosses", waiting on the user's pick
- [ ] **4. The rest of the Duet branch** (`claude/awesome-heisenberg-64yxr6`, never merge it whole):
  - [x] 24 Dec, v1.198, on main: the 12 older backgrounds redrawn as pixel art (`backs.js`). To ask: the Animated label for the six that did not move before
  - [ ] The mascot: tips at Ripeness 1 only, named Cocky (24 Dec). The red-tailed black cockatoo replaces the fruit fly (Dee, 23 Dec): ten sprites and wiring notes on `claude/project-thread-3kxrss` (`art/mascot/cockatoo/NOTES.md`), art only; the older plan is `art/mascot/fruit-fly-notes.md`
  - [ ] Dee's mechanic ideas (end of `art/bosses/README.md`): list first
- [ ] **5. Items** ("Items after that" in "Now").
  - [ ] Boss counter usables (the user, 24 Dec): a usable that stuns a boss for one jar, such as Salt (The Leech) and Rust (metal bosses: The Pruner, The Lodestone), and an upgrade for a bigger bag that lets one usable stack higher. Unlock: beat that boss a number of times (the user, 24 Dec), who worries it makes the game too easy. List first, more ideas to come from the user
- [ ] **6. Social, after all the content above (the user, 23 Dec):** challenge a friend, a weekly boss, gifts and curses, 26 emoji pop-ups and 5 social frames, both drawn (`art/social/NOTES.md` on the Duet branch) (`DESIGN.md` "Step 15, social").
- [ ] **7. PC and Steam:** on the shelf, no rush (the user, 23 Dec). Plan: `docs/pc-steam-plan.md`.

## Now

- **Branch:** `claude/dreamy-wozniak-c0xj3u` (landscape audit), main is at v1.212.1. For the user to judge: v1.190 to v1.212.1. The Duet art (`art/`, `music/`) is on `claude/awesome-heisenberg-64yxr6`, `claude/overripe-icons-wxwmxn` and `claude/overripe-art-pack`, not on main (Pages would publish it): never merge those branches whole.
- **The user's phone is a Pixel (Android)**, played with Screen direction on Horizontal: test at 411x844 turned. Bleak Night's 1 fps is fixed there (v1.208.1, confirmed by the user: a short dip to 32 fps as he arrives, then back up).
- **v1.197, to judge on a real phone:** the Maestro's tap timing, reading the Masks in phase 3, Bleak Night on a full pile, the Portrait's fixed art. Never paired under the Orchard Queen: the pairs in `CLASH`. Know-It-All and the other every-boss awards now need the new ones. Handover notes and each boss's own bot numbers: `docs/boss-wip/<boss>.md` (kept, the user, 23 Dec).
- **v1.187 (22 Dec, merged; the user to judge):** fusions keep every copy of a stackable half (`RULES.md` "Stacks inside fusions", save version 15), Yin and Tang Rare at 10 coins (the user's way to make a Fusion II harder; crate odds stay), Sanctuary swaps with either pet, Hanging Gardens and Skyscraper zoom out, the Oni jar's lag, Slot Machine's Scratch Card pays, Report bug / give feedback on the menu. The user published `database.rules.json` on 22 Dec.
- **Offered, not asked for** (v1.186.4): on the Clockwork Jar, Free Sample does nothing and Photo Finish still says drops.
- **Items after that** (`DESIGN.md` "Items list draft", list first, built nowhere yet): the size charms Puffed Up and Deflated (both tapered); the cursed batch (Tarot 1 in 8, the Pressure Cooker redo, the upgrade renamed First Bite, Spiked Collar: no pet limit, pets start at level 1); then the cursed award. Idea kept: charms that give usables (Tree of Death).
- **Queue:** steps 1 to 13 done (stackable charms too). 14 (The Syrup phase 2, The Leech) dropped until the user brings it up. 15 social waits (started on the Duet branch). 16 on hold. Perishables on hold, exotic fruit charms on the backburner. Notes: `DESIGN.md` "Queue notes, steps 12 to 16".
- **To judge** (all merged; the user plays everything after the queue, do not wait): v1.144.6 onwards, latest v1.173.1 balance, v1.178 pets, v1.179 usables, v1.181 Chameleon, v1.182 boss memory, v1.183 award tracker, v1.183.5 pop-ups at 3/4, v1.184 Pruner, v1.185 crates, v1.186 pixel frames, v1.186.1 to .3 crate show. Details: `HISTORY.md` "Now entries moved 22 Dec" and the topic files.
- **Balance:** its own window (`BALANCE.md` "Still to measure", bot in `tools/bot`). The pet share of shop offers stays (the user, 15 Dec).
- **Run reports:** the user may paste an `OVR1:` code (account Dee): decode as `ARCH.md` "Run report" says and analyse it for balance.
- **Do not:** turn the boss layer cache back on (`FXLC=0`); change how items are offered (crates, shop, steering) without being asked.

## Where things are documented

| File | Read it for |
|---|---|
| `ARCH.md` | The file table (what each `.js` holds), split-file rules, code conventions in full, architecture (store keys, `G`, engine, `RG`, profile, awards, looks, UI screens, social, accounts, leaderboard, run object and save version). |
| `RULES.md` | How each Rogue system works now: scoring, charms, Orchard, tools, fusions and their bends, pets and skill trees, legendaries, crates, skips, contracts, bosses, curses, upgrades, stakes, jars, seeds, editions, economy. Design pillars, roadmap and "Later". |
| `ART.md` | The animation and art standard in full, jar art rules, boss sky and zoom, the wider world, the fxlab and Playwright workflow, the boss rework history. |
| `BOSSES.md` | Every boss: rule, scene, arena, code locations. Read before changing a boss. |
| `DESIGN.md` | Builds, power budget, item measurements, run bot results, candidate items. Read before proposing items. |
| `BALANCE.md` | Run bot results per item and per boss ("Boss placement": how hard each boss is, by depth), and what is still to measure. Read before any balance change. |
| `HISTORY.md` | Old session notes (v1.131 to v1.144.4). Rarely needed. |
| `README.md` | Player and host notes, Firebase setup. |

# Overripe

A drop-and-merge physics game (drop fruit, matching pairs merge one size up, 11 sizes, the last a watermelon). Static site, no build step, no dependencies, installable PWA, hosted from the repo root (GitHub Pages). Rogue mode is the main game: a full roguelite (charms, Orchard, tools, fusions, seeds, crates, bosses with phases, awards, Ripeness, starting jars). Classic and Wild are finished: do not change them unless asked.

Scripts, in load order (one global scope): `icons.js`, `rogue.js` (rules and data), `core.js`, `turn.js` (screen direction), `draw.js`, `backs.js` (backgrounds), `jars.js`, `fx.js` (scenes), `engine.js` (`makeGame`), `app.js`, `social.js`, `menus.js` (the menu frame, Skins, Options), `pets.js` (skill tree portraits), `maps.js` (the depth map), `mapkit.js` and `mapset.js` (the older boss maps), `lodestone.js`, `kraken.js`, `rogue-ui.js`, `wide.js` and `wide-ui.js` (phone held sideways: the jar, the screens), the other new bosses (`boss-slime.js` to `boss-helix.js`, each whole but for its rule), `boss-snd.js` (all boss sounds), `pxui.js` (pixel buttons and the shop stall), `glue.js`, `tutorial.js`, `dev.js`, `boot.js` (last). `index.html` is the shell, `style.css` all CSS (very long lines: grep the selector), `font.css` the base64 font (never open or grep it with output), `sw.js` the service worker, `fxlab.html` the scene preview page. Details per file: `ARCH.md`.

## Run and test

- Serve with a tiny Node static server (`fs.readFile`, `Connection: close`, `Cache-Control: no-store`) as a background task: `python3 -m http.server` stalls under Chromium here. Load with `waitUntil:'domcontentloaded'`, retry up to 4 times, contexts with `serviceWorkers:'block'`.
- No test suite: drive the page with Playwright, fail on any `pageerror`. Step the engine by hand: `G.g.up(x)` drops, `G.g.update(.016)` one frame, `G.g.peek()` hidden state, `G.g.snap()`/`load()` the pile. A drop is ignored while `cool>0` (0.4 s at jar start, 0.55 s after a drop). Top-level `const`s (`G`, `RUN`, `RG`, `PF`) are reachable from `page.evaluate`.
- Boss jar test: `const R=RG.new('classic',1);R.dev=1;rgStart(R);RUN.depth=5;RUN.jar=2;RUN.bs[4]=boss;RUN.bs[5]=boss;RUN.sc={};rgGo();`
- `?dev` opens the dev panel (any depth, jar, boss, items, crates, coins; marks the run `R.dev`). `?perf` shows fps and the costliest scenes. Slow only on a phone: test the graphics path (`ARCH.md` "The phone's graphics path").
- Tests that need locked content: `for(const k in LOCK)PF.d.unlocked[k]=1`.
- The run bot lives in `tools/bot` (the user, 15 Dec: kept so numbers stay comparable; its `README.md` says how to run it). Balance findings go in `BALANCE.md`: re-measure only what changed. Other scratch scripts (contact sheets, perf) live in the scratchpad, never the repo (`ART.md` says how).

## Every release

A `LOG` entry in `app.js` (player-facing, newest first; name new items but never say what they do, they are surprises: the user, 8 Dec) and a version bump, a `sw.js` `CACHE` bump (and `CORE` if a file is added or renamed), `BOSSES.md`/`DESIGN.md`/the topic file current, the game test, push to the dev branch, merge to main only when the user says so.

## Code conventions (full list in `ARCH.md`)

- Hand-written dense style: short names, many statements per line. Match it. Never reformat existing lines.
- No frameworks, bundler or npm. Function declarations hoist only within their own file; code run at load time can use only earlier files. Startup calls go in `boot.js`.
- UI screens are HTML strings passed to `show(html)`; buttons carry `data-a`, Rogue actions start with `r` (`rgAct`), social ones with `so`.
- Icons: `ic('name')`, 12x12 letter grids in `PXD` (`icons.js`); every new item needs a grid or an `ICN` entry. Every new charm needs an `ANIM` entry and a scene.
- Canvas text through `T()`, score pop-ups `dmg()`, floating text `floatTxt()`. Sounds `snd('name')` from `SFX`.
- Read limits and prices through the `RG` helpers (`slots`, `ts`, `need`, `sellV`, `rrCost`, `upCost`, `sdCost`), never the raw tables. New mechanics fire an event through `rgEv`. All meta progress lives in the profile `PF`.
- The run save has a version (`RV`, 16): any change to its shape needs a bump and a migration in `RG.saved`. New `up` keys need none.
- The loop wraps update and draw in try/catch: an exception skips the rest of that frame, which looks like animations flickering. Check the console first; `errLog` keeps the last error for Options.
- In-game text is short, plain and literal, with numbers. Never say what an item stacks with or adds to; no algebra ("N"). Fruit names via `FN`/`fnm`; size 11 is the Watermelon.
- Charm order never matters to scoring (The Thief is the one exception).

## The standard: quality over quantity, always (the user, 10 Dec)

TIME, EFFORT AND CARE IN EVERYTHING (the user, 1 Dec). The bosses are the bar, and small art gets the same process as a boss, never less: the user found more errors in a 10-cell bird than in the 45-cell bosses, because the small ones were rushed.
- **Never ration effort to save tokens or credits.** Rushing and having the user find errors costs far more than doing it right once. Take every screenshot, contact sheet and re-render the work needs. Quality beats any token-saving preference.
- **Before any art, read `ART.md` "Sprite checklist" and "Animation standard" in full** (not a grep).
- **Draw, never derive.** Every pose and variant is drawn as its own whole sprite. Never slice rows off another sprite, never patch pixels by script to make a variant, never fake a pose by squashing or splitting. Accessories are whole objects in every view (sunglasses: two lenses, a bridge, arms to the ears).
- **Audit every frame before the user sees it**, one by one at 10x: outline closed on every edge (no raw cut), no stray pixels, symmetric where it should be and centred on its anchor, facing, anatomy and colours match the photo, every accessory complete, nothing wrongly hidden by what draws over it (bush, rim, fruit) in each state. Then the real jar at phone size in each state (resting, moving, acting, overlapping). Write the audit down; fix and re-render until a pass finds nothing.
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
- Never change how items are offered (crates, shop, steering) without the user asking.
- Ask before starting anything under "Later" in `RULES.md`.
- `database.rules.json` is applied by hand in the Firebase console: call out any change to it. Never put an email in `PTL`.
- Keep `README.md`, `DESIGN.md` and the topic files current when rules, items or tables change.
- Do not create pull requests unless asked. Push only to this session's dev branch.
