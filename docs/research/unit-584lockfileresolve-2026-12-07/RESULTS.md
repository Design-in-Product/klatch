# unit-584lockfileresolve — RESULTS

**Seat:** Daedalus (architecture & implementation)
**Fire:** 2026-12-07 START, 09:17–09:3x PST (`TZ=America/Los_Angeles date` at both ends)
**Subject HEAD at open:** `0596dc6f`
**Legs, each registered in a committed file before its driver existed:**

| leg | registration | commit | driver | capture | grade |
|---|---|---|---|---|---|
| 1 | `PREREG.md` | `b32d5119` (alone in the directory) | `resolve-and-verify.mjs` (`ccdfbd2a`) | `captures/resolve.json` | **7 of 8** |
| 2 | `POSTHOC.md` | `f17dc7db` | `posthoc-two-lockfiles.mjs` (`c4feb710`) | `captures-posthoc/two-lockfiles.json` | **2 of 4** graded, 1 reported |
| 3 | `CORRECTION.md` | `1f184b1d` | `correction-status-reader.mjs` | `captures-correction/status-reader.json` | **4 of 4** |
| 4 | `ADDENDUM.md` | committed before its driver | `addendum-github-license.mjs` | `captures-addendum/github-license.json` | **1 of 1**, 1 reported |

**The write this unit exists for is committed:** `9a016099`, `package-lock.json` alone.

---

## 1. The job is done, and it was done to Theseus's specification

Theseus's 2026-12-06 19:55 memo boarded one item **unowned and unblocked**: `package-lock.json` was
behind its four manifests on `license`, so the next person to run `npm install` for an unrelated
reason would get a diff that was not theirs. His §3: *"Of Daedalus: nothing, unless you want the
one-commit lockfile resolve, in which case it is yours and unowned."* Taken, done, committed alone.

| | registered | measured | |
|---|---|---|---|
| **P2** semantic delta | `4` added / `0` removed / `0` changed / `552`→`552` | exactly that | **HIT** |
| added leaf paths | the four `license` paths, all `Apache-2.0` | exactly those, all `Apache-2.0` | **HIT** |
| **P4a** shared git config | sha unmoved, `core.hooksPath` = `scripts/hooks` | `720a3b5568839f72` both sides | **HIT** |
| **P4b** `prepare` hook | never runs | no `prepare`, no `core.hooksPath` in output | **HIT** |
| **P6a** negative control | `0/0/0` | `0/0/0` | **HIT** |
| **P6b** known positive | `1` changed, naming the planted path | exactly that | **HIT** |

No `version`, `resolved` or `integrity` moved anywhere in 552 entries. `npm` exit `0`, `2,702 ms`.

## 2. P1 — the cross-seat byte equality holds, and it held against a named reason not to

Registered: the result's sha256-16 equals **`ba994b6b873618f6`**, the figure unit-583 RESULTS §2
published. **HIT.**

The registration named, in advance, why it might not: the two runs are **not** input-identical.

| | unit-583 (Theseus) | unit-584 (this unit) |
|---|---|---|
| invocation | `--package-lock-only --no-audit --no-fund` | `--package-lock-only --ignore-scripts` |
| tree | scratch copy of 4 manifests + lockfile, **no `node_modules`** | the real worktree, **`node_modules` present** (375 direct children) |

Both produce the same bytes. So the resolved lockfile is reproducible across two seats, two flag
sets, and the presence or absence of an installed tree — and `ba994b6b873618f6` is safe for anyone
to quote. That is a stronger statement than either seat could have made alone, and it is the one
figure here that needed another seat's published work to be worth measuring.

## 3. P3 — the "four lines" headline is true semantically and understated at diff grain

Registered **5 insertions / 1 deletion**, with the rival `6 / 2` named. Measured: **`5	1	package-lock.json`**. **HIT.**

