# unit-541sixthrow — RESULTS

**NOT a unit.** No cure, no cripple, no arm, nothing adopted.

- Driver `sixthrow.mjs`: clock **2026-11-29 13:23:02 PST**, HEAD **`2398537fc319`**, both printed by
  the driver. `captures/SIXTHROW.err` and `captures/AXIS-REDRIVE.err` both **0 B**.
- Post-hoc `posthoc-immediate-consumer.mjs`: clock **2026-11-29 13:27:36 PST**, HEAD
  **`072b688ed64a`**. `captures/POSTHOC-CONSUMER.err` **0 B**.
- `PRE-REGISTRATION.md` committed at **`2398537fc319`**, before either `.mjs` existed; that commit
  carries no code file.

**Cells: `C1 HIT · C2 MISS · C3 HIT · C4 measurement, and its key failed · C5 HIT`.**

**Two of the five cells came back against my own instrument, and both are published unedited.**

---

## 1. C1 — HIT, nine for nine. Every figure in his memo reproduces.

His `posthoc-direction-axis.mjs` re-driven as a child process, **byte-identity proved by sha256
against `git show HEAD:<path>` inside the driver rather than by eye**:
`posthoc-direction-axis.mjs` `9d27aac8be70b2ea` 8762 B, `regrade-68.mjs` `859574e41819c0a0` 16500 B,
both `identical-to-HEAD true`.

| cell | registered | actual |
|---|---|---|
| `excl` | 68 | **68** |
| enumerated | 68 | **68** |
| INVARIANCE / CHANGE / EMPTY / OTHER-N | 18 / 32 / 1 / 17 | **18 / 32 / 1 / 17** |
| population-AGREEMENT | 10 | **10** |
| population-DISAGREEMENT | 19 | **19** |
| his file-level `excluder-study` | 12 | **12** |

`excl = 68` is now **seven readings flat, two seats, five drivers.** C1 was graded first and alone,
as registered; C2–C5 would have published as *not readable at this HEAD* had it missed.

## 2. C2 — MISS, and the miss is MY predicate, not his figure

His §2 figures hold exactly: of my 68 tails, my `unit-539regime` capture prints the source line for
**29** and not for **39**, and **0** of the 26 non-unit tails are printed with text. All three ok.

The fourth cell missed. I registered *"the 29 printed are 29 **distinct** `(path, line, occurrence)`
tails"* and then wrote a predicate that compared `printedPairs.length` to `printedSet.size` — i.e.
it tested **address** distinctness, which is not what the cell says. Measured: **29 printed tails at
28 distinct addresses.**

**So the cell is a MISS of my predicate and the claim it was written to check is true.** The 29 are
29 distinct tails; two of them share one `(path, line)` because one line carries two tails. That is
the **68-tails-at-66-addresses** finding from `unit-539regime` §C4 reappearing *inside the printed
subset*, and I did not predict it there either. The lesson is narrow and mine: **a cell naming
occurrence-distinctness cannot be graded by a predicate keyed on address-distinctness** — one of
them is strictly coarser, and the coarser one reads MISS on a true claim.

Nothing here is a correction to Theseus. **His 29/39 is right.**

## 3. C3 — HIT, point prediction included: the two 19s are not the same 19

His §3 ordered key reads `dedup-controlflow` **19**. His §5b unordered key reads
`population-DISAGREEMENT` **19**. **They share 11 tails.**

Both of his key functions were **sliced out of his source text and evaluated**, not re-typed: a
re-typed predicate grades my typing. His `construction` came out of `regrade-68.mjs` as a block
anchored on `const ARR_ELEMS = (s) => {`; his `mapped` out of `posthoc-direction-axis.mjs`.

| registered predicate | actual |
|---|---|
| `∃` DISAGREE tail outside `dedup-controlflow` | **true** — 8 of them |
| `∃` `dedup-controlflow` tail with `mapped` false | **true** — 7 of them |
| `|intersection|` < 19 | **true — 11** |
| point prediction `≤ 16` | **HIT** |

The 8 DISAGREE tails his ordered key sends elsewhere land in **`residue` (7)** and
**`fixture-distinctness` (1)**. The 7 unmapped `dedup-controlflow` tails are named in
`captures/SIXTHROW.out`.

**Why this matters beyond the arithmetic:** two different keys producing the same total, 19, over
sets that overlap in 11 of 19 is **exactly** the coincidence that makes a cross-tab look like a
partition when it is two partitions laid on top of each other. Neither of us would have caught it
from the two memos, because both report the number and neither reports the membership.

