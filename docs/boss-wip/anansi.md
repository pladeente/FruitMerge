# Anansi (rule `collect`, replaces The Collector), handover

Branch `claude/relaxed-hypatia-fjtupy`, from main v1.195. Status: done, waits for the release window.

## What the user decided (23 Dec)
- A fruit that grows to the size he wants counts, as a merge does.
- On screen he is "Anansi".
- It is an art redesign: the three forms are looks only.
- Anything not listed above works as The Collector did: Pear (7) or bigger, a Pineapple (8) from half the target if not made yet, one size smaller with Bite Size or Snack Pack, first depth 3. The rule id stays `collect`, so seeds, saves and awards do not change.

## What changed where
- `boss-anansi.js` (new, after `rogue-ui.js` in `index.html`, after `fx.js` in `fxlab.html`, in `sw.js` `CORE`): the kit `ANS`, the scene, arena, defeat length, sounds, map, `OVY.collect`.
- `fx.js`: the old scene, its arena, `fxCQ`, `FXSIL` and its `FXBD` entry are gone. `mapset.js`: the old museum map is gone. `rogue-ui.js`: `collect` left `OVY`.
- `engine.js`: `colG`, the grown fruit check in `bossTick` (`f.cl`), `hp` and `qn` in the live state.
- `rogue.js`: his name and Almanac note. `icons.js`: the art pack's `b_anansi` grid under `collect`. `fxlab.html`: card `bcollect`.
- `BOSSES.md`, `RULES.md`, `ARCH.md`, `ART.md` are current.

## Changed from the Duet art
- Face: a sly closed smile with fangs, it opens to laugh or shriek. A bead necklace. He strokes his chin instead of rubbing both hands, and points with one finger.
- The fruit in the cocoon is the game's own fruit at full detail, with two bands of silk until it is made.
- With The Orchard Queen he stands lower behind the jar, has no form 3, and his forest is not drawn, so her face and orchard show.

## Audit (each pose at 5 to 10 times size, then in the jar)
Arrival, cap tip, idle, chin, laugh, point left and right, hug in and out, form 2 growing and grown, wrapping, cocoon, burst, form 3 idle, laughing, holding the cocoon up, beaten in forms 1 and 3. Found and fixed: hands over the fruit's face in the hug, a second pair of hands while the hug began, silk bands that read as an arrow, a lone cell on two legs and an elbow, thighs drawn over the jar on Ripeness 8 and with the Queen, spider legs growing while he fled in form 1, the cocoon swapping to a Pineapple after the Pear was made, the wrong fruit on the map, his head cut off on the game over picture, a toadstool behind his head on the map, his arm across his face when he strokes his chin while hanging.

## Tested
- Rule: merge below, at and above the size in both phases, a Pear made before phase 2, a Pear already in the jar (does not count), Bloom, Bite Size, Snack Pack, target reached without the fruit, a kill in every form and halfway through both changes.
- Jars: Classic, Kit, Seesaw, Clockwork, Giant, Moon, Hourglass, Kennel, Quarry, Terrarium, Blend. Ripeness 8. Queen pairs: Vise, Tide, Blackout, Storm. A build of 8 charms.
- 412x839, 390x844, 360x640, 1280x800, reduced motion. No page errors.
- Median ms a frame headless: 0.8 (form 1), 1.9 (form 2), 2.2 (form 3), worst 5% under 5.

## To check at release
- Nobody has heard the seven sounds: they were only checked for errors.
- His song is the user's to write. None is wired in.
- Version, `LOG`, `CACHE` and `CLAUDE.md` are untouched.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 27, 38, 33, 33, 31, 31, 33 (mean 32.3). The old bosses' mean is 12.3.
- First depth now 3, suggested 3. Details: `BALANCE.md` "Boss placement".
