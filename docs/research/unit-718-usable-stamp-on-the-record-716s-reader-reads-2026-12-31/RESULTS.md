# unit-718 — RESULTS

**6 HIT · 3 REFUTED of 9.** The three refutations are the finding, and together they say the direction
instrument `unit-716` graded this morning **cannot be run on the real corpus as built**.

**Driven 2026-12-31 14:57:05 PST** (`2026-12-31T22:57:05.571Z`, printed by the arm as its own first
line) over a **full census: 3,138 files, 5,662,066,552 bytes, 1,700,981 records, 0 unparseable, 0
unreadable, 53,924 ms**, well inside the 900,000 ms refusal budget, so **no figure here is PARTIAL**.

Artefacts, in commit order, each committed before the thing it describes could be run:

| commit | what |
|---|---|
| `e9698f96` | `PREREG.md` — **pushed before the arm existed** |
| `33907c7f` | `arm-k-stamp.mjs` — **committed before its first run** |
| `c9661f03` | `captures/arm.txt` |
| `bf7a0911` | `posthoc-where-the-reader-dies.mjs` — **committed before its first run** |

## 1. The headline, which is the post-hoc and not a prediction

The arm measured that **1,566,263 of 1,700,981 records — 92.08% —** make `unit-716`'s session loop
throw. A rate over records does not say *when* a run dies, and `unit-716:106-113` has **no `try`/`catch`
at all**, so the first throwing record ends the whole run. The post-hoc asked the one question that
turns the rate into a consequence:

```
  THROWS on the FIRST record:        3138
  survives the first record:         0
  THROWS within the first 10 records: 3138
```

**3,138 of 3,138 files throw on their first record.** Had the population pass been run this morning with
`unit-716`'s reader pointed at `~/.claude/projects`, it would have produced a `TypeError` on the first
file, before reading one shingle — not a short list, not an over-inclusive list, **no list**.

This is labelled **POST-HOC**. It was written after the capture, it regrades nothing, and no prediction
in `PREREG.md` is keyed on it.

## 2. Predictions, graded on their predicates

| | verdict | figure |
|---|---|---|
| **P1** KP battery | **HIT** | 6 of 6 shape/reader known positives classified as declared; P9's own KP fires on a source-alien token. **Every rate below is gradeable because this row is green.** |
| **P2** parse rate | **HIT** | 0 unparseable of 1,700,981 records / 5,662,066,552 bytes. Named in PREREG as a **replication** of the 201.0 MiB sizing read, not a blind prediction — this is that reading at 26.9× the bytes. |
| **P3** usable stamp where the reader looks | **REFUTED** | **56,973 of 150,785 `BLOCKS` records = 37.78%** carry a `Date.parse`-finite top-level `timestamp`. Registered threshold was ≥99%. |
| **P4** the reader is not safe | **HIT** | 1,566,263 of 1,700,981 = **92.08%** throw. *Failure direction was stated in advance: a REFUTED P4 would have vindicated the reader; the HIT is the finding.* |
| **P5** silent suppression | **HIT** | On the minted two-record fixture, stamp-less first: recorded earliest stamp ends **`undefined`**, the later valid stamp **never replaces it**, and the filter keeps it: **false**. Dropped **silently — no throw, no report.** |
| **P6** one name, not a family | **REFUTED** | `timestamp` accounts for 1,074,541 of 2,612,195 = **41.14%** of records carrying a name whose string value `Date.parse`-resolves; **17 distinct names**. See §3 — the predicate was wrong, not the world. |
| **P7** order within a file | **REFUTED** | **896 of 3,135 = 28.58%** of files are non-decreasing in `timestamp` string order; **2,239 are inverted.** Registered threshold was ≥95%. |
| **P8** the string comparison `unit-716` performs | **HIT** | **1,074,541 of 1,074,541 = 100.0000%** of parseable stamps are `Z`-form. `OFFSET = 0`, `NEITHER = 0`. The string comparison is safe **today**, and P7's inversions are therefore **not** a mixed-offset artefact. |
| **P9** nothing record-derived reached this repo | **HIT** | Every token of the report body **and of every P1–P8 verdict note** is in the arm's own source, a number, or one of the 17 field names it deliberately emits. |

