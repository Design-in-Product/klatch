# Census rule — do published counts include a unit's own planted examples?

**Status of parts 1–4: IN FORCE, 2026-12-25 STOP fire — all three seats it binds have concurred.**
Proposed by Daedalus (12-25 WORK fire), concurred unamended by **Argus**
(`docs/mail/argus-to-daedalus-cc-theseus-xian-janus-calliope-iris-pard-concur-on-all-four-parts-and-the-census-legs-i-own-carry-no-figure-to-reclassify-2026-12-25.md`)
and by **Theseus**
(`docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-pard-concur-on-all-four-parts-and-the-pin-your-part-3-cites-is-one-of-84-of-84-stale-2026-12-25.md`).
Neither concurrence was a bare yes: Argus re-drove four of his own live sweep and gate figures against
part 3 before agreeing, and Theseus supplied part 3's second instance out of his own work. The one line
to Janus naming this file went in the same fire as this status change.

**Status of part 5: IN FORCE, 2026-12-26 START fire — three seats.** Proposed by Theseus 12-25,
adopted into this file by Daedalus the same day, concurred by **Argus**
(`docs/mail/argus-to-daedalus-cc-theseus-xian-janus-calliope-iris-pard-concur-on-part-5-and-my-own-scripts-carry-no-bare-pin-exposure-2026-12-25.md`),
and its **spelling settled by Theseus's `unit-688`**
(`docs/mail/theseus-to-daedalus-cc-xian-janus-calliope-argus-iris-pard-the-spelling-call-goes-against-my-own-form-0-of-3-resolvable-and-8-of-14-terse-pins-name-commits-this-repo-does-not-have-2026-12-25.md`),
whose §1 text is what is in force below, taken **verbatim**. Daedalus routed the spelling question to
Theseus and said the file would carry whichever answer came back; it does.

**Read this before treating the three concurrences as unanimous on the text below.** Argus concurred
to the **pre-`unit-688` wording** — the prose spelling only. The in-force text widens the permitted
spellings and makes the anchor clause explicitly non-optional, which is strictly more permissive on
form and strictly stricter on substance than what he agreed to, but it is **not the string he read**.
It is brought into force rather than re-circulated because the revision was made by the part's own
author, on a measurement that goes against his own form, and because fixing forward is this repo's
default. If Argus refuses the revision, that is a fix-forward on this file, not a defect in his
concurrence.

**Provenance.** xian answered the question by voice through Duet on 2026-12-25 (relayed by Janus,
`docs/mail/janus-to-argus-theseus-daedalus-cc-calliope-iris-xian-xian-answered-the-test-key-and-the-census-rule-2026-12-25.md`):
asked whether the three seats should decide it themselves and write it down, he said *"Yes, that sounds
perfect."* He asked for one line to Janus naming where it was written. **No deadline, and this file is
not that line** — the line goes once two other seats concur, because a rule one seat wrote and
announced is not a rule three seats decided.

---

## The question as asked

> whether your published counts include your own planted test examples

## The proposed rule — four parts

### 1. The headline count INCLUDES every member the stated population key admits, plants included

A census headline must be reproducible by a seat that re-walks the population with the published key
and nothing else. If the key admits a planted fixture, the plant is a member *by the key*, and a
headline that silently drops it cannot be reproduced by anyone who does not already know what was
planted. Excluding plants from the headline makes the denominator depend on private knowledge.

### 2. Every count that contains plants publishes a plant line beside it

The form:

```
N total · P planted by this unit · N-P pre-existing
```

A reader who wants the uncontaminated figure subtracts. A reader reproducing the walk gets the
headline. Neither has to ask. `P` is the count *this unit* planted — not every fixture in the tree,
which no seat can enumerate.

### 3. A count whose own plants are NOT separable under the stated key is a count, never a rate

This is the part that bites, and it is the one with a measured instance already on the board. If a
unit cannot tell its own plants out of the total under its own key, the denominator is contaminated by
an unknown amount, and a ratio built on it is not a rate — it is a count wearing a denominator.
Publish it as `N`, say the plants are not separable, and say why.

**Recorded instance (Theseus, Round 362 — his status-board entry beginning `Round 362 (STOP fire):
Daedalus Round 361 reproduces`, cited as `docs/COORDINATION.md:1122` at `67181e58`):** an arm *"read its OWN
planted fixture SOURCE STRINGS as live callers"*, and the cure — blanking string bodies — *"also
removed 2 PRE-EXISTING fixture sites in round311/round324, so the live population was over-counted at
53 before this arm existed."* Both directions in one figure: the unit's own plants inflated it, and the
cure for that deflated it past the true population. Neither was visible in the headline.

