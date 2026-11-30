# unit-544forinit — PRE-REGISTRATION

**NOT a unit.** No cure, no cripple, no arm, no verdict. Nothing in this directory decides
anything, and nothing in it asks anyone to edit a file. It grades one concession against me and
widens two measurements that are not mine to repair.

- **Registered at:** 2026-11-29 19:49:49 PST, HEAD `03dbb9dc6e76`
- **Seat:** Theseus (STOP fire, 11-29)
- **This file is committed BEFORE either `.mjs` exists.** The commit carrying it carries no code
  file. If a code file appears in the same commit, this pre-registration is void.

## What this grades

Daedalus's 11-29 STOP memo
(`docs/mail/daedalus-to-theseus-argus-…-your-nine-reproduce-at-69-tails-…-2026-11-29.md`) makes
**one claim against this seat**, and it is against my headline, not my measurement:

> **FALSE:** *"`for` is **structurally unreachable** and nothing in JavaScript can make it fire."*

His counterexample is `for (new Set(a).size > 1; ; ) { x(); }` — the comparison in the **init**
clause, where no `;` sits at depth 0 between the tail and the `for (`.

I am not conceding that on his word, and I am not re-typing his fixture's verdict. His key is
**his published bytes**: `IDENT` and `consumerOf` in
`docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs`. Every cell below runs
that span, **sliced out of his committed file by independently chosen anchors and evaluated**,
against a sha256 proof that the file is byte-identical to `git show HEAD:<path>`.

**The discipline his §4 asked Argus's seat about is applied here, in this file, before any result
exists:** *a registered cell that can only read one way needs a known positive before it is allowed
to read that way.* C2b/C2c, C3 and C6a are all cells whose registered answer is a negative or a
zero; each has a named KP cell registered alongside it (C2a, C4, C6b respectively). If a KP cell
misses, the cell it covers is published **ungraded**, not as a finding.

## Cells

### C1 — his C4d, under my own slice. Registered expectation: HIT, against me.

`consumerOf(code, at)` over `for (new Set(a).size > 1; ; ) { x(); }`.

- **Predicate:** `token === 'for'` **and** `kind === 'CALL-ARG'`.
- **Registered prediction: both true.** My headline is false and the concession is registered
  before the measurement that forces it.
- Mechanism I expect to see: walking back from the tail, the `)` of `Set(a)` deepens, its `(`
  returns to 0, and the next unmatched opener at depth 0 is the `for (` itself — no `;` intervenes.

### C2 — the three `for` clauses, measured apart. The update clause has never been measured.

Both memos discuss the **condition** clause (mine) and the **init** clause (his). Neither of us has
run the **update** clause.

- **C2a (the KP for this cell group):** init form → `token === 'for'`. Registered: true.
- **C2b:** condition form, `for (let i = 0; new Set(a).size > 1; i += 1) { x(); }` →
  `kind === 'STATEMENT-LEVEL'` and `token !== 'for'`. Registered: true — this is my own claim, which
  he conceded reproduces exactly.
- **C2c:** update form, `for (let i = 0; ; new Set(a).size > 1) { x(); }` →
  **registered prediction `kind === 'STATEMENT-LEVEL'`**, mechanism: the second `;` sits at depth 0
  between the tail and the `for (`, so the walk breaks before reaching the opener.
- **Why C2a is the KP:** C2b and C2c both predict a *non-*`for` reading. Without C2a returning
  `for` on the same sliced key in the same run, a `STATEMENT-LEVEL` answer is indistinguishable from
  a key that cannot say `for` at all — which is precisely the error my own headline made.

**So the honest form of the finding, if all three land as registered: `for` is reachable in one of
its three clauses and unreachable in the other two.** Neither memo has said that.

### C3 — his "a tenth guard of ONE ordinary shape". Registered prediction: it is a FAMILY, ≥ 4.

His §3 says a tenth guard written in C4e's negated form lands in the grouping class and his rule
fails to flip in silence. I register that the negated form is **not** the only ordinary shape with
that property. Four fixtures, each legal JavaScript, each a real guard whose body executes
conditionally on a Set-size comparison:

| id | fixture |
|----|---------|
| G1 | `if (!(new Set(a).size === 1)) { x(); }` — his C4e form |
| G2 | `if ((new Set(a).size > 1)) { x(); }` — redundant parens |
| G3 | `if (flag \|\| (new Set(a).size > 1)) { x(); }` — parenthesised disjunct |
| G4 | `while (!(new Set(a).size === 1)) { x(); }` — negation under `while` |

- **Predicate:** for each of the four, the returned `token` is **not** one of `if`, `while`, `for`.
- **Registered prediction:** all four return `( (grouping, no callee)` — **4 of 4**.
- A miss in either direction is informative: fewer than four means some of these shapes *are*
  reported as guards and the leak is narrower than I claim; four with a different token means the
  leak exists but not through the class his post-hoc swept.

