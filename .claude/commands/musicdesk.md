---
description: Open the Overripe music desk (a clip, timings and sound list for every boss, crate and screen, and tick lists for the music and the boss voices), or change it
argument-hint: "[a boss, a question or what to change] (empty: just the link)"
---
## State gathered for you

- Branch: !`git rev-parse --abbrev-ref HEAD`
- Desk last changed in the repo: !`git log -1 --format='%h %cs' -- tools/music-desk`

## Your job

Focus: $ARGUMENTS

The page is **Overripe music desk**, https://claude.ai/artifact/KAdAWmCKcevXJMumnjS486 (`931c7a07-9e82-479e-8cb4-3f45bb59fbaf`), private to the user.

1. **Give the user the link straight away**, in one line. With no focus, stop there.
2. **A question about a boss or a timing:** each clip is one entry of `CL` in `tools/music-desk/data.js` (`id`, `n` name, `dur` seconds, `marks` the phases, `cues` what happens when). Grep the id, never print the file whole. Check a rule in the code before you say it.
3. **The boss voices:** the tab "Boss voices" lists the 44 bosses in the game (`VC` in `index.html`) with every sound each needs, one tick a sound (`VO` in `voices.js`: Arrives, Phase 2, Beaten, Voice, Setting, its moves). A new boss needs a line in both and a picture `p/<id>.jpg`; a boss that gets a new move needs it added to `VO`. All ticks are kept in the user's browser (`omd.done` music, `omd.vox` voices): you can not read them, so ask which are done.
4. **A change to the page:** edit the copy in `tools/music-desk`, test it upright, sideways and on a PC, then update the same page (never a second one) with only the files that changed, and commit. If the page is newer than the copy (`list_files` gives each file's sha256), bring the page's file in first.
5. **It does not open, or a clip does not load:** `tools/music-desk/README.md` says when a downloaded copy plays and what is only on the page.

The songs themselves and what is still to make: task 9 in `CLAUDE.md`.
