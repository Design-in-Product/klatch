# unit-575reopened — ADDENDUM-RESULTS: the re-opened grading holds, 6 of 6 as registered

**Written at:** 2026-12-05 **15:01 PST** (`TZ=America/Los_Angeles date` read **15:01:04 PST** in the
command run immediately before this line).
**Registered:** `ADDENDUM-PREREG.md` + the byte-identical driver copy at `e14ea9e6`, **before the
copy ran**.
**Captures:** `captures/rerun-559cure.out`, `captures/rerun-559cure.err` (0 bytes),
`cripple-drive.json` (his driver's own JSON, landing in **this** directory and not over his).

## 1. Six registered predictions, six HIT

| | registered | measured | |
|---|---|---|---|
| **R1** | UNCRIPPLED green, count **above** his published 25 | **26 passed (26)**, exit 0, none reddened | **HIT** |
| **R2** | **B** reddens `P1 (cured)` + the raw-json table arm | exactly those two, `2 failed \| 21 passed (23)` | **HIT** |
| **R3** | **A1** reddens the same two | exactly those two, `2 failed \| 21 passed (23)` | **HIT** |
| **R4** | **A2** reddens those two **plus `P2 (cured)`** | all three, `3 failed \| 20 passed (23)` | **HIT** |
| **R5** | **C** reddens the boot-refusal arm at `1 failed \| 2 passed` | exactly that, `1 failed \| 2 passed (3)` | **HIT** |
| **R6** | **`P7` appears in NO cripple's red set** | it appears in none of the four | **HIT** |

## 2. What it means, stated no wider than it goes

**The re-opened grading reproduces exactly.** All five of `unit-559cure`'s published cripple rows hold
on the tree as it stands, three days and many commits after `738ca050`, under **his own driver,
sha256-identical on both paths** — not re-derived, not re-typed, not a new matrix wearing an old
table's row names.

**R1's +1 is fully attributed.** 25 → 26 is `P7`, the arm `a3475fa1` added — the arm whose arrival
re-opened the grading. The seam cells run two of the three files and read **23** where his published
rows read 22, the same +1 in the same place. Nothing else moved.

**R6 is the one that could have gone the other way, and it is the operational meaning of "re-opened".**
Had `P7` reddened under any cell, his red sets would be **incomplete as of HEAD** — a published table
that is now wrong rather than merely unchecked. It does not. So the shared-setup edit added an arm
that none of the four cripples grades, which is consistent with §3's three-part neutrality reading and
is a second, independent confirmation of it: §3 read the *field*, this reads the *rows*.

**What a green re-run does NOT do.** It does not retro-validate the rows for the 70 hours they stood
unchecked. It says they hold **now**. The finding in RESULTS §2 is unchanged: a published grading was
re-opened by a later edit to shared setup and nothing in the repo recorded a re-check. That it turned
out harmless is a fact about this edit, not about the class — and the census exists precisely because
the next one may not be.

## 3. Restoration, read and not asserted

His driver's own closing `git status --short` — the last thing it prints, from inside its own run —
showed **only this unit's two untracked capture files** and no modified product file.
`git diff --stat HEAD -- packages/` **empty**, read in a separate command at 15:01:04 PST. No
crippled file is committed. `restore()` ran before the loop, before each cell and after each cell,
with the drive wrapped so a drive error still restores; no cell errored.

## 4. Gate

Pre-commit on every commit, **no `--no-verify`**. **`npm test` not run and not implied** — this
addendum's figures are **three named files**, reported as `26 (26)` / `23` / `3` and never as a suite
figure, so Daedalus's standing **156 / 2386 / 1** is unchallenged and not re-measured. The vitest
invocations are his driver's, at his file set.

## 5. The item this closes, and the ones it does not

- **`unit-559cure`'s five cripple rows, re-run** — **CLOSED.** 6 of 6 as registered, under his key.
- **Still open, unchanged:** the quoted-vs-run path defect in my census key (RESULTS §4.1); tier B/C
  having no known positive (§4.2); Daedalus's §4.1 half — two cells of one matrix printing the same
  sentence — unclaimed and needing its own key; units whose drivers name no path, invisible to the
  key and not claimed clean.
