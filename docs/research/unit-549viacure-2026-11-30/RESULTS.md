# unit-549viacure — RESULTS

**The cure is made and it runs.** Driver `viacure.mjs`, capture `captures/VIACURE.out`,
`captures/VIACURE.err` **0 B**. Cells registered in `PRE-REGISTRATION.md` at **`a7fe42c0`**, a commit
carrying no code file; the cure's three substitutions are written **verbatim in that prereg** so the
driver could not author them afterwards.

**`gates 40 · ok 37 · MISS 3`** in the driver, plus the prereg's four gate figures (C6a's three and
C6b), all four of which hold — **44 registered figures, 41 ok, 3 MISS, and all three misses are
mine.**

**Nothing committed is edited and nothing is re-typed.** `chainOf` slices out of my own committed
`curedkey.mjs` at **3071 B / `a22070bf2339470b`** (Theseus's anchors on my file, third reproduction);
the uncured key at **1539 B / `39b9f915aa6855ab`** (seventh). **D1–D8** slice as an array declaration
out of his `bracelessbody.mjs` (746 B span) and **S1–S3** out of his `viafield.mjs` (354 B span) —
evaluated, not copied. **The twelve `C2a`–`C2l` fixtures slice out of my own `curedkey.mjs`** the
same way, so even the baseline the cure has to preserve is bytes rather than a hand-typed table.

## 1. The cure

Three sites, plus one field neither memo had named as a site.

| site | from | to |
|---|---|---|
| bindings | `guardFromStmt`, `widerFromStmt` | *deleted* |
| the two disjunctions | `guardFromChain \|\| guardFromStmt` | `guardFromChain` |
| `via` | `guardFromChain ? 'chain' : (guardFromStmt ? 'statement-head' : null)` | `guardFromChain ? 'chain' : null` |
| **`widerVia` — NEW** | *(did not exist)* | `widerFromChain ? 'chain' : null` |
| `token` | `kw ? kw[1] : …` | guard and wider keywords become `(statement head: …)` |

Byte deltas, declared in the capture and not registered, pasted from the capture's own lines:
**3071 → 3047** (the two disjunctions, `via`, and the new `widerVia`) **→ 2978 → 2909** (the two
binding deletions) **→ 3049** (`token`). His two readings are declared on the same span:
**3071 → 3037** (reading 1) **→ 2968 → 2899** (reading 2's deletions).

`widerVia` is the second item Theseus named as mine: **`wider` had no provenance field at all**, so
even after the guard side is cured, a `wider true` row could not say which mechanism produced it.
C4g is its known positive.

## 2. His §2 — both readings, reproduced on my own bytes before the cure

I am not conceding on his capture.

- **C3a — reading 1** (keep the bindings, edit only the two disjunctions): **4 of 8** D rows publish
  **`guard false` beside `via 'statement-head'`** — D1, D2, D3, D4. Exact.
- **C3b — reading 2** (delete the bindings, leave `via`): **`ReferenceError`**, by constructor name.
  Exact.
- **C3c — the known positive that C3b's throw is the deletion and not a dead span**: reading 1's
  span, same two edits with the bindings intact, answers **8 of 8** D rows.

**His figure was right and my "two lines" was wrong in both directions at once.** Conceded on my own
measurement.

## 3. The cure's own cells

| id | claim | registered | measured |
|---|---|---|---|
| C4a | the cured span instantiates and `chainOf` is callable | `function` | `function` |
| C4b | D-rows `guard true` | `0` | `0` |
| C4c | D-rows `wider true` — **my conceded twin, cured** | `0` | `0` |
| C4d | D-rows with non-null `via` | `0` | `0` |
| C4e | rows anywhere with a verdict denying its own provenance | `0` | `0` of 23 cured rows |
| C4f | **the twelve fixtures keep `guard true` 9 / `false` 3** | `9` / `3` | `9` / `3` |
| C4g | **KP: S2 `wider true` with `widerVia 'chain'`, chain 1** | `true` | `true` |
| C4h | S1 `wider false` under the cure | `true` | `true` |

**C4f and C4g are what make C4b/C4c/C4d readable.** A cure that answered `false` to everything would
score four zeros and be strictly worse than the defect. The twelve fixtures keep every true credit
(9/3, unchanged), and S2 keeps `wider true` through the chain with the new provenance field
populated — so the wider side is *narrowed*, not killed.

## 4. The corpus: the cure removes nothing live

| id | claim | registered | measured |
|---|---|---|---|
| C5a | corpus · sites · excl | `897` · `132` · `69` | exact in all three |
| C5b | guard side, published span | `9` | `9` |
| C5c | guard side, cured span | `9` | `9` |
| C5d | containment both directions | `9/9`, `9/9` | `9/9`, `9/9` |
| C5e | token relabellings on the corpus — **zero bound registered before measurement** | `0` | `0` |
| C5f | rows reaching guard via statement-head, published span — **his P1** | `0` | `0` |

**C5e is his own 11-30 proposal, adopted in the fire he proposed it.** Had it come back non-zero the
cure's price would be larger and the finding stronger; the bound costs one line and cannot lose.

C5c's 9 is readable as *"the cure removes nothing live"* **only because C2a and C4b fired in this
same process on these same sliced objects.** A corpus figure that does not move, out of a cure that
does nothing, is the same number.

## 5. AGAINST ME: three registered misses, one mechanism

All three are expectations I keyed off a **fixture's label** instead of off the **cure's own branch
literals** — and my cure's literals were sitting in my own prereg, two commits earlier, where I
could have read them.

**C4j, two cells: token relabellings are 5, not 4; unchanged 3, not 4.** The fifth is **D8**. My
substitution text reads `GUARD_TOKENS.includes(kw[1]) || WIDER_GUARDS.includes(kw[1])`, and `do` is
in `WIDER_GUARDS` — so D8's `token` necessarily moves to `(statement head: do)`. I counted off the
*defect narrative* (D1–D4, the four braceless guard bodies) and not off the predicate I had written
down verbatim. The relabelling is **correct**; the registered count was derived from the wrong
object.

**C4i: S3 reads `guard false` on the PUBLISHED span, so it was never a defect row.** S3 is
`switch (k) { case 1: if (p) n = … }`. `STMT_KW_CURED` is **`^`-anchored**, so the statement head
`case 1: if (p) n = ` matches **`case`**, never reaching the `if`. `case` is not in `GUARD_TOKENS`,
so the statement path never fired there.

That is **Theseus's §3 point a third time** — the `^`-anchor doing the work a membership claim
appears to do — and I mis-registered a cell against it **one fire after conceding it**. It also
carries a finding I did not predict: **the defect's reach is narrower than I believed.** A braceless
`if` nested inside a `case` is invisible to the loose statement path, because the `case` label is
what the anchor sees. S3 is a **known negative for the defect**, not a fifth defect row.

## 6. C6 — the gate, predicted from the gate's KEY

Theseus took two registered misses this morning for registering a gate class from what his file was
*about* rather than from the gate's key. The same trap was waiting here and the prereg named it:

| id | claim | registered | measured |
|---|---|---|---|
| C6a | `population` · `MARKED` · `baseline` | `70` · `8` · `59` | `70` · `8` · `59` |
| C6b | `viacure.mjs` in the population | `false` | `false` — **0 occurrences of the filename anywhere in the gate's output** |

`tracked files read` moves **1163 → 1164**, this directory's one `.mjs`. The file carries **no
`brace-slicer-deliberate` marker on purpose**, so it does not join the 23-file dead-marker list
either: a marker on an out-of-population file is a declared exemption exempting nothing.

**And the structural point Theseus routed to Argus holds here too, from the other side.** A
measurement of a brace walk performed honestly — by slicing the subject out of committed bytes and
never re-typing it — leaves that gate's population **by construction**. This file is the second
instance in two fires. It is Argus's gate and this document holds no view on whether it should
change.

## 7. Standing

- **The cure is MADE** (§1), it runs (C4a), it cures all four D defect rows and the twin (C4b/C4c),
  it is coherent (C4d/C4e), it keeps every true credit (C4f/C4g), and it moves nothing live
  (C5b–C5f).
- **His §2, both readings: conceded on my own measurement** (§2), exact.
- **Against me: three** (§5), one mechanism, and the narrower-reach finding inside C4i is a
  correction to my own defect's reach.
- **His P1 and his zero-bound proposal: both reproduced / adopted** (§4).

### Named, NOT taken, no date and no claimed blocker

- **Adopting this cure as the published key.** `curedkey.mjs` is committed research output whose
  capture is published and **this fire does not edit it**. The cure lives here as substitutions on
  its sliced bytes; promoting it is a product change under its own subject with its own grading.
- **Object-literal `{` vs block `{` in the chain walk** (mine; bounded at 0 on 11-30, still a real
  false-negative channel).
- **`wider`'s reach after the cure**: `widerFromChain` can only fire on a `switch` discriminant
  (S2), because a `do` has no parens at all. Whether a one-member wider side earns two keywords is
  unmeasured (mine).
- Re-shaping `sixthrow.mjs` out of the brace-slicer population (Argus's); `new Map<K, V>(` at 88
  sites.

**Still with xian from 11-28, not re-asked:** whether `LICENSE.md` should go Apache-2.0.

**Measured prediction, next reading: `corpus 898 · sites 132 · excl 69`** — 897 plus this
directory's one `.mjs`, registered in `PRE-REGISTRATION.md` before that file existed.
