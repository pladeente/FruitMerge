# Overripe social art (18 Dec 2026)

Two sets, not wired into the game yet. Open `preview.html` to see everything animated at real size (it needs nothing else). `sheets/` has the same as still PNG contact sheets.

## Files

| File | What it is |
|---|---|
| `frames.js` | `FMK` (small drawing helpers) and `FMD2` (the five frames) |
| `emoji.js` | `EMP` (palette) and `EMJ` (26 emojis) |
| `preview.html` | Live preview: frames around four profile pictures, emojis on dark and light, a chat mock-up |
| `sheets/frame_<id>.png` | Every animation frame of each profile frame, around the owl, 6 px a cell |
| `src/` | The Python that builds `emoji.js` (`python3 src/out.py`). Editing the grids in `emoji.js` by hand works too |
| `sheets/emoji_1.png`, `emoji_2.png` | Every animation frame of each emoji, 6 px a cell, with a 2x real-size copy at the right |

## Profile frames (`frames.js`)

Same format as `FMD` in `app.js` (v1.175.3, the Fusion II frame `f2`): `{W,H,X0,Y0,F,d(px,f)}`. The picture's 18x18 box sits at `X0..X0+17`, `Y0..Y0+17`. `F` frames at 8 fps (125 ms, what `fmE` already uses). `d` calls `px(x,y,'#rrggbb')`; nothing draws on the canvas edge.

| id | Name | W x H | X0, Y0 | Frames | What moves |
|---|---|---|---|---|---|
| `vine` | Overgrowth | 34 x 43 | 8, 12 | 12 | Ivy leaves sway, a bud opens into a blossom, a cherry pair bobs, a monarch butterfly flutters |
| `rind` | Rind Royale | 30 x 46 | 6, 16 | 12 | Watermelon rind band, a gold crown with a shine and twinkle, a juice drop falls |
| `hell` | Hellfire | 32 x 44 | 7, 16 | 12 | Charred iron band with glowing cracks, a crown of fire, curled horns, a skull with flickering eyes, embers |
| `frost` | Cold Snap | 32 x 44 | 7, 10 | 12 | Ice band with a glint sweep, a snow cap, icicles with a drip that swells and falls, snowflakes |
| `krak` | Kraken's Grip | 36 x 42 | 8, 12 | 12 | Brass porthole band, a tentacle that wraps it and curls, bubbles rising |

To wire in: paste the `FMK` block above `const FMD=` in `app.js` and the five entries into `FMD`. Then add them to `COS.fm` with whatever unlocks you choose. `fmB`, `fmE` and the canvas draw path already handle any `W`, `H`, `X0`, `Y0` and `F`, so no other code should need to change. `fmB` passes numbers 0 to 5 for its own palette, these frames always pass colour strings, so both work.

Unlock ideas (yours to pick): Cold Snap for beating the Cold Snap boss, Hellfire for a cursed-charm award, Kraken's Grip for a deep Endless run, Rind Royale for the Melon Queen, Overgrowth for an Orchard award.

## Emojis (`emoji.js`)

18 x 18 letter grids (a 16 x 16 picture with a dark outline around every part, sparkles and drops included) in the `AVD` format of `icons.js`: `g` (16 rows), `fr` (one entry a frame: `o` row overrides, `dy`, and `dx`, which `AVD` does not have yet), `t` ms a frame, `n` a display name. No background, so they sit on any bubble. Colours come from `EMP`, which is `PXP` plus 19 extra letters (each listed in the file).

| Group | Emojis |
|---|---|
| Fruit faces | `cheers` Cherries clink, `lol` Lemon crying with laughter, `hype` Orange cheering, `omg` Apple shocked, `zzz` Pear asleep, `wow` Pineapple gasp, `shy` Peach blushing, `smug` Watermelon smirk, `love` Strawberry heart eyes, `sad` Grape crying, `rage` a cherry boiling over, `hmm` Rockmelon thinking, `rock` the rock, deadpan |
| Game | `merge` two cherries merge into a strawberry, `golden` a gold melon with a shine, `overripe` a rotten fruit with a fly, `coin` spinning coin, `crate` crate opening, `close` an overflowing jar, `combo` flame |
| Bosses | `reaper` the Reaper, `twins` the Twins, `storm` the Thunderbird's cloud, `queen` the Melon Queen, `cold` Cold Snap (a cherry frozen in ice), `rip` a tombstone with a ghost cherry |

Every emoji is 3 to 7 frames, 100 to 300 ms a frame. Suggested display size: 2x (36 px) in chat, 3x (54 px) for a reaction picker, 1x (18 px) inline next to names. They stay readable at 1x but the faces are clearest from 2x.

To wire in: load `emoji.js` (or paste `EMP` and `EMJ` into `icons.js`), then draw with the same loop as `avB`, but 18 cells a side instead of 16, adding `f.dx` to x. The simplest path in chat is `:id:` tokens replaced by a small canvas or a CSS sprite built once per emoji, the same way `avE` builds picture sprites.

## Open questions

- Which unlock opens each frame (ideas above), and whether any should be shop items instead.
- Whether 26 emojis is the right number, or you want a pack per boss later.
- Chat size: 2x was my default.
