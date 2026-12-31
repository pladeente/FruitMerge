# Overripe wide layouts, notes for Claude Code (updated 24 Dec 2026)

Built: the PC jar (`pc.js`) and mobile landscape (`wide.js`, `wide-ui.js`). Build another layout only when Dee asks for it.

## Which layout to use (read this first)
There are four layouts. Three are in this folder and they are **separate**: do not mix their sizes or prompts.

| Layout | Use it on | Input | Pictures | Status |
|---|---|---|---|---|
| **1. PC** | Desktop and laptop windows at least 426 x 256 cells | Mouse and keyboard | `pc/` | Approved by Dee, 23 Dec. The jar is built (31 Dec, `pc.js`) in the full version, picked over the simple one: names, counts, Mult and the next boss stay on a PC |
| **2. Steam Deck and consoles** | Steam Deck, and the same layout for Xbox, PlayStation and Switch (Dee, 24 Dec) | Controller | `deck-and-consoles/` | Deck jar picture approved by Dee, 23 Dec |
| **3. Mobile landscape** | A phone or tablet held sideways (Dee, 24 Dec) | Touch | `mobile-landscape/` | Jar, boss jar, item card and thumb controls (pictures 4 and 5) approved by Dee, 24 Dec. Other screens not drawn |
| **4. Mobile upright** | A phone held upright, and narrow windows | Touch | none, it is today's game | Keep the layout as it is. The quick slice below applies here too |

How to pick, in this order:
1. The console or Steam Deck build: layout 2.
2. The main input is touch (`pointer: coarse`) and the screen is wider than tall: layout 3. Never pick it by width alone, a phone sideways has as many pixels as a PC. Options can hold the game upright or sideways whatever the phone does (v1.208, `turn.js`): ask `trnL()`, not the browser.
3. The window is at least 426 x 256 cells: layout 1.
4. Anything else: layout 4.

A controller plugged into a PC keeps layout 1 and only swaps the key pictures for controller buttons. Turning a phone switches between 3 and 4, and must not move the pile.

## The same in all three
- **Weather runs edge to edge behind the panels** (Dee, 24 Dec, see "Weather goes across the whole screen").
- **Places:** target board top centre, your build on the left (Charms, Orchard, Bag), the numbers on the right (Next and Drops, coins and Run Info, Tools). The boss's rule shows on its own jar only (the user, 24 Dec: it was cluttered, so Mult, counts, names and the next boss left the jar). Jar in the middle at full height, scenery to both edges.
- **Physics and jar shape never change**, so scores stay fair: `G.W` stays 480, `G.H = height * .94 * 4 / round(height / 216)`.
- All panels, icons and gaps are in whole cells. A cell is a number of screen pixels, and it is worked out differently in layout 3.
- Boss panel goes last on the right, because its text length varies (The Gambler has the longest).
- The jar pauses while an item card is open, as on phones today.
- Take the HUD off the canvas (`if(J){const sj=...` in `engine.js`).

## Tools that need a swipe or an aim
**Dee, 24 Dec: Paring Knife and its associated tools change from a swipe to a quick action that slices when a button is pressed and on screen.** Built in v1.207 (Options, Game, Knife: Button or Swipe, Button to start). Before that both were tapped, then swiped through a falling fruit.
- **Which tools:** Paring Knife (`knife`) and its fusion Hibachi (`hibachi`). In code: `isKn`, `kSn`, `kOk` and `cutF` in `engine.js`, item text in `TL` in `rogue.js`.
- **The button:** the tool's own button. PC: its number key or a click. Steam Deck and consoles: the button shown on the tool. Mobile landscape: its big button on the right.
- **To settle when it is built (Claude's suggestions, not Dee's):** one press is one cut, and cuts per charge stay as they are (2, and 3 for Hibachi). A press with nothing in the air to cut does nothing and uses no cut. With several fruit falling, cut the lowest one that is size 2 or bigger. The two item texts say "swipe" and need rewording.
- **Everywhere, with a switch in Options (Dee, 24 Dec):** all four layouts get the quick slice, upright phones included, and Options lets the player change between the quick slice and today's swipe. So keep the swipe code.
- **The switch (Claude's suggestions, not Dee's):** call it "Knife: Button / Swipe", start on Button, and save it with the other Options. With a controller it is always Button, since there is nothing to swipe. The item text should match the choice.
- **Other tools that need an answer for a controller (not raised by Dee, ask first):** Slingshot (pull back and let go, see "Thumb controls" for a stick that does it), Long Arm (tap where the fruit drops) and every tool that says "Tap a fruit" (`tg:1` in `TL`).

