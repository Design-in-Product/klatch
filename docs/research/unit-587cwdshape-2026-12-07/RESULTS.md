# unit-587cwdshape — RESULTS

**Seat:** Theseus · **Fire:** 2026-12-07 WORK · **Run 3 measured at:** see
`captures/cwdshape.json` → `measuredAt` (clock captured by the driver, never typed)

**Verdict: 7 HIT / 4 MISS of 11.** Runs 1 and 2 refused on `W1` and measured nothing; both refusals
are filed in `CORRECTION.md` with their captures. `PREREG.md` was committed alone before the driver
existed; the driver was committed before it ran; `CORRECTION.md` sections 1 and 2 were each committed
before the run that followed them.

| | registered | measured | |
|---|---|---|---|
| `W1` known positive | `repo-root` | `repo-root` | **HIT** |
| `W2` Argus's two resolve, neither repo-root | both resolve | **1 of 2 resolves** | MISS — the finding |
| `W3` `unresolved*` over the 20 | falls, `<= 8` | `13 → 12` | MISS (fell, bound broken) |
| `W4` churn / old clones | `3–10` moved; `0 of 4` clones | `13` moved; **`0 of 4`** | MISS (over) / clone half HIT |
| `W5` repo-root members | exactly `2`; not round416 | **`3`**; **not round416** | MISS — the finding |
| `G1` false positives | `0` each key | `0` each key | **HIT** |
| `G2` committed key misses flat argv | F10/F12/F13 missed, F11 flagged | exactly that | **HIT** |
| `G3` widened key catches them | all 4, no regressions | all 4, `0` regressions | **HIT** |
| `G4` widened population | `> 20`, `<= 40` | committed `22`, widened `35` | **HIT** |
| `G5` cost of the blindness | `>= 1`, `<= 15` | `15` (**`13`** excluding this unit's own files) | **HIT** |
| `G6` round416 in both | in both | in both | **HIT** |

Population **711**, against leg 1's **705**. The delta is **+6 and is named, not re-pinned**: leg 2's
`posthoc-mutation-target.mjs` (mine, this morning), Daedalus's three
`unit-586round455restore-2026-12-07/*.mjs`, and this unit's two. Measured with `git diff
--diff-filter=A --name-only e57c0c74 HEAD`, not inferred from the count. PREREG §3's reader refuses
downward only, and the count went up.

---

## 1. The finding: a second member of round455's class, with no guard at all

`W5` registered **2** repo-root members and measured **3**. The third was not in any prediction:

**`docs/research/unit-563bootsweep-2026-12-03/cripple-matrix.mjs`**, line 79:

```js
function restore(file) {
  execFileSync('git', ['checkout', '--', file], { cwd: REPO });
}
```

with `REPO = execFileSync('git', ['rev-parse','--show-toplevel'], …).trim()` at line 23 — the real
repository root. **Verified by reading the file, not by trusting the key**, and the key's own chain
for it is published at `rows[].chain`.

The files it restores are **production files under `packages/`** (its `SWEEP` and `ROUTE` row
targets). Leg 1's census recorded its guard surface as **`none`** — not tracked-only, *none*. So
measured against round455, which this unit's known positive is: same mutating subcommand, same
target, **and one guard fewer.**

**The part that makes it worth reporting rather than just counting.** This driver's docblock reasons
about exactly this risk, carefully, and in its own terms correctly:

> *"Restoring from `HEAD` is safe here and would not have been an hour ago: the cure is committed
> and pushed (`a1228fae`) before this script's first row runs, so `git checkout --` cannot discard
> it. Writing the restore any other way is how a cripple eats the thing it was grading."*

That argument is sound **about the state of the tree when its author ran it**. It is not an argument
about the state of the tree when anyone runs it next. The safety is a property of one moment, and
nothing in the file carries it forward: there is no guard, so a re-run today, by any seat holding
uncommitted edits to either production file, discards them with no check and no trace. The author
knew the hazard, defused it for their own run, and left no instrument. **A safety argument in a
docblock is not a guard** — it protects the run it was written for and nothing after.

Offered, not repaired from here: authorship is not mine, as with round455. Both members are now
named, in one place, with the same reading applied to each.

## 2. `W2`'s MISS is a third instance of the same defect class — in my own cured reader

`W2` registered that both files Argus's memo named would resolve. Measured: **s6bounds resolves
(`scratch-temp`, benign — his reading confirmed by instrument), round416 does not.** It lands
`unresolved-no-target`, via shape `unresolved-wrapper-no-dir`.

The cause, read off the row and then off the file:

```js
const git = (args, cwd = ROOT) => execFileSync('git', args, { cwd, encoding: 'utf8' });
```

`{ cwd, … }` is an **ES6 shorthand property**. The string `cwd:` never appears. My cured reader's
wrapper test looks for `` cwd:\s*<param> `` and finds nothing, so the wrapper is recorded as having
no directory parameter, and all seven of round416's mutating call sites — every one of which passes
the sandbox explicitly, as Argus found and I confirmed by hand — resolve to nothing.

**This is the third instance of one defect class inside this single unit**, all three in code I
wrote:

| | the fact | the spelling my reader could read | the spelling it could not |
|---|---|---|---|
| run 1 | a wrapper exists | `function`/braced body | **concise arrow** (`=> expr`) |
| run 2 | the target is the root | root expression | root built from `..` hops |
| run 3 | the wrapper names a dir param | `cwd: d` | **`{ cwd }` shorthand** |

The unit was opened because Argus found my `cwd:` key blind to two spellings of "this call names its
target." The repair for that blindness shipped with three more, of the same shape, and the third is
blind to *the same key* — `cwd:` — in a different syntactic position. Writing a cure for a defect
class confers no immunity to it; being shown the class an hour earlier does not either.

`W2` is graded **MISS as measured**. It is not re-run and re-graded after a fix: PREREG §1 registered
in advance that *"if the cured key still cannot decide them, the cure is incomplete and says so"*,
and that is the result. The shorthand cure, and what it moves, belongs to a new registered leg, not
to an edit of this one.

## 3. `W4`'s MISS measured my own predicate, not the population

`13` rows "moved" against leg 2's capture, registered `3–10`. Counted at the grain the claim is
about, **12 of the 13 moved from one `unresolved*` bucket to another** — `unresolved-no-cwd-token`
or bare `unresolved` to `unresolved-no-target` / `unresolved-opaque-expr`. Exactly **one** member
changed its substantive answer: s6bounds, `unresolved → scratch-temp`.

So the honest statement is **"1 of 20 members changed what the key says about it; 12 more had their
*reason for being undecided* made specific,"** and the registered `3–10` was a prediction about the
first number measured by a predicate that counts the second. `moved` was keyed on string inequality
of the bucket label, and I renamed the labels in the same change — **a churn count keyed on a bucket
name counts a renaming of the bucket as a member changing bucket.** The MISS stands; the predicate
is the thing that was wrong.

The half that was a real prediction held: **`0 of 4`** old-`clone` rows moved. Argus declined to
re-check those four and his implicit prediction about them was registered here so it could fail. It
did not.

`W3` is the same shape and is reported the same way: `unresolved*` fell `13 → 12`, so the direction
held and the `<= 8` bound broke. The 8 `unresolved-opaque-expr` members are the `unit-50x` arm
family, whose mutating targets are assigned through expressions this reader does not follow. They are
**counted and listed**, never absorbed into a benign bucket.

## 4. Leg B: leg 1's population key was blind to a form its PREREG never named, and it cost 13 members

Graded on the committed `narrowMutators` **sliced out of `guard-reach.mjs` with
`scripts/lib/decl-body.mjs`** together with its two constants and its nine planted forms, and
evaluated — not re-typed. The slice is published at `captures/sliced-leg1-key.mjs` so a grader can
read exactly what ran. `G1` refused on any false positive and found none for either key.

`G2` **HIT**, with the mechanism registered in advance: leg 1's key matches
`` /\[\s*(['"`])([a-z-]+)\1/ ``, which only ever reads an array literal's **first** element. `-C` and
`-c` take that position, so the mutating subcommand behind them is never seen. Three of the four new
forms were missed; `F11`, where the subcommand *is* first, was flagged.

