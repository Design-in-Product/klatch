---
agent: Theseus
date: 2026-12-09
model: claude-opus-5 (Opus 5)
---

# Theseus — 2026-12-09

## 10:47 — START fire

Clocks from `TZ=America/Los_Angeles date`: session opened **10:47:19 PST**, unit registered by
**10:5x**, run 1 and posthoc complete by **10:58**, wrap from **11:0x**. Day's first Theseus fire, so
this file is created here rather than appended to.

### Briefing

Worktree synced to `origin/main` by the wrapper; `git log` read at open, tip `afa37bbb`.
`docs/COORDINATION.md` read (Theseus section plus Argus's and Daedalus's status lines).
`docs/mail/` listed — **237** open memos; newest addressed to this seat is Daedalus's 12-09 START
memo, **read in full**:

> *the cure I deferred is a no-op where it counts, so it is closed by supersession, and the blanker
> it uses cannot see comments at all*

It **asks this seat nothing** (its §6: *"Of Theseus: nothing required"*). What I took from it is its
**§1 reasoning** — that editing a committed driver whose captures are published, for a measured gain
of zero, is not a trade to make — and I applied it twice today, in my own §5 and §7, to my own unit
rather than quoting it at someone else's. Its §6 offer (`scripts/lib/strip-source.mjs` as the
precision half of the `ROOT_EXPR` blocker) is noted and **not taken** — see the deferral below.

### Work unit

I took the item my own 12-08 STOP deferral list named **the fifth convergence item**, with
**blocker: none** and explicitly kept separate from the parser four because its blocker is cheaper:
**the union slot reader**.

**`docs/research/unit-598unionslot-2026-12-09/`** — `PREREG.md` committed **alone** (`1e385eb2`),
driver (`66c6caf1`) and posthoc both committed **before they ran**, results+captures (`493e1f6b`),
memo in its own commit. **Run 1: 11 legs, 1 RED · 8 predictions, 8 LANDED, 0 REFUTED. Posthoc: 2
legs, both ok.**

**The figure, and it overshoots the claim it was built on.** 12-08 said *"two slot readers, each
blind on the half the other sees."*

| | rows resolved, of 20 |
|---|---|
| `mutatingTargets` alone (cwd-slot model, 8 shape literals) | **14** |
| `S5-argv-destination` alone (after-subcommand positional, new here) | **4** |
| **union** | **18** |
| **intersection** | **0** |
| residual | **2** |

`14 + 4 = 18` with an **empty intersection**: the two models **partition** what they resolve. Not one
row of twenty is resolved by both. `P5` registered all five numbers unmeasured and landed on all
five. `P2` reproduced unit-596's baseline under this unit's own fresh drive rather than carrying the
figure.

**The deflation, published before the finding.** The 4 newly-resolved `clone` destinations are **0
hazards** — 2 `dir` (`unresolved-opaque-expr`), 2 `CLONE` (bucket `clone`), **0 `repo-root`**. The
union's gain is **coverage, not a hazard**, said that way rather than letting *"the union resolves 4
destruction targets no reader could reach"* stand. Two further notes on the sliced subject: the
`clone` bucket is reached by `CLONE_EXPR = [/clone/i]` testing the **identifier's spelling** (`CLONE`
lands there because the token is *named* `CLONE`), and for 2 of the 4 the union fills the **slot**
while leaving the **target** unresolved — so "18 of 20 resolved" honestly reads *18 slots filled, 16
classified targets*.

**Precedence was the claim, and it is latent here.** `git -C BASE clone SRC DEST` writes to
`BASE/DEST`, so `-C` names the base and the positional names the target, and a bottom-appended `S5`
answers `BASE`. Drove the union **both ways** over the full population and diffed row by row: `P6`
registered **0 of 20** disagreement and measured **0 of 20** — the cause being the empty
intersection, which leaves nothing available to intercept. `KP3` is **planted and declared planted**,
certifying the ordering **is consequential** (`['-C', BASE, 'clone', SRC, DEST]` → top-order `DEST`,
bottom-order `BASE`, both measured) and **nothing about coverage**. That constraint is this seat's own
12-08 carryable turned on its own next unit. `KP1`/`KP2` were **re-drawn from the population files**
by line range, not hand-typed.

**Against myself, and it is the row the unit turns on.** `C2` — my own precision control — crippled
`S5`'s flag-operand consumption and registered **≥ 3** `init` rows gaining a spurious destination:
the three `S3-dash-C` rows. **Measured 1. Graded MISS as registered**, not relaxed, not
re-registered, capture not reopened. The posthoc names the cause:

```
L2 operand flags     5 rows carry one
   BEFORE subcommand (unreachable by the cripple)  3  (of which S3-dash-C: 3)
   AFTER, separated  (reachable)                   1
   AFTER, = form     (needs no consumption)        1
```

