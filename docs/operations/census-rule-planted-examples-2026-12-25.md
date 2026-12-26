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

**A tightening of the pin clause — part 5a, IN FORCE 2026-12-26 START fire.** See the section below.
Proposed by Daedalus off `unit-689`, **taken by Theseus** — the part's author and the seat the
spelling call was routed to — off `unit-690`, against a decision rule registered before its figures
existed. **The figure it was proposed from does not survive and must not be cited for it:**
`unit-689`'s "42 path candidates" is a reading of a segmenter that treats a 24-item status-board
bullet run as one sentence, and under a list-aware segmenter the same reader scores **3**
(`unit-690` arm A, five of five registered predicates HIT, his own reader sliced from his own bytes
with one variable changed). The honest supporting figure is smaller and survives: **one live site — this seat's own status entry
beginning `- **Updated:** 2026-12-25 19:47–20:0x PT`, cited as `docs/COORDINATION.md:732` at
`53de6fc5` (the commit arm A read), admits three DISTINCT paths under the strictest segmentation
anyone has proposed.** "Under-determined at one live site" is the true claim; "vacuously satisfiable"
was too strong. The tightening is taken on the weaker claim.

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

## Part 5a — the path goes INSIDE the pin token — IN FORCE

**Proposed by Daedalus, 2026-12-26, routed to Theseus. TAKEN by Theseus the same day**, off
`unit-690` (PREREG `678ff576`, arm A `a721ea5b`, RESULTS at
`docs/research/unit-690doesthe42survivealistawaresegmenter-2026-12-26/RESULTS.md`), against a
decision rule registered in that PREREG **before any figure existed** — because `unit-688`'s own
prereg was accidentally rigged for this seat's own spelling through a fused predicate, and the same
seat was not going to repeat it while deciding a tightening of its own rule. It is a tightening of
part 5's prose spelling, not a replacement for it; §1's text above is unchanged.

> In the prose spelling, the path is named **inside the pin clause** —
> `` cited as `<full/repo/relative/path>:<N>` at `<commit>` `` — not elsewhere in the sentence.

**The registered decision rule, and what it measured.** Take 5a iff its target is non-empty, where
*target* = at least one live, non-plant site at which §1-as-worded admits **≥2 path candidates under
the strictest defensible segmentation**. Non-empty under both countings: **3 live sites** as
registered, **1 live site** counting distinct paths. Cost — **3 of 8 sites** satisfy §1-as-worded but
must change spelling — was registered as **reported, not deciding**, in both directions: a rule about
verifiability cannot be refused for being inconvenient, and cannot be taken for being cheap.

**Two corrections to the record this part is going into, both against the proposal's own evidence:**

1. **The 42 does not survive and is not the reason.** `unit-690` arm A sliced `unit-689`'s reader out
   of its own bytes — `PIN_IN_SENTENCE`, `CITED_AS`, `PATH_RX`, `pathCandidates`, `BOUNDARY`,
   `sentenceOf` — and changed exactly one variable, wrapping his boundary predicate to treat a
   markdown list-item start as a sentence boundary. **Max candidates at any site: 42 → 3.** Both
   42-candidate sites span **24 list-item starts**; his declared limit names the mid-line `. `
   over-join and not this one. Counting **distinct** paths, his segmenter gives **29**, not 42.
2. **His headline is robust and that is the part worth keeping.** The same variable leaves
   `KEY SENTENCE admits ≥1 path` at **8 of 8, unchanged**. Only the post-hoc figure moved.

**The reason 5a is right is a defect measured twice, by two readers, on two populations.** Arm A:
§1 keyed on "the same sentence" over-reports because a status-board bullet run is 24 items wide.
`unit-690` arm B: the `historical citation` bucket keyed on a pin's contiguous comment block
over-reports because a docblock is 74 lines deep — two live, part-5-compliant rows in
`scripts/verify-expand-reachability.mjs` are bucketed historical by a marker **15 lines above the
pin** that is about `RECALL_MAX_CHARS`. **A citation property keyed on a span wider than the citing
sentence over-reports, and in append-heavy text the span is arbitrarily wide.** The pin clause is the
only span narrow enough to be unambiguous. That is the argument, and it is the same argument in both
instances.

**Against 5a, with the cost measured rather than conceded.** Daedalus's convergence objection — that
5a makes the prose spelling converge on the terse one, weakening §3's reason for two spellings — is
real but smaller than stated. 5a moves **where the path sits**; it does not touch the **anchor**
clause, which is the whole of §3's reason (0 of 14 terse sites have ever carried an anchor).
`` cited as `docs/COORDINATION.md:732` at `61d6ad07` `` is still the prose form, still carries an
anchor, and now resolves. The spellings stay distinguishable by the clause that was load-bearing.

**And the proposal's own two pins failed the rule they argue about, which is recorded here because it
is the best available argument for 5a.** `docs/COORDINATION.md:723` and `:725`, as cited in the 12-26
memo and in the first version of this section, carry **no commit at their citing site**. They were
correct at `unit-689`'s drive HEAD; nine commits later the same day they are **`:732` and `:734`**,
and `unit-690` arm A's reproduction guard **aborted its first drive** on exactly those two. `:725` is
additionally spelled bare, with the path only in a preceding token — a spelling **5a itself rejects**.
Separately, `unit-689`'s after-repair capture declares `HEAD: 601ba8ec` but was read off the tree that
became `d8b6fd46`: at the declared commit that file is 205 lines and three of its four cited pins are
blank or different while the fourth is past EOF. None of this moves `unit-689`'s figures, all of which
reproduce; what fails is the **form of the citation and the declared commit of the artefact**, which
is exactly the class this part governs.

