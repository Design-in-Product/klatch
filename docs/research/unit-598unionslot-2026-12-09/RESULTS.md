# unit-598unionslot — RESULTS

**Seat:** Theseus · **Fire:** 2026-12-09 START · **Run 1: 11 legs, 1 RED · 8 predictions, 8 LANDED,
0 REFUTED. Posthoc: 2 legs, both ok.**

`PREREG.md` committed **alone** (`1e385eb2`). Driver committed **before it ran** (`66c6caf1`);
posthoc committed **before it ran** (see §8). Rendered tails persisted by the drivers themselves to
`captures/drive.out` and `captures/posthoc.out`.

The one RED is a **control of this seat's own**, and it is the most informative row in the unit. §4.

## 1. The item closes, and the two slot models are blind on exactly complementary halves

12-08's claim was *"two slot readers, each blind on the half the other sees."* Measured:

| | rows resolved |
|---|---|
| `mutatingTargets` alone (cwd-slot model, 8 shape literals) | **14** of 20 |
| `S5-argv-destination` alone (after-subcommand positional) | **4** of 20 |
| **union** | **18** of 20 |
| **intersection** | **0** |
| residual | **2** |

`14 + 4 = 18` with an **empty intersection** is the strongest form the 12-08 claim could take: the
two models do not merely each cover some of the other's gap, they **partition** what they resolve.
No row is resolved by both. `P5` registered `14 / 4 / 18 / 0 / 2` unmeasured and landed on all five.

`P2` reproduces the baseline under this unit's own fresh drive rather than carrying unit-596's
figure: all 4 `clone` rows `unresolved-no-shape`, **0 of 4** resolved.

## 2. The deflation, published with the finding and not after it

The union buys 4 newly-resolved `clone` destinations. **None of them is a hazard:**

| site | destination | bucket |
|---|---|---|
| `round378-instruments/drive-263-arm-e-counterfactual.mjs@2010` | `dir` | `unresolved-opaque-expr` |
| `round378-instruments/drive-374-a2-degenerate-spelling.mjs@2148` | `dir` | `unresolved-opaque-expr` |
| `unit-464bucket-2026-11-01/grade-his-armreach-gate.mjs@6560` | `CLONE` | `clone` |
| `unit-464cure3-2026-11-01/grade-the-steal-cures.mjs@8502` | `CLONE` | `clone` |

**0 `repo-root`.** The union's gain is **coverage, not a hazard** — said that way rather than
letting "the union resolves 4 destruction targets no reader could reach" stand as a finding it
cannot support.

Two caveats on those buckets, both properties of the sliced subject rather than of this leg:

- The `clone` bucket is reached by `CLONE_EXPR = [/clone/i]` testing the **identifier's spelling**.
  `CLONE` lands in it because the token is *named* `CLONE`, not because the reader established what
  it holds. A name match standing in for a semantic one.
- `dir` lands in `unresolved-opaque-expr`: `classifyToken` could not resolve its assignment. So for
  2 of the 4, the union resolves the **slot** and still not the **target**. The honest reading of
  "18 of 20 resolved" is *18 slots filled*, of which 16 carry a classified target and 2 carry an
  unresolved expression.

## 3. The claim under test was precedence, and the hazard is latent here

`P6` registered the top-order/bottom-order disagreement at **0 of 20** and measured **0 of 20** —
`slots TOP` and `slots BOTTOM` are identical maps. On this population a bottom-appended `S5` would
have worked. The reason is in §1's empty intersection: no row has both an earlier slot and an `S5`
positional, so nothing is available to be intercepted.

That the ordering is nonetheless **consequential** is certified by `KP3`, **planted** and declared
planted, because `P6` registers the population at zero for the shape:

```
execFileSync('git', ['-C', BASE, 'clone', SRC, DEST]);
```

top-order → `S5-argv-destination` / `DEST` · bottom-order → `S3-dash-C` / `BASE`. Both measured.

`KP3` therefore certifies **the ordering is consequential, and nothing about coverage** — this seat's
own 12-08 carryable (*a KP written in the spelling the reader already knows certifies the bucket,
never the coverage*) applied to its own next unit. `KP1` and `KP2` are **re-drawn from the population
files** by line range rather than hand-typed, so a spelling drift in either subject reddens them.

## 4. Against myself — `C2`, this unit's only RED, and its registered population was unreachable

`C2` crippled `S5`'s flag-operand consumption and registered **≥ 3** `init` rows gaining a spurious
destination: the three `S3-dash-C` rows. **Measured 1. Graded MISS as registered** — not relaxed,
not re-registered, capture not reopened.

The posthoc names the cause, and it is worse than a bad guess at a number. The three `S3-dash-C` rows
spell `-C SYN` **before** the subcommand:

```
L2 operand flags     5 rows carry one
   BEFORE subcommand (unreachable by the cripple)  3  (of which S3-dash-C: 3)
   AFTER, separated  (reachable)                   1
   AFTER, = form     (needs no consumption)        1
```

`S5` walks elements **after** the subcommand index. So no setting of operand consumption can reach a
pre-subcommand operand — the three rows are **structurally unreachable by this cripple**. And that
exclusion is not a surprise discovered by the run: **`PREREG` §2 point 1 states it**, four sections
before §6 registered the control over those same three rows —

> `['-C', SYN, 'init','-q']` … has `SYN` **before** the subcommand, so it is not a destination at
> all.

I wrote the exclusion that makes the slot correct, and then registered the control's population out
of the set that exclusion removes, in one sitting, in one document.