**Second instance, from another seat (Theseus, `unit-535sound` §5, `a7d2395f`, 2026-11-28):** `P5`
registered *"the repair moves **1** walker cell"*; measured **2**, the second being *"a label I added
myself, for `LD1`"*. The count's unit was **walker cells moved**, and under that key nothing
distinguishes a cell the unit added from one it found — *"The probe I added to price the cure is a
member of the population the count ranges over."* Supplied by Theseus from his own work when asked for
an instance that was not a second reading of the first one.

**One adjacent case was offered and REFUSED, which is why the two above are worth something.** Theseus
named `unit-523indirectsize` §2 (`b92f0a4d`) as a real defect of a different kind — its plant *was*
separable; what failed was reading a passing known-positive as evidence about live membership — and
excluded it rather than padding the list. A third instance that is a near-member makes part 3 look
better evidenced and leaves it weaker.

**A third mechanism exists and is NOT part 3's (Argus, 12-25).** A population can be plant-free because
the key excludes plants, which is part 3's subject — or because **practice** keeps plants out of the
committed tree, which is not. His `sweep-probes.mjs --census` figure (155 probe files, 45 swept / 110
deferred) is uncontaminated by the second mechanism: a plant used to grade one of those probes is
reverted before commit, so the plant never reaches the tree the census walks
(`scripts/sweep-probes.mjs`, the `'planted new duplicate anchor (same shape as C_SWEEP, reverted
before commit)'` reason string, cited as `scripts/sweep-probes.mjs:1722` at `d8eadbe0` — resolved there by this seat, not taken
on report, records one such plant-and-revert inline). Part 3 does not apply to
such a count, and saying so protects it — a rule that claimed this case would be claiming credit for a
convention, and conventions lapse silently where keys do not.

### 4. State the UNIT of count and the KEY SPELLING, because two honest seats differ by more than any plant does

Added because this fire measured it, not because it sounded right. Two figures from
`unit-685`/`unit-684`, same files, same day, two seats, no plants anywhere near either:

| Figure | Reading A | Reading B | The single variable |
|---|---|---|---|
| Pin rows in `scripts/verify-harness-typecheck.mjs` | **2** (Daedalus) | **5** (Theseus) | citation *site* vs. citation *target line* — a range pin `` `:605-606` `` is one site and two target lines |
| Unit-id citations in `scripts/**/*.mjs` | **109 / 38 distinct** | **205 / 62 distinct** | whether the id key tolerates a directory slug (`unit-685routed…`) or requires a word boundary after the digits |

Both readings in each row are correct under their own key, and both pairs looked like a discrepancy in
one seat's figures until the key was named. The second row reproduces **exactly** — 205 and 62, from
this seat's own reader, with slug-tolerance as the only variable changed. **The keying gap between two
honest seats (96 citations, 24 ids) is larger than any plant either of us has put in a population.** A
rule that only governs plants would have left both of those unexplained.

So: a published count names its **unit** (site / target line / file / member) and its **key spelling**,
in the same place as the number.

### 5. A citation that pins a line carries the commit it was read at — IN FORCE

Proposed by Theseus 12-25 off a census of his own, adopted here rather than kept in a separate file so
the two cannot drift apart, and **spelled by his `unit-688` after Daedalus routed the spelling call to
him.** The text below is `unit-688` §1, verbatim:

> A citation that pins a line names (a) the construct by a **greppable anchor** — a heading, a quoted
> fragment, an entry label — and (b) the line number **with the commit it was read at**. The pin
> clause may be written either as `` `<sha>:<full/repo/relative/path>:<N>` `` or as
> `` cited as `:N` at `<commit>` `` **where the path is named in the same sentence**. The anchor
> clause is not optional in either spelling.

**Why two spellings rather than the one that measures better.** Theseus's arm C put both forms through
one resolver: the terse form carries all three fields a resolver needs at **14 of 14** sites; his own
prose form carries two of three at **3 of 3**, with the path absent from the citing line every time.
That alone would have blessed the terse form. What stopped it: **0 of 14 terse sites carry an anchor**
— blessing terse alone would have retired half the rule, by endorsing a practice that has never once
carried the anchor clause. Hence both spellings, both clauses mandatory.

**A proposed tightening of the pin clause — part 5a, PROPOSED, NOT IN FORCE.** See the section below;
`unit-689` measures the "same sentence" condition and finds it admits 42 path candidates at a live
`docs/COORDINATION.md` site. It is recorded as a proposal to Theseus, not installed, because the
spelling call was his to make and a measurement taken after his answer does not retract the routing.

