# Overripe wide layouts, notes for Claude Code (updated 24 Dec 2026)

Nothing here is built and no game file was changed. Build a layout only when Dee asks for it.

## Which layout to use (read this first)
There are four layouts. Three are in this folder and they are **separate**: do not mix their sizes or prompts.

| Layout | Use it on | Input | Pictures | Status |
|---|---|---|---|---|
| **1. PC** | Desktop and laptop windows at least 426 x 256 cells | Mouse and keyboard | `pc/` | Approved by Dee, 23 Dec |
| **2. Steam Deck and consoles** | Steam Deck, and the same layout for Xbox, PlayStation and Switch (Dee, 24 Dec) | Controller | `deck-and-consoles/` | Deck jar picture approved by Dee, 23 Dec |
| **3. Mobile landscape** | A phone or tablet held sideways (Dee, 24 Dec) | Touch | `mobile-landscape/` | Jar, boss jar and item card approved by Dee, 24 Dec. Other screens not drawn |
| **4. Mobile upright** | A phone held upright, and narrow windows | Touch | none, it is today's game | Keep the layout as it is. The quick slice below applies here too |

How to pick, in this order:
1. The console or Steam Deck build: layout 2.
2. The main input is touch (`pointer: coarse`) and the screen is wider than tall: layout 3. Never pick it by width alone, a phone sideways has as many pixels as a PC.
3. The window is at least 426 x 256 cells: layout 1.
4. Anything else: layout 4.

A controller plugged into a PC keeps layout 1 and only swaps the key pictures for controller buttons. Turning a phone switches between 3 and 4, and must not move the pile.

## The same in all three
- **Places:** target board top centre, your build on the left (Charms, Orchard, Bag), the numbers on the right (Next and Drops, Mult, Tools, coins and Run Info, the boss of the depth and its rule). Jar in the middle at full height, scenery to both edges.
- **Physics and jar shape never change**, so scores stay fair: `G.W` stays 480, `G.H = height * .94 * 4 / round(height / 216)`.
- All panels, icons and gaps are in whole cells. A cell is a number of screen pixels, and it is worked out differently in layout 3.
- Boss panel goes last on the right, because its text length varies (The Gambler has the longest).
- The jar pauses while an item card is open, as on phones today.
- Take the HUD off the canvas (`if(J){const sj=...` in `engine.js`).

## Tools that need a swipe or an aim
**Dee, 24 Dec: Paring Knife and its associated tools change from a swipe to a quick action that slices when a button is pressed and on screen.** Not built. Today both work the same way: tap the tool, then swipe through a falling fruit.
- **Which tools:** Paring Knife (`knife`) and its fusion Hibachi (`hibachi`). In code: `isKn`, `kSn`, `kOk` and `cutF` in `engine.js`, item text in `TL` in `rogue.js`.
- **The button:** the tool's own button. PC: its number key or a click. Steam Deck and consoles: the button shown on the tool. Mobile landscape: its big button on the right.
- **To settle when it is built (Claude's suggestions, not Dee's):** one press is one cut, and cuts per charge stay as they are (2, and 3 for Hibachi). A press with nothing in the air to cut does nothing and uses no cut. With several fruit falling, cut the lowest one that is size 2 or bigger. The two item texts say "swipe" and need rewording.
- **Everywhere, with a switch in Options (Dee, 24 Dec):** all four layouts get the quick slice, upright phones included, and Options lets the player change between the quick slice and today's swipe. So keep the swipe code.
- **The switch (Claude's suggestions, not Dee's):** call it "Knife: Button / Swipe", start on Button, and save it with the other Options. With a controller it is always Button, since there is nothing to swipe. The item text should match the choice.
- **Other tools that need an answer for a controller (not raised by Dee, ask first):** Slingshot (pull back and let go), Long Arm (tap where the fruit drops) and every tool that says "Tap a fruit" (`tg:1` in `TL`).

## 1. PC
- Cell = `floor(window height / 256)`: 3 at 1366x768, 4 at 1080p, 5 at 1440p, 8 at 4K. Under 768 px tall use half steps (2.5 at 720p).
- Side columns 106 cells wide, 6 from the edge, 4 between panels. Icons 12 cells in a 16 cell tile, charm rows 18 cells.
- Text 7.5 to 8.5 cells, 7 for small labels, 6 only for rarity chips.
- Hover or keyboard focus: cyan corner brackets on the item, its card beside it.
- Key pictures: A and D aim, Space drops, 1 and 2 tools, Tab Run Info, Esc menu.
- **Shop:** one stall, no scrolling. Charms on the top shelf, Orchard, Tools, Upgrades and Seeds on the second, Specials on the chalkboard. The chosen item's text and Buy sit on one plate under the shelves, so no card covers the goods.
- **Map:** the biggest whole scale (6x at 1080p), all 8 bosses above it, the jar's numbers, the skip ticket and Start jar on the right.
- **Title:** today's menu in one column on the left. Quit is new and belongs only in a desktop app.
- **Almanac:** tabs on the left, tiles in the middle, the chosen entry on the right. "Best single merge" is a placeholder, the game does not count it.

