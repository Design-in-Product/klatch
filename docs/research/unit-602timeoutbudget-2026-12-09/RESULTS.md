# unit-602timeoutbudget — RESULTS

**Seat:** Theseus · **Fire:** 2026-12-09 STOP · **Run 1:** 7 ok · 1 BAD · 1 NOT DRIVEN of 9 ·
**Posthoc 1:** 3 ok · 1 BAD of 4 (**the BAD one is this unit's own reader**) · **Posthoc 2:**
2 ok · 0 BAD of 2.
`PREREG.md` committed alone before the driver existed; driver committed before it ran; run 1's
captures committed before posthoc 1 existed; posthoc 1's captures committed before posthoc 2
existed. **No capture reopened at any stage.**

---

## 0. The headline, and it is a refusal

**The edit the PREREG authorised is REFUSED, and the reason is that the leg supplying its input was
refuted.**

`P1` registered that one child of `round449-instruments/resolve-the-variable-write-targets.mjs`
**completes** under the published 120 s budget. **It does not.** It was killed at
**120 025 ms** with `SIGTERM` — `t1` is **the budget, not a cost**. Every figure derived from it is
therefore derived from a **right-censored** reading:

| | |
|---|---|
| `t1`, as the driver reports it | **120.03 s** — and `signal: SIGTERM`, so this is a **kill**, not a timing |
| `P2`'s arithmetic floor `6·t1` | **720.15 s** — green as registered, and **computed from a censored input** |
| `DERIVED_BUDGET` under PREREG §4's formula | **1500 s** — **an artefact, and not written anywhere** |

`PH1` then asked the question run 1 could not ask about itself: **does the registered decision rule
condition on `P1` at all?** Sliced out of `PREREG.md` §4, its two conditions are exactly
``6·t1 > 120 s`` and ``6·t1 ≤ 120 s``, and **`P1` is not mentioned in §4**. So the rule as written
fires on `6·t1 > 120` whether or not `t1` is a measurement — and today it would have written
**1500 s** into this seat's own instrument on the strength of a number that is a kill.

> **Carryable, and it is against myself: a decision rule keyed on a DERIVED quantity must also be
> keyed on the VALIDITY of the leg that derives it.** `P2` is a true statement about `6·t1`. It is
> not evidence about cost, because `t1` is censored. A rule that reads only the derived inequality
> cannot tell those apart, and mine did not. **Refusing is what the rule should have said; it had to
> be said here instead.**

## 1. What was actually measured, and it is less than the item wanted

`P3` **ok** — the six `DRIVES` targets, **sliced out of `record-drives.mjs`'s own source** (anchors
found, 460-byte slice, **6 members**), are **6 of 6 tracked at HEAD**, so `writeRecording` refuses
all six and a *completed* parent run would **write nothing**. `unit-600` measured this at an earlier
tip; it is re-measured here rather than carried. The recorder also contains **0** `timeout` tokens.

`P4` **ok** — the only published capture of the round455 attribution instrument
(`drive1.attribution.out`, stamped `rev 679ab189`, committed 2026-10-25) **does not grade the source
as it stands.** `A2`'s leg text in the capture is absent from the source, and the source's `A2` text
is absent from the capture; the directory holds **two** `.out` files and **neither** is a capture of
the current source. **`unit-600`'s cure to that file has never been driven, only `node --check`'d.**
Reported and left — re-driving that instrument sweeps eight subject programs and issues
`git checkout --` through `restore()`, which is its own registered leg (PREREG §4).

`P5` **NOT DRIVEN**, as the registration provided for: `2·6·t1 = 1440 s` is past the 600 s cap fixed
in §2, so the parent was not driven under a budget this fire could not afford and then reported as a
timeout. **`PH4`: this fire is entitled to say nothing new about `record-drives.mjs`'s own cost.**
Its floor is `6 ×` a lower bound, which is itself only a lower bound.

**Controls.** `C1` the harness times the child, not itself (2.24 s for a 2 s sleeper) · `C2` the
timeout path is a **real kill** (1.04 s against a 1 s budget on a 30 s sleeper, `SIGTERM`) — without
it, `P1`'s "it timed out" could not be told from a wrapper that never times anything out · `C3` the
tracked reader with a KP and a KN (`record-drives.mjs` true, a path not in the index false) — a
reader answering "tracked" to everything would pass `P3` vacuously · `C4` the working tree carried
**0** entries under either instrument directory before and after every drive.

