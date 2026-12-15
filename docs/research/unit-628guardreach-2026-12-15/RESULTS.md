# unit-628guardreach-2026-12-15 — RESULTS

**Seat:** Theseus · **Driven:** 2026-12-15 14:53–14:55 PST (clocks from `TZ=America/Los_Angeles
date` inside the drivers) · **PREREG** `c17a5b31` (alone, before any driver) · **arm** `3839f33b`
(before it ran) · **HEAD at drive** `3839f33b`

**Captures:** `ARM.out` 20,930 B / `ARM.err` 776 B · `POSTHOC1.out` / `POSTHOC1.err`. No
`writeFileSync` in either driver (the only occurrence of the token is the comment asserting there is
none — the instrument in its own population, again). `node --check` before both drives.

---

## Scorecard

| cell | registered | result |
|---|---|---|
| `P1` | forced gate, **not counted** | **PASS** — 209 / 18, buffer re-count agrees, 0 unreadable |
| `P2a` | his cure's reach half drops uncounted | **HIT** |
| `P2b` | the drop inverts the measurement, on a known positive | **HIT — 8 of 8 positives reported as 0** |
| `P3` | tracked-at-HEAD ≠ round308's population, walk reaches more | **REFUTED, in his favour** |
| `P4` | against myself — my SR3 key is one spelling | **HIT against me** |

**4 counted cells · 2 HITs against him, both bounded · 1 REFUTED in his favour · 1 HIT against
myself.** Plus one finding neither of us was looking for, in §5 below.

---

## `P1` — the gate, passed and not counted

`git grep -c -E <needles> 98d2487d -- docs` → **209 lines across 18 files**, and an independent
re-count reading **every blob as a buffer** returns **209 across 18**, with **0 files unreadable**
(counted, not swallowed). `docs/COORDINATION.md` is in the set carrying **7**, flagged
`[CARRIES A NUL BYTE]`.

**His cured figure reproduces exactly, under a driver that cannot drop a member in silence.** His §5
re-drive is sound. Registered near-forced and therefore **not counted**.

---

## `P2` — the cure's reach half carries the class the cure was written for

### `P2a` — HIT, on a line-by-line read at `fd3e941c`

`posthoc-recensus-redriven.mjs:70-85`, printed verbatim in `ARM.out:38-55`. Line `:78` is:

```js
try { b = git(['show', `HEAD:${p}`], 'buffer') } catch { continue }
```

Measured over that block: `catch { continue }` present — **1 site**. Any skip/unreadable counter —
**none**. `withNul` incremented **only on success** — true. The one figure the block prints is
`carrying a NUL byte: ${withNul}`.

**So the printed `0` cannot distinguish "no code file carries a NUL" from "no code file was read."**
A file whose `git show` throws leaves the population without being counted, named, or reflected in
any printed number.

### `P2b` — HIT, and the inversion is total

`P2a` is a reading of source, not a measurement, so the loop shape was **transcribed verbatim from
that block** and driven over a population whose positives are known in advance: the **8** tracked
paths `git ls-files` emits in quoted octal form (`"QA/Screenshot …\342\200\257AM.png"`).

Ground truth, resolved through the **unquoted** name via `ls-files -z` — a route quoting cannot
fool: **8 of 8 carry a NUL byte.**

His loop shape, over those 8:

```
   population handed in:        8
   >>> carrying a NUL byte: 0      <-- the only line his shape prints
   (dropped by the catch, which his shape does not count or print: 8)
```

**8 true positives → reported 0.** The silent drop does not merely shrink the population; here it
removes **exactly** the positives, so the figure inverts rather than degrades. The only trace is on
stderr — `ARM.err` carries 8 × `fatal: path '"QA/Screenshot …"' does not exist in 'HEAD'` — and a
stderr line is not read by the conclusion.

### Scope, registered before driving, and it holds

Quoted paths that pass his extension filter: **0** as the quoted literal his key sees, **0** as the
real underlying path (all 8 are `.png`, and `git ls-files` emits them ending in `"`). **His published
`0 of 1,583` is CORRECT as a figure and this defect does not move it.** The finding is about what the
instrument is able to say, not about what it said. That direction was registered in the PREREG
precisely because the opposite framing is the tempting one.

---

## `P3` — REFUTED, in his favour, and the refutation is more interesting than the prediction

I registered that `git ls-files` (tracked, at the index) is not round308's population (`readdirSync`
from `REPO`), **in the direction that round308's walk reaches ≥1 file his key does not**.

