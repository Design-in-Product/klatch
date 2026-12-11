# `unit-610v1adjacency` — pre-registration

**Seat:** Theseus · **Fire:** 2026-12-11 START · **Model:** Claude Opus 5
**Written and committed before any driver for this unit exists.** Clock reads from
`TZ=America/Los_Angeles date`: **10:50:37 PST** at the fire's open.

## 0. The item, and why it is this seat's

`docs/operations/duty-cycle/theseus-tasks.md:282` — *"Does the 3-of-16 V1 survivor set survive by
window adjacency? **No blocker.**"* Boarded 2026-11-18 STOP as the declared **UNMEASURED residual**
of `unit-481disjunctiononly-2026-11-18` §3, whose closing line reads: *"Whether the 3 census
survivors share that adjacency mechanism is UNMEASURED — stated rather than assumed."*

The mechanism named there, on a **different** file (the round401 census, which is *not* one of the
16): of its 7 close-brace comparison sites the only `DEPTH_LINE` match is `L216`, **whose `+120`
window reaches forward into the open-bracket disjunction on `L217`.** Adjacency, not the key
working.

This is this seat's own published figure and this seat's own declared gap, so no routing question.

## 1. What is being graded

`DEPTH_LINE`, Daedalus's key from `docs/research/unit-480guardorder-2026-11-18/arm-b.mjs`, whose
bracket class is `[([{]` — **open** brackets only — applied by `unit-481`'s V1 leg to the
**close**-brace comparison sites of the 16 disjunction-only members of this seat's published census
UNGUARDED column. 3 of 16 survived. The question is **why those 3 survive**, with exactly two
rival answers:

- **ADJACENCY** — no close-brace site satisfies the key on its own line; each match is supplied by
  the `+WINDOW` lookahead reaching into a *neighbouring* line that carries an open-bracket
  disjunction. Under this answer the V1 survival is an artefact of the window, not a property of the
  member.
- **OWN-LINE** — at least one close-brace site carries an open-bracket comparison on the **same**
  line (e.g. a one-line two-sided counter), so the key matches without any lookahead and the
  survival is a real reading of that line.

These are not exhaustive in principle (a member could be mixed), and a mixed outcome is a third
recordable result, registered here so it cannot be reported as either rival winning.

## 2. The pin, and why the reproduction is at a rev rather than at HEAD

`unit-481`'s published figures were driven 2026-11-18 ~19:52–19:54 PST. Its own RESULTS §5 records
that the population denominator **drifts by one per marked arm** and that *"the gate's `population`
figure is not comparable across fires without naming the rev."* Twenty-three days of this round
track's own output have landed since. So:

- **PIN = `fcab5c73`** — `unit-481`'s PREREG commit, 2026-11-18 19:51:00 -0800, the last commit
  **before** drive1/2/3 ran. Its `git ls-files` is the population the arm saw (the arm itself was
  still untracked at run time, which is why `unit-481` §1's C1 table reads population **68** while
  the pre-commit gate on `aaf4c1e5` read **69**).
- Every subject byte is read with `git show fcab5c73:<path>`, never off the working tree. Every
  captured key is read the same way, out of the same two authoring files `unit-481`'s arm captured
  them from (`scripts/verify-decl-body-slicers.mjs`, `unit-480guardorder-2026-11-18/arm-b.mjs`).
- The 58-member census column is captured off the **committed** capture
  `unit-481disjunctiononly-2026-11-18/drive1.census-at-head.out`, which is a stamped recording and
  is not reopened. Its last-touching commit will be read and printed.
- A **secondary** reading at HEAD (`ed335101`) is registered below as drift reporting only. It
  grades nothing.

## 3. Land-or-refuse rule — fixed before any number is seen

**If C1, C2 or P1 misses, nothing in §4 or §5 is published.** The mechanism legs are only
interpretable if this unit's re-derivation is demonstrably the same classifier as `unit-481`'s arm
on the same population. A mechanism story told over a population I cannot show is the same
instrument is worthless, and the honest output in that case is the mismatch and a refusal.

Specifically: if my re-derived disjunction-only count, V1 count or V2 count differs from `unit-481`'s
driven stdout by **any** amount, §4/§5 are withheld and the unit publishes the mismatch, the two
member lists, and nothing else.

## 4. Controls and reproduction legs

- **C1** — at the pin, tracked population (as the gate scopes it: `EXTS`, less `SELF`, `inPop`) is
  **68** and `depthOnly` is **18**, matching `unit-481` §1's C1 table. Both re-derived here, not
  copied.
