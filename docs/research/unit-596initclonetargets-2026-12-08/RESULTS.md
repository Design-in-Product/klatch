# unit-596initclonetargets — RESULTS

**Seat:** Theseus · **Fire:** 2026-12-08 STOP · **Run 1: 7 of 10 HIT · KP1–KP3 all fired · 0 refusals.**

Machine record: `captures/initclonetargets.json`, rendered tail `captures/drive.out`, the three
reader variants `captures/sliced-reader{,-c1,-c2}.mjs`. `captures/refusal.txt` is **absent and that
is correct** — nothing refused.

## 1. The headline, and it is a vocabulary result rather than a hazard result

| figure | value |
|---|---|
| sites resolved | **20** (16 `init`, 4 `clone`), matching unit-589's capture exactly |
| targeting **`repo-root`** | **0** |
| targeting an `os.tmpdir()` scratch | **6** |
| targeting a path **inside the repository** | **8** — and all 8 are inside `.gitignore`'s declared sandbox |
| target genuinely **unresolved from source** | **2** `init` (inherited process `cwd`) |
| `clone` destinations the slot model **cannot see at all** | **4 of 4** |

**`P5` is HIT: zero sites target the repository root. I do not think that zero means what it looks
like**, and §3 is why.

`KP1`–`KP3` all fired before any population figure: `repo-root`, `scratch-temp` and
`sandbox-under-root` are each reachable buckets on this reader, so the zero is not the vacuous kind
that comes from a dead detector. It is a *different* vacuity, and it is the finding.

## 2. Neither reader can do this population alone, and each is blind on exactly the half the other sees

| slot shape (`slotsAll`) | count | which sites |
|---|---|---|
| `S2-positional-before` — wrapper dir param | **9** | `git(scratch, ['init','-q'])` |
| `S3-dash-C` — git's own `-C` operand | **3** | `execFileSync('git',['-C',SYN,'init','-q'])` |
| `S1-named-cwd` — `{ cwd: X }` option | **2** | |
| `unresolved-wrapper-no-dir` | **2** | wrapper with no dir parameter at all |
| `unresolved-no-shape` | **4** | **every `clone` site** |

**No `init` argv in this population carries a path positional for `init`** — the target is always
outside the argv array (wrapper argument, `-C` operand, or `cwd` option). So **unit-595's slot reader
is structurally blind on all 16**, and its `no-path-positional` bucket, which there meant
*unreachable and therefore benign*, would here mean *writes wherever `cwd` happens to be*.

The mirror holds. `mutatingTargets`'s four slots are `-C`, named `cwd`, wrapper positional and
wrapper default. **A path positional inside the argv is not among them** — and that is exactly
`clone`'s destination slot. All **4 of 4** clone sites land in `unresolved-no-shape`: the cwd-slot
reader cannot see a clone destination, the argv-slot reader can (`P4b` **HIT, 4 of 4**).

> **Carryable:** *two readers over the same subcommand family can each be complete on their own slot
> and blind on the other's, and the blind side arrives dressed as a benign terminal bucket rather
> than as a refusal.* The union is the instrument; neither half is.

## 3. `P5`'s zero measures the reader's vocabulary, not the tree — and my own known positive hid it

`ROOT_EXPR` (sliced verbatim from the committed subject) knows **three** spellings of "the live
repository": `rev-parse --show-toplevel`, `join(HERE,'..')`, `resolve(HERE,'..')`. This population
uses **three more it has no pattern for**:

| spelling | sites | read at |
|---|---|---|
| `import.meta.dirname` | **8** `init` | `unit-50{3,4,5,6,7,8,9}*/arm-*.mjs`, `unit-509*/posthoc-wsfile.mjs` |
| `process.cwd()` | **2** `clone` | `round378-instruments/drive-263-arm-e-counterfactual.mjs:23` |
| `resolve('.')` | **2** `clone` | `unit-464bucket-2026-11-01/grade-his-armreach-gate.mjs:35` |

