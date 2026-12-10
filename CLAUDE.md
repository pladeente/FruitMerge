# START HERE (every session reads this; keep it short)

This file is loaded into every message, so every line costs tokens all session. Keep it under about 20 KB: put reference material in the topic files below, never here. The user starts each window with `/pickup` (`.claude/commands/pickup.md`).

1. **Find the latest work first.** `git fetch origin`, `git branch -r --sort=-committerdate | head`, `git log --oneline origin/main -3`. A session branch (`ccr-` or `claude/`) newer than main may hold unmerged work: read its last commits and its "Now". If two disagree, ask the user which is current.
2. **Read "Now"** below.
3. **Read only the topic file the task needs** (table below), and only the part needed: grep the heading or name. Lines are long; use `grep -n -o '.\{0,80\}name.\{0,80\}' file` instead of printing whole lines.
4. **The standard is the bosses:** time, effort and care in everything (checklist below, detail in `ART.md`).
5. **"Bends" means Balatro-style rule bending:** an item that changes how the game works (what merges, what counts as what, scores twice, changes over time, changes the physics) and is more fun, never just bigger numbers. New items go list first (name, what it does, its scene), build after the user's go, then the run bot old against new.
6. **Before the window fills up** (or on "handover"): update "Now", commit, push, tell the user to open the next window with `/pickup`. Finished work leaves "Now" (the `LOG` in `app.js` and git keep it).

## Now

