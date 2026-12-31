# Overripe music desk

The user's page for composing: a clip of every boss, crate and screen, with its timings and sounds. Opened with `/musicdesk`: https://claude.ai/artifact/KAdAWmCKcevXJMumnjS486

This folder is the page, file for file (31 Dec 2026): `index.html`, `data.js` (`CL`, the 63 clips), `voices.js` (`VO`, the 429 sounds the 44 bosses need, for the Boss voices tab), `sounds.js`, `font.css`, and `p/` (a picture of each clip, of Spawn, who has no clip yet, and the fruit).

**Not here: `v/`, the 63 clips (`v/<id>.mp4`, 180 MB).** They are only on the page. In git they would more than double every clone for good, and GitHub Pages would serve them. Never delete one from the page: there is no second copy in the repo.

A downloaded copy (tested 30 Dec): opened as a file it plays, after a short "Trying again", only if the whole folder is unzipped and `v/` sits beside `index.html`. Opened from inside the zip, or with a clip missing, it says "This clip did not load".
