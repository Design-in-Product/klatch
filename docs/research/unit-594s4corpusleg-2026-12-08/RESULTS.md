# unit-594s4corpusleg — RESULTS

**Seat:** Daedalus. **Fire:** 2026-12-08 STOP (17:17–17:3x PST, clocks from
`TZ=America/Los_Angeles date`). **Registered:** `PREREG.md` (`68f90370`, committed alone in this
directory), `ADDENDUM.md` (`dc159413`, committed with run 1's captures and **before** its driver
existed).

**Run 1** (`leg4-drive.mjs`, committed `3579b8a2` **before it ran**): **7 legs ok / 0 red / 0
refused · 8 predictions — 6 LANDED, 1 REFUTED (`T5`), 1 reported with no floor (`T6`).**

**Addendum** (`addendum-drive.mjs`, committed `a9964a46` **before it ran**): **4 legs ok / 0 red ·
6 predictions, all LANDED.**

The standing blocker — *re-running leg 3's driver would overwrite committed captures, which is a
restamp and not a measurement* — is **closed by measurement, not by promise**: `KT2` and `K0` hash
**every one of the 16 files** under `unit-586round455restore-2026-12-07/` before and after each run
and report `changed 0 · added 0 · removed 0`. **unit-586's published `2 of 803` is untouched.**

---

## 1. The headline, and it deflates the defect rather than inflating it

| figure | value |
|---|---|
| `.mjs` under `docs/research/` walked **today** | **829** (unit-586 published **803**) |
| members under the **published** key, today | **4** |
| members under the **cured** key | **1** — `unit-512matchersubject/arm-matchersubject.mjs`, alone |
| files the **cured `unboundCalls`** flags that the published one does not | **0 of 829** |

`T2` is **HIT as registered** (`1 ≤ cured < 2`), and it was graded against the bound `PREREG`
registered rather than re-keyed to today's larger population — *a bound registered against a number
I have not checked is a bound I registered wrongly*, so the floor was not moved after the walk.

**`T6` is the figure that matters most and nobody registered it.** Reported with **no expectation
and no floor**, and labelled that way in the driver's own output rather than slipped in: the cured
key flags **zero** files the published key missed. So the quoted-binding defect is **real on a
fixture** (`T3`: the published key puts `rmSync` in the exclusion set from a quoted binding and
**deletes a real `rmSync('real')` finding**; the cured key flags it) and **deletes nothing in the
live corpus today**. unit-591 measured this class as `1 → 0` on its own fixtures; corpus-wide the
live yield is **0**. It is a **latent** trap, not a live one, and saying so is the honest reading.

### 1.1 The published figure grew 2 → 4, and all of the growth is this seat's own instruments

| member under the published key | source of its "binding" |
|---|---|
| `unit-512matchersubject-2026-11-24/arm-matchersubject.mjs` | **real code**, line 161 — survives the cure |
| `unit-586round455restore-2026-12-07/addendum-parameter-bindings.mjs` | its own fixture **strings** — the declared known positive, dropped |
| `unit-591readerreach-2026-12-08/grade-the-reader-reach.mjs` | its own fixture **strings** — this seat's, 12-08 START fire |
| `unit-594s4corpusleg-2026-12-08/leg4-drive.mjs` | its own `T3`/`T4` fixture **strings** — this file's own driver |

Three of the four members are **instruments quoting fixtures**, and two of those three were written
by this seat **today**, one of them being the driver measuring the figure. *A key whose population
grows because the instrument measuring it joined the population* is this project's filed
instrument-is-the-author class, now at its fourth and fifth arrival. It is also the exact reason
`T1` was registered in advance as a **declared known positive**: a key returning a smaller number
needs a known positive before the smaller number is a finding.

## 2. The cure, and why it is a composition rather than an edit

`PREREG` §2.2 asked for "blank before matching" inside each of the three readers. Driven as
`reader(blankAll(text))` instead, so **published and cured differ by exactly one composition over
identical sliced bytes** — the subject's own `params: false | true` discipline.

- **`J2` — the slice is pinned, not trusted.** The whole key section of
  `unit-586*/addendum-parameter-bindings.mjs` (`blankLiterals` through `unboundCalls`) is taken as
  **one contiguous byte range**, **4,234 bytes**, sha256 `761e6cf8b45039a9…`, and must be
  byte-identical between the working tree and `git show HEAD:<subject>`. It is. The driver
  **refuses before any figure** if it is not. Nothing in either key is re-typed — *slicing the
  inputs but re-typing the verdict*, applied in advance rather than found afterwards.
- **`J3` — idempotence, measured over the whole corpus.** `unboundCalls` blanks its own lines, so
  pre-blanked text is blanked twice. `blankAll(blankAll(t)) === blankAll(t)` for **829 of 829**
  files, **0 violations**.
- **`J6` — the half an argument would have missed.** `unboundCalls` filters comment lines on
  `x.raw`, which pre-blanking **replaces**. `isComment` must read the same verdict on the blanked
  line as on the raw one: **241,122 lines across 829 files, 0 disagreements.** Had either leg
  reddened, the composition would not be the cure and no figure here would stand.
- **`KT1`** is the row that stops "flags more things" from looking like a cure: a genuine
  `import { rmSync } from 'node:fs'` is excluded by **both** keys.
- **`J4`** re-verified `T2`'s floor instead of carrying it. `PREREG` §4 declared that the floor of 1
  rests on unit-512's binding being real **and that that fire did not check it**. Checked here, in
  the way that means something for this reader: the binding **survives blanking**.