## Weather goes across the whole screen
**Dee, 24 Dec, about the phone landscape look: "I want the weather conditions to go across the whole screen".** Built for boss jars in v1.205 (sky, ground, rain, snow, sand, fog); the painted boss rooms and the orchard's own weather were not done in v1.205 and are built in v1.207 (`ARCH.md` "Mobile landscape"). The pictures do not show it.

How Claude reads it (not Dee's words): edge to edge **behind** the panels, so text stays readable, in all three wide layouts. Only the drawing spreads. Physics, water level, freezing and everything else that touches fruit stay inside the jar. Upright phones stay as they are.

Checked in the code at v1.203.1 (`fx.js` unless said). `W` is `g.W`, 480.

**Where it stops today**
- `fxWx(c,g,a,t,p2,clip)` draws the weather of every boss arena, twice. Behind the jar it covers `-.3 W` to `1.3 W`, so 1.6 W. A phone in landscape shows about 4 W, and more on a boss jar because of the zoom. Over the glass (`fxArJar`) it is a second set of drops, clipped to the jar.
- `fxClo` (clouds) wraps at about the same width. The lightning fork (`a.fl` in `fxArena`) only strikes between `.1 W` and `.9 W`.
- `g.sw(0,0)` and `g.sw(g.W,0)` give the edges of the 480 wide view, not of the window. Boss scenes that use them stop there too.

**One fix covers every boss arena**
1. Add one helper that gives the window's left and right edges in world units, after the zoom. Use it wherever this section says "window edges".
2. `fxWx`: `x0` and `x1` become the window edges. Scale the count `n` with the width so it stays as thick as now.
3. Use one field of drops for both passes, and clip the second pass to the jar. Then rain runs on through the glass instead of changing at the jar's side.
4. `fxClo`: wrap at the window edges and scale the count. Lightning: pick `L.x` across the window, and take the flash to the edges.
5. Measure it. The Storm in phase 2 would draw about three to four times the drops on a phone (limit: 5 ms a frame, `CLAUDE.md`). Keep the reduced motion checks (`RMO`).

**Bosses, by what falls or drifts**

| Weather | Bosses | More to change than the one fix |
|---|---|---|
| Rain | The Storm, The Tide, The Taxman, The Slick (oily) | The Storm and The Tide also have lightning. The Storm's water, whirlpool and ripples stay in the jar |
| Snow | Cold Snap | The mist at the mountain's foot stops at `g.sw`: take it to the window edges. The mountain (`prof`) ends about 1.1 W either side of the middle: carry its ridge on. Snow on the rim, frost and the phase 2 avalanche stay in the jar |
| Fog | The Fog | Always nine banks (`if(i>8)break`): wider needs more banks or it goes thin. The mist between the fruit and the fog on the Next box and your fruit are its rule: they stay |
| Sandstorm | The Hourglass | Has its own code (`B_hour.bg`), not `fxWx`. Its clip is `-W` to `2 W` and its dust wraps at `W + 400`: both to the window edges, with more dust. The sand on the glass (`back`) stays clipped |
| Heat haze | The Wilt | When beaten, its rain and rain clouds use `g.sw`: take them to the window edges. The dust devil and cracked floor stay |
| Petals | The Melon Queen, The Twins, The Orchard Queen, The Weaver | None |
| Leaves | The Glutton, The Pruner | None |
| Ash | The Reaper | None |
| Dust | The Clock, The Padlock, The Lid, The Vise, Anansi, Helix, The Maestro, Mooleywonk, The Portrait, The Grandmaster, The Sky Whale, The Kraken (drifting specks in the water), The Lodestone | None |
| Not weather, but the same code | The Gambler (coins), The Miser (sparks), The Quarry (pebbles), The Mirror (sparkles), The Syrup and The Leech (drips), The Rot and Slime Mould (spores), The Auditor (paper), The Swarm (gnats) | None. They widen with it |
| Drawn by the boss's own file | The Sky Whale (cloud banks), Bleak Night and The Negative (low mist) | Each is a strip that repeats, so draw more copies. Their painted scenes stop first (see "Making the scenes wide") |

The Blackout's moths circle the middle of the jar, so they stay. The Thief has clouds only. The Masks have no weather.

**Items**

| Item | Today | What has to change |
|---|---|---|
| Frost Pocket (snow), Wind Sock (wind), Tropical Breeze (petals and wind), Seed Rain (falling seeds), Firefly Glade (fireflies) | Part of the orchard picture on the jar's back wall (`orDio`), an image the size of the jar | **Cannot just be widened.** See below |
| Morning Dew (mist on the grass), Golden Hour (low sun and warm light) | Same picture | **Cannot just be widened.** The mist and the sun sit on the jar's own hills, so they stay. Golden Hour's warm tint can go across the screen |
| Four Seasons (petals, sun glints, leaves, snow) | Loose pieces that start between `g.L` and `g.R` | Start them across the window. The tree and its hill stay in the jar |
| Snowball (snow when it grows) | Same, for 2.8 seconds | Start the flakes across the window |
| Golden Rain (falling coins, when used) | Same | Start the coins across the window. Only fruit in the jar turns gold |
| Supercell (rain, lightning, embers) | Rain about 30 cells wide under its own cloud on the rim | **Cannot just be widened.** It needs a new screen wide rain behind the jar while fruit burns. The cloud and the bolts to merges stay |
| Cyclone (whirlwind, 6 seconds) | Circles inside the jar | **Cannot just be widened.** The whirlwind stays. Add wind streaks and leaves outside the jar |

Avalanche (the fusion) slides down inside the jar as its effect, so it stays. Crop Rotation and Rich Soil use the same code as the orchard weather but are ground, so they stay.

**The orchard items need a new layer.** Their snow, wind and petals are drawn into the jar's back wall and then faded by a wash of the jar's colour. Outside the jar there is another place altogether (a notebook, a rainforest). So leave the picture in the jar and draw only the moving bits (`wx2`) again in a new layer over the backdrop, behind the jar and the panels, from window edge to window edge. No hills, sun or ground outside. Two items at once both show. On a boss jar, keep them thinner so the boss's own weather reads first.

**Backdrop:** Thunderhead has one rain curtain far off on the right. It is painted as a place in the picture, so widening it would be a redraw. Its lightning is over the middle. Leave both unless Dee asks.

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
- **Left:** Charms in two columns with names, Orchard and Bag side by side under it, Menu and the big Drop button at the bottom. Under 170 cells wide, charms show icons only, and Orchard and Bag stack.
- **Right (changed by the user, 24 Dec, v1.209):** Next, Drops, coins and Run Info in one row, no Mult, then Tools (blue when ready), the boss's rule on a boss jar only, then the aim slider at the bottom.
- If the boss rule does not fit (a browser with its address bar showing), show the name and "Tap for the rule".
- No key or controller pictures. A tap opens the item card, with full size Skill tree and Close buttons. The card stays under the target board.
- Aim and drop: the thumb controls below. Dragging over the jar and letting go still works too (Claude's suggestion).
- Checked at 2400x1080 (with and without the browser bar), 2532x1170 and 1334x750. Tablets were not drawn.
- **Drawn, Dee said yes (24 Dec), not built yet:** shop, run map, jar cleared, crate, main menu, Options, item card between jars, skill tree, New run, Run Info and game over (`mobile-landscape/6-shop.png` to `16-game-over.png`, each with a `-small-phone` version at 1334x750). Source: `source/phone-screens.js`, drawn inside the live game by `source/phone-run.js`. Your items sit on the left as icons in every run screen. In the shop the chosen item and Buy are on one plate under the shelves, and on a small phone the shelves have no names and the specials move from the chalkboard to the third shelf. The run ladder beside the map and the full skip ticket are left off a small phone. How to play and Report bug would move from the main menu into Options. Skill tree is on the card between jars only (Dee, 24 Dec). Not drawn: Almanac, Skins, Scores, Profile, the other tabs of Run Info, Options and New run, the crate opening, game over's later pages.

### Thumb controls (Dee, approved 24 Dec, built in v1.205)
Mobile landscape only. Pictures `4-slider-and-drop.png` and `5-slingshot-stick.png`. Pictures 1 to 3 are from before this and do not show the controls.

**What Dee asked for**
- Bottom right: a slider you drag. It sets where the fruit is.
- Bottom left, beside Menu: the drop button.
- With the Slingshot on, **the Drop button is replaced by a stick** like a console's, in the same place. The slider stays as it is and still moves the fruit. You pull the stick and the fruit flies the other way: point it down and the fling line goes up into the air.

**How it fits the engine (checked at v1.203.1)**
- Slider: `G.g.move(x)`, with the handle's two ends at the jar's two walls. The handle shows the fruit you hold.
- Drop: `G.g.up(x)`. The wait between drops (`cool`) stays.
- Stick: the Slingshot already works by pulling back, so the stick feeds the same calls: `G.g.down(x,y)` when it is touched, with `x` from the slider, `G.g.move(x + pull * SPM, y + pull * SPM)` while it is held, `G.g.up` when it is let go. The band, the dotted fling line, High Shot, Spike and The Mirror's flip then work with no new rules.
- The slider is used at the same time as Drop or the stick, so follow each finger by its `pointerId`.

**Claude's additions (not Dee's words)**
- A tap on the stick, or a very short pull (`d <= 18*K`), drops the fruit straight down. That is the game's own rule today, so there is still a plain drop with no Drop button.
- The slider does nothing while the stick is held, as the start point is fixed during a pull today. The knob stays inside the ring but the thumb can go past it.
- The stick goes back to Drop when the Slingshot is switched off or runs out of charge.
- The stick's ring is green, orange or red by power, the colours the game's band uses. Give the dotted line a dark edge, it is hard to see over a busy backdrop.
- The slider moves by how far the thumb moves, not by jumping to it, so a touch never throws the aim off. Drop acts on the press, not on letting go: The Maestro is about timing.
- Drop is greyed out while a tool waits for you to tap a fruit. Long Arm still needs a tap in the jar, because it uses the height (`up(x,y)`).

**Sizes:** controls 60 cells tall, 8 from the bottom for the gesture bar. Slider the full column width, handle 34 x 36. Menu 64 x 30, Drop the rest of the left column. Stick up to 76 across, centred where Drop was.
- Screens under 240 cells tall (a browser with its address bar): charms show icons only, the boss panel goes (tap the board at the top for the rule), controls 54 tall.
- Checked at 2400x1080, 2400x870 and 1334x750. On the smallest one the stick is only about 41 across, because the Bag is close above it, so letting the thumb go past the ring matters most there.

**Left hand switch:** asked for by Dee and built in v1.207 (Options, Game). **Ask Dee first:** the same pull and let go on the right stick for the Slingshot in layout 2.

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
