# START HERE (every session reads this; keep it short)

This file is loaded into every message: keep it under about 20 KB and put reference material in the topic files below, never here. The user starts each window with `/pickup` (`.claude/commands/pickup.md`).

1. **Find the latest work first.** `git fetch origin`, `git branch -r --sort=-committerdate | head`, `git log --oneline origin/main -3`. A session branch (`ccr-` or `claude/`) newer than main may hold unmerged work: read its last commits and its "Now". If two disagree, ask the user which is current.
2. **Read "Now"** below.
3. **Read only the topic file the task needs** (table below), and only the part needed: grep the heading or name (art is the exception: read the art sections in full). Lines are long; use `grep -n -o '.\{0,80\}name.\{0,80\}' file` instead of printing whole lines.
4. **The standard is the bosses:** time, effort and care in everything (checklist below, detail in `ART.md`).
5. **"Bends" means Balatro-style rule bending:** an item that changes how the game works (what merges, what counts as what, scores twice, changes over time, changes the physics) and is more fun, never just bigger numbers. New items go list first (name, what it does, its scene), build after the user's go, then the run bot old against new.
6. **Before the window fills up** (or on "handover"): update "Now", commit, push, tell the user to open the next window with `/pickup`. Finished work leaves "Now" (the `LOG` in `app.js` and git keep it).

## Now

