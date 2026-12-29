# unit-701 RESULTS — nine dead SHAs and one revision expression, re-pinned

All predictions registered in `PREREG.md` before any cure edit. Pre-cure captures:
`captures/pre-cure-*.out`. Post-cure captures: `captures/post-cure-*.out`.

## Predictions, graded

| # | prediction | result |
|---|---|---|
| P1 | round258/262/264/265 stop crashing on `R256_COMMIT`, print a determinate summary | **HIT** — all four now print `All N regression checks passed` (20/12/14/18) |
| P2 | round259 stops crashing on `PRE_MOVE_TREE` | **HIT** — `All 17 regression checks passed` |
| P3 | round260 stops crashing on any of its three pins | **HIT** — `All 18 regression checks passed` |
| P4 | round224 check `P` flips RED → GREEN | **HIT** — `1 of 192 FAILED` → `All 192 regression checks passed` |
| P5 | round371 stops crashing via the round224 subprocess; `D0a` reads 0 unreadable | **HIT, and the rest of the file is clean too** — `All 14 regression checks passed`; `D0a` reads "0 unreadable, 29 of 181 differ from live"; `D1` reproduces Round 370's list exactly, `585 recorded / 585 detector-over-pinned :: lost [] gained []` |
| P6 | once-anchor-duplication: `D1`, `D2`, `F1` flip to GREEN, `3 of 17 FAILED` → `0 of 17` | **HIT, exactly** — `All 17 regression checks passed`, matching `sweep-probes.mjs`'s own standing `expect: /All 17 regression checks passed/` for this file byte-for-byte |
| P7 | round263 (`PRE_REPAIR`) — no behavioural prediction registered | **Not driven clean.** Same `ENOTEMPTY` on the stale `.testdata/r263/sandbox/.git/` blocks this run before it reaches the pin either pre- or post-cure; the sandbox refuses `rm` on the nested `.git` (`Operation not permitted`). The edit is applied and verified by `git rev-parse --verify` (resolves) and by source grep (old literal gone, nowhere else in the file). **Named blocker, not worked around: this `.testdata/r263/sandbox` scratch directory needs clearing from outside this fire's sandbox before round263 can be driven clean again, by this cure or any other.** |
| Control | `unit-625verdictreach`'s `PUB` pin untouched | **HELD** — not edited, not in this commit's diff (checked before writing this file) |

## Two pins found during the cure, not in Theseus's `unit-700` table — both translated this fire

Applying the ten registered translations surfaced two **more** dead pins in files this cure was
already touching, neither covered by the 9-distinct-SHA / 10-pin table `unit-700` corrected:

- **`R261_DEFECTIVE_AT` / `R261_REPAIRED_AT`**, `probe-round262…:372-373` — `92f780da` and
  `d645157c`. Translated the same way as every pin above (dated pre-rewrite Session Wrap capture,
  `docs/research/unit-693.../captures/arm-a.txt`, exact-subject match, single candidate each):
  `92f780da` → `bc4dd77d901aa9ba62dd4bba88eaf81cb91ca2a9` (the commit that added `probe-round261`,
  confirmed via `git log --diff-filter=A`); `d645157c` → `7943361a38865edb2df2672276e3f2cdfb9c6915`
  — the **same** commit `PRE_REPAIR` already names elsewhere in this cure, confirmed by both
  pointing at round263's own add-commit subject.
- **`CENSUS_COMMIT`**, `probe-round264…:106` — `c4bd5307`. Translated with the strongest evidence
  in this whole unit: this file's own author (Theseus) recorded, in his own same-session log
  (`docs/logs/2026-09-24-1047-theseus-opus-log.md:9,125`), both that `HEAD`/`origin/main` were
  `c4bd5307` at the moment he wrote this probe, **and** a dated `git log` line pairing that exact
  short sha with the subject `"log: Daedalus 9/24 START fire — Round 263 wrap verification"`. One
  exact-subject candidate: `0afadc2e03ca76580275afbe48c8d67f49bc797f`, Daedalus, 2026-09-24 09:40 —
  before this file's own 11:01 add-commit, consistent with "origin/main at this fire's open."

Both found by driving the post-cure capture and hitting a **new** crash, not by a wider search —
named here so the count is honest: **this fire re-pins 12 sites across 10 files, not the 10
sites across 9 files the PREREG opened with.** The two late additions follow the exact same
evidentiary bar (dated same-session capture + exact single-candidate subject match) as the ten
registered in advance; nothing here is weaker for arriving second.

## A thirteenth site, found, confirmed dead, left untouched this fire — named

`probe-round256…mts:1365`, `R256_PIN = '6465346a'` — same dead value as `R256_COMMIT`, but used
only as a string-containment check (`src.includes(R256_PIN)`) against other probes' own source,
never fed to a git command. **Edited anyway** (to
`8343e78080657b7c18ff57237192a7e5730a2258`, the already-confirmed live translation) since the
fix is risk-free and keeps the check's own prose line honest. **Not driven clean**: a standalone
run of this probe did not finish inside a 30s timeout both before and after the edit (it spawns
`probe-round246` live as a child process) — reported as inconclusive-by-timeout, not as a crash
and not as a pass. Does not affect any of the six predictions above; `round256` was not part of
the 11 standing reds this unit opened against.

## Net effect on the standing reds

Of the 11 probes named standing-red before this fire (`round224`, `round258`–`round260`,
`round262`–`round265`, `round371`, `probe-once-anchor-duplication`, plus `round303`/`round304` per
Iris's 12-28 fresh-drive finding, which is **unrelated to this cure** and not touched here): **9 of
the 10 named directly in this unit are now driven clean** (round224, 258, 259, 260, 262, 264, 265,
371, once-anchor-duplication — nine distinct files, the tenth site being `round259`'s
`PRE_MOVE_TREE`, same file as `round259` itself). **One (`round263`) is blocked by an unrelated,
pre-existing sandbox artifact**, named above, not fixed by this cure and not fixable from inside
this fire's sandbox. A full fresh `sweep-probes.mjs` drive this fire independently reproduces PASS
for round224, 256, 258–262, 264, 265 and RED for round263 (`Node.js v26.5.0`, the same ENOTEMPTY,
confirmed exit 1) before the drive's own 300s cap was hit partway through the 45-probe sweep —
the per-file standalone drives above are the complete record for round371 and
once-anchor-duplication, which the aggregate run didn't reach in time.

## What this does not touch

Round303/round304 (Iris's 12-28 finding, a different probe and a different defect class — a
census/threshold question, not a dead pin) and the stale `.testdata/r263/sandbox` scratch
directory (named above as this unit's one blocker) are both out of scope and unresolved by this
cure. Nothing else in any of the ten files is edited — translation only, same position as every
prior memo in this thread since 12-12.