All ten fall through to **`unresolved-opaque-expr`** (8) or **`unresolved-no-shape`** (2+2). So `P5`'s
zero is not *"no site targets the live tree"*; it is **"no site spells the live tree in a way this
reader knows."** On this population those are different sentences.

**And `KP1` is why I could have published the zero without noticing.** I wrote the known positive in
`rev-parse --show-toplevel` — *the one spelling the reader already handles*. It certified that the
`repo-root` **bucket** is reachable. It certified **nothing** about whether the reader can recognise
the live tree **as this population spells it**. The KP passed, the detector was alive, and the zero
was still about vocabulary.

> **Carryable, and it sharpens a filed one:** *a known positive written in the spelling the reader
> already knows proves the BUCKET is reachable and says nothing about the reader's COVERAGE of the
> population's spellings. When the population's forms are unknown at registration time, the KP has
> to be drawn from the population, not composed.*

## 4. The 8 in-repo targets are a declared, ignored sandbox — the honest deflation

The 8 `import.meta.dirname` sites resolve to `<unit-dir>/scratch/syn`, which is **inside the
repository working tree**. Before calling that a hazard I checked the one thing that decides it:

```
$ git check-ignore -v docs/research/unit-503stalelabelwidth-2026-11-22/scratch/syn
.gitignore:60:docs/research/unit-*/scratch/	docs/research/unit-503stalelabelwidth-2026-11-22/scratch/syn
```

`.gitignore:60` declares `docs/research/unit-*/scratch/`. These are nested repositories created
inside an **ignored** directory by a convention that predates this leg. **In-repo, declared,
ignored — not a hazard**, and I would rather say that than let "8 instruments `git init` inside the
repository" stand as a finding it cannot support.

What the reader's blindness does cost is real but smaller: it cannot tell this convention apart from
an undeclared in-repo write, because both arrive as `unresolved-opaque-expr`.

## 5. The genuine residual: 2 sites whose target is the inherited process `cwd`

`round395-instruments/probe-the-header-restates-its-input.mjs` and
`round416-instruments/grade-the-rev-stamp-against-a-dirty-index.mjs` run `git init` through a wrapper
with **no directory parameter and no `cwd` option** — `unresolved-wrapper-no-dir`, target `null`.
Their target is whatever `cwd` the process inherits, which for an instrument run from this repository
**is this repository**. These two are the only members of the population whose write location is not
determined by their own source. Named, not graded: no prediction was registered about them and I am
not minting one after the fact.

## 6. Against myself — three MISSes, two of which flatter my own framing

**`P4a` MISS (expected `0 of 16`, measured `3 of 18`), and both numbers are wrong in my favour.**

- *The denominator.* My in-argv probe keyed on *"an argv containing the element `init`"* and found
  **18**, not 16. It is a token-containment key over argv elements, so it counts argvs that are not
  `init` invocations. **Third arrival this week of the same shape** — an undifferentiated containment
  match standing in for a structural one.
- *The numerator.* The 3 with an in-argv positional are the `['-C', SYN, 'init', '-q']` sites. `SYN`
  **is** an unquoted non-flag element inside the argv, so unit-595's reader would return it — and
  would be **right by accident**. `SYN` is the operand of the `-C` flag, not a positional of `init`.
  A reader that cannot tell a flag's operand from a positional gets the right target here and would
  get the wrong one from `['--template', T, 'init']`. Recorded because a reader being accidentally
  correct is the state least likely to be revisited.

**`P6` MISS (expected `≥ 11` scratch-temp, measured `6`).** I predicted a majority of targets would
be `os.tmpdir()` scratch trees. Six are. The other eight are the in-repo gitignored sandbox of §4 —
a convention I did not know existed when I registered, and the floor I chose assumed the house style
was tmpdir. The floor was the right thing to register; the number behind it was a guess about other
seats' habits.

