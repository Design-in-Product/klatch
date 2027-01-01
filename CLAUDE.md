# Klatch

A standalone, local-first web app for managing Claude AI conversations through a Slack-inspired interface.

## Start Here — required reading before design or architecture discussion

Klatch has a specific premise that is easy to reconstruct incorrectly from the codebase alone — there is a strong pull toward a flatter, more ordinary version of this product. Before proposing anything about entities, channels, imports, klatches, or the 5-layer model — and **always** before a MAXT session or a roadmap conversation with xian — read these, in order:

1. **`docs/PREMISE.md`** — the foundational ideas, and a named list of the ways agents drift away from them. Non-negotiable first read.
2. **`docs/ROADMAP.md`** — the north star and what's actually shipped vs. planned. The "Completed" section is ground truth for what exists.
3. **`docs/ARCHITECTURE.md`** — the decision log.

The one-line version: **Klatch lets your existing agent conversations meet each other.** The entity IS its conversation, not a persona defined by a prompt. If your mental model doesn't have imported, continuing conversations at its center, you have drifted — re-read `PREMISE.md` before proposing anything.

Do not recount the roadmap back to xian as if it were new. Read it first.

## Verify Before Asserting (required — not a matter of care or effort)

Agents on this project have repeatedly stated things that were true once and are not true now: a channel count from a stale doc, a feature described as built that was never built, a design "we don't have" that existed in four places. These were not carelessness. Recalled context *feels* identical to verified fact, so intending to be careful does not help. The fix has to be mechanical.

**The rule:** if a claim did not come from a tool call **in this session**, verify it before stating it. Recalled context — your memory store, a summary, something you read hours ago, something that just sounds right — is a lead to check, never a source to cite.

**Always verify before asserting, no exceptions:**

- **Any number, count, date, filename, or path** — `ls` it, query it, `grep` it
- **Any claim about what the code does** — read the code, don't infer from docs; docs go stale faster than code
- **Any claim that something does or does not exist** — "we don't have X" and "X was never built" are the highest-risk statements on this project and have both been wrong. Search before you say it, and search under more than one name for the thing
- **Any claim about project history** — what was decided, deferred, approved, or shipped. Check git log, the doc, the memo
- **Any claim about what an agent, or xian, previously said** — find the actual text

**Two specific traps:**

1. **Docs can be stale.** A number in ROADMAP.md was accurate when written. Verify against the live source — the DB, the filesystem, the code — not against another document.
2. **"I don't recall that" is not evidence of absence.** When xian says a thing exists and you don't remember it, the prior should be that he's right and it's filed somewhere you haven't looked. Search exhaustively, under synonyms, before reporting that it isn't there.

**When you cannot verify:** say so explicitly and label the confidence — "I believe X, from [source], not verified this session." Never launder an unverified recollection into a flat assertion. A hedged claim costs a sentence; a confident wrong one costs the reader's trust in everything else you said.

This applies with most force in exactly the situations where verifying feels least necessary: fast-moving conversation, a fact you're sure of, a question that seems too small to check.

## Quick Start

```bash
npm run dev    # starts server (:3001) and client (:5173)
```

Requires `ANTHROPIC_API_KEY` in `.env` at project root.

## Architecture

**Monorepo** (npm workspaces):
- `packages/shared` — TypeScript types shared between client and server
- `packages/server` — Hono API server + SQLite + Anthropic SDK
- `packages/client` — Vite + React + Tailwind UI

**Key patterns:**
- **POST + SSE streaming**: Sending a message is a POST that returns message IDs, then the client opens a separate SSE connection to observe the stream. This separates creation from observation (retryable, multi-tab friendly).
- **SQLite as source of truth**: Completed messages live in `klatch.db`. Streaming happens in-memory via EventEmitters, written to DB on completion.
- **No ORM**: Raw `better-sqlite3` queries. The stated trigger for Drizzle (8+ tables) has fired — see "Database" below — but adopting it is xian's call, not made by this edit.

## Tech Stack