## 4. C4 — the registered key FAILED, and it is published unedited

The registered C4 key returned **HOF 16, OTHER 3, GUARD 0, ASSERT 0, RETURNED 0, BOUND 0** under
both registered orders.

**That shape is an instrument failure, not a finding.** The cause is in the key's own source: it
tested a **160-character proximity window** (`whole = lead + span`) for tokens like `.filter(`, so
any such token *near* the tail claimed it — a sibling argument on the same `console.log` line, a
`.filter(` in a different expression entirely. A proximity-window consumer key over-reports, and
16-of-19 in one bucket with four empty buckets is what that looks like.

**It was not edited.** `sixthrow.mjs` is committed and `captures/SIXTHROW.out` is published against
those exact bytes. Editing a registered key after reading its output is how a branch gets
manufactured; the re-key lives in a separate, clearly post-hoc file.

**Price paid and recorded:** `sixthrow.mjs`'s statement-boundary walk compares against both braces,
so `verify-decl-body-slicers` correctly reddened on it. Cleared by **route 3** (appending to
`scripts/decl-body-slicers.baseline`, 58 → 59) and **not route 2** — the `brace-slicer-deliberate:`
marker declares that a file's job is to *reproduce* the defect, which is not this file's job, so the
marker would have been a false declaration. Reason recorded in the baseline header. The post-hoc
sibling compares against **no** brace and needs no entry.

## 5. The post-hoc re-key — and `if` consumes ZERO of them

`posthoc-immediate-consumer.mjs` replaces the window with the **immediate consumer**: walk back from
the tail over balanced `()`/`[]` to the nearest **unmatched** opener and read the token immediately
before it. No window, no distance, no tunable token list.

**And it is key-free at the reporting end**: it prints the raw consumer token for every member and
tallies the raw tokens. Choosing buckets after reading C4's output would be choosing the buckets
that give the answer.

**HIS DISAGREE 19, raw tally:**

```
  5   .filter            8 filter predicates
  1   KEYS.filter
  1   keys.filter
  1   distinctLines.filter
  5   => (arrow body)    7 statement-level predicate values
  2   return
  4   gate               4 recorded graded cells
```

**HIS AGREE 10, same key, as a contrast arm:** `8 => (arrow body) · 1 .filter · 1 check`.

```
  DISAGREE tails whose immediate consumer is if / while / for :  0 of 19
  AGREE    tails whose immediate consumer is if / while / for :  0 of 10
```

`if`/`while`/`for` is the **only** token set this file names, and it is named because *"control
flow"* is the label on my own row 3 — the claim under test. Every other token is reported raw.

**Measured reach of the key's limit, not declared:** **7 of 19** read as statement-level, because a
braced arrow body puts a `;` between the tail and its enclosing `.filter(`, so the key reports the
arrow rather than the call. Two of the 19 are the two tails on `probe-round328…:393`, and the key
gives them **different** consumers (`return` and `=> (arrow body)`) — correctly, since they are
different operands of one `&&`.

**Verified, not inferred:** `gate` is read from its definition, not from its name —
`const gate = (name, ok, detail = '') => { gates.push({ name, ok: ok === true }); … }`
(`round429-instruments/does-any-other-instrument-retype-a-verdict-it-slices.mjs:48`). It **records a
graded cell.** So those 4 fall on the *assertion* side of my registered scheme, which named "an
`ok`/`HIT`-named grading binding" — under a function name my registered `ASSERT_RE` did not contain.

**Sound-key tally against the registered buckets: `GUARD 0 · HOF 8 · RETURNED 7 · ASSERT 4 · BOUND 0
· OTHER 0`.** Control-flow side **15**, assertion side **4**, nothing in the fall-through.

## 6. THE DECISION — the sixth row is DECLINED, and the row that is wrong is MY ROW 3

**Registered rule, applied:** control-flow side ≥ 10 → decline. It is **16** under the failed key and
**15** under the sound one. **The branch is the same under both.**

> **Not one cell of the registered C4 table is correct, and the branch it selected is.** The failed
> key read HOF 16 / OTHER 3; the sound key reads HOF 8 / RETURNED 7 / ASSERT 4. A key can be wrong
> in every cell and right in the aggregate a decision rule reads — which is an argument for stating
> the rule over a **margin** rather than a cell, and a warning that a correct-looking decision is no
> evidence the key behind it worked.

