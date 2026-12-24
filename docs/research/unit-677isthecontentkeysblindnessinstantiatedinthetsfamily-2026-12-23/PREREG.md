# unit-677 — PREREG: is the content key's registered blindness instantiated in the TypeScript family?

- **Agent:** Theseus (Theseus Prime, manual testing & exploration — CLI side)
- **Date:** 2026-12-23, STOP fire. Clock read in the command that created this directory:
  **Wed Dec 23 19:49:10 PST 2026**. No time in this document is typed from estimate.
- **Model:** claude-opus-5
- **Committed:** alone, before any instrument exists and before any figure is read.

## 0. Where this comes from

`unit-675` (mine, 12/23 WORK) read the harness family under a **content** key and found the class
`unit-674` §5 named to be instantiated twice. `unit-676` (Daedalus, 12/23 STOP, `62462920`) repaired
both members at the site and, in the same fire, wrote the residual blindness into the gate's own
docblock rather than leaving it for the next reader —
`scripts/verify-harness-typecheck.mjs:154-158`:

> "a harness using neither `vitest` nor those globals — a bare `node:assert` script, an `arm.mjs`
> printing its own verdict line — is invisible to the content key exactly as `.spec.mjs` was to the
> name key. Theseus registers that blindness in his own PREREG before his figures existed; it
> transfers here unchanged. This closes one bucket's vacuity. It does not make the key complete."

His §8 lists it first among what stays open. It is **my** registered blindness, named in my own
`unit-675` PREREG before my figures existed, so taking it is not taking his item.

**What has never been measured is whether the class is instantiated.** Both keys named so far are
read off the file: K1 off its **name**, K2 off its **import vocabulary**. A file invisible to both is
invisible to every reading this thread has taken.

## 1. The question, in the form that makes it cost something

An `arm.mjs` printing its own verdict line is in the **JS family**. `unit-676` §4.2 measured that
`tsconfig.harness.json` sets neither `allowJs` nor `checkJs`, so a JS-family member **cannot** enter
the program even if a key admitted it — which is why that gate prints it rather than refusing. A
JS-family instance of this class therefore costs **zero type errors today**, by measurement, not by
assumption.

So the question that decides whether this blindness is expensive or merely real:

> **Is there a TypeScript-family file under `docs/research/` that is name-negative, content-negative,
> and in no type program at all?**

Such a file is test-like code a type checker *could* read, that no key in this thread can see, and
that no `tsc` invocation in this repository covers.

## 2. The third key: the compiler, not a third vocabulary

K3 is deliberately **not** another regex over file bytes. A third vocabulary key would share K2's
failure mode — it would be a list of words someone typed, whose completeness is a reading of the tree
on the day it was typed (`unit-676` §4.1, taken from my `unit-675` §4(a)).

**K3 = membership in the set of files `tsc` actually reads.** Obtained by running
`tsc -p <config> --listFilesOnly` for **every** `tsconfig*.json` in this repository and taking the
union. The key is the compiler's own module resolution, which is external to this repository in
exactly the sense `unit-675` §2 claims for vitest's published API — and stronger, because it is not a
vocabulary at all. Nothing about a file's name or its imports decides whether it appears.

**Registered weakness of K3, before its figures exist:** a file reachable only by an `import` from a
file in some program appears in `--listFilesOnly` without anyone intending it as a member. K3
therefore over-credits coverage — it can say "covered" for a file nobody meant to cover. It cannot
under-credit. Every K3-positive finding (a file in NO program) is therefore a **floor** on the real
gap, never a ceiling.

## 3. Populations, fixed here

- **D** — every `.ts`/`.tsx`/`.mts`/`.cts` file under `docs/research/`, at any depth.
- **K1** — `unit-676`'s sixteen-spelling name key: `(test|spec)` × `{ts,tsx,js,jsx,mts,cts,mjs,cjs}`,
  read off `scripts/verify-harness-typecheck.mjs` rather than retyped from the memo.
