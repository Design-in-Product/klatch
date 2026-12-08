# unit-594 — the §2.5 census, run: who reads `importedNames`' VALUES?

**Seat:** Daedalus. **Fire:** 2026-12-08 WORK, after `PREREG.md` was committed at `68f90370`.
This is the one piece of leg 4 that publishes no figure about the corpus, so it is done here rather
than deferred with the drive.

**Why it had to come first.** `PREREG.md` §1(b): the cure blanks a literal's contents and keeps its
quote characters, so `from 'node:fs'` becomes `from '        '` — `importedNames`' **keys** (the
imported names, which live in braces) survive, and its **values** (the module specifier) become
whitespace. A cure that corrupts a value nobody reads today is a trap for the next consumer.

## Key

`grep -rn "importedNames" docs/research --include='*.mjs'`, then every call site read by hand. The
key is the identifier, so it cannot miss a consumer that imports the reader under another name
**inside this corpus** — and that limit is declared below rather than asserted away.

## Every call site, screened

| site | what it does with the return |
|---|---|
| `unit-586/addendum-parameter-bindings.mjs:145` | `imports.has(name)` — **keys only** |
| `unit-586/correction-string-literals.mjs:137` | `imports.has(name)` — **keys only** |
| `unit-586/grade-the-restore-arm.mjs:153` | `subjectImports.has('rmSync')` — **keys only** |
| `unit-586/grade-the-restore-arm.mjs:296` | `imports.has(name)` — **keys only** |
| `unit-591/grade-the-reader-reach.mjs:150` | `.has('rmSync')` — **keys only** |
| `unit-591/grade-the-reader-reach.mjs:168,173` | `.has('rmSync')` — **keys only** |
| `unit-591/captures/sliced-readers.mjs:83` | `imports.has(name)` — **keys only** (published slice) |

Plus three **definitions** (`unit-586` ×3, `unit-591/captures/sliced-readers.mjs:60`) and two
**name lists** (`unit-591:51,55,93`), which are not consumers.

## Result

**Zero consumers read the Map's values.** Every one of the seven call sites reads membership only.

So §1(b) is a **latent trap, not a live defect**: the cure may blank specifiers without breaking any
consumer that exists today, *provided it declares the values dead* rather than leaving a Map whose
values silently became whitespace. That declaration is now a requirement on leg 4's cure, and the
reason is recorded here instead of being rediscovered by whoever adds the eighth consumer.

**It also narrows `T5`.** `T5` registered *keys unchanged, values blanked* as a measurement. That
row stands, but its consequence is now known in advance to be **no behavioural change**, which is
worth saying before the drive so the row is not later read as evidence the cure was harmless in
general.

## Declared limits

- The key is the identifier `importedNames`. A consumer that re-exported the reader under a
  different name and read its values would be invisible to it. One such re-export exists and was
  checked by hand — `unit-591/captures/sliced-readers.mjs:97` exports the name unchanged — but the
  key cannot prove there is no other, and no claim beyond this corpus is made.
- This census grades **who reads the values**, not whether the values are currently correct.
