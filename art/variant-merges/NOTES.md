# Merge effects for the variants, and new looks

Two drop-in files. Nothing in the game was changed: this folder is the whole delivery. Drawn against v1.274.2.

| File | What it is |
|---|---|
| `var-merge.js` | 22 merge effects, two for each of the 11 variants, and three ways to hang them on a charm |
| `var-looks.js` | New looks for 16 fruit states and 4 boss curse marks. Drawing only, no rules |

The two files do not need each other. The sheet, the clips and `source/` (how they were filmed) are only for looking at: do not copy them to the root.

## Wiring

1. Copy `var-merge.js` and `var-looks.js` to the repo root.
2. `index.html`: in the `S.js='...'` list add `var-merge var-looks` straight after `splash4` (both need `fx.js`, `NBK`, `curses2.js` and `mealy-wool.js` loaded, and must run before the first jar is made).
3. `sw.js`: add both to `CORE` and bump `CACHE`.
4. `tools/check` as usual. `LOG` entry and version bump as usual.

`var-looks.js` works as soon as it loads. `var-merge.js` plays nothing until an effect is hung on a charm.

## Hanging an effect on a charm (Dee picks which)

Put the lines at the end of `var-merge.js`.

**A. The charm scores on merges** (Juicer's kind). Plays on every merge the charm scores on, on top of the scene it has. No engine change:

    vmHang('ribbon','thorns');            // one
    vmHang('juicer',['marbles','pane']);  // take turns

A charm with no scene of its own stops popping its icon once an effect is hung on it.

**B. The charm or Orchard item is about a variant but scores nothing** (Helium, Kintsugi, Old Henhouse). Plays when that variant merges while the item is held. Needs one line in `engine.js`, straight after `const fo={x:m.x,...,f:m.nf};` (about line 1187):

    if(typeof vmMerge==='function')vmMerge(fx,ro,m,fo);

then:

    vmWear('helium','letgo');
    vmWear('kintsugi',['marbles','pane']);
    vmWear('hhen',['grubs','sunny']);     // plays the one for the variant that merged

**C. From anywhere:** `fx.ev('vm',{k:'spooks',x,y,r,l})` (r = the new fruit's radius, l its size).

New charms still need their `ANIM` entry, icon and wiki line as the repo says.

## The effects

| No | id | Name | Variant |
|---|---|---|---|
| 1, 2 | `spooks`, `mist` | Spooks, Grave mist | Ghost |
| 3, 4 | `letgo`, `bunch` | Let go, Balloon bunch | Balloon |
| 5, 6 | `marbles`, `pane` | Marbles, Broken pane | Glass |
| 7, 8 | `grubs`, `whiff` | Grubs, Whiff | Overripe |
| 9, 10 | `paint`, `hide` | Wet paint, Hide and seek | Chameleon |
| 11, 12 | `thorns`, `burrs` | Thorns, Burrs | Thorny |
| 13, 14 | `spinners`, `sprouts` | Spinners, Sprouts | Seedpod |
| 15, 16 | `sunny`, `chicks` | Sunny side, Two chicks | Double Yolk |
| 17, 18 | `springs`, `snakes` | Boing, Spring snakes | Coiled |
| 19, 20 | `quick`, `chain` | Quicksilver, Broken chain | Bridge |
| 21, 22 | `wire`, `cling` | Live wire, Static cling | Static |

- They scale with the jar and in three steps with the fruit's size. When many bits are in the air a merge throws fewer and the oldest fade early (`VM.n`).
- Only drawing: no bit touches the fruit, the score or the engine's state. They do use `Math.random`, as Juicer does.
- Held items with a variant and no scene of their own in `FXS`/`FXH`, checked in the code: Corkscrew Willow (Coiled), Silver Birch (Bridge, Static), Northern Lights (Chameleon). They have rim or variant scenes elsewhere, so look before adding. Most other variant items have a scene but nothing on the merge itself.

## The looks

Fruit: Balloon, Overripe, Thorny, Ghost, Boom, Magnet, Wildcard, Coin, Candied, Treat, Charged, Glow, Slippery. Curses: Sticky, Frozen, Mouldy, and the marks Stung, Lump, Shell, Egg.

- `VLP` holds one painter each, on the fruit sprite's own cells. A picture is kept per size, frame and state (`VLC`), then one `drawImage` a fruit.
- They show state: a Balloon's string shortens with the drops left and it blinks on the last, Overripe splits wider, ice cracks as it thaws, mould spreads, a sting's rot grows, a lit Boom Fruit cracks red.
- Sticky (30 Dec, Dee: the first one looked like the Honey Pot's merge, cover the whole fruit) is a dark toffee coat all the way round, no wavy edge and no drips; its edge creeps and bubbles climb. `sticky-compare.png` shows it beside the honey merge. A Maple Syrup fruit (`f.syr`) keeps its own pour.
- To leave one out: delete its key from `VLF` (specials), its name from the test in `drawVar`, or its `CUX` line. The old drawing then comes back.
- Magnet, Glow and the rest are reused by charms that call `drawSp`, so they change there too. Icons are not touched.
- Left alone: Glass, Chameleon, Seedpod, Double Yolk, Coiled, Bridge, Static, Maple Syrup, Brittle, Rock, the fusion fruit, and all 35 curse creatures.

## Checked, and not

- Every effect in the real jar through real merges: small, large, a chain of about nine, by a wall, upright, and sideways at the jar's sideways size. Reduced motion and the biggest and smallest fruit run without an error. Bits left behind afterwards: none.
- Cost: drawing the whole jar took 2.4 to 5.2 ms a frame on average with an effect on every merge, against 3.4 to 4.5 without, in a Node canvas, so no difference that can be measured there. First use of a pose costs up to about 1 ms, a look up to about 3 ms.
- **Not tested:** a real phone, a browser, `tools/check`, boss jars with a zoom, the sideways page round the jar, sounds (none made).
