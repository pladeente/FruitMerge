# Overripe: new bosses (design spec, 18 Dec 2026)

Design only, nothing built yet. Art goes in `art/bosses/<boss>/` in the existing boss style (4px grid, FXP colours, see ART.md), and the code finds it there later. Every number below is a starting point to tune.

---

## 1. Slime Mould (The Creeping Blob)

**Look:** a walking tree stump on the rim, MapleStory Stumpy style: stubby root legs, a bark face with two knot eyes, a cut top with growth rings. It's coated in yellow-green slime mould (veined, netted, glossy). It sprouts more mould caps and drips as your score climbs (at 25%, 50% and 75% of the target).

**Rule:** a pulsing, veined slime blob crawls over the tops of the fruit in the jar. Each drop it glides (about 0.8 s) toward the biggest cluster of fruit, the way slime mould hunts food. A merge inside the blob scores half. The stolen half travels as green globs up a slime thread to the stump.
- The blob's radius grows with your jar score: about 12% of the jar's width at 0, up to about 22% at the target.
- **Score bar link (Leech kin):** a slime tendril from the stump stays stuck to the fill end of the score bar. Each stolen merge sends a glob crawling along it, and the bar's fill end gets a mouldy green crust that thickens as more is stolen.
- Countdown: none needed, since it moves every drop.

**Phase 2:** it moves twice per drop and splits into two blobs, each about 75% of the size.

**Beaten:** the blob dries into a pale crust and flakes off the fruit. The tendril snaps off the score bar, and the stump keels over shedding mould.

**Kept apart from The Rot:** fruit never stop merging. The danger is a moving zone you play around.

---

## 2. The Lodestone

**Feel:** same approach as The Mirror. It's a fast, cheeky pest, more annoying than creepy, with a backdrop that reacts to it. The sprite is large but not huge (about the clown's size).

**Look:** a cheeky little lodestone imp. It has a chunky grey-black pebble body with a rust-red sheen and a huge toothy grin. Iron-filing hair stands on end and always points at the magnet. It rides a big red-and-silver horseshoe magnet like a skateboard, zipping around fast.