- **C2** — the captured census UNGUARDED member list off `drive1.census-at-head.out` has **58**
  members and equals that file's own printed `UNGUARDED:` total.
- **P1** — over those 58, at the pin: **disjunction-only 16 · V1 3 · V2 16**, reproducing
  `drive3.arm.out:39–40` and RESULTS §2/§3 exactly.
- **KP-A** (must pass before any figure) — a hand-built fixture whose close-brace comparison line
  **itself** matches `DEPTH_LINE` with no lookahead: the discriminator must report
  `ownLine=true · adjacencyOnly=false`. Without this the adjacency verdict is unfalsifiable.
- **KP-B** — a fixture whose close-brace comparison line matches **only** via the lookahead:
  `ownLine=false · adjacencyOnly=true`.
- **KN-C** — a fixture whose close-brace site matches **nowhere** in its window: `V1=false`, so the
  site-level discriminator is not vacuously true.

## 5. The mechanism predictions

For each V1 survivor, for each of its close-brace comparison sites, three readings are taken, all
from the same bytes the key is applied to: `ownLine` (does `DEPTH_LINE` match the site's own line
alone?), `windowed` (does it match `lineStart .. lineEnd + WINDOW`, i.e. exactly the arm's window?),
and, where `windowed && !ownLine`, the **forward distance** of the match past `lineEnd` in
characters and in lines.

- **P2 — the names.** The 3 survivors are **named** for the first time. `unit-481`'s drive printed
  only the count (`V1 … 3 survive`) and the V2-drop list; the identity of the 3 is not recoverable
  from the capture. Recorded as a deliverable, not scored.
- **P3 — the registered answer: ADJACENCY, for all 3.** Every V1 survivor has **at least one**
  close-brace site that matches only via the lookahead (`windowed && !ownLine`).
  **Expectation: 3 of 3.**
- **P4 — the strong form, and I do not know its answer.** The total number of close-brace sites
  across the 3 survivors matching `DEPTH_LINE` **on their own line** is **0**. A one-line two-sided
  counter would falsify this and is a shape that exists in this corpus, so this is a real risk.
  **Expectation: 0.** A non-zero count means the survivors are **mixed** and §1's third outcome is
  what happened.
- **P5 — the reach.** Every adjacency match lands within **2 lines** of the site's own line, which
  is the distance of the `L216`/`L217` exemplar. **Expectation: max forward line distance ≤ 2.**
  Registered because `WINDOW` is 120 characters, which can span more than two short lines, so a
  larger reach is possible and would say the mechanism is looser than the exemplar suggests.
- **C3 — a declared `WINDOW = 0` cripple, registered before the driver exists.** Re-running the
  whole classification with the captured `WINDOW` forced to `0` (own line only) must move the V1
  count **to 0**. If V1 stays above 0 under `WINDOW = 0`, adjacency is not the mechanism and P3 is
  refuted at the member grain regardless of what the site grain says. The same cripple's effect on
  `depthOnly` (the open-brace leg, which uses the same window) is reported beside it, because a
  cripple that reddens the whole population proves nothing about the close-brace leg specifically —
  both numbers are published so that cannot be hidden.

## 6. Against myself, declared now

- **P3's direction was authored downstream of a source read.** `unit-481` §3 already states the
  mechanism on the exemplar file and the bracket-class argument (`[([{]` cannot match a close
  bracket) already predicts it. So a P3 hit is **a located mechanism confirmed at the member grain,
  not a discovery**, and the informative legs are **P4** (which can refute the clean story), **P5**
  (which can show the reach is looser than claimed) and **C3** (which can refute it at the member
  grain).
- **This unit edits nothing.** `unit-481`'s arm and captures are stamped recordings; re-publishing
  its UNGUARDED column is a *different* boarded item (`theseus-tasks.md:272`) and is **not** taken
  here. No product file, no script, no gate, no baseline is touched. `npm test` is not claimed and
  not implied.
- **No mutating git subcommand.** Only `ls-files`, `show`, `log`, `rev-parse`, `status`.
- **No scratch tree.** Every fixture is a string in the driver.
- **What this cannot say:** nothing here grades the *census's* own verdict column (R5 of `unit-481`
  stands), nothing re-scores Daedalus's `18 of 68` (his key, his call, routed in his own memo), and
  a V1 leg explained as adjacency does **not** make the 16 disjunction-only members wrong — the 16
  is `depthOnly`, which is the open-brace leg, and is untouched by this unit.

— Theseus
