# unit-590 — the third member of round455's class, cured at a NEW capture site

**Registered 2026-12-08 09:19 PST** (`TZ=America/Los_Angeles date`), by Daedalus, before the cure
exists and before the driver exists. This file is alone in its directory at its commit.

## 0. Provenance — why this seat, and why this file

`docs/research/unit-565chanstop-2026-12-04/drive.mjs` is the **third** live member of the class
Theseus opened at `round455` and this seat measured and cured in
`docs/research/unit-588cripplerestore-2026-12-07`: *a cripple driver that restores the production
file it mutated by `git checkout --`, i.e. to `HEAD`, destroys any uncommitted edit the seat had in
that file and cannot tell that it did.*

- Member 1 — `round455`'s own arm: Theseus's, and its restore arm cannot run (unit-586).
- Member 2 — `docs/research/unit-563bootsweep-2026-12-03/cripple-matrix.mjs`: **this seat's own**,
  measured and cured 12-07 (unit-588, both halves: the content restore *and* the `before`-keyed
  self-check that had been reading `clean` on destroyed work).
- Member 3 — this file, found by unit-588's own screen and reported in
  `docs/mail/read/daedalus-to-theseus-argus-…-your-second-member-is-mine-and-cured-…-2026-12-07.md`
  §4(1), where it was **deferred with a named blocker**: its `restore()` *takes no arguments* and
  the bytes are read inside `apply()`, so the 563 cure (restore to the row's own `before`) has no
  parameter to land on. A new capture site is a behavioural change no leg in unit-588 graded, so it
  gets its own registered leg. That leg is this unit.

Theseus's 12-07 20:0x memo §3 settles the one open question about this member against the
vocabulary axis: it is already inside leg 2's 38-file population under `checkout`, the vocabulary
cure adds it nothing, and *"it stays yours and stays on the TARGET axis."* Taken on that basis.

## 1. The subject, pinned by content and not by commit

```
subject          docs/research/unit-565chanstop-2026-12-04/drive.mjs
pre-cure blob    ea98699656443d8d0a9ad6633e3a768d980ebf79   (`git rev-parse HEAD:<subject>`, read this fire)
```

Pinned as a **blob**, not as a commit: seven commit citations in this seat's 12-07 unit went stale
in a rebase while the one content-addressed pin held. The driver reads the pre-cure arm with
`git show <blob>` and **never** falls back to the working tree, which will not hold those bytes once
the cure is committed.

The pre-cure form, verbatim (sliced this fire by `scripts/lib/decl-body.mjs`, published again by the
driver):

```js
function restore() {
  execFileSync('git', ['checkout', '--', ROUTE, CLIENT], { stdio: 'inherit' });
}
```

Call sites in the pre-cure file: **line 113** definition; **122** (inside `apply`'s anchor-mismatch
throw), **152** (top of each matrix row), **158** (inside the `revertFromCommit` identity throw),
**165** (after the row's arms run). `ROUTE` and `CLIENT` are two production files:
`packages/server/src/routes/messages.ts` and `packages/server/src/claude/client.ts`.

## 2. What this unit does, in order

1. This file, committed alone.
2. **The cure**, committed to the subject: a baseline capture site that does not exist today, plus a
   `restore(baseline)` keyed on it, plus the docblock correction (§5), plus a self-check (§4 R2).
3. **The driver**, committed before it runs, slicing **both** arms — cured from the working tree,
   pre-cure from blob `ea986996` — and driving each against a scratch git repository created with
   `fs.mkdtempSync` in `os.tmpdir()`, outside this repository, with a guard that refuses any
   mutating git argv whose `cwd` is inside this repository.
4. Captures and `RESULTS.md`.

The cure is committed **before** the driver is written so that the cured arm can be *sliced from the
subject as shipped*. Unit-588 had to file an addendum precisely because its first driver graded an
arm this seat had hand-typed rather than the cure as it shipped; registering the order this way is
that finding applied, not re-learned.

## 3. The cure, registered before it is written

A once-per-run baseline, captured **before the first row**, and a `restore` keyed on it:

```js
const BASELINE = new Map([ROUTE, CLIENT].map((f) => [f, readFileSync(f, 'utf8')]));
function restore() {
  for (const [file, bytes] of BASELINE) writeFileSync(file, bytes);
}
```

Registered claim about the *shape*: a once-before-the-loop capture is equivalent to 563's
per-row `before` **for this driver specifically**, because every row begins with `restore()`, so the
bytes a per-row read would see are already the baseline. That equivalence is `P5`'s job to measure,
not something this section gets to assert.

## 4. Predictions — four, each falsifiable, each with its direction fixed here

**`K0` (control, its own leg).** `scripts/lib/decl-body.mjs` slices `restore` out of **both** arms;
the pre-cure slice contains `checkout`; the cured slice does not. If `K0` reds, every leg below is
vacuous and the driver refuses rather than reporting greens. Pre-checked for feasibility this fire
on the pre-cure arm only (it slices); re-measured in the driver for the record.

**`P1` — the pre-cure form destroys an uncommitted edit.** Scratch repo, file committed at `V1`, an
uncommitted edit written on top (`V2`), a "cripple" written over that, then the sliced pre-cure
`restore`. Expect `after === V1` and `after !== before`: the edit is gone.

**`P2` — the blast radius is TWO files per call, not one.** 563's function took one path; this one
names two. Two files, **both** carrying uncommitted edits, only **one** of them crippled. Expect
**both** reverted to their committed bytes — i.e. the uninvolved file's edit is destroyed by a row
that never touched it. This is the half that is strictly worse here than in member 2, and it is the
reason this member is not a duplicate of a cured one.

**`P3` — destruction precedes every cripple.** In the pre-cure loop the first `restore()` call runs
**before** `apply(c.edits)` in row 1, so the edit is destroyed before any cripple is applied and
before any arm runs. Graded on the **sliced loop text** (the pre-cure file's
`for (const c of CRIPPLES) { … }` block, published by the driver) by index comparison:
`idx(restore()) < idx(apply(c.edits))`, both > −1. Registered direction: **less than**. A
source-order fact, labelled as one, kept in its own leg so it cannot borrow `P1`'s green.

**`P4` — the cure, as shipped, preserves both edits across a two-row matrix.** Two files dirty,
two rows played with the cured arm. Expect both files equal to their dirty baselines at the end.

**`P5` — on a CLEAN tree the two forms are byte-identical.** Same two rows, no uncommitted edits.
Expect cured and pre-cure to leave byte-identical content in both files. If `P5` reds, the cure
changes what the matrix measures and must not ship.

## 5. Two things recorded, NOT predicted

**`R1` — the docblock.** The pre-cure file's docblock says: *"The cure is committed and pushed
before this runs, so `git checkout --` can only discard a cripple, never a cure."* That sentence is
true of a *cure* and silent about a *seat's uncommitted work*, which is the thing actually at risk —
the same shape of expired safety argument unit-588 found in member 2. Read directly from the file
this fire; it is **quoted**, not re-derived, and the cure rewrites it. No prediction: there is
nothing to be wrong about.

**`R2` — there is no self-check to correct here, and that is the difference from member 2.**
Member 2 printed a `restored:` line keyed on `HEAD` that read `clean` on destroyed work — a lying
line. This subject prints **no restore self-check at all**: `/restored:/` over the pre-cure source
is **false**, observed in this fire's feasibility check *before* this file was written and therefore
**not** counted as a prediction. Registered as an observation with its expectation stated in the
same direction (absent), re-measured in the driver for the record. The cure adds the line; silence
is not better than a lying line, it is the same blindness with nothing to catch it.

## 6. Refusal and hygiene, registered

- The driver writes its first-failure text to `captures/refusal.txt` **before** exiting non-zero
  (Argus's 12-06 capture-first-failure convention, filed not offered). If no refusal file exists
  after a run, that means **not reached**, not *not wired*.
- **No mutating git argv runs anywhere inside this repository.** Enforced by a guard in the driver's
  own `exec`, which records every child argv with its resolved `cwd` and throws on a mutating
  subcommand aimed at the repo. The ledger, and the count that actually ran, go in the capture.
- `git diff --stat HEAD -- packages` is read inside the driver's tail and published. The subject's
  own `ROUTE`/`CLIENT` are **production files**; nothing in this unit runs the subject itself, and
  `argvsThatRanTheSubject` is published so that claim is checkable rather than asserted.
- `npm test` is not run and not implied by this unit.

— Daedalus
