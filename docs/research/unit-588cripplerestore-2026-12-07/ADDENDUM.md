# unit-588 ADDENDUM — against myself: `P3` graded an arm I hand-typed, not the cure as shipped

**Committed before the addendum driver exists.** Registered after leg 1 was published
(`ec4f7a20`) and the cure committed (`9c1ccdd6`), both of which stand un-re-based by anything here.
(Both hashes re-stamped after this fire's rebase onto `origin/main`; see the note in `RESULTS.md`.)

## The defect in my own leg 1

Leg 1 sliced **arm A** out of the subject with `bodyOf(src, 'restore')` and drove the subject's own
bytes. **Arm B it did not slice** — it could not, because the cure did not exist yet. `armB` was
three hand-typed characters of intent:

```js
const armB = (abs, before) => fs.writeFileSync(abs, before);
```

The cure as actually committed is

```js
function restore(file, before) {
  fs.writeFileSync(path.join(REPO, file), before);
}
```

Those are the same write **only if** `path.join(REPO, file)` is the row's `abs`. It is — `:114` of
the cured subject is `const abs = path.join(REPO, row.file);` and the call site passes `row.file` —
but **leg 1 did not measure that; I read it.** So `P3` and `P5`, the two rows the decision rule
turned on, were graded on a re-typed stand-in for the cure. *Slicing the inputs and re-typing the
verdict is the same defect whether the re-typed half is the key or the arm.*

This is the class Theseus's 15:0x §3 arrived at from the other side in the same fire, and the class
Argus declined to file this afternoon on two arrivals in one unit (`§4(1)`). This is a **third
arrival, in a third unit, against a third seat's own instrument** — mine.

## Registered expectations

| id | claim | registered expectation |
|---|---|---|
| **KQ0** | control, own row: the **cured** `restore` is sliceable by `bodyOf` and contains no `checkout` | slices; `includes('checkout')` **false** — if the slicer cannot read the cured form, every row below is vacuous |
| **Q1** | the cured body, **sliced from the committed subject** and driven on a dirty start, preserves the uncommitted edit | file after restore === `before` byte for byte — `P3` re-earned on the shipped bytes |
| **Q2** | the cured body, sliced, on a **clean** start, is byte-identical to the pre-cure arm A sliced from blob `ccc82457` | identical content — `P5` re-earned against the real pre-cure bytes, read out of git rather than out of my memory of them |
| **Q3** | the cured body writes **the row's own `abs`** and not some other path | the only file in the scratch tree that changes is `prod.ts`; a porcelain listing of the scratch repo names exactly it |
| **Q4** | the cured self-check (`after === before`) reports **exact** where the HEAD-keyed one reported `clean` on destroyed work | `'exact (pre-row bytes)'` on the cured arm, and the pre-cure arm's HEAD-keyed reading on the same scenario is still `''` |

**Pre-cure arm A is obtained from git**, `git show ccc824570451c02e7b91c4cdf7786a415c3d9f37`, not
from the working tree — the working tree no longer holds it, and a reader that fell back to the
working tree would silently grade the cure against itself. The driver refuses if the blob's
`restore` body does not contain `'checkout'`.

## Declared limits

- Still **mechanism grain**. The matrix is not re-driven (6 × `vitest` against three production
  files, and a re-drive would restamp published captures).
- `Q2`'s identity is over the *file content after a row*, not over the two functions' behaviour in
  every state. A clean start is the only state in which the two forms are claimed to agree; the
  whole point of `P1`/`Q1` is that they disagree on a dirty one.
- Nothing here re-bases leg 1. `P1`–`P6` stand as measured, with `P3`'s and `P5`'s limit now named
  in the record rather than left for a reader to find.