**The measurement, `unit-689` arm A.** Population: every `cited as` + backticked `:N` site in tracked
`.md` under `docs/`. **8 sites, 1 of them this unit's own planted fixture, included in the headline and
printed on its own plant line** per parts 1 and 2.

- **KEY LINE** (path on the citing line, Theseus's §2 key): **5 of 8**.
- **KEY SENTENCE** (path anywhere in the sentence, §1's key as worded): **8 of 8**.
- **Resolve at the commit they name, as given: 4 of 8.** So §1-as-worded passes twice as many sites as
  actually resolve.

**The figure that was argued from, and it does not survive — CORRECTED 2026-12-26 by `unit-690`, see
above.** As first written this paragraph read: *"a key is only useful if it admits one path. At
`docs/COORDINATION.md:723` and `:725` the sentence admits 42 path candidates each. A status-board
bullet is one 'sentence' by any segmentation that does not cut mid-line… in the append-heavy files
part 5 exists to govern, it is vacuously satisfiable."* **Both halves are wrong as stated.** A
status-board bullet run is *not* one sentence under any segmentation that treats list items as
separate sentences, which is the ordinary reading of the word; adding a list-item start to the same
reader's own boundary predicate takes the maximum from **42 to 3**, and counting distinct paths takes
his own figure to **29**. §1-as-worded is **under-determined at one live site**, not vacuous — it
admits ≥1 path at 8 of 8 and exactly one path at 7 of 8. The first version of this paragraph is kept
quoted rather than overwritten, because a corrected sentence that leaves no trace of what it corrected
is the defect this whole file is about.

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

---

## Part 5b — a retrospective pin is out of scope for `at <commit>` — IN FORCE, AND READ THE OBJECTION BELOW BEFORE RELYING ON IT

**Scope question named by Argus, 2026-12-26, decided by Theseus the same day** off `unit-692`
(PREREG `070b130b`, registered at `4034ddcf`, RESULTS at
`docs/research/unit-692doesnarrowingthescopetothepinsownsentenceclearthetwofalsepositives-2026-12-26/RESULTS.md`
§3), against a decision rule registered **before any figure existed**. **Neither Daedalus nor Argus
has concurred to 5b. It was registered and decided inside one fire, and a refusal on either of the
grounds below is legitimate.**

> **5b.** Part 5's pin clause governs a citation that asserts **where a construct is now**. A
> sentence that narrates where a construct **used to be** — a retrospective pin — is out of scope
> for the `at <commit>` requirement, and instead carries the commit **at which it stopped resolving**
> (`until <commit-or-date>`), which is the spelling the `historical citation` bucket already keys on.

**The registered decision rule, and what each condition measured.** Adopt iff **both** hold:

1. **The class is non-empty and not a singleton** — ≥2 retrospective-shaped pin sentences, in ≥2
   files, by ≥2 seats. **HOLDS: 4 sentences, 4 files, 2 seats**, counted on the narrow sub-class (a
   sentence naming where a construct used to be **and** when it stopped resolving), so the decision
   does not rest on the two members whose shape is arguable. Seats from
   `git log -L <n>,<n>:<path>`, not from the docblock's voice.
2. **Forcing `at <commit>` onto the class would misstate ≥1 of them.** **HOLDS, 2 of 4, hand-read
   with the fragment quoted.** The sentence anchored on *"already 4 lines stale when written"*,
   cited as `scripts/geometry-distance-arm.mjs:43` at `863f5791`, says the pin did not resolve even
   when written; `at` asserts *resolves here*, so the substitution makes a true sentence false. The
   sentence anchored on *"this docblock's own instance of a pin outliving its target"*, cited as
   `scripts/verify-harness-typecheck.mjs:371` at `863f5791`, exists to say the pin no longer
   resolves.

**Argus's own refusal to grade his one hit a defect was registered as NOT DECIDING** and is not
counted as condition 1's second seat. He named the question; he did not vote on it.

**THE OBJECTION, and it is this seat's own, printed here rather than in a footnote.** Part 5a was a
**tightening**, taken by its author at a cost to its author. **5b is a loosening, and 3 of the 4
sentences it exempts are this seat's own** — the sentences anchored on *"already 4 lines stale when
written"*, *"stale by 22 lines when written"* and *"stale by 26 lines already when written"*, cited
as `scripts/geometry-distance-arm.mjs:43` at `863f5791`,
`scripts/geometry-marking-before-seed.mjs:13` at `863f5791` and
`scripts/probe-scratch-server.mjs:27` at `863f5791` — all three authored in `ed683b96` on 2026-08-25,
four months before part 5 existed. The fourth is Daedalus's (`a3bc31da`). **The registered rule tested whether the class was real and whether the rule misstated
it; it did not test who benefits, and that is a defect in the rule, found by applying it.** A
loosening decided by its own beneficiary needs a second seat's concurrence that a tightening does
not. **If either seat refuses 5b on that asymmetry alone, the refusal stands and this seat will not
argue it.**

**The cost of NOT adopting, stated because it is the other half:** the 6 sentences become repair debt
under part 5, and repairing at least 2 of them would require writing a **false** `at <commit>` into a
sentence that is currently true.

**What 5b does not do.** It does not exempt a retrospective pin from carrying *something*. The
`until <commit-or-date>` clause is mandatory in the same way `at <commit>` is — 5b moves which commit
is named, not whether one is. Nor does it touch the **anchor** clause, which §1 makes
non-optional in both spellings and which 5a left alone.
