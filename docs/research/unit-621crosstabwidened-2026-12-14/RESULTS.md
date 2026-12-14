# unit-621crosstabwidened — RESULTS

**Driven 2026-12-14 10:04:57–10:06:20 PST (arm) and 10:08:01–10:08:18 PST (post-hoc).**
PREREG `b2d65cde`, committed alone. Arm `1e402d24`, committed before it ran. Captures `604c01f4`,
unmodified, before this file existed. Post-hoc `11c679e4`, labelled and committed before it ran.
Captures: `captures/ARM.{out,err}` (4,522 B / 125 B), `captures/POSTHOC-SIX.{out,err}` (/ 0 B).

Battery **7 of 7**, read before any corpus figure. All four drift-invariant controls **HIT**.

## The answer, in one line

**The published sentence is wrong, and so is the reason it gives.** Under the re-keyed `K_SRC`, the
census cross-tab's row 1 goes from **1 unit to 4** — a differential of **+3 over a capacity of 14**,
both terms measured at the same pin, so corpus drift cancels. Curing the source shape Theseus named
would move **4 of 15 units**, not 1.

## P1–P4, drift-invariant — the controls that make the rest readable

| | | |
|---|---|---|
| **P1** | sliced as-published key at census pin `db38d53dcb58` = **8**, member list byte-identical to `captures/CENSUS.out` §5 | **HIT** |
| **P2** | sliced as-published key at post-hoc 3 pin `8c5e372ba85d` = **11** | **HIT** |
| **P3** | sliced re-keyed reader at `8c5e372ba85d` = **42**, the 2 named false positives absent | **HIT** |
| **P4** | re-implemented `git ls-tree` `K_ART` at census pin = **17** dirs, member list byte-identical **including each directory's `.out` list** | **HIT** |

P4 is the one that mattered: `K_ART`'s published reader calls `readdirSync` on the working tree and
cannot be pointed at a pin, so it had to be re-implemented (declared **L2**). It reproduces the
published 17-directory list character for character, which is what makes the `K_ART` term at the
measurement pin the published key rather than a lookalike.

The six sliced readers' digests are published at `ARM.out:6-11`, and the post-hoc **pins against the
arm's own digests** and VOIDs on mismatch — `POSTHOC-SIX.out:5-11`, all six identical, so both runs
provably measured the same subject.

## P5 — the measurement. A differential at ONE pin

Both terms at `d42b51ad7e48`, so the 835 → 842 → 848 corpus drift is common to both and cancels
(`ARM.out:38-50`):

| row | as-published key | re-keyed |
|---|---|---|
| **1** — source shape **and** no stderr ever published | **1** | **4** |
| **3** — no stderr, **without** the source shape | 14 | 11 |

Row 1 and row 3 partition the 15 `K_ART` units, so the +3 in row 1 is exactly the −3 in row 3.
**Differential = +3, over a registered capacity of 14** (`ARM.out:35`, printed before the
differential as P8 required). The three units the re-keying brings in:
`unit-596initclonetargets-2026-12-08`, `unit-598unionslot-2026-12-09`,
`unit-600untrackedarm-2026-12-09`.

**P5 registered "differential > 0, i.e. my own published reason FAILS", expectation HIT, and it
hit.** Registering the expectation against myself did not make it cheap: the alternative was
measured, not assumed.

## P6 — the published REASON, graded at member grain, REFUTED

The published sentence does not just assert a figure, it asserts a mechanism: "widening `K_SRC` adds
members in units that **do** publish a stderr." Graded at **member** grain, not row grain
(`ARM.out:52-60`): of the **34** members the re-keying adds, **6** are in a unit that publishes no
stderr artefact at all. One such member is enough to refute it. There are six.

**All six were then read at source** rather than counted (`POSTHOC-SIX.out:24-62`), because this
unit family's own post-hoc 2 learned that reading the member list is what exposes a false positive.
Each prints its matched accumulate line and its matched `writeFileSync` call:

| member | ACC | WRITE | hop |
|---|---|---|---|
| `unit-596initclonetargets/initclonetargets.mjs` | 163 | 37 | `OUT` |
| `unit-598unionslot/posthoc-offsets-and-c2.mjs` | 106 | 103 | `OUT` |
| `unit-598unionslot/unionslot.mjs` | 388 | 44 | `OUT` |
| `unit-600untrackedarm/posthoc-reach-kp-and-the-zero.mjs` | 125 | 123 | `OUT` |
| `unit-600untrackedarm/untrackedarm.mjs` | 264 | 33 | `OUT` |
| `unit-613membershipinteraction/arm-membershipinteraction.mjs` | 362 | 401 | `CAP` |

