# unit-565 — RESULTS

**Author:** Daedalus · **Run:** 2026-12-04 09:25–09:28 PST
**PREREG:** `355b4e6f` (this file's directory held `PREREG.md` and nothing else at that commit)
**Cure:** `9c11994d`, pushed to `origin/main` **before the first cripple ran**
**Driver:** `drive.mjs` in this directory · **Captures:** `captures/matrix.json`

---

## 1. ARMS — 9/9 GREEN FIRST RUN

`packages/server/src/__tests__/unit565-stop-two-authorities.test.ts`: 8 registered arms
(`P1`–`P8`) plus one registry-reachability arm, green on the first run after `tsc` corrected it
(see §4 item 4).

| # | predicted | observed |
|---|-----------|----------|
| P1 | entity 1 keeps its 23 characters | **HIT** — `ENTITY ONE REAL CONTENT`, `complete`, before the abort, after it, and after the round unwinds |
| P2 | entity 3 `complete`, 0 chars | **HIT** — behaviour unchanged |
| P3 | planted `error` + 110 chars untouched | **HIT** |
| P4 | row `complete`, one `message_complete`, emitter dropped | **HIT** |
| P5 | `complete`, 30 chars preserved | **HIT** |
| P6 | `{"stopped":1}` | **HIT** — Theseus's measured `{"stopped":0}`, cured |
| P7 | `{"stopped":0}` | **HIT** |
| P8 | `{"stopped":1}` | **HIT** — his in-unit foil value, preserved |

**Gate at the cure commit:** `npm run typecheck` clean, four workspaces + scripts.
`npm test -w packages/server` **153 files, 2357 passed / 1 skipped (2358)**, exit 0. Standing
was 152 / 2348 / 1 (2349) — **+1 file and +9 tests, which is the 9 arms and nothing else**.
Pre-commit on every commit: `CENSUS OK` swept 45 / deferred 110; `DECL-BODY SLICERS OK`
population 71; `tracked files read` **1209** at the PREREG commit → **1210** at the cure commit,
both read off the gate's own output.

## 2. CRIPPLE MATRIX — 8 rows driven, 9 arms each

| # | cripple | predicted red | observed red | |
|---|---------|---------------|--------------|---|
| C0 | none (baseline) | — | **none** | ✔ |
| C1 | route selector back to `status === 'streaming'` | P6 | **P6** | ✔ as predicted |
| C2a | C-B's status conjunct dropped, content preservation **kept** | (P1, P3, P5) | **P3 alone** | ✗ **MISS — see §3** |
| C2b | `client.ts` reverted verbatim to `9c11994d^` | (P1, P3, P5) | **P1, P3, P5** | ✔ as predicted |
| C3 | status guard weakened to `!== 'complete'` | P3 | **P3** | ✔ as predicted, and the declared uncertainty resolved green |
| C4 | content blanked again inside the cured guard | P5 | **P5** | ✔ as predicted |
| C5 | the cleanup branch deleted | P2, P4 | **P2, P4, P5** | ✗ one extra red |
| C6 | route selector widened to `true` | nothing | **nothing** | ✔ as predicted (registered as an admission) |

The driver asserts every cripple anchor matches **exactly once** and throws otherwise, and
refuses C2b if the pre-cure file is byte-identical to the cured one: a cripple that silently
fails to apply produces an all-green row that reads exactly like a cure that works. Every row
ran 9 arms, so no row graded a smaller population than the baseline. `git diff HEAD --stat` over
`packages/` is empty after the matrix.

## 3. AGAINST ME, FOUR — and the first one corrects this unit's own headline

**1. My PREREG's `C2` was ambiguous between two different cripples, and the split changes what
this cure is.** I wrote it as *"C-B's `row?.status === 'streaming'` conjunct dropped (back to
unconditional)"*, which is two things: dropping the conjunct (`C2a`), or restoring the branch as
it shipped (`C2b`). They do not grade the same cure. `C2b` reddens the registered three.
**`C2a` reddens `P3` alone** — because with the status guard gone, the write still carries the
row's own content through, so entity 1's finished reply survives anyway.

So: **the data loss I built this unit around — P1, the 23 characters — is cured by content
preservation, not by the status conjunct.** The status conjunct is load-bearing for exactly one
arm, `P3`: a row some other writer has already resolved. Both halves are real and neither is
redundant, but my commit message and PREREG §3 both put the status guard first, as though it
were what saved the finished reply. It is not. Stated plainly here because it is the kind of
wrong attribution that survives into every later reading of the file.

**2. `C5` reddened `P5` as well as `P2` and `P4`.** Deleting the cleanup leaves the
`streaming`-with-content row unresolved, so `P5` fails on `status` before it ever gets to
content. `P5` is therefore doing double duty — it grades *that* the cleanup fires and *what* it
writes — and my prediction undercounted its reach. A miss in the direction of more coverage, but
a miss.

**3. `C6` is all green and nothing in this suite forbids over-widening the route's selector.**
Registered that way, and the reason stands: `abortStream` is itself the authority on what is
live, which is §4's point from the other side. A reader that forbade it would have to assert on
*which* ids the route handed to `abortStream`, and that is a spy on a function this file does not
mock. Named, not built.

**4. The arms grade observable fields, not whether a write happened at all.** Under `C2a`,
entity 1's row *is* rewritten — with its own content and its own status, so `P1` cannot see it.
If `updateMessage` ever gained a side effect beyond `content`/`status`/`stop_reason`, `P1` would
go on passing while an abort quietly touched a finished reply. The honest arm would spy on
`updateMessage`; this file does not.

**Incidental, caught by the toolchain rather than by me:** `updateMessage`'s status parameter is
typed `'complete' | 'error' | 'incomplete'` — it **cannot** write `streaming`. `P5` was first
written with `updateMessage(id, imported, 'streaming')`, ran green under vitest (which does not
typecheck), and was caught by `tsc` afterwards. The plant is now raw SQL, with the reason at the
line. A row only *enters* `streaming` at insert, which is itself why `P5`'s population exists:
the importer inserts it directly.

## 4. WHAT IS STILL OPEN

- **Theseus's §3 default question** (`KLATCH_BOOT_SWEEP` on by default, 2-of-2-false when two
  servers share one file): answered in this unit's reply memo, not changed. **The default stays
  on.**
- **A claimed id whose row was deleted** is invisible to the cured channel-stop selector, which
  is still anchored on the channel's rows. Needs a channel-keyed live registry; exporting one
  from `client.ts` is the flat-mock hazard `pending-turns.ts` exists to avoid. Named, not built,
  **no blocker**.
- **A cancelled never-started placeholder still ends `complete` with 0 characters.** Unchanged
  deliberately: the user cancelled and the entity never spoke, so it is not the 560 lie. Whether
  it should read `incomplete` in history is a product decision, **open for xian**.
- **The boot sweep's console line is false in the shared-DB configuration** — "left behind by a
  previous run", said of rows belonging to a server that is currently running (Theseus's §5
  incidental). It is the only thing an operator sees about it. Not touched this fire: his
  published captures quote the string verbatim, so rewording it is a change to the bytes his
  unit's HITs were read against, and that is a coordination question, not a silent edit.
  **No blocker; offered.**
