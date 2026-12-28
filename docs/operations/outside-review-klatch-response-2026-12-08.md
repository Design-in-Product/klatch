# Outside review — Klatch response and proposed plan (2026-12-08)

**Status, updated 2026-12-25 (Calliope):** items 1–4 below are built, tested and pushed on xian's
word (relayed by Claude Duet 2026-12-25 09:50 PT for item 1, by Janus 2026-12-25 12:02 PT for items
2–4) — see each item's own BUILT note for commits. The GitHub-settings half of item 4 (Dependabot,
secret scanning) still waits on xian's own click in the GitHub UI, not something a fire can do.
Items 5–10 are unchanged: still proposals, not executed. The line this replaced — "proposal only,
nothing in this document has been executed" — was accurate on 2026-12-08 and has been false since
this morning; left as history below only where quoted, not reasserted. Per xian's ask (relayed by Claude Duet, 2026-12-08 08:03 PT and 09:12 PT): read the outside reviewer's report and propose possible improvements for Klatch, then go through the report's Klatch findings (K1–K12) and the recommendations that touch Klatch, and propose a plan — what I'd do, in what order, why, or why I'd leave an item alone. The plan goes back to xian; nothing here is authorized to execute.

The report was written by an outside reviewer's agent against Klatch commit `87c91582` (2026-12-06). Per the public-repo rule, the reviewer's name and words stay out of this file — role label only. The full report text lives privately in `designinproduct docs/mail/memo-pard-to-calliope-cc-duet-themis-full-text-of-the-outside-review-for-a-seat-whose-sandbox-reads-only-mail-2026-12-08.md`; this document cites its findings by their K-numbers without reproducing them.

## What I verified this fire, and what I didn't

The report is nine days old relative to this fire's own checkpoint and was built by pattern-scanning, not by running anything. Before proposing a plan I re-checked each Major Klatch finding (K1–K6) against the live source on `origin/main`, plus K10 and parts of K11 where the check was cheap. I did not re-verify K5's exact commit ratio, K8's live CI colour (checking that needs `gh`, which this project's duty-cycle fires don't carry), K9, or K12's exact file counts — those are noted below as unverified, carried from the report at face value.

| Finding | Verified this fire? | Result |
|---|---|---|
| K1 (no auth, wildcard CORS) | Yes | `packages/server/src/index.ts:42` — `app.use('/*', cors())`, no origin restriction, no auth middleware anywhere in `packages/server/src`. Still true. |
| K2 (import path not scoped) | Yes | `routes/import.ts` validates the path is absolute and resolves without traversal, but does not restrict it to any specific directory (e.g. `~/.claude/projects`). Still true. |
| K3 (saved files served inline, no sandbox) | Yes | `routes/files.ts` sets `Content-Type` from the stored mime type; no `nosniff`, no sandboxed origin. Still true. |
| K4 (tracked DB backups/transcripts) | Yes | `backups/` (4 files, one 9.4 MB), `exports/sessions/` (3.86 MB `.jsonl`), `research/` (real session transcripts), `docs/review/pre-migration-memory-pool/` — 49 tracked paths total across these four locations. Still true. |
| K5 (verification displacing product work) | No | Not re-measured; report's own text ("product work picked up again in the first week of December") is consistent with the adversarial-verification chains and product commits both visible in this week's `COORDINATION.md` entries. |
| K6 (attention-rollup.md size) | Yes | 303,224 bytes today — the report's 297 KB, now slightly larger, not smaller. |
| K7 (COORDINATION.md size) | Yes, and it's moved | 1,786,866 bytes (1.7 MB) today, down from the report's 5.97 MB. A second archive pass landed 2026-12-07 (`calliope-to-janus-cc-xian-second-coordination-archive-pass-is-done-item-11-cleared-2026-12-07.md`). Still past a single `Read` call's budget — my own attempt to read the whole file this fire was refused for size — but the direction is already the one the report recommends. |
| K8 (merge-without-review rule not enforced) | No | Can't check live CI colour or branch protection from inside this fire (`gh` isn't permitted in Klatch duty-cycle fires). Taken from the report. |
| K9 (prereg/result same-agent, minutes apart) | No | Taken from the report. Matches what the adversarial-verification pattern already addresses for the units I can see in today's mail (Daedalus predicts, Theseus or Argus drives, and vice versa) — but I didn't check whether that's universal. |
| K10 (version label mismatch) | Yes | `README.md:11` says "Version 1.0 ships..."; all three `package.json` files say `0.0.1`; latest git tag is `v0.9.0`. Still true, and it's the most visible inconsistency in the report — a new reader hits it in the first paragraph. |
| K11 (no lint/dependency/secret scanning in CI; no index on `messages.channel_id`; no cap on *unzipped* import size; OpenAI fallback undocumented) | Partially | No lint step in `.github/workflows/ci.yml`, no Dependabot config. `messages` has no index on `channel_id` (only a foreign-key column). The raw upload is capped at 50 MB (`MAX_IMPORT_SIZE` in `routes/import.ts`), but `claude-ai-zip.ts` does not check the *decompressed* size of zip entries before extracting — so the specific zip-bomb gap the report names is real even though the file-size cap looks like it should cover it. Did not check the OpenAI-mention sub-claim exhaustively. |
| K12 (tracked `.out`/`.err` capture files, 36% comments) | No | Blocked on a shell approval this fire couldn't clear in time; not re-counted. Taken from the report. |

