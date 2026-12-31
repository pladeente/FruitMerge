---
description: Pick up exactly where the last session left off (latest branch merged in, the Now block, the standard, the queue)
argument-hint: "[optional focus, e.g. 'orchard list']"
allowed-tools: Bash(grep:*), Bash(sed:*), Bash(git fetch:*), Bash(git branch:*), Bash(git log:*), Bash(git status:*), Bash(git rev-parse:*), Bash(git merge:*), Bash(git merge-base:*), Bash(git push:*), mcp__claude-code-remote__set_session_title, mcp__claude-code-remote__get_session
---
## State gathered for you

- This session's branch: !`git rev-parse --abbrev-ref HEAD`
- Fetch and main: !`git fetch -q origin 2>&1 | tail -2; git log --oneline -1 origin/main`
- Newest session branches (newest first): !`git branch -r --sort=-committerdate --format='%(refname:short) | %(committerdate:relative) | %(subject)' | grep -E 'origin/(ccr-|claude/)' | head -6`
- Session branches with commits main lacks (any of these may hold unmerged work, WIP included): !`git branch -r --no-merged origin/main --sort=-committerdate --format='%(refname:short) | %(committerdate:relative) | %(subject)' | grep -E 'origin/(ccr-|claude/)' | head -8`
- Commands in the project: !`grep -H -m1 '^description:' .claude/commands/*.md | sed -e 's|.*/|/|' -e 's|\.md:description:|:|'`
- Uncommitted here: !`git status --short | head -5`

## Your job

You are continuing the user's work from an earlier context window. Be on the same page as that window, at the same standard, with no re-explaining.

1. **Bring in the latest work.** Check every branch in the "commits main lacks" list (read its last commits and its "Now"; a WIP commit is unmerged work, as on 10 Dec when a Quokka engine sat on another branch and was missed). Skip branches whose commits start "Boss:": each is another window building one boss (`/boss`), released on its own. Take the newest session branch (`origin/ccr-*` or `origin/claude/*`) above that has commits `origin/main` lacks (skip this session's own branch). Merge it into this session's branch: `git merge --no-edit origin/<that branch>` (a fast-forward when this branch is still at main). If the two newest such branches each have commits the other lacks, do not merge: ask the user which one is current, naming both with their last commit.
2. **Read the handover.** `CLAUDE.md` is already in your context: do not read it again. For the task, open only the topic file its "Where things are documented" table names (`ARCH.md`, `RULES.md`, `ART.md`, `BOSSES.md`, `DESIGN.md`), and only the part needed: grep for it. For any art (sprites, scenes, icons, portraits, profile pictures), read `ART.md` "Sprite checklist" and "Animation standard" in full instead.
3. **Update "Now".** Change its branch line to this session's branch, commit ("CLAUDE.md: pick up on <branch>") and push this branch (`git push -u origin <branch>`).
4. **Name this window.** Call `set_session_title` (session id from `get_session` with no argument) with today's date and what this window covers, e.g. `8 Dec: step 9 balance (Slingshot, Rare upgrade)`.
5. **List the commands first (the user, 31 Dec): the very top of your first message after `/pickup`** is every command in the project, one line each, `/name`: what it does in a few plain words, taken from the "Commands in the project" list above (never from memory). It does not count towards the brief's 10 lines.
6. **Brief the user in at most 10 lines, before any other work:** the branch you merged and its version, what waits on the user, the top open line of "To do next" in `CLAUDE.md` and exactly how you will start it (one task a window). Then stop and wait for the user's go.
7. **On the user's go, start the top open line of "To do next"** (or the focus in `$ARGUMENTS` if given). New items go list first (name, what it does, its scene) and wait for the user's go; everything else, just do it. Hold the standard in START HERE points 4 and 5.
8. **The moment the task is done, cross it off:** tick its line in "To do next" (`[x]`, date, version), in the same commit as the work, and push straight away. Add any new ask of the user's to the list the same way.
9. **Before this window fills up**, update "To do next" and "Now" (waiting, pinned, next; finished work leaves it, keep `CLAUDE.md` under about 20 KB), commit and push, and tell the user to start the next window with `/pickup`.