**Scene:** a scrapyard fills the background (like the Mirror's hall): stacked junk, fridge doors, a NO MAGNETS sign, a crane with a magnet, and Old Rusty, a junk car with headlight eyes that reacts to him. The crane magnet glows with his move and the loose junk drifts together, scatters or slams flat with each trick.

**Rule (v2, 18 Dec):** his own magnet game. Every 4 drops he plays the next trick in turn: Sticky, Flip, Slam.
- **Sticky:** he zaps 4 landed fruit with a red + charge, never two of the same kind. They drag together into a clump whatever kind they are, and can't merge while charged.
- **Flip:** he spins his magnet, the charge turns blue - and jumps to the kind of fruit there is most of in the jar. Those fruit shove every fruit near them away for 2.5 s, splitting up the likeliest merges and throwing the pile up toward the top line.
- **Slam:** he leaps and slams his magnet onto the rim. Every fruit in the jar is pinned to the floor for 4 s with a padlock: nothing moves and nothing merges. New drops land on top.
- **Telegraph:** 0.6 s before each trick he winds up with the magnet overhead and says what's coming. Countdown badge: "Sticky", "Flip" or "Slam".

**Phase 2:** a trick every 3 drops, 6 fruit charged, a stronger pull, a wider shove and a 5 s pin. He goes red-hot and smug.

**Beaten:** the magnet flips and repels him. He gets flung off screen tumbling.

**Kept apart from others:** no current boss ties fruit together across kinds, blows the pile apart from inside, or freezes the whole jar. The Storm floats fruit and The Slick removes grip, but neither does any of these.

---

## 3. The Kraken

**Look:** a kraken behind the jar, with its head and eyes above the rim and tentacles curling over it. Its skin slowly shifts colour by camouflage: chromatophore ripples (like a cuttlefish) travel across it, cycling through deep reds, purples, sea greens and sandy browns. The eyes have horizontal slit pupils that follow the held fruit.

**Rule (the kept Chameleon shift):** every 4th drop shifts between one size smaller, its own size and one size bigger while it falls, and keeps whatever size it is when it first touches something.
- The code is already in `vTick` (`engine.js`): set `shf=1`, `cb` (base size) and `ct` (start time), and clear `shf` when it lands.
- **Tie to the art:** a shifting fruit is tinted in the kraken's current skin colour and ripples like its skin, so you can tell which drops are shifting. A tentacle tip curls up to tap that fruit as you're handed it.
- Countdown badge: "Shift".

**Phase 2:** every 3rd drop shifts, and your held fruit shifts too until you drop it. Its colour cycling speeds up into a flashing warning display (dark stripes pulsing across the skin) and the eyes turn red.

**Beaten:** it blasts a cloud of ink, goes pale and sinks out of sight, and its tentacles slide back off the rim.

**Arena note:** The Tide already turns the jar into rough sea water. Keep the Kraken's jar different, for example a dark deep-sea trench with glowing specks or a sunken-ship backdrop behind it.

---

## 4. Bleak Night (from Dee's drawing, 18 Dec 2026)

**Look:** a huge tired full moon with spiral eyes rising behind the jar, four pines on the rim, bats far off in the sky. Still, quiet, depressed. Art and wiring notes: `art/bosses/bleak-night-notes.md`.

**Rules:** the whole jar goes black and white (gold keeps its colour). Every merge scores at your lowest seed level. Extreme gravity: fruit drop faster and stop dead where they land, no roll (not like Lead Weight).

**Phase 2, Anhedonia:** some fruit periodically lose their face and can't merge. They come back when a merge happens next to them or they turn golden.

**Decided by Dee (18 Dec):**
- Lowest seed level: merges score at the lowest level of the seeds you own.
- Anhedonia rate: one face taken every 3rd drop (at most 3 faceless at once).
- Faceless look: plain wax balls.

---

## 5. The Masks (from Dee's drawing, 18 Dec 2026)

**Look:** two masked performers on a theatre stage putting on a dramatic performance. Comedy (red) is a show-off; Tragedy (blue) is a ham. Pixel art on the Mirror/Twins grid. Art and wiring notes: `art/bosses/theatre-masks-notes.md`.

**Rule:** the boss swaps between the two performers, and the jar swaps with it, so the player plays two games at once. The one off stage holds a frozen pose ("Freeze" in the sketch).

**Phase 2 (Dee, 18 Dec):** the swap can happen mid-drop. You aim at jar 1, but as the fruit drops jar 2 appears and the fruit lands in jar 2, so you have to remember the other game's layout.

**Phase 3 (Dee, 18 Dec):** both games overlay each other at 50% transparency, fruit still alternate between games each drop, and both games stay live so it's harder and confusing.

---

## 6. The Negative (from Dee's drawing, 18 Dec 2026)

**Look:** a large lyrebird spirit, pale blue, in a night forest. It's a mimic, so it copies you. In the Upside Down it turns into the real brown lyrebird. Art and wiring notes: `art/bosses/the-negative-notes.md`.

**Rule (Dee, 18 Dec): a PvE race.** The jar has two sides. Every 4 drops the jar spins upside down, revealing the Upside Down (everything in negative, colour too), where the Negative plays its own game for 4 drops on its own pile, with your fruit and your charms. Then the jar spins back. Its score shows against yours; it's trying to beat you to the highest score. A new mechanic to make bosses more dynamic.

**Phase 2, "Unfair advantage" (Dee, 18 Dec):** the Negative comes every 2 drops and plays for 3.

**If it reaches the target first, you lose the jar** (Dee, 18 Dec), the same as failing any boss.

**Defaults in the notes (unchanged by Dee):** it drops the same fruit you dropped, only your scoring charms fire for it, its drops don't use yours, and an overflow on its side only costs it those fruit.

---

## 7. Mooleywonk (from Dee's drawing, 18 Dec 2026)

The Hawkesbury River monster, played as an urban legend: you almost never see him whole. A shaggy mass of long kelp hair with two eyes, over a humped eel body, lurking as a faint shape behind drifting silt in a dark, muddy river bed (weed, oyster posts, a drowned gum), so the grab comes as a surprise.
- Phase 1: 1 in 6 falling fruit is taken. A lock of kelp comes out of the dark (through the near wall, hooked over the rim from behind the jar, or from the far wall with no face at all), wraps the fruit and drags it out of sight. No eating: it just goes missing.
- The odds rise with the fruit he still holds (caught, not yet out of the jar, about 1 s): 1 in 3 holding one, 1 in 2 holding two, until all are gone. Phase 2: 1 in 3, 1 in 2, 2 in 3 (Dee, 18 Dec), and the fruit is scored as a merge of its size and taken off your score.
- A grab does not reset the combo; the combo lapses on its own timer unless a charm lengthens it. Every 6th drop (4th in phase 2) he drifts across the jar in shadow: a drop then is always taken.
- Now and then two eyes open in the dark behind the rim, or his crown rises in shadow, watching the fruit you hold. The camera pulls back for him (`BSKYB.moo` 1.1).
- Art, scene, viewer and wiring notes: `art/bosses/mooleywonk*` (`mooleywonk-notes.md`). Defaults to confirm with Dee are marked there.

## Dee's review notes (18 Dec 2026)

- **Art style rule for all new bosses:** crisp pixel art that matches the existing bosses. No shifting or crawling pixels, no smooth 3D-render look. Motion comes from drawn poses and eased movement, not re-rasterised curves.
- **Slime Mould:** the redesign looks too smooth next to the other bosses; too many pixels shift each frame, so it reads like a 3D render. The intro run and the turn look the most uncanny. Fixed 18 Dec: the run and turn are now hand-drawn stepped frames, the stump updates on its own 10 fps clock (12 in phase 2), and the blob moves on whole pixels.
- **Why the Kraken works smooth:** it is very big, so few pixels change frame to frame and it keeps the pixel-art look. Smoothness is fine on a big sprite; on a small one it reads as uncanny.
- **Kraken:** Dee loves it. The left sky arm skipping frames before the shift has been fixed.
- **Lodestone:** its defeat tumble rotates the sprite, which breaks the brief (no rotating sprites to fake poses). Not yet decided.
- **Bleak Night:** bats made smaller, hazier and slower at Dee's ask ("depressed and heavy, things move slowly").
- **All scenes:** every ambient animation must loop seamlessly with no visible restart, and bosses keep their true relative sizes.
