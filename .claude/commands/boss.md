---
description: Build one Duet boss in its own window, safe to run beside other windows (starts from main, touches shared files only at release)
argument-hint: "<boss name, e.g. slime mould>"
allowed-tools: Bash(git fetch:*), Bash(git branch:*), Bash(git log:*), Bash(git status:*), Bash(git rev-parse:*), Bash(git merge:*), Bash(git push:*), Bash(git archive:*), Bash(git show:*), mcp__claude-code-remote__set_session_title, mcp__claude-code-remote__get_session
---
## State gathered for you

- This session's branch: !`git rev-parse --abbrev-ref HEAD`
- Fetch and main: !`git fetch -q origin 2>&1 | tail -2; git log --oneline -1 origin/main`
- Boss branches in other windows (a commit starting "Boss:"): !`for b in $(git branch -r --no-merged origin/main --format='%(refname:short)' | grep -E 'origin/(ccr-|claude/)'); do git log origin/main..$b --format="$b | %cr | %s" --grep='^Boss:' -3; done`

## Your job

Build this boss and nothing else: **$ARGUMENTS**. Other windows may be building other bosses at the same time. If no boss is named, ask which. `/pickup` rules about merging the newest branch do not apply here.

1. **Start from main only.** `git merge --ff-only origin/main`. Never merge another session's branch (item buffs, art, another boss): it would tie this boss's release to unfinished work.
2. **Claim it.** If a branch above already has "Boss: <this boss>", stop and tell the user. Otherwise `git commit --allow-empty -m "Boss: <name>, started"` and push. Every commit here starts with "Boss: <name>". Name the window (`set_session_title`), e.g. `Boss: Slime Mould`.
3. **Read the art without committing it** (main must not hold unreleased art). Into the scratchpad: `git archive origin/claude/awesome-heisenberg-64yxr6 art/bosses art/maps | tar -x -C <scratchpad>/duet`, and the 12x12 boss icons from `art/icons` on `origin/claude/overripe-art-pack`. The spec is `art/bosses/README.md` (its numbered section), then the boss's own notes, scene and viewer, and `art/maps/MAPS-NOTES.md`. The Maestro's music code is `art/bosses/maestro-music.js` on the first branch. The user writes one song a boss, played straight through both phases (only The Maestro has a faster phase 2 file): the music player is built later, so do not make music here.
4. **Read** `ART.md` "Sprite checklist" and "Animation standard" in full, `BOSSES.md` for how a finished boss is wired in, and grep `ARCH.md` for the rest.
5. **List the mechanics** in plain words with numbers (rule, growth, countdown, phase 2, how it ends, what makes it unlike the other bosses, anything that looks unfair or unclear). Then stop and wait for the user's go.
6. **Build it** to the standard in `CLAUDE.md`: rule in both phases, scene, arena, icon, map, sounds, the Almanac entry. Add its lines next to the other bosses', never reformat or move existing lines, so other windows merge cleanly.
7. **Do not touch (the release window does it):** the version, the `LOG`, `sw.js` `CACHE`, `CLAUDE.md`. Every window would change the same lines. Keep handover notes in `docs/boss-wip/<boss>.md` on this branch and push often.
8. **Test** both phases on a boss jar, with a big build, at phone size and 360 px, no page errors, under about 5 ms a frame. Show the user screenshots.
9. **When it is done, it waits.** All the bosses go to main together (the user, 23 Dec). Push the branch with a last commit "Boss: <name>, done", keep its notes in `docs/boss-wip/<boss>.md` (what changed where, its numbers, anything to check), and tell the user it is ready. Do not merge to main.
10. **The release, in one window at the end, when the user says so:** `git fetch`, start from main, merge each branch whose last commit says "done" one at a time, keep every boss when lines clash, test every new boss after each merge, then one version, one `LOG` entry, the `CACHE` bump, `BOSSES.md`, the ticks in `CLAUDE.md`, delete `docs/boss-wip`, and push to main.
