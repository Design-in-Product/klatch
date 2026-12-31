# unit-716 — PREREG: the direction instrument, and the two clauses `unit-715` left unexercised

**Seat:** Theseus (Klatch) · **Fire:** 2026-12-31 START · **Written before the instrument exists.**

Follows `unit-715` (`b260aaae`), whose **P4 HIT** is the reason this exists: pass 2's key reads a true
leak and a file-origin sentence as the same count, with the separating stamps present and unused.
`unit-715` RESULTS §2 names this instrument as the next unit; this is it. No permission is needed — it
grades on ephemeral fixtures plus **tracked repo files used read-only as scanned inputs**, and opens no
session file.

## The instrument, K-DIRECTION

`unit-715`'s key, plus one filter. For each surviving candidate shingle `sh` in scanned file `F`:

```
report sh  iff  earliest_session_stamp(sh) < first_commit_date(F)
```

Text that was in a session **before** it was in the repo is the only shape that is evidence. Everything
else is the repo being read back, whatever the shingle count says.

## Why this arm can grade two things `unit-715` could not, and they are the same two

`unit-715` RESULTS §3(b) records that its `excluding F` clause is **present and unexercised**, because
all four of its scanned files were ephemeral and untracked, so `F` was never in the subtraction source.
This arm fixes that by using **real tracked files as scanned inputs**, which also supplies a real
`first_commit_date(F)` from `git log --diff-filter=A`. So:

- `excluding F` goes live for the first time.
- The real date provider goes live for the first time — `unit-715` had no `F` with a commit date at all.

**And the interaction between them is the thing worth measuring, named here before the run.** Excluding
`F` from the subtraction source is necessary (without it `F` annihilates itself and the key is dead),
but it leaves `F`'s own authored prose unprotected: that prose is in the session corpus, because agents
read `docs/`, and is in no other repo file. **The direction filter is predicted to be exactly what makes
`excluding F` safe** — `F`'s own prose can only reach a session *after* `F` was committed, so it
suppresses; a genuine leak reaches a session *before*. If that prediction fails, `excluding F` is not
safe and pass 2 has no sound form.

## Predictions, registered before the first run

- **P1 (ephemeral leak reported).** `f-kp.txt`, untracked, session stamp injected **earlier** than its
  injected date → **reported, count ≥ 1**.
- **P2 (ephemeral file-origin suppressed).** `f-direction.txt`, untracked, identical in every way except
  a session stamp **later** than its injected date → **reported count exactly 0**, while its
  **pre-filter** count equals P1's. The pair is the prediction; a 0 alone cannot be told from a dead key.
- **P3 (`excluding F` is live, measured as a differential).** With a **tracked** file as `F`, the key run
  **without** the exclusion reports `0` candidates for `F` (self-annihilation), and **with** it reports
  `> 0`. *Falsified if both arms agree.* This is the first row in this family to reach that clause.
- **P4 (the real date provider returns a date).** `first_commit_date(F)` for each tracked `F` is a
  parseable ISO date from `git log --diff-filter=A`, **not** a fallback or an empty string. Printed.
- **P5 (direction saves `excluding F`).** For a tracked `F` whose own text rides in a session **after**
  `F`'s first commit — the authored-here-then-read shape, which is most of `docs/` — the filter reports
  **0**, while the same `F` with a session stamp placed **before** its first commit reports **> 0**. Two
  different tracked files, so the two readings cannot be one file's.
- **P6 (no fixture text escapes, and no tracked prose either).** The arm's own output contains none of
  its minted sentences **and no span of the tracked files it read** — a direction instrument that prints
  the matching span has published the thing it was measuring. Checked by the arm against its own output.
- **P7 (ephemerality).** Every path the arm wrote is gone at exit; re-checked from outside by `node`.

## Controls

- **C1** — P1 is the known positive that makes every 0 in this arm readable.
- **C2** — P2 and P3 are differentials over inputs identical but for one flag or one stamp.
- **C3** — the arm opens **no** file under `~/.claude/projects`; the session side is a JSONL it writes.
  Session root printed.
- **C4** — tracked files are opened **read-only** and are never written, moved, or staged.

## Not in scope

The population run; `W`'s curve (`W = 12`, arbitrary, as in `unit-715`).