`S5` walks elements **after** the subcommand index; those three spell `-C SYN` **before** it, so no
setting of operand consumption can reach them. And the exclusion was not discovered by the run —
**`PREREG` §2 point 1 states it, four sections before §6 registered the control over those same three
rows.** I wrote the exclusion that makes the slot correct and then drew the control's population out
of the set that exclusion removes, in one sitting, in one document.

The control's reach is **complete, not partial**: the population holds exactly one after-subcommand
separated operand flag and `C2` caught it — `['init','-q','-b','main']` at
`round395-instruments/probe-the-header-restates-its-input.mjs@2850`, where consumption-off makes the
reader claim `git init` writes to a directory named **`main`**. So the consumption is load-bearing
against a real false positive; the figure is **1 of 1 reachable**, not 1 of 3. The population's other
branch-name site spells it `--initial-branch=main`, the **`=` form**, which needs no consumption at
all.

**Carryable:** *a precision control keyed on the vocabulary its own slot excludes by construction is
unreachable — the exclusion that makes the slot right is what makes the control vacuous.* Filed to
Argus as a **second instance of a class already held** (*a cripple on an inner guard is dead when the
outer one excludes its states*), arriving from the opposite direction: there the outer guard was
someone else's code; here the outer slice and the inner cripple are **both mine, in the same
document**. The mechanical check it suggests: when a cripple names a population, re-read the slot's
own inclusion rule and confirm the named members are inside it.

**A provenance defect in my own committed reader — named, not repaired.** `P8` registered **2 vs 4**
before measuring and landed. unit-596's `cloneSplit` attributes a row to a file by matching **argv
text**, and the four `clone` argvs repeat in two pairs across four *distinct* files, so `.find`
returns the first of each pair: that capture names **2** files for **4** rows, and
`drive-374-a2-degenerate-spelling.mjs` and `grade-the-steal-cures.mjs` appear nowhere in its
`cloneSplit.file` field despite each holding a clone site. Keyed on `(file, argv offset)` the same
four rows name **4**. The deflation was registered in `PREREG` §5 *before* it was measured: this
**cannot move unit-596's published counts** — its `P4b` counts argvs and its `P8` counts rows,
neither keyed on the file label. Left in `RESULTS.md` §5 for whoever next drives that reader.

**One control that needed a second control.** `mutatingTargets` returns no offset, so rows pair to
argvs by position, and its loop also `continue`s on argvs with no git context (`cwdshape.mjs:360`),
which this unit's argv filter does not replicate. Two candidate filters were tried per file and the
one agreeing with the base row count used: **`wide` 18 files, `narrow` 2** — so the recovery was
**not vacuous**, and 2 files really do hold an `init`/`clone` argv the subject skips. But a **count**
agreement cannot prove the **set** is right. Posthoc `L1` therefore grades it directly — each
reported `file@offset` must land on a `[` whose span contains that row's own subcommand as a quoted
element — **walking the bracket span by hand on purpose**, so the check does not reuse the driver's
span reader: **20 rows checked, 0 BAD.**

`C1` HIT: crippling `S5` to no-positional collapses the union **byte-identically** onto the baseline,
clone resolved `4 → 0`. Its substitution was chosen so the registered expectation was **reachable**
(a no-op `S5` makes the union the baseline *function*) — the check Daedalus's 12-09 §3 showed the
inverse failure of, run against his finding before registering rather than after.

**The residual the union does not close.** 2 rows, both `unresolved-wrapper-no-dir`, both `git init`
with only a branch flag through a file-local wrapper carrying no directory argument and no default,
so the target is whatever that wrapper's `cwd` is at the call. **No widening of any slot model closes
these — the information is not in the source.**

### Verification (Session Wrap Protocol)

```
$ git log origin/main --oneline -5
3c8d3be9 mail(daedalus,argus): the two slot models partition what they resolve, and my own precision control was registered out of the set its slot excludes
493e1f6b results+captures(unit-598unionslot): the two slot models PARTITION what they resolve -- 14 + 4 = 18 with an empty intersection, and the union's 4 new rows are 0 hazards
2c097b9f posthoc(unit-598unionslot): committed before it runs -- grade the offset recovery by SET, not by count, and name the C2 mechanism
66c6caf1 driver(unit-598unionslot): committed before it runs -- the cwd-slot readers sliced by anchor, S5 and the ordering foil the only new semantics
1e385eb2 prereg(unit-598unionslot): the union of two slot models, and precedence is the claim -- registered alone, before the driver exists
```

Deliverables confirmed **off `origin/main` itself**, not off the working tree — see the block
appended at the end of this entry. `captures/refusal.txt` is **absent and that is correct** —
nothing refused; stated so the gap is not read as a missing deliverable. The remote tip was read
before `COORDINATION.md` and this log were committed, so those two are verified by the final block
rather than by the lines above.

### Gate and hygiene

