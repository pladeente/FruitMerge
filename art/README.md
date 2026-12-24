# Overripe art pack (22 Dec 2026)

Art made on 22 Dec, gathered on one branch for Claude Code to wire in later. **Art and notes only: no game file is changed on this branch.**
Each folder has its own notes with the format and the wiring steps. Dee picks the unlocks and says go before anything goes in, and every release step in `CLAUDE.md` still applies.

| Folder | What it is | Notes |
|---|---|---|
| `profile/` | 31 profile pictures (12 from items, a Ripeness 8 picture for each of the 18 jars, the Hardcore one), 9 profile frames, 13 animated titles (12 Legendary titles get their own look, plus Bare Bones), the Hardcore set | `profile/NOTES.md`, live `profile/preview.html` |
| `profile/horsemen/` | Four animated profile pictures for the Horsemen award (beat that boss 5 times): Conquest (The Melon Queen), War (The Orchard Queen), Famine (Spawn, once he is in the game), Death (The Reaper) | `profile/horsemen/NOTES.md`, `profile/horsemen/horsemen.gif`, `profile/horsemen/horsemen-beside-current.png` |
| `jar-picker/` | 32x32 animated jar-picker art for all 19 jars (Dee's chosen style), plus the Jester 64x64 sample | `jar-picker/NOTES.md` |
| `icons/` | 12x12 map icons for the 14 Duet bosses, Anansi replacing the Collector | the header of `icons/boss-icons.js`, `icons/boss-icons.png` |
| `players/` | Twelve new animated map players | `players/NOTES.md` |
| `backgrounds/` | Twelve new unlockable backgrounds, 6 static and 6 animated | `backgrounds/NEW-BACKGROUNDS-NOTES.md`, `backgrounds/new-backgrounds-preview.html` |
| `fruit-skins/` | Four new fruit skins, all 11 fruit redrawn for each (Fresh Cut, Sweet Tooth, Low Tide, Rogues' Gallery), and a proposed new Watermelon | `fruit-skins/NOTES.md`, live `fruit-skins/preview.html` |
| `fruit-skins-game/` | The seven fruit skins already in the game, all 11 fruit redrawn for each (Silverware, Mutant, Solid Gold, Past It, Black and White, Eden, Spectral), to swap in under the same ids | `fruit-skins-game/NOTES.md`, live `fruit-skins-game/preview.html` |
| `maps/` | New boss run maps, drawn after the v1.188 set: the Mooleywonk (`moo-map.js`) and the Negative (`neg-map.js`) | `maps/NOTES.md`, `maps/moo-map.png`, `maps/moo-stop.gif`, `maps/neg-map.png`, `maps/neg-stop.gif` |
| `mascot/cockatoo/` | The mascot, a small red-tailed black cockatoo in place of the fruit fly: 25 sprites and their timings (`cocky.js`) for talking, blinking, headbanging, flying, biting, hovering, a backflip and a parrot hop | `mascot/cockatoo/NOTES.md`, `mascot/cockatoo/red-tailed-cockatoo-sheet.png` |
| `bosses/reaper/` | The Reaper redrawn in three forms (small, giant, unlocked), with his growth, scythe swing and defeat, and the Mark of Death, his new phase 3 rule (in the game since v1.212). His new run map and icon are not in the game yet | `bosses/reaper/NOTES.md`, the four GIFs and `reaper-mark-stages.png` beside it, `reaper-map.gif` for the map |
| `bosses/melon-queen/` | The Melon Queen redrawn as Conquest, more than twice as tall, with her entrance, idle, two drops, phase 2 and defeat, and her new run map. Her rule is unchanged | `bosses/melon-queen/NOTES.md`, the five GIFs and `four-horsemen-side-by-side.png` beside it |
| `bosses/orchard-queen/` | The Orchard Queen redrawn as War: a furious horned face in the same tree frame, with her entrance, glare, roar, phase 2 and defeat, her new run map, and the fix for the five bosses that hide her face today. Her rule is unchanged | `bosses/orchard-queen/NOTES.md`, the five GIFs and `hidden-face-now-and-fixed.png` beside it |

The global names, CSS classes and ids in `profile/` were checked against the game's own so they paste in without clashes; each notes file says what to paste where.
