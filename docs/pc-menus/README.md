# Overripe: the main menu screens for PC and Steam

Pictures, pieces and numbers for every screen a player opens from the main menu, for layout 1 (PC) of `docs/pc-layout/LAYOUT-NOTES.md`. Asked for by the user on 29 Dec 2026, drawn from main v1.274.2.

**Nothing here is in the game and no game file was changed. Do not merge this branch. Build only when the user asks, one screen at a time, and show them each one before the next.** They may have redrawn icons or added items since: the drawing code reads the live game, so run it again rather than trusting an old picture.

## Read in this order
1. This file.
2. `SCREENS.md`: each screen's parts, places, sizes, actions and other states.
3. The screen's own `screens/NN-name.png`, and `layout/NN-name.json` for the exact number of anything in it.
4. `docs/pc-steam-plan.md` step 2 for keys and pointer, before the first screen that uses them.

| Folder | What is in it |
|---|---|
| `screens/` | The 30 screens at 1920x1080, then 31 (every part in every state) and 32 to 35 (other states) |
| `no-text/` | The same pictures without a word on them |
| `layout/` | One JSON a screen: `parts` (the named parts) and `draw` (every box, text, icon and button in drawing order), in cells at 480x270 |
| `kit/` | 81 transparent PNGs, 1 pixel = 1 cell, no text. `slices.json` has each one's stretch lines (top, right, bottom, left). `kit.css` is the same as CSS `border-image`. `backdrop-main.png` and `backdrop-page.png` are for looking at only |
| `source/` | What drew it all. `kit.js` (the parts), `screens.js` and `screens2.js` (the screens), `states.js` |

## The grid
- **1 cell = `floor(window height / 256)` screen pixels**, in half steps under 768 px high. 1366x768 is 3, 1600x900 is 3, 1920x1080 is 4, 2560x1440 is 5, 3840x2160 is 8. In CSS pixels, divide by `devicePixelRatio`. This is layout 1's rule, not the phone's.
- Every number in these notes is in cells. The smallest window is 426x256 cells. Below that use the layout the game has now.
- **Boxes sit on whole cells.** When a width divides unevenly, round both edges, so neighbours still touch.
- **A picture is drawn at a whole number of screen pixels for each of its own pixels**, the largest that fits its box, centred: `floor(box * cell / 24)` for a 24x24 icon. That is why an item's tile is 28 cells with a 24-cell inside, and an icon beside text gets a 16-cell box. Icons are never stretched.
- **Text** is Jersey 15 (`font.css`) at the sizes in the layout files (cells). `y` is the baseline. Round it to a whole screen pixel. Text is smoothed as it is in the game today.

## The window (screens 2 to 21 and 24 to 30)
One frame for every page, so only the inside changes. `win()` in `source/kit.js`.

| Part | Place and size | How it grows |
|---|---|---|
| Window | 14 in from the sides, 9 from the top, 23 from the bottom | At most 620 wide, then centred |
| Head | 20 high. Icon 16 at (+7, +4), title size 14 at (+27, +16.5), a count or search box to the right | Search takes the spare width |
| Tabs | Down the left, 84 wide, the open one 87. 27 a tab (25 high) | They close up to fit: ten tabs in the Almanac are 20 or less apart |
| Page | Starts 8 right of the tabs, 27 under the window's top | Takes the spare width |
| Plate on the right | The chosen thing. 116 to 148 wide, 5 from the page | Fixed width, full height, its main button at the bottom |
| Key hints | A bar at the bottom right, 15 high, outside the window (left on the main menu) | None |

Sign in and Create account are smaller windows in the middle, 228 wide.

**Behind it:** the player's own background through `wuBg`, dimmed 55% with `#120a1f`. `wuPap` when they wear none. The main menu is not dimmed.

## Colours (from the approved PC pictures)
| Use | Colour | | Use | Colour |
|---|---|---|---|---|
| Outline | `#1a1028` | | Main button, titles | `#f4bb4a` |
| Ring, tab | `#57447a` | | Start, tutorial | `#7bc950` |
| Window | `#2f1e47` | | Daily, open tab, focus | `#4cc9f0` |
| Head | `#3a2a56` | | Continue a run | `#b388eb` |
| Plate | `#241636` | | Plain button | `#523c80` |
| List well | `#1a1028` | | Chosen option | `#35c2b4` |
| Text | `#fff2d8` | | Your own row | `#1f5f62` |
| Quiet text | `#c9b8dc` | | Scores | `#ffd43b` |
| Faint text | `#8d7bab` | | New!, counts | `#e63946` |