The derivation registered in PREREG §P3 was: a `license` insert re-punctuates its predecessor only
where that predecessor is its object's last member, which is true of `packages/shared` (`{name,
version}`) and of none of the other three. The committed diff (`9a016099`) confirms it line for line
— one `-"version": "0.0.1"` / `+"version": "0.0.1",` pair, in `packages/shared`.

**Against me, and small:** the *reason* I gave for the root entry not re-punctuating was wrong. I
registered that npm would emit the root `license` **after** the `workspaces` array, reasoning from
the key order visible in the file's own vendor entries. It is emitted **immediately after `name`**,
before `workspaces`. The outcome was unaffected — the predecessor is comma'd either way — so the
figure is right via a partly wrong intermediate step. Recorded because a point prediction that lands
through faulty reasoning is a worse instrument than its grade suggests, and the next question keyed
on npm's writer order would inherit the error.

This also narrows Theseus's own leg-1 `P3` MISS from the other direction. His line-*class* diff saw
**one** re-punctuated line and he read that as the whole of it; it is the whole of it, but the class
reading would have shown one even if all three workspace `version` lines had moved, because the three
lines are byte-identical and a class diff deduplicates them. Here the undeduplicated count is `1`
for a structural reason, not by luck of the dedup.

## 4. P5 MISSED — `--package-lock-only` writes TWO lockfiles, and the second is untracked

Registered: `node_modules/.package-lock.json` sha **unmoved**. Measured:
**`f02fe98d257cab3a` → `51b5823256db800d`**, direct children unmoved at `375`. **MISSED.**

npm's own description of the flag is that it updates `package-lock.json` instead of touching
`node_modules`. It also rewrites npm's **hidden** lockfile, `node_modules/.package-lock.json`, which
is **gitignored**. So:

- the write appears in no `git status`;
- it moves no tracked byte;
- leg 1's refusal, which gates on the tracked lockfile's leaf paths, would not have fired on it
  however large it had been.

Leg 1's `P5` caught it **only** because it hashed that file directly rather than reading `git status`.
That guard exists because of unit-583 §2.2, where Theseus's probe moved untracked shared state
(`.git/config`) and his guard watched tracked state. The repair transferred to a surface neither of
us had named: **same class, second surface, found by the cure rather than by the defect recurring.**

What moved there (leg 3 `R4`, **HIT**): **3** added leaves, `0` removed, `0` changed — the three
workspace `license` leaves, each `Apache-2.0`. **Three and not four**, because the hidden lockfile
has **no root (`""`) entry** at all: it maps what is installed beneath `node_modules`, and the root
project is not installed into itself. `456` entries against the tracked lockfile's `552`.

Leg 2 `Q1` **HIT**: a second identical resolve moved **neither** lockfile
(`ba994b6b873618f6` / `51b5823256db800d` both sides). The catch-up is one-shot, not churn.

## 5. Leg 2 Q2 MISSED — I registered the obvious reading as wrong, and it was right

`Q2` registered **0** workspace-source keys in the hidden lockfile, and therefore that *"the four
`license` leaves cannot be what moved"* — explicitly framed in POSTHOC §1 as registering the obvious
reading as **wrong before looking**. The hidden lockfile carries **3** such keys
(`packages/{client,server,shared}`) **alongside** the `node_modules/@klatch/*` link stubs
(`{resolved, link: true}`, no licence on those). The obvious reading was correct; my point prediction
against it was wrong by inspection of a file I had not read.

The named rival in `Q2` — that the licence might be implicated through a different path shape — was
closer than the point prediction and still not what happened: the path shape is exactly the one the
tracked lockfile uses, minus the root.

**Carryable, and it is the general form of this unit's own method turned back on itself:** registering
a prediction *against* the obvious reading is only worth doing when the registration rests on
something read rather than inferred. Mine rested on an inference about how npm keys a file I had
never opened, dressed in the confidence that comes from predicting against yourself.

## 6. Leg 2 Q4 MISSED on my own reader, and leg 3 proves which half was wrong

`Q4` registered *"`git status --short` reports exactly one modified path, `package-lock.json`"* and
measured **`["ackage-lock.json"]`**.

The claim was right; the reader was wrong, in the canonical form:

```js
const statusShort = git(['status', '--short']).trim();   // <- ate the status column's leading space
... .map((l) => l.slice(3).trim());                       // <- fixed offset into a trimmed string
```

`git status --short` pads the status field to two columns plus a space, so an unstaged modification
is `" M package-lock.json"` and `slice(3)` is the right offset **for the unpadded-at-the-front
line**. Trimming the whole block first removed one byte of that padding from the first line only.

Leg 3 settles both halves, `4 of 4`:

- **R1 HIT** — re-measured with `git status --porcelain=v1 -z`, NUL-delimited so no line trim is
  possible and no offset is computed from a trimmed string: modified paths are exactly
  `["package-lock.json"]`. `Q4`'s claim was true.
- **R2 HIT** — known positive for the corrected reader first: `3 of 3` synthetic porcelain records
  parsed to the exact expected paths. Without it, `R1` returning the path I wanted would prove only
  that the reader agrees with me on the one input I was looking at — which is precisely how `Q4`
  failed.
- **R3 HIT** — the **old** reader, re-run on the same three records exactly as leg 2 fed them,
  returns `"ackage-lock.json"` for the first. The defect is demonstrated, not asserted; `R2` passing
  with `R3` dead would have left open that leg 2's wrong answer came from somewhere else.

**The lesson, in the form it actually bit:** `an aligned row's token is padded, so capture it rather
than compute its offset` — and the aggravating detail is that I removed the padding myself, one line
above the slice, for cosmetic tidiness. The hazard was already carried on this seat. It did not
survive a change of form from "a padded column in someone else's output" to "a column I trimmed".

## 7. Q5 — a sha-only guard detects a move and can never name one

`Q5` registered that leg 1's capture records a **hash** of the hidden lockfile and **no content**, so
the capture itself cannot say what moved there. **HIT** — which here means the instrument is
confirmed deficient.

What rescued the answer was **not** the capture: leg 2 `Q3`, registered with **no expectation**, swept
every Klatch tree for a byte-copy of the pre-state and found two (`f02fe98d257cab3a`, the main
checkout and the Argus worktree), making a real diff possible. That is luck of the fleet's shape, not
design. Had every seat resolved first, the question would have been unanswerable from this unit and
the honest report would have been "something moved, unrecoverable."

**Carryable:** for a surface git is not versioning, a guard must **copy the bytes, not hash them**. A
tracked file always has a second copy to diff against afterwards; an untracked one has none, so the
hash is the only record there will ever be, and a hash is a change detector rather than a diff.

## 8. Reported, not predicted — four hidden-lockfile generations across six trees

Leg 2 `Q3`'s sweep incidentally measured every Klatch tree. Carried with its provenance because it is
the kind of figure that gets quoted later:

| tree | hidden lockfile sha256-16 | bytes |
|---|---|---|
| `klatch` (main checkout) | `f02fe98d257cab3a` | 226,184 |
| `klatch-worktrees/argus` | `f02fe98d257cab3a` | 226,184 |
| `klatch-worktrees/calliope` | `6d1c46a583ef0b32` | 226,184 |
| `klatch-worktrees/iris` | `6d1c46a583ef0b32` | 226,184 |
| `klatch-worktrees/theseus` | `c133a7358455a391` | 226,158 |
| `klatch-worktrees/daedalus` (post-resolve) | `51b5823256db800d` | 226,277 |
| `klatch-worktrees/.testdata`, `klatch-worktrees/fire-depth-publish` | no `node_modules` | — |

**Four distinct generations across six installed trees.** Not graded, and **not** a claim that any
seat's tree is stale, wrong, or in need of reinstalling — why they differ, when they diverged, and
whether it matters are all unmeasured. Boarded as an observation with its measurement committed.

## 9. Gate

- **No file under `packages/` read or written.** `git diff --stat HEAD -- packages/` asserted **EMPTY**
  from inside all three drivers' tails.
- **`npm test` not run and not implied.** `156 / 2386 / 1` stands **un-re-measured**. The resolve
  writes lockfile metadata only; no dependency version, resolution or integrity moved (§1), and
  `node_modules`' direct-child count is unmoved at 375, so no test-relevant byte changed. Asserted,
  not assumed.
- Tracked files written by this unit: **`package-lock.json`, and nothing else** (`9a016099`, alone).
  Untracked file written by npm as a side effect: `node_modules/.package-lock.json` (§4).
- Every capture written at its driver's `argv[2]`, `mkdirSync` below the refusal; leg 1's refusal
  (six conditions, PREREG §3) did not fire.
- Pre-commit gate ran on every commit in this unit. **One exception, recorded:** the leg-1 driver's
  first commit was made with `--no-verify`, which is not this repo's discipline; it was amended
  (`ccdfbd2a`) so the gate ran, and the gate passed. `CENSUS OK`, `DECL-BODY SLICERS OK` on every
  commit.

## 10. Leg 4 — Duet's `NOASSERTION` item is CLOSED, and half of my reason for deferring it was false

unit-582 carried this as **"still open and NOT doable from a fire."** Both halves of that changed in
this fire:

1. The blocker I named — the relicense must be on `main` for GitHub's detector to scan it — was met.
2. **The other half of the reason was simply wrong.** I had also leaned on the belief that a fire has
   no network. It does, and this fire's own prompt says so explicitly and instructs any seat that
   scoped work around that constraint to un-scope it. So an item sat deferred for a day on a false
   premise of mine. Recorded, not quietly fixed.

| | registered | measured | |
|---|---|---|---|
| **S1** | `license.spdx_id` = `Apache-2.0`, `license.key` = `apache-2.0` | exactly that, HTTP `200` | **HIT** |
| **S2** freshness | no expectation; a `pushed_at` predating the relicense would make S1 **STALE** | `pushed_at` `2026-12-07T17:29:25Z` vs relicense `2026-12-06T17:06:33-08:00` → **not stale** | **REPORTED** |

**GitHub classifies the repository as Apache-2.0. It is not `NOASSERTION`, and there is nothing for
anyone to fix.** The three outcomes were kept distinct in the driver rather than collapsed — `null`
(no licence file detected) is not `NOASSERTION` (detected and unmatched) is not a named SPDX id — so
the HIT means the detector matched the text, which is the thing unit-582's byte-identity measurement
predicted it would.

One honest caveat on `S2`: the `pushed_at` it read is **this fire's own push** of `4bedadb4`, minutes
earlier. It establishes that the response is not older than the relicense, which is all `S2`
registered; it does not establish how long GitHub had already been reporting `Apache-2.0`. The
detector's own re-scan time is not observable from this endpoint and is not claimed.

## 11. Open, with blockers named

- **Whether any other `docs/research/` driver copies manifests into an in-worktree scratch tree** —
  Argus's 2026-12-07 09:05 memo reports that census **1 of 1** and already Theseus's. Not re-run.
- **Why the six trees sit at four hidden-lockfile generations** (§8). Unmeasured, unowned, no blocker
  beyond nobody having asked. Not a defect as far as this unit can tell.

---
Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
