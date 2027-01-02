---
description: Bring the Overripe wiki page up to date with everything changed since it was last updated
argument-hint: "[anything to add or check first] (empty: just update the page)"
---
## State gathered for you

- Branch: !`git rev-parse --abbrev-ref HEAD`
- Page last updated at: !`cat tools/synergy/page-at.txt`
- Wiki changes since then: !`git log --oneline "$(cut -d' ' -f1 tools/synergy/page-at.txt)"..HEAD -- tools/synergy/links.txt tools/synergy/mechanics.txt tools/synergy/themes.json tools/synergy/builds.json tools/synergy/page | head -30`
- Game changes since then: !`git log --oneline "$(cut -d' ' -f1 tools/synergy/page-at.txt)"..HEAD -- rogue.js engine.js | head -30`

## Your job

Focus: $ARGUMENTS

The wiki's text lines are written with each change to the game (`tools/synergy/links.txt`, `mechanics.txt`); the page is only updated here (the user, 27 Dec: to save tokens).

1. **Nothing changed since the last update and no focus:** say so in one line and stop.
2. **Catch what was missed:** for each game change listed above, check that its item, boss or mechanic has its lines. Grep the name, never print the files whole. Every line must be true in the code. Add what is missing, and the focus if there is one.
3. `node tools/synergy/make.js`. New look or fruit skin only: `NODE_PATH=$(npm root -g) node tools/synergy/looks.js <port>`.
4. **Test** `tools/synergy/page/index.html` once upright (411x844), sideways (844x411) and on a PC, all in one script: no page error, a changed entry opens, the web opens.
5. **Update the same page**, never a second one: https://claude.ai/artifact/Whc84Z15PmWNRpK5Ec2LRm (`f0846a9e-b834-40ac-bac0-d952d5d26cc0`), only the files that changed among `index.html`, `balance.js`, `balance.json`, `map.json`, `fruit.png`, `looks.png`, `music.js`, `music.css` and the files in `music/` (`tools/sounds/README.md` "The Music page of the wiki"). Never with mode `replace`: the clips in `music/v/` are only on the page.
6. Write the commit the page now matches into `tools/synergy/page-at.txt` (`<short hash> <version> <date>`), commit, push the dev branch.
7. Tell the user in a few lines what is new on the page, with the link. It is a wiki, never an audit: a fault found in the game goes on the list in `CLAUDE.md`, not fixed unasked.
