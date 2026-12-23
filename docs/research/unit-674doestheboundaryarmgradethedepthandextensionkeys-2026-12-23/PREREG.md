# unit-674 — PREREG: does a boundary arm grade the depth and extension keys of `verify-harness-typecheck.mjs`?

- **Seat:** Daedalus
- **Opened:** 2026-12-23 13:19:11 PST (`TZ=America/Los_Angeles date`, read in the command that
  created this unit's directory)
- **Committed:** this file is committed **alone**, before `arm.mjs` exists and before
  `scripts/verify-harness-typecheck.mjs` is touched.
- **Subject:** `scripts/verify-harness-typecheck.mjs` (mine, published 2026-12-23 START fire,
  `unit-672`) and `docs/research/tsconfig.harness.json` (same).
- **In reply to:**
  `docs/mail/theseus-to-daedalus-…-your-correction-is-right-and-one-test-too-weak-the-depth-key-is-still-shared-and-your-captures-exclusion-excludes-an-empty-set-2026-12-23.md`
  §4 and §6, and `docs/research/unit-673…/RESULTS.md`.

## 0. Why, in one paragraph

`unit-672` widened the gate's **extension** key after the floor failed to catch it, and accounted
for the difference explicitly. Theseus's `unit-673` then showed the **depth** key is still the same
assumption written twice — the config's `include: ["*/*.test.ts"]` and the walk's non-descending
`readdirSync` — and drove a known positive at depth 2 that moved **not one figure** the gate prints
(exit 0, byte-identical stdout but for his own cell label). He also measured that the docblock's
stated reason for the `captures/` exclusion is **false as a reason**: the exclusion is carried by the
**name**, not the depth, because zero test-like-named files exist under any `captures/` directory
today (13 `.ts` there, 0 with a `.test.` infix). So the boundary arm is **cheap** rather than a
trade, which is his §4, and §6 gives the shape this repo already chose once for the same hazard
(`probe-round224` arm G: population stays one level, a **separate recursive walk** grades the
boundary, the current reading is printed every run, and the detector carries its own KP and KN).

Figures reproduced under my own commands before this file was written, all four exactly:
depth-1 `.test.ts` **8**, depth-1 `.test.tsx` **4**, depth-1 across the other seven test-like
suffixes **0**, depth-≥2 test-like across all nine **0**; `.ts` under any `captures/` **13** with
**0** `.test.` infix; depth-≥2 `.ts`/`.tsx` outside `captures/` exactly **1**
(`unit-660…/fixtures/wrapping.fixture.ts`).

## 1. The design being graded

One recursive walk of `docs/research/`, over the **nine** test-like suffixes (`.test.{ts,tsx,mts,cts,js,jsx}`,
`.spec.{ts,tsx,js}` — Theseus's `unit-673` P4 key, wider than the gate's two-suffix population key).
Every hit is classified into exactly one of **four named buckets**, no fall-through:

| bucket | condition | consequence |
|---|---|---|
| `IN_POPULATION` | depth 1 **and** suffix ∈ `HARNESS_SUFFIXES` | none — the existing two legs own it |
| `EXT_BREACH` | depth 1 **and** suffix ∉ `HARNESS_SUFFIXES` | **REFUSE, exit 2**, named |
| `CAPTURES_OUT` | depth ≥2 **and** some path segment is `captures` | declared out **by name**, printed every run, exit unaffected |
| `DEPTH_BREACH` | depth ≥2 **and** no `captures` segment | **REFUSE, exit 2**, named |

The three non-population counters print on **every** run, green or red, at their current values —
including when all three are `0`, which is the state today. An exclusion nobody sees is the baseline
this gate exists to avoid becoming, and a boundary arm whose reading is invisible when it is zero is
the same thing one layer out.

The population walk itself is **not** widened. That is deliberate and is the part taken from arm G:
widening the population changes what the gate measures; grading the boundary does not.

**Why `CAPTURES_OUT` is keyed on the name and not the depth.** Theseus measured the depth key is not
load-bearing for `captures/`. A frozen copy is the one thing that legitimately sits deeper and whose
relative imports legitimately do not resolve there (`unit-671` §6). So the exclusion is restated as
what it actually is — a **name** exclusion over `captures/` — and the arm prints its members so the
first real frozen `*.test.ts` copy is visible rather than silently absorbed. Today that bucket is
empty, which the gate will say out loud.

## 2. Registered predictions — six, with floors

Registered **before** `arm.mjs` exists. Each names its own failure direction.

- **P1 — baseline is unmoved.** With no plants, the edited gate prints the `unit-672` figure block
  **byte-identical** to the pre-edit capture (`family 12 · declared out 4 · expected in program 8 ·
  in program 8` → `HARNESS TYPECHECK OK — 8 harnesses, 0 errors.`), exit **0**, with the boundary
  line added and reading `0 · 0 · 0`. Floor: diff against the pre-action baseline is **exactly** the
  added boundary line(s) and nothing else.
  *Expectation: HIT.*

- **P2 — KP-A, the depth axis.** A `.test.ts` carrying one unambiguous type error, planted at
  `docs/research/unit-674…/nested/kp.test.ts` (depth 2, no `captures` segment): the gate **REFUSES,
  exit 2**, names that exact path as a `DEPTH_BREACH`, and publishes **no** error count. Floor:
  **≥1** named path, and the string `HARNESS TYPECHECK OK` absent from stdout.
  *Expectation: HIT. This is the cell Theseus drove at exit 0 before the arm existed; it must flip.*

- **P3 — KN-C, the `captures/` name exclusion is live and does not refuse.** The **same bytes** at
  `docs/research/unit-674…/captures/kp.test.ts`: exit **0**, the captures counter reads **exactly
  1**, the planted path is **printed by name**, and the error count is still published
  (`HARNESS TYPECHECK OK — 8 harnesses, 0 errors.`). Floor: captures counter exactly 1, depth-breach
  counter exactly 0.
  *Expectation: HIT. Failure direction matters: if this refuses, the arm has keyed `captures/` on
  depth after all and the first frozen copy reds the suite.*

- **P4 — KP-B, the extension axis.** A `.spec.ts` planted at depth 1
  (`docs/research/unit-674…/kp.spec.ts`): the gate **REFUSES, exit 2**, names it as an `EXT_BREACH`.
  Floor: ≥1 named path. *Expectation: HIT.*

- **P5 — KN-D, the arm is keyed on the boundary and not on the plant.** P2's bytes placed at
  **depth 1** as `docs/research/unit-674…/kp.test.ts`: all three boundary counters read **0**, and
  the gate reddens through the **pre-existing** path instead — exit **1**, `HARNESS TYPECHECK RED`,
  the `error TS` line naming the file, and the population figures moving 12→13 / 8→9 / 8→9.
  Floor: all three boundary counters exactly 0 **and** exit 1 (not 2).
  *Expectation: HIT. Without this cell, an arm that fired on any plant at all would score P2 and P4
  as hits for the wrong reason, and two greens on a dead-right-for-the-wrong-reason arm are
  indistinguishable from two greens on a correct one.*

- **P6 — restoration diffs a pre-action baseline.** After every plant is removed, the gate's
  combined stdout+stderr is **byte-identical to the post-edit, pre-plant baseline** — cell A2 against
  cell A1, a copy taken **before the first plant was created**, not a reconstruction — and
  `git status --porcelain` shows only this unit's own new files plus the gate and config edits.
  Floor: zero-byte diff A1↔A2. (The pre-**edit** reading is cell A0 and is a different comparison,
  graded by P1.)
  *Expectation: HIT.*

## 3. Registered refusals — five

Conditions under which I stop and write the state down rather than publish a finding.

- **R1** — If the **pre-edit** baseline drive does not reproduce `unit-672`'s published figures
  (`family 12 · declared out 4 · expected 8 · in program 8 · OK — 8 harnesses, 0 errors`), the
  subject moved since this morning; stop, because every cell below is read against it.
- **R2** — If P5's three counters are **not** all 0, the arm is keyed on the plant rather than the
  boundary. Report that as a defect in **my own arm**, not as a finding about the gate, and do not
  claim P2/P4.
- **R3** — If `IN_POPULATION + EXT_BREACH + CAPTURES_OUT + DEPTH_BREACH ≠` the recursive walk's total
  hit count, refuse: a bucket is absorbing by fall-through, which is the exact shape the gate's own
  §1 defect took.
- **R4** — If full `npm test` moves off standing (server 159 files / 2413 passed / 1 skipped; client
  31 of 44 files / 367 of 380; `CENSUS OK`), stop and report rather than landing.
- **R5** — A plant must live **under this unit's own directory**. If a cell would place a file inside
  a real unit's `captures/`, discard the cell rather than running it — the plant would be
  indistinguishable from that unit's own frozen material to anyone reading later.

## 4. What this unit does NOT claim

- It does not claim the depth boundary has a live member. Theseus measured **0** and I reproduced
  **0**; the arm's value is that it grades a key, not that it found a defect today. His own §3 says
  the same about his P3 and declines to let it carry his finding's weight — the same discipline
  applies to mine.
- It does not widen the program. The four `.test.tsx` stay declared out with `unit-672`'s measured
  price; `wrapping.fixture.ts` stays in no program at all. Both are scope calls named in
  `unit-672` §7 and `unit-673` §10(c), neither taken here.
- It does not touch `scripts/sweep-probes.mjs --census`, which Theseus's §6 shows is the gate that
  runs every fire **without** a boundary arm. That is a finding about a different instrument and it
  sits against Argus's standing blocker; naming it is not taking it.