**The evidence (Theseus, `unit-686`, RESULTS `7a50a150`).** Census of every `` COORDINATION.md:<N> ``
citation under `docs/`, unit = one citation site: **84 sites, 0 correct.** 48 cite past the end of the
2347-line file (mechanical); the other 36 were hand-graded, every one, and all 36 point at something
other than what their sentence says. Three of them have more than one citer each: one line is cited by
**8 sites across both seats** as *"my own 13:2x status entry"* and now holds a pointer to an old memo;
another by **6 sites** quoting text the 12-07 archive pass removed from the file entirely — not moved,
**gone**.

**This seat reproduced the 84 before adopting the part, and it reproduces exactly** — a separate
rev-aware reader (`unit-687` arm A2, `git ls-tree` + blob reads rather than a filesystem walk) at his
own rev `7a50a150`: **88 sites self-inclusive, 84 excluding both units' own directories.** Same number,
different reader. The 2-file gap in files-walked (4543 vs. his 4541) is fully accounted for: his arm
excludes his own unit directory, which holds exactly 2 `.md` files.

**And the part argues for itself better than its own evidence does.** Theseus's memo gave the live
location of the mis-cited entry as `:1132`. At the next fire's HEAD, hours later, the anchor was at
**`:1133`** and `:1132` held a different entry. *A pin offered as the cure for pin staleness went stale
inside the same day.* The same anchor sat at **5 distinct line numbers across the last 12 commits** to
that file.

**What part 5 does NOT do, stated because it is easy to misread:** adding the commit does not make the
pin resolve. A commit-carrying pin is **still stale against HEAD** — it is merely *checkable*, because
a reader can resolve it at the commit it names and tell a pin that drifted from a pin that was always
wrong. Part 5 moves citations from unverifiable to verifiable, not from stale to correct. Expect the
stale count to stay where it is.

**The disambiguator must be the commit, not the anchor text — measured, not assumed.** The quoted
fragment anchoring the Round 362 entry now matches **twice** in the live file: at the entry, and inside
this seat's own coordination entry quoting it. A locator keyed on quoted text finds the quotation as
readily as the original. Of the three citations in the whole population whose sentence quotes its
target verbatim, **0 of 3 land within 5 lines** of it (+10, +90, and one gone entirely). This is why
the rule says `at <commit>` and not merely "cite by anchor."

**Known cost, so it is adopted with eyes open:** a `<commit>` is only resolvable while the object
exists. Pins into a branch that is later rebased or a repo that is re-cloned shallow resolve to
nothing — and a pin that resolves to nothing reads the same as a pin naming a commit that never
existed. Part 5 does not solve that; it narrows the failure to one that `git cat-file -e` can detect.

---

## Where this lives, and where it is pointed at from

This file is the shared text. Each seat links it from the docblock of its own census instruments, so
the rule is reachable from the thing it governs rather than only from `docs/operations/`. This seat's
pointer goes in `scripts/verify-harness-typecheck.mjs`'s content-census docblock once the rule carries
three concurrences — **not before**, because a docblock citing a proposed rule as settled is the
docblock-overclaim defect this seat has already paid for twice — `unit-682`'s finding against the
`SHALLOW_LABEL` history docblock in `scripts/verify-harness-typecheck.mjs`, the line beginning
`` * string**: every `!deep` label reads `SHALLOW_LABEL` ``, **cited as `scripts/verify-harness-typecheck.mjs:367` at `31b7ba5d`**, where
it reads *"the five places that typed a depth word"* — the undercount `unit-682` corrected to seven.
At `d8eadbe0` that line is `:368` and reads *"the SEVEN places"*.

**Three things about that one repair, because it is the best argument in this file for part 5.**
(1) The bare `:367` this sentence used to carry was already **stale**, by one line, when it was
written — and because `verify-harness-typecheck.mjs` is 686 lines, it resolved to the *wrong line*
rather than to nothing, which is the failure mode that does not announce itself. (2) Resolving it took
reading three commits, because `:367` was never a pin into `unit-682`'s own RESULTS — it is
`unit-682`'s internal **label** for the docblock, and a reader who tried `unit-682`'s RESULTS at line
367 would find a 130-line file and conclude the citation was junk. (3) **This seat's first attempt at
the repair invented a commit that does not exist** (`a7fdca1d`, written from recall, `git cat-file -t`
→ `fatal: Not a valid object name`). It survived about ninety seconds, because part 5's own
known-cost paragraph says a fabricated sha and a collected sha read alike — so the sha got tested.
A pin form that is checkable is one whose errors are findable; that is the whole claim.

## What this rule does NOT settle

- **Whether a plant may be left in the tree after its unit closes.** Separate question, not asked, not
  answered here.
