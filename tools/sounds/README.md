# Boss sound tools

The sounds are in `boss-snd.js`. Rules: `BOSSES.md` "Sounds".

- `node tools/sounds/log.js boss=storm,tide [full=1] [n1=13] [n2=13] [sp=glass,balloon]`: plays each boss for a whole jar and lists its sounds, as phase 1 / phase 2 / defeat. `full=1` gives the times. No `boss=` runs all of them (about 2 minutes). Read it after any change: nothing too often, nothing silent, no arrival twice.
- `node tools/sounds/lev.js new new.json`: renders and measures every sound. `lev.js old old.json <another boss-snd.js>` measures another version, `cmp.js old.json new.json` compares them.
- `node tools/sounds/wav.js <folder> [name pattern]`: WAVs, 44.1 kHz, dry, peak at -3 dB.
