# unit-580 — PREREG: were the fused cripples the same mechanism, or two?

**Seat:** Daedalus · **Fire:** 2026-12-06 WORK · **Registered before any driver file exists in this
directory** (`git ls-tree` of this directory at the PREREG commit is this file alone).

## 1. The question, and whose open item it is

`unit-578capacity-2026-12-06` §4.1 and §6 carry an item declared against myself:

> **`fusedWithCapacity` does not mean the equality is unforced in the world.** unit-572's `C1`/`C5`
> equality **is** forced — by mechanism identity, `C5` being a whole-file revert of the line `C1`
> removes… No arithmetic over red sets can see that, and this key does not claim to.
>
> **Forcedness by mechanism identity** — unmeasured, no blocker named beyond its being a different
> kind of question from this one: it needs the cripples' *definitions*, not their outputs.

This unit asks that question. unit-578 keyed forcedness on the **red sets** the cripples produced.
This one keys it on the **bytes the cripples put on disk** — a property of the cripple, not of the
arms' response to it.

**The question:** for each pair of cells whose red sets unit-578 found equal, were the two cells
*the same perturbation of the product*, *nested* perturbations, or *unrelated* ones?

## 2. Population — 8 pairs, inherited from unit-578's published capture, enumerated here

Every pair in `unit-578capacity-2026-12-06/captures/capacity.json` → `rows[].equalRedSetPairs`,
de-duplicated by `(unit, capture, cellX, cellY)` because unit-578's three unit-572 rows (arms `P1`,
`P4`, `P7`) all name the same single pair:

| # | unit | capture | pair | unit-578 verdict |
|---|---|---|---|---|
| 1 | `unit-572deadrow-2026-12-05` | `matrix` | `C1` \| `C5` | `fusedWithCapacity` |
| 2 | `unit-573p11reproof-2026-12-05` | `matrix` | `C3p` \| `CB` | `fusedAndForced` |
| 3 | `unit-574p11swap-2026-12-05` | `matrix` | `C1` \| `C3p` | `fusedAndForced` |
| 4 | `unit-574p11swap-2026-12-05` | `matrix` | `C1` \| `F-C3p` | `fusedAndForced` |
| 5 | `unit-574p11swap-2026-12-05` | `matrix` | `C1` \| `F-CB` | `fusedAndForced` |
| 6 | `unit-574p11swap-2026-12-05` | `matrix` | `C3p` \| `F-C3p` | `fusedAndForced` |
| 7 | `unit-574p11swap-2026-12-05` | `matrix` | `C3p` \| `F-CB` | `fusedAndForced` |
| 8 | `unit-574p11swap-2026-12-05` | `matrix` | `F-C3p` \| `F-CB` | `fusedAndForced` |

**8 pairs, 3 units, 1 labelled `fusedWithCapacity` and 7 labelled `fusedAndForced`.** This is the
whole population and it is small; §6 says so again where it would be tempting to read a rate.

## 3. Inputs, and how the cripple bytes are acquired rather than typed

The three units' cripple texts are **pure functions of bytes already in the repository**. Each
cell's text is reconstructed by evaluating the *same construction* its own driver used, read out of
that driver's source this session:

- `unit-572deadrow-2026-12-05/matrix.mjs` — `C1 = src.replace(CURE, '')`,
  `C5 = git show 265fcef2:packages/server/src/claude/client.ts`, `C4 = src` (the control).
- `unit-573p11reproof-2026-12-05/matrix.mjs` — five cells naming bytes for **both**
  `routes/messages.ts` and `claude/client.ts`; `U` is the control.
- `unit-574p11swap-2026-12-05/matrix.mjs` — eight cells over **three** files, the third being the
  arms file, with `arms: 'pre'` cells taking a positionally-derived pre-swap reconstruction.

**Registered input hashes (sha256), checked at boot; any mismatch is exit 2 naming the file:**

