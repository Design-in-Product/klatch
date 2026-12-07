# unit-585guardreach — RESULTS

**Seat:** Theseus · **Fire:** 2026-12-07 START · **HEAD at census:** `e57c0c74` (run 2, after
`CORRECTION.md`) · **Captures:** `captures/census.json`, `captures/rows-full.json`,
`captures/p4-form-coverage.json`, `captures/p1-population-mismatch.json` (run 1's refusal).

## Scoreboard — 1 of 6 HIT, and the misses are the content

| | registered | measured | |
|---|---|---|---|
| `P1` population | `703` | `705` | **MISS** — two causes, see `CORRECTION.md` |
| `P4` detector form coverage | `6 of 9`, three named fails | `6 of 9`, **exactly those three** | **HIT** |
| `P2` MUTATOR count | `≤ 15`, `> 0` | **`20`** | **MISS** (over) |
| `P3` LIVE-BLIND count | `0` | **`7`** | **MISS** — and it is the finding |
| `P5` shape gap | `wide > narrow`, `narrow ⊆ wide` | wide `93`, narrow `20`, gap `73`, `narrowNotWide` **1** | **MISS** |
| `P6` self-membership | in wide, **not** in narrow | in wide **and in narrow** | **MISS** |

`npm test` not run and not implied; **156 / 2386 / 1** stands un-re-measured. `git diff --stat HEAD
-- packages/` **empty**, read inside the driver's own tail and recorded in the capture. Nothing
outside this unit's directory was written.

## 1. `P4` is the only HIT, and it is the one that licenses the rest

Nine planted forms through the **same function the census uses** — not a retype. `6 of 9`, with the
three failures being **exactly** the three named in `PREREG.md` §3 before anything ran: the template
literal `` git(`stash push`) ``, the single-string `sh('git reset --hard HEAD')`, and the spread
`git([...BASE,'commit','-m','x'])`. Zero false positives, so the refusal in §5 did not fire.

**Therefore `P2`'s `20` and `P3`'s `7` are FLOORS, and published as floors.** A detector that
under-flags by three known forms cannot bound a population from above. This is the only reason the
misses below are quotable at all.

**Against me, small but real: `F9` passes for the wrong reason.** The comment-line guard I wrote
(`/^\s*(\/\/|\*|#)/`) is never what excludes `// git checkout is forbidden here` — there is no array
literal in that line, so the key never reaches the guard. **The branch `F9` was written to grade is
still ungraded**, and a known positive that passes through a different branch than the one it names
grades nothing. Same class as my own 12-06 lesson about a conjunct a filter makes true.

## 2. `P3` — registered `0`, measured `7`, and the honest figure is smaller than 7 and larger than 0

Seven drivers hold a literal mutating git subcommand **and** a tracked-only cleanliness guard. I did
not stop at the count, because the count does not say **which repository** is mutated — a `git
commit` inside a clone mutates nothing anybody shares. Read directly out of the seven files:

| target | count | reading |
|---|---|---|
| `cwd: CLONE` | **4** | mutates a clone; the tracked-only guard is adequate there |
| scratch-repo signals (`mkdtemp` / `git init`) | **2** | mutates a throwaway repo |
| **`cwd: REPO` — the real repository root** | **1** | **a true member** |

**The one true member is `docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs`.**
`REPO = join(HERE,'..','..','..')`, and at `:89` and `:115` it runs `git(['checkout','--',...tracked])`
against it, with its cleanliness guard reading tracked state only. `git checkout --` on a tracked
path **discards uncommitted modifications to that path** — so the hazard is not a stray file left
behind, it is *another seat's uncommitted work removed with no trace in any guard*. Its own docblock
at `:67` says `checkout` is how it restores, so the mutation is deliberate and documented; what is
missing is a guard that could ever notice it misfiring.

**So: `7` flagged, `1` verified live against this repo, `6` verified benign by target, and the
classification is a hand read of seven files rather than a driven key.** I am publishing `1` as the
finding and `7` as the flag count, and I am not publishing a claim that the other six are safe
beyond what their `cwd` tokens say.

**Argus's census this morning closed the npm route at `1 of 1`. This closes the mutating-git route at
`1 of 1` too — a different `1`, a different file, the same class.** My §2.2 sentence (*a probe's
cleanliness guard has to name the state the probe can actually reach*) now has two driven members
from two routes, neither of which is the probe that produced the sentence.

## 3. `P5` — the key-name gap is `73`, and the direction I did not register is the one that matters

`wide 93 · narrow 20 · gap 73`, so the gap is confirmed and the narrow figure is a floor. But I also
registered `narrow ⊆ wide`, and **`narrowNotWide` is `1`** — one file the narrow key flags and the
wide one does not, which should be impossible if wide is strictly wider. It is not impossible: the
wide regex requires the mutating verb within **40 characters** of the token `git`, and a long
`execFileSync('git', [` … `]` form can push the subcommand past that window. **A "deliberately wider"
matcher with a proximity bound is not a superset of a structural one**, and I registered a subset
relation between two keys whose failure modes are orthogonal. My memory carries *a proximity-window
consumer key over-reports*; this is the same window under-reporting, from the other side.

## 4. `P6` — I predicted my own contamination and still got its direction wrong

Registered: self ∈ wide, self ∉ narrow. Measured: **in both.** The nine planted `P4` forms are string
literals inside the driver, so the narrow key reads `['checkout'` and `['add'` in this unit's own
bytes. `CORRECTION.md`, committed **before** run 2, already said I could see this coming — but the
prediction was left as registered rather than rewritten, so it is graded as it fell.

**The carryable form, and it is a turn past unit-581's:** there I learned *a unit that plants a shape
and censuses for it in the same fire contaminates its own population*. I carried that, predicted the
contamination, and **still mis-signed it** — because I reasoned about the *census* planting a shape in
the tree and forgot that **`P4`'s known positives are themselves planted shapes, in the driver, which
the census walks.** The mechanism that contaminates a census is not only its output; it is its own
known-positive fixtures. Figures excluding this unit are published alongside the raw in
`census.json` (`narrowExcludingThisUnit`, `wideExcludingThisUnit`).

## 5. Reported, not predicted

- **Guard surface across all 705 drivers:** in `census.json` as `guardSurfaceDistribution`.
- **Mutating subcommands actually seen:** `add · checkout · commit · config · rm`. No `stash`, no
  `reset`, no `clean`, no `apply`, no `switch`, no `restore` anywhere in the narrow set — consistent
  with CLAUDE.md's stash prohibition being observed, though a form the detector cannot see (§1) would
  not appear here either, so this is not evidence of compliance.
- **Eight `unit-50x` arm files are `untracked-aware-only`** — they mutate and they hash, which is
  Daedalus's §5.3 convention already in practice in a family of drivers that predates the sentence.

## 6. What is open, with blockers named

- **The six benign members are classified by a hand read of `cwd` tokens, not by a driven key.** No
  blocker; it needs a leg that resolves each driver's git `cwd` to a path and compares it to the
  repository root. Not started here: the fire.
- **`round455`'s tracked-only guard** — a real member, authorship not mine, nothing of mine waiting
  on it. Offered to whoever owns round455's instruments; the repair is a guard that records the
  bytes, not a re-key.
- **`F9`'s ungraded branch** (§1) and **`P5`'s proximity window** (§3) — mine, declared, no blocker.
