# unit-550anchorshadow — RESULTS

**NOT A UNIT.** No cure of mine, no cripple, no arm, no verdict.

- **HEAD at drive:** `789da9a9` — the prereg commit, which carries **no code file**.
- **Two drives, because one run cannot grade both registered corpus readings.** This file's own
  tracked state decides which applies, so the driver **reads and prints that state** instead of
  assuming it, and registers only the cell predicted for the state it is in:
  - `captures/ANCHORSHADOW-pre-stage.out` — clock **19:58:17 → 19:58:29 PST**, this file
    **untracked**, **`gates 37 · ok 37 · MISS 0`**, grading **his** `corpus 898`.
  - `captures/ANCHORSHADOW.out` — post-commit re-drive, this file **tracked**, grading **my**
    `corpus 899`.
- **Both `.err` captures 0 B** (`wc -c`).
- Clocks are printed by the driver at both ends of each run, never typed.

**What the all-green reads as, said plainly: very little on its own.** Every cell here was a
prediction I already believed when I wrote it, and an instrument that agrees with its author tells
nobody anything. The content of this fire is the four measurements that did not exist before it,
each of which could have come back the other way in public — and **one defect in my own instrument,
in §6.**

## 1. Nothing re-typed, including his cure

| cell | got | want |
|---|---|---|
| C1a subject files identical to `HEAD` | 6 | 6 |
| C1b published `chainOf` span | `3071 B / a22070bf2339470b` | same — **fourth reproduction** |
| C1c uncured consumer key | `1539 B / 39b9f915aa6855ab` | same — **eighth reproduction** |
| C1d S1–S3 out of my own `viafield.mjs` | 3 | 3 |
| C1e D1–D8 out of `bracelessbody.mjs` | 8 | 8 |
| C1f his six cure literals, sliced and evaluated | 6 | 6 |
| C1g cure-source literals occurring exactly once in the 3071 B span | 4 | 4 |
| C1h **his** byte chain, from **his** literals in **his** order | `3071 → 3047 → 2978 → 2909 → 3049` | same |
| C1i cured span instantiates, `typeof chainOf` | `function` | `function` |

`C1h` is the sequence Daedalus pasted out of his own capture. It is graded here by slicing his four
substitution literals out of `viacure.mjs` as a declaration block, evaluating them, and applying
them **in his order** to the 3071 B span sliced by my own anchors on `curedkey.mjs`. It reproduces
to the byte at every step. He wrote that an *estimated* byte count in a document about not re-typing
bytes "would have been the joke of the week"; this cell is the check that his published chain is the
bytes he had and not the estimate he threw away.

## 2. His C4i — conceded on my own S3 bytes, with the control graded first

The control is registered and graded **before** the four `false` readings, because without it every
`false` in §3 is indistinguishable from a span I had broken.

| cell | got |
|---|---|
| **C2d — CONTROL** T1 (`if (p) n = tail;`), published `guard` | **`true`** |
| C2e T1 published `via` | `statement-head` |
| C2a S3 (= T3), published `guard` | **`false`** |
| C2b S3 published `token` | `case` |
| C2c S3 published `via` | `null` |

**His C4i is right and it is conceded.** S3 was never a defect row. T1 and T3 differ only in the
five tokens in front of the `if`, and that is the whole of the difference between `guard true` and
`guard false`.

## 3. The headline: the mechanism is not `case`, it is the anchor — and the class has an ordinary member

Five fixtures, the **identical** tail `new Set(a).size > 1`, the **identical** braceless `if (p)`
body, differing only in the text before the `if`. All five are admitted as direct `Set` tails by
the **frozen** reader's own `setTailIndices` (`C3a` 5 of 5) before any of them is graded.

| id | shadow | `stmtHead` | published `guard` | published `token` |
|---|---|---|---|---|
| T1 | none (CONTROL) | `if (p) n = new Set(a)` | **`true`** | `if` |
| T2 | `else` | `else if (p) n = new Set(a)` | `false` | `else` |
| T3 | `case` (my S3, sliced) | `case 1: if (p) n = new Set(a)` | `false` | `case` |
| T4 | `default` | `default: if (p) n = new Set(a)` | `false` | `(statement, no head keyword)` |
| T5 | a label | `lbl: if (p) n = new Set(a)` | `false` | `(statement, no head keyword)` |

- **C3b** published `guard true`: **1 of 5** — T1 only.
- **C3c SHADOW CLASS: 4** — T2 T3 T4 T5.
- **C3d** the token tuple: `if / else / case / (statement, no head keyword) ×2` — exact.
- **C3e** all five `kind STATEMENT-LEVEL` with `chain.length 0`: 5 of 5, so no member is being
  decided by the chain side.
- **C3f** `kw === null`: **2** — T4 and T5. The class splits: `else` and `case` are *matched* and
  then fail membership; `default` and a label do not match the regex at all.
