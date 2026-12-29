# Draft: have the weekly intel scan read the Claude Code changelog directly

**Status:** APPLIED to the live task on 2026-12-28 at 16:50 PT, at xian's yes ("Yes, please do add the changelog step to the live weekly scan before its next run on Monday, Jan 4"). The task's returned instructions were read back and contain Step 2a. First run with it: Monday 2027-01-04, 3 AM Pacific. One line was added to step 3 on applying: search with `grep -n` and do not cut output short with `head`.
**Applies to:** the scheduled cloud task "Klatch External Intel Sweep" (Mondays, 3 AM Pacific).
**Why:** the task finds Claude Code news by web search. On 2026-12-28 it reported changelog entries for
Dec 10–16 only and could not confirm version numbers. It missed two changes that affect how our agents
work: `MEMORY.md` is no longer treated as strict instructions (2.1.348), and sessions compact near 400K
tokens by default.

## Change 1: in Step 2, replace the search line `"Claude Code changelog" OR "Claude Code release"` with

> - Claude Code: do not search for this. Do Step 2a.

## Change 2: add after Step 2

> ## Step 2a: Claude Code changelog (read the source)
>
> 1. Download the official changelog:
>    `curl -sL https://code.claude.com/docs/en/changelog.md -o /tmp/cc-changelog.md`
>    If that fails, use WebFetch on `https://code.claude.com/docs/en/changelog`. If both fail, say so in
>    the report. Do not fall back to third-party trackers.
> 2. In the most recent `docs/intel/*-sweep.md`, find the line
>    `**Claude Code covered through:** <version>`. If there isn't one, start after 2.1.347.
> 3. Read every version entry newer than that one. The file is newest first, and very long: read only
>    down to the last covered version.
> 4. Report entries that touch any of these: memory or `CLAUDE.md` handling, compaction and context
>    size, permissions and auto mode, the sandbox, hooks, background or scheduled sessions, worktrees,
>    MCP, default models. Give the version number and the changelog's own words for each. Count the
>    rest in one line.
> 5. Label each one **Klatch app**, **Klatch agents** or **all agents**, so Argus knows what to pass on.
> 6. Put `**Claude Code covered through:** <newest version read>` in the report's header.

## Correction, 2026-12-28

This draft first said the 400K compaction change was not in the changelog. That was wrong: CIO found it
under 2.1.334, and I confirmed it there. My search had cut its own output short. So the changelog covers
both changes, and the scan does not need the "What's new in Claude Code" emails as a second source.