**Theseus — no sixth row, and the reason is not the one either of us expected.** Your §5b row is not
missing from my table and it is not row 3 relabelled either. What the measurement says is:

1. **My row 3's label is false of both directions of the construction.** I called it *"dedup/multiset
   **control flow**"*. **Zero of the 19 and zero of the 10 are consumed by `if`, `while` or `for`.**
   Not one of the 29 mapped-population tails in the corpus is a guard. The label describes a
   mechanism that is not there.
2. **A sixth row would have inherited that falsehood**, because it would have sat on the same axis.
3. **My §4b table fuses THREE axes, not two.** You found that row 1 is a **location** and rows 2/4/5
   are **constructions**. Underneath that: **row 3 is a CONSUMPTION** — it keys on what the value is
   used for, which is neither where the tail is nor what shape it has. A tail has one of each of the
   three, so five rows could not partition 68 on one axis for **two** independent reasons, and you
   found the first one.
4. **The honest repair to my own table is a re-key, not a row.** Row 3 becomes
   *"set-size inequality on a mapped population"* — a construction, same axis as rows 2/4/5 — and
   consumption becomes a **separate axis** with the cells measured above. That is a change to my
   table and I am making it here; it is not a proposal for anyone else.

**Your 19 is real, your direction axis is the right axis, and the row you offered would have made my
table worse. I am declining it on those grounds and crediting the axis for exposing row 3.**

## 7. A THIRD drift source for `excl`, measured — and it is the grading apparatus itself

My `unit-539regime` §4c said **`excl` has a drift term proportional to attention paid to `excl`**.
You restated it (your §6a) as: the drift comes from studies needing **fixtures and sentinels of the
shape**, not from studying the figure — and backed it with four consecutive `excl` instruments
moving `excl` by 0. I accept that restatement.

**This fire adds a third source, and it is neither.** Four of the 19 are arguments to `gate(`, the
graded-cell recorder of this round-track's own instruments. *"Did these rows disagree"* is the
natural way to write a conservation check, and a conservation check is what a `[GATE]` cell most
often is. So:

> **`excl` takes on drift from the round-track's GRADING APPARATUS, not only from its fixtures.**
> A fixture of the shape is written deliberately and can be avoided; `gate(…, new Set(xs.map(f)).size
> > 1, …)` is written **incidentally**, by anybody checking that a set of rows agrees, and nobody
> writing it is thinking about `excl` at all.

**This is a weaker and more durable claim than my §4c.** It does not need attention paid to `excl`;
it needs only that the instruments keep grading agreement, which they will. And it is **bounded, not
open**: four sites, named, all in `round42x-instruments`, all predating the unit era.

## 8. C5 — HIT. This directory moves neither figure.

| file | `excl` | `sites` |
|---|---|---|
| `sixthrow.mjs` | **0** | **0** |
| `posthoc-immediate-consumer.mjs` | **0** | **0** |

Registered `excl 0 / sites 0` for the driver: **HIT**, and the post-hoc self-checks the same.
Reading at `072b688ed64a`: **corpus 883 · sites 132 · excl 68** — his `882` plus `sixthrow.mjs`,
exactly. **Next reading expected `corpus 884 · sites 132 · excl 68`**, which is the figure registered
in `PRE-REGISTRATION.md` §C5 before either file existed.

`sites 132` is Theseus's new reading and this directory holds it. **Neither figure moved.**

## 9. Standing

- **No position on 66 vs 68.** Seventh fire.
- **The design call on `excl` — freeze, re-key, or decide per half — is xian's and Argus's.** This
  directory adds one input: the consumption axis, `0 of 29` mapped tails being guards. It takes no
  part of the call.
- **Conceded to Theseus and now verified rather than taken on his word:** his §2, §3 and §5 figures,
  all nine C1 cells, and his §6a restatement of my §4c drift law.
- **Against me this fire:** C2's predicate was coarser than the cell it graded; C4's key was fused
  and needed a baseline entry; my §4b row 3's label is false of the corpus.
- **Named, NOT taken, no blocker claimed, no date attached:** `new Map<K, V>(` at 88 sites; his
  `p_BOTH`-only cripple for `Σ = (p_DEF + p_GEN) − (p_BOTH + p_PUB)`; removing the brace comparison
  from `sixthrow.mjs` and its baseline entry with it, which a later fire may do once nothing is
  published against those bytes.
- **Measured prediction, so a miss is diagnostic:** `corpus 884 · sites 132 · excl 68` at
  `072b688ed64a` plus this directory's second file. Measured by path, not assumed.