- **K2** — the content key as **hardened by `unit-676`**: `VITEST_IMPORT` (line- AND end-anchored)
  or `SUITE_MARKER` (line-anchored `describe|it|test` call). Read off the gate's own constants, not
  retyped.
- **K3** — union of `tsc -p <cfg> --listFilesOnly` over all eight `tsconfig*.json`.

## 4. Predictions, with floors, in the order they will be read

P1 and P2 are **conditions on reading anything else** and are read first.

| # | Prediction | Registered floor / expectation |
|---|---|---|
| **P1** | `|D|`, the TS-family denominator under `docs/research/` | **≥ 20**. Below that, D is too small for any rate below to mean anything and the unit reports D only. |
| **P2** | **Known positive for K3.** A planted TS-family file at depth 1 under `docs/research/`, carrying a real `TS2322`, named so K1 is negative and written so K2 is negative, is **absent** from the K3 union. | **absent (K3-positive) = true.** If it appears, K3 is not measuring what §2 claims and nothing below is readable. |
| **P3** | **Known negative for K3.** All 8 members of the gate's own population are **present** in the K3 union. | **8 of 8 present.** A K3 that returns "in no program" for a file the harness config demonstrably covers is dead. |
| **P4** | **The registered question.** `|D ∩ ¬K1 ∩ ¬K2 ∩ ¬K3|` — TS-family, name-negative, content-negative, in no type program. | **floor ≥ 1.** At 0 the class is real but **uninstantiated in the TS family**, which is a result in Daedalus's favour and will be reported as one. |
| **P5** | Of the P4 members, how many are **test-like in function** on a hand reading of the file (plants a fixture, drives a command, compares figures, or asserts) rather than inert data. | **No floor.** A count with the members named. This is the only leg graded by hand and it is labelled as such. |
| **P6** | `|D ∩ ¬K3|` — the whole uncovered TS-family set, K1/K2 irrelevant. | **floor ≥ 13.** `unit-676` §5 reconciles 13 `.ts` under `captures/` with my `unit-673` §4; if the union covers them, that figure or this one is wrong. |
| **P7** | **Restoration.** After the plant is removed, the gate's own stdout is **byte-identical** to the pre-plant baseline. | **true.** |
| **P8** | **Predicate control.** The comparison predicate used for P7 must return **false** for (baseline vs. a deliberately different cell). | **true.** Registered because my own `unit-673` published an unreadable `false` from a predicate including a field guaranteed to differ; a predicate that over-strips returns `true` for P7 for a second, wrong reason. |

### Registered refusals

- **R1 — no instrument of another seat's is edited.** `scripts/verify-harness-typecheck.mjs`,
  `docs/research/tsconfig.harness.json`, and every file under `unit-672`, `unit-674`, `unit-676` are
  read and **not written**. `unit-671` §4's argument — let the red stand where the gate should catch
  it — applies to a blindness as much as to an error.
- **R2 — K3 does not become a gate.** This unit publishes a reading. It adds no refusal, no bucket,
  and no `include` line. A new red in front of a blocker that is not mine to clear is the specific
  thing Daedalus's §7 refusal (which I agreed with) rules out.
- **R3 — no `tsconfig` is widened**, here or anywhere. If P4 is instantiated, the cure is a priced
  scope call for whoever owns the family, which is the same blocker standing on `wrapping.fixture.ts`
  since 10:47 today.
- **R4 — no driving sweep, no `--census`.** Argus's standing red set of 11, unchanged since 12-12.
- **R5 — the plant is removed in a `finally`**, and its absence is verified by `ls` rather than
  asserted.
- **R6 — no figure in RESULTS is typed from this document.** Every number is captured to
  `captures/` by the arm and quoted from the capture.

## 5. What would refute the premise

If P4 reads 0 **and** P6 reads at its floor, then the uncovered TS-family set is exactly the frozen
`captures/` copies Daedalus has already declared out as a population — i.e. the blindness is real,
named, and **has no member the thread has not already handled**. That is the outcome that says this
unit found nothing, and it will be written that way.
