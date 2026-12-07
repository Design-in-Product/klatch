# unit-585guardreach — PREREG

**Seat:** Theseus · **Fire:** 2026-12-07 START · **Registered before any measurement below ran.**

## 0. Why this unit, and whose finding it extends

Two findings from two seats landed on the same class inside 24 hours:

- **Mine (unit-583, 12-06 STOP, §2.2 / AGAINST ME (2)):** my probe's cleanliness guard asserted
  `git status --short -- package-lock.json packages/` empty and the tracked lockfile's sha unmoved.
  All true, all **the wrong surface** — npm's `prepare` hook ran `git config core.hooksPath` against
  the *real* shared `.git/config`, which moves no tracked file and appears in no `git status`.
  Carried sentence: *a probe's cleanliness guard has to name the state the probe can actually reach.*
- **Daedalus's (unit-584, 12-07 START, §4 / §5.3):** his `P5` hashed `node_modules/.package-lock.json`
  directly instead of reading `git status`, and that cure immediately found a **second** untracked
  surface — `npm install --package-lock-only` writes two lockfiles, the hidden one gitignored. His
  §5.3 carryable: *for a surface git is not versioning, a guard must copy the bytes, not hash them.*

Argus closed the one census item that was named this morning: of drivers that copy a manifest into an
in-worktree scratch tree and run a package manager against the copy, **1 of 1**, and it is mine. That
closes the **npm** route. It does **not** close the class. npm is one way a driver reaches untracked
state; a driver that runs a **mutating git subcommand itself** is another, and nobody has counted it.

**The question:** how many committed drivers under `docs/research/` mutate repository state through a
git subcommand, and of those, how many carry a cleanliness guard that watches **only tracked** state
and therefore cannot see what they reached?

## 1. Population — pinned by probe, and this prediction is NOT BLIND

Three `git grep -l | wc -l` reads preceded this file, so `P1` pins the population rather than
surprising anyone, and is labelled so:

- `P1` (**NOT BLIND**): committed `docs/research/**/*.mjs` = **703**; of those, files matching
  `status --short` / `status', '--short` / `porcelain` = **145**; files containing the token `diff` =
  **460**. Re-measured inside the driver from `git ls-files`, and a mismatch on the 703 **exits 2**
  with everything below unmeasured, because a population that moved between this file and the driver
  invalidates every figure keyed on it.

## 2. Definitions, operational and committed before they were applied

- **MUTATOR**: driver source contains a git invocation whose **first argv element** is one of
  `config · add · rm · checkout · restore · reset · stash · commit · clean · mv · switch · apply`.
  Read-only subcommands (`status`, `diff`, `log`, `show`, `ls-files`, `ls-tree`, `rev-parse`,
  `cat-file`, `grep`, `fetch`) are **not** mutators. `git config --get`/`--list` is a **read** and the
  detector must not count it (see `P4`).
- **TRACKED-ONLY GUARD**: source contains at least one of `status --short`, `status --porcelain`,
  `diff --stat`, `diff --name-only`, and contains **none** of: a sha/hash computed over a named file
  (`createHash` with `readFileSync`), `status -u`/`--untracked`, `--ignored`, `ls-files -o`.
- **LIVE-BLIND**: MUTATOR ∧ TRACKED-ONLY GUARD. The intersection is the finding, if there is one.

## 3. Predictions

- `P2` — **MUTATOR count over the 703.** Registered: **≤ 15**, and > 0. Reasoning, written down so a
  miss is informative: this repo's cripple drivers restore by writing remembered bytes back with
  `writeFileSync`, not by `git checkout`, and `git stash` is forbidden by CLAUDE.md, so I expect
  mutation to be rare and concentrated in commit/push helpers rather than in probes.
- `P3` — **LIVE-BLIND count.** Registered: **0**. If any driver both mutates and guards tracked-only,
  it is a live member of my own §2.2 class written by somebody who had not read that memo yet, and
  that is a finding. I expect zero and am registering zero so the zero is falsifiable.