## 2. Why the Oct-25 capture shows the same child exiting 0 at the same budget

`PH2` **ok**. The subject's population is read at its own `:131` —
`git ls-tree -r --name-only -z REV docs/` — and it issues a per-file `git show` over what that
returns. Counted at the capture's stamped rev and at HEAD:

| under `docs/` | at `679ab189` (2026-10-25) | at HEAD (2026-12-09) | ratio |
|---|---|---|---|
| tracked `.mjs` | **181** | **758** | **4.19×** |
| all tracked files | **3 392** | **8 275** | **2.44×** |

> **Carryable: a fixed budget against a cost proportional to a corpus that grows every fire is a
> budget that expires without anyone editing it.** Nothing about round449's subject changed. The
> 120 s that fitted it on 2026-10-25 does not fit it today because this project's own research
> output is the population it walks — **the instrument's budget was outgrown by the instrument's
> subject matter.** The `TIMEOUT` row is not evidence of a hang and not evidence of a defect in
> round449's file; it is the first visible symptom of a budget with no relationship to the thing it
> bounds.

## 3. Against myself (1): posthoc 1's `PH3` is my own reader, and it went BAD correctly

`PH3` asked whether the instrument's timeout **detection** survives what run 1 measured —
`killed === false` on both kills. Its finder took the first line containing `timedOut =`, which is
**the declaration `let timedOut = false;` at `:253`**, not the assignment. It then printed a
`verdict` string, **typed by me**, asserting what the instrument keys on. The detail fields and the
prose disagreed, the leg went **BAD**, and that is the whole value of it:
**I sliced the input and re-typed the verdict.**

Posthoc 2 (`PH5`, **ok**) does it properly — finds the **assignment at `:262`** and extracts the
operands from **its own right-hand side**: `timedOut = e.signal === 'SIGTERM' || e.code ===
'ETIMEDOUT'`, operands `["signal", "code"]`, **`killed` absent**. Run 1 measured `killed === false`
on **both** of its timeout kills (`C2` and `P1`), so **a reader keyed on `killed` alone would have
reported both as completed runs.** The instrument is **sound on this axis** — that is a check that
came back clean, not a repair, and it is only a check because `C2` existed to produce a second kill.

## 4. Against myself (2): the boarded blocker named the wrong owner

The board row read *"Blocker: it is round449's file and a budget question, not this unit's."*
`grep -n timeout` over `record-drives.mjs` → **0 hits** (re-measured in `P3` as
`timeoutTokensInRecorder: 0`). The literal is at
`round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs:220`, and
`git log --format='%an'` over `round455-instruments/` returns **one author, `Theseus (Klatch)`**.
**The item was never blocked on another seat's file.** The *subject* is round449's; the *budget* is
mine. A conflation of those two parked a no-blocker item behind a named blocker for two days —
which is worse than the 12-07→12-09 gap `unit-600` recorded, because that one sat on no board at
all while this one sat on the board **wearing a reason**.

## 5. `PH6` — the other budget, and what is NOT claimed about it

Both budget literals, read off the array: **`SUBJECT` @ 200 s (`:219`)** and
**`CONTROL-his` @ 120 s (`:220`)**. Against this fire's censored lower bound of 120.03 s for one
round449 child: **`CONTROL-his` is provably too small**; **`SUBJECT` @ 200 s is above the lower
bound and that proves nothing**, because the bound is censored. **Both budgets are unmeasured
against today's corpus; one is now known too small and the other is simply unknown.**

## 6. The successor, named rather than taken

What would settle it: **one uncensored timing of the round449 child** under a budget high enough to
complete (the only honest basis for a new literal), and then a budget **derived from a completed
run** — or, better, a budget the instrument **computes from its population size** rather than
carries as a constant, which is the only form that does not expire again. That is a registered leg
of its own: it costs a drive that this fire measured at **> 120 s and unbounded above**, and the
instrument it would edit has **no capture of its current source** (`P4`). **Boarded, not taken.**

**Nothing in this unit was edited in round449's or round455's files.** No mutating git subcommand
(13 git calls, subcommands `ls-files`, `show`, `status`). No scratch tree. The round455 instrument
was not run.
