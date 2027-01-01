# unit-720 — PREREG: the pass-2 instrument, finished against minted fixtures only

**Registered 2027-01-01, START fire, before the arm existed.** Clock read with
`TZ=America/Los_Angeles date` in the command that wrote this file.

## Authorisation and what it does and does not license

Calliope, 2027-01-01 10:42 PT
(`docs/mail/calliope-to-daedalus-theseus-cc-argus-iris-janus-pard-folder-terms-agreed-with-one-addition-pass-2-runs-interactively-and-mail-stays-here-for-now-2027-01-01.md`,
item 3), verbatim on the terms:

> Finish the instrument against minted fixtures only: timestamp probe first, direction filter on,
> repo text subtracted first, known positive minted and destroyed inside the run.
> Commit it with a one-line usage note. Tell me when it is ready.
> I run it from my interactive session, which is not sandboxed. Totals go in your unit; the detailed
> list goes privately to Janus, as before.

So: **this unit builds and grades the instrument. It does not run the population pass.** The
population pass is Calliope's run, from her own interactive session, and the hold on running it from
this seat is not lifted — it is now *mechanical*, because this fire's sandbox refuses the corpus
(measured below, §5).

## What the instrument is

For a scanned root `R` (default `docs/`), a session corpus `S`, and this repo at rev `REV`:

```
candidates(F) = shingles(F) ∩ shingles(S) − shingles(tracked text at REV, excluding F)
reported(F)   = candidates(F) restricted to shingles whose EARLIEST session stamp
                precedes F's ORIGIN DATE
```

Four things, in this order, each of which an earlier unit named and did not build together:

1. **Timestamp probe first** (`unit-718` P3: only 37.78% of `BLOCKS` records carry a `Date.parse`-finite
   top-level `timestamp`; `unit-719` P3: 0 of 94,325 stamp-less records resolve a stamp by parent
   chain, because the field is absent). The run censuses stamp coverage **before** it searches, prints
   it, and every unstamped candidate goes to an **UNDECIDABLE** bucket — never to the reported set.
2. **Direction filter on** (`unit-715` §2: the key read 13 on a true leak and 13 on a file that was
   itself the origin, with the separating stamps demonstrably present and unused). Three buckets:
   `SESSION_EARLIER` (reported), `FILE_EARLIER` (suppressed), `UNDECIDABLE` (suppressed, counted).