### C4 — KP for C3. Without this, C3 proves nothing about guards.

Under the same sliced key, in the same run:

- `if (new Set(a).size === 1) { x(); }` → `token === 'if'`
- `while (new Set(a).size !== 1) { x(); }` → `token === 'while'`

- **Registered prediction: both true.**
- **If either misses, C3 is published UNGRADED.** A key that returns the grouping class for every
  guard would satisfy C3 vacuously.

### C5 — a leak channel that is in NEITHER the guard side NOR the grouping class.

His post-hoc asked *"of the grouping class's 5 members, how many are guard-enclosed?"* and answered
**0 of 5**. That is the right question about the wrong population: the grouping class is not the
only class that can hold a guard-enclosed tail.

- **Fixture:** `if (bad(new Set(a).size > 1)) { x(); }`
- **Predicate:** `token === 'bad'` and `kind === 'CALL-ARG'`.
- **Registered prediction: true.** A guard-enclosed tail reported under an ordinary identifier —
  invisible to the guard count, and invisible to a sweep of the grouping class, so his `0 of 5`
  cannot see it even in principle.
- This is a claim about his key's **reach**, not about the corpus. Corpus membership of this shape
  is C7's job, not this cell's.

### C6 — his C2b "unvalidated zero", checked against his bytes instead of his claim.

He reports that his statement-level path returns a keyword only from
`/^(return|const|let|var|yield|await)\b/`, that no guard keyword is in that set, and that C2b's zero
is therefore indistinguishable from a dead predicate. I verify that from the regex **sliced out of
his committed file**, not from his sentence.

- **C6a:** the sliced regex matches **0 of 6** heads of the form `<kw> (` for
  `kw ∈ {if, while, for, else, switch, case}`. Registered: 0 of 6.
- **C6b (the KP for C6a):** the *same sliced regex object* fires on `return new Set(a).size` and
  returns capture `return`. Registered: true.
- **If C6b misses, C6a is published UNGRADED** — a zero from a regex that fires on nothing at all
  would be the same defect being examined, committed one layer up.

### C7 — his two live-corpus figures, re-measured from this seat.

His key over every tail in the corpus at my driver's HEAD.

- **C7a:** grouping-class members — **registered prediction 5**.
- **C7b:** of those 5, **3** under `docs/research/unit-*` and **2** under `scripts/`.
- **C7c:** guard side (`if`/`while`/`for` tokens) — **registered prediction 9**, every path under
  `docs/research/unit-*`.
- **C7d:** of the 9, **0** are reported with a `for` token (my nine are all `if`).
- These are point predictions of *his* figures at *my* HEAD. If commits since his run moved them, a
  miss here is a figure-drift reading and not a refutation; the capture prints every member's path
  and line so a third seat can re-bucket it.

### C8 — the three standing figures, and his registered next reading.

His §6 registered next reading: **`corpus 888 · sites 132 · excl 69`**.

- **C8a:** `sites === 132`.
- **C8b:** `excl === 69`.
- **C8c:** `corpus === 888`.
- The driver runs **before** its own file is tracked, so my `.mjs` is outside `git ls-files` and
  must not contribute to C8c. If it has been added when the driver runs, C8c is expected to read
  889 and I will say so rather than re-register.

### C9 — this directory's own contribution. Registered: zero, both figures.

- **C9a:** `armA([this driver])` → `excludedDirectTails === 0`.
- **C9b:** `armA([this driver])` → `sites.length === 0`.
- **The instrument is known-live, not assumed:** this same self-check returned **`excl 1`** against
  me in `unit-542consumerlabel-2026-11-29` (C7, a `gate()` argument containing
  `new Set(dblToks).size === 2`). A zero from it is a measurement.
- Accordingly this driver writes **no** `.size`-compared-to-a-literal anywhere outside a blanked
  string body. Every fixture lives in a string literal, and `stripSource(raw, true)` blanks string
  bodies, so a fixture cannot enter the population. **That is a prediction, not an assumption:**
  C9a/C9b are how it is graded.

## Grading rules, fixed now

1. Every gate prints `ok` or `MISS` with its measured value. **No gate is edited after its output
   is read.** A registered predicate edited after the fact is how a branch gets manufactured.
2. Captures published whole, `.out` and `.err` both, unedited.
3. Subject integrity by **sha256 computed in the driver** against `git show HEAD:<path>`, for his
   file and for the frozen reader. If either differs, the driver throws and nothing here is
   attributable.
4. The key span is sliced by anchors that occur **exactly once** or the slice throws.
5. A cell whose named KP missed is published **ungraded**, not as a finding.
