# Overripe PC layout, notes for Claude Code (23 Dec 2026)

Dee approved this look on 23 Dec 2026. Build it only when he asks. Nothing in the repo or the game was changed. This is Step 1 of `docs/pc-steam-plan.md`, with the look of steps 2 and 3.
The pictures were drawn by the game's own v1.195 engine, scenes, sprites, font and item text. The panels are new. `source/` holds the drawing code (Node, needs `@napi-rs/canvas` and the game files), for sizes and colours only: build the real thing in the game's HTML and CSS.

## Sizes
- One UI cell = `floor(window height / 256)` screen px: 3 on a Steam Deck and 1366x768, 4 at 1080p, 5 at 1440p, 8 at 4K. Under 768 px tall, use half steps (2.5 at 720p). Every panel, icon and gap is in whole cells.
- Side columns: 106 cells wide, 6 from the edge, 4 between panels. Use the wide layout from about 426 x 256 cells. Phones held upright and narrow windows keep today's layout. A phone or tablet in landscape gets this one (see below).
- Text: 7.5 to 8.5 cells for reading (about 23 px on a Deck), 7 for small labels, 6 only for rarity chips.
- World height so jar cells land on whole pixels: `G.H = height * .94 * 4 / round(height / 216)`, `G.W` stays 480. Physics and jar shape are untouched.

## Phones and tablets in landscape (Dee, 24 Dec)
Dee wants the game to look this way when a mobile device is in landscape. Upright keeps today's layout, and turning the device switches between the two.
Not drawn yet. To work out when it is built (Claude's notes, not Dee's):
- A phone in landscape is only about 330 to 430 CSS px tall, so a cell is about 1.3 to 1.7 CSS px. At that size the 14 cell icons and 18 cell rows are too small to tap (aim for 44 CSS px), and small labels fall under 10 px. Keep the same places for everything, but show fewer, bigger rows: icons without names, a tap opens the card.
- No key or controller prompts on touch. Tap replaces hover.
- Keep panels clear of the notch and the gesture bar (`env(safe-area-inset-*)`).
- Turning the device in the middle of a jar must not move the pile or change the physics.

## Jar
- Top centre: name, depth, score against target. A boss adds its picture, a red bar and the half mark.
- Left: Charms (named, rarity colours, live counts), Orchard, Bag. The same column stays on the shop and the map, with Tools added.
- Right: Next and Drops, Mult, Tools with their keys, coins and Run Info, then the boss of the depth with its rule. The boss panel is last because its text length varies (The Gambler has 8 lines).
- Hover or focus: cyan corner brackets on the item, its card beside it. On a jar the game pauses while a card is open, as on phones.
- Take the HUD off the canvas (`if(J){const sj=...` in `engine.js`) when wide.

## Shop
- One stall, no scrolling: charms on the top shelf, Orchard, Tools, Upgrades and Seeds on the second, Specials on the chalkboard.
- The chosen item's text and Buy sit on one plate under the shelves, so no card ever covers the goods.
- On a Deck the top shelf uses 2x icons and second shelf names take two lines.

## Map, title, Almanac
- Map at the biggest whole scale (6x at 1080p), all 8 bosses of the run above it, the jar's numbers, what is ahead, the skip ticket and Start jar on the right.
- Title: today's menu in one column on the left. Quit is new and belongs only in the desktop app.
- Almanac: tabs down the left, tiles in the middle, the chosen entry on the right. "Best single merge" is a placeholder, the game does not count it.

## Making the scenes wide (tried, works)
- `bgCel` (`draw.js`): column range from `-.45 W, 1.9 W` to `-2.2 W, 5.4 W`, and skip the two edge smears. Every pixel background then fills 1920 px.
- `fx.js`: full width fills from `-2 W` over `5 W`, `fxScnC` mirrors the whole strip instead of 30%, the arena vignette uses the real window edges.
- `BSKY` .7 to .82 and each `BSKYB` value up .1 (`vise` .95) when wide, so the target board never covers a boss.
- Still need side art of their own: The Hourglass and The Mirror (their scenery stops short of a 1080p window).
- Small gap to fix: `art/backgrounds/bg-orchard.js` and `bg-clock.js` declare `ORP` and `CKB`, which the game already uses. Rename them when wiring in.

## Not in the game yet but shown
- The Orchard Sky backdrop is the pixel redraw from the shared folder, not the one in v1.195.

## Not checked
- The real page in a browser: these are pictures, not HTML. Focus order, controller input and speed are untested.
- 12 of the 35 bosses were looked at with the new panels, on a 1080p window. The rest were seen without them.
