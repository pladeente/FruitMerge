---
description: Open the icon audit page and pixel editor, bring in what the user drew or marked, and put new icons on it
argument-hint: "[what to do, e.g. add these icons, put my drawings in the game] (empty: just open it and read what is new)"
---
## State gathered for you

- Branch: !`git rev-parse --abbrev-ref HEAD`
- Icons on the page: !`grep -c '"id"' tools/icons/page/icons.json`, saved drawings and marks: !`grep -c '"g"' tools/icons/saved/edits.json` and !`grep -c '"v"' tools/icons/saved/marks.json`

## Your job

Focus: $ARGUMENTS

The page is **Overripe icon audit**, https://claude.ai/artifact/Rf6iror3dx7u5X7m7H3hLF, private to the user (they use it on a Tab S6 Lite with the S Pen). Read `tools/icons/README.md` first: it has every step below in full.

1. **Give the user the link straight away**, in one line, so they can start.
2. **Read what is new:** `db_list` on the page for `edits`, then `marks` (`limit: 1000`, `as_file: true`), then `node tools/icons/save.js <edits file> <marks file>`. Say in a few lines what changed since the last save: their drawings, the faults with their notes, how many are left to check. A drawing or mark with no `rv` or `a` is from the first check, already dealt with: `save.js` and `pull.js` skip it.
   The **Dialogue** tab (what the map's characters say) saves in the collection `talk`: `db_list` with `limit: 500`, `as_file: true`, then `node tools/talk/talk.js pull <file>` to look and again with `--write`. It changes `lines.js` and `page/talk.json`: publish `talk.json` after.
   The **Fusions** tab (the user's ideas for fusions) saves in the collection `fuse`: `db_list` with `limit: 500`, `as_file: true`, then `node tools/icons/fuse.js read <file> --save`. Tell the user which ideas are new, build none without their go (README, "The Fusions tab").
   The **Ideas** tab (our proposals, with the user's Build it, Change it, No and notes) saves in the collection `ideas`: `db_list` with `limit: 500`, `as_file: true`, then `node tools/icons/ideas.js read <file> --save`. Their Build it is the go for that idea.
   The **Fellas** tab (names, moves and frames) saves in the collection `fella`, its drawings in `edits`: `db_list` with `limit: 200`, `as_file: true`, then `node tools/icons/fella.js pull <fella file> <edits file>` to look and again with `--write` (README, "The Fellas tab").
3. **Then the focus above.** With none: put their drawings in the game (`pull.js`), redraw the faults, and send those back to the page as a new round. New icons: `docs/icon-style.md` in full first, drawn with the kit in `tools/icons/draw`, added with `add.py`.
4. **Commit and push** `tools/icons/saved`, `tools/icons/page` and any drawing with the work, so nothing lives only on the page.
5. **If the page is gone or will not open:** publish `tools/icons/page` as a new one and put `tools/icons/saved` back into it (README, "If the page is lost"), then change the link here, in the README and in `CLAUDE.md`.
