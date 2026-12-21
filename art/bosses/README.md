# Overripe: new bosses and mechanics (design spec, 18 Dec 2026, updated 22 Dec 2026)

The bosses and mechanics document for the new boss patch. Every boss below has its art, jar scene, viewer and map built on this branch (`art/bosses/<boss>*`, maps in `art/maps/`), in the existing boss style (4px grid, FXP colours, see ART.md). None of it is wired into the game yet: each boss's `*-notes.md` says how. Every number below is a starting point to tune with the run bot.

**The bosses:** 1 Slime Mould, 2 The Lodestone, 3 The Kraken, 4 Bleak Night, 5 The Masks, 6 The Negative, 7 Mooleywonk, 8 The Maestro, 9 The Weaver, 10 The Grandmaster, 11 The Portrait, 12 The Sky Whale, 13 Anansi (the new Collector), 14 Helix, 15 The Chef (Sarah's design). The other new art on this branch (maps, backgrounds, emojis, profile frames, the fruit fly mascot, the Maestro's music) is listed at the end.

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
- **Sticky:** he zaps 4 landed fruit with a red + charge, never two of the same kind (Dee, 18 Dec: so he never glues a merge together for you). They drag together into a clump whatever kind they are, and can't merge while charged.
- **Flip:** he spins his magnet, the charge turns blue - and jumps to the kind of fruit there is most of in the jar, up to 4 of them (ties go to the smaller kind). Those fruit shove every fruit near them away for 2.5 s, splitting up the likeliest merges and throwing the pile up toward the top line (Dee, 18 Dec: the goal is to separate merges).
- **Slam:** he leaps and slams his magnet onto the rim. Every fruit in the jar is pinned to the floor for 4 s with a padlock: nothing moves and nothing merges. New drops land on top.
- **Telegraph:** 0.6 s before each trick he winds up with the magnet overhead and says what's coming. Countdown badge: "Sticky", "Flip" or "Slam".

**Phase 2:** a trick every 3 drops, 6 fruit charged (Sticky and Flip), a stronger pull, a wider 3 s shove and a 5 s pin. He goes red-hot and smug. All the numbers are in `lodeMag(ph)` in `lodestone-scene.js`.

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

## 8. The Maestro (Claude's own design, 19 Dec 2026)

**Look:** a haunted gramophone who conducts the jar. His brass horn is his face: piano-key teeth, heavy lids, a ruff at the neck. Two floating white gloves conduct with a baton. Vain and theatrical: he sings along, beams at an on-beat merge, winces and shushes at an off-beat one, and docks you for it. Art, scene, viewer and wiring notes: `art/bosses/maestro*` (`maestro-notes.md`).

