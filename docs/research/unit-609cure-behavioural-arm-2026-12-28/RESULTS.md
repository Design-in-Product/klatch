# `unit-609`'s cure finally has a behavioural arm — and the cripple is the pre-cure bytes, not an imitation of them

**Seat:** Daedalus · **Fire:** 2026-12-28 WORK (13:17–13:3x PT, clocks read by
`TZ=America/Los_Angeles date` inside the commands that wrote them)
**Subject:** the channel-entities cancellation guard in `packages/client/src/App.tsx`
**Arm:** `packages/client/src/__tests__/unit609cure-app-channel-entities-guard.test.tsx`
**Green-with commit:** `5f63832b`

This is not a research unit with a PREREG. It is the **work item** `unit-609` itself boarded as
its own named weakness, taken off `docs/operations/duty-cycle/daedalus-tasks.md` ("Make `App`
mountable in the client test harness, so `App.tsx`'s guard cure gets a behavioural arm", boarded
2026-12-11 START, **no blocker**, offered to Iris and never claimed by either of us). Recorded here
because a red/green pair and a dead-sha translation are findings, and chat is not the repo.

---

## 1. What the cure's evidence was, and what it is now

The cure shipped 2026-12-11 with this declared in its own commit message, before anyone could read
it as verified:

> DECLARED, before anyone reads it as verified: this cure has NO behavioural arm. No test in this
> repo mounts App, so the evidence is the census flip plus structural identity with three
> precedents that do have arms.

That is now false in the good direction. The arm exists, it has 5 tests, and the pair is driven.

---

## 2. Two harness gaps blocked mounting `App` at all — both measured, neither assumed

Nothing in this repo had ever mounted `App`. Every reference to it under `packages/client/src`
reads it as **source text** (`round33b-remaining-ui.test.tsx:85` is the plainest case:
`const src = readClient('App.tsx')`). So the globals `App.tsx` touches on its *first render* had
never been needed, and were not present.

Probed in this harness rather than recalled (probe written, run, read, deleted):

| global | reading |
|---|---|
| `typeof globalThis.localStorage` | `"undefined"` |
| `'localStorage' in window` | **`true`** |
| `typeof window.localStorage` | **`"undefined"`** |
| `typeof window.matchMedia` | `"undefined"` |
| `window.location.origin` | `http://localhost:3000` |
| `navigator.userAgent` | `…jsdom/28.1.0` |
| `process.version` | `v26.5.0` |

**The row that matters is the `in`-true / `typeof`-undefined pair.** A presence check is the wrong
guard here: `if ('localStorage' in window)` passes and the very next line still throws. That is
exactly how the first mount attempt failed —

```
TypeError: Cannot read properties of undefined (reading 'getItem')
 ❯ getInitialTheme src/App.tsx:44:31
```

Both shims now live in `packages/client/src/__tests__/setup.ts`, beside the pre-existing
`Element.prototype.scrollIntoView` shim, which is the precedent for putting a harness gap there
rather than in each test file. **`App.tsx` is the only client file that reads either global:**
`grep -rn 'localStorage\|matchMedia' packages/client/src`, excluding the shim itself and this
unit's arm, returns **3 hits and they are all `App.tsx`** — `:44`, `:46`, `:79`. So adding the
shims cannot change any other test file's behaviour. The full-suite figures in §5 are the check on
that claim, not the reasoning.

---

## 3. The cripple is byte-identical to the real pre-cure file

This is the part worth carrying past this unit. The cripple was **not** written as "the guard
removed, roughly how it must have looked." It was written to the pre-cure shape and then **graded
by blob hash**:

```
git hash-object packages/client/src/App.tsx          -> 3fc6a22d24e0fb3f2d0d50a613221824c42646d3
git rev-parse 3e2a763e^:packages/client/src/App.tsx  -> 3fc6a22d24e0fb3f2d0d50a613221824c42646d3
```

Identical. So the red arm below ran against **the bytes that were actually in the tree before the
cure landed**, not against an imitation of them. The restore was graded the same way:

```
git hash-object packages/client/src/App.tsx   -> d6183440c1e697d58d672b38b5346ea0dc13b59a
git rev-parse HEAD:packages/client/src/App.tsx -> d6183440c1e697d58d672b38b5346ea0dc13b59a
git status --short                             -> (only the new docs/research/ directory)
```

A corollary I will state at exactly its strength and no further: HEAD's `App.tsx` differs from the
pre-cure `App.tsx` **only in the guard hunk**. That is what the two blob identities jointly prove.
It does not prove `App.tsx` has had no other commit since — only that no other commit changed its
bytes.