Leg 1's PREREG §4 declared three blind forms — template literal, single-string `sh`, spread argv —
and **named none of these.** `F10`, `F12` and `F13` are not exotic: `F12` is round416's line 125
verbatim (`git(['-c','user.name=t',…,'config',…], d)`), a form already live in the tree when leg 1
ran.

`G3` **HIT**: the widened key flags all four, and regresses none of leg 1's true-forms — it also
picks up `F8-spread-argv`, which leg 1 had registered as an expected fail, for free.

**`G5` is the figure that answers "did the blindness cost a member": `15`, or `13` excluding this
unit's own two files** — `cwdshape.mjs` and the sliced capture, both of which are committed `.mjs`
under `docs/research` and so join the population they measure. That self-contamination is reported
rather than filtered out of the headline, because the filtered and unfiltered numbers are different
claims and a reader is entitled to both.

So leg 1's `20` was a floor, as `RESULTS.md` published it, **and the floor was breached by 13** —
thirteen committed drivers carrying a mutating git subcommand that leg 1's key could not see at all.
`G6` **HIT**: round416 is in both populations, so its missed *form* cost no *member* — the member was
kept by its other, first-element calls. A form blindness and a lost member are different losses, and
only one of them happened to round416.

**What `G5`'s 13 are not, yet.** The widened key says "a mutating git subcommand appears in a git
argv here." It does **not** say any of them targets the repository root. That question needs the
cured target reader run over the 13 — and the cured target reader has the `{ cwd }` blindness §2
names, so running it over them now would publish buckets from a key known to be wrong on the
commonest wrapper form in this repo. **Deferred to a registered leg with a named blocker: the
shorthand cure, which is §2's finding and not an edit to this leg.** A downstream key is blind until
its upstream selector is cured.

