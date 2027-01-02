---
description: Open the Music page of the Overripe wiki (for every boss a clip, a song with key, BPM and plugins, and its sounds with settings and ticks, then crates, menus and merges), or change it
argument-hint: "[a boss, a question or what to change] (empty: just the link)"
---
## State gathered for you

- Branch: !`git rev-parse --abbrev-ref HEAD`
- Music page last changed in the repo: !`git log -1 --format='%h %cs' -- tools/synergy/page/music tools/synergy/page/music.js`

## Your job

Focus: $ARGUMENTS

The page is **Music in the Overripe wiki**, https://claude.ai/artifact/Whc84Z15PmWNRpK5Ec2LRm#music (`f0846a9e-b834-40ac-bac0-d952d5d26cc0`), private to the user. A boss has its own address: `#music-fog`.

1. **Give the user the link straight away**, in one line. With no focus, stop there.
2. **A question about a boss, a timing, a song or a sound:** the files and what each holds are in `tools/sounds/README.md` "The Music page of the wiki". Grep the boss's id, never print a file whole. Check a rule in the code before you say it.
3. **A new boss or a new move:** a line in `voices.js`, a song in `songs.js` (plugins from the user's own list only), a picture `p/<id>.jpg`, then the recipes.
4. **A change to the page:** edit `tools/synergy/page`, test it upright, sideways and on a PC, then update the same page (never a second one) with only the files that changed, and commit. If the page is newer than the copy (`list_files` gives each file's sha256), bring the page's file in first. Never remove `music/v/`: the clips are not in the repo.
5. The ticks are kept in the user's browser: you can not read them, so ask which are done.

The songs themselves and what is still to make: "Music and sounds" in `CLAUDE.md`. The two old pages (Overripe music desk, Overripe boss sounds) only point here now.
