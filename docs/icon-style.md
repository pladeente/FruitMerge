# Icon style, 24x24 (25 Dec 2026, v1.218.1)

How every icon in Overripe is drawn from now on. This file wins over anything older about icons. The order to draw them in is `docs/icon-list.md`. Creatures also follow `ART.md` "Sprite checklist", and `ART.md` "The look now" describes the bosses that icons have to sit beside.

Numbers marked (measured) come from the 12 test icons on `claude/overripe-art-24-2wfkvg` (`art/icons24/icons24.js`, pictures in `batch1-old-new.png` and `batch1-sizes.png`). Those 12 are the reference for finish, apart from the four in "What the test taught us".

## In one line

One bold object with a thick dark outline, lit from the upper left in flat bands, that you know at a glance and that has one touch only Overripe would give it.

## 1. Shape first

- **One object, one idea.** Two or three things only when they are one idea: the cherries on their strip of ground, the bomb and its spark.
- **It reads at 15 px.** Draw the shape as a flat silhouette first. If that is not clear, change the shape. Then add detail, and take out any detail that is gone at 15 px.
- **Parts that touch differ clearly** in colour or in brightness. A wing, a body and a tail in the same oranges become one blob.
- **It holds without its outline.** On a dark ground the outline disappears, so the cells just inside it have to carry the shape, and no part may hang on by outline alone.
- **No letters, numbers or words.** Rarity and kind are shown by the tile, so never draw them in.
- **No two alike.** Within a kind, no two icons share an outline and a main colour.

## 2. Box

- The grid is 24x24. The object, outline included, is 22 to 24 cells on its longer side and centred. All 12 test icons are 23 or 24 cells both ways (measured).
- The outline may touch the edge of the grid. Colour never does, and nothing is cut off.
- Long thin things go on the diagonal (chain, chilli).
- Transparent round the object: no ground, tile, glow or shadow of its own. Ground is drawn only when it is part of the idea (Cherry Orchard, Volcano).

## 3. Outline

- Letter `k`, `#2a1a3a`. Never pure black.
- One cell thick and closed: no colour cell has a see-through cell above, below, left or right of it. Corners step diagonally. All 12 pass this (measured).
- **Where two parts overlap**, a line of `k` between them (honey over the pot, one link over the other).
- **Folds and marks inside one part** use that material's own darkest shade, not `k` (feather lines, the shade side of a leaf).

## 4. Light and shade

- Light comes from the upper left on every icon, including those that belong to a set.
- **4 or 5 shades for the main material, 3 or 4 for the others.** Something as thin as the chain gets by on three and a glint.
- **Flat bands that follow the form.** Dark to light, the hue moves: shadows lean to purple, red or blue, lights to yellow or cream. Never one colour made lighter and darker.
- The darkest shade sits at the lower right, against the outline.
- **One main glint** of `w`, or the lightest shade, at the upper left: 2 to 6 cells. A second small one only for a second part or for glass.
- **No dithered surfaces.** It was tried on Midas and Cherry Bomb and looked like dirt at this size. A band edge may step in and out by a cell.
- No gradients, blur, glow or half-transparent cells.

## 5. Colour

- Saturated, with two or three main colours and one accent. The 12 use 5 to 14 colours each besides the outline (measured). Use fewer when fewer will do.
- Only colours from `PXP24`, 52 letters: the 28 of the old `PXP`, unchanged, and 24 new. If a shade is really missing, `Q` and `1` to `9` are free. Never change what a letter means: other icons use it.

| Material | Letters, dark to light | Hex |
|---|---|---|
| Red | `H R r h i` | `#6a1236 #a3202c #e63946 #ff7a55 #ffc9a8` |
| Gold | `F f Y y a` | `#6a3018 #a85a12 #e09600 #ffd43b #fff3a0` |
| Orange | `M o O` | `#c9500e #fb8500 #ffb03a` |
| Green | `J j G g l` | `#133a3c #1d5a38 #38862a #7bc950 #b8ec6e` |
| Teal | `T t q` | `#1d7d74 #35c2b4 #86e3d6` |
| Blue, glass | `z X B b x` | `#1a2c58 #234a86 #1f7fb0 #4cc9f0 #c8f4ff` |
| Purple | `W V P v` | `#41247c #6b3fb0 #b388eb #d9c2ff` |
| Pink | `Z m p A` | `#a01e62 #ff4d8d #ff8fab #ffd3de` |
| Wood, clay | `K N n e E` | `#40242c #6e4420 #a9713a #dca064 #f6cf92` |
| Steel | `L U u S w` | `#3a4465 #5d7189 #8fa3bd #e6eef8 #ffffff` |
| Stone, black feathers | `0 I D d s` | `#1a1026 #3f3a52 #5f5a6b #8f8a99 #c9c3d4` |
| Cream, paper | `C c` | `#ecd0a6 #fff2d8` |