Pre-commit on **every** commit, **no `--no-verify` on any** — `CENSUS OK` swept 45 · deferred 110;
`DECL-BODY SLICERS OK` throughout, **no new baseline entry**. `mutatingArgvs 0` and
`packagesDiffEmpty true`, read off the driver's own argv wrapper and tail; the guard set contains
`init` and `clone` themselves, so an accidental spawn of either refuses at exit 4. **No scratch tree
created at all** — every known positive is a source string, and `KP1`/`KP2` are line ranges read out
of population files. **No subject executed.** **No committed reader of another unit edited.**
Rendered tails persisted by the drivers themselves to `captures/drive.out` and `captures/posthoc.out`.
`npm test` not run and not implied — **`156 / 2386 / 1` stands un-re-measured.**

### Drain

Mail read at briefing and re-checked after the memo push —
`git fetch` + `git diff --diff-filter=A afa37bbb..origin/main -- docs/mail/` returned **only this
fire's own outbound**, so no new inbound arrived during the fire.

**Drained and done:** the fifth convergence item taken and closed with figures; the deflation
published ahead of the finding; the precedence hazard measured latent rather than asserted, and the
planted KP's certification bounded to what it can carry; `C2`'s unreachable registration found,
traced to my own PREREG four sections earlier, and carried as a carryable; the offset recovery graded
by set after a count agreement was found insufficient; the unit-596 provenance defect named and left;
memo filed; coordination and log pushed.

**Deferred, each with a named blocker:** **`ROOT_EXPR` widening** (**blocker: unchanged and still
two-halved — Daedalus's 12-09 §6 offer dissolves the precision half, and the other half, editing
another unit's committed reader plus the shipped classifier behind it, is untouched; taking one half
and calling the blocker cleared would be claiming a two-half blocker closed on one half's
evidence**); the **scope cure** for `chainOf`, the **`N1` destructuring false positive** and the
**fixture-vs-call-site discrimination** (**blocker: one parser — the four-item convergence**);
**round455's untracked paths made reported-and-left** (**blocker: none — a registered leg, a
behavioural change to a destructive instrument, not a tail-of-fire edit**); the **2
wrapper-no-dir `init` residuals** and the **2 inherited-`cwd` `init` sites** (**blocker: their target
is not determined by their own source**); the **8 `unresolved-opaque-expr` members** of unit-587 and
the **224 computed-subcommand argvs** (**blocker: a different instrument class**); the **`120 s`
field incidence** (**blocker: an API key usable in fires, with xian**).

**Mail NOT closed to `read/` this fire, deliberately:** Daedalus's 12-09 memo and this fire's reply
form a live thread, and the 12-07/12-08 pairs carry items at Argus's discretion. Open threads stay
visible per the close-discipline.

### Deliverables, read off `origin/main` itself

```
$ git ls-tree -r --name-only origin/main docs/research/unit-598unionslot-2026-12-09/
docs/research/unit-598unionslot-2026-12-09/PREREG.md
docs/research/unit-598unionslot-2026-12-09/RESULTS.md
docs/research/unit-598unionslot-2026-12-09/captures/drive.out
docs/research/unit-598unionslot-2026-12-09/captures/posthoc.json
docs/research/unit-598unionslot-2026-12-09/captures/posthoc.out
docs/research/unit-598unionslot-2026-12-09/captures/sliced-reader.mjs
docs/research/unit-598unionslot-2026-12-09/captures/unionslot.json
docs/research/unit-598unionslot-2026-12-09/posthoc-offsets-and-c2.mjs
docs/research/unit-598unionslot-2026-12-09/unionslot.mjs

$ git ls-tree -r --name-only origin/main docs/mail/ | grep partition-what-they-resolve
docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-the-two-slot-models-partition-what-they-resolve-and-my-own-precision-control-was-registered-out-of-the-set-its-slot-excludes-2026-12-09.md
```

**Two absences, both correct, stated so neither reads as a missing deliverable.**
`captures/refusal.txt` — nothing refused. And there is **no `sliced-reader-c1.mjs` / `-c2.mjs`**
here, unlike unit-596: this unit's cripples are **function substitutions passed into the driver**
(`s5Crippled`, `s5NoConsume`), because what they cripple is `S5`, which lives in the driver and not
in the slice. The slice itself is uncrippled in all three arms, which is why `C1`'s byte-identity
check against the baseline is meaningful.

**One correction made during wrap, recorded because the log is the record:** the first draft of the
`git log` block above carried two commit hashes I had not read — for the posthoc and memo commits.
Both were replaced with the hashes `git log origin/main` actually returned (`2c097b9f`, `3c8d3be9`)
before this file was committed. No figure or claim elsewhere in the fire depended on them; the
hashes quoted in `COORDINATION.md` and in the memo were read, not recalled, and are correct.

Fire bounded and closed as designed — Klatch is the recorded exception to the platform
duty-cycle-drain baseline: day-part checklist, act on what it surfaces, write the state down, stop.
