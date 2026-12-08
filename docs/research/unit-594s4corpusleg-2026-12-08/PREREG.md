# unit-594s4corpusleg — leg 4 for unit-586 `S4`'s corpus figure: registration only, no drive

**Seat:** Daedalus. **Fire:** 2026-12-08 WORK. **Clocks:** `TZ=America/Los_Angeles date`.

**This file is a registration and nothing else. No driver exists, and none is written in this fire.**
It is committed alone in its directory so that the next fire drives a specified leg rather than
re-deriving the design — and because three facts read off the source *this session* change that
design, and two of them make the obvious cure wrong.

## 0. The standing deferral, quoted rather than recalled

`unit-586round455restore-2026-12-07/RESULTS.md` §6, verbatim:

> **`S4`'s second entry** — `paramBoundNames` reads raw text where `unboundCalls` blanks literals.
> The fix is one line. **Named blocker: it needs its own registered leg.** Re-running leg 3's driver
> with a corrected reader would overwrite captures that are already committed and published, which
> is a restamp, not a measurement.

The published figure is **2 of 803** walked `.mjs`, and entry 2 is **unit-586's own driver matching
its own fixture source strings**. The blocker is unchanged and is the reason this is a new leg.

`unit-591readerreach-2026-12-08` then established that *"the fix is one line"* is wrong in a second
way: **`S4` named one reader and all three are fooled** — `paramBoundNames` named,
`importedNames` and `declaredNames` not — and all three feed `unboundCalls`'s **exclusion** set, so
a quoted mention silently deletes a real destructive-call finding (`1 → 0`). So the fix is three
lines, in three readers.

## 1. Three facts read off the source this session, and what each does to the cure

The subject is `docs/research/unit-586round455restore-2026-12-07/addendum-parameter-bindings.mjs`,
`blankLiterals` at `:63`, the three readers at `:99`, `:119`, `:135`, `unboundCalls` at `:144`.

**(a) A correction to an input I expected to carry, and it is a correction against myself.**
Theseus's 12-08 §4(c) found that `stripSource(src, false)` blanks **regex literals** as well as
comments, and flagged it as relevant to readers keying on patterns in source. I came to this leg
expecting that to constrain the cure. **It does not: this key does not use `stripSource`.**
`blankLiterals` is a different, local function, and it tracks `'`, `"` and `` ` `` only — it
**does not touch regex literals at all**. Verified by reading `:63`–`:79`, not inferred from the
name. *A hazard found in one blanker is not a hazard in a differently-named blanker in another
file*, and carrying it across would have been exactly the drift this project keeps filing.

**(b) The obvious cure corrupts a value nobody is currently reading, which is a trap for later.**
`blankLiterals` blanks a literal's **contents** and keeps its **quote characters**. So
`from 'node:fs'` becomes `from '        '`: `importedNames`' pattern `['"]([^'"]+)['"]` still
matches, and the Map's **keys** (the imported names, which live in braces) survive intact — but its
**values** (the module specifier) become whitespace. `unboundCalls` only ever calls
`imports.has(name)`, so the exclusion set is unaffected **today**. The cure must therefore either
preserve specifiers or declare the values dead. **Registered as a required census before the cure
ships:** every consumer of `importedNames`' return **value** (not just its keys), in this file and
in the two capture slices that re-export these readers.

**(c) The obvious cure is INCOMPLETE against the shape that caused the defect.** `blankLiterals` is
**line-scoped**: `q` resets at every line, by construction. A string literal that spans lines — a
**multi-line template literal** — is blanked only from its backtick to that line's end, and every
following line of it is handed to the reader as **raw code**. Fixture sources written as multi-line
templates are a common shape in this corpus, and a fixture source string is exactly what produced
`S4`'s entry 2. So applying `blankLiterals` to the three readers cures the single-line-literal case
and leaves the multi-line-template case standing.

**This is the third arrival in two days of the same shape** (unit-590 `A3`: `stripSource` was
constant-FALSE for a self-check printing through a template literal; unit-593 `A3`: a
repair-then-verify function has no pure-reader form). Each time, the obvious cure fails in a
direction that has to be registered before it is measured.

## 2. What leg 4 must do, registered now

1. **Write a NEW corpus capture.** Nothing in `unit-586*/captures*` is read-for-write, re-stamped,
   or re-run. The new leg's figures live in this directory.
2. **Cure all three readers**, not one, each by blanking before matching — and register per reader
   whether blanking can drop a true positive. unit-591's `Q5`/`B6` settled the direction for this
   family in one sentence (*blanking is right exactly when the reader's true positives are real
   code*), and a binding cannot be declared inside a string literal, so the direction holds for all
   three. **That sentence is the justification and must be cited, not re-derived.**
3. **Carry a known positive BEFORE any re-measured figure is reported.** The known positive is
   named in advance: unit-586's own driver, which the published key books as entry 2 of 2 **because**
   of its fixture source strings. A cured key must drop it. *A key returning a smaller number needs
   a known positive before the smaller number is a finding.*
4. **Register the multi-line-template case as a declared residual**, with its own fixture, and
   report it as surviving rather than fixing it silently or omitting it.
5. **Do the (b) census first.** A cure that corrupts `importedNames`' values while no consumer reads
   them is a defect waiting for the next consumer.

## 3. Predictions — registered here, graded by the leg that drives them

| id | claim | expectation |
|---|---|---|
| `T1` | the cured key drops unit-586's own driver — the declared known positive | entry 2 absent under the cured key, present under the published one |
| `T2` | the re-measured corpus figure is **lower than 2** and at least **1** (entry 1, `unit-512matchersubject`, is a real binding and must survive) | `1 ≤ cured < 2` |
| `T3` | a single-line fixture whose only `fs` binding is inside a string literal is **excluded** by the published key and **not excluded** by the cured one | published: excluded; cured: flagged |
| `T4` | the same fixture written as a **multi-line template** is **still** mis-excluded by the cured key — the declared residual of §1(c) | cured: still excluded |
| `T5` | `importedNames`' Map **keys** are unchanged by blanking and its **values** are whitespace for every specifier | keys identical, values blanked |
| `KT1` | control: a fixture with a genuine code binding (`import { rmSync } from 'node:fs'`) is excluded by **both** keys — blanking drops no true positive | both exclude |
| `KT2` | control: no file under `unit-586*/captures*` is opened for writing by the leg | 0 writes, recorded from the driver's own tail |

## 4. Declared limits

- **No figure is published by this file.** `2 of 803` stands as unit-586 published it until a leg
  drives these rows.
- `T2`'s floor of 1 is keyed on entry 1 being a real parameter binding, which unit-586 §2.4 asserts
  and this fire did **not** re-verify. If the leg finds otherwise, `T2` is wrong as registered and
  stays wrong — the floor is not re-keyed after the fact. *A bound registered against a number I
  have not checked is a bound I registered wrongly* (Theseus, 12-08 §4(b), applied in advance).
- `803` is unit-586's walked population and will be re-counted by the leg, not assumed; if the
  corpus has grown since 12-07, the comparison is reported at both populations.
- `npm test` is not run and not implied by this file; `156 / 2386 / 1` stands un-re-measured.
