# Boss sound tools

The sounds are in `boss-snd.js`. Rules: `BOSSES.md` "Sounds".

- `node tools/sounds/log.js boss=storm,tide [full=1] [n1=13] [n2=13] [sp=glass,balloon]`: plays each boss for a whole jar and lists its sounds, as phase 1 / phase 2 / defeat. `full=1` gives the times. No `boss=` runs all of them (about 2 minutes). Read it after any change: nothing too often, nothing silent, no arrival twice.
- `node tools/sounds/lev.js new new.json`: renders and measures every sound. `lev.js old old.json <another boss-snd.js>` measures another version, `cmp.js old.json new.json` compares them.
- `node tools/sounds/wav.js <folder> [name pattern]`: WAVs, 44.1 kHz, dry, peak at -3 dB.
- `node tools/sounds/load.js <folder>`: the loading screen's sound (`load-snd.js`) as WAVs, upright, sideways and the still one.

## The page "Overripe boss sounds"

https://claude.ai/artifact/AtNEWAewviVmJYm91goeF3 (the user's, private): every sound to tap, its settings for FL Studio, a key, tempo and mood for each boss's song. Its source is in `page`: `index.html`, `kit.js` (the game's small synth), `labels.json` (the buttons), `songs.json` (key, tempo, mood, instruments). The flags the user sets are kept by sound name (`ovbs`): never rename one. After a change to `boss-snd.js`, with `W` an empty work folder:

1. `node tools/sounds/trace.js $W/tr.json` (what each sound is made of), `node tools/sounds/page/icons.js $W`
2. `node tools/sounds/page/gen.js $W` (the settings in words), `node tools/sounds/page/build.js $W`
3. `node tools/sounds/wav.js $W/wav . <the pairs in $W/own.json, as id=boss.id,...>`, `python3 tools/sounds/page/band.py $W/wav $W/fr.json`, then `build.js` again. `names.js $W/wav <folder> $W` gives the WAVs the page's names
4. Publish the files in `$W/out`, all four
