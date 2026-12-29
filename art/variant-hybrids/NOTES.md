# Twelve fruit made of two variants

One drop-in file, `var-hybrids.js`: a look for each of the twelve pairs Dee listed on 30 Dec. Drawing only. No game file was changed. Drawn against v1.276.

**Dee's:** the twelve pairs, two variants at most, each keeps the drawing of both variants, and the name Painted Egg.
**Only suggested:** every other name, every rule (the table in `DESIGN.md` "Variant pairs still free"), the short keys, and which variant comes first.

| Key | Pair (first, then second) | Suggested name | From the first | From the second | What joins them |
|---|---|---|---|---|---|
| `dop` | Ghost, Chameleon | Doppelgänger | The see-through sheet and ragged hem | Mood colour, running rainbow | The sheet is Chameleon skin, one corner a curled tail |
| `twn` | Ghost, Double Yolk | Twin Spirits | The sheet | Fried egg, two yolks | The hem is toasted egg white, the yolks float as two small spirits |
| `pip` | Ghost, Seedpod | Pip Ghost | The sheet | The seam and its seeds | The sheet splits like a pod, faint pips fall from under it |
| `geo` | Overripe, Glass | Geode | Spots, split, drips, flies | Pale glass, white and blue edge, sweeping shine | The juice has set into purple crystal |
| `chd` | Glass, Thorny | Chandelier | The glass and its shine | Bramble ring, hooked thorns, leaves | The bramble is blown glass, its tips glint in turn |
| `aut` | Overripe, Chameleon | Autumn Leaf | Spots, split, drips, flies | Mood colour, running rainbow | It turns yellow, then rust, from the bottom; the juice changes colour |
| `hot` | Balloon, Double Yolk | Hot Air Balloon | Rubber shine, knot | Fried egg | An eggshell basket hangs on the string |
| `pnt` | Chameleon, Double Yolk | **Painted Egg (Dee's name)** | Mood colour, running rainbow | Fried egg | A white eggshell base with a zigzag painted in the running colours |
| `con` | Thorny, Seedpod | Conker | Thorns, all round | The seam and its seeds | A green spiked husk split down the seam, conkers for seeds |
| `pom` | Seedpod, Double Yolk | Pomegranate | The seam, open | Two yolks, egg white | Egg white lines the pod, the yolks sit in red seeds, a crown on top |
| `brb` | Bridge, Thorny | Barbed Wire | Solid silver | Bramble ring, hooked thorns, leaves | A green stem twisted with steel, steel barbs |
| `mse` | Coiled, Thorny | Mousetrap | Copper turns and the foot | Bramble ring, hooked thorns, leaves | The spring winds through the bramble and is barbed |

## They show state

- `hot`: the ropes shorten with the drops left (`f.bl`), and it blinks on the last.
- `geo`, `aut`: more spots, a wider split and longer drips as they ripen (`f.ov`).
- `brb`: the silver dulls with each pair it joins (`f.bu`, the engine's own silver).
- `mse`: the foot stretches and the turns run as it springs (`f.cs`).
- `dop`, `aut`, `pnt`: green, yellow or red with the Chameleon's mood (`CHMD`).
- `dop`, `twn`, `pip`: fade as the Ghost turns solid (`f.gs`) and the second variant comes through.

## Wiring

1. Copy `var-hybrids.js` to the repo root. Nothing else in this folder belongs there.
2. `index.html`: in the `S.js='...'` list add `var-hybrids` straight after `var-looks` (it uses `VLP` and `vlDraw`, and wraps `drawMix`).
3. `sw.js`: add it to `CORE`, bump `CACHE`.
4. For each pair Dee picks, `engine.js` needs a `DVP` entry with the same key and the same order, for example `pom:['pod','yolk']`. **Loading the file alone changes nothing on screen: no fruit has these keys until `DVP` and an item hand them out.** Then `SPN`, `SPC`, a `DVS` source, and the rest as `crk` and `dev` were done.
5. Rules, charms, icons, scenes, sounds, wiki lines and awards: none are made here, and all wait for Dee.

**Which looks stay on.** `drawSp` shows a double's look while its first variant is still working, then the plain look of the second. If a pair gets a rule of its own from start to end, put it in `D4` and the hybrid stays on throughout, as with Spirit and Headless.

**Order.** The order above picks the variant with a state to show (or the Ghost) as the first. If a rule needs it the other way round, swap it in `DVP` and in `HYB[key].p` together.

**To rename a key,** change it in `HYB` and in the `Object.assign(VLP,{...})` block. **To leave one out,** delete its `HYB` line.

## Checked, and not

- All twelve looked at on every fruit size, in each state, a spread of frames of each, and in a full jar at phone size, upright and at the jar's sideways size.
- Dropped by the game's own engine at three sizes with a `DVP` entry added in a test copy: no errors. The pair then behaves as its two variants one after the other. Reduced motion was run on six of them.
- In the pile clips the fruit fall and stack by the engine as plain fruit, with the looks kept on. A real Ghost sinks through and a real Balloon floats, so a real jar never holds this many at once.
- Cost in a Node canvas: about 0.02 ms a fruit or less once a picture is kept. The first time a watermelon-sized frame is painted takes up to about 18 ms for Doppelgänger and Twin Spirits, against about 11 for today's Overripe. Watch the first drop on the phone.
- **Not tested:** a browser, a real phone, `tools/check`, boss jars, the sideways page round the jar, fruit skins, and gold fruit.

## Weakest

- `aut` on a Cherry or a Strawberry: rainbow rim, brown and green in very few cells. Good from a Grape up.
- `mse` on the three smallest: the copper hides much of the face.
- `hot` is the plainest join: the egg sits on the balloon, only the basket is new. The basket covers a little of the fruit under it, as the string does.

`source/` is how the pictures were made (Node, no browser). It is only for reference.
