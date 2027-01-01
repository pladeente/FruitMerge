# The icon workshop

Open it with **`/editor`**. The page is "Overripe icon audit" (https://claude.ai/artifact/Rf6iror3dx7u5X7m7H3hLF, private to the user): all the icons (583) with name and text, Good and Fault buttons, notes, and a full pixel editor made for the user's Samsung Tab S6 Lite and pen. The same page also runs from this folder on its own (any static server, or GitHub Pages at `tools/icons/page/` once on main): then it saves on that device only, and More, Copy a backup gives the work as text. **What the user draws there wins over ours.** Rules for drawing: `docs/icon-style.md`. The list: `docs/icon-list.md`.

| Here | What it is |
|---|---|
| `page/` | The page itself: `index.html`, `page.css`, `check.js` (the checker), `edit.css`, `edit.js` (the editor), `icons.json` (every icon on it), `pal.json` (the palettes and the number of the check, `audit`) |
| `saved/` | A copy of the user's own drawings (`edits.json`) and marks (`marks.json`), from the page's database, for the check going on. `passed.json`: every icon passed so far. `check-1/`: all marks and drawings of the first check (26 Dec) |
| `screens.js` | The bigger canvases (Screens on the page, so far the contract, 214x262): makes `page/screens.json` and the words laid over it (`page/words-*.png`) out of the running game |
| `save.js` | Page database (or the page's own backup) to `saved/` |
| `pull.js` | The user's drawings into `icons24.js` |
| `add.py` | Drawn icons onto the page |
| `list.js` | The icon list with batches and old grids, as json |
| `draw/` | The drawing kit (`kit.py`), its runner (`run.py`), and the source of every batch drawn with it |
| `draw/anim.py` | The icons that move in the game (skip tickets): run it with `--write` after a change to one of them |
| `test.js` | Serves the page and drives every tool in a browser at the tablet's size, the pen and fingers too (a missed lift, a cancelled stroke, a palm), and the other screen sizes: `NODE_PATH=$(npm root -g) node tools/icons/test.js [folder for pictures]`. About a minute |

Set `ICON_OUT` to a folder in the scratchpad: sheets and json go there, never in the repo.

## Read what the user did

- Collection `edits`: one document per icon, `{g, t, rv, l}`. `g` is 576 letters of `PXP24` row by row (all shown layers as one), or `''` when the icon is back to ours. `l` is there only with more than one layer. No `rv`, or one below the icon's, means an older drawing already dealt with: skip it.
- Collection `marks`: `{v: 'ok' | 'fault' | '', cells, note, rv, a}`. `rv` is the round it was marked in: a mark older than the icon's own `rv` in `icons.json` is for the drawing before. `a` is the check: lower than the current one counts as no mark.
- `meta/audit` `{n}`: the current check, when the user started one with More, Start a new check. `vers/<id>`: up to 12 older versions the page keeps for the user.
- `db_list` for each with `limit: 1000`, `as_file: true`, then `node tools/icons/save.js <edits file> <marks file>` (`-` skips one).
- **Drawings into the game:** `node tools/icons/pull.js <edits file>` to look, again with `--write`. It names any gap in an outline: ask before closing one.

- **A screen** (`edits/contract`, the user, 28 Dec: they design the contract's new look): `g` is packed, `~`, a letter and three digits is that many of it (`UL` in `page/check.js` opens it), 214 wide, letters of `PXP24` or of `pal` in `page/screens.json`. No marks. `pull.js` skips it: it goes in the game by hand, in `wuCt` (`wide-ui.js`, one square is one unit) and `.wp` (`style.css`, upright). The words, icon, pay, line and buttons stay the game's own, on top

## The Dialogue tab

Every line the map's characters say, where the user edits, adds and removes them (28 Dec). `page/talk.js`, `talk.css`, `talk.json` and a face for each (`talk-<who>.png`). The game's side is `lines.js`. `node tools/talk/talk.js make` writes `talk.json` from it, `pull <file> [--write]` brings the user's edits in (collection `talk`, one document a part). A new character: its parts and when each is said go in `W` at the top of `talk.js`. Test: `NODE_PATH=$(npm root -g) node tools/talk/test.js`

## The Fusions tab

Where the user suggests fusions (28 Dec): how many charms, Orchard items and tools go in (4 of each at most), each picked from a list by rarity and category or by search, then who writes the ability and who draws the icon, them or Claude. `page/fuse.js`, `fuse.css`, `fuse.json`.

- **Read them:** `db_list` of `fuse` (`limit: 500`, `as_file: true`), then `node tools/icons/fuse.js read <file> --save`: each idea in words with the text of its items, kept in `saved/fusions.json`. An icon they drew is in `edits` under the idea's id (`fz_...`): `pull.js` names it as not in the game yet, `save.js` keeps it
- **Building one** goes as every new item does (`CLAUDE.md`): list first, build on the user's go. Its drawing goes into `icons24.js` under the new item's id. Once it is in the game, set `x: 1` and a new `t` on its document: it leaves the list
- **`node tools/icons/fuse.js make`** writes `fuse.json` from the game: run it after an item or fusion is added or reworded and publish `fuse.json`. A new item needs a place in `GR` at the top of `fuse.js`, it stops and names it if not
- Test, half a minute: `NODE_PATH=$(npm root -g) node tools/icons/fuse-test.js [folder for pictures]`

## The Ideas tab

What we propose, for the user to answer (29 Dec: it is easier for them to read there than in the chat). `page/ideas.js`, `ideas.css` and `ideas.json`, which is written by hand: how is at the top of `ideas.js`. Each idea has Build it, Change it, No and a note.

- **Read the answers:** `db_list` of `ideas` (`limit: 500`, `as_file: true`), then `node tools/icons/ideas.js read <file> --save`
- **A new list:** add it to `ideas.json` and publish that file alone. An id is never used again for another idea. The ids already used are in `old` at the top of the file (1 Jan: the user passed 73 new tools, charms and fusions, they are in `ideas-go.json`). `b` is what an idea is for: Extends, Bends a rule or Helps. What the user passes moves to `ideas-go.json` (the build list: take an idea out once it is in the game), what they turn down goes
- Test: `NODE_PATH=$(npm root -g) node tools/icons/ideas-test.js [folder for pictures]`

## The Fellas tab

Every Fella's name, its move and its frames, for the user to change (31 Dec: they asked for the names, "maybe even their animations"). `page/fella.js`, `fella.css`, `fella.json` and `fella-game.js` (the game's own colours and glow, copied, so the preview is what the game shows).

- **What they can do:** rename; play the move in all five colours; change its steps (which frame, how long, order, add, remove); draw any frame in the pixel editor, with another frame faint behind it; copy a frame into a new one (12 a Fella at most) and use it in the move; leave a note
- **Bring it in:** `db_list` of `fella` (`limit: 200`) and of `edits` (`limit: 1000`), both `as_file: true`, then `node tools/icons/fella.js pull <fella file> <edits file>` to look, again with `--write`. Names go where they are set. Moves and frames go to `tools/fellas/own.json` and from there to `fellas-own.js` in the game, which takes their place (the first time it adds the file to `index.html` and `sw.js`: add it to the lists in `CLAUDE.md` and `ARCH.md` too). **Look at every new frame** enlarged and in all five colours before it goes in: stray squares, gaps in the outline, feet off the bottom row. A changed name may also stand in `DESIGN.md`
- **After that, and after a new Fella:** `NODE_PATH=$(npm root -g) node tools/icons/fella.js make`, then publish `fella.json` and `fella-game.js`. A colour keeps its letter and a Fella its canvas, so never delete `fella.json` first
- A drawing is in `edits` as `fl_<id>_<frame>`, packed like a screen. `save.js` keeps it, `pull.js` skips it
- Test, under a minute: `NODE_PATH=$(npm root -g) node tools/icons/fella-test.js [folder for pictures]`

## Draw and send icons

1. `node tools/icons/list.js $ICON_OUT/list.json`, then `python3 tools/icons/draw/old.py 7` for a sheet of a batch's old icons.
2. Write a file in `draw/` (`b5.py` is a good example): `I('id')`, then its parts from back to front. In that folder, `python3 run.py b5 sheet.png` closes outlines, checks size, centre and stray cells, and draws the sheet. `run.py b5 sheet.png id,id 9` draws only those, larger. **Look at every sheet** and fix until nothing is wrong. `clear()` in `kit.py` flags a messy icon, `python3 shade.py $ICON_OUT/done.json` compares the shading with the 232 the user passed. 12 to 24 icons a round, then wait for the user.
3. `run.py` leaves `done.json` in `ICON_OUT`: copy it to a name, then `python3 tools/icons/add.py 5:t:<name>` (batch, set letter, json). Sets: `o` Orchard, `t` tools, `u` upgrades, `x` fusions, `e` bosses and curses, `r` crates and the rest, `c` charms, `b` bag, `f` first 12 (`SN` and `SP` in `index.html`).
4. Publish `page/icons.json` alone (`publish_files` with the slug and live version): the user's marks and drawings stay. An icon that changed shows as "Drawn again, please check" beside the one before, with the user's old note.

**Reviewed** (purple, the user, 27 Dec): what the user marks good or draws in the check going on moves out of its kind into this category by itself, where they can draw it again. A fault, or Good taken off, puts it back. Nothing to do from here: it is read from the marks.

**Reset** in the editor goes back to the original sprite: `z` in `icons.json` (what the icon was before any drawing of the user's; `pull.js` and `add.py` set it), else `g`. What was there goes to Versions.

**Locked:** `add.py` never replaces an icon in `saved/passed.json`, one marked good or one the user drew, until the user marks it a fault in the check going on.

A change to the page: edit the files in `page/`, run `test.js`, look at its pictures, publish the changed files. The pointer code at the end of `edit.js` holds the fixes for the user's pen: do not simplify it.

**A new check** (everything unchecked again): the user can start one on the page. From here: raise `audit` in `pal.json`, copy `saved/marks.json` and `saved/edits.json` to `saved/check-<n>/`, empty both to `{}`, publish `pal.json`.

## If the page is lost

Publish every file in `page/` as a new artifact (icon `Checklist`), with the page's database as `describe_capabilities` says (collections `edits`, `marks`, `vers`, `meta`, `talk`, `fuse` and `ideas`, the owner writes). Then write each entry of `saved/edits.json`, `saved/marks.json` `saved/fusions.json` (collection `fuse`) and `saved/ideas.json` (collection `ideas`) back as a document with the same id. Change the link here, in `.claude/commands/editor.md` and in `CLAUDE.md`.
