---
description: Open the Overripe wiki, answer from it, or add to it (notes from the page, a new link, an export of played runs)
argument-hint: "[an item, boss or question, notes copied from the wiki, or what to add] (empty: just the link)"
---
## State gathered for you

- Branch: !`git rev-parse --abbrev-ref HEAD`
- Links in the wiki: !`grep -c '^[^#].*: ' tools/synergy/links.txt`, last change: !`git log -1 --format=%cs -- tools/synergy docs/synergy-map.md`

## Your job

Focus: $ARGUMENTS

The page is **Overripe wiki**, https://claude.ai/artifact/Whc84Z15PmWNRpK5Ec2LRm, private to the user. A page can be linked to directly: add `#/web` for the whole web, `#/web/<id>` for an item with its web, `#<id>` for its entry, `#music` for the Music page (`/musicdesk`), `#music-<boss id>` for a boss's music.

1. **Give the user the link straight away**, in one line. With no focus, stop there.
2. **A question or an item:** look it up in `docs/synergy-map.md` (very large: grep the name, never print it whole). Check anything doubtful in the code before you say it. Answer in a few lines.
3. **Notes from the page, or something missing:** check each one in the code, then add it to `tools/synergy/links.txt`, `mechanics.txt`, `themes.json` or `builds.json`. Never edit `docs/synergy-map.md` or `page/map.json` by hand: `node tools/synergy/make.js` writes both (and `NODE_PATH=$(npm root -g) node tools/synergy/looks.js <port>` the pictures, only for a new look or fruit skin).
4. **An export of the database:** `node tools/synergy/plays.js <file.json>` shows what paid together in real runs. A pair it suggests goes in the wiki only after the code shows why it works. The export holds account data: use the totals only, never commit it, never put a player's name in the repo or on the page.
5. **After a change:** run `make.js`, commit and push. The page itself is only updated by `/updatewiki` (the user, 27 Dec): suggest it when a few changes have piled up.

It is a wiki, never an audit: no cuts, no verdicts. A fault you find in the game goes on the list in `CLAUDE.md`, not fixed unasked.
