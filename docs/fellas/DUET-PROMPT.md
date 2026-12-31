# Prompt for Duet: more Fellas (drawings and animation only)

Copy everything under the line.

---

Draw and animate new **Fellas** for my game Overripe. A Fella is a small pixel art creature you win on a scratch card, and it stands beside your profile picture. When you tap it, it does its one little trick. **Drawings and animation only. Do not write or change any game code:** Claude Code builds them in.

**Look first:** `docs/fellas/fellas-all.png` (the 21 that exist), `docs/fellas/fellas-moving.gif`, `docs/icon-style.md` and `ART.md` ("The look now", "Sprite checklist", "Animation standard").

## Two sizes

| | Common | Rare |
|---|---|---|
| Size of the body | 14 to 20 pixels wide, 12 to 18 high | 30 to 42 pixels wide, 28 to 40 high (twice as fine) |
| Colours | 8 to 12 | 16 to 24 |
| Frames | 5 | 13 |

A rare one stands about as tall on screen as a common one. The extra pixels go into detail: folds, fingers, texture, shine, not into a bigger body.

## Frames

**Common, 5 frames:** 1 standing, 2 blink, 3 looks or leans to one side, 4 getting ready for the trick, 5 the trick.

**Rare, 13 frames:** 1 to 4 standing (breathing, something always moves: a cape, a flame, a drip), 5 blink, 6 looks to one side, 7 and 8 getting ready, 9 to 12 the trick, 13 settling back.

It plays at 8 frames a second, so the trick must read in about a second. Draw every frame as its own whole drawing: never squash, stretch or slide parts of another frame.

## Style

- Dark line `#2a1a3a` all the way round and between parts, 1 pixel. Never pure black.
- Eye whites are exactly `#fffffe`, pupils exactly `#2a1a3a`. **Use `#fffffe` for nothing but eyes**, so the game can find them.
- Light from the upper left, in flat bands. Four or five shades of each main colour, and the shadows shift in colour (red goes to plum, yellow to orange), not just darker.
- No blur, no smooth gradients, no half see-through pixels, no ground shadow, **no glow**. The game makes the gold, cursed, Fusion and Fusion II versions by itself and puts the glow round them. Draw the normal colours only.
- The game recolours by light and dark, so the drawing must still read in grey: the face lighter or darker than what is round it, the parts separated by shade and not only by colour.
- Feet on the bottom row and the body centred on the same spot in every frame.
- A face you can read at small size: big eyes, simple mouth, a clear mood. One idea for each character, not three.
- No real animals (I give photos for those). Fruit, vegetables, food and kitchen things with a personality.

## Characters

Names are drafts. If you have a better idea for one, draw it and say why.

**Common (8)**
1. **Weepy**, an onion who makes himself cry. Trick: peels off a layer and bursts into tears.
2. **Clove**, a garlic bulb dressed as a vampire. Trick: throws his cape open, smells himself and faints.
3. **Pip**, half an avocado. Trick: his stone pops out, he catches it and pushes it back in.
4. **Crumbs**, a cookie with a bite missing. Trick: takes a bite of himself, looks guilty.
5. **Popper**, a corn cob. Trick: one kernel goes pop and lands on his head as a hat.
6. **Toasty**, a small toaster. Trick: two slices jump out and he catches them.
7. **Steep**, a grumpy tea bag. Trick: swings round on his own string.
8. **Chilli Billy**, a chilli in a cowboy hat. Trick: breathes a puff of fire, then fans his mouth.

**Rare (6)**
1. **Sir Slice**, a watermelon knight: rind armour, seed studs, a visor. Trick: draws his sword and salutes.
2. **Drago**, a dragon fruit who is a real little dragon: leaves for wings and crest. Trick: rears up and breathes a jet of black seeds.
3. **The Great Pumpkini**, a pumpkin magician with cape and top hat. Trick: lifts the hat and his own lit face is inside it.
4. **Disco Lemon**, a lemon covered in mirror tiles. Trick: spins, and the tiles flash in turn.
5. **Piña Rocks**, a pineapple rock star, his leaves a tall mohawk, with a guitar. Trick: a windmill strum and a jump.
6. **Juice Genie**, a genie of orange juice coming out of a glass bottle. Trick: folds his arms, grows, and a sparkle jumps from his finger.

Do them in batches: **Weepy, Clove and Sir Slice first**, then stop and show me before the rest.

## Files

On a branch of your own, never merged to main, in `art/fellas/`:
- `<name>.png`: all frames in one row, no gaps, every frame the same size, see-through background, one image pixel for one drawn pixel (not scaled up).
- `<name>.gif`: the animation at 8 frames a second, scaled up 8 times with hard pixels, on `#241636`.
- `sheet.png`: every character beside each other at 6 times, plus the same row in grey.
- `NOTES.md`: for each one its frame size, how many frames, and what each frame is.

## Check before you show me

Every frame at 5 times its size, one by one: the line closed all round, no stray pixels, feet on the same row, the same parts in every frame, the face readable. Then at real size on `#241636`. Fix what you find and look again until there is nothing left.