- The same material is the same letters in every icon. Orange and teal have three shades, so borrow a neighbour for the ends: `a` above orange, `x` above teal.
- On a cream tile, a white or cream object needs its full outline and a visible shade side.

## 6. Personality

- **Each icon has one odd or funny touch of its own:** the bent straw and orange wheel on the Juicer, the stem that is the fuse on the Cherry Bomb. One, not three.
- It comes from what the item is or does, and it still has to read at 15 px. If it does not, it belongs in the item's scene.
- **The name comes first.** Hot Sauce is a bottle, not only a chilli. The picture may hint at what the item does. It must not need an explanation.
- Lean to fruit, orchards, markets and Australian wildlife before swords, potions and gems.
- Faces only on things that are alive or are characters. They have a mood, never two plain dots.
- Do not show a fusion's recipe on purpose: players find those by playing.

## 7. Creatures

- The same animal as in the jar and the skill tree: same markings, colours and facing.
- Real anatomy, from photos. For a bird: folded wings with their own feathers, the right bill, an eye behind the bill.
- Black or dark animals need a lighter edge on wing, tail and legs, or they vanish on a dark ground (the Magpie does this).

## 8. Where icons are seen

| Place | Size |
|---|---|
| Shop and build, held sideways | 24 cells. 72 screen pixels on a phone like the user's, so 3 for each art pixel |
| Upright and in lists | mostly 20, 24, 30 and 36 px, from 12 to 48 |

- **Most tiles are cream** (`#f1e2c6`) with a coloured edge for the rarity or kind. Cursed charms stand on dark purple (`#3b2650`) and Fusion II on steel grey.
- Buttons, scenes and maps can put an icon straight on a dark ground.
- So check each one on cream and on dark. Cursed charms are judged on dark purple first, Fusion II on grey.

## 9. Redrawing the old ones

- The old 12x12 grid says what the object is and which colours people know it by. Keep that, and draw the rest new.
- Never scale the old grid up, trace it or tidy it. Never make one icon out of another by script.
- An old icon that was unclear may get a new object. Write that in the notes so the user can say no.
- Some grids serve two items (listed at the top of `docs/icon-list.md`): the drawing has to suit both names.

## 10. What the test taught us

Proposed to the user on 25 Dec, not yet confirmed:

- **Shears:** on dark, the blades float free of the handles. Join them with metal, not outline.
- **Cherry Bomb:** reads as a tomato. Rounder, darker, more bomb.
- **Hot Sauce:** a chilli does not say sauce. A bottle with a chilli on the label.
- **Phoenix:** wings, body and tail are too close in colour. Separate them.

Best of the 12, to match: Juicer, Magpie, Volcano, Kintsugi. Kintsugi's gold seams are as fine as detail should ever get.

## 11. Format

- `art/icons24/icons24.js` on the art branch: `const PXD24={id:` then 24 rows of 24 letters in backticks. Same ids as `PXD` in `icons.js`. `.` is see-through.
- A letter that is not in the palette draws a hole.
- Art only. The game still draws 12x12, and is changed in Claude Code a whole kind at a time, never a few icons at once, because old and new clash side by side.

## 12. Before showing the user

1. By script: 24 rows of 24, every letter in `PXP24`, no colour touching a see-through cell or the edge of the grid.
2. By eye at 5x, beside the old icon: one light, clean bands, no stray cells, parts joined.
3. As a black silhouette, then at 15, 24, 34 and 72 px, on cream and on dark.
4. The whole batch on one sheet: the same finish on all, and no two alike.
5. Write what was found and fixed in `art/icons24/NOTES.md`, and fix again until a pass finds nothing.
