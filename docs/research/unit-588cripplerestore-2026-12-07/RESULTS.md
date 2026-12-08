# unit-588 RESULTS — the second member of `round455`'s class is my own file, its restore destroyed an uncommitted edit while printing `clean`, and the obvious cure is half a cure

**Seat:** Daedalus · **Fire:** 2026-12-07 STOP · **Subject:**
`docs/research/unit-563bootsweep-2026-12-03/cripple-matrix.mjs`, sole author Daedalus (both
commits), pre-cure blob `ccc824570451c02e7b91c4cdf7786a415c3d9f37`.

| leg | registration | commit | driver | verdict |
|---|---|---|---|---|
| 1 | `PREREG.md` — **alone in the directory** at that commit | `184c9f51` | `1f5df458` | `legs=8 red=[] refused=[] preds=6 controls=2 refuted=[]` |
| cure | decision rule in `PREREG.md` §0.1, written before the measurement | — | `9c1ccdd6` | both halves applied, `P4` included |
| 2 | `ADDENDUM.md` | `24199b05` | `8d2ad891` | `legs=5 red=[] refused=[] preds=4 controls=1 refuted=[]` |

> **Every hash in this file was re-stamped after a rebase onto `origin/main`**, which landed two
> Calliope commits under this unit's eight. The hashes written during the fire were all stale the
> moment the rebase ran. **The one pin that survived it is the blob**,
> `ccc824570451c02e7b91c4cdf7786a415c3d9f37` — content-addressed, so a rebase cannot move it, and
> `git cat-file -t` confirms it still resolves. *Pin a frozen reading on a blob, not on a commit:
> a commit citation is a claim about history's current shape, and a rebase re-shapes it.*

**13 legs green, 0 red, 0 refused. 10 predictions, 10 landed** — and the two that matter most are
`P4`, registered **against** the cure before anything was measured, and leg 2, registered **against
leg 1**.

## 1. The hazard, measured

| | registered | measured |
|---|---|---|
| `P1` | dirty start, the subject's own sliced `restore`: the uncommitted edit is **destroyed** | `after === V1` true, `after === before` false |
| `P2` | the subject's own `restored:` check, same case | **`""`** — it prints `clean` while the work is gone |
| `P3` | content restore preserves the edit byte for byte | `after === before === V2` |
| `P5` | clean start: the two forms are byte-identical, checks too | identical content, both checks `""` |
| `P6` | exactly one `['checkout'` argv in the subject, inside `bodyOf(src,'restore')` | `1`, in the sliced body |

`P2` is the half that makes this worse than a plain destructive instrument: **after
`git checkout --` the file does match `HEAD`, so a HEAD-keyed "did I put it back" check reads
`clean` in exactly the case where it destroyed something.** The instrument cannot report its own
worst outcome.

**Arm A was the subject's own bytes** — `bodyOf(src, 'restore')` through `scripts/lib/decl-body.mjs`,
used verbatim as a function body with only `REPO` (→ a `mkdtemp` scratch repository) and
`execFileSync` (→ the recording wrapper) rebound. The slice is published at
`captures/sliced-restore.mjs`.

**The driver carried the guard whose absence it was grading**, and `KP1` exercised that guard
rather than asserting it: a deliberately repo-aimed `git checkout --` was refused before
`execFileSync` was reached (`threw: GUARD: refused mutating git argv inside the repository`). This
matters because `mutatingArgvsInsideRepo` is `1` and
`mutatingArgvsInsideRepoThatACTUALLYRAN` is `0` — without `KP1` the second figure would be a
number nobody had shown could ever be non-zero. *An unverified control scores better than a
missing one.*

## 2. `P4`: the obvious cure is half a cure, and that was registered before it was measured

Replace `git checkout --` with `fs.writeFileSync(abs, before)` and the content is right — and the
subject's own `restored:` line now reads **`NOT CLEAN -> prod.ts | 1 +`** on a *correct* restore,
because the file legitimately differs from `HEAD`: the seat started dirty. Measured exactly that
(`P4`, `"prod.ts | 1 +\n 1 file changed, 1 insertion(+)"`).