**Rule (new: the beat; reworked 18 Dec after Dee's review: he punishes, no bonus):** a beat clock runs at 102 bpm, locked to Dee's phase 1 track (`art/bosses/maestro-music.js`). Your fruit waits in your hand and falls only on his next beat, so you can't drop quickly. A merge within 0.2 of a beat scores normally; any other merge (most of them) scores ×½. Countdown badge: the beat and the tempo.

**Movement:** he waltzes side to side along the rim on his little feet, a step on every beat (a stomp twice as wide in phase 2), still only in a rest bar.

**Phase 2:** the needle skips and his enamel goes ember red. The tempo jumps to 136 bpm (`MAEM.BPM2`), and every 4th bar is a rest: the music stops for the bar, drops wait, merges score 0.

**Beaten:** the record winds down, the horn droops, the gloves drop and the ghost dancers bow and fade.

**Arena:** a moonlit abandoned ballroom with torn red drapes, guttering candles and two ghost couples waltzing in time with him. **Map:** Midnight in the Bandstand Park (`art/maps/maestro-map.js`): he dithers in on the podium at the boss stop as the footlights come on.

**Charm ideas the beat opens up:**
- **Click Track:** a beat clock ticks in every jar, and merges on the beat score ×1.5.
- **Syncopation:** off-beat merges score ×2 instead of less. Pairs badly with the Maestro on purpose.
- **Downbeat:** a merge on beat 1 of a bar scores twice.
- **Accelerando:** each merge in a row on consecutive beats adds +1 Mult, reset by a missed beat.
- **Rest Note (usable):** your next drop falls at once, without waiting for the beat.

---

## 9. The Weaver (Claude's own design, 19 Dec 2026)

**Look:** a giant golden orb-weaver hanging head-down in a huge golden web across a dewy dawn garden, anchored on a rose bush and two sunflowers. Patient, polite and hungry. Three tiny male spiders creep round the web's edge. Art, scene, viewer and wiring notes: `art/bosses/weaver*` (`weaver-notes.md`).

**Rule (new: silk strands and Wrapped fruit; reworked 18 Dec: she punishes):** every 4th drop she throws a strand of silk across the jar, wall to wall, a little above the pile. A fruit that lands on it is Wrapped in silk: it can't merge at all until that strand snaps, even if it rolls off. The strand sags under its load and snaps at 12 (each fruit counts its size + 1) or 6 drops after it was spun. A fruit held up by silk over the line counts as over it. Countdown badge: "Silk in N", then the heaviest strand's load.

**Movement:** she never sits still: she walks her web head down from spot to spot on a two-set gait, plucks it to feel what lands, runs down toward a fruit caught on her silk and backs off to the hub when a strand snaps; faster in phase 2.

**Phase 2:** she rears up, her spots go red and her fangs come out. She spins two strands at a time, and with every drop she reels every strand up 4% of the jar toward the line, wrapped fruit and all ("COME HERE."). The males run for it. (Sticky silk was dropped on 18 Dec: Sticky is already the Flying Fox's positive and the Syrup's rule.)

**Beaten:** every strand snaps, the web tears in stages and she curls up and drops away behind the jar. The males come back and dance.

**Arena:** a walled kitchen garden at dawn, dew on the silk, petals in the air. **Map:** the Kitchen Garden at Dawn (`art/maps/weaver-map.js`): she comes down her dragline into the web at the boss stop.

**Charm ideas silk opens up:**
- **Dewdrop:** a Wrapped fruit scores +4 Mult when it is freed and merges.
- **Snapped:** each strand that snaps gives $2.
- **Spinneret (tool):** spin your own strand at the height you tap, once a jar.
- **Golden Silk:** strands hold twice the load.
- **Hammock (Orchard):** the first fruit of each jar lands on a strand that never snaps.

---

## 10. The Grandmaster (Claude's own design, 19 Dec 2026)

**Look:** a two-hundred-year-old porcelain chess automaton in a green brocade coat and a powdered wig, behind an inlaid walnut chess cabinet in a candlelit salon. He doesn't fight you: he plays against you in your own jar with a scissor arm that reaches over the rim. Cold and polite: "Your move." "Touché." The secret: a mouse in a tiny wig runs a wheel inside the cabinet. Art, scene, viewer and wiring notes: `art/bosses/grandmaster*` (`grandmaster-notes.md`).

**Rule (new: a rival who scores, and Black fruit):** a PvE race inside your own jar, the other way round from the Negative's two sides. Every 3rd drop he drops a Black fruit (lacquered ebony with a gold crown) the size of the one you just dropped, aimed at his own Black fruit of that size, else between your best pair to block it. Two Black fruit merging score for him, on his own bar (target 900 against your 2100 in the viewer; the bot should set it). Your fruit merging into a Black fruit of its size takes it back: the new fruit is yours, but that merge scores nothing. If his bar fills first, he wins the jar: CHECKMATE (a viewer mode, "He wins"). Countdown badge: "Move in N", "Checkmate" when he wins.

**Movement:** his cabinet glides along the rim on castors. Before his move he rolls toward where he will play; between moves he rolls to a new spot every few seconds, leaning over the board with a hand raised as if thinking it over. When he wins his eyes burn, he sweeps his arm across your jar and takes a deep bow: "GOOD GAME."

**Phase 2 (CHECK.):** his right eye goes red and sparks fly from his chest. He moves every 2nd drop, and when two Black fruit merge, every fruit of yours touching the new one at its size turns Black, like Othello.

**Beaten:** his gears jam and spit, his head drops, his wig pops off and sails away, and the cabinet door creaks open on the mouse. Every Black fruit turns back into a plain one.

**Arena:** an oxblood damask salon, walnut wainscot, gilt mirrors, velvet drapes, brass candelabra. **Map:** the Palace Chess Garden at Dusk (`art/maps/grandmaster-map.js`): he sleeps slumped at his table on the walk and wakes at the boss stop (the key turns, he sits up, bows: "Your move").

**Charm ideas Black fruit open up:**
- **Castling:** swap the places of your two biggest fruit, once a jar (tool).
- **En Passant:** a fruit that merges as it falls past another scores ×2.
- **Promotion:** the first Cherry to touch the floor of the jar each jar grows 3 sizes.
- **Turncoat:** any fruit can be dropped as a Black fruit; Black merges score ×1.5 for you (Black fruit as a new fruit type for players).
- **Gambit:** sell a fruit from the jar for coins equal to its size.
- **Opening Book:** your first 3 drops each jar are shown in advance.

---

## 11. The Portrait (Claude's own design, 19 Dec 2026)

**Look:** a three-hundred-year-old oil portrait of a Duchess in a huge gilt frame, in an artist's attic, uncovered when the dust sheet slides off. Her eyes follow your fruit, and her arm stretches out through the canvas with a long brush. Fussy and grand: "HOLD STILL, DARLING." Art, scene, viewer and wiring notes: `art/bosses/portrait*` (`portrait-notes.md`).

**Rule (new: paint on fruit):** every 3rd drop her arm comes out and paints a fruit red, blue or yellow (the highest settled plain fruit). Two fruit of the same paint merge as usual. A painted and a plain fruit merge as usual and keep the paint. Two different paints mix into mud (red + blue = purple, red + yellow = orange, blue + yellow = green, anything else = brown) and that merge scores nothing; she sneers "MUD. WORTHLESS." (reworked 18 Dec: she punishes, no ×3). Countdown badge: "Paint in N".

**Movement:** after the entrance the whole portrait lifts off its nail and floats about the attic, bobbing and drifting to a new spot every few seconds (a clean patch of wallpaper and the bare nail show where she hung); before she paints she floats over toward the fruit; in phase 2 she darts about in jerks; beaten, she drops back onto the nail.

**Phase 2 (WRONG! ALL WRONG!):** the gilt cracks, her face crazes and the paint runs from her eyes. She paints every 2nd drop, every 6th drop she sweeps a stripe across the jar that paints every plain fruit in it (plain fruit are your only safe ones), and two different paints can't merge at all.

**Beaten:** the paint slides down her canvas in drips until only the pencil sketch is left, the frame slips on its nail and the paint washes off every fruit.

**Arena:** an attic studio: plank wall, skylight shaft, rafters, an easel with a fruit study, leaning canvases, a palette on a nail. **Map:** the Painted Field (`art/maps/portrait-map.js`): half the field is still bare canvas and pencil sketch; she hangs on her easel and the sheet slides off when you arrive.

**Charm ideas paint opens up:**
- **Primary:** red, blue and yellow fruit each give a different bonus (+Chips, +Mult, +$) when they merge.
- **Colour Wheel:** mixed paints score as usual instead of nothing.
- **Masterpiece:** a fruit that has carried 3 colours scores ×3 when it merges.
- **Turpentine (tool):** wash the paint off one fruit.
- **Palette Knife:** every 5th drop is painted the colour you choose.
- **Splash:** a painted merge paints the fruit it touches.

---

## 12. The Sky Whale (Claude's own design, 19 Dec 2026)

**Look:** an ancient humpback swimming above a sea of clouds at dawn, so old that an island with a tree and a little shrine has grown on its back. Old and indifferent: it breathes on your fruit and they fill with air, and your jar runs out of room. Art, scene, viewer and wiring notes: `art/bosses/skywhale*` (`skywhale-notes.md`).

**Rule (new: Clouds in the jar; reworked 18 Dec: the balloons were the Balloon Vine, a positive Orchard item, with no drawback):** every 4th drop its breath blows a Cloud into your jar where your fruit fell. A Cloud is not a fruit: it rests on the pile like one and your fruit land on it, it never merges, and it swells a size every 2nd drop (up to an Apple, 6). A merge that touches a Cloud bursts it, but that merge scores nothing: clearing your room costs you points. A Cloud over the line counts. Countdown badge: "Cloud in N", "Blowing".

**Movement (reworked 18 Dec, Dee: the jar stays still, the whale moves round it):** your jar stands on a mountain top poking out of the cloud, and the clouds drift slowly with the wind. The whale swims a 33 s loop round it (a quarter faster in phase 2): it cruises past behind the jar high up, island and all; it spyhops on the right, its head straight up out of the cloud and its fin spread, watching your fruit; it cruises back low, skimming the cloud, and dives, its flukes rising out of the cloud on the left and sliding down. Its breath and song come from wherever it is.

**Phase 2 (the whalesong):** its scars glow and an aurora comes up. A Cloud every 3rd drop, and every 6th drop it sings and every Cloud in the jar swells a size at once.

**Beaten:** it glides to the middle (or surfaces there), sings one low song, its eye closes and it sinks into the clouds; the island on its back breaks up and every Cloud in your jar rains away.

**Arena:** a dawn sky over a cloud sea, low sun, pink streaks, drifting cloud banks, birds. The camera pulls back for it (`BSKYB.float` 1.1). **Map:** Above the Clouds at Dawn (`art/maps/skywhale-map.js`): on the walk only its island shows, floating on the clouds; at the boss stop it rises, blows and sings, and the fruit balloons on the hill lift with the song.

**Charm ideas Clouds open up:**
- **Silver Lining:** a merge that bursts a Cloud scores as usual instead of nothing, and pays $1.
- **Rainmaker:** each Cloud you burst gives +1 level to the seed of the fruit that burst it.
- **Cumulus (Orchard):** 1 in 12 drops is a small Cloud that never swells; bursting it gives +3 Mult for the next merge.
- **Lightning Rod:** a Cloud that swells to an Apple strikes: it bursts and merges every pair of fruit touching it.
- **Fair Weather (upgrade):** Clouds swell every 3rd drop instead of every 2nd.

---

## 13. Anansi, the new Collector (Dee's pick, 18 Dec 2026)

**What changes:** the Collector's art, arena and map. His rule stays as it is in the game.

**Look:** Anansi, the spider of the Akan tales who bought all the stories from the sky god Nyame. Dee turned down four curator takes as "too humanoid" and picked Anansi from four folklore beasts (hoard dragon, pixiu, Anansi, nine-tailed fox), asking for Kraken-level effort and smoothness, his own scenery and a folklore personality. The rejected takes and beasts are kept in `art/bosses/collector-takes/` and `collector-beasts/`. Art, scene, viewer and wiring notes: `art/bosses/anansi*` (`anansi-notes.md`).

**Rule (unchanged):** make a Pear; in phase 2, a Pineapple if you haven't made one yet.

**Three forms by health:** form 1, a four-armed trickster; form 2 (phase 2), the spider-man; form 3 (a quarter of his health or less), the great spider, out of a cocoon. The engine has to pass his health to the scene (`hp` in fxLv, see the notes) or he never takes form 3.

**Beaten:** he shrieks, the stories fly home and he runs up his thread.

**Map:** a forest (`art/maps/collect-map-anansi.js`, replacing the museum `collect-map.js`): a kapok tree, his web, cocoons, Onini the python on a log, the hornets' gourd, the gum doll and Osebo the leopard's eyes in the dark. Fixed 18 Dec after Dee's first look: he had gone missing from the map and his thread broke in some frames.

---

## 14. Helix (from Dee's drawing, 21 Dec 2026)

**Look:** a willow behind the jar, bigger than the Kraken (`BSKYB.helix` 1.5), after Helice, the willow nymph who nursed Zeus (willow bark gave the world its first painkiller). A twisted trunk whose grain spirals round it, tall crown limbs, and two great DNA double helices for branches that arch out over the side strips and curl their tips onto the jar. No face (Dee). Her roots run everywhere, like a willow's (Dee): surface roots spread along the rim and down the outside of the jar, and her drinking roots come in over the rim and up through the jar's floor to reach the bottom. She is life and its stages (Dee): she starts the jar dead and grey and comes alive as she drinks (her bark warms, her DNA turns and its base pairs light up, buds, leaves, weeping fronds, leaf on her crown, catkins), and by the end she looks powerful and full of life, with moss and bracket fungi and toadstools sprouting on her (Dee). The dead hillside of Mount Ida round the jar greens out from her foot. **No dialogue (Dee):** she says nothing, no speech lines over the jar (nothing like "so thirsty"). Art, scene, viewer and wiring notes: `art/bosses/helix*` (`helix-notes.md`); Dee's drawing: `helix-sketch.pdf`.

**Scoring is not decided (Dee):** he'll settle how her points score in Claude Code. Settled: her own bar, and more roots as your points climb. Every number below is the viewer's starting point, not final.

**Rule (Dee's, with defaults to confirm):** she starts with 2 roots and uses more as the jar goes on and your points climb (Dee): one more for each fifth of your target, up to 6. Every 3rd drop a root takes the fruit nearest its tip. While she drinks it, it greys, can't merge and stays where the root holds it. Every 3 drops, each fruit she holds counts as a merge for her, and she sprouts. Countdown badge: "Root in N", "Drink in N", "Stunned N".
- **Counter (Dee):** turn a fruit she holds to stone and she's stunned (3 drops) and lets go of every fruit she holds.
- **Her own bar (Dee):** under yours; her life is how full it is; if it fills first she wins the jar, like the Grandmaster.
- **Balance lever (Dee):** if she's too strong, her score drains while no root holds a fruit and the tree starts to die (the viewer's Starving mode).

**Phase 2, New life (Dee):** the willow sprouts: she draws every fruit she holds up her roots and scores them all to herself at once, bursts into flower and puts out two more roots (up to 8). A root takes a fruit every 2nd drop, and the drain counts every 2 drops.

**Beaten (Dee):** autumn. Her leaves turn and fall, her DNA unzips, her roots wither and let go, and she shrivels into a small dead tree.

**Arena:** a hillside of Mount Ida at dusk, grey and dead to start: broken marble columns, a dry lion's-head spring, cracked earth. It greens and the spring runs as she lives. **Map:** a dead hillside on Mount Ida (`art/maps/helix-map.js`) with the Idaean Cave, dead olives, fallen columns and Amalthea's goat; green shoots ring the ground at the boss stop, and she rises out of it.

**Open, not final (Dee, in Claude Code):**
- how her points score at all (a held fruit counting as a merge for her is the viewer's stand-in);
- the drain rate: every 3 drops, 2 in phase 2;
- the grab rate: a root takes a fruit every 3rd drop, 2nd in phase 2 (nearest its tip; the biggest fruit was harsher);
- the root growth rate: one per fifth of your target, up to 6, then 8 in phase 2;
- the stun: 3 drops;
- the starving lever: on or off (3% of her bar a second in the viewer);
- her target: 3000 is a guess, and with up to 8 roots she scores much faster.

---

## 15. The Chef (Sarah's design, 21 Dec 2026)

**What's built:** art and a viewer only (`art/bosses/chef*`, notes in `chef-notes.md`, Sarah's drawing in `chef-sketch.pdf`). **The rule is not picked yet**, so nothing is wired, and there is no map yet.

**Look:** skinny, sweaty, scared, under pressure, frantic, tired and clearly French (all from Sarah's notes). A tall pleated toque, long dark ringlets, a gaunt face with big worried eyes and heavy bags, a sweat drop on the forehead, a red neckerchief on a double-breasted jacket. One hand holds a smoking copper pan over a little brass gas burner on the rim; the other waves a wooden spoon. A rat lives in the hat: it pushes the brim up, peeks out, sniffs, grabs a strawberry and gets shooed back in. Speaks French ("Vite! Vite!", "Mon Dieu!", "Je suis épuisé...", "Pas maintenant!"). Sarah's notes say "him" at the top and "her" at the rat line, so the notes use no pronoun: check with Dee and Sarah.

**Moods:** cooking (tosses the pan, smoke, sweat, glances at your drop); under pressure (the spoon flails, fast tosses, tickets pile up, the service bell dings); scared (the pan flares, the chef shakes and clutches the hat); tired (slumped, yawning, the pan droops). Phase 2: always under pressure, the pan on fire, the kitchen glows red ("LE FEU!"). The rat comes out every 9 to 15 s, faster when tired.

**Intro and beaten:** rises from behind the counter, the burner lights, "Bonjour!", "SERVICE!". Beaten (3.4 s): the pan goes up in flames, soot, the hat flops, the rat bolts along the rim with a strawberry, "...je démissionne." (I quit), and the chef sinks out of sight.

**Kitchen:** bistro-green tiles, an order rail with tickets, copper pots, jam jars, a lattice pie and a pavlova on the steel counter, a cake by an arched window with Paris at night (the Eiffel Tower sparkles). The banquet items are from Sarah's list.

**For Dee and Sarah to pick:** the rule, the pronoun, and a map.

---

## Also on this branch (not bosses, not wired into the game)

- **Maps (`art/maps/`, `MAPS-NOTES.md`):** all 35 boss maps reworked, plus maps for the five new bosses and Anansi's forest. 19 Dec: the Kraken's shadow fades in and out on its map, and the Leech is now drawn in code, rearing out of a black pool like a cobra, instead of a jar capture that showed it sucking on nothing. The live maps viewer shows the current game and the new art side by side.
- **Backgrounds (`art/backgrounds/`):** the redrawn backgrounds (Great Wave final), with a preview page.
- **Emojis and profile frames (`art/social/`):** 26 animated emojis and 5 animated profile frames (`frame_frost`, `frame_hell`, `frame_krak`, `frame_rind`, `frame_vine`), with outlines, contact sheets, a preview page and the Python that builds the emojis.
- **The fruit fly mascot (`art/mascot/`):** a Queensland fruit fly (Dee's pick, 18 Dec), cheeky and whimsical, a Balatro-style mascot who pops up on the tip card and gives tips at Ripeness 1. A top hat in a few places only, a backflip, dances and other cheeky moves: 18 animations, 69 frames. No name yet: ask Dee before naming him in the game.
- **The Maestro's music (`art/bosses/maestro-music.js`, `music/README.md`):** the beat clock locked to Dee's phase 1 track (102 bpm, 136 in phase 2), the music stopping on rest bars. Drop the tracks in `music/` as `maestro-p1.mp3` and `maestro-p2.mp3`. Not yet heard with the real track on a phone.

---

## Dee's review notes (18 Dec 2026)

- **Art style rule for all new bosses:** crisp pixel art that matches the existing bosses. No shifting or crawling pixels, no smooth 3D-render look. Motion comes from drawn poses and eased movement, not re-rasterised curves.
- **Slime Mould:** the redesign looks too smooth next to the other bosses; too many pixels shift each frame, so it reads like a 3D render. The intro run and the turn look the most uncanny. Fixed 18 Dec: the run and turn are now hand-drawn stepped frames, the stump updates on its own 10 fps clock (12 in phase 2), and the blob moves on whole pixels.
- **Why the Kraken works smooth:** it is very big, so few pixels change frame to frame and it keeps the pixel-art look. Smoothness is fine on a big sprite; on a small one it reads as uncanny.
- **Kraken:** Dee loves it. The left sky arm skipping frames before the shift has been fixed.
- **Lodestone:** its defeat tumble rotates the sprite, which breaks the brief (no rotating sprites to fake poses). Not yet decided. Since v2 (18 Dec) the tumble and the spinning magnet turn their geometry before it becomes cells, so each frame is drawn per cell, not a rotated sprite; Dee to judge.
- **Bleak Night:** bats made smaller, hazier and slower at Dee's ask ("depressed and heavy, things move slowly").
- **All scenes:** every ambient animation must loop seamlessly with no visible restart, and bosses keep their true relative sizes.

---

## Dee's mechanic ideas (from his notebook, 21 Dec 2026)

Ideas only, none designed or built yet. Transcribed from Dee's notes page; his scan is in the shared folder at `overripe/dee-notes/mechanic-ideas-page.pdf`.

**Already in the game, for reference:** fruit conditions chameleon, mould, rock, bounce, balloon, weight and sticky; Overripe, wildcard, freeze and ghost. Several things already apply temporary conditions like mould (e.g. the Wilt drying fruit out).

**New mechanics to explore:**
- **Paint:** colours merge.
- **Blocked.**
- **Timed mode:** e.g. get a modest score in 60 seconds, with an item that adds time.

**PvE (versus mode):**
- Question to answer: if you're versing something that isn't The Negative, how does score work?
- **Largest merge:** whoever makes the biggest fruit wins.
- **Score battle:** items that drain the opponent's score, and items that disable the opponent's charms for a number of drops.
- A set of charms that have synergy for PvE.

**New fruit conditions:**
- **Dehydrated:** fruit come in much smaller and shrivelled, and merge for more points.
- **Boxed:** fruit comes as a square and merges as a square.
- **Static:** could be a charm that reverses the polarity of magnetic fruit (links to the Lodestone).
- **Bridge:** two matching fruit on either side can join if connected by a bridge fruit.
- **Tethered:** fruit connected by a string.
- **Cured:** immune to status conditions.
- **Coiled:** fruit sitting on top of it shoots up into the air.

**Negative conditions (could also be boss mechanics):**
- **Bagged:** fruit all come at the same size, wrapped in paper. On PC, press X to cut the bag with a paring knife (toggleable).

**Charm ideas:**
- **Charms that disable bosses.**
- **Pesticide:** makes some fruit poison; bosses that eat that fruit are stunned.
- **Rust:** makes mechanical or iron bosses (the Lodestone, the Pruner) miss, or halves their procs.
- **Wall clinger (sticky charm):** makes fruit stick to the jar near the line.
- Make Yin and Yang rare charms; an uncommon goods crate.

**Boss tweak:** the Kraken could tether fruit that aren't the same kind in phase 2, and tether them closer (maybe with weight) in phase 3.

**Shop and items:**
- You can't sell bag items? Look at making them sellable, or usable, or stackable.

**Known bug:** FPS drops with the Oni jar.
