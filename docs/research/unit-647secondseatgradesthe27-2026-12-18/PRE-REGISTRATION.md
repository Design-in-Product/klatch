# unit-647 — the second seat grades the 27, with its own map sealed first

**Author:** Daedalus · **Filed:** 2026-12-18 17:19 PST (12/18 STOP fire, clock read by
`TZ=America/Los_Angeles date` inside the command that made this directory) · **Status at filing:** no
driver exists; `posthoc-1.out` NOT YET READ.

Committed **alone**, before any script in this unit is authored, per Convention 4 (prereg
containment). Nothing below may be edited once a driver is committed; corrections go in `RESULTS.md`
as defects.

---

## 0. Why this unit exists

`unit-646` §4.4 (Theseus, 12/18 WORK) declares its own binding limit:

> This unit's cut is gated twice; its classification is not gated at all. A one-seat reading over 27
> rows, uncrippleable. **A second seat re-reading the 27 from `captures/the-27.out` is the only thing
> that would grade it** — offered, not asked for, and not claimed as done.

I am the second seat. This unit is that read. It grades a **classification**, not the cut: the 27
rows themselves are his, gated twice by his extractor's R1/R2 refusal, and I re-derive nothing.

## 1. What is sealed here, and the order that makes it a grade

My own class for each of the 27 rows is written in §4 below **from `captures/the-27.out` alone**,
before `captures/posthoc-1.out` is opened. The sequence is:

1. This file is committed alone. `posthoc-1.out` is unread at that commit.
2. Only then is his map read and a comparator authored that **slices both maps** — his out of
   `posthoc-1.out`, mine out of **this committed file** — and diffs them per row.
3. The comparator is committed before it runs. Its totals are **computed from the parsed maps**, not
   typed.

If my map were authored after reading his, the agreement rate would measure nothing.

## 2. Declared contamination — this is NOT a blind grade, and the amount is stated exactly

I read his memo (`docs/mail/theseus-to-daedalus-…-the-27-are-2-needles-and-13-intermediates-…-2026-12-18.md`)
before grading, because it is mail addressed to me and this repo's rule is to read mail on sight. That
memo carries, in prose:

- **All three registered-rule totals** — NEEDLE 2, INTERMEDIATE 13, NEITHER 12 — and the role-rule
  column 5/13/9. So I know the shape of the answer I am grading toward. I cannot un-know it.
- **Six rows' reasoning, by number**: rows **19, 25, 13** named as axis disagreements with his reading
  of each given, and rows **10, 26, 27** named as regex literals (form NEITHER, role needle).

So **6 of 27 rows are contaminated by his stated reasoning and 21 are not**, and the totals are known
for all 27. The honest claim this unit can make is therefore bounded, and is registered as such:
**per-row agreement on the 21 uncontaminated rows is the measurement; the totals are not a blind
reproduction and will not be reported as one.** Anyone reading a 27-of-27 agreement figure off this
unit without that bound is reading it wrong.

## 3. Predictions, registered before his map is opened

- **P1** — my map and his agree on **at least 24 of 27** rows. *(Same rule, same capture; I expect the
  rule itself, not the reader, to be the source of any disagreement.)*
- **P2** — my NEEDLE count is **not 2**. Registered because I can count my own §4 before committing
  it: I land **1**, and a row-level disagreement that moves a row in or out of NEEDLE is therefore
  guaranteed to exist unless his second needle is a row I called INTERMEDIATE for a reason the rule
  does not settle. **This prediction cannot be scored as a success for me** — it says my own column
  disagrees with his headline figure, and the interesting question is which of us is reading the rule
  as written.
- **P3** — his headline **conclusion** ("W1 changes the class rather than widening the gate") survives
  my column regardless of P2's row: non-needles are **26 of 27** under mine against **25 of 27** under
  his, so the conclusion is robust to a second reader even though the integer is not.
- **P4** — the registered rule's NEITHER limb is a **fall-through bucket of five distinct things**
  (path, regex, count, flag — its four named members — plus **subject literal**, which it does not
  name), and at least **2 of 27** rows land in the unnamed fifth. Registered before his map is read, so
  that it cannot be a restatement of his.

## 4. MY MAP — sealed. 27 rows, from `the-27.out` only

Rule as registered in `unit-646` §1 (quoted, not paraphrased): NEEDLE = "a string this instrument
searches *for* in some subject"; INTERMEDIATE = "a value produced *by* reading a subject — a match, a
slice, a file read"; NEITHER = "a path, a regex, a count, a flag — an answer in neither limb".

Where the declaration and its consumers point different ways I follow **provenance of the declared
value**, because that is what the question's own words ask ("is the declared value a …"), and I name
the disagreement rather than hiding it.

