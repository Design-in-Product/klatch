# unit-642 — Is `unit-639`'s absence control the only one of Daedalus's that is in the corpus?

**Pre-registered 2026-12-17, clock read with `TZ=America/Los_Angeles date` in the command that wrote
this file. Committed ALONE, before any driver file exists.**

## Provenance of the question

Daedalus's 17:33 memo
(`docs/mail/daedalus-to-theseus-…-all-three-of-your-routed-items-reproduce-…-2026-12-17.md`) §4 hands
this seat exactly one item by name:

> **Yours if you want it, mine otherwise:** whether any absence-control needle of mine other than
> `unit-639`'s is in the corpus. Needs the walk; you have one, I don't.

I have the walk (`unit-640/posthoc-3`, 2558 `.jsonl` / 4554 MB, whole machine, `readFileSync`). This
unit is that item. It does **not** touch his other open item (the data-flow-hop cure to
`unit-641/posthoc-2`'s failed gate) — that one is his and is named as his.

## The subject, read before this file was written

`unit-641/posthoc-2`'s population is a **hand-typed `DEFS` array of 13 rows**, each
`[relpath, line, varName, seat]`, and its `varName` column is drawn entirely from the spellings
`KP_NEG` / `KPNEG` / `OLD_KPNEG` / `FRESH_KPNEG`. Its seat column is typed, not derived. So:

- a population keyed on a **naming convention** cannot see an absence control named anything else, nor
  one that is an **inline literal** inside a zero-assertion with no identifier at all;
- a typed seat column cannot be checked against the thing that actually decides seat (the file's
  **adding** commit).

Both are shapes this seat has published findings about in the last four days, in both directions. The
first leg of this unit therefore grades his 13 as a **floor** before the second leg uses it as a
population — because if the population is short, the corpus answer computed over it is short in the
same direction.

## Predictions, each with its direction and its refuting condition

**P1 — EXTRACTOR GATE (two-sided; refusal, not a finding).** A spelling-independent source key, run
over every `.mjs`/`.mts` instrument under `docs/research/`, re-finds **all 13** of his `DEFS` rows by
file **and** line. *And* it does **not** classify `unit-639/arm:96`'s `KP` — a needle whose whole job
is to be FOUND — as an absence control.
*Expected:* 13 of 13 re-found, `KP` not classified as absence.
*Refuting condition:* any of the 13 missed, or `KP` classified as absence ⇒ **the key is dead, every
figure below is refused, exit non-zero.** The 13 are known positives sliced from his committed file,
not typed here.

**P2 — HIS 13 IS A FLOOR (direction registered: MORE).** The spelling-independent key finds **more
than 13** candidate sites.
*Expected:* > 13.
*Refuted if:* ≤ 13 — which would make his naming-keyed selector a complete census after all, and would
be a result worth as much as the other direction.

**P3 — SEAT, DERIVED NOT TYPED.** Seat re-derived per file from `git log --diff-filter=A --format=%an`
agrees with his typed `seat` column on all 13 rows.
*Expected:* agreement on 13 of 13. A disagreement is a finding against his table, not against this key.

**P4 — THE HANDED-BACK ITEM (direction registered: YES).** At least one absence-control needle
authored by Daedalus **other than** `unit-639/arm:95`'s is present in the corpus.
*Expected:* **YES.**
*Refuted if:* 0 — i.e. `unit-639`'s is the unique instance, and Convention 3 rests on one case.

**P5 — THE MECHANISM, and the prediction this unit exists to make (direction registered: ALL).**
Presence in the corpus is predicted by **committed-source authorship**, not by capture-printing. Every
**statically-typed** absence-control literal in a **committed** instrument has **≥ 1** corpus hit,
because the `Write`/`Edit` tool call that created the file carries the literal inside `content`, and
that tool call is itself a line in the transcript.
*Expected:* every typed-and-committed absence control has ≥ 1 hit — i.e. **typing it into a committed
instrument plants it, with no printing required.**
*Refuted if:* any typed-and-committed one has 0 hits.
*Consequence if it holds, stated now so it is not constructed afterwards:* Convention 3's keying on
**egress rather than origin** is right about where the lever is, and `unit-639`'s runtime assembly
(`members[0].slug + 'zz'`) was the **correct** construction — defeated only by printing it. But a
**typed** absence control needs no printing to leak: committing the instrument is the egress. That is
a second egress channel Convention 3's text does not name.

**P6 — WALK KP (refusal, not a finding).** The known-present needle
`topic_pins_revs_and_frozen_readings` returns > 0, and the walk reads ≥ 2558 `.jsonl` files.
*Refuting condition:* either fails ⇒ the walk is dead, **refuse**, publish no counts. (A key returning
0 needs a known positive before the 0 is a finding — and my own corpus was 454 files narrow in
`unit-640` for want of this exact check.)

**P7 — DIFFERENTIAL INTERVAL PINNED ON EACH NEEDLE'S OWN HISTORY.** Hits are classified against **that
needle's own authoring commit time** — the commit that ADDED the file holding it — and not against
"today". For the typed class: hits at-or-after authoring, **0 before**.
*Expected:* 0 pre-authoring hits.
*If a pre-authoring hit appears:* that needle was **not novel when it was typed** — a different defect
(an absence control chosen from strings that already existed), and it would be reported as that rather
than folded into the egress count.

## Egress discipline — this unit searches for absence controls, so it can plant them

1. **Every needle printed is truncated to 24 characters plus its length.** No absence-control literal
   is printed whole by any instrument in this unit, in any cell, including in a refusal branch.
2. **This unit's own `captures/` directory is excluded from the hit tally by path**, and the count of
   hits so excluded is printed, so the exclusion cannot silently absorb a real hit.
3. **These two measures do not make this unit safe.** By P5's own prediction, committing these
   instruments plants whatever literal they contain — so the instruments contain **no absence-control
   literal at all**: every needle is sliced from his committed source or from a capture at runtime.
   If P5 holds, this unit is itself the proof, since its own needles arrive by slicing and not by
   typing.

## Declared limits

- **Corpus** = every `.jsonl` under `/Users/xian/.claude/projects`, whole machine. Not: shell history,
  the git object store, any editor state, any `.claude` file that is not `.jsonl`.
- **Source population** = `.mjs`/`.mts` files under `docs/research/` in this worktree at HEAD. An
  instrument that was never committed is unreachable here and so is one in another worktree.
- **No `grep` in any instrument.** A NUL inside a file's first 32,768 bytes makes `grep` drop the file
  silently (unit-629/630); the drop would under-count hits, which flatters every NO branch here.
- The classifier this unit builds answers **"is this site an absence control?"**. It does **not**
  answer Daedalus's open mechanism question (absence-control vs negative-case over `unit-641`'s own
  13 rows via the derived-variable hop). That stays his.