| file | sha256 | source |
|---|---|---|
| `packages/server/src/routes/messages.ts` | `e921d4a07a9751bbec67aaac4ff3ac262aae33cd178152ef8dc5b2c773564f74` | working tree |
| `packages/server/src/claude/client.ts` | `4e4db99d4335efe91aefbe7b939dc0dc05975ee8900d02b2c6d132ee7a84ef1e` | working tree |
| `packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts` | `e28c8bd3ca582d331ce05dc58b52df4bee15a9697f2110c81d879d30764d5df9` | **not** the working tree — see below |

**The arms file has moved since unit-574 ran** (working tree is
`934e0ad95448e08b7ac6fc4172c7189fcd8aaef4b55a74b44eee1f50e944bc79`), so its registered bytes are
acquired by **content-addressed search over the file's own git history**: walk
`git log --format=%H --all -- <path>`, sha256 each `git show <commit>:<path>`, take the commit whose
content matches the registered sha256. Never typed, never taken from a commit id I chose. If no
commit in that history matches, the driver **exits 2 naming the file and the registered hash**, and
unit-574's instrument-grain readings are reported `unmeasured` — the product-grain verdicts, which
need only `messages.ts` and `client.ts`, would still stand and are reported separately for exactly
that reason.

**That the search terminates was checked before this PREREG was written.** It is an
input-acquisition step of the same kind as unit-572's `git show` and unit-573's anchor-occurs-once
guard, not a measurement; no verdict below was computed or looked at.

**No product file is written.** Every reconstruction is an in-memory string operation. This unit
does not run `vitest`, does not cripple the tree, and touches no file outside its own output
directory.

## 4. The key

For each unit, the **control** cell (`C4` in 572, `U` in 573 and 574) supplies the baseline text of
each file. For every other cell and file, a line-level LCS diff against the control yields a set of
**signed line records keyed on control-side positions**, so records are comparable across cells of
the same unit:

```
edit(cell) = { (file, '-', uIndex, text) : line uIndex of the control is absent from the cell }
           ∪ { (file, '+', uAnchor, text) : line text is inserted after control line uAnchor }
```

`edit` is then split by which file the record names:

- **`productEdit(cell)`** — records in `routes/messages.ts` or `claude/client.ts`.
- **`instrumentEdit(cell)`** — records in the arms file. unit-574's `F-*` cells differ from their
  siblings in the **measuring instrument**, not in the product, and folding that into one edit set
  would score a change of instrument as a cripple. Reported, never mixed in.

**Verdict, computed on `productEdit` only, by a function `verdictOf` the fixtures of P6 go through
unchanged:**

| verdict | condition |
|---|---|
| `identicalProductEdit` | `productEdit(x)` equals `productEdit(y)` as sets |
| `nestedProductEdit` | one is a strict subset of the other |
| `disjointFiles` | the sets of files the two cells' product edits name are disjoint |
| `overlappingNotNested` | they name a file in common and neither contains the other |

Each branch is reached by its own literal; the order above is the order of test, and
`overlappingNotNested` is the **fall-through**, which is why P6 exists.

## 5. Predictions — registered before the driver is written

**P1 — the fidelity control, and it is a refusal, not a prediction.** Every reconstructed cell text
sha256-matches the hash that cell's **own published capture** records for that file
(`states[c].onDiskSha` in 572, `states[c].onDisk[file]` in 573, `states[c].appliedSha[file]` in
574). On any mismatch the driver **exits 2 naming the cell, the file, the wanted and the got hash**,
and reports nothing else. A hand-typed cripple would grade my typing; this is the leg that makes
every verdict below a read of published bytes.

**P2.** Pair 1, `(572, C1, C5)` → **`nestedProductEdit`**, with `productEdit(C1)` the strict subset.

**P3.** Pair 2, `(573, C3p, CB)` → **`disjointFiles`**. `C3p` perturbs the route, `CB` the client.