- **Branch:** `claude/awesome-knuth-k7f6s1` (10 Dec, **v1.169 step 13 batch 2a done, to judge** (not merged): the six birds (Cockatoo, Rainbow Lorikeet, Peregrine Falcon, Currawong, Whipbird, Bell Miner), stacking (`st`, `q`), XP curve 3/8/16/28, Magpie branch Mob, synthesised calls (`BCALL`; real recordings: Wikimedia answers 429 to this container, so `bLoad` in `draw.js` loads `snd/curr.mp3`, `whip.mp3`, `bmin.mp3`, `falc.mp3` if they exist and falls back to the synth; the files are listed in `RULES.md` "Birds", CC BY-SA 4.0, add the Options credit and `sw.js` CORE with them), 6 awards and profile pictures; `RULES.md` "Birds" and "Stacking", the agreed plan and batch 2b in `DESIGN.md` queue notes (step 13 batch 2). Next: batch 2b (Quokka, Boarding School, Birdbath, Flock, Swoop, Bottlebrush, Gum Tree, stackable old items, the fusions incl. the new fusion-of-fusions tier and colour, the awards incl. Wildlife Warrior and the animated Legendary title "Crikey!"); rename the 2b fusion Carnival (the name is taken) and the Ding Ding title (Bell Ringer is taken). Run bot not run on v1.169. Before: player sprites detour done: v1.166 (batch 1, merged to main) and v1.167 and v1.167.1 (the other 15, the Costume Party award, the clipping fix; merged to main) and v1.168 (the four hard-award players at double resolution; merged to main)**, to judge; looks kind `pl`, `PLS` in `maps.js`, `ART.md` "Player sprites". Next: the birds (step 13 batch 2). Before: v1.165.5 merged to main (v1.165.3 to v1.165.5, the map detour's last fixes): jar 2's stop moved to the left of its ledge where the user marked it, clear of every boss; set pieces draw over the cherry, signs move to a clear spot (or draw in front where none is clear). v1.165.3: v1.165.2 merged to main: gold "up next" button on the map and a blinking sign, the user could not find where to tap; 9 Dec, UI detour done, merged to main at v1.165.1: the shop only sells, its Continue opens the depth map (`maps.js`, `ART.md` "The depth map"), a sign opens Contract, Skip and Start jar; all 30 bosses have animated set pieces; the skip ticket shows the void reward before tearing. The user to judge the map art. The queue resumes at step 13 batch 2, the birds; before that v1.164.1 merged to main: out of drops waits for a High Shot still in the sky (`hsT`, the user's report), new pets' profile pictures rebuilt from their portraits in the full palette (AVD falls back to `FXP`); v1.164 Australian pets batch 1, to judge, merged to main; v1.163 hand-drawn skill tree portraits for every pet, the Slingshot and the Stopwatch (`pets.js`) and the skip ticket stub fix, to judge, merged to main; v1.162.1 the second skip ticket is scribbled out until Hall Pass, merged to main; v1.162 balance pass from the user's notes (upgrade rarity colours, Run info order, Almanac tab row, Stopwatch Lap cap 8 drops and Lap-only XP, Fault Line Bomb Spike, skip weights and 1 ticket a skip, Cursed 1 in 150 shops, toggles stay on), to judge, merged to main; v1.161 Monstera, to judge, merged to main; v1.160 Melon Fever, Melon Mania and Snowball stand on the rim and grow with no size limit, to judge, merged to main; v1.159 How to play redesign, Start goes to the picker, merged to main; v1.158.2 merged to main; v1.158.1 run report for Dee; v1.158 Toolshed; v1.157.3: Pick Your Own's choice is for the fruit in hand, never two of the same size; skill trees fit one phone screen, no bottom Back). Step 8 (`ccr-86d8bbe7-8er903`) merged to main at v1.147 (on top of the other window's v1.146.1 and v1.146.2: Almanac redesign the user liked, search and sort on every tab). Old "Now" entries are in `HISTORY.md`.
- **Queue (the user's notes, agreed 7 Dec; one step a window, the user pastes screenshots when a step needs them):** 1 done (v1.144.7). 2 done (v1.144.8: Piggy Bank restored, v1.124 deleted it by mistake, which broke the shop with Savings Account and the Almanac Fusions tab; tipSkip; pet tree scroll). 3 visual bugs: done in v1.144.9 (set pieces and charm scenes share one rim solver; The Fog phase 2 band). Vintage's effect is now a sepia tint inside the fruit (v1.144.9). The cut-off Blindfold "contract" was the fog icon grid (no left outline): redrawn in v1.144.10. Other icons touch one edge only (hog, wall, chain, snd_on): check on a contact sheet if the user asks. 4 perf done in v1.144.11 (Tide and Miser cell maps built at 12 fps and kept as images, comic bursts half size at 72% alpha): the user to judge on the A54. 5 done in v1.144.12. Shop-tile odds preview only if the user asks. 6 done in v1.145. 7 done in v1.146 (Awards search/sort/filter/View, Almanac Stats tab, `hj.<id>` jar counts): the user to judge. 8 done in v1.147 (skip tickets, 14 skip awards, Skip Ticket picture, Truant's Note and Hall Pass charms, `RULES.md` Skip), merged to main: the user to judge. 9 balance, in progress (8 Dec, merged to main at v1.149): gold fruit drawn solid gold (v1.147.1); Yin and Tang upgrades, variant ceiling, Hybrid Vigour I to IV, Terrarium Jar, 33 variant awards (v1.148); Specimen Board, Mutagen, Chimera (v1.148.1); eight variant bends (v1.148.2, v1.148.3); variant looks (v1.148.4). Detail in `DESIGN.md` "Variant ceiling and payoffs". The user to judge all of it (they said they will revert what they dislike). **v1.151 (8 Dec, merged to main):** Slingshot tree to 15 skills and level 11, new Stopwatch tool with its own 15-skill tree (`RULES.md` "Levelling tools"). The user to judge. **v1.150:** Slingshot skill tree (XP, Bank/Sky/Ground, High Shot and Spike are the user's ideas, `RULES.md` and `DESIGN.md` "Slingshot skill tree") and rares cut (1.5% a slot, Orchard 2.5%, one rare a shop visit, measured 9/14/17% of shops at 0/1/2 Good Taste). The user to judge both, the XP pace untested in real play. Golden Apple raised to Golden Hand gold (v1.148.5). Double variants (v1.149, merged to main): four Orchard fusions (Haunted Glasshouse, Puffball Vine, Old Henhouse, Lizard Thicket), the Legendary The Splice, 12 awards, 4 profile pictures, `DESIGN.md` "Double variants". The user: a source may later fuse with several others (pets). The run bot was not run on v1.148. 10 done in v1.153 (four run slots plus a daily slot, Runs screen, cloud keeps all of them in `r`; `ARCH.md` "Run slots"). 11 done in v1.154 (Hardcore and Random Jars to the user's notes, 6 awards, jar art; `RULES.md` jars). 12 to 16: the user's full notes are in `DESIGN.md` "Queue notes, steps 12 to 16". 12 in progress: Cursed charms done in v1.155, Cursed Crate skip reward and 11 awards in v1.156 (`RULES.md` and `DESIGN.md` "Cursed charms", the user to judge; the hellfire `cuAura` in `fx.js` is kept unused for a later item, the user liked it); Perishables on hold (the user is writing notes, may drop them). Stackable charms: the user is thinking of them first, then a list. Toolshed I/II/III done in v1.158, merged to main (`RULES.md` "Toolshed": shed scene, 3 awards, Pegboard background, Cash Rules picture, Boom Bap sounds), the user to judge. Melon Fever scene done in v1.160. Monstera done in v1.161 (Orchard, second Overripe source, raises the growth cap). Exotic fruit charms: on the backburner (the user, 9 Dec). 13 Pet Update, in progress: part 1 done in v1.163 (portraits in `pets.js`, one per pet and levelling tool, hand-drawn on the bosses' 4px grid in `FXP` colours, cute; the user liked them, `RULES.md` pet skill trees; the user turned down Pokémon Black and White style and seven forms a skill build). The in-jar pet sprites are not redone (ask first). Part 2 batch 1 done in v1.164 (Ghost Bat, Flying Fox, Brushtail and Ringtail Possums: `RULES.md`; scenes, portraits and possums redrawn from the user's photos, icons, 4 awards and profile pictures; merged to main, the user to judge, run bot not run). Next: batch 2, the birds, after the user answers the open questions (stackable Lorikeet, Birdbath meaning, Boarding School mid-jar, Brushtail active or passive, renaming the Flock item). 14 The Syrup phase 2, The Leech. 15 social. 16 Endless, size-build Legendaries, Hardcore mode (harder bosses). Items and systems go list first.
- **Verdicts:** the user judges everything marked "to judge" (v1.144.6 onwards, v1.152 Pick Your Own popup included) after the whole queue is done, by playing. Do not wait on them: carry on down the queue.
- **Run reports:** the user may paste an `OVR1:` code (their account Dee, v1.158.1): decode it as `ARCH.md` "Run report" says and analyse the run for balance.
- **Pinned:** the user pasted `database.rules.json` into the Firebase console (7 Dec). Ask for a friend's Options error line (`Profile published without ...`) if friend cards still lack the last run.
- **v1.144.6 to judge:** Orchard fusion halves now steer at `2 + R.fw`, capped at `FWO`=5. Measured: 4 to 6% of shops (was about 2%). Rarity is rolled first, so the weight cannot lift it much further.
- **Do not:** turn the boss layer cache back on (`FXLC=0`, the user prefers smooth motion); change how items are offered (crates, shop, steering) without being asked.

## Where things are documented

| File | Read it for |
|---|---|
| `ARCH.md` | The file table (what each `.js` holds), split-file rules, code conventions in full, architecture (store keys, `G`, engine, `RG`, profile, awards, looks, UI screens, social, accounts, leaderboard, run object and save version). |
| `RULES.md` | How each Rogue system works now: scoring, charms, Orchard, tools, fusions and their bends, pets and skill trees, legendaries, crates, skips, contracts, bosses, curses, upgrades, stakes, jars, seeds, editions, economy. Design pillars, roadmap and "Later". |
| `ART.md` | The animation and art standard in full, jar art rules, boss sky and zoom, the wider world, the fxlab and Playwright workflow, the boss rework history. |
| `BOSSES.md` | Every boss: rule, scene, arena, code locations. Read before changing a boss. |
| `DESIGN.md` | Builds, power budget, item measurements, run bot results, candidate items. Read before proposing items. |
| `HISTORY.md` | Old session notes (v1.131 to v1.144.4). Rarely needed. |
| `README.md` | Player and host notes, Firebase setup. |

# Overripe

A drop-and-merge physics game (drop fruit, matching pairs merge one size up, 11 sizes, the last a watermelon). Static site, no build step, no dependencies, installable PWA, hosted from the repo root (GitHub Pages). Rogue mode is the main game: a full roguelite (charms, Orchard, tools, fusions, seeds, crates, bosses with phases, awards, Ripeness, starting jars). Classic and Wild are finished: do not change them unless asked.

Scripts, in load order (one global scope): `icons.js`, `rogue.js` (rules and data), `core.js`, `draw.js`, `jars.js`, `fx.js` (scenes), `engine.js` (`makeGame`), `app.js`, `social.js`, `pets.js` (skill tree portraits), `maps.js` (the depth map), `rogue-ui.js`, `glue.js`, `tutorial.js`, `dev.js`, `boot.js` (last). `index.html` is the shell, `style.css` all CSS (very long lines: grep the selector), `font.css` the base64 font (never open or grep it with output), `sw.js` the service worker, `fxlab.html` the scene preview page. Details per file: `ARCH.md`.

## Run and test

- Serve with a tiny Node static server (`fs.readFile`, `Connection: close`, `Cache-Control: no-store`) as a background task: `python3 -m http.server` stalls under Chromium here. Load with `waitUntil:'domcontentloaded'`, retry up to 4 times, contexts with `serviceWorkers:'block'`.
- No test suite: drive the page with Playwright, fail on any `pageerror`. Step the engine by hand: `G.g.up(x)` drops, `G.g.update(.016)` one frame, `G.g.peek()` hidden state, `G.g.snap()`/`load()` the pile. A drop is ignored while `cool>0` (0.4 s at jar start, 0.55 s after a drop). Top-level `const`s (`G`, `RUN`, `RG`, `PF`) are reachable from `page.evaluate`.
- Boss jar test: `const R=RG.new('classic',1);R.dev=1;rgStart(R);RUN.depth=5;RUN.jar=2;RUN.bs[4]=boss;RUN.bs[5]=boss;RUN.sc={};rgGo();`
- `?dev` opens the dev panel (any depth, jar, boss, items, crates, coins; marks the run `R.dev`). `?perf` shows fps and the costliest scenes.
- Tests that need locked content: `for(const k in LOCK)PF.d.unlocked[k]=1`.
- Scratch scripts (run bot, contact sheets, perf) live in the scratchpad, never the repo, and are rebuilt each session (`DESIGN.md` and `ART.md` say how).
- **Save tokens:** screenshots and contact sheets are expensive; take them for visual work only, at scale 1 unless the user will see them. Republish the fxlab preview once per batch, not per change.

## Every release

A `LOG` entry in `app.js` (player-facing, newest first; name new items but never say what they do, they are surprises: the user, 8 Dec) and a version bump, a `sw.js` `CACHE` bump (and `CORE` if a file is added or renamed), `BOSSES.md`/`DESIGN.md`/the topic file current, the game test, push to the dev branch, merge to main only when the user says so.

## Code conventions (full list in `ARCH.md`)

- Hand-written dense style: short names, many statements per line. Match it. Never reformat existing lines.
- No frameworks, bundler or npm. Function declarations hoist only within their own file; code run at load time can use only earlier files. Startup calls go in `boot.js`.
- UI screens are HTML strings passed to `show(html)`; buttons carry `data-a`, Rogue actions start with `r` (`rgAct`), social ones with `so`.
- Icons: `ic('name')`, 12x12 letter grids in `PXD` (`icons.js`); every new item needs a grid or an `ICN` entry. Every new charm needs an `ANIM` entry and a scene.
- Canvas text through `T()`, score pop-ups `dmg()`, floating text `floatTxt()`. Sounds `snd('name')` from `SFX`.
- Read limits and prices through the `RG` helpers (`slots`, `ts`, `need`, `sellV`, `rrCost`, `upCost`, `sdCost`), never the raw tables. New mechanics fire an event through `rgEv`. All meta progress lives in the profile `PF`.
- The run save has a version (`RV`, 13): any change to its shape needs a bump and a migration in `RG.saved`. New `up` keys need none.
- The loop wraps update and draw in try/catch: an exception skips the rest of that frame, which looks like animations flickering. Check the console first; `errLog` keeps the last error for Options.
- In-game text is short, plain and literal, with numbers. Never say what an item stacks with or adds to; no algebra ("N"). Fruit names via `FN`/`fnm`; size 11 is the Watermelon.
- Charm order never matters to scoring (The Thief is the one exception).

## The standard (full detail in `ART.md`)

TIME, EFFORT AND CARE IN EVERYTHING (the user, 1 Dec). The bosses are the bar.
- Never cut art off to fit a grid: make the grid bigger, or draw finer (32x32 at half size) for extravagant pieces (the user, 10 Dec; `ART.md` "Grid size and clipping").
- Pixel art on one grid (`P`, boss grid `fxBP`), dark outlines, saturated colours, three or more shades per colour, stepped motion (6 to 12 fps), dithered fades, no smooth gradients or blurred glows.
- Fusions get set pieces on the scale of a boss (25 to 45 cells on `fxBP`, through `fxBX`), never a rim prop. Every item, Orchard item and fruit variant gets a scene; icons get boss-level care, checked on a contact sheet against the best.
- Charm scenes are feedback that the item works (the "Early Bird formula": show what it boosts and its state). Charms never change play; tools and bosses may.
- Jar art is flair on the frame (rim band at most 5 cells, posts, small corner pieces), never a scene in the sky band, which belongs to charm scenes and bosses.
- Bosses are big, evil and move with real drawn poses; each brings an arena. Size them in the real game on a boss jar after the zoom settles, both side strips in view; full-width fills span `-g.W` to `2*g.W`, anything aimed at a screen spot goes through `g.sw`.
- Keep the heaviest boss under about 5 ms a frame headless; cache static art as images.
- Check every frame zoomed in, in fxlab and in the real game at phone size (about 412x839).

## Design intent (the user's)

- The run: 8 depths to the final boss; the build grows into an engine that keeps up with multiplying targets. Endless is for pushing a finished engine.
- The pool is large on purpose: you can not always get what you want, so builds are creative, not recipes. Overlapping items are meant to stack, not duplicates to cut.
- The Orchard is the deck: items skew the odds of what drops; stacking them shapes your drops, always a chance, never a certainty. A fruit bag was turned down.
- Fusions reward committing to a pair (hidden steering, crates offer a ready fusion first). Recipes are found by playing, never shown in advance.
- Items should be felt: a visible effect in the jar or a rule bend. Plain number charms are the exception.
- Meta progression is content, not power: never add permanent power without asking.

## Standing decisions and working rules

- Charm order is irrelevant to scoring (The Thief excepted). Charms from before the expansion are never locked.
- Lock good items behind hard awards (`ACH` with `un`, `LOCK`, `PF.lk`); the better the item, the harder the award. Every award needs a title. Awards can also open looks in `COS`. Profile frames do not exist yet: ask first.
- Never change how items are offered (crates, shop, steering) without the user asking.
- Ask before starting anything under "Later" in `RULES.md`.
- `database.rules.json` is applied by hand in the Firebase console: call out any change to it. Never put an email in `PTL`.
- Keep `README.md`, `DESIGN.md` and the topic files current when rules, items or tables change.
- Do not create pull requests unless asked. Push only to this session's dev branch.