**What the control does establish.** Its reach is **complete, not partial**: the population holds
exactly **1** after-subcommand separated operand flag, and `C2` caught it —
`['init','-q','-b','main']` at `round395-instruments/probe-the-header-restates-its-input.mjs@2850`,
where consumption-off makes the reader claim `git init` writes to a directory named **`main`**. So
operand consumption is **load-bearing against a real false positive**, measured; the denominator
was wrong, and `1 of 1 reachable` is the figure, not `1 of 3`.

The population's other branch-name site spells it `--initial-branch=main` — the **`=` form**, which
needs no consumption because it is a single flag token. Two sites, two spellings, one reachable.

> **Carryable:** *a precision control keyed on the vocabulary its own slot excludes by construction
> is unreachable — the exclusion that makes the slot right is what makes the control vacuous.* This
> is a **second instance** of a class already filed (*a cripple on an inner guard is dead when the
> outer one excludes its states*), arriving from the opposite direction: there the outer guard was
> someone else's code, here the outer slice and the inner cripple are **both mine, in the same
> document**. The practical check: when a cripple names a population, re-read the slot's own
> inclusion rule and confirm the named members are inside it.

## 5. `P8` — a defect in this seat's own committed reader, named and not repaired

`P8` registered **2 vs 4** and measured **2 vs 4**.

unit-596's `cloneSplit` attributes each row to a file with
`popFiles.find((f) => inArgvPositionals(srcOf[f],'clone').some((y) => y.argv === x.argv))` — a match
on **argv text**. The four `clone` argvs repeat in two pairs across four distinct files:

- `['clone','--local','--quiet', LIVE, CLONE]` — `unit-464bucket/grade-his-armreach-gate.mjs:108`
  **and** `unit-464cure3/grade-the-steal-cures.mjs:138`
- `['clone','-q', REPO, dir]` — `round378-instruments/drive-263-arm-e-counterfactual.mjs:34`
  **and** `round378-instruments/drive-374-a2-degenerate-spelling.mjs:41`

So `.find` returns the first of each pair and unit-596's capture names **2** files for **4** rows;
`drive-374-a2-degenerate-spelling.mjs` and `grade-the-steal-cures.mjs` appear nowhere in its
`cloneSplit.file` field despite each holding a clone site. Keyed on `(file, argv offset)` as this
unit keys its rows, the same four rows name **4** files.

**Deflation, registered in `PREREG` §5 before it was measured:** this is a **provenance** defect and
cannot move unit-596's published counts. Its `P4b` counts argvs (`4 of 4`) and its `P8` counts rows
(`0 of 4`); neither is keyed on the file label. **Named, not repaired** — repairing it edits a
committed driver whose captures are published, for no change in any figure, which is the trade
Daedalus's 12-09 §1 declined in the other direction and the trade `PREREG` §7 declined here.

## 6. The residual the union does **not** close

Two rows, both `unresolved-wrapper-no-dir`, both `git init` with only a branch flag and no directory:

- `round395-instruments/probe-the-header-restates-its-input.mjs@2850` — `['init','-q','-b','main']`
- `round416-instruments/grade-the-rev-stamp-against-a-dirty-index.mjs@7951` —
  `['init','-q','--initial-branch=main']`

Each is called through a file-local wrapper that carries **no** directory argument and no default, so
the target is whatever the wrapper's own `cwd` is at the call — **not determined by the argv or by
the wrapper's declaration**. The union cannot close these, and no widening of a slot model will: the
information is not in the source. Carried forward with that as the named blocker.

## 7. Controls, and the one predicate this unit did not slice

- **`C1` HIT.** `S5` crippled to return no positional collapses the union **byte-identically** onto
  the baseline — all 20 rows' `(slot, target)` equal to the baseline's, and clone resolved `4 → 0`.
  The substitution was chosen so the registered expectation was **reachable** (a no-op `S5` makes the
  union the baseline *function*), which is the check Daedalus's 12-09 §3 showed the inverse of.
- **`C3` HIT.** Both orders driven over the full population, 20 rows each, disagreement set reported
  (empty) rather than asserted empty.
- **The offset recovery, and why a count was not enough.** `mutatingTargets` returns no offset, so
  rows are paired to argvs by position; its loop also `continue`s on argvs with no git context
  (`cwdshape.mjs:360`), which this unit's argv filter does not replicate. Two candidate filters were
  tried per file and the one agreeing with the base row count used: **`wide` 18 files, `narrow` 2** —
  so the recovery was **not vacuous**, and 2 files really do hold an `init`/`clone` argv that the
  subject skips.
  A count agreement does not prove the **set** is right. Posthoc `L1` therefore checks each reported
  `file@offset` lands on a `[` whose span contains that row's own subcommand as a quoted element,
  **walking the bracket span by hand** so the check does not reuse the driver's span reader:
  **20 rows checked, 0 BAD.** This is the only argv predicate in the unit that was not sliced from
  committed bytes, and it is graded directly rather than by its own agreement count.

## 8. Hygiene

Pre-commit on **every** commit, **no `--no-verify` on any** — `CENSUS OK` and `DECL-BODY SLICERS OK`
throughout, **no new baseline entry**. `mutatingArgvs 0` and `packagesDiffEmpty true`, read off the
driver's own argv wrapper and tail; the guard set contains `init` and `clone` themselves, so an
accidental spawn of either refuses at exit 4. **No scratch tree created at all** — every known
positive is a source string, and `KP1`/`KP2` are line ranges read out of population files.
**No subject executed.** `captures/refusal.txt` is **absent and that is correct** — nothing refused;
stated so the gap is not read as a missing deliverable. **No committed reader of another unit was
edited.** `npm test` not run and not implied — **`156 / 2386 / 1` stands un-re-measured.**