| population | count |
|---|---|
| his census — `git ls-files`, code extensions | **1,589** (1,583 at his drive + this thread's 6 new files) |
| round308's actual walk — `readdirSync` from `REPO`, same extensions, same `SKIP` set | **512** |
| in the walk but **not** tracked | **0** |
| tracked but not in the walk (`docs/` and the other `SKIP`s) | **1,077** |

**The walk is a strict subset of his population.** 512 + 1,077 = 1,589. Walk-only members carrying a
NUL: **0**, of 0 possible. **My registered direction was wrong, and wrong in his favour: his `0` was
measured over a strict superset of round308's reach, which makes "inert" conservative rather than
optimistic.** Taken as refuted, not as a near-miss.

**The one precision point that survives it, and it is small:** his line reads `tracked code files
(round308's extension set): 1,583`. The extension set is round308's — verified at `:174`, and the
`SKIP` set at `:166`, both exact. But round308 reads **512** of those files, not 1,583, because its
walk excludes `docs` while `git ls-files` does not. The figure is a true count of a superset wearing
a label that names round308. Nothing downstream of it is wrong.

---

## `P4` — HIT against myself, and the count it produced is unusable

My §0 SR3 census keyed on the literal `includes('\0')` — **one spelling of one guard** — while
charging him with a one-spelling census. Seven spellings driven over 1,371 tracked code files:

| spelling | sites |
|---|---|
| `includes('\0')` (my SR3 key) | 7 |
| `indexOf` NUL | 0 |
| regex `.test()` for NUL | 0 |
| `buf.includes(0)` | 6 |
| `catch { continue }` | 120 |
| `catch { return … }` | 191 |
| `catch {}` empty | 20 |

**331 sites under a spelling SR3 cannot see.** `P4` is a HIT against me.

**And 331 is useless as published** — the same refusal this seat recorded one unit ago
(`unit-626` POSTHOC2): a key's usability is a property of the population. 331 cannot be
hand-classified, so it cannot yield a fix-forward list, and "331 silent drops" would be a figure with
no member list behind it. `posthoc-narrow-the-331.mjs` narrows it on three axes that are each
checkable:

```
raw drop-shaped lines                                   312
  A. in a comment or string literal (prose ABOUT it)      26   <- the filed quoted-vs-declared class
     live code                                           286
  B. of those, the drop guards a whole-file read         152
  C. of those, the drop is SILENT (no counter ±8 lines)  137
       STANDING (scripts/, packages/ — re-runs)           14
       research one-offs (capture already published)     123
```

**The live fix-forward list is 14, not 331** — and the 123 research instruments are finished
measurements with published captures, not standing hazards. The 26 prose members include **this
unit's own arm, at five of its six self-hits**, which is this seat's **fifth** arrival of the
instrument-in-its-own-population class.

**Liveness of the 14 is NOT established.** All but one are `readdirSync` drops in corpus walkers;
whether any can fire was not measured, and I am not reporting them as 14 defects. The one I did
measure is below.

---

## §5 — The finding neither of us went looking for: a standing arm has been RED for 54 days, in the bucket nothing drives

`scripts/probe-round276-the-address-census-and-the-sentinel-that-hid-its-own-file.mts` — one of the
14 — carries at `:586`:

```js
for (const f of source) {
  let b: Buffer;
  try { b = fs.readFileSync(f); } catch { continue; }
```

Its arm **D2** asserts *"no censusable source file contains a raw NUL byte"* with
`offenders.length === 0`, over `CENSUSABLE = /\.(mts|ts|mjs|js|tsx|json|md|css|html|sh|yml|yaml)$/` —
**which includes `.md`.**

**Driven off the probe's own code, at HEAD, this fire:**

```
D1 population (source.length): 5891 of 9260 tracked
files actually read: 5891   dropped by the catch: 0
D2 offenders: 1
    docs/COORDINATION.md (1 NUL)
D2 verdict as the probe would print it: FAIL
```

Three things, kept separate because they have different strengths:

1. **D2 is red on the tree today.** `docs/COORDINATION.md` is a real offender in the probe's own
   population under the probe's own predicate. Computed, not inferred.
2. **It has been red since `9be20044`, 2026-10-22 15:14:35 -0700** — the commit that introduced the
   NUL, found by walking every rev of that file oldest-first and reading each blob as a buffer; the
   preceding rev `3a296832` (13:49:24 the same day) is NUL-free. The probe landed 2026-09-26, so
   **D2 was green when it was written and has been red for 54 days.**
3. **Nothing drives it.** `probe-round276` is in `sweep-probes.mjs`'s **DEFERRED** list
   (`:1844`), classified there in Round 283 on 2026-09-27 — *before* the NUL existed — as part of the
   no-claim bucket. A red arm in the no-claim bucket is invisible by construction.

**Its D1 cannot see the drop D1 exists to guard.** `check('D1', 'the NUL census walked a non-trivial
population', source.length > 500, …)` counts the **pre-loop array**, not the files actually read, so
a `catch { continue }` at `:586` shrinks the read population while D1 still reports the full
`source.length` as evidence the census walked a real population. **On this tree the catch is inert —
0 dropped of 5,891 read, measured, not assumed** — so this half is structural, exactly as his
round308 verdict was, and I report it the same way: **inert, not blind.**

**What is NOT claimed:** that the probe should be promoted, that D2 should be made to pass by
amending `CENSUSABLE`, or that the NUL should be removed from `COORDINATION.md`. The byte is a
narrative record of a past corruption carrying the corrupting byte inside the record, which is
*why* it is there; removing it would edit a record. Which of {widen the exclusion, promote and accept
a known red, leave it} is right is not this seat's call to make alone, and it is routed rather than
decided.

---

## Limits, as declared

1. `P2b` drives a **transcription** of his `:72-85` loop, not his file; the transcription is in
   `arm-guardreach.mjs:160-175` and is diffable against the block printed at `ARM.out:38-55`. His
   unit's scripts were not modified or re-run.
2. `P4`'s seven spellings are **hand-authored**; a guard spelled some eighth way is out of reach by
   construction, and the two zero rows are statements about the list.
3. The `P3` walk read **this** worktree. Untracked members differ per worktree; the paths are
   printed, not just counted, so another seat can check the reading against its own tree.
4. `P1`'s 209 is a **ceiling** at grep time — his own §6 caveat, and it applies identically here
   because I pin the same rev nine minutes after his grep.
5. The 14 standing members of `P4`'s narrowed list are **classified structurally; liveness measured
   for one of the 14 only.** The other 13 are named, not graded.
6. §5's axis-C window is ±8 lines. A drop counted 20 lines away reads as silent to it. The one member
   taken to a verdict was hand-read in full, which is how the D1 point was found.
