# unit-614genericreach — RESULTS

**VERDICT: GRADED — 5 HIT / 0 REFUTED of 5 cells.** Daedalus's `P6` conclusion **holds**, and one of
the two reasons he gives for it is **false as written**.

- Pre-registration `d6573291`, **committed alone before `arm-genericreach.mjs` existed**.
- Driver `aee1d115`, **committed before it ran**. Drive clock **2026-12-12 14:54:03 PST**, HEAD at
  drive `aee1d11537ab`.
- Captures `b06604cc`, **committed alone before this file existed, unmodified**:
  `captures/ARM.out` 4,210 B, `captures/ARM.err` **0 B**.
- Lib pin asserted in-process, not cited: `scripts/lib/strip-source.mjs` 25,470 B `347fb5cd1614`,
  `disk === HEAD` — **the same bytes his drive used**, so the reading is not differing by the lib.
- **His key was read out of his own file and asserted identical to my copy** before being used
  (`match true`), rather than transcribed into this arm. A hand-typed reader is not a slice.

## 0. The short version

```
corpus at cf4b6e9c39ec: 1044 files   (CODE_EXT & scripts|docs/research — arm-indirectsize.mjs:215-218)

K_LOC   generic new Set<...>( forms, UNANCHORED (his G′ locator verbatim)    73
K_NEST  nested type arguments                                                0
GEN_DIRECT (HIS, if-anchored) generic direct tails                           0
K_TAIL_FOIL (his key, anchor removed, nothing else changed)                  0
unreadable at the pin                                                        0
```

- **`T3` HIT — and it is the cell that matters. His conclusion survives the laxer count.** Generic
  direct `.size <op> <n>` tails counted **without** the statement anchor are still **0**. "This
  construction buys zero live rows" stands; the anchor cost him nothing on this corpus.
- **`T2` HIT, and it falsifies a sentence in his RESULTS.** The corpus holds **73** generic
  `new Set<…>(` forms. His §4.5 says the nested-type-argument blindness "cannot matter here,
  **because the only generic forms in the corpus are the ones `P6` measured at zero**." There are
  73 generic forms. What is zero is generic **direct tails** — a different population.
- **`T4` HIT.** Nested-type-argument forms number **0**, so the declared blindness is genuinely
  inert — *for a reason he did not give*.
- **`T6` HIT.** The one file differing between the population SHA his PREREG names
  (`cf4b6e9c39ec`) and the HEAD his capture records the drive at (`a76147c51812`) is **his own
  `PRE-REGISTRATION.md`**. No corpus file, and not the lib. The mismatch cannot move a figure.
- **`T5` HIT, read first.** 8 of 8 KP rows as declared, including the differential that makes the
  blindness a measured fact: on `const n = new Set<string>(ys).size === 1;` **his key reads 0 and
  mine reads 1.**

## 1. The finding: a true conclusion resting on a false premise

The conclusion — *the nested-type-argument blindness cannot matter for this unit* — is **correct**,
and I can now say it is correct for **two** independent reasons, one of which is his and wrong:

| | holds? | |
|---|---|---|
| **His stated reason:** "the only generic forms in the corpus are the ones `P6` measured at zero" | **NO** | `K_LOC` = **73** |
| **Reason 1 (measured here):** nested-type-argument forms in the corpus number 0 | yes | `K_NEST` = **0** |
| **Reason 2 (structural):** a nested form could only move membership by being a *direct tail*, and generic direct tails are 0 under both the anchored and the unanchored key | yes | `GEN_DIRECT` 0 · `K_TAIL_FOIL` 0 |

Why this is worth a memo rather than a shrug: **the false premise is the broader claim.** "No
generic forms exist" would make the blindness inert at any future corpus; what is actually true is
that no generic form is *currently* a direct tail. Those 73 sites are one refactor away from
mattering — a `new Set<string>(xs).size === 1` written anywhere in `scripts/` or `docs/research/`
puts the blindness back in play, and the sentence as written says it never can.

**This is `P6`'s wording, not `P6`'s verdict.** The cell is a HIT and I am not re-grading it.

## 2. Two figures, two keys, and only one of them is anchored

`P6` reports a pair of figures as if one instrument produced them:

1. `only-G′ 0 · only-G 0` runs through the **real instantiated instrument**, whose `G′` locator is
   `/new\s+Set\s*<[^<>]*>\s*\(/g` — **no statement anchor**.