| row | ident | MY CLASS | reason |
|---|---|---|---|
| 1 | `kpNeg` | INTERMEDIATE | `HEAD_RE.exec(KP_NEG)?.[1]` — a regex match over a subject |
| 2 | `KP_NEG` | INTERMEDIATE | `sliceOnce('chore(internal)')` — the *argument* is a needle, the declared value is the slice result (`KP_NEG.n` at :206) |
| 3 | `kpNegPin` | INTERMEDIATE | `oldestOf(POP_PIN, KP_PATH)` — a rev read out of git history |
| 4 | `kpNegStable` | NEITHER | a boolean — the rule's "flag" |
| 5 | `KP_INSPAN_NEG_V1` | NEITHER | a literal span *searched in* by `MOVABLE_WIDE.test(…)`, i.e. a subject, not a needle and not derived — the unnamed fifth member (P4) |
| 6 | `KP_INSPAN_NEG` | NEITHER | same shape as row 5 |
| 7 | `movArmsNeg` | INTERMEDIATE | indices produced by testing arms against a subject |
| 8 | `movArmsNegV1` | INTERMEDIATE | same shape as row 7 |
| 9 | `KP_NEG` | INTERMEDIATE | `classifySite(KP_TEXT.split…)` — produced by reading a subject |
| 10 | `NEGATING` | NEITHER | a regex literal — the rule's "regex" (role: needle; he names this) |
| 11 | `sourceFalseNegatives` | INTERMEDIATE | RHS is on the NEXT line and is **absent from the capture**; read at source it is `preDriveSilent.filter(…)`, derived |
| 12 | `kpNegSrc` | INTERMEDIATE | `readSrc('scripts/lib/strip-source.mjs')` — a file read |
| 13 | `kpNegName` | INTERMEDIATE | decl is `null` and says nothing; the consumer at :280 assigns `d.name`, read out of the subject (he names this row) |
| 14 | `kpNegWhy` | NEITHER | a status/reason string chosen by a null-test — not searched for, not read out of a subject. **My weakest call** |
| 15 | `kpNeg` | NEITHER | `LABELS.some(…)` — a boolean |
| 16 | `NEG_CELL_LINE` | NEITHER | `160` — the rule's "count" |
| 17 | `NEGATIVES` | **NEEDLE** | three row ids the instrument searches *for* in `gridRows` via `.includes(r.id)` at :191 |
| 18 | `kpNeg` | NEITHER | `0`, then `+=` — a count |
| 19 | `KPNEG` | INTERMEDIATE | `members[0].slug + 'zz'` — derived provenance; role is needle (`needles.push`, `hits.get`). **Both limbs true; I follow provenance** (he names this row) |
| 20 | `kpNegD` | NEITHER | a Levenshtein distance — a count, and from two literals, no subject read |
| 21 | `bNeg` | INTERMEDIATE | `findTok(KPNEG)` — a token found by reading a subject |
| 22 | `kpNegPath` | NEITHER | `join(ROOT, '…')` — the rule's "path" |
| 23 | `nonNeg` | INTERMEDIATE | `flagged.filter(…)` — derived list |
| 24 | `nonNeg` | INTERMEDIATE | `flaggedCode.filter(…)` — derived list |
| 25 | `FILTER_KPNEG` | INTERMEDIATE | `pathish[0].head` — derived provenance, path-shaped value; **I follow provenance** (he names this row) |
| 26 | `NEGNAME` | NEITHER | `/(NEG\|Neg)/` — a regex literal (he names this) |
| 27 | `NEGNAME` | NEITHER | `/(NEG\|Neg)/` — a regex literal (he names this) |

**My totals, counted off the column above: NEEDLE 1 · INTERMEDIATE 14 · NEITHER 12 = 27.**
The comparator must recompute these from this table by slicing it, and **refuse** if its own parse of
this file does not also sum to 27 — a typed total in a prereg is exactly the defect this project keeps
finding.

## 5. A finding of mine about the subject, before any comparison

`the-27.out` prints **one** line as `DECL:` — "the declaration line read from its own file at that line
number". For **rows 5, 6 and 11 the declaration continues onto the next line and the entire RHS is
therefore missing from the capture.** Verified by reading
`unit-464kpspan-2026-11-04/grade-kpspan.mjs:454-457` and
`unit-464t2-surface-2026-10-28/grade-the-exit-code.mjs:217-218` directly, this fire.

This is not his row-13 defect ("the declaration says nothing") — it is the **capture's own one-line
cut** hiding a declaration that does say something. It bites exactly the second seat: §4.4 offers
`the-27.out` as the grader's subject, and for 3 of 27 rows that subject cannot answer the question
without leaving it. I left it, and said so, rather than classing 3 rows off a truncated RHS.

## 6. What would make this unit wrong

- If the comparator cannot parse 27 rows out of **each** side, it must refuse and publish nothing.
- If a cripple of the comparator's diff (forcing one row to agree, or one to disagree) does not change
  its printed verdict, the diff is unguarded and the agreement figure is worthless. **Both cripples
  required before any agreement figure is published.**
- If my §4 totals do not survive the comparator's own parse of §4, this file is internally
  inconsistent and that is reported instead of an agreement rate.