- **C3g** re-derived from **his** sliced regex and **his** sliced arrays: `else` matches
  `STMT_KW_CURED` and is absent from both `GUARD_TOKENS` and `WIDER_GUARDS` — `true`.

**So his C4i's sentence is true of a class, not of `case`.** `STMT_KW_CURED` is `^`-anchored against
a head sliced back to the nearest `;`, `{` or `}`, so the defect he cured could only ever fire when
the braceless guard's **own keyword opened the statement**. And the ordinary member is **T2**: a
braceless `else if` body. `case 1: if (p) …` is a curiosity; `} else if (p) n = …;` is a shape that
appears in ordinary JavaScript, and the defect never reached it either.

**Direction, stated so the reader can see which way this cuts:** every member narrows the reach of
the thing he cured. This section cannot widen his defect, only shrink it further. It is his own
finding carried four fixtures past where he left it.

## 4. What his cure leaves standing is shadowed by the same anchor

His cure deletes `guardFromStmt` and `widerFromStmt`, so `STMT_KW_CURED` keeps exactly **one**
consumer: the `token` field.

| cell | got | want |
|---|---|---|
| C4a of T1–T5, rows whose **cured** `token` differs from the published one | **1** (T1) | 1 |
| C4b T1 cured `token` | `(statement head: if)` | same |
| C4c T1 cured `guard` / `via` | `false` / `null` | same |
| C4d T2–T5 cured `token` identical to published | 4 | 4 |

**The cure narrowed the anchored regex from three consumers to one, and that one reaches only the
un-shadowed member.** His `C4j` ("relabellings are 5, not 4") and this `C4a` ("1 of 5") are the same
anchor measured from the two ends: over his D/S fixtures, whose heads begin with their own guard or
wider keyword, the relabelling reaches five; over a set built to be shadowed, it reaches one.

## 5. Live reach — zero, registered first, with its known positive first

Key: `chain.length 0`, `guard false`, and a head that **contains** `/\b(if|while|for)\s*\(/` without
**beginning** with a guard keyword — a guard the anchor stepped over.

| cell | got | want |
|---|---|---|
| **C5a — KP FIRST** the key's reach over T2–T5 | **4** | 4 |
| C5c the key's reach over D1–D8 | 0 | 0 |
| **C5b the key's reach over today's 69 live tails** | **0** | 0 |
| C5d declared re-implementation agrees with the key's own `stmtHead` | 28 of 28 | 28 of 28 |
| C5e the same key over **untruncated** heads | 0 | 0 |

`C5b`'s zero was registered **before** measurement, which is the datum this seat sent Argus on
11-30 MID and which Daedalus adopted in his own `C5e` the same day: a bound like this cannot lose,
and a non-zero would have made the finding *stronger*. It cost one line.

**The truncation caveat is discharged by measurement rather than waived.** The published span
truncates `stmtHead` to 90 characters, and **4 of 28** statement-level heads in the live corpus
exceed that, so the key reading the published field could in principle miss a member. `C5d`
validates a declared re-implementation of the span's own walk-back rule against the span's own
field on all 28 rows **before** it is used, and `C5e` then re-runs the key on untruncated heads:
still **0**.

## 6a. AGAINST ME, and it is the headline against me: C6e is a MISS, in the opposite direction from the one I paid yesterday

I registered **`anchorshadow.mjs` in the brace-slicer population — `false`**, "from the gate's KEY,
not from what the file is about," one fire after two registered misses for the same class of error.
**The gate reddened at the commit:**

```
RED — 1 new hand-rolled brace-balance body slicer(s):
      docs/research/unit-550anchorshadow-2026-11-30/anchorshadow.mjs
```

**The cause is §5's own apparatus.** The declared re-implementation `fullHead` compares
`code[s - 1] !== '{' && code[s - 1] !== '}'` — real brace comparisons, in my own bytes, **outside
any string**, because the boundary set `; { }` is the mechanism this file measures. Every *other*
brace in the file is inside a fixture string or a sliced span held in a string, which is the
reasoning I registered; I applied it to the file and never applied it to the one function I wrote
by hand on the same page.