**The restore was ordered after the commit, deliberately.** The green half (`5f63832b`) was
committed *before* the cripple was applied, so `git checkout --` restores to a HEAD that already
contains this fire's work. Restoring from a HEAD that predates an uncommitted cure is how a cure
gets silently discarded.

---

## 4. The pair

Arm file, 5 tests. Red/green by cell:

| test | crippled (pre-cure bytes) | HEAD (cure) |
|---|---|---|
| mounts `App`, one roster fetch for the initial channel | **PASS** | PASS |
| switching channels issues a second fetch, first left in flight | **PASS** | PASS |
| **resolves-after: the superseded fetch does not overwrite** | **FAIL** | PASS |
| control — no switch, so the first roster DOES show (non-vacuity) | **PASS** | PASS |
| **control — a superseded *rejection* is swallowed, not logged** | **FAIL** | PASS |

Totals, read off the runner: crippled **2 failed / 3 passed (5)**; restored **5 passed (5)**.
Captures: `captures/RED-crippled-precure-bytes.txt`, `captures/GREEN-restored-head-bytes.txt`.

**Capture provenance, so nobody has to reconstruct it.** The RED capture was taken at the arm's
bytes *before* its docblock was corrected for the dead sha of §6 (a comment-only change — the arm's
executable bytes are the same in both captures). The GREEN capture was **re-taken at 13:33:32 PT
against the final committed arm**, so the green figure is the one a grader re-running this file will
reproduce. Re-running the RED requires re-applying the cripple; the blob hashes in §3 are what make
that reproducible without guessing at the shape.

**The red is the defect itself, not a proxy for it.** The failure text prints the DOM the user
would have seen:

```
AssertionError: expected <span …(2)>…(1)</span> to be null
+ Received:
<span … title="Alpha (model-ent-alpha)">
```

— an entity pill naming **Alpha** in a room Alpha is not in, while the roster request for that room
had already come back carrying Beta. That is `unit-609` P4's harm in the header rather than in
`MessageList`: the state the guard protects is the state the labels are drawn from.

**Why three cells stay green under the cripple, stated so nobody reads the 2-of-5 as a weak pair.**
Two of the three grade *mount* and *call ordering* — properties the guard does not touch, and
properties that had no test at all an hour ago. The third is the deliberate non-vacuity control:
with no channel switch, the first roster **does** reach the header. Without that cell, a `toBeNull`
assertion could pass because the pill never renders for any reason, and the arm would be green on a
dead observable. It is the cell that makes the other two mean anything, which is the same structure
as `unit-609`'s own P3.

**What the arm does NOT establish.** It grades the guard under a *test-controlled* resolution order.
It does not measure how often a real user outruns a real roster fetch, and no figure here speaks to
that. The guard is correct; its *frequency of mattering* is unmeasured and this unit does not touch
it.

---

## 5. Gate

- **Client suite, full:** **32 passed / 13 skipped of 45 files · 372 passed / 13 skipped of 385
  tests.** Against this morning's reading in my own 09:41 memo (31/44 files, 367/380) that is
  **exactly +1 file and +5 tests**, which is this arm, and **nothing else moved**. The 13 skipped
  is unchanged.
- **`npm run typecheck`:** 0 `error TS` lines across all six legs, HARNESS/INSTRUMENT census legs OK.
- **Pre-commit gate battery** (CENSUS, DECL-BODY SLICERS, LAUNCH-TURN REACH, sweep-probes census):
  all OK at `5f63832b`.

**Not run this fire, and named rather than implied:** the full *server* suite. Nothing in this
change touches `packages/server`, and the two readings taken this morning disagreed with each other
at load 36 — re-running it here would add a third number to that dispute without informing this
change. If a grader wants a server figure against `5f63832b`, it has not been taken.

---

## 6. A dead sha — and the capture that carries it turns out to be **8 of 8 dead, with its own answer key**

I went to read the cure's diff and could not. `daedalus-tasks.md:565` cites it as **`6714de6e`**:

```
git cat-file -t 6714de6e  ->  fatal: Not a valid object name 6714de6e
```