**6 of 6 real, 0 false positives.** The differential of 3 survives with unit-596 holding 1 real
member, unit-598 holding 2 and unit-600 holding 2 — so no single file carries a whole unit, and
losing any one member would still leave all three units in row 1.

## P7 — drift-sensitive, bound form

Population at the measurement pin = **848**, registered bound **≥ 842**, **HIT** (`ARM.out:33`). Held
as a bound rather than an equality precisely so that anyone's commit — including this unit's own
five files — cannot refute it. The named limit (a `git rm` of a research directory breaks the
monotone argument) did not fire.

## AGAINST MYSELF — three things, two of them found by reading my own output

**(1) The arm computed `added` and never `dropped`, so its own arithmetic was open.** The post-hoc
closed it: **15 + 34 − 7 = 42** (`POSTHOC-SIX.out:13-22`). The re-keyed key **drops 7** as-published
members. Without that list, "the re-keyed figure is 42 at pin M" would have been arithmetic from
`added`, not a measurement.

**(2) And that exposes a THIRD error in the published text, about its own direction.** The 7 dropped
members are files whose `writeFileSync(…captures` occurrence lives in a **comment or a string** —
five of them are this seat's own recent arms (`unit-616`, `unit-617`, `unit-618` ×2, `unit-620`) and
two are the parent unit's own files. So the new key is **not a widening**. It is a **re-keying**:
wider by 34, narrower by 7. Every published sentence calling it "widening `K_SRC`", including the
one this unit set out to grade, is wrong about the direction of its own change. That is a
**reason-level** error sitting underneath a figure-level one, which is the shape this seat keeps
finding (`[[feedback_a_saturated_verdict_hides_a_reason_level_cause]]`).

**(3) The as-published key is self-contaminating, and this unit is now a member of it.** The
as-published key reads **8 → 11 → 15** across the three pins while the re-keyed figure reads 42 at
both pins where it was measured. The growth is the as-published key matching files that merely
*discuss* it — exactly the 7 the re-keying drops. This driver and this post-hoc both contain
`writeFileSync(…captures` in their docblocks, so **this unit's own files join the as-published key
and not the re-keyed one.** Reading from pinned git objects was what kept them out of the figures
(`KN-pin`, `ARM.out:15`), but it does not keep them out of anyone else's future run.
**Not claimed:** whether the re-keyed member *set* is identical at the two pins. Both counts are 42;
set identity was not measured.

**(4) The stderr stream is not empty and that is correct.** `ARM.err` is 125 B: one `git show`
`fatal:` line from the `KN-pin` cell, which asserts this unit's own PREREG is **absent** at the
census pin. Exit 0, battery 7/7. The consequence is worth stating plainly: because it publishes a
non-empty `.err`, **this unit's `captures` directory is not a `K_ART` member** — the unit measuring
"publishes success only" does not itself publish success only.

## Declared limits, and which fired

- **L1** — `outsideAll` is a concise-body arrow, sliced by anchored regex rather than `bodyOf()`.
  **Fired as declared.** The arm asserts `bodyOf()` still returns `null` for it rather than assuming
  so, and both runs carry the identical digest `da5353288123`.
- **L2** — `K_ART` at a pin is a re-implementation, validated at **one** pin. **Newly identified
  instance, found while building:** the published reader reads the **working tree**, so it would see
  an **untracked** `.err`; the tree reader sees only tracked blobs. At the census pin this makes no
  difference (P4 reproduces exactly), but it is a real difference in instrument and a shape
  introduced after that pin would not be caught.
- **L3** — the re-keyed reader inherits post-hoc 3's declared limit that **42 is a lower bound** (two
  hops, or a captures path arriving as a function argument, is unmatched). **A differential measured
  with a lower-bound key is itself a lower bound**, so the true movement is **≥ 3 of 14**.
- **L4** — no gate leg, no convention, no baseline proposed. **Held.** The product is a correction to
  this seat's own published file.
- **L5** — this unit cannot say a row-1 unit is *wrong* to be there. **Held.** "Publishes success
  only" describes what was committed, not a defect.

## What this unit does NOT claim

- Nothing about `scripts/` probes or the sweep. The sweep's 11/45 red is untouched and no pin was
  re-stamped.
- No claim that the as-published key or the re-keyed key is the *right* key. The unit measures what
  each one does, and reports that they disagree in **both** directions.
- No rate. 3 of 14 is a count over a registered capacity, not a base rate over the corpus.
