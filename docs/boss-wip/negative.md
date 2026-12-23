# The Negative (id `neg`), handover (branch `claude/zen-ptolemy-yftlm7`)

Built 23 Dec from Dee's spec with the user's answers. Full entry: `BOSSES.md` "The Negative".

## The go (the user, 23 Dec)
- Copies the size only, your side stands still on his turn, his overflow only costs him fruit, other boss rules in the jar act on you only. First depth 4 for now: the user places it in a later difficulty audit.
- Pets: yes, as negative pets on his pile. Tools and coins: no.
- His turn runs at x2, x3 while you hold the screen.
- Phase 2 (Unfair advantage) starts at half the target, the game's standard (the art notes said a third). If he turns out too hard, the user's lever is to push it back.
- Sounds: camera shutter, kookaburra laugh, lyrebird whistle. Map: the user's, `art/maps/neg-map.js` on `claude/overripe-art-pack`, used as drawn.

## What changed where
- New: `boss-negative.js` (after `rogue-ui.js` in `index.html`, after `fx.js` in `fxlab.html`, in `CORE` in `sw.js`).
- `engine.js`: the block above `phase2` (`ngGame`, `ngDrop`, `ngFx`, `ngTick`), `gen`/`deal`, `fxLv`, `zTgt`, `bossR`, `api.ngs`, `jar`, `down`/`move`/`up`/`use`/`act`/`hud`, `update`, the overflow and the clear and fail lines, `draw` (HUD bars, spin, colours, pets), `peek().ng`.
- `fx.js`: `top(c,g,w)` can draw only the bosses or only the rest (the Peregrine Falcon has to be under the colour flip on his side).
- `rogue.js`: `BOSS.neg`, `ICN.neg`. `icons.js`: `b_negative`. `core.js`: `BSKYB.neg`, the loss reason `race`. `rogue-ui.js`: the loss reason (3 places), `OVY.neg`. `fxlab.html`: card `bneg`. `BOSSES.md`, `ARCH.md`.

## Measured
- Difficulty: the run bot, 72 seeded whole runs (36 with no start item, 36 starting with Hot Streak), The Negative on every boss jar from depth 4 to 7. When he got there first it was noted and the jar played on. Of 201 jars the build cleared, he was first in 37 (18%, the aim was about 1 in 5): depth 4 9%, 5 22%, 6 20%, 7 30%. 34 of the 37 came in phase 2. 13 jars failed anyway.
- His aim is about as good as the bot's (48 same fruit lists each: mean 216 against 225 points). A look-ahead aim gained under 10%, so it was left out. Levers: `NGM` (misses, phase 1 30%), when phase 2 starts, his drops a turn.
- Cost, whole frame at 412 wide, headless, drawing forced to finish: 1.4 to 2 ms with no charms, 2.1 to 2.8 ms with 8 charms (95th percentile 4.2), plus up to 0.7 ms of update. The Storm with the same build: 3.2 ms.
- Your run is untouched by his turn: the whole `RUN` compared before and after 102 turns, all charms in groups of 8 with Orchard items: no difference, no errors.

## Checked
- Both phases, win, loss (game over text and picture), defeat, 412x839 and 360x740, all starting jars, Ripeness 8, as a mini boss, as either rule of the Orchard Queen, most pets and pet fusions on his side, a finger held through his turn (nothing drops on release), the space key, the map walk and Start gag, the lab card.
- Art: all 18 poses at 6x (outlines closed, no stray cells, symmetric, centred). Changed from Dee's sheet: the outer plumes of the raised tail are shorter, their ends poked out past the big feathers as loose specks.
- Not checked: a real phone, the sounds by ear.

## At the release
- No version, `LOG`, `CACHE` or `CLAUDE.md` change is in this branch.
- Awards that ask for every boss now need him too.
- The Grandmaster's branch adds its loss reason (`mate`) on the same lines as `race` in `core.js` and `rogue-ui.js`: keep both.
- `fxlab.html` shows only him: the spin and the negative colours are drawn by the engine.

## Seen, not touched
- The Orchard Queen with The Vise in her pair draws at about 72 ms a frame headless with any partner (measured with The Taxman and with The Negative). It is on main already.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 12, 15, 19, 23, 29, 36, 43 (mean 25.2). The old bosses' mean is 12.3.
- First depth now 4, suggested 4. Details: `BALANCE.md` "Boss placement".