## 2. Steam Deck and consoles
- Same cell rule, columns and screens as PC. What changes: no mouse, no key pictures, controller buttons on everything, and one item always has focus.
- Deck: 1280x800, cell 3 (text about 23 px). TV at 1080p: cell 4. Switch in the hand at 1280x720: cell 2.5. The jar and shop were checked at all three.
- When the window is under 440 cells wide (the Deck) the shop's top shelf uses 2x icons and second shelf names take two lines.
- On a TV, keep panels about 5% in from every edge, since some TVs cut the edges off. The pictures do not show this.
- Button pictures follow the controller. Match by position, not by letter:

| Action | Steam Deck and Xbox | PlayStation | Switch |
|---|---|---|---|
| Aim | Left stick or d-pad | Left stick or d-pad | Left stick or d-pad |
| Drop, choose | A (bottom) | Cross (bottom) | B (bottom) or A (right), Dee to pick |
| Back | B (right) | Circle (right) | A (right) or B (bottom), the other one |
| Tool 1 | X (left) | Square (left) | Y (left) |
| Tool 2 | Y (top) | Triangle (top) | X (top) |
| Look at charms | LB | L1 | L |
| Tool 3 | RB | R1 | R |
| Run Info | View | Touchpad | Minus |
| Menu | Menu | Options | Plus |

- In the shop: bottom button buys, left button rerolls, top button continues, left bumper goes to your charms to sell.
- This is the layout only. Xbox, PlayStation and Switch versions each need their own port and approval from that company, which is not planned here.

## 3. Mobile landscape
- Cell = `max(round(1.4 * devicePixelRatio), floor(screen height in device px / 270))`. That is 4 on most phones. Do not use the PC rule: it ignores how small the screen is, and nothing would be big enough to tap.
- **Touch size:** everything you tap is at least 30 cells, on a 32 cell pitch (about 43 to 49 CSS px). Icons are drawn at 2x (28 cell tile).
- **Text:** 8 cells at the least (about 11 to 12 CSS px), 9 to 11 for names and headings.
- **Columns:** up to 180 cells wide, kept 30 CSS px in from both sides for the camera and rounded corners (use `env(safe-area-inset-*)`, and the bigger of the two on both sides).
- **Left:** Charms in two columns with names, Orchard and Bag side by side under it, Menu at the bottom. Under 170 cells wide, charms show icons only, and Orchard and Bag stack.
- **Right:** Next, Drops and Mult in one row, Tools as two big buttons (blue when ready), coins and a full size Run Info, then the boss.
- If the boss rule does not fit (a browser with its address bar showing), show the name and "Tap for the rule".
- No key or controller pictures. A tap opens the item card, with full size Skill tree and Close buttons. The card stays under the target board.
- Aim and drop as today: drag over the jar, let go to drop.
- Checked at 2400x1080 (with and without the browser bar), 2532x1170 and 1334x750. Tablets were not drawn.
- **Not drawn yet:** shop, map, title and menus. Draw them and get Dee's yes before building them.

## Making the scenes wide (tried, works)
- `bgCel` (`draw.js`): column range from `-.45 W, 1.9 W` to `-2.2 W, 5.4 W`, and skip the two edge smears.
- `fx.js`: full width fills from `-2 W` over `5 W`, `fxScnC` mirrors the whole strip instead of 30%, the arena vignette uses the real window edges. Past about 2.5 to 1 (a phone with its browser bar, an ultrawide) the fills stop short on boss jars and the backdrop shows in a strip: work the width out from the window instead.
- `BSKY` .7 to .82 and each `BSKYB` value up .1 (`vise` .95) in layouts 1 to 3, so the target board never covers a boss.
- **Jar backgrounds need no wider versions.** All 15 in v1.203 and the 12 new ones on `claude/overripe-art-pack` were looked at on a 20:9 screen: sky, walls and ground carry on by code. Small strips that stop short and need repeating or finishing: the waves in Great Wave, the wires in Daybreak, the leaves in Treehouse, the tree line in Thunderhead, the rocks in the new volcano one. The plain cream fill needs to be made wider too.
- **Bosses:** most of the older arenas carry on by code. All 43 in v1.203 were looked at on a 20:9 screen without panels. These have a painted room or scene that stops just outside the jar, so they need their sides drawn wider: The Mirror, The Masks, The Grandmaster, The Portrait, Anansi, The Kraken, The Maestro, The Lodestone, The Weaver, The Sky Whale, Helix, Mooleywonk. Slime Mould, The Negative, Bleak Night and the final bosses' borrowed scenes have a softer edge: check them in the real layout first. The Hourglass only needs its desert colours carried out to the edges.
- Extend a room, do not redraw it. It shows most on PC and Deck, where there is open space between the jar and the panels. On a phone the panels cover most of the sides.
- `art/backgrounds/bg-orchard.js` and `bg-clock.js` declare `ORP` and `CKB`, which the game already uses. Rename them when wiring in.

## About the pictures
- Drawn by the game's own v1.195 engine, scenes, sprites, font and item text. Scores, coins and Almanac numbers are samples. The panels are new.
- The Orchard Sky backdrop is the pixel redraw, not the one in v1.195.
- `source/` holds the drawing code (Node, needs `@napi-rs/canvas` and the game files), for sizes and colours only. Build the real thing in the game's HTML and CSS. `ui.js`, `screens.js` and `screens2.js` are layouts 1 and 2, `screens3.js` is layout 3.

## Not checked
- The real page in a browser or on a device: focus order, controller input, touch and speed are untested.
- 12 of the 35 bosses in v1.195 were looked at with the PC panels, 2 with the mobile panels. The bosses added since were looked at on a wide screen, but not with the panels.