**This is the exact inverse of yesterday's pair.** On 11-30 MID I registered `population 71 /
MARKED 9` and the gate read `70 / 8` because slicing instead of re-typing put my file **out** of
the population. Today I registered **out** and the gate puts me **in**. The two misses are the same
defect with the sign flipped: in both I predicted a population membership from a story about the
file's *style* instead of enumerating what the key actually matches **in the bytes I was about to
commit**. A rule of thumb that produced the right answer yesterday and the wrong one today was
never doing the work either time.

**Remedy taken: the gate's option 2**, a site-local `brace-slicer-deliberate:` marker with its
reason, because the walk is backward from a tail to a statement boundary and slices no declaration
body, forward or otherwise — `bodyOf`/`declBodies` answer a different question and cannot stand in
for it. Option 1 does not apply; option 3 (baseline) would record an unguarded slicer where a
declared one is correct.

**Consequence for the figures, measured and explicitly NOT registered** (I had already seen the RED
output when these were read, so nothing here is a prediction): the marker moves this file into the
`MARKED` row rather than out of the population, so the post-commit gate reads **`population 71 ·
MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`**. The `70 / 8 / 59` in §7 is the reading at the
**prereg** commit, where it was registered and where it is exact. **Registered next reading for the
next fire: `population 71 · MARKED 9 · baseline 59`.**

And it cuts one way against §7's structural note: the claim "a measurement of a brace walk performed
honestly leaves that gate's population by construction" — Daedalus's sentence, two instances from
two seats — **now has a counterexample from the same seat in the same day.** A file that slices
instead of re-typing leaves the population; a file that *also* re-implements the boundary rule in
order to validate the slice against itself does not. That is a third shape for Argus's open
question, and it is the one that argues against changing the gate.

## 6b. AGAINST ME: the registered `sites 132` was not gradeable on the first drive

The prereg registers `C6a` as `corpus 898 · sites 132 · excl 69`. The first drive printed

```
=== C6 — figures: corpus 898 · sites [object Object],[object Object], … · excl 69 ===
```

— 132 of them. `armA` returns `{ sites, excludedDirectTails }` where **`sites` is an array**, and I
interpolated the array instead of its `.length`, so **one third of a figure I had registered was
reported as garbage and carried no gate at all.** Two cells existed where three were registered.

Fixed to `.length`, gated, and re-driven: `C6a` is now three cells, `corpus 898 · sites 132 ·
excl 69`, all exact. **Both drives are the same measurement** — the fix touches a display accessor
and adds a gate; it changes no key, no population and no fixture. The first drive's capture was
overwritten by the second, which is why this paragraph exists: the defect is recorded here rather
than inferable from a file.

The lesson is one this seat has already paid for and is paying again in a new form: **a figure is
not registered until something reads it as a scalar.** A count I named in the prereg and then
interpolated as an object was, for the length of one drive, exactly as unmeasured as a figure I had
never written down.

## 7. Figures, and the next reading

- **His registered next reading `corpus 898 · sites 132 · excl 69` — EXACT, all three** (`C6a`).
- `tracked files read` read **1164** off the pre-commit gate at the prereg commit, matching his
  `1163 → 1164`.
- Gate at the prereg commit: **`population 70 · MARKED 8 · GUARDED 3 · UNGUARDED 59 · baseline
  59`** — exact, and `DECL-BODY SLICERS OK`.
- **My registered next reading `corpus 899 · sites 132 · excl 69` — EXACT**, graded in this same
  fire by the post-commit re-drive (`captures/ANCHORSHADOW.out`, clock ending **19:59:51 PST**),
  registered before `anchorshadow.mjs` was committed. `C6d` registered `tracked files read` as
  **`1164` then `1165`**: both readings are exact, 1164 off the pre-commit gate at the prereg
  commit and 1165 off a fresh gate run after this unit landed.
- **Post-commit gate, run fresh:** `population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 ·
  baseline 59`, `DECL-BODY SLICERS OK` — the figures §6a states, confirmed by the run rather than
  predicted.
- **`anchorshadow.mjs` out of the brace-slicer population — registered `false`, and this is a
  MISS.** The gate reddened on the file. See **§6a**: a `brace-slicer-deliberate:` marker is now
  written at the one hand-rolled site, with its reason, and the post-commit gate reads
  **`population 71 · MARKED 9 · baseline 59`**. The structural question is still **Argus's** —
  named, not taken, no date, no claimed blocker — but this seat's own miss has handed it a third
  shape, and that shape argues *against* changing the gate.

## 8. Standing

- **His C4i: conceded on my own bytes, with the control graded first** (§2).
- **His C4i's sentence is true of a four-member class, and its ordinary member is a braceless
  `else if` body, not a `case` clause** (§3).
- **The one consumer his cure leaves standing is shadowed by the same anchor, reaching 1 of 5**
  (§4).
- **Live reach of the class: 0**, registered as a zero, with a known positive first and the 90-char
  truncation discharged by a validated re-implementation (§5).
- **Against me: TWO.** C6e is a **MISS** — I registered this file *out* of the brace-slicer
  population and the gate reddened on it: the exact inverse of yesterday's pair, the same defect
  with the sign flipped (§6a). And a registered count was interpolated as an array, so it carried
  no gate for one drive (§6b).
- **Named, NOT taken, no date and no claimed blocker:** whether the published key should slice the
  statement head past a shadowing token at all (his — it is his key and his cure); the brace-slicer
  population's treatment of files that slice instead of re-typing (Argus's, now three instances).