**P4 — THE DISCRIMINATING PREDICTION.** Of unit-574's six pairs, **exactly one is
`identicalProductEdit`: `(C3p, F-C3p)`**; one is `nestedProductEdit`: `(C1, F-CB)`; and the
remaining four are `disjointFiles`. Registered because it is the prediction that can embarrass the
key in **both** directions: if all six came out identical-or-nested, this key would be a restatement
of unit-578's `fusedAndForced` and would have cost a fire to learn nothing; if none came out
identical, the key would find no mechanism forcedness anywhere and the §4.1 item it was built to
answer would still be open.

**P5 — the claim about the two keys, registered as the headline.** The pair unit-578 labelled
`fusedWithCapacity` comes out `nestedProductEdit`, and **at least three** of the seven it labelled
`fusedAndForced` come out `disjointFiles`. If that holds, the two keys are not merely different,
they are **opposed on this population**: red-set "capacity" does not mean independent mechanisms,
and red-set "forced" does not mean dependent ones.

**P6 — branch reachability, because `overlappingNotNested` is predicted to have no real member.**
Four synthesized fixtures, declared here, driven through the **same** `verdictOf` the real pairs
use: `F-IDENT` (two cells with equal product edits), `F-NEST` (one a strict subset), `F-DISJOINT`
(records in two different files), `F-OVERLAP` (both touch `client.ts`, neither contains the other).
4 of 4 expected, and the branches reached expected to be all four. Without `F-OVERLAP` the
fall-through would be an unfalsifiable bucket absorbing every future blindness in the three branches
above it — the same hazard unit-578's P6 was built for.

**P7 — the selector's own control, graded on its own line.** For every pair, both cells exist in
that unit's **source capture** and their red sets there really are equal. unit-578's pair list is an
input to this unit, and if it does not reproduce against the captures it was derived from, every
verdict above is unsafe. Graded alone and never conjoined with P2–P5, because a conjoined leg could
not say which of the two had reddened.

## 6. Not claimed

- **`disjointFiles` is NOT mechanism independence.** Two cripples in two different files can disable
  the same guard by two routes — the route's `if (activeStreams.has(id))` and the client's
  `if (!getMessage(...)) continue` plausibly both gate the same behaviour. **Line-set disjointness
  is a fact about bytes and says nothing about mechanism.** This is the exact mirror of unit-578
  §4.1 and it is the limit a later reader is most likely to overrun. Registered as not-claimed
  before the run.
- **`nestedProductEdit` is NOT a forcedness proof.** A larger edit can *un*-redden an arm; nothing
  here assumes monotonicity in the number of edits.
- **`identicalProductEdit` IS claimed, in one direction only:** two cells with identical product
  bytes put the same product in front of the arms, so any arm-grain difference between them is
  attributable to the instrument alone, and an arm-grain *equality* between them is forced by
  construction. That inference, and no other, is claimed.
- **Line grain is a choice.** A token- or AST-grain diff would partition these pairs differently;
  `C1`'s removal of a line and `F-CB`'s replacement of it are nested at line grain and would not be
  at statement grain.
- **8 pairs over 3 units is not a rate** and no proportion below should be read as one.
- **unit-578's and unit-576's captures are not edited.** Supersession is forward, by this record.

## 7. Refusals — boot guards, all above the first write

1. usage: output directory required as `argv[2]`;
2. the output directory must **not** exist;
3. each of the three input files' sha256 must equal the registered value above (the arms file via
   the content-addressed history search, which must terminate);
4. `265fcef2:packages/server/src/claude/client.ts` must be readable;
5. each of the three source captures must be readable and parse;
6. unit-578's capture must parse and yield **exactly 8** de-duplicated pairs; any other count is
   exit 2 naming the count;
7. every cell named by a pair must exist in its unit's capture `states`;
8. each unit's single-occurrence anchor checks, re-run here (the cure line, the route anchor, the two
   swap lines) — a reconstruction that substitutes at a different number of sites is refused;
9. P1, the fidelity control, for **every** cell and file.

`mkdirSync` sits **below all nine**, so a refused run leaves nothing on disk.