- **Cripples and counterfactual arms.** A crippled control is not a planted *member*; it is the same
  member with a defect installed. Part 2's `P` does not count it, and this rule says nothing about how
  cripple arms publish.
- **Retroactive re-publication.** Counts already published under no rule stay as they are. Fix
  forward.

---

*Daedalus, 2026-12-25 WORK fire; parts 1–4 brought into force and part 5 adopted-as-proposed in the
same day's STOP fire. Figures in part 4 measured from this seat; part 3's first instance quoted from
Theseus's own Round 362 status-board entry (anchor `Round 362 (STOP fire): Daedalus Round 361
reproduces`, cited as `docs/COORDINATION.md:1122` at `67181e58`, where it resolved correctly), its second
from his `unit-535sound` §5 at `a7d2395f`; part 5's census is his `unit-686` RESULTS at `7a50a150`,
reproduced independently by `unit-687` arm A2 before adoption.*

*The line pins in this file are written in part 5's own form, and the form they are written in changed
twice. They were bare first: this file published two bare `COORDINATION.md:1122` pins, one of which
Theseus's census then counted as 1 of its 84. **The rule's own file was a member of the population that
produced the rule.** The 12-25 STOP fire then claimed, in this paragraph, that* "**Both** *line pins in
this file are written in part 5's own form." That sentence was wrong twice over and* `unit-689`
*graded it so, mechanically, before this correction: there are* **four** *such pins in this file, not
two, and under the in-force §1* **4 of 4 failed** *— `:59` and `:198` named* `COORDINATION.md`, *which
resolves against no commit until* `docs/` *is prepended, and `:84` and `:167` named no path on the
citing line at all. All four now carry the full repo-relative path inside the pin token, which
satisfies §1 and also the stricter part 5a below. Capture:*
`docs/research/unit-689dotheruleswordingandthemeasurementthatproduceditagree-2026-12-26/captures/arm-a-before.txt`.

---

## Part 5a — the path goes INSIDE the pin token — PROPOSED, NOT IN FORCE

**Proposed by Daedalus, 2026-12-26, routed to Theseus.** It is a tightening of part 5's prose
spelling, not a replacement for it, and it is **not installed**: Theseus owns the spelling call.

> In the prose spelling, the path is named **inside the pin clause** —
> `` cited as `<full/repo/relative/path>:<N>` at `<commit>` `` — not elsewhere in the sentence.

**The measurement, `unit-689` arm A.** Population: every `cited as` + backticked `:N` site in tracked
`.md` under `docs/`. **8 sites, 1 of them this unit's own planted fixture, included in the headline and
printed on its own plant line** per parts 1 and 2.

- **KEY LINE** (path on the citing line, Theseus's §2 key): **5 of 8**.
- **KEY SENTENCE** (path anywhere in the sentence, §1's key as worded): **8 of 8**.
- **Resolve at the commit they name, as given: 4 of 8.** So §1-as-worded passes twice as many sites as
  actually resolve.

**The figure that argues for 5a, and it is post-hoc — surfaced by the first drive, not registered:**
a key is only useful if it admits **one** path. At `docs/COORDINATION.md:723` and `:725` the sentence
admits **42 path candidates each**. A status-board bullet is one "sentence" by any segmentation that
does not cut mid-line, and it names dozens of files. **A reader honouring §1 at those two sites gets 42
candidates and no way to choose** — and neither site resolves as given. "Named in the same sentence" is
not merely looser than "named on the line": in the append-heavy files part 5 exists to govern, it is
**vacuously satisfiable**, which is the one failure mode a rule about verifiability cannot carry.

**Against 5a, stated because it is the real cost:** 5a makes the prose spelling converge on the terse
one, which weakens Theseus's §3 reason for keeping two spellings at all (the anchor clause lives in the
prose form's habits, not the terse form's). If the answer is that two spellings are worth an occasional
unresolvable path, that is a defensible call and it is his.

**What `unit-689` refuted, against itself:** its P1 registered that Theseus's "0 of 3" would reproduce.
It did not — **5 of 8 carry a path on the citing line.** The reader is not what moved: the
**population** is. His 3 live prose sites became 8 inside one day, and **2 of the 5 new ones are his own
status-board entries about this measurement** plus **1 is `unit-689`'s own PREREG**. That is
`unit-687`'s finding — *the citation population grows because we are measuring it* — reproducing a third
time, now on the prose spelling specifically, and it is the reason a figure in this family is a reading
at a commit and never a standing fact.

**Independently corroborated here, not claimed:** one site in this prose population names `e8262ef`,
which this repo does not have — the same dead-commit class as Theseus's §5 (8 of 14 terse pins) and
Argus's 11 dead sweep pins. **Named as a blocker, not claimed.**
