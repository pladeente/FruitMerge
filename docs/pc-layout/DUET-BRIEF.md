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

## Handover, the 11 screens (24 Dec 2026)

Branch `claude/sideways-phone-screens-9fv9az`, from main at `0e22941` (v1.208). One commit a screen, then fixes. The version, `LOG` and `CACHE` are untouched. Pictures, drawing on the left and the game on the right: `mobile-landscape/built/`.

**Built:** shop, run map, item card between jars, Jar cleared, crate, skill tree, game over (first page), Run Info (Items), main menu, New run (Your run), Options (Screen, with Screen direction).

**How it works:** `wide-ui.js` and `wide-ui.css`. The upright function still runs in full, then hands its page over; the new file reads the texts, prices and `data-a` buttons from it and lays them out again. The hand-over lines are in `rogue-ui.js` (`rgShop`, `rgHub`, `rgClear`, `rgCrate`, `rgPet`, `ovPre`, `rgSetup`, `rgInfo`), `app.js` (`menu`), `menus.js` (`opts`), `maps.js` (`mpMount`) and `wide.js` (`wdCols`, `wdTip`, `wdTut`). Two lines do more than hand over: `ovShot`/`ovPlay` in `rogue-ui.js` can crop a sideways picture of the jar and draw a taller lair, and `opts` adds How to play, Report bug and Install to Game while sideways. `ARCH.md` does not list the new files yet.

**Different from the drawings, and why**
- Shop, map and crate have a Run Info button: it is the only way to Almanac, Options and Save & quit.
- The map shows coins, Shop, Contract and held tickets, and the curse that starts in phase 2. Curses stand two to a row when space is short. The contract and ticket sheets open as they do upright.
- The item card has no Close: a tap anywhere else closes it.
- Jar cleared: with two or more pets to train, each gets a Skill tree button with its picture instead of a line of text.
- Crates with many picks slide sideways. A fusion with two forms takes a double card; long form texts scroll on a small phone. The opening show and the reels keep today's art.
- Skill trees of the Slingshot and Stopwatch have five rows, so the tree scrolls.
- Game over has the name box or the name and title, which the drawing left out.
- New run shows the Ripeness wins under each jar, and the rule text opens the full list.
- Main menu: with no saved run the card says Start and Daily run is full width. With no background equipped it is the plain cream one, as upright, not the orchard of the drawing.
- Options from the main menu has one tab on top.
- The fullest shop on a small phone (9 charm slots, 6 specials, Void and Keep on the plate): the last shelf's taps are 27 cells wide, not 30, and the item's text scrolls in a narrow box.
- Large uses the small phone layout on a normal phone, because the drawn one does not fit.

**Not built, opens as before:** everything under "Draw only". So the other Run Info and Options tabs change look when tapped, until those are built.

**Tested** in Chromium with touch: 914x411, 844x390, 667x375, 914x331 and 1180x820, all three UI sizes, both hands (every button checked to be on the screen, uncovered and big enough). Every button of every screen tapped by real touch at 914x411 and 667x375. Turned on every screen, by the phone and by Screen direction. A run from New run to a win at depth 8 by touch at 914x411, and one to game over at 667x375 left handed: jars were won by setting the score, not by play. The whole tutorial. 9 and 10 charm slots, a full bag, 3 coins, a fusion for sale, sold out shelves, a contract. Upright and PC compared with main, element by element, on 11 and 8 screens: no difference. Classic and Wild sideways: no difference. No page errors.

**Not tested:** a real phone, Safari, the frame rate on a phone, signed in accounts (friend badge, title beside the name), sending a score (the test machine can not reach the database), and the daily run past its first tab.

## Drawn, Dee said yes (25 Dec 2026)

`mobile-landscape` 17 to 33, each with a small phone version: Almanac, Skins, Scores, Profile, Daily run, Run Info (Boss, Odds, Scores, Upgrades, This run), Options (Sound, Game), Your run (after game over), You win, the crate opening, buying when full, the Contract offer. **None is built.** Source: `source/more-screens.js`, pictures by `source/more-run.js`. Names, scores and numbers in them are made up.

New ideas in them, all four agreed by Dee on 25 Dec:
- **Almanac and Skins:** a wall of icons, and the one you tap is explained on a plate under it (as in the shop), in place of today's long list.
- **Buying when full:** your charms on the side get a price tag. Tap the one to sell, no card over the shop. The first tap only picks the charm, the second is on a button that names both (agreed 25 Dec, "Round two" below).
- **Scores:** your own place stays in view at the foot. If the exact place is not known, the row shows the best score without a number.
- **You win:** the final boss on the left, as on game over.

**Merging (24 Dec):** main moved to v1.208.1 after this branch started. Only one line conflicts, the top of `sw.js`: keep the new, higher `CACHE` number and this branch's `CORE` list (it adds `wide-ui.js` and `wide-ui.css`). The merged game has not been run.

## Round two: building 17 to 33 (starts when Dee has played v1.209)

Built by Claude Code, not by Duet: Duet only does the design and animations (Dee, 24 Dec), and the design is done. Main has the first 11 screens merged as v1.209.

**What the check of the first 11 found, so it does not come back:**
- Continue from the sideways menu goes straight to the shop or map with no jar first. The menu's class (`wum`) stayed on and hid the charms. Test every screen by that way in too.
- Offers with no `ex` list (Wishing Well, Picker's Choice, Early Restock, held tickets) threw when tapped. Tap every kind of thing a screen can hold, not only the common ones.
- A screen without `bk:'sky'` let the live jar show round its edges. Every screen has it now.
- Dee plays on a Pixel held upright with Screen direction on Horizontal: 411x844, turned by the page. Test at that size as well as in a real sideways window.

**The jar has changed since the drawings:** Mult, item names and counts are gone from it (Dee: cluttered). Where a drawing shows the old jar behind a card, keep the jar in the game. Keep these screens as calm: nothing on them that is not needed.

**Order:** Run Info's other tabs, Options (Sound, Game), Almanac, Skins, Your run, You win, buying when full, the Contract, the crate opening, Daily run, Profile, Scores.

**Buying when full:** a tap on one of your charms only picks it. The sale happens on a button on the plate that names both ("Sell Echo, buy Bell Miner"), so a wrong tap never sells a charm. Prices and rules stay exactly as they are upright.

**Search boxes** (Almanac, Skins): the page turns upright while the phone's keyboard is open (`turn.js`) and turns back after. What is typed must survive both turns.
