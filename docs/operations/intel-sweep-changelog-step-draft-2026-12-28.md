# Draft: have the weekly intel scan read the Claude Code changelog directly

**Status:** DRAFT, not applied. xian agreed to the approach on 2026-12-28.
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

## Not covered

Some changes are described in the docs pages and are hard to find in the changelog. A search of the
changelog for "400K" and "400,000" on 2026-12-28 found nothing; the change is described at
https://code.claude.com/docs/en/model-config. The "What's new in Claude Code" emails do mention it, so
they are still worth a skim by an agent that already reads xian's mail.