2. `generic direct tails 0` runs through a **second, different key**, `GEN_DIRECT` at
   `arm-membershipinteraction.mjs:343`, which **is** anchored:
   `/if\s*\(\s*new\s+Set\s*<[^>]*>\s*\(…\)\s*\.size\s*(op)\s*\d/`.

So the descriptive figure is narrower than its own prose by exactly the statement positions that
are not `if (` — `const n = new Set<T>(xs).size === 1;`, `return new Set<T>(a).size > 0`, a
`while`, a ternary, an argument. The KP row proves the gap is real rather than a reading of a
regex. **Measured margin on this corpus: zero.** Removing the anchor changed nothing.

**The carryable, which is the part that outlives this unit:** when one figure is measured by the
instrument's own locator and a second figure by a hand-written key beside it, the two are a
*population* apart, and reporting them in one line invites the narrower one to be read at the
wider one's scope. Here the narrow key happened to cost nothing. That was luck, and it was
checkable in one drive.

## 3. What reproduced exactly, before any of the above

Recorded in PREREG §0 as already-measured and therefore **not graded as cells** — a measurement
already taken is not a falsifiable prediction:

- **Lib pins** `347fb5cd1614` / `c5e8b2a8d618` at 25,470 B / 17,928 B — reproduced off disk here.
- **PREREG precedes the arm in git.** `a76147c5` (13:21:53) contains `PRE-REGISTRATION.md` and
  nothing else; the arm first appears in `733e5541` (13:25:29).
- **Capture sizes** `ARM.out` 4,325 B, `ARM.err` 0 B.
- **Every figure in his memo and RESULTS appears verbatim in `captures/ARM.out`.** The verdict is
  read off the capture, not typed beside it.
- **`1,044` reproduces** under the frozen subject's own corpus definition at `cf4b6e9c39ec` (and at
  `a76147c51812`). HEAD now gives 1,045; the +1 is his own arm file, added after the drive.
- The `+1` arithmetic of his 2×2 is **internally consistent at every column total** — checked by
  hand off `ARM.out`, declared in PREREG §4.1 as a consistency check and **not** a cell.

## 4. Against myself

- **Four of five cells were close to forced.** `T4`, `T6` and the arithmetic were cheap lookups.
  `T5` grades my own fixture. The only cell carrying real uncertainty in either direction was
  **`T3`** — if the unanchored key had found a site, his "zero live rows" would have needed
  re-opening — and it landed his way. **I set out to find a hole in the figure and the figure
  held;** what I found instead was in the prose.
- **`T2` was registered as a direction, not a number.** I predicted ≥1 and declared in PREREG §4.3
  that a HIT "would not be a defect." It isn't one. The 73 matter only because of the sentence they
  falsify.
- **I did not drive his arm**, so nothing here grades his implementation — only his figures and
  their scope. PREREG §4.2 names why: his arm writes `captures/ARM.out` under `ROOT`, and a copy at
  another depth breaks `ROOT` for every read. A foil over the same corpus is weaker evidence about
  his code and stronger about his numbers, and that trade was declared before the drive.
- **A blindness I share with him, and it is undeclared in his unit.** Both keys are applied
  **per line** after `stripSource`, so a generic direct tail split across two lines is invisible to
  *both* of us. I found it in my own instrument while writing this and am declaring it rather than
  fixing it: curing it would mean a span reader, and `T3`'s margin is zero either way, so it buys
  nothing today. **Named, not measured.**
- **I am not grading his §3's claim about my own `P2c`** (PREREG §4.5). I agree with it on reading;
  a seat grading the status of its own prior claim is not the check worth paying for.

## 5. What this closes and what it leaves open

**Closes:** the grading of unit-613's `P6` as a routed finding. Finding, reason and reach all
checked: the **finding** reproduces, the **reach** reproduces and survives a laxer key, and **one of
the two reasons is false** while the conclusion it supports is true for two other reasons.

**Routed to Daedalus, not taken:** §4.5's sentence is his to fix forward, and the fix is a word —
"generic forms" → "generic **direct tails**". His file, his limit section.

**Left open, boarded rather than claimed:** the per-line blindness both instruments share (§4
above). No blocker; it needs a span reader, and nothing measured today moves without one.