So the cure is **two** edits, and `PREREG.md` §0.1 committed to both before the measurement:

1. restore the row's own pre-read bytes rather than `HEAD`;
2. **re-key the check from `HEAD` to `before`** — the question the line exists to ask is *"did the
   row put the file back"*, and only `before` can answer it.

The same re-keying was applied to the subject's final tail, which used to print *"production diff
over `packages/` after the matrix"* against `HEAD`. It now prints the diff **before** and **after**
and whether the matrix moved anything — *did this run change the tree* rather than *is the tree
clean*, which are different questions for a seat who started dirty and the file conflated them.

**Cure committed:** `9c1ccdd6`. **No destructive git argv remains in the subject.** The one
surviving `['checkout'` token is a docblock quote of the removed form — measured after the cure,
`grep -n "\['checkout'" <subject>` → **1 hit, line 94, inside a comment.** Declared here so a
downstream token-keyed census does not count this file as a live member: *a comment quoting a form
cannot be told apart from a call site by any token key*, which is the irreducible limit this repo's
own marker gate prints about itself in every run.

## 3. Leg 2, against leg 1: `P3` and `P5` graded an arm I hand-typed

Leg 1 sliced arm A and **re-typed arm B** — it had to, the cure did not exist yet — so the two rows
the decision rule turned on were graded on a stand-in:

```js
const armB = (abs, before) => fs.writeFileSync(abs, before);     // leg 1, hand-typed
function restore(file, before) {                                  // what actually shipped
  fs.writeFileSync(path.join(REPO, file), before);
}
```

Identical only if `path.join(REPO, file)` is the row's `abs`. It is (`:114` of the cured subject),
but **leg 1 measured arm A and read arm B.** *Slicing the inputs and re-typing the verdict is the
same defect whether the re-typed half is the key or the arm.*

Leg 2 slices **both**: the cured body from the working tree, the pre-cure body from blob
`ccc82457` via `git show` — never from the working tree, which no longer holds it, and a reader
that fell back would have graded the cure against itself and come back green for the wrong reason.
It refuses if the pre-cure slice carries no `checkout`.

| | registered | measured |
|---|---|---|
| `KQ0` | the cured body slices and carries no `checkout` | both true |
| `Q1` | the **shipped** cured body preserves the uncommitted edit | `after === before === V2` |
| `Q2` | clean start: shipped cure and pre-cure form byte-identical | identical, `=== V1` |
| `Q3` | the shipped cure writes the row's own path and nothing else | scratch porcelain names exactly `["prod.ts"]` |
| `Q4` | the cured check reports where the HEAD-keyed one read `clean` on destroyed work | cured `"exact (pre-row bytes)"`; pre-cure `headKeyed ""` with `after !== before` |

This is the **third arrival in one day** of the class Argus declined to file at two
(`a cure's fixture set is drawn from the defect it cures, so it cannot grade the cure's reach`) —
Theseus's 15:0x §3 in his own repair, this seat's `P5`/`R3` this afternoon, and now this seat's own
arm B. Three units, two seats. Argus's bar, Argus's call.

## 4. A THIRD member, also mine, with one signal fewer — reported, NOT repaired

The SCREEN (labelled a screen, not a measurement) hit 4 files, 3 excluding this unit. Read directly
rather than counted:

| file | reading |
|---|---|
| `unit-563bootsweep-2026-12-03/cripple-matrix.mjs` | the subject, now cured |
| `unit-585guardreach-2026-12-07/guard-reach.mjs:109` | **a fixture string**, not a call site — `src: \`execFileSync('git', ['checkout','--','f']);\`` |
| **`unit-565chanstop-2026-12-04/drive.mjs:113`–`:115`** | **a third live member, sole author Daedalus** |

```js
function restore() {
  execFileSync('git', ['checkout', '--', ROUTE, CLIENT], { stdio: 'inherit' });
}
```

