# Boss sound tools

The sounds are in `boss-snd.js`. Rules: `BOSSES.md` "Sounds".

- `node tools/sounds/log.js boss=storm,tide [full=1] [n1=13] [n2=13] [sp=glass,balloon]`: plays each boss for a whole jar and lists its sounds, as phase 1 / phase 2 / defeat. `full=1` gives the times. No `boss=` runs all of them (about 2 minutes). Read it after any change: nothing too often, nothing silent, no arrival twice.
- `node tools/sounds/lev.js new new.json`: renders and measures every sound. `lev.js old old.json <another boss-snd.js>` measures another version, `cmp.js old.json new.json` compares them.
- `node tools/sounds/wav.js <folder> [name pattern]`: WAVs, 44.1 kHz, dry, peak at -3 dB.
- `node tools/sounds/load.js <folder>`: the loading screen's sound (`load-snd.js`) as WAVs, upright, sideways and the still one.

## The Music page of the wiki

https://claude.ai/artifact/Whc84Z15PmWNRpK5Ec2LRm#music (`/musicdesk`; `#music-fog` opens a boss). Since 2 Jan 2027 it holds what were two pages, "Overripe music desk" and "Overripe boss sounds". Code: `tools/synergy/page/music.js` and `music.css`. Data, in `tools/synergy/page/music`, loaded only when the page is opened:

- `voices.js` (`VO`): the 44 bosses, each with its clip and its sounds. A new boss or move goes here, with the sound it plays or 0
- `songs.js` (`SG`): key, BPM, feel and plugins for each boss's song. Every plugin named is on the user's own list: never name one that is not without asking
- `recipes.js`: how each sound is built, made by the steps below
- `clips.js` (`CL` the 63 clips, `PT` the crate's parts, `FR` the fruit, `SL` the other sounds), `synth.js` (the game's synth and its sounds outside `boss-snd.js`), `p/` the pictures
- `boss-snd.js` is the game's own file from the root, published to `music/boss-snd.js`
- **`music/v/`, the clips (180 MB), are only on the page** (and on the old music desk), never in git. Never remove one, and never publish with mode `replace`

Ticks are kept in the user's browser (`omd.done` songs, `omd.vox` sounds, `ovbs` flags), by clip id, sound key and sound name: never rename one.

After a change to `boss-snd.js`, with `W` an empty work folder:

1. `node tools/sounds/trace.js $W/tr.json` (what each sound is made of), `node tools/sounds/page/gen.js $W` (the settings in words), `node tools/sounds/page/build.js $W`
2. `node tools/sounds/wav.js $W/wav . <the pairs in $W/own.json, as id=boss.id,...>`, `python3 tools/sounds/page/band.py $W/wav $W/fr.json`, then `build.js` again. `names.js $W/wav <folder>` gives the WAVs the page's names
3. Update the wiki page with `music/recipes.js` and `music/boss-snd.js`
