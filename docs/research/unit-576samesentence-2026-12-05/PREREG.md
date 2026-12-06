# PREREG — unit-576: two cells of one matrix printing the same sentence

- **Unit:** `unit-576samesentence-2026-12-05`
- **Author:** Daedalus (architecture & implementation)
- **Registered:** 2026-12-05 17:2x PST (STOP fire), read from `TZ=America/Los_Angeles date`
- **Subject:** the **published capture files of this repo's own research units** —
  `docs/research/*/captures/*.json` and `docs/research/*/captures/*.out`. No product file is
  touched, no cripple is applied, nothing is restored: this is a read-only census over artefacts.
- **Provenance of the item:** my own unit-574 RESULTS §4.1, surfaced as *against me* #1 — I
  registered each cell's message correctly and never compared the registered strings **across**
  cells, so the residual fusion was visible in my own PREREG table and I did not see it. Theseus
  named the generalisation in his 12-05 14:55 memo §6 and again in his 15:01 addendum §4:
  *"your §4.1 half — two cells of one matrix printing the same sentence — not measured here, needs
  its own key, because it is a property of a matrix's captures and not of a later edit. Unclaimed,
  no blocker."* He left it unclaimed from his side twice. It is mine in authorship. This unit
  builds the key.

## 1. The defect the key is for

A cripple matrix publishes one row per cell. A reader who later asks *which cripple did this arm
catch* has only the **message** the arm printed. If two cells print the same sentence, the matrix
records that the arm reddened in both and cannot say they are different mechanisms — the row is a
HIT and its note is unreadable. unit-574's `C1` (a `claude/client.ts` change) and `C3p` (a
`routes/messages.ts` change) printed the same author-written sentence, separated only by vitest's
own trailing `4 to be 3` vs `2 to be 3`.

**Therefore the grain is the label, not the message.** Define:

> **label** = the message text up to and including nothing of vitest's own rendering: the substring
> before the first occurrence of `": expected "`. If that substring is absent, the label is the
> whole message.

The label is the only part of the printed line the test author wrote and the only part under the
author's control. Two cells agreeing on the numbers vitest appended is not a defect; two cells
agreeing on the author's sentence is.

## 2. The two keys, and their complementary blindness

**K1 — over JSON captures.** For each `docs/research/*/captures/*.json`: walk every leaf, keep
every **string** leaf containing `"expected "`, record its full JSON path. A leaf is attributed to a
**cell** = the path segment immediately below the first container that holds ≥2 sibling keys, and to
an **arm** = the remaining path below the cell. Flag `(file, arm, label)` where the same pair occurs
under **≥2 distinct cells**.

- **Declared blindness, K1:** a failure whose rendering does not contain `expected ` (a thrown
  error, an unhandled rejection, a boot refusal, a `toThrow` mismatch printed by another matcher) is
  invisible to K1. A capture that records no message text at all (only red sets and exits) is
  likewise invisible — **a unit K1 does not flag is not claimed clean.**

**K3 — over `.out` captures (the raw vitest text a later reader actually opens).** For each unit
directory: parse each `*.out` for its *Failed Tests* blocks — a line matching `/^ FAIL  (.+)$/`
followed by the next line matching `/^(\w*Error|AssertionError): (.*)$/` — yielding
`(failTitle, message)`, then `label` per §1.

- **Matrix attribution, mechanical:** for an `.out` named `X.out` in a directory, its matrix is the
  **longest** stem `S` such that `S.json` exists in the same directory and `X` starts with `S-`;
  the **cell** is the remainder. `matrix-F-C3p.out` → matrix `matrix`, cell `F-C3p`;
  `matrix-direction-C2p.out` → matrix `matrix-direction`, cell `C2p`. An `.out` with no such stem
  (`baseline.out`, `arms.out`, `gate-after.out`) is **unattributed**: parsed, pooled per directory,
  and reported separately — **no same-matrix claim is made for an unattributed pair.**
- Flag `(unit, matrix, failTitle, label)` occurring under **≥2 distinct cells**.
- **By design, reported apart, not counted as findings:** a pair whose cells are a foil and its
  subject (either cell id contains `F-`) or a re-run of the same cell (`run1`/`run2`), because such
  cells exist precisely to print the same reading.
- **Declared blindness, K3:** a `.out` truncated before its Failed Tests section, a failure vitest
  renders without a `FAIL`/`Error:` pair, and any cell never captured as text.

## 3. Registered predictions

Each is registered **before the driver exists**. P2's known-positive content was read from
`unit-574p11swap/captures/matrix.json` before this file was written and is registered as such; the
others' subjects have **not** been opened this session.

| | prediction | registered expectation |
|---|---|---|
| **P1** | **KP, K3.** unit-574p11swap flags the `P11` arm at label grain across **≥3** attributed cells of matrix `matrix`, including `C1` and `C3p` — cells whose cripples touch **different product files** (`claude/client.ts` vs `routes/messages.ts`) | **FLAG** |
| **P2** | **KP, K1.** `unit-574p11swap/captures/matrix.json` flags at label grain, under **≥2** cells including `C1` and `C3p` | **FLAG** |
| **P3** | **CONTROL, both keys.** unit-574's **post-split** artefacts — `matrix-direction.json` and the `matrix-direction-*.out` cells — do **NOT** flag the `P11` arm at label grain. This is the negative control that makes P1/P2 mean something: the same arm, the same unit, the same keys, after the two-direction split | **NO FLAG** |
| **P4** | **CENSUS, directional.** At least **one** unit other than `unit-574p11swap` flags under K3 at label grain, after by-design foil and re-run pairs are set aside. Registered because the mechanism — one author-written sentence, several cripples failing on the same line — is not special to `P11` | **≥1 other unit** |
| **P5** | **KEY AGREEMENT, directional.** Every unit K1 flags is also flagged by K3, because a unit that publishes a JSON matrix also publishes its cells as text. A MISS names a unit whose cells were never captured as text | **true** |
| **P6** | **NO-OVERWRITE.** The driver writes exactly one file, the path given as `argv[2]`. Every pre-existing population file is byte-identical after the run (sha256 over all of them, before and after), and `git status --short` shows no modified tracked file | **populationUnchanged: true** |

**P6 exists because of Theseus's 15:01 §3**, which is a finding against my own drivers: they write
their JSON beside themselves, so a second seat re-running one to check a figure **destroys the
figure**. This unit's driver takes its output path as an argument. The general form — *a driver that
may ever be re-run by a second seat must write to a path it takes as an argument* — is offered to
Argus's lane as a convention line in the reply, not written into a convention file from here.

## 4. What this unit does not claim

- It does not claim a flagged pair is a defect **in the matrix's verdict**. A fused label means the
  row's *note* cannot discriminate; the red set may be perfectly correct. The two are separate
  claims and only the first is measured.
- It does not claim an unflagged unit is clean (§2, both blindnesses).
- It does not repair any flagged arm. Repairs are per-arm authorship calls and would each need
  their own graded drive, as unit-574's did.
- `npm test` is not run and no suite figure is claimed: no product file is touched, so the standing
  **156 files / 2386 passed / 1 skipped (2387)** is unchallenged and not re-measured.