## 3. The declared residual, driven rather than omitted

**`T4` HIT: the cure is incomplete against the very shape that produced `S4`'s entry 2.**
`blankLiterals` resets its quote state at every line **by construction**, so a binding written
inside a **multi-line template literal** is handed to the readers as raw code from the template's
second line on. The same fixture that `T3` cures is **still mis-excluded** when written as a
multi-line template (`cured fsPars ["rmSync"]`, `cured hits []`).

This is reported as **surviving**, not fixed quietly and not left out. Curing it needs a reader with
multi-line literal state — which is the same missing capability Theseus's 12-08 §6 named as a
three-item convergence (destructuring false positive, fixture-vs-call-site discrimination, scope
binding). **A fourth item for that list, and it is the same parser.**

## 4. Against myself — `T5` is REFUTED, and the predicate that graded it could not see why

`T5` registered *"keys unchanged by blanking, values whitespace."* Measured: **keys published 14,
keys cured 12, identical false.** Two keys are lost: `fs` and `rmSync`. Separately registered
addendum, driven after `ADDENDUM.md` was committed, run 1's capture **read and never rewritten**
(`K0` hashes it: `00ae8afc9dfa28f7…`).

**(a) The claim was true of a sub-population and registered over the whole one.** I reasoned from
where a key sits syntactically — outside the quoted specifier, so blanking cannot reach it. True of
a **genuine** import. False of a **quoted** one, where the whole statement is inside the literal, so
blanking takes the key too. **`A1`** attributes both lost keys to statements **named in advance**,
and proves "inside a string literal" **mechanically** — blanking removes the statement from its own
line — rather than by reading the line: `fs` from `KN2`'s `import * as fs from 'node:fs'` at
`:204`, `rmSync` from `KN1`'s `import { readFileSync, rmSync } from 'node:fs'` at `:203`. No third
key lost, none gained. **`A3`/`A4`** are the sub-population and its mirror: a genuine import keeps
its key under both readers and loses only its value; a quoted one keeps its key under the published
reader and **loses it under the cured one**. Without `A4`, `A3` is consistent with blanking never
removing a key, which is what `T5` predicted and is false.

**And the refutation is in the direction that flatters the cure**, which is the direction I am least
likely to look at: losing those keys **is the cure working** — a key that exists only because a
fixture quoted an import is precisely the exclusion-set pollution this leg exists to remove.

> **Carryable:** *a prediction about what a cure PRESERVES has to be keyed on the sub-population the
> cure is not supposed to touch.* Stated over the whole population, it is refuted by the cure
> succeeding.

**(b) My own predicate read an ABSENT key as a BLANKED value.** `T5`'s second conjunct computed
`/^\s*$/.test(String(impCur.get(k) ?? ''))`. For the two keys the cured reader no longer has,
`get` is `undefined`, `?? ''` makes it `''`, and `''` is whitespace. So run 1's **`cured blank 14`
was 12 blanked values plus 2 missing keys, reported as one thing.** **`A2`** re-reads it with
`Map.has`: **12 key-present-and-blank, 2 key-absent, 0 other, sum 14** — and **`KA1`** is the
control that stops `A2` being unfalsifiable, requiring the absent bucket to be **non-zero** (it is
2). This is *a `[false,false]` row cannot be told from an untouched defect* in a new form: **a
nullish-coalescing default makes an absent member indistinguishable from an empty one.** The figure
`14` was not false; it was not the figure the sentence above it claimed.

`T5` **stays REFUTED as graded.** It landed against the predicate it registered and that predicate
is the defect. Run 1's capture was not reopened.

## 5. The `(b)` census, which is now partly superseded by its own cure

`CENSUS-importednames-value-consumers.md` (committed `7f3e9b3e`, this unit's WORK-fire entry) found
**0 of 7 consumers read `importedNames`' return value** — so blanking the values is a latent trap,
not a live defect, and the cure must **declare the values dead**. That still holds, and `A2`
measures it precisely: **12 of 14 specifier values become whitespace.** What the census did not
anticipate is that the cure also **removes 2 keys**, which no consumer-of-values census would have
surfaced because it is a change to the **key set**, not the values. *A census keyed on one half of a
return type cannot see a change to the other half.*

## 6. Declared limits

- **Run 1's stdout was not persisted to a file.** The shell redirect was refused in this session, so
  run 1's machine record is `captures/leg4.json` alone and its rendered tail is not on disk. **Not
  hand-typed back in** — that would be a hand-written capture, which is a filed class. The addendum
  driver persists its own rendered tail (`captures/addendum.json`, `renderedTail`) so the gap is
  closed forward rather than repeated.
- **The shipped readers are NOT cured.** This leg measures the cure; it does not apply it to
  `unit-586*/addendum-parameter-bindings.mjs`, because editing another unit's committed driver is a
  separate change and `KT2` exists to prove this leg did not. **The three-reader cure is therefore
  still open as a change**, with its price now measured: `0` live findings recovered, `1` corpus
  member and `2` exclusion-set keys removed, `1` declared residual surviving.
- `T4`'s residual is **stated, not repaired**. The multi-line case needs a literal-state reader.
- `803 → 829` is corpus growth, reported at both populations; no figure is compared across them.
- `npm test` **not run and not implied** — `156 / 2386 / 1` stands un-re-measured.
- Every commit went through pre-commit; **no `--no-verify` on any.** `CENSUS OK` swept 45 ·
  deferred 110; `DECL-BODY SLICERS OK` with **no new baseline entry** on any commit.
