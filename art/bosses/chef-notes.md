# The Chef: art notes (21 Dec 2026)

Designed by Sarah (`chef-sketch.pdf`). Art and viewer only. The rule is not picked yet, so nothing is wired into the game.

## Who the chef is
Skinny, sweaty, scared, under pressure, frantic, tired, and clearly French (all from Sarah's notes). A tall pleated toque, long dark ringlets, a gaunt face with big worried eyes and heavy bags, a sweat drop on the forehead, an open frown, a red neckerchief on a double-breasted jacket (buttons right of the middle, as drawn). One hand holds a smoking copper pan over a little brass gas burner on the rim; the other waves a wooden spoon. A rat lives in the hat: it pushes the brim up, peeks out, sniffs, grabs a strawberry, and gets shooed back in. Speaks French ("Vite! Vite!", "Mon Dieu!", "Je suis épuisé...", "Pas maintenant!").

Sarah's notes say "him" at the top and change "his" to "her" at the rat line, so these notes and the page use no pronoun. Check with Dee and Sarah.

## Moods (live state `mood`)
- `cook` (default): tosses the pan every few seconds (fruit bits fly up and drop back), smoke, a sweat drop runs off, mutters, glances at your drop.
- `rush`: under pressure and frantic. Wide eyes, the spoon flails, the pan tosses fast, sweat flies, the hat wobbles, tickets pile up on the rail, the service bell dings.
- `scared`: the pan flares (FWOOMP), the chef shakes, a hand over the mouth, then clutching the hat.
- `tired`: slumped, heavy lids, yawns, wipes the brow, the pan droops.
- Phase 2: always `rush`, the pan on fire, the kitchen glows red ("LE FEU!").
- Rat: comes out by itself every 9 to 15 s (faster when tired), or when `rat` is set to 1.
- Intro (3.2 s): rises from behind the counter, the burner lights, "Bonjour!", "SERVICE!" with the first toss.
- Beaten (3.4 s, `FXBD.chef`): the pan goes up in flames, soot, the hat flops, the rat bolts along the rim with a strawberry, "...je démissionne." (I quit), and the chef sinks out of sight.

## Kitchen
Bistro-green tiles, an order rail with tickets, copper pots, jam jars, a lattice pie and a pavlova on the steel counter, a cake by an arched window with Paris at night (the Eiffel Tower sparkles). The banquet items are from Sarah's list.

## Files
- `chef.js`: the cell rasteriser `CHF` (pose, panAt, stove, rat, hat). No drawing on its own.
- `chef-scene.js`: `ARENA.B_chef`, `FXS.B_chef`, `FXBD.chef`. Events: `drop`, `big`, `cburn` (pan flares), `cding` (bell).
- `chef-viewer.html`: stand-alone preview. Modes: whole fight, arrives, cooking, under pressure, scared, tired, the rat, phase 2, beaten.

## Checked
- Every pose on contact sheets at 4 to 10x; every viewer mode run headless at 412x839 with no errors. Whole-frame draw median 1.3 to 1.9 ms, 95th percentile up to 5.5 ms (that includes the jar and fruit).

## Not checked
- Not in the real game. Not on a phone yet.

## Mechanic ideas (for Dee to pick, nothing built)
See the thread report of 21 Dec 2026.