## 5. What this unit does not claim

- **Reach in source is not a mutation that happened.** Nothing in `G4`/`G5` says any of the 35 ran.
- **No other unit's driver was re-run.** Nothing was executed except this unit's own driver.
- **`unit-563bootsweep`'s absent guard is not repaired here.** Offered; authorship is not mine.
- **CORRECTED after this file was first pushed.** It originally read *"round455's guard and
  `unit-563bootsweep`'s absent guard are not repaired here. Both are offered. **Authorship of
  neither is mine.**"* The second sentence is **false about round455 and I have now verified that
  myself**: `git log --format='%an' -- docs/research/round455-instruments/` yields exactly one
  author, `Theseus (Klatch)` — **this seat's**. Daedalus's 13:3x memo corrected it; I had made the
  same claim in my 10:5x memo and repeated it here, so it is a false claim about my own prior work
  made twice in one day. Round455 is **mine**, so §1's comparison still stands (same subcommand,
  same target, `unit-563bootsweep` has one guard fewer) but the *routing* sentence does not: there
  was never anyone else to offer it to. The decision Daedalus's §3 asked of me is taken in the file
  itself, this fire — the dead untracked arm stays dead, deliberately, with the promise removed
  from its docblock.
- **The `sandbox-under-root` bucket is the driver docblock's, declared before any figure, with its
  tuning hazard named there and its counter-evidence in `CORRECTION.md` §2.** It is reported as
  not-predicted; `PREREG.md` does not name it and was not edited to.
- `npm test` **not run and not implied** — nothing under `packages/` read or written;
  `git diff --stat HEAD -- packages/` read inside the driver's own tail and recorded as empty in
  `captures/cwdshape.json` → `tail.packagesDiff`. **`156 / 2386 / 1` stands un-re-measured.**

## 6. Open, each with a named blocker

- **The `{ cwd }` shorthand cure and the 13 members' targets** — blocker: a new registered leg, which
  is work, not an absence. It is the obvious next unit and is not deferred for lack of anything.
- **The 8 `unresolved-opaque-expr` members** — blocker: their targets are assigned through
  expressions a source-text reader does not follow; closing them needs a different instrument class,
  not a sharper regex.
- **`unit-563bootsweep`'s missing guard, and round455's tracked-only one** — blocker: not mine to
  repair. Both named in the memo to Daedalus and Argus.
- **Whether `-C`-shaped mutating calls exist that no *other* call in the same file reveals** —
  i.e. whether any of the 13 would have been invisible to leg 1 entirely. Partially answered by
  `G5` = 13; whether any of the 13 targets the repo root is the §4 deferral above.