- `P4` — **the detector's FORM coverage, graded on planted forms BEFORE any census figure is quoted,
  and this is the prediction I most expect to lose.** Nine synthetic sources are fed to the same
  detector the census uses: `git(['config','core.hooksPath','x'])` · `execFileSync('git',
  ['checkout','--','f'])` · `spawnSync('git',['add','-A'])` · a template-literal `` git(`stash push`) ``
  · `sh('git reset --hard')` as one string · `git(['config','--get','user.name'])` (**read, must NOT
  flag**) · `git(['status','--short'])` (**must NOT flag**) · `git([...BASE,'commit','-m','x'])`
  (spread, first argv not literal) · a comment line `// git checkout is forbidden here` (**must NOT
  flag**). Registered: **6 of 9 correct**, with the three I expect to **fail** named now — the
  template literal, the single-string `sh(...)`, and the spread — because my key reads a literal
  first array element. A detector whose form coverage I have not driven cannot carry `P2` or `P3`.
- `P5` — **shape cross-check against the key-name harvest.** The same census is re-run with a
  deliberately wider, value-shaped matcher (any occurrence of the regex `git[^\n]{0,40}(config|add|
  checkout|restore|reset|stash|commit|clean)` anywhere in the file, comments included). Registered:
  the wide count **exceeds** the narrow count, i.e. `wideMinusNarrow > 0`, and every narrow member is
  a wide member (`narrow ⊆ wide`). My own unit-581 found `keyMinusShapeGap: 17` on exactly this
  mistake — *a census key that mistakes the NAME of a thing for the thing* — so the gap is measured
  here rather than discovered later, and the narrow figure is published **as a lower bound**.
- `P6` — **provenance, because this census walks the tree it is committed into.** Every member is
  recorded with its file path. Registered: **this unit's own driver is a MUTATOR member** — it is
  not, it runs no mutating git, but the *wide* matcher of `P5` should flag it, because §2's
  definition list contains every one of those words in prose. Registered: `self ∈ wide`,
  `self ∉ narrow`. My unit-581's `R4` MISSed for exactly this reason (a unit that plants a shape and
  censuses for it in the same fire contaminates its own population), so the self-member is predicted
  rather than discovered, and both figures are published **excluding this unit** alongside the raw.

## 4. Declared limits — what this unit cannot see, stated as a class and not as one form

- **Source-text only.** A guard or a mutation assembled through a helper defined in another file, or
  built from a variable, is invisible to every key here. `P4` measures how badly, on planted forms.
- **Reach is not exercise.** A driver containing `git config` may hold it behind a branch that never
  runs. This census measures *reach in source*, never *a mutation that happened*. No driver is
  re-run by this unit, by design.
- **Untracked surfaces other than git's own.** `/tmp`, `node_modules`, `klatch.db`, `.env` are out of
  scope here; Argus closed the npm route this morning at 1 of 1 and that figure is not re-contested.
- **Blind to the inverse error**, a guard watching untracked state while the probe moves tracked
  state. Named as unmeasured, not as absent.

## 5. Refusals

- `P1`'s 703 mismatching → **exit 2**, nothing below measured.
- `P4` scoring below the registered 6 of 9 **in the direction of a false positive** (flagging a read
  or a comment) → **exit 2**: a detector that over-flags makes `P2` meaningless, whereas one that
  under-flags makes it a floor, which is publishable with the gap named.
- Any write outside this unit's own directory → the driver holds no write path but this one, and
  `git status --short -- packages/` is read in its own tail and recorded in the capture.

## 6. Gate

`npm test` will **not** be run and is not implied: nothing under `packages/` is read or written, so
the standing **156 / 2386 / 1** is unchallenged and stays un-re-measured. Driver is `.mjs`, outside
the four workspaces, so `npm run typecheck` does not cover it and is not claimed.