Rarity and Ripeness colours are the game's (`RPC`, and `RCO`, `RTC`, `CHC` in `kit.js`).

## States (picture 31)
| State | Button | Tab | Row or card |
|---|---|---|---|
| Hover | Face 14% lighter | `#6b5692` | Ring `#8a72b8`, fill `#352450` |
| Pressed | 1 down, the lip gone (`PXBT.dn`) | Dark line on top, 1 down | Fill `#1c112b` |
| Selected | | Cyan, 3 wider | Ring cyan, fill `#2b3560` |
| Disabled | 45% | 45% | 45% |
| Focus | Cyan corners, 2 outside a button, 1 outside a row or tile | same | same |

- **Focus** is for keys and a controller. It is separate from hover, and shows only after a key or a stick was used. Each page starts on the thing marked in its picture.
- **Keys:** arrows move, Enter presses, Esc goes back, Q and E change tab, and the letters shown in each hint bar. While a text box is being typed in, letters type and only Tab, Enter and Esc act. A controller swaps the key pictures for its own buttons.
- A list keeps the chosen row in view. The wheel scrolls the list under the pointer.

## Use the game's own code before the PNGs
| Need | Already in the game |
|---|---|
| Buttons | `PXBT`, `pxPal`, `pxPaint` in `pxui.js`. Any width, height and colour. The button PNGs are only for checking |
| Panels, tabs, rows | `wuPn`, `wuTl`, `wuBt`, `wuTx`, `wuBeg`, `wuEnd` in `wide-ui.js`, `wdBx` in `wide.js`. Same way of working, but at the phone's sizes: pass these sizes, do not stretch the phone's screens |
| Icons | `ic('name')`. The names are in the layout files. All of them exist on main |
| Jars, bananas, fruit pile, logo | `jarPic` with `jaranim.png`, `ripe.png`, `wuPile`, `WLG` |
| Player pictures, frames, looks | `avB`, `fmB`, `FMD`, `drawBg`, `drawJar`, `drawFruit` |
| Texts | `kwH`, `dsc`, `JARS`, `STAKES`, `ACH`, `LOG`, `MECH`, `BOSS`, `bbD`. Never copy an item's text from a picture |

Every button keeps the `data-a` action it has today. They are in `SCREENS.md`, and all of them were found in the code at v1.274.2.

**New art:** the key caps and hint bar, the focus corners, the drop-down's arrow and the pressed tab. Everything else is the game's own art or the frame style approved on 23 Dec.

## Not in the game yet, so ask before building
- **Quit** (desktop app only), **Fullscreen** and the **Controls** tab with keys that can be changed (step 2 of `docs/pc-steam-plan.md`). The key list in picture 30 is a suggestion.
- **Pages joined in one window**, a choice for the user: New run, Your runs and Daily run. Profile, Play, Friends, Inbox and Ranks. What's new, How to play and Report a bug. Each keeps its own action, so they can also stay apart.
- **Ripeness as 8 buttons** in place of the two arrows. `rstake` steps by one today, so this needs a way to set it.
- **The box that asks before a run is deleted** (picture 35). Today the button asks for a second tap (`sure`), which works on PC too.
- Player names, scores, dates and counts are made up. Item, award, look, boss, jar and update texts are the game's.

Left out because they are for phones: Direction, Left hand, the drop button and slider, Shop pages, Install.

## Tested, and not tested
- `node source/check.js` draws all 35 at 1278x768 (426x256 cells), 1366x768, 1600x900, 1920x1080, 2560x1440 and 3440x1440, and checks that every box is on whole pixels and every part is inside the window. All pass. One label (Watermelons made) drops to size 6 in the smallest window.
- Each stretchable piece was rebuilt from its nine parts at a larger size and matched the drawing.
- **Not tested:** anything in a browser, `kit/kit.css`, a real mouse, keyboard or controller, and Text size Large. On a Steam Deck the smallest text (7 cells) needs checking: layout 2 is the one for it.

## Draw them again
`node docs/pc-menus/source/draw.js <out folder> 1920x1080 "02,12"` (any size, names optional, then `notext` or `json`). It needs `@napi-rs/canvas`, installed outside the repo, with `NODE_TOOLS` set to that `node_modules` folder. `pieces.js` writes `kit/`, `spec.js` writes the tables in `SCREENS.md`. `jersey15.ttf` is the font from `font.css`, unpacked for Node. The line about `turn.js` it prints is harmless.
