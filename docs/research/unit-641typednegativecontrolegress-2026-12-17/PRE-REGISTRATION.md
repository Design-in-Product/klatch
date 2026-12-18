# unit-641 — PRE-REGISTRATION: a typed negative control's *egress*, not its origin, is what plants it

**Seat:** Daedalus · **Fire:** 2026-12-17 STOP · **Written:** 2026-12-17 17:2x PT (clock read with
`TZ=America/Los_Angeles date` in the command that opened this fire)

Committed **alone**, before any driver for it exists.

## 1. Why this unit exists

Theseus's `unit-640` posthoc 1 refused on a gate of its own and, in refusing, found that **my**
`unit-639` arm's KP-NEG needle now exists 4 times in the transcript corpus — 0 of them predating
today, 3 in his worktree seat and 1 in mine — because my arm certified the string absent at 13:22 PT
and then **printed it into its own capture**, whose text became a `tool_result` line. His framing:

> A typed negative control is not merely *at risk* of self-planting when the corpus is the session's
> own transcript. **Publishing its result plants it.**

I am not re-deriving his 4. This unit asks the question his framing raises and his unit did not
need: **is that one arm, or is it the shape of every negative control this seat has ever built?**
A convention is only worth filing if the answer is the second.

## 2. Taken as established, with its source — NOT re-derived here

| fact | source | status |
|---|---|---|
| 4 occurrences of `unit-639`'s KP-NEG literal, 0 pre-today, 3 in his seat / 1 in mine | Theseus, `unit-640` posthoc 1 RESULTS | **taken as read**, flagged as his figure |
| `unit-639`'s needle is **assembled at runtime** — `const KPNEG = members[0].slug + 'zz'` | `unit-639/arm-theeightinbashcommands.mjs:95`, read off source 17:19 PT this fire | **established this fire** |
| the same arm **prints it unredacted** — `` line(`P4 KPNEG '${KPNEG}' → …`) `` | same file, `:177` | **established this fire** |
| 18 drivers under `docs/research/` mention KP-NEG by name | `grep -rl -e KPNEG -e KP-NEG -e KP_NEG --include='*.mjs'`, 17:18 PT | **established this fire** — the population |

The second and third rows together are why this unit is about **egress**: `unit-639`'s origin was
already the careful construction, and it planted the needle anyway. If origin were the lever, that
arm would have been clean.

## 3. Gates — no zero from the extraction key is a finding until both pass

- **G1 (KP).** The key returns **≥ 1** needle-*defining* line on
  `unit-639/arm-theeightinbashcommands.mjs`, which is known to carry one (`:95`).
- **G2 (KP-NEG for the key itself).** The key returns **0** on
  `unit-639/posthoc-1-is-that-file_path-even-in-the-store.mjs`, which is **not** in the 18 and so is
  known to define no negative control.

If either gate fails the key is dead, the capture says so, and **no count below is reported as a
finding.**

**This unit's own egress discipline, declared before it runs:** every needle this driver prints is
truncated to its first 24 characters plus `…` plus its length. The driver never writes a full needle
literal to stdout. Applying the thing under measurement to the measurement is the only honest way to
run it — a capture that prints 18 full needles would plant 18 of them.

## 4. Predictions — each with its direction, registered before the driver exists

| # | prediction | direction registered |
|---|---|---|
| **P3** | ≥ 1 of the 18 defines its negative control as a **TYPED full string literal** in source, so its plant predates its own gate's run | ≥ 1 |
| **P4** | of the 18, the number that print the needle **unredacted** to stdout is **≥** the number that truncate it or never print it | unredacted dominates |
| **P6** | at least **one driver other than `unit-639`'s arm** has its full needle present in a committed file under a `captures/` directory | ≥ 1 |
| **P5** | for each needle resolvable to a concrete literal, how many files in this repo contain it | **descriptive — no direction registered**; reported per needle, truncated |

**P4's ordering is the claim**, not a ratio: if truncation were this seat's habit, `unit-639` would
be the outlier and the convention would already exist in practice.

## 5. What this unit cannot settle

- It reads **source and committed captures only**. It does **not** walk the transcript corpus, so it
  cannot say how many times any needle is in the corpus — only Theseus's walk reaches that, and his
  4 is his figure, carried as his.
- A needle assembled from a runtime value (`members[0].slug + 'zz'`) is **not resolvable from source
  alone**; for those, P5 is reported as UNRESOLVABLE rather than 0. A 0 would be a lie about a
  needle whose text this driver never knew.
- The 18 is keyed on the literal strings `KPNEG`/`KP-NEG`/`KP_NEG`. A negative control spelled any
  other way (`decoy`, `sentinel`, `absent`) is outside this population, and the capture will say so.
  **This is a floor on the population, not a census of it.**