- **Pruner nerf, v1.184 (18 Dec, merged to main 18 Dec; the user to judge):** The Pruner cuts one random fruit family (of Stone, Berries, Citrus, Pome) drawn per depth, a second in phase 2; Big Game the first only (`BOSSES.md` "The Pruner"). Run bot not run. The user has an unmerged sprite branch of their own (not on GitHub, 18 Dec): never merge other work to main with a fix they ask for.
- **Award tracker, v1.183 to v1.183.3 (17 Dec, merged to main 17 Dec; the user to judge):** v1.183.2/3: the jar tracker smaller (176 x 48), 55% opacity, on the left under the score bar, and in the same spot on boss jars, under the portrait (the user: it blocked the scenes; keep it consistent). pin up to 3 awards (pin button in the Almanac, Pin on an award card), listed at the top of Run info; a pinned award with a lifetime count fades in see-through under the score bar when it moves on a 20th of its goal; the award toast shows what was done and opens the award's card on tap (pauses the jar). New `pin` icon. `ARCH.md` "Pinned awards". Per-run awards have no count, so they never fade in (ask the user if they want run progress for some).
- **v1.183.1 (17 Dec, merged to main 17 Dec; the user to judge):** the tracker redone after "cheap and cluttered" (the user): pixel meters, a pixel plaque in the jar, Run info's Chasing a plain fold, bare pin icons (`pinx` drawn grey); the Daily leaderboard steps back through past days (◀ ▶, to 20 Nov).
- **v1.182 (17 Dec, merged to main 17 Dec; the user to judge):** boss memory (bosses faced in the last 3 runs are drawn less often, `RULES.md` "Bosses"), the run report for Sare too and its error field fixed, leaderboard pictures. **The live database rules are older than v1.175.4:** none of the 166 rogue scores carries `av`/`fm` (refused, the write falls back without them). Rows without a picture now take it from the player's `pub` profile (`avFill`, `AVF` in `social.js`), and `pubPush` drops `fm` in its fallbacks. The user updated Firebase for profiles (21 Dec).
- **Chameleon rework, v1.181 (16 Dec, merged to main 16 Dec; the user to judge):** the old falling size shift made the game harder (the user). Now a Chameleon stays one until it merges; its mood colour (green, yellow, red with the pile's height) tints the fruit (rainbow rim kept) and its merge scores as the biggest fruit in the jar at ×1.5, ×2 or ×3 Mult (`RULES.md` "The Chameleon"). Bramble Lizard is now Thorny then Chameleon. The old shift is kept in code for a future boss (`DESIGN.md` "Boss idea: The Chameleon's shift"). **v1.181.1 (16 Dec, merged to main 17 Dec; the user to judge):** the fruit a Chameleon merge makes is a Chameleon too (the user: it sets it apart from gold, with no coins); Chameleon Plum about +0.6 depth over no item (`BALANCE.md`). Mimic unchanged.
- **Usables, v1.179 (16 Dec, merged to main; the user to judge):** the bag beside the i (one capsule, the count drawn on the pouch), Picker's Choice, Early Restock, Voided Voucher, Skip Voucher, the shop's Specials section and its fixed Reroll/Continue bar (`RULES.md` "Usables and the bag"). Merged to main 16 Dec. **Next, in order:** (1) the shop art: **done in v1.180** (16 Dec, dev branch, ask to merge; the user to judge): the market stall and pixel buttons game-wide (`pxui.js`, `ART.md` "The market stall and pixel buttons"); other rounded widgets (chips, tiles, HUD tool buttons, the i capsule, the panel corners) are not pixel yet, ask before doing them; v1.180.1 button press (sink, then spring back) and v1.180.2 the Butterfly as a pixel monarch (`ART.md` "The Butterfly"), both merged to main 16 Dec, the user to judge; (1b) tappable keywords: done in v1.180.3 (`KWD` in `rogue.js`, the popover in `glue.js`; dev branch, ask to merge; the user to check the 31 definitions); (2) the size charms Puffed Up and Deflated, both tapered; (3) cursed: Tarot 1 in 8, the Pressure Cooker redo, the upgrade renamed First Bite, Spiked Collar (no pet limit, pets start at level 1). All in `DESIGN.md` "Items list draft". The cursed award waits. Idea kept: charms that give usables (Tree of Death).
- **Pet balance, v1.178 and v1.178.1 (16 Dec, merged to main 16 Dec; the user to judge):** v1.178.1: Brushtail every 7 drops (the user), Ringtail countdown badge fixed (said 5, comes every 6). possums split at size 4/5 (the user's note of 10 Dec), Technicolour capped by lorikeet count and ×1.1 a lorikeet (a stack of 5 should be stronger, the user). `BALANCE.md` "Pet balance pass". **Passerby, v1.177.1 (merged to main 16 Dec):** no charm slot, Curiosity, the cat drawing and wedged-twin fixes; measured 6.85 used (`BALANCE.md` "Passerby"). The pet notes left there (pets in the shop, no-pet builds) wait. Pet review v1.177 (merged, to judge): `RULES.md` "Pet review".
- **Balance (v1.173.1, 15 Dec overnight; the user to judge):** the whole-run bot was rebuilt and run (`DESIGN.md` "Whole-run bot" and "Balance pass"): 56 setups of 30 runs, then the outliers cut (Bird of Prey, Birdseed, Rottnest, Ringtail, Bell Miner, Magpie, Piggy Bank stack) and the Ghost Bat raised. The pet share of shop offers (8.8%, 0.44 a shop, rarity rolled first like every charm) stays as it is (the user, 15 Dec). Bot noise is about 0.4 depth at 30 runs; 60 to 100 runs a setup would settle the close calls.
- **Focus (the user, 15 Dec): the items list and checks and balances; queue steps 14 to 16 on hold** (harder bosses will come from more debuffs). Fusion II (v1.175 to v1.176) and Batch 2b (v1.171 to v1.174) are merged, the user to judge: their notes are in `HISTORY.md` "Now entries moved 16 Dec". **Balance window (the user: its own window):** `BALANCE.md` "Still to measure"; the bot is in `tools/bot`.
- **Crates, v1.185 (21 Dec, merged to main 21 Dec; the user to judge):** the user's 32x32 crate sheet finished and extended to every tier (`CRSP` in `icons.js`, `ART.md` "Crates"), a new opening (drop, shake, crack lit in the best pick's colour, lid flies, a beam), every pick a card in a 2 by 2 grid (the user's sketch) whose big reel stops one by one and shrinks to the card's top left as its text and Take appear (one screen, one tap: the user turned down a second screen per pick), arcade sounds (`RULES.md` crates paragraph). 12x12 icons redrawn (cursed kept). Not done: the run bot (no rule changed).
- **Crate show, v1.186.1 to v1.186.3 (22 Dec, merged to main 22 Dec; the user to judge):** v1.186.3 the cursed crate lets 7 blue-grey wraiths out with a low laugh (`ART.md` Crates). v1.186.2 the beam runs on behind the rim and flares to fill the opening (the user: a gap between beam and crate). full-screen opening scaled by the best pick (`crLv` 0 to 5, 5 = Fusion II): beam from inside the crate to the top, rays, shockwaves, coins, fireworks (3+), confetti and screen shake (4+), build-up and fanfare sounds (`crbuild`, `crfan`, `crfw`); reels slower (V 560) with rare, met Legendary and met fusion icons flashing past on plates and a near miss, stops about .55 s apart (longer before a good one); each tap stops the next reel (`RULES.md` crates, `ART.md` "Crates").
- **Pixel frames, v1.186 (21 Dec, merged to main 21 Dec; the user to judge):** every remaining rounded panel, card, tile, slot, chip, tab, small button, the tooltip and the bag drawn as pixel frames from their own colours (`pxFr` in `pxui.js`, `ART.md` "Pixel frames"); the canvas `rr` steps its corners (jar HUD, jar corners, Classic too). Crates v1.185 went to main with it.
- **Order (the user, 21 Dec):** (1) the crates and everything around them (Vampire Survivors style jackpot reveal: reels in a grid, 4 shown for Crowbar, stop one by one, sounds; the user's 32x32 crate sheet raised to the standard; wood crate stays); (2) the remaining rounded UI made pixel: done in v1.186; then the user decides. Puffed Up, Deflated, First Bite and the Spiked Collar change are not on main (may be on the Duet branch: do not look until told).
- **Branch:** `claude/amazing-franklin-qpp6bo` (21 Dec: crate rework, the user's sprite sheet and PDF). Leave `claude/project-thread-n5gcnf` (the user's Claude Duet work: boss animations, maps) alone until the user says to look at it. **Main is at v1.186.3** (v1.183.4: stack badges count up at once; v1.183.5: Rogue score pop-ups and charm merge effects at 3/4 size, the user to judge: `FXMS` in `fx.js`, the `.75` in `engine.js` `pop`; no earlier change had enlarged them, measured back to v1.95). Old "Now" entries are in `HISTORY.md`.
- **Queue (the user's notes, agreed 7 Dec; one step a window):** steps 1 to 11 done (detail moved to `HISTORY.md` "Queue steps 1 to 11", 15 Dec). 12 to 16: the user's full notes are in `DESIGN.md` "Queue notes, steps 12 to 16". 12 in progress: Cursed charms done in v1.155, Cursed Crate skip reward and 11 awards in v1.156 (`RULES.md` and `DESIGN.md` "Cursed charms", the user to judge; the hellfire `cuAura` in `fx.js` is kept unused for a later item, the user liked it); Perishables on hold (the user is writing notes, may drop them). Stackable charms: the user is thinking of them first, then a list. Toolshed I/II/III done in v1.158, merged to main (`RULES.md` "Toolshed": shed scene, 3 awards, Pegboard background, Cash Rules picture, Boom Bap sounds), the user to judge. Melon Fever scene done in v1.160. Monstera done in v1.161 (Orchard, second Overripe source, raises the growth cap). Exotic fruit charms: on the backburner (the user, 9 Dec). 13 Pet Update: done (part 1 v1.163, batch 1 v1.164, the birds in batch 2 and 2b v1.171 to v1.174, pet balance v1.178; all to judge). Step 14 (The Syrup phase 2, The Leech) dropped until the user brings it up again (21 Dec). 15 social waits (the user started its animations on the Duet branch). 16 on hold. Stackable charms are done (the user, 21 Dec). Items and systems go list first.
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
| `BALANCE.md` | Run bot results per item and what is still to measure. Read before any balance change. |
| `HISTORY.md` | Old session notes (v1.131 to v1.144.4). Rarely needed. |
| `README.md` | Player and host notes, Firebase setup. |

# Overripe

A drop-and-merge physics game (drop fruit, matching pairs merge one size up, 11 sizes, the last a watermelon). Static site, no build step, no dependencies, installable PWA, hosted from the repo root (GitHub Pages). Rogue mode is the main game: a full roguelite (charms, Orchard, tools, fusions, seeds, crates, bosses with phases, awards, Ripeness, starting jars). Classic and Wild are finished: do not change them unless asked.

Scripts, in load order (one global scope): `icons.js`, `rogue.js` (rules and data), `core.js`, `draw.js`, `jars.js`, `fx.js` (scenes), `engine.js` (`makeGame`), `app.js`, `social.js`, `pets.js` (skill tree portraits), `maps.js` (the depth map), `rogue-ui.js`, `pxui.js` (pixel buttons and the shop stall), `glue.js`, `tutorial.js`, `dev.js`, `boot.js` (last). `index.html` is the shell, `style.css` all CSS (very long lines: grep the selector), `font.css` the base64 font (never open or grep it with output), `sw.js` the service worker, `fxlab.html` the scene preview page. Details per file: `ARCH.md`.

## Run and test

- Serve with a tiny Node static server (`fs.readFile`, `Connection: close`, `Cache-Control: no-store`) as a background task: `python3 -m http.server` stalls under Chromium here. Load with `waitUntil:'domcontentloaded'`, retry up to 4 times, contexts with `serviceWorkers:'block'`.
- No test suite: drive the page with Playwright, fail on any `pageerror`. Step the engine by hand: `G.g.up(x)` drops, `G.g.update(.016)` one frame, `G.g.peek()` hidden state, `G.g.snap()`/`load()` the pile. A drop is ignored while `cool>0` (0.4 s at jar start, 0.55 s after a drop). Top-level `const`s (`G`, `RUN`, `RG`, `PF`) are reachable from `page.evaluate`.
- Boss jar test: `const R=RG.new('classic',1);R.dev=1;rgStart(R);RUN.depth=5;RUN.jar=2;RUN.bs[4]=boss;RUN.bs[5]=boss;RUN.sc={};rgGo();`
- `?dev` opens the dev panel (any depth, jar, boss, items, crates, coins; marks the run `R.dev`). `?perf` shows fps and the costliest scenes.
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
- The run save has a version (`RV`, 13): any change to its shape needs a bump and a migration in `RG.saved`. New `up` keys need none.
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
