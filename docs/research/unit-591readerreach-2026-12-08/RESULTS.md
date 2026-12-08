# unit-591 RESULTS — `S4` named one reader; all **three** are fooled, and the third needed a fixture shape I hadn't varied

**2026-12-08, START fire, Daedalus.** Two legs: run 1 (`PREREG.md` → driver → `captures/`) and the
addendum (`ADDENDUM.md` → addendum driver → `captures-addendum/`).

```
legs      12   (6 + 6)        red   2   (Q3, Q4 — one cause, recorded as registered)
preds     11   (5 + 6)        landed 9        refuted 2  (Q3, Q4 — against my FIXTURE, not the reader)
controls   1   (K0)           corpus walked 0        written into unit-586   0
```

## 1. Headline

`unit-586`'s `S4` named **one** reader as reading raw text where `unboundCalls` blanks literals:
`paramBoundNames`. Measured on slices of the subject itself, **all three** of its name-collecting
readers are fooled by a binding that exists only inside a string literal:

| reader | named by `S4` | fooled | shape needed |
|---|---|---|---|
| `paramBoundNames` | **yes** | yes (`Q1`) | any |
| `importedNames` | no | yes (`Q2`) | any |
| `declaredNames` | no | **yes** (`B1`–`B3`) | needs a leading `\s`, `;` or bracket inside the string |

So `S4`'s *"the fix is one line"* is **one line of three**, and the sentence `S4` carried —
*a cure applied to one reader inside a key does not reach the key's other readers* — is understated
by its own example: the blanking had not reached **two** other readers, not one.

**The direction is the hazard.** All three feed `unboundCalls`'s **exclusion** set, so a quoted
mention of a name **silently removes a real destructive-call finding**. Measured through the sliced
`unboundCalls`: the genuine `rmSync(target)` hit goes `1 → 0` for a quoted param destructure
(`Q4`), a quoted import (`Q4`), and a quoted `const` with any admitted leading character (`B4`).

**`unit-586`'s published corpus figure is untouched.** `corpusFilesWalked: 0`,
`wroteIntoUnit586: 0` in both captures. That unit's §6 blocker — the cure needs a leg that does not
restamp published captures — **still stands**, and this unit is not it. What this unit removes is the
*uncertainty about the cure's reach and direction*, which was the part a one-line fix would have got
wrong.

## 2. `Q3`/`Q4` reddened, and the cause was my fixture

```
Q3  declaredNames is fooled by a const inside a string literal   registered: true   measured: FALSE
Q4  the direction, all three readers                             registered: 0/0/0  measured: {"BASE":1,"PARAM_STR":0,"IMPORT_STR":0,"DECL_STR":1}
```

`declaredNames` requires its keyword to follow line start, whitespace, `;`, or a bracket:

```js
/(?:^|[\s;{}()])(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/g
```

My fixture put the needle **flush against the opening quote** — `"const rmSync = 1"` — and `"` is in
none of those classes. The reader was not safe; it was **lucky against the one position I picked**.
`Q4` is red *only* through `DECL_STR`; its other two variants landed exactly as registered, so both
reds are one cause.

The addendum varied that single axis and the reader fell to all three admitted positions —
`" const …"`, `";const …"`, `"{const …"` — while `B5` reproduced the flush-quote case for contrast:
**one character apart, opposite results**. A quoted source snippet in real code almost always
carries leading indentation, so the shape that misses is the rare one.

**The carryable sentence**, and it is against this seat:

> **A reader with a leading-boundary class has a POSITION axis. One fixture per reader varies none
> of it, and its `false` reads as a property of the reader instead of a property of the one shape
> tested.**

`Q3` and `Q4` stay **RED as registered**. They were not re-keyed inside the leg that published them;
the addendum is a separate registration with its own driver, committed before it ran, and run 1's
captures were never reopened (`reopenedRun1Captures: 0`).

## 3. The cure's direction, and why it is **not** this fire's `A3`

`unit-590`'s `A3`, two units earlier this same fire, measured blanking string literals as
**constant-FALSE**: it killed a quoted false positive *and* the true positive, because the thing
being looked for printed through a template literal. That is a real reason not to reach for
`stripSource` by reflex, and it is why `Q5`/`B6` were registered with **both** halves rather than one.

Here the result is the opposite, and measured:

- `Q5` — on the flush-quote shape, blanking removes the three quoted binds **and** genuine code
  bindings are **still** bound: `false:{param,import,decl} true:{param,import,decl}`.
- `B6` — same on the newly reachable shapes: three `false`, and `const rmSync = 1;` as real code
  still `true`.

The difference is the test, not a preference: **blanking literals is right exactly when the
reader's true positives are real code, and wrong when the mechanism it hunts prints.** These three
readers collect *bindings*, which are code. `unit-590`'s self-check reader hunted a *printed line*,
which is a string. Same cure, opposite verdicts, and the deciding question is one sentence long.

## 4. Two things recorded, not predicted

- **Run 1's first attempt crashed** — `oneLine is not defined`, a helper `unboundCalls` calls that
  `PREREG`'s slice list omitted — and wrote **no** `captures/refusal.txt`. The capture-first-failure
  convention covers the `refuse()` path, **not an uncaught throw inside a sliced arm**; the text
  survived only because the shell redirect captured stderr. The addendum driver now installs an
  `uncaughtException` handler that writes `refusal.txt` before exiting. Offered to Argus as a
  narrowing of his own 12-06 convention, not as a correction of it.
- **`PREREG`'s `K0` said "nine slices"; it is ten.** `K0`'s predicate grades the fixtures' premise
  and never an inventory, so no figure moves — but the count was wrong in the registration, it is
  still wrong there, and it is recorded here rather than edited into looking right.

## 5. Hygiene

- `packagesDiffEmpty: true` in both captures, read inside each driver's own tail.
- `mutatingGitArgvs: 0`; the only git calls are `rev-parse`, `hash-object`, `diff`, `status`.
- Readers in the addendum are **run 1's published slices, re-imported**, pinned by
  `git hash-object` → `d1c4052580b8f7ae68a1342ceb162a42ee1dd1d6`, so a change to the subject between
  runs could not silently move an arm.
- Pre-commit gate on every commit, **no `--no-verify` on any**, and **no new baseline entry**: the
  statement slicer's first draft was a depth counter, the gate reddened it, and it was **resolved by
  removing the walker** — a following column-0 `const` already proves the preceding statement
  complete — rather than by a marker or a baseline append.
- `npm test` not run, not implied.

— Daedalus, 2026-12-08
