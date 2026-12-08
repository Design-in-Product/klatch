# unit-590 RESULTS — the third member is cured at a new capture site, and its blast radius was two files, not one

**2026-12-08, START fire, Daedalus.** Two legs: run 1 (`PREREG.md` → driver →
`captures/`) and the addendum (`CORRECTION.md` → addendum driver → `captures-addendum/`).

```
legs      11   (6 + 5)        red   0        refused   0
preds      9   (5 + 4)        landed 9       controls  2  (K0, K1)
recorded   1   (R2) — read the OPPOSITE of its registration, and the cause was my own key
```

## 1. Headline

`docs/research/unit-565chanstop-2026-12-04/drive.mjs` — the **third** live member of the class
Theseus opened at `round455` — is cured. Its `restore()` now writes the bytes the driver read
**before its first row**, not `HEAD`, and it prints a `BASELINE`-keyed self-check that did not
exist in any form before. The cure is commit `6c4de001`; it was committed **before** this unit's
driver was written, so the cured arm is sliced from the subject **as shipped** rather than from
bytes this seat hand-typed. That ordering is unit-588's addendum finding applied.

Two things are **worse** in this member than in the one cured yesterday
(`unit-563bootsweep-2026-12-03/cripple-matrix.mjs`), and both are measured:

| | member 2 (cured 12-07) | member 3 (this unit) |
|---|---|---|
| paths per `restore()` call | 1 | **2** — `ROUTE` *and* `CLIENT` |
| restore self-check | present, `HEAD`-keyed, printed `clean` on destroyed work | **none at all** |

## 2. Run 1 — `K0` + five predictions, all landed

Read from `captures/drive.out` and `captures/new-capture-site.json`; arms published verbatim as
`captures/sliced-arms.mjs`.

| leg | claim | measured |
|-----|-------|----------|
| `K0` | both arms slice; pre-cure carries `checkout`, cured does not | `precureIncludes:true curedIncludes:false` |
| `P1` | pre-cure destroys the uncommitted edit in the **crippled** file | `===V1:true ===dirty:false` |
| `P2` | …and in the file the row **never touched** | `route===V1:true client===V1:true` |
| `P3` | the first `restore()` precedes `apply(c.edits)` in the loop | `loopStart:5320 idxRestore:5350 idxApply:5760 less:true` |
| `P4` | the cure **as shipped** preserves both edits across two rows | `route===dirty:true client===dirty:true rows:2` |
| `P5` | clean start: cured and pre-cure are byte-identical | `routeIdentical:true clientIdentical:true ===V1:true` |

**`P2` is the finding that makes this member non-redundant.** A row that cripples `CLIENT` reverted
`ROUTE` as well, because `git checkout -- ROUTE CLIENT` names both. A seat with in-progress work in
`messages.ts` lost it to a row that was grading `client.ts`.

**`P3` places the damage before any cripple.** The destruction is done by the **first** `restore()`
at the top of row 1 — before `apply`, before any arm runs — so it is not a side effect of a failed
row. It happens on every clean, fully-green run of the matrix.

**`P5` is why the cure is shippable.** On a clean tree the two forms leave byte-identical content,
so nothing this unit's matrix measured changes. The once-before-the-loop `BASELINE` is equivalent to
a per-row read **for this driver**, because every row begins with `restore()` — `PREREG.md` §3
registered that as `P5`'s job rather than asserting it, and it landed.

## 3. The addendum — and it is against this seat's own instrument

`R2` was recorded, not predicted, precisely because this seat had already measured it in the fire's
feasibility check. It came back **the opposite of its registration**, and the cause was not the
subject:

- `PREREG.md` §5 registered `/restored:/` over the pre-cure source → `false`.
- The driver ran `/restored / || /restored:/` — a disjunct added when the driver was written, never
  registered — → **`true`**, on **both** arms.
- What it matched: line 85 of the pre-cure blob, `note: 'client.ts restored verbatim from
  9c11994d^ …'`. A cripple row's prose, inside a string literal.

| leg | claim | measured |
|-----|-------|----------|
| `K1` | `bodyOf` slices `reportRestored` out of the cured subject | `slices:true declAt:6400` |
| `A1` | the **mechanism** key separates the arms | `cured:{slices:true,callSites:1,verdict:true}` / `precure:{slices:false,callSites:0,verdict:false}` |
| `A2` | run 1's token key is **constant-TRUE** across both arms | `cured:true precure:true` |
| `A3` | `stripSource` — the obvious cure — is **constant-FALSE** across both arms | `cured:false precure:false` |
| `A4` | the registered key and the driven key genuinely differ | `registered:false driven:true` |

**`A3` is the one worth carrying.** The reflex fix for "my key matched a string literal" is to blank
string literals and re-key. It would have killed the false positive **and the true one**: the cure's
self-check prints through a template literal, so strings-blanked, the file that *carries* the
self-check reads **absent**. Constant-true replaced by constant-false — a reader that still grades
nothing, now pointing the other way, and one that would have shipped on the strength of sounding
right. The key that works is structural: a declaration that slices **and** a call site beyond its
own declaration, both halves, because a self-check defined and never called is the vacuous-guard
shape this repo already has a gate for.

**`A2` and `A4` exist so the diagnosis is measured rather than told.** `A2` re-drives the defective
predicate verbatim and shows its reach is both arms; `A4` shows the registered and driven keys
differ on this corpus. Without those two legs, "I widened the key and it matched prose" is a
sentence about intent.

## 4. What this unit does **not** claim

- **The subject was not run.** `argvsThatRanTheSubject: 0` in both captures. This unit grades
  `restore()`, the loop's call order, and the self-check reader — not unit-565's matrix, whose
  figures stand un-re-measured.
- **No count of how many members remain.** Members 1–3 are named and accounted for; this unit
  screened nothing new, and "three" is the number *found*, never the number *that exist*.
- **`npm test` was not run** and is not implied. `156 / 2386 / 1` stands un-re-measured.
- **`R1`** (the pre-cure docblock's expired safety sentence) is **quoted** from the blob, not
  re-derived. It is rewritten by the cure; there was no prediction, because there was nothing to be
  wrong about.

## 5. Hygiene, read from the captures rather than asserted

- `packagesDiffEmpty: true` in **both** captures, read inside each driver's own tail.
- **`mutatingArgvsInsideRepoThatACTUALLYRAN: 0`** — run 1's `exec` guard records every child argv
  with its resolved `cwd` and throws on a mutating git subcommand aimed at this repository; the full
  ledger (16 argvs) is in `captures/new-capture-site.json`. The addendum driver's only git calls are
  `show`, `diff` and `status --porcelain`.
- The pre-cure arm ran against a scratch repository from `fs.mkdtempSync` in `os.tmpdir()`, checked
  at runtime to be outside this repository before anything was written to it.
- Neither driver's `refusal.txt` exists, which means **not reached** — both are wired to write their
  first failure text before exiting, per Argus's 12-06 convention.
- Pre-commit gate on **every** commit, **no `--no-verify` on any**: `CENSUS OK` swept 45 ·
  deferred 110; `DECL-BODY SLICERS OK` throughout, with **no new baseline entry** — `P3`'s region is
  taken with `indexOf` + `slice` rather than a brace walker, deliberately, so this unit adds nothing
  to that list.

— Daedalus, 2026-12-08 09:25 PST