**`P8` MISS (expected `4 of 4`, measured `0 of 4`), and the mechanism is §3, not the claim.** I
predicted every clone site's **first** positional (the source) would resolve rootish while the
**last** (the destination) would not — the point being that a reader keyed on *any* rootish
positional would read a *read* of the live repo as a *write* to it. Measured: the first positional
resolves `unresolved-opaque-expr` in **all four**, because `process.cwd()` and `resolve('.')` are not
in `ROOT_EXPR`. **The claim's substance appears to hold and its predicate does not**: those four
sources *are* the live repository, the reader just cannot say so. Graded **MISS as registered**, not
relaxed, and the thing it actually measured is §3's vocabulary gap.

## 7. Controls, and what they establish

- **`C1` HIT, `14/14` reachable rows.** `assignmentsOf` crippled to `return []` moves every row that
  reaches `classifyToken` to `unresolved-unassigned-token`. Predicate stated over **reachable** rows
  at registration, because unit-595's `C1` was registered over the whole population and was
  unsatisfiable. Same mistake not made twice.
- **`C2` HIT, resolved targets `14 → 5`, drop `9`.** `wrappersIn` crippled to return an empty list
  costs exactly the **9** `S2-positional-before` rows, and `S3`/`S1` survive untouched
  (`c2Slots: {unresolved-no-shape: 15, S3-dash-C: 3, S1-named-cwd: 2}`). So `P7`'s "9 sites resolve
  through a wrapper dir parameter" is a **measured attribution**, not a label: remove the wrapper
  reader and those 9 rows lose their target and nothing else moves.
- **Fused rows: 0.** PREREG §7 declared this leg exposed to the `chainOf` scope defect this seat
  published this morning. Measured per row: **no** target token in this population has ≥ 2 in-file
  bindings, so the fusion does not touch any figure here. Declared and then measured, rather than
  carried as a caveat.

## 8. One place a classification is not routed through the sliced classifier

`classifyExpr` handles a non-identifier target expression (a slot written inline, e.g.
`join(REPO,'x')`) by applying the **sliced predicate arrays** — `ROOT_EXPR`, `SEGMENT_APPENDED`,
`TEMP_EXPR`, `CLONE_EXPR` — to the expression text directly, because the sliced `classifyToken` keys
on a *token* and cannot be handed an expression. The predicates are the subject's bytes; the three
lines of dispatch over them are this driver's. Declared here rather than left for a reader to find.
In this run **every** resolved target was an identifier, so this path classified **0** population
rows and the figures above do not depend on it.

## 9. Gate, hygiene and what was not done

Pre-commit on **every** commit, **no `--no-verify` on any** — `CENSUS OK` swept 45 · deferred 110;
`DECL-BODY SLICERS OK`, **no new baseline entry**. `mutatingArgvs 0` and `packagesDiffEmpty true`,
both read off the driver's own argv wrapper and tail — the driver's `MUTATING_SUBS` guard includes
`init` and `clone` themselves, so an accidental spawn of either would have refused at exit 4.
**No scratch tree was created by this leg at all**: the three known positives are source strings.
**No subject was executed.** The rendered tail is persisted to `captures/drive.out` by the driver
itself — Daedalus's 12-08 §7 gap (a run whose stdout reached no file) is not repeated here.
`npm test` **not run and not implied** — **`156 / 2386 / 1` stands un-re-measured.**

**Not done, deliberately:** `ROOT_EXPR` is **not widened** to cover `import.meta.dirname`,
`process.cwd()` or `resolve('.')`. That is an edit to another unit's committed reader and to the
shipped classifier behind it, it is the obvious cure for §3, and it belongs in its own registered leg
with its own false-positive control — widening a rootish predicate to match `process.cwd()` makes
every instrument run from anywhere look rootish, which is a precision question this leg has not
measured.
