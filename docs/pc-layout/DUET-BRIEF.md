# Brief for Duet: the sideways phone screens (24 Dec 2026)

Overripe plays sideways on a phone since v1.205, but only the jar. Every other screen still opens in its upright shape. Dee approved drawings for 11 of them: **build these in the real game.** The drawings are the goal, not a suggestion.

**Read first:** `CLAUDE.md` (the standard, code conventions), `LAYOUT-NOTES.md` in this folder ("3. Mobile landscape"), `ARCH.md` ("Mobile landscape", "Screen direction", "UI size and opacity").

## What to make, in this order

Pictures are in `docs/pc-layout/mobile-landscape/`. Each has a `-small-phone` version (1334x750): build both shapes. The drawing code, with every size in cells, is `docs/pc-layout/source/phone-screens.js`.

| # | Screen | Picture | Drawn by | The upright screen it replaces |
|---|---|---|---|---|
| 1 | Shop | `6-shop` | `shopP` | `rgShop` (`rogue-ui.js`), `stallFit`, `stallPlace` (`pxui.js`) |
| 2 | Run map | `7-map` | `mapP` | `rgHub` (`rogue-ui.js`), `maps.js` |
| 3 | Item card between jars | `12-item-card` | `cardP` | `wdTip` (`wide.js`), `rgCharm`, `rgTool` |
| 4 | Jar cleared | `8-jar-cleared` | `clearP` | `rgClear` |
| 5 | Crate | `9-crate` | `crateP` | `rgCrate` |
| 6 | Skill tree | `13-skill-tree` | `treeP` | `rgPet` |
| 7 | Game over | `16-game-over` | `overP` | `rgEnd`, `ovEnd` |
| 8 | Run Info | `15-run-info` | `infoP` | `rgInfo`, `iHead`, `iFoot` |
| 9 | Main menu | `10-menu` | `menuP` | `menu` (`app.js`) |
| 10 | New run | `14-new-run` | `newP` | `rgSetup` |
| 11 | Options | `11-options` | `optP` | `opts` (`menus.js`) |

**Draw only, then wait for Dee's yes:** Almanac, Skins, Scores, Profile, Daily run, the other tabs of Run Info (Boss, Odds, Scores, Upgrades, This run) and of Options (Sound, Game), the pages after game over, the win screen, the crate opening show, buying from a full build, the Contract offer. Same style, both phone shapes, as `17-...png` onwards. Until they are built they open as they do today.

## Decided by Dee
- The Skill tree button is on an item's card between jars only, never during a jar.
- The left hand switch swaps the two sides on every screen: your items to the right, the main button under the other thumb.
- Buttons are pixel buttons like the rest of the game.
- UI size and UI opacity (Options, Screen) keep working.

## Decided in the drawings (Dee approved them)
- Your items stand on the left as icons on every run screen. Tap one for its card.
- Shop: the chosen item and Buy are on one plate under the shelves, so no card covers the goods. Small phone: no names on the shelves, and the specials move from the chalkboard to the third shelf.
- Map: the run ladder and the full skip ticket are left off a small phone.
- How to play and Report bug move from the main menu into Options, Game (sideways only).
- Options was drawn before Screen direction existed: Screen needs a fifth row for it, Auto, Vertical, Horizontal.

## Rules
- **Branch:** your own, from the latest `main`. Never push to main and never bring over the older art branches whole. One commit a screen, so each can be checked alone.
- **Files:** put it in two new files, `wide-ui.js` and `wide-ui.css`, loaded after `glue.js` and `wide.css`. Add both to `index.html` and to `CORE` in `sw.js`. In the other files change only the line that hands over to the sideways version.
- **When it is on:** the game is wide (`trnL()`), touch (`TRQ[0].matches`). `wdOn()` covers a run. The main menu, New run and Options need the same test without a run. Never use `matchMedia('(orientation:landscape)')`: the player can force the direction.
- **Upright, PC, Classic and Wild must not change at all.**
- **Same actions, same rules:** keep every `data-a` action, price helper (`RG.pr`, `RG.crCost`, `RG.usCost`, `RG.upCost`, `RG.rrCost`, `RG.sv`) and text. Only the layout is new. Never change what the shop or crates offer, or the save.
- **Real elements:** real buttons and text on pixel backings (`wdPan`, `wdTile`, `wdBtn`, `wdPlc` in `wide.js`), in cells of `WU` css px. The drawings paint text on a canvas: do not copy that.
- **Sizes:** anything you tap is at least 30 cells. Text 8 cells or more. 30 css px clear at both ends for the camera. Main screens do not scroll. Lists may.
- **Turning the phone** on any screen swaps layout and loses nothing: the chosen item, the tab, the scroll.
- **CSS units:** `var(--vw,1vw)`, `var(--vh,1vh)`, `var(--sal,env(safe-area-inset-left,0px))`, never the bare ones (`ARCH.md` "Screen direction").
- **Names:** all scripts share one scope. Search every `.js` for a name before using it at the top level, a clash stops a whole file from loading. Start yours with `wu`.
- No frameworks, no build step. Match the dense style and never reformat existing lines.

## Done means
1. Checked at 914x411, 844x390, 667x375, 914x331 (browser bar showing) and 1180x820, at all three UI sizes, with both hands.
2. The awkward cases: 8 or more charm slots, a full bag, the longest item texts, no coins, sold out, a boss jar next, a fusion for sale, a Contract running, the tutorial.
3. Turned both ways on every screen, by the phone and by Options, Screen, Screen direction.
4. Every button pressed with a real touch, no `pageerror`, a whole run played sideways.
5. Upright compared with main: no difference.
6. A screenshot of each screen beside its drawing, both shapes, in `docs/pc-layout/mobile-landscape/built/`.
7. A short handover at the end of this file: what is built, what differs from the drawings and why, what is not tested. Leave the version number, `LOG`, `CACHE` and the merge to Claude Code.

How to serve and drive the game: `CLAUDE.md` "Run and test".