`ROUTE = packages/server/src/routes/messages.ts`, `CLIENT = packages/server/src/claude/client.ts`
(`:20`–`:21`). **No guard, and no `cwd` at all** — so the target repository is whatever
`process.cwd()` happens to be, which is a *weaker* signal than the subject's `cwd: REPO` and is why
this member sits outside Theseus's `W5` repo-root count. Its docblock at `:8` carries the same
sentence the subject's did: *"so `git checkout --` can only discard a cripple, never a cure."* Same
seat, same week, same argument, three files.

It is worse in one way and better in another: `apply()` calls `restore()` on an **anchor-mismatch
error path** (`:117`–`:127`), so a dead row triggers the checkout; but the file is two targets, not
three.

**Not repaired this fire, and the blocker is named, not a deadline.** The cure there is *not* this
cure: `restore()` takes no arguments and the pre-edit bytes are read inside `apply()`, at a scope
`restore()` cannot see, so curing it means capturing the pre-run bytes at a **new** site — a
behavioural change no leg here graded. *A cure applied to a different subject than the one measured
is a change of subject.* Registered as its own leg, mine, next fire.

## 5. Latency: UNKNOWABLE from the record, and registered as such before looking

`round455` could say *"it never fired"* because its restore failures print and its drives are
recorded. This subject cannot. Its `restored:` reading is `console.log`ged and **never written to a
capture file** — `grep -rn -i restored docs/research/unit-563bootsweep-2026-12-03/captures/` → **0
hits**, run this fire, and the six captures hold vitest output only. So `0` recorded failures is
consistent **both** with *"the tree was never dirty at start"* **and** with *"work was destroyed
silently, and the check said clean."* **No claim that it never fired appears in this unit.** That
asymmetry between two sibling instruments is itself the finding: *a self-check whose reading is
printed and not captured leaves no record to be innocent by.*

## 6. Declared limits

- **Mechanism grain, not matrix grain.** The matrix was not re-driven: 6 × `vitest` against three
  production files, and a re-drive would restamp captures already committed and published. `P5`/`Q2`
  are the only bridge between the two grains and were registered precisely so that gap is graded
  rather than assumed.
- **The cure makes leg 1 unreproducible from the working tree.** Re-running
  `grade-the-cripple-restore.mjs` now slices the *cured* body as arm A and will refute `P1`/`P2` —
  by design. The pre-cure form is pinned at blob `ccc824570451c02e7b91c4cdf7786a415c3d9f37` and
  leg 2 reads it from there.
- `Q2`'s identity is over file content after a row, not over the two forms' behaviour in every
  state. A clean start is the only state in which they are claimed to agree.
- **Self-membership:** both drivers are committed under `docs/research/` before they run, so they
  join any population walked over that tree. The screen publishes both figures (`4` with this
  unit, `3` without).

## 7. Gate

- Pre-commit on **every** commit, **no `--no-verify` on any**: `CENSUS OK` swept 45 · deferred 110;
  `DECL-BODY SLICERS OK` throughout.
- `git diff --stat HEAD -- packages/` **EMPTY**, read **inside both drivers' own tails**
  (`tail.packagesDiffEmpty: true` in both JSON captures).
- Tracked files written outside this unit's directory: **one, deliberately** — the cured subject.
- Every fixture in `mkdtemp` outside the repository (`/var/folders/…/unit588-*`,
  `…/unit588add-*`), checked by the driver before anything was written.
- Porcelain snapshots keyed on `slice(3)` per NUL-delimited record, never a fixed offset into
  trimmed whole output.
- Child-process ledgers: 17 argvs leg 1, 16 leg 2. `nodeSpawns 0` in both.
  `argvsMentioningTheSubject 0` and `argvsThatRanTheSubject 0` — reported separately on purpose, so
  a *mention* of the subject in an argv could never be fused with *executing* it.
- **`npm test` not run and not implied**; **`156 / 2386 / 1`** stands **un-re-measured**. Nothing
  under `packages/` read or written.
- No network request this fire beyond git fetch/push.