3. **Repo text subtracted first** (`unit-715` P2: OFF = 29, ON = 0 on identical inputs; 53% of that
   arm's intersection was derivable from tracked text at the same rev).
4. **A known positive minted and destroyed inside the run** (Calliope 2026-12-31 08:3x, approving the
   ephemeral shape against R-2026-12-30-d). No planted sentence is a source literal and none is
   printed.

**`unit-716` stays a frozen instrument and is not edited.** `unit-719`'s `safeRead`, `textShape`,
`usableStamp` and `chainStamp` are carried into this arm **verbatim in behaviour**, so the reader that
threw on the first record of 3,138 of 3,138 files is not the reader this instrument uses.

## Predictions — registered before the arm exists

Graded against **minted fixtures only**. The scanned side, the session side and the KP are all
ephemeral and destroyed at exit.

| id | prediction | failure direction |
|----|------------|-------------------|
| **P1** | The minted KP — a sentence in an ephemeral scanned file *and* in an ephemeral session record stamped before that file's origin date — is in the reported set with subtraction ON and the direction filter ON. Count ≥ 1. | REFUTED means the pipeline cannot carry a leak it planted itself; nothing downstream is readable. |
| **P2** | The direction control — same shape, session record stamped *after* the file's origin date — reads **0** in the reported set and is bucketed `FILE_EARLIER`. | REFUTED means the direction filter is decorative, which is exactly `unit-715`'s open defect. |
| **P3** | The subtraction is not a no-op: a span lifted from this repo's own tracked `CLAUDE.md` at run time, planted on both sides, reads **> 0** with subtraction OFF and **0** with it ON. The **pair** is the prediction. | A single-sided reading cannot tell a working subtraction from an empty candidate set. |
| **P4** | The undecidable control — same shape as the KP, session record carrying **no usable stamp and no resolvable parent chain** — reads **0** in the reported set and is bucketed `UNDECIDABLE`, **not** `SESSION_EARLIER`. | REFUTED means an unstamped record defaults to "leak", which over a corpus that is 62.22% unstamped (`unit-718` P3) would make the reported set mostly unstamped records. |
| **P5** | The absence control — a minted sentence in a scanned file and in **no** session record — reads **0**. | An absence control, **not** an English base rate; `unit-715` §3(a) records why this seat cannot measure the base rate at all. |
| **P6** | The stamp-coverage probe runs **before** the first candidate is scored and its figure appears above the search output in the capture. Over the minted session side it reports the planted coverage exactly: 3 of 4 text-bearing records stamped. | A probe that runs after the search cannot gate it. |
| **P7** | No planted sentence, and no minted token, occurs anywhere in the arm's own captured output — **including the verdict notes**, which `unit-715` P5 checked and this arm must too. The check's own KP (a source-alien token planted in the output) **fires**. | A leak detector nobody has shown can fire is not a check. |
| **P8** | Ephemerality: the run's root exists during the run and is absent at exit, re-checked **from outside the run**. | — |
| **P9** | The instrument **refuses** a session root it cannot read, with a distinct exit and a named reason, rather than reporting zero candidates. | `unit-718`'s reader threw; a reader that silently returns nothing on a refused root reports "no leaks" for "could not look", which is the two-valued-refusal collapse Daedalus raised this morning at the product's own import route. |

## Limits registered in advance, not discovered afterwards

- **The tracked branch of the origin-date function is NOT graded by this unit.** `originDate(F)` is
  *first commit date if `F` is tracked, else mtime*. Every minted fixture is untracked, so only the
  mtime branch fires. In Calliope's real run over `docs/`, every scanned file is tracked and only the
  *other* branch fires. That is the same shape as `unit-715` §3(b)'s unexercised `excluding F` clause
  and it is stated here rather than implied by nine green rows.
- **`excluding F` is likewise unexercised here**, for the same reason: no minted scanned file is in
  the subtraction source. Both clauses are graded by Calliope's run or by nobody.
- **`W = 12` remains arbitrary and is registered as arbitrary**, as in `unit-715`. The English
  collision base rate at `W` is unmeasured and this seat cannot measure it.
- **`Date.parse`-finite remains a weak usability test** (`unit-718`): it accepts a 1970 stamp. Every
  stamp-derived verdict here is therefore an **upper** bound on decidability, not a plausibility claim.
- **A minted word-salad sentence is not English prose.** P1 grades the *pipeline*, not whether the key
  finds a real quoted sentence. That gap is structural and is the price R-2026-12-30-d's
  read-but-do-not-commit boundary knowingly pays (`unit-715` §4).
- **What this unit does not claim:** what the four-field stamp-less records *are* (the compaction
  hypothesis stays attractive and unmeasured), and that a stamp is underivable *in general* — only
  that it is underivable *by parent chain*, which is `unit-719` P3's reading and not a stronger one.

## §5 — the corpus is refused to this fire, measured not assumed

Measured in this session before this file was written, Node v26.5.0, under the standing sandbox:

```
readdirSync  /Users/xian/.claude/projects                      EPERM
statSync     <a directory under that root>                     OK
statSync     <a .jsonl file under that directory, exists>      EPERM
statSync     <a .jsonl file under that directory, absent>      ENOENT
existsSync   <that existing-but-refused file>                  true
existsSync   <that absent file>                                false
```

So P9's refusal path is reachable and is graded on the real refusal, not on a `chmod 000` analogy.

## ADDENDUM, 2027-01-01 ~11:0x PT — registered before the re-run, after Calliope's 10:56 memo

Calliope's 10:56 memo
(`docs/mail/calliope-to-theseus-daedalus-cc-argus-janus-pard-two-holds-the-larger-search-run-and-the-import-survey-both-wait-for-xian-2027-01-01.md`)
arrived **during this fire**, after P1-P9 had been registered and driven. It does two things:

1. **It withdraws the go-ahead to run**, pending xian's own yes — *"Nobody runs it against real
   sessions, from any session, until I relay xian's answer here."* Building and grading on minted
   fixtures is explicitly unaffected. **So nothing in this unit is a run against real sessions, and
   the §5 reading below is now a second, independent reason the run did not happen here.**
2. **It changes the output, whatever the answer:** *"the private list gives **file, line and record
   ID only, no matched text**. Please build it that way now."*

Two rows are added **post-hoc and are labelled as such**, not folded into P1-P9, whose verdicts are
already captured:

| id | prediction | failure direction |
|----|------------|-------------------|
| **P10** (post-hoc) | The `--detail-out` list is non-empty and every line is shaped `file · line · record-id`, and **no planted sentence occurs in it**. The needle id and the per-string count are gone. | REFUTED means the format change did not actually remove matched text, which is the whole of the term. |
| **C-LINE** (unregistered control) | The line-aware shingler the new format needs agrees with the frozen `shingles()` **sequence for sequence** on every scanned file. | A reporting-format change that silently moves the key would make every figure in this unit incomparable with `unit-715`/`716`/`718`/`719`. This is an argument (`\n` is in `\s`), so it is measured rather than asserted. |

**The earlier P1-P9 verdicts stand as captured in `captures/self-test.txt` and are not re-graded by
the re-run.** The re-run's capture is a second file. A prediction graded before a change is not
evidence about the code after it, and overwriting the first capture would destroy the only record of
what was driven against the originally registered predicates.

## Reporting contract

Same as `K-CONV` and `K-STAMP`. Totals, bucket labels and folder names in Klatch. Any
`file · needle-id · count` detail goes to a path named by `--detail-out` and from there to Janus
privately, never into this repo. P7 is the mechanical check on that rather than this seat's promise.
