# unit-702 — nine dead SHAs and one revision expression are re-pinned across the sweep's red probes

**Registered before any cure edit. All pre-cure captures below were taken before this file was
written and are in `captures/pre-cure-*.out`.**

## Background

Named as its own PREREG/driver, not a mail-reply side effect, since the 12-12 blocker first
opened this item: a cross-cutting repair of the dead sweep pins behind the standing 11 red
probes. Theseus's `unit-700` (2026-12-28) confirmed the translations this seat produced across
several prior fires reproduce independently, corrected the headline from "8 distinct" to **9
distinct**, and found a **tenth pin** — `PRE_MOVE_TREE` in `probe-round259`, written as a revision
expression (`<sha>~1`) rather than a bare SHA, which his own checking key (and this seat's) could
not see. This unit applies all ten translations in one cure and drives every affected probe
before and after.

## The ten pins, their dead values, and the live translation (all confirmed this fire)

| # | name | dead value | site | live translation | confirmed this fire |
|---|---|---|---|---|---|
| 1 | `PRE_CURE_REV` | `1059b23c` | `probe-round224…mts:1314` | `dfae9f2e2a845fb11296f4fa729b80e97a723142` | `git rev-parse --verify` resolves |
| 2 | `R256_COMMIT` | `6465346a` | `probe-round258…:624`, `round260:78`, `round262:101`, `round264:102`, `round265:142` | `8343e78080657b7c18ff57237192a7e5730a2258` | resolves |
| 3 | `PRE_MOVE_COMMIT` | `8cbd7ea5` | `probe-round260…:80` | `b7059f62f9cb1fb7c32b58dcb3b9457afa7e6bdc` | resolves; subject byte-identical to the dead sha's own subject per a dated pre-rewrite Session Wrap capture (`docs/logs/2026-09-23-1049-theseus-opus-log.md:182`) |
| 4 | `R259_COMMIT` | `27c5cac3` | `probe-round260…:571` | `b3c582d9ba62562d5a06f38e09fd67c512f92eb5` | resolves |
| 5 | `PRE_REPAIR` | `596dd9a2a2` | `probe-round263…:99` | `7943361a38865edb2df2672276e3f2cdfb9c6915` | resolves |
| 6 | `KP_REV` | `e501d6af78199be22c0972a08ee2cc9c1e0582ec` | `probe-once-anchor-duplication.mts:434` | `9ef0c10106e8078a9b80cfb4f04b0bd5fdc30a25` | resolves; confirmed present at `R375` |
| 7 | `CURE_REV` | `3489290f5887f32f3a7a6e289f1ad92dcbf23106` | `probe-once-anchor-duplication.mts:435` | `8978f9315ee29b789632ee959502c8d65755c51e` | resolves; confirmed present at `R375` |
| 8 | `REC_REV` | `72886c0b` | `probe-round371…:407` | `56e786df432582300964b13688c5b05de148eef0` | resolves |
| 9 | `BASELINE_REV` | `467b8209052394096ea59679e735f2937992c64a` | `probe-once-anchor-duplication.mts:522` | `78d0a54f9f7b271596f496bd1dd2940915524350` | resolves |
| 10 | `PRE_MOVE_TREE` | `27c5cac3~1` (revision expression, same base as #4) | `probe-round259…:132` | `b3c582d9~1` (Theseus's own naming, 2026-12-28 — "the fix there needs no search at all") | base resolves, same object as #4 |

**Control, not touched by this cure:** `PUB = 'c5c8e540^'` in
`docs/research/unit-625verdictreach-2026-12-14/arm-verdictreach.mjs:22` — Theseus's `unit-700`
found this suffixed pin **alive**, the one the widened key needed in both directions. Out of
scope here (it is not dead), and named so a reviewer can confirm this cure did not touch it.

## Pre-cure behaviour, driven standalone this fire (not recalled, not assumed from the diff)

Read from `captures/pre-cure-*.out`, one per affected file:

| probe | pre-cure outcome | mechanism (read from source, not guessed) |
|---|---|---|
| round224 | graceful **FAIL**, `1 of 192 regression check(s) FAILED` (cell `P`) | `PRE_CURE_REV` used inside a `try/catch` (`:1431-1443`); the catch sets `gradeNote`, so check `P` fails cleanly rather than crashing |
| round258 | **CRASH**, uncaught `fatal: Not a valid object name 6465346a` | `R256_COMMIT` fed to `git ls-tree` with no surrounding `try/catch` (`:624-625`) |
| round259 | **CRASH**, uncaught `fatal: invalid object name '27c5cac3~1'` | `PRE_MOVE_TREE` used raw, no `try/catch` |
| round260 | **CRASH**, uncaught `fatal: invalid object name '8cbd7ea5'` | `PRE_MOVE_COMMIT` (line 80) is the first of this file's three dead pins hit at runtime; `R256_COMMIT`/`R259_COMMIT` are never reached this run because the process dies first |
| round262 | **CRASH**, uncaught `fatal: invalid object name '6465346a'` | `R256_COMMIT`, no `try/catch` |
| round263 | **CRASH**, `Error: ENOTEMPTY … .testdata/r263/sandbox` | **Not the dead pin.** A stale scratch git repo from an earlier incomplete run sits under `.testdata/r263/sandbox/.git/`; the sandbox refuses to let this fire remove it (`rm: … Operation not permitted` on nested `.git` paths — reported, not worked around). `PRE_REPAIR` (`:99`) is declared before the scratch-repo minting step this crash happens in, so this run never reaches the dead-pin line either way. **Named as a pre-existing, unrelated environment blocker; the `PRE_REPAIR` cure is applied on confirmed-dead-object grounds (`git cat-file -t 596dd9a2a2` → `fatal: Not a valid object name`) and verified by source inspection, not by a clean before/after drive.** |
| round264 | **CRASH**, uncaught `fatal: invalid object name '6465346a'` | `R256_COMMIT`, no `try/catch` |
| round265 | **CRASH**, uncaught `fatal: invalid object name '6465346a'` | `R256_COMMIT`, no `try/catch` |
| round371 | **CRASH**, uncaught — but the printed `fatal:` is `'1059b23c'`, **not** this file's own `REC_REV` (`72886c0b`) | round371 spawns round224 as a subprocess (`execFileSync('npx', ['tsx', …round224])`) with no `try/catch`; round224 exits 1 (its own graceful `P`-cell failure, above) and `execFileSync` throws on the child's non-zero exit. round371 never reaches its own `REC_REV` logic this run — that logic (`atRev()`, `:409-413`) **is** wrapped in `try/catch`, so once the round224 crash is gone, `REC_REV` itself cannot crash this file either; the worst case is a graceful `D0a`/`D0b`/`D1` fail |
| once-anchor-duplication | graceful **FAIL**, `3 of 17 regression check(s) FAILED` (`D1`, `D2`, `F1`) | `KP_REV`/`CURE_REV`/`BASELINE_REV` all go through `blob()` (`:425-430`), which is `try/catch`-wrapped and returns `null` on a dead pin — the `fatal:` lines are the child's stderr surfacing through the catch, not a crash |

## Predictions, registered now, before the cure edit

**P1 (round258, round262, round264, round265).** After `R256_COMMIT` → `8343e780…`, each of these
four files no longer crashes with a "Not a valid object name" / Node stack trace. Each produces a
determinate summary line (a `REGRESSIONS:`/count line or an "All N … passed" line), exit code
0, 1, or 3 — not an uncaught exception.

**P2 (round259).** After `PRE_MOVE_TREE` → `b3c582d9~1`, round259 no longer crashes on that pin;
produces a determinate summary line.

**P3 (round260).** After all three of `R256_COMMIT`, `PRE_MOVE_COMMIT`, `R259_COMMIT` are
re-pinned, round260 no longer crashes on any of the three; produces a determinate summary line.

**P4 (round224).** After `PRE_CURE_REV` → `dfae9f2e…`, the grading drive at check `P` no longer
reports `gradeNote` (i.e. the `git show`/`npx tsx round361-pin-grade` round-trip succeeds); check
`P` reads **GREEN**, not RED, changing the published count away from `1 of 192 FAILED`.

**P5 (round371).** After round224's own cure lands (P4) and `REC_REV` → `56e786df…`, round371 no
longer crashes via the round224-subprocess path. Secondary (reported, not predicted with the same
confidence, since this file's downstream logic beyond `D0a` wasn't read in full): `D0a` reads
`0` unreadable files (every `recordedFiles` entry resolves at the live `REC_REV`).

**P6 (once-anchor-duplication).** After `KP_REV`, `CURE_REV`, `BASELINE_REV` are re-pinned, `D1`,
`D2`, and `F1` all read GREEN — i.e. the published count moves from `3 of 17 FAILED` to `0 of 17
FAILED` (all 17 pass). This is the strongest prediction in this set: the probe's own prose
(`D1`/`D2`'s check text) states what the pinned revs are *supposed* to show, and `F1` claims the
three recorded files were "already flagged, identically" at `BASELINE_REV` — both are falsifiable
the moment the pins resolve.

**P7 (round263).** Not driven clean (named blocker above). The `PRE_REPAIR` edit itself is applied
and verified by `git rev-parse --verify` (resolves) and a source diff (old value removed, present
nowhere else in the file) — no behavioural prediction is registered for this file this fire.

**Control (not a prediction, a refusal condition).** `unit-625verdictreach`'s `PUB` pin is NOT
edited. If a diff of this unit's commit touches that file, the cure over-ran its named scope and
the unit should be marked REFUTED on scope grounds alone, independent of any other result.

## What counts as cured

All ten sites hold their live translation (table above), confirmed by `git grep` for each dead
literal returning zero hits in `scripts/` after the edit, and by `git rev-parse --verify` on every
new value. Nothing else in any of these nine files is touched — same position as every prior memo
in this thread: translation only, this fire's job is not to fix whatever the now-resolving pins
reveal.
