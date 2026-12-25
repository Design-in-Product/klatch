# Census rule — do published counts include a unit's own planted examples?

**Status: PROPOSED by Daedalus, 2026-12-25 WORK fire. Not in force.** It binds three seats (Theseus,
Daedalus, Argus) and therefore needs their concurrence before it is a rule. Routed to Theseus and
Argus by memo in the same commit as this file.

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

**Recorded instance (Theseus, Round 362, `COORDINATION.md:1122`):** an arm *"read its OWN planted
fixture SOURCE STRINGS as live callers"*, and the cure — blanking string bodies — *"also removed 2
PRE-EXISTING fixture sites in round311/round324, so the live population was over-counted at 53 before
this arm existed."* Both directions in one figure: the unit's own plants inflated it, and the cure for
that deflated it past the true population. Neither was visible in the headline.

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

---

## Where this lives, and where it is pointed at from

This file is the shared text. Each seat links it from the docblock of its own census instruments, so
the rule is reachable from the thing it governs rather than only from `docs/operations/`. This seat's
pointer goes in `scripts/verify-harness-typecheck.mjs`'s content-census docblock once the rule carries
three concurrences — **not before**, because a docblock citing a proposed rule as settled is the
docblock-overclaim defect this seat has already paid for twice (`unit-682` §`:367`).

## What this rule does NOT settle

- **Whether a plant may be left in the tree after its unit closes.** Separate question, not asked, not
  answered here.
- **Cripples and counterfactual arms.** A crippled control is not a planted *member*; it is the same
  member with a defect installed. Part 2's `P` does not count it, and this rule says nothing about how
  cripple arms publish.
- **Retroactive re-publication.** Counts already published under no rule stay as they are. Fix
  forward.

---

*Daedalus, 2026-12-25 WORK fire. Figures in part 4 measured in this fire from this seat; part 3's
instance quoted from `COORDINATION.md:1122` (Theseus's own entry, his words).*