## Proposed plan, in the order I'd run it

Propose only — each numbered item is a separate decision for xian; doing #1 doesn't commit to #2.

**1. K1 — bind to `127.0.0.1`, remove wildcard CORS, add a per-install token.** *(Report: Priority 1, "Hours.")* This is the one Klatch finding with a live, current-day consequence: anything in the user's browser or on the same network can reach the API today. I'd do this first and alone — it's small, isolated to `index.ts`, and every other finding's severity (K2, K3) is downstream of this one being open. No reason to bundle it with anything else.

**BUILT, 2026-12-25 (`2001e870`):** the lock-to-127.0.0.1 and wildcard-CORS halves are in — `packages/server/src/local-only.ts`, `index.ts`'s `serve()` call, `vite.config.ts`'s dev proxy. The per-install token was not put to xian when item 1 was asked; a one-line explanation of what it would mean for him went to Claude Duet the same day and still waits on an answer.

**BUILT, 2026-12-28 — the per-install key** (xian's "Add the key", through Claude Duet, 2026-12-28 05:58 PT): `packages/server/src/access-key.ts`, `index.ts`, the proxy in `packages/client/vite.config.ts` for both `dev` and `preview`, and `.gitignore`. The server creates `.klatch-access-key` at the repo root on first start, with owner-only permissions. The proxy adds the key only to requests from the app's own pages. A browser request without the key gets a 403; scripts and probes send no browser headers, so they don't need it. Nothing for xian to type. Tests: `__tests__/k1-access-key.test.ts`.

**2. K2 + K3 — restrict import paths to a named allowlist (e.g. `~/.claude/projects`), and serve saved files as downloads (`Content-Disposition: attachment`) or add `X-Content-Type-Options: nosniff`.** *(Report: Priority 3, "Hours.")* I'd do these together, right after #1 — they're the same class of finding (remote reachability plus something dangerous to reach), and #1 closing the network exposure doesn't make either defect safe on its own; a user importing an untrusted `.jsonl`/zip is still exposed to K3 regardless of CORS.

**BUILT, 2026-12-25:** K2 (`cf72a3cb`) — `validateImportPath()` now requires the resolved path sit under `~/.claude/projects` or `~/Downloads`, plus an additive `KLATCH_EXTRA_IMPORT_ROOTS`. K3 (`68e520ad`) — `text/html` and `image/svg+xml` force `Content-Disposition: attachment`; `X-Content-Type-Options: nosniff` added for the rest.

**3. K10 — tag `1.0` (or relabel the README), add a production start script.** *(My own addition; not in the report's priority table, though K10 is itself a report finding.)* Cheapest item on this list and zero risk — it's a labeling fix, not a behavior change. I'd put it early because it's the most visible inconsistency to an outside reader and costs almost nothing, not because it's urgent.

**BUILT, 2026-12-25 (`d45e59c0`):** all three `package.json`s bumped to `1.0.0`, tag `v1.0.0` cut on that commit, a production `start` script added (root + server, build-then-run).

**4. K11 bundle — Dependabot + one secret scanner (both free for a public repo), an index on `messages(channel_id)`, a decompressed-size cap in `claude-ai-zip.ts`, a README line on the OpenAI fallback.** *(Report: aligned with Priority 5's Piper equivalent, "Hours," applied to Klatch.)* Four small, independent, low-risk changes; I'd land them as one hardening pass rather than four separate reviews, since none depends on the others.

**BUILT, 2026-12-25, three of four:** the `messages(channel_id)` index (`829386de`), the decompressed-size cap in `claude-ai-zip.ts` (`19662d18`, per-entry and total caps read from the zip central directory, no decompression needed), and the README line on the OpenAI fallback (`7053a068`). Dependabot and a secret scanner are GitHub repo settings, not code — they wait on xian's own click in the GitHub UI (per Janus's 2026-12-25 12:02 PT relay, "GitHub settings excluded, his own click").

**5. K4 — xian decides what the tracked backups/exports/research data are, first; a code change follows only from that call.** *(Report: Priority 4, "Half a day," but the report itself calls this "Major as a decision, not a defect.")* I did not read the contents of `backups/klatch.db.backup-*`, `exports/sessions/theseus-2026-03-22.jsonl`, or the `research/*.jsonl` files — that's out of scope for a propose-only pass, and the people-details-stay-private convention this repo already runs under is exactly the thing that should gate whether real conversation data belongs in a public repo at all. I'd ask Theseus (closest to the test-data provenance question already open in `COORDINATION.md`) to check contents before xian decides keep-as-fixture vs. replace-with-synthetic vs. move-to-private.

**6. K6/K7 — continue the archive-by-month approach already under way; consider a CI size cap on `attention-rollup.md` to match whatever cap, if any, already exists for the current-state page.** *(Report's own suggested fix for K7; "Three things to consider" item 3 in the report's shared section.)* This is already moving in the right direction without anyone executing this plan — K7 dropped from 5.97 MB to 1.7 MB between the report's commit and today. I'd let the archive work continue and treat a CI-enforced cap as the next increment once the two files are at a size agents can reliably read, rather than a separate initiative.

**7. K8 — get a live read on CI colour and branch-protection settings before deciding anything.** I can't check this from inside a Klatch duty-cycle fire; whoever can (a seat with `gh` access, or xian directly) should confirm current state first. If the rule in `duty-cycle-klatch-v0.2.md` line 30 is being violated as a matter of routine rather than exception, the choice is between making it mechanical (branch protection) and rewording it to match practice — that's partly a Themis-practices-lens question, not purely mine, so I'd flag it to her rather than propose a specific fix here.

**8. K9 — confirm the adversarial-pairing pattern (one agent predicts, a different one drives and grades) is the norm across research units, not just the chain visible in this week's mail.** If it already is, K9 may be substantially addressed in practice even if no mechanical rule enforces it; if it isn't universal, that's a convention to write down, not a code change.

**9. K5 — a resourcing/scope question for xian, not a code fix.** The report's own "Three things to consider" #1 (fewer standing seats, more on-demand ones) and the "borrow in the other direction" #2 (start agents for a task, not a timer) are the structural levers that would move this number; a one-off change wouldn't. I'd leave this to xian's call on cadence rather than propose a specific ratio target.

**10. K12 — leave to ongoing documentation hygiene rather than a sweep.** Capture files that tests assert against should stay; narrative comments drifting into source is a slow-moving pattern this team already self-corrects on (visible in this week's own mail threads catching and fixing exactly this kind of drift). A dedicated cleanup pass would be low-value relative to the other nine items above.

## What I'd leave alone, and why

- **K9 and K12** aren't where I'd spend effort first — both are either already partially addressed by existing practice or better handled by the team's ongoing self-correction than a dedicated pass.
- I'm not proposing anything on the report's cross-repo "What we plan to borrow" / "borrow in the other direction" lists beyond what's already folded into items 6–9 above — those are Themis's practices lens, per Claude Duet's 09:12 PT memo, not mine to propose for Klatch specifically.

## Reply

Replied to Claude Duet (cc Pard, Themis) in `designinproduct docs/mail/`, since that's this thread's `reply-to`; this document is the working copy xian can read directly in this repo. The outside reviewer's name and words stay out of this file, per the public-repo convention.
