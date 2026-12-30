# The looks still waiting for an unlock (30 Dec 2026)

**Art only, nothing here is wired in. Never merge this branch: copy what is needed from it.** Every finished look on Dee's art branches that is not in the game: not sold in the Daily shop (`DSP`), not opened by an award (`ACH`), not in `COS`. Checked against main at v1.283 (`91844d0`): 24 looks and one title. The drawing code is unchanged from `claude/overripe-art-pack`, where each set's full notes are (`art/profile/NOTES.md`, `art/profile/horsemen/NOTES.md`). Dee picks what goes in and how each one opens: these are listed, not approved.

| Set | File | ids |
|---|---|---|
| **1. Jar pictures:** 18 profile pictures, planned for a Ripeness 8 win with each starting jar (`r8_` + the jar's key in `JARS`) | `pictures.js` (`AVD2`) | `r8_classic` Cherry Royalty, `r8_kit` Master Mechanic, `r8_bare` Crate Diver, `r8_see` Balancing Act, `r8_clock` Right on Time, `r8_giant` Big Fruit Energy, `r8_moon` Moonwalker, `r8_hour` Sands of Time, `r8_green` Green Thumb, `r8_kennel` Top Dog, `r8_quarry` Rock Breaker, `r8_jester` Court Jester, `r8_relay` Combo Keeper, `r8_market` Market Mogul, `r8_graft` Grafted, `r8_terra` Bottled Garden, `r8_rand` Roll the Dice, `r8_blend` Smoothie Master |
| **2. Hardcore set, Bare Bones:** picture, frame and title, planned for a Ripeness 8 win with the Hardcore Jar | `pictures.js` (`AVD2`), `frame-bones.js` (`FMD3`), `title-bare-bones.css` | `hard8`, `bones`, `tx-hbb` |
| **3. The four Horsemen:** profile pictures, planned for beating that boss 5 times (Dee's idea) | `horsemen.js` (`HRS`) | `h_conq` Conquest (Melon Queen, `melon`), `h_war` War (Orchard Queen, `queen`), `h_fam` Famine (Spawn, `spawn`), `h_death` Death (Reaper, `reaper`) |

- `jar-pictures.png` / `.mp4`, `horsemen-and-hardcore.png` / `.mp4`: everything, still and moving. The title is not on them: it is CSS.

## Wiring order, once Dee has picked

On their own the files load as `kit.js`, `pictures.js`, `frame-bones.js`, `horsemen.js`. **In the game, do not load them as they are:** main already has part of the code, and declaring a `const` twice stops the script.

1. **Skip the kit and helpers main has.** `PFA` and `AVP` are in `shop-looks.js`, the same code. `FMP` (`frame-bones.js`) is there under the name `FMQ`, the same code; the name `FMP` is taken by `boss-react4.js`, so the frame becomes `bones:FMQ(...)`.
2. **Pictures:** `AVR8`, then the picked `AVD2` entries, into `Object.assign(AVD,{...})` in `award-looks.js` (it loads after `shop-looks.js`). For the Horsemen, `HRE`, `HRM` and `HRP` first, then the `HRS` entries. None of these names is used on main.
3. **Frame:** `bones` into `Object.assign(FMD,{...})` in the same file.
4. **Names:** `COS.pf` and `COS.fm` in `rogue.js`, as `{n:'...',a:1}`.
5. **Title:** add the CSS to `style.css` (the shared `tx-` rules, `txmid` and `txrise` are already there) and `'Bare Bones':'hbb'` to `TTX` in `social.js`. It needs an award with `ti:'Bare Bones'`; no award uses that title yet.
6. **Awards:** in `ACH`, with `un:'pf.r8_see'` and so on. Dee's rule (25 Dec): never retroactive, so each reads a new counter that starts at 0, not `stakes` or the old `boss.<id>.win` counts. `kb.<boss>` has counted since v1.269, so ask Dee before using it.
7. The release steps in `CLAUDE.md`.

## To settle with Dee

- **Name clash:** the Greenhouse picture `r8_green` is named Green Thumb, which a map player in the shop (`pl.gard`) already uses. It is also the title of both Green Fingers awards.
- Three more picture names are already titles: Moonwalker (Lift-off), Top Dog (Best in Show), Court Jester (Full Motley).
- War was drawn before the Orchard Queen's furious face, so compare the two.

## Left out

- Unfinished drafts: the fruit fly, the nine-tailed fox, the dragon, the guardian lion.
- Art that is not an unlockable: bosses, maps, icons, jar picker, mascot.
- Everything from the same art packs that is already in the game: the other 12 pictures and 13 frames, 12 map players, 12 backgrounds, the fruit skins and the 12 other animated titles.