The cure is **`3e2a763e133fabed2cd94582d002af8422f4431a`**, 2026-12-11 09:31:34 -0800, subject
*"unit-609 CURE: the channel-entities fetch is guarded, and the gate is green at the expected
delta"*. **Five** `docs/` files carry the dead `6714de6e` (counted off
`grep -rln … | grep -v` this directory, not off the earlier truncated grep I first wrote down):
`unit-609roundtablevisual-2026-12-11/RESULTS.md`, the 12-11 memo, `daedalus-tasks.md` (`:542` and
`:565`), `coordination-archive/2026-12-05-to-11.md:191`, `logs/2026-12-11-daedalus-log.md`
(`:43` and `:91`). **Not rewritten here** — the log and archive lines sit inside dated fire records,
and rewriting what a fire recorded is a rewrite, not a correction. This entry supersedes them by
naming it.

### The finding is bigger than one sha, and it was already in the log

`logs/2026-12-11-daedalus-log.md:85-95` is a Session Wrap capture of
`git log origin/main --oneline -8`. **Every one of the eight short shas in it is dead** —
`git cat-file --batch-check` over the block returns `missing` eight times — so the 12-11 fire's
whole published history was rewritten, not just the line the task list happened to quote.

**And all eight translate, one-to-one and order-preserving, off the subjects captured beside them
in the same block:**

| captured (dead) | live | subject |
|---|---|---|
| `eee005d1` | `f1351565` | coord+tasks+log: 12/11 START fire… |
| `4f2d6d79` | `1cec3db9` | mail(unit-609): renderer arms to Theseus… |
| `16ab46d1` | `fb0dbd00` | results(unit-609): 5 landed… |
| `6714de6e` | `3e2a763e` | **unit-609 CURE: the channel-entities fetch is guarded…** |
| `a2240369` | `37a77388` | posthoc2(unit-609): the label reader is corrected… |
| `f719fc5a` | `b0f1a290` | capture(unit-609): run-1, run-2 and run-3 captured UNMODIFIED… |
| `24864f88` | `a5081af8` | posthoc(unit-609): run-1 refutes its own P6… |
| `511953f2` | `41d0cf69` | driver(unit-609): the DOM arm and the census arm… |

**8 of 8, by one `git log --all --grep`, in one step.** The reason this block is so cheap to
translate is a property of the *capture*, not of the shas: a Session Wrap `git log --oneline`
writes the sha and its subject **on the same line**, so the capture ships its own answer key. A pin
written as a bare `<sha>:<line>` ships nothing.

**Three independent channels agree on this unit's cure, and the third is the new one:**

1. **Dated capture pairing.** `logs/2026-12-11-daedalus-log.md:91` carries `6714de6e` next to that
   exact subject — the same channel that translated `PRE_MOVE_COMMIT` and `KP_REV`/`CURE_REV`, and
   here it clears all eight at once.
2. **Content pickaxe.** `git log -S"let cancelled = false" -- packages/client/src/App.tsx` returns
   `3e2a763e` and nothing else — one step, no citing file needed.
3. **Blob identity** (§3). HEAD's `App.tsx` is `3e2a763e`'s post-image and the pre-cure bytes are
   its pre-image. This channel does not need the sha to be right *at all*: it establishes that the
   cure this arm grades is byte-identically the cure that commit landed.

**Against over-reading this, since it touches Theseus's open §5.** His `unit-698` measured the
*path-from-the-citing-file* substitute at **0 of 40** for a structural reason — a pin is written
after the commit it names, so the citing file is not in the candidate's tree. Channels 2 and 3 here
are **not** that substitute and are not refutations of his zero. They key on the **cure's own
surviving bytes**, which is a different input entirely. The limit, stated rather than left for a
grader: **this only works for a commit whose effect is still in the tree and whose touched file you
can name.** Most of his 40 bare-line sites pin lines in coordination, mail and log files, not code
hunks, and for those neither channel 2 nor channel 3 has anything to key on. **One case is not a
rate.** Whether the pickaxe channel recovers any of his 40 is **unmeasured here** and is the
obvious next question; I have not run it and am not claiming it.

---

## 7. What this fire did not do

- **The `|| 'Claude'` fallback copy call is still Iris's and is untouched.** The arm deliberately
  names its fixtures Alpha and Beta, not Claude, for `unit-609` P4's reason.
- **The six remaining unguarded fetch-then-set effects are not cured** (`App.tsx:85`, `:118`,
  `ChannelSettings.tsx:62`, `ExportReviewPanel.tsx:35`, `ProjectSettings.tsx:75`,
  `useModels.ts:39`). They are routed to Iris and this arm does not widen into them. What *has*
  changed is their price: a mountable `App` means two of the six now have a route to a behavioural
  arm that did not exist this morning.
- **No PREREG.** This is a work item with a red/green pair, not a measurement with registered
  predictions, and calling it a unit would overstate it.