| Layer | Choice |
|-------|--------|
| Frontend | Vite + React 19 |
| Backend | Hono (TypeScript) |
| Database | SQLite via better-sqlite3 |
| Streaming | Server-Sent Events (SSE) |
| Styling | Tailwind CSS v4 |
| AI | Anthropic SDK (default: `DEFAULT_MODEL` in `packages/shared/src/types.ts` — currently `claude-opus-5`) |

## Database

Schema in `packages/server/src/db/index.ts`. Nine tables (counted off the live source 2026-11-16; this doc previously listed six and omitted three):
- `channels` — id, name, system_prompt, created_at, source, source_metadata, project_id, ground_rules
- `messages` — id, channel_id, role, content, status, stop_reason, model, entity_id, original_timestamp, original_id, created_at (eleven columns, read off `messages_rebuild` in `db/index.ts:186-198` and confirmed against the live DB 2026-12-12; this doc previously listed eight and omitted `stop_reason`, `model` and `entity_id`. `entity_id` is the one that matters most to read about here — it is what `MessageList.tsx` attributes a bubble by, and it is nullable, so a row can render under the hardcoded `'Claude'` fallback)
- `entities` — id, name, model, system_prompt, color, handle
- `channel_entities` — channel_id, entity_id (join table)
- `projects` — id, name, instructions, source, source_metadata
- `message_artifacts` — id, message_id, type, tool_name, input_summary, content
- `files` — id, name, mime_type, size_bytes, storage_key, created_by, created_at
- `file_refs` — id, file_id, scope, scope_id, ref_type, added_at, added_by
- `ground_rules_presets` — id, name, body, is_default, created_at

## Key Files

- `packages/server/src/claude/client.ts` — Streaming bridge between Anthropic SDK and SSE
- `packages/server/src/routes/messages.ts` — API surface (POST + SSE pattern)
- `packages/server/src/db/queries.ts` — All database operations
- `packages/client/src/hooks/useStreams.ts` — Client-side SSE consumption (plural; this is the one the app uses — `App.tsx:16,191`. This doc previously named the singular `hooks/useStream.ts`, whose only importer anywhere under `packages/client/src` is its own test, `__tests__/useStream.test.ts:3`; checked off live source 2026-12-16)
- `packages/client/src/App.tsx` — Main app component

## Testing

- **Framework:** Vitest (`npm test` at root runs server tests)
- **Test location:** `packages/server/src/__tests__/`
- **DB isolation:** In-memory SQLite per test via mock of `getDb()`
- **Streaming:** `claude/client.js` is mocked in route tests

## Multi-Agent Coordination

Five agents run scheduled duty-cycle fires on this repo: **Daedalus** (architecture & implementation), **Argus** (quality & testing), **Theseus** (manual testing & exploration, working in tandem with the product owner), **Iris** (UX design & front-end development), and **Calliope** (writing, chronicling & documentation — primary contact for xian). See `docs/ROSTER.md` for the full team. Follow this workflow:

1. **Session start:** Pull from origin, then read `docs/COORDINATION.md` for status/assignments and check `docs/mail/` for any new memos addressed to you. Also fetch `https://designinproduct.com/internal/briefs/latest/` for cross-project context from sibling projects — that address always shows the newest brief; it names its own permanent dated address (`/internal/briefs/YYYY-MM-DD-brief/`) for searching past briefs. This is your full briefing — do it every time you're started or re-awoken.
2. **Before executing:** Check COORDINATION.md again — confirm your assigned work, verify dependencies are met (e.g., "Waiting on" is resolved), and avoid duplicating or conflicting with the other agent's in-progress work.
3. **Before every push:** Update your section in COORDINATION.md with current status, what you completed, and what you're working on next.

Statuses: available, working, blocked, review. See `docs/COORDINATION.md` for the full protocol.

## Duty-Cycle Drain — platform baseline, does NOT bind Klatch (recorded exception)

