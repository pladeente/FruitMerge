# Helix (id `helix`): handover

Status: claimed, art and notes read, mechanics listed to the user on 23 Dec, waiting for their go. No game code yet.

Art (never commit it): `art/bosses/helix*` and `art/maps/helix-map.js` on `origin/claude/awesome-heisenberg-64yxr6`, icon `b_helix` in `art/icons/boss-icons.js` on `origin/claude/overripe-art-pack`.

Found while reading the code:
- Only Petrify and Medusa turn a fruit to stone, so the spec's one counter is missing from most runs.
- Phase 2 starts at half your target (`RG.p2at`), so she has 4 roots at most before it (one more at 20% and 40%).
- Starving by the second (the viewer's 3%) lets the player wait her bar down to nothing: count it in drops.
- Her score has to be sizes, not points: points grow with the build and the depth. The Grandmaster's bar works that way (`boss-rival.js`, `BOSS.rival.t`, branch `claude/serene-gates-ipxhh0`).
- Estimate if she is ignored, size 3.5 fruit, 24 drops, phase 2 at drop 12: 21 from drinks, 14 from New life, 52 in phase 2, 87 in all. Not measured.