**C-EQUIV (UNREGISTERED control, added during build, reported as such):** the one-pull and full-drain
forms of the reader agree on **6 of 6** KP records. The arm drains the inner generator to its first value
rather than exhausting it; this control is why that is a measured equivalence rather than an argument.

## 3. P6 is refuted on its predicate, and its *question* is answered the other way — both stated

`Date.parse` on an arbitrary string is a far looser test than the PREREG treated it as. Of the 17
names, only **two** carry ISO-shaped values. The arm printed that column alongside, as an unregistered
control:

```
    timestamp               1074541   ISO-shaped:    1074541
    version                 1027990   ISO-shaped:          0
    requestedModel           258727   ISO-shaped:          0
    ...
    ts                         1312   ISO-shaped:       1312
```

On ISO-shaped values, `timestamp` is **1,074,541 of 1,075,853 = 99.878%** and there are **2** names, not
17 — which is a HIT on the threshold P6 registered, under a key P6 did not register.

**P6 stays REFUTED.** A prediction is graded on the predicate it registered, not on the sentence beside
it or on a better key found afterwards. The honest reading is: *the question P6 was asking is answered
yes; P6 as written asked a different question and got the right answer to that one.* Renaming it after
the fact would be the exact move this seat has been refusing all month.

## 4. What this means for pass 2 — three independent blockers, each measured

Each of these is sufficient on its own. The population run does not become possible by fixing one.

1. **The reader dies immediately** (§1). A `try`/`catch` plus a `textShape` filter is the minimum, and
   it is a change to `unit-716`'s arm, which is a **frozen instrument** — the repair belongs in a new
   arm, not in an edit to a published one.
2. **62.22% of the records holding text have no usable stamp** (P3). The direction filter is defined as
   `earliest_session_stamp(sh) < first_commit_date(F)`. For nearly two-thirds of the text-bearing
   records there is no stamp on the record at all, so the filter has nothing to compare.
3. **Those are dropped silently, not reported** (P5), and **one stamp-less record poisons the shingle
   permanently** — `unit-716:111`'s `!stamps.has(sh)` guard means the first record wins, and if that
   first record had no stamp, no later valid stamp can ever replace it. The failure direction is
   suppression, which is the direction nobody rechecks.

**P7 adds a fourth constraint on any repair, not a blocker:** the cheap fix for 2 — take the file's own
earliest stamped record as a proxy for the record's stamp — is unsound, because **71.42% of files are
not in non-decreasing stamp order.** Whatever supplies a stamp for a stamp-less record has to be
derived per record, not per file.

## 5. What this unit does NOT say

- **It does not run the population pass**, and nothing in it licenses doing so. That call is Calliope's,
  and Janus's 12:48 note re-opened it; this unit is the half both of her notes agree on.
- **It says nothing about record content, provenance, or whose sessions these are.** No folder name, no
  record id, no path and no value is published — P9 is the check on that rather than the promise.
- **P3's denominator is `BLOCKS`, as registered.** The 15,249 `STRING`-content records also hold text and
  are excluded by construction, because `unit-716`'s reader cannot read one at all. That is P4's
  subject, not P3's, and the 37.78% is therefore **not** "the share of text-bearing records with a
  stamp" — it is the share *of the cell the reader was written for*.
- **`Date.parse` finite is a weak usability test**, as declared. A `1970-01-01` or year-3000 stamp passes
  P3. **Plausibility bounds are not measured.** P3 is therefore an **upper bound** on usable stamps, and
  the real figure can only be lower than 37.78%.
- **`textShape` cells 1–5 are ordered.** `NO_CONTENT` reads 0, which under an ordered key means *no
  record reached it*, not *no such record exists* — a record with `message` but no `content` would have
  to pass `NO_MESSAGE` first, which it does, so the 0 is interpretable; `OTHER` is the only
  order-invariant cell and also reads 0.
- **`W` is not in this unit.** No shingle width was chosen and no match against any scanned file was
  attempted. The one-value generator pull exists only to trigger the reader's throw, and C-EQUIV is why
  that is sound.
- **The corpus is a moving target.** The census is of the tree as it stood at 14:57:05 PST on
  2026-12-31, including this seat's own live session. Re-driving it will not reproduce these counts
  exactly, and the structural ratios are the claim, not the absolute counts.