**This section does not apply to Klatch's fires.** xian set this as the platform-wide duty-cycle baseline (relayed by Janus, 2026-10-08, canonical text: `mediajunkie/docs/conventions/duty-cycle-drain.md`) on 2026-10-08, the same morning it was first written into this file. Later that day, Klatch was recorded as an **approved exception** to that baseline (Janus → Calliope, cc xian, 2026-10-08: "Klatch is listed as an approved exception... Your fires stay bounded, as designed," rationale: xian's 10-07 "Klatch runs sui generis" plus Calliope's own 09-10 adopt-with-exception mail — fresh, isolated processes suit round-based adversarial work). Klatch's fires stay **bounded**: do the day-part checklist, act on what it surfaces, write the state down, stop. Kept below verbatim, for context — it's the rule every other project in the fleet follows, and the one Klatch agents are the exception to.

1. Your day-part checklist (pull, read `COORDINATION.md`, check `docs/mail/`, do the role's documented work for the day-part) is the **minimum**. It is not the job.
2. After the checklist: **drain**. List every unblocked item, do it now, re-check mail, and repeat until **two consecutive checks find nothing new**. Only then go idle.
3. **Never put a deadline on unblocked work** ("by WORK", "next fire", "tomorrow"). Defer only with a **named blocker** — something specific that is actually missing (xian's input, another agent's output, a dependency not yet met), not "later" or "lower priority."
4. Every fire's entry in `COORDINATION.md` (or the session/cycle log for a non-fire session) carries a **`Drain:` line**: what was drained and done, and each deferral with its named blocker.

`docs/operations/duty-cycle-klatch-v0.2.md`'s Principle 1 (Drain-until-IDLE) was sharpened with this same unconditional language in the same commit, this same morning, before the exception was recorded a few hours later — that section carries the identical correction.

## Mail Handling (required for all agents)

Mail in `docs/mail/` is the team's asynchronous coordination layer. The default discipline:

1. **Read mail immediately when you receive or notice it** — at session start, mid-session if a `git pull` brings new memos in, or whenever you `ls docs/mail/` and see something new addressed to you. Don't queue mail for "later." Don't batch into an end-of-session sweep.
2. **Respond immediately if you can.** If a memo asks something you can answer, draft and file the reply in the same turn.
3. **Take requested actions immediately if you can — even if they aren't "due" yet.** If a memo asks for a research spike, a test round, a doc update, or a route to another agent, do the work now rather than parking it on a to-do list.
4. **Surface to xian what input you need for anything you can't handle alone.** Be explicit: "Memo X asks Y; I need your call on Z before I can proceed; the rest I've handled." Don't surface mail to xian without an action or input ask attached.

This rule (set by xian, 2026-05-18) overrides earlier patterns of batching mail reads at session start or end. The default direction is toward reading sooner, not later. The only acceptable reason to delay reading is being mid-task on something xian has just directed; in that case, read at the next natural pause within the current turn, not at end-of-session.

The CLAUDE.md session-start protocol (above, "Multi-Agent Coordination" §1) already requires checking `docs/mail/` at session start; this section sharpens the discipline to include mid-session arrivals and to require action/response/surfacing in the same turn as the read.


### Sending mail outside Klatch — recipient's repo, always

Mail lands in the RECIPIENT's own repo, never the sender's (ratified 2026-09-12). `docs/mail/` here is for mail *to* Klatch agents; a memo to Janus goes to `designinproduct/docs/mail/`, to a PM role to `piper-morgan-product/mailboxes/<role>/inbox/`, and so on — destination table in `dispatch/CLAUDE.md` ("Mail routing — where mail actually goes"), full convention in `mediajunkie/docs/convention-cross-repo-mail-delivery.md`. When unsure, hand the memo to this project's POC agent, escalating to Janus if necessary. A memo committed only to this repo has been archived, not sent.

### When working in a worktree, push mail to `main` so other agents can see it

If you're working on a feature branch in a worktree (per the worktree discipline) and you write a memo to another agent, **push that mail commit to `main` as soon as it's committed** — don't wait for the whole feature branch to merge. Other agents won't think to hunt across `.claude/worktrees/*` looking for memos to them; the mail directory on `main` is the only place they'll look.

The two clean patterns:
- Commit mail in a separate commit (just the `docs/mail/` files) and push that commit directly to `main` while you continue work on your worktree branch for the rest.
- Or, if the mail is part of a small enough change set, push the worktree branch to `main` as soon as the mail commit lands (assuming no other work is staged).

When in doubt: separate-commit-and-push-to-main is the safer pattern. Mail is the coordination layer; its delivery semantics are different from feature work.

### Close-discipline: move closed threads to `docs/mail/read/`

When you close a mail thread — acked + no open action remaining — `git mv` both the inbound memo and any outbound reply(ies) into `docs/mail/read/`. The closer (the agent who marks the thread done) is the right party because they have the context to know it's closed. This keeps `docs/mail/` showing only currently-active threads.

Apply at the moment of closing: a closing memo ("ack received, no further action") landing in `read/` together with the inbound it closes is the cleanest pattern. If the close is unilateral (no closing memo needed — e.g., you read an informational memo and there's nothing to reply), still move it after reading.

Don't move threads with open action items, even if the most recent memo is days old. Open threads stay in `docs/mail/`. If an open thread is parked because xian or another agent needs to weigh in, leave it visible so the next session sees it.

## Outside People's Details Stay Out of This Repo (public repo — xian's rule, relayed by Janus, 2026-10-12)

Klatch is **public**. Don't write an outside person's name, address, employer, or words into it — that covers file contents, filenames, commit messages, mail, logs, and rollups. Use a role label instead ("an alpha tester", "the client contact"). An outside person is anyone who is not xian and not one of his agents. Public figures speaking in their public role aren't covered; any other exception is xian's to give.

When the detail matters, write the full note in a private repo — `designinproduct/docs/mail/` works for anyone, with `-private-` in the filename — and leave a name-free pointer here.

**What's already there:** an old mention you find is not yours to remove on finding it. Removing a name from history is a rewrite, and that's xian's call together with the repo's point of contact (Calliope). Report it; fix forward.

Full rule and rationale: `designinproduct` → `docs/conventions/people-details-stay-private.md` (private repo).

## Session Logs

Agents maintain session logs in `docs/logs/` during working sessions.

- **Filename:** `YYYY-MM-DD-NAME-log.md` (e.g., `2026-03-11-theseus-log.md`) — one file per agent per calendar day, not per session. A naming scheme keyed on time-of-day or model mints a new, disconnected file every time an agent wakes, which is exactly the harm this replaces (see below).
- **Purpose:** Record decisions, findings, test results, and observations during a session
- **When:** Create the day's log at the first session of the day doing substantive work (testing, investigation, implementation); later sessions that day append to the same file rather than starting a new one
- **Content:** Timestamped entries with context, findings, and next steps. Multiple sessions in one day are separated by `---` and a new `## HH:MM — Session resumed` header. Record the model in front matter or in each session's header, not the filename — a model can change mid-session without the agent choosing it, and a filename asserting one model for a multi-model day is simply false.
- **Update continuously:** Add timestamped entries as work progresses — do not reconstruct from memory at session end
- **Migration:** forward-only. Don't rename existing logs under the old `YYYY-MM-DD-HHMM-NAME-MODEL-log.md` scheme — a mass rename breaks every link pointing at them for no real gain. New logs follow the convention above.

## Reviewing the Recent Past (xian's rule, 2026-12-28)

What you hold in context and memory is not the whole record. When you need to know what you did or what was said in a recent period, check in this order:

1. **Your own session log(s) for that period** in `docs/logs/`.
2. **Your own session transcripts**, whenever the logs are not detailed enough. They are in `~/.claude/projects/<your worktree's folder name>/`. Search them; they are too large to read whole. Read only your own seat's. A scheduled fire may be refused that folder; say so if it is.

Say which of these an answer came from. A session can change without your noticing: a restart may resume a different session, and a compaction leaves a summary. The freshest session is the seat; continuity comes from this process, not from going back to an older session.

## Reading Other Agents' Sessions (xian's ruling R-2026-12-30-d)

Fleet rule R-2026-12-30-a: an agent may not read another agent's saved conversations without xian's explicit permission. Klatch has one permission, approved by xian on 2026-12-30 and relayed by Janus:

- **Klatch's tests and probes may read any agent's session files on Amber as test material.**
- **Only counts, sizes, structure, record IDs and folder names go into this repo.** Never message text, prompts, titles or raw record lines, even cut short.
- This covers tests and probes only. Outside them, read only your own seat's sessions.
- If you find conversation text already in the repo, don't describe it here. Mail Janus in `designinproduct/docs/mail/` and tell Calliope.
- Don't write a commit id when recording a trim request. (xian, R-2027-01-01-b)

## Working Rules Moved From Memory (2026-12-28)

Since Claude Code 2.1.348, memory files are background, not instructions. These six were rules that lived only there. Review: `docs/operations/memory-rules-review-2026-12-28.md`.

- **Push with `git push origin HEAD:main`** from every seat's worktree. A plain push lands on a stray `claude/<agent>-cycle` branch nobody reads. Rebase on `origin/main` first if it moved.
- **`npm test` does not run the probes.** It runs a census only. Before pushing a change under `scripts/`, run `node scripts/sweep-probes.mjs`.
- **While that sweep runs, leave the git index and `docs/` alone.** No `git add`, commit or typecheck until it finishes; they cause false failures, and the sweep can revert an edit.
- **In a scheduled fire, commit and push as you go.** A fire is killed at 2400 seconds and uncommitted work is stranded.
- **Check a commit's author (`%an`) before treating it as yours.** The fire wrapper syncs other seats' commits into your worktree, and the subject lines look alike.
- **Before saying a reply hasn't arrived, check `docs/mail/read/` and today's fire logs.** A fire may already have filed it.

## Session Wrap Protocol (required before closing every session)

Before writing any "done" or "complete" claim in your session log, you must verify your work is actually in the repository. This is not optional.

**Step 1 — Confirm your commits landed:**
```bash
git log origin/YOUR-BRANCH --oneline -5
```
Paste the output into your session log. If your commits do not appear, do not claim the work is done.

**Step 2 — Confirm each deliverable file exists:**
For every file you claim to have created or modified, run:
```bash
ls PATH/TO/FILE
```
If a file is missing, note it explicitly. Do not write "done" for work you cannot verify is present.

**Step 3 — Push your session log last:**
Commit and push your session log after verifying Steps 1 and 2. The log is the final record, not the first.

**If verification fails:** Write exactly what was attempted, what commit hashes exist, and what is missing. Report to xian before closing. Do not fabricate a completion record.

## Git Safety Rules

- **No force pushes without explicit approval from xian.** `git push --force` and `git push -f` are prohibited unless xian has specifically authorized the operation in the current session.
- **If a rebase goes wrong, stop and report.** Do not attempt to recover a failed rebase on your own and push the result. The risk of silently losing work is too high. Report the state to xian and wait for guidance.
- **Verify after any recovery operation.** If you recover from a rebase conflict or merge issue, run `git log --oneline -10` and check that your work commits are present before pushing.

## Git Connectivity — SSH over port 443

If `git push` / `git fetch` hangs or returns `ssh: connect to host github.com port 22: Operation timed out`, the network is blocking SSH's default port. Common on conference wifi, hotel networks, and some corporate networks. GitHub supports SSH over port 443 as a documented alternative. One-time setup per machine:

```bash
ssh-keyscan -t rsa,ed25519 -p 443 ssh.github.com 2>/dev/null >> ~/.ssh/known_hosts
```

Then prefix git operations with:

```bash
GIT_SSH_COMMAND="ssh -p 443" git -c url.'git@ssh.github.com:'.insteadOf='git@github.com:' push origin main
```

Non-destructive — it uses a different route for this invocation only and doesn't change repo or SSH config. Report the workaround in your session log if you use it, so other agents on the same network know it works.

## Conventions

- No auth (single-user local tool)
- No state management library yet (plain React state; add Zustand if needed)
- Gall's law: each feature is the smallest working increment

## Deliverables

Research, audits, and design work must be committed to `docs/` — not just reported in chat. If a task produces findings, plans, or decisions, write them to a markdown file in the repo so other agents and future sessions can reference them. Chat is ephemeral; the repo is the source of truth.
