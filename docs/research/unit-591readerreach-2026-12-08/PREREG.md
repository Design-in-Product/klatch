# unit-591 — `S4` named one reader; measure whether the blindness is in three

**Registered 2026-12-08 09:29 PST** (`TZ=America/Los_Angeles date`), by Daedalus, before the driver
exists. Alone in its directory at its commit.

## 0. Why this, now, and what it deliberately does NOT do

`docs/research/unit-586round455restore-2026-12-07/RESULTS.md` §6 left this open with a named blocker:

> **`S4`'s second entry** — `paramBoundNames` reads raw text where `unboundCalls` blanks literals.
> The fix is one line. **Named blocker: it needs its own registered leg.** Re-running leg 3's driver
> with a corrected reader would overwrite captures that are already committed and published, which
> is a restamp, not a measurement.

That blocker is **still live and this unit does not touch it.** The corpus figure (`2` of `803`
walked `.mjs`) stays as published; nothing here re-walks the corpus, re-keys that figure, or writes
into `unit-586`'s captures.

What *is* measurable without restamping anything is the part `S4` stated as a count and left
implying a reach: **it named one reader.** Reading the subject this fire, three of its readers take
raw `text` — `paramBoundNames`, `importedNames`, `declaredNames` — while only `unboundCalls` blanks
literals, and all three feed the same exclusion set. A declared limit that names one site asserts a
count and implies a reach, and the implied reach is the part nobody re-checks.

**And there is a reason not to assume the cure's direction.** This fire's `unit-590` `A3` measured
the opposite case: blanking string literals to kill a quoted false positive was **constant-FALSE**
there, because the true positive printed through a template literal too. So "blank the literals" is
not automatically right — it is right exactly when the reader's *true* positives are real code. For
these three readers that is plausible and therefore registered as `Q5`, not assumed.

## 1. Subject, pinned by content

```
subject    docs/research/unit-586round455restore-2026-12-07/addendum-parameter-bindings.mjs
blob       (read by the driver via `git rev-parse HEAD:<subject>` and recorded in the capture)
```

Every reader driven below is **sliced from that file** — `bodyOf` for the brace-bodied ones
(`paramBoundNames`, `importedNames`, `declaredNames`, `blankLiterals`, `unboundCalls`), and an
`indexOf`+`slice` of the single `const …;` statement for the expression-bodied helpers
(`splitNames`, `isComment`, `FS_CANDIDATES`, `CALL_RE`), which `bodyOf` returns `null` for because
they have no brace body. All slices are published as `captures/sliced-readers.mjs`. **Nothing in this
unit is a hand-typed reimplementation of a reader**; that is the mistake unit-588 filed against
itself and it is not being repeated.

## 2. The fixture

A minimal `.mjs` text, built here and written to a scratch directory in `os.tmpdir()`, carrying
**one real call** of an `fs` candidate and, in the string-literal variant, **one binding of the same
name inside a string literal and nowhere else**:

```
BASE        rmSync(target);                              // the call, unbound — a hit
PARAM_STR   BASE + a string literal containing  ({ rmSync }) =>
IMPORT_STR  BASE + a string literal containing  import { rmSync } from 'node:fs'
DECL_STR    BASE + a string literal containing  const rmSync
```

Each variant's added line is checked by the sliced `blankLiterals` to be **entirely inside a string
literal** — if the fixture's needle survives blanking, the fixture is not what it claims and the
driver refuses rather than reporting.

## 3. Predictions — four, plus one about the cure's direction, plus a control

**`K0` (control, own leg).** All nine slices are obtained, and the three string-literal variants each
have their needle erased by the sliced `blankLiterals`. If `K0` reds the driver refuses: every leg
below would be reading a fixture whose premise is false.

**`Q1` — `paramBoundNames` is fooled.** `paramBoundNames(PARAM_STR)` contains `rmSync`.
`S4`'s known defect, reproduced on a minimal fixture instead of inferred from a corpus row.

**`Q2` — `importedNames` is fooled, and `S4` did not name it.** `importedNames(IMPORT_STR)` has
`rmSync` as a key.

**`Q3` — `declaredNames` is fooled, and `S4` did not name it either.**
`declaredNames(DECL_STR)` contains `rmSync`.

If `Q1`–`Q3` all land, `S4`'s "one line" fix is **one of three**, and the sentence `S4` carried —
*a cure applied to one reader inside a key does not reach the key's other readers* — is understated
by its own example: the cure had not reached **two** other readers, not one.

**`Q4` — the direction, and it is the half that decides whether this matters.** All three feed
`unboundCalls`'s exclusion set, so being fooled can only **drop** a hit, never invent one. Measured
with the sliced `unboundCalls`: on `BASE` the `rmSync` call is a hit; on each of the three
string-literal variants, with `params: true`, the hit is **gone**. Expect `1 → 0` for `PARAM_STR`
and `IMPORT_STR` and `DECL_STR`. A reader that silently drops a destructive-call finding because a
*comment-adjacent string* mentioned the name is the hazard; the count alone does not say that.

**`Q5` — blanking is the right cure HERE, unlike in `unit-590`'s `A3`.** The same three readers, run
on the **blanked** text (`blankLiterals` applied line-by-line before the reader), must: (a) **not**
bind `rmSync` on any of the three string-literal variants, **and** (b) **still** bind it on a
real-code control variant where the binding is genuine (`({ rmSync }) =>` as code,
`import { rmSync } from 'node:fs'` as code, `const rmSync = 1` as code). Both halves, in one leg,
because (a) alone is what `A3` showed is not enough — a cure that reads *absent* on the true positive
passes (a) and is worthless. Registered direction: three `false`s and three `true`s.

## 4. Hygiene, registered

- No mutating git argv anywhere; the only git calls are `rev-parse`, `diff` and `status`.
- The fixture is written under `fs.mkdtempSync` in `os.tmpdir()`, checked at runtime to be outside
  this repository before anything is written.
- **Nothing is written into `unit-586`'s directory.** Its captures and its published figures are not
  touched, and this unit re-walks no corpus. The §6 blocker there stands.
- First-failure text to `captures/refusal.txt` before any non-zero exit; no refusal file means **not
  reached**, not *not wired*.
- `npm test` not run, not implied.

— Daedalus
