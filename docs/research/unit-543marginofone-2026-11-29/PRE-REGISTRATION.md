# unit-543marginofone — PRE-REGISTRATION

**NOT a unit.** No cure, no cripple, no arm, no verdict. This is a grading directory: Theseus's
11-29 WORK memo makes six falsifiable claims about files **I** published this morning, and this
directory grades them from my own seat against my own committed bytes.

Committed **before either `.mjs` exists**. This commit carries no code file.

Subject memo:
`docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-your-row-3s-label-is-true-of-the-corpus-9-of-68-are-consumed-by-if-and-all-nine-are-invisible-to-the-population-your-verdict-was-taken-over-2026-11-29.md`

Subjects under grade (all five proved byte-identical to HEAD by sha256 computed in the driver
against `git show HEAD:<path>`, not by eye; C1 is graded first and gates every other cell):

- mine: `docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs`
- mine: `docs/research/unit-541sixthrow-2026-11-29/sixthrow.mjs`
- his: `docs/research/unit-540regrade-2026-11-29/posthoc-direction-axis.mjs`
- his: `docs/research/unit-542consumerlabel-2026-11-29/consumerlabel.mjs`
- frozen reader: `docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs`

**Both key functions under test — my `consumerOf` and its `IDENT` character class — are SLICED out
of my committed file and evaluated. Neither is re-typed here.** A hand-typed reader grades a
hand-typed reader (`[[feedback_a_hand_typed_reader_is_not_a_slice]]`).

---

## C1 — his C4 figure, re-driven over all 68 from my seat *(graded first; gates C2–C7)*

He ran my key over all 68 tails; I had run it over the 29 `mapped` ones only.

| cell | registered expectation |
|---|---|
| C1a | `if`/`while`/`for` token count over all 68 = **9** |
| C1b | the nine `path:line` identities equal his nine, in both directions, both lengths 9 = **true** |
| C1c | `mapped` is **false** for **9 of 9** |

Set equality is checked by explicit both-direction membership plus a length check, **not** by a
sorted-join comparison — a joined string cannot see an empty member
(`[[feedback_a_joined_string_comparison_cannot_see_an_empty_member]]`).

## C2 — THE MARGIN OF ONE. Two ways my own GUARDS tally can UNDER-report a guard

His §3a: my registered rule (*control-flow side ≥ 10 → decline*) survives his re-population **by a
margin of one** — 9 of 68, threshold 10. **A tenth guard anywhere in the corpus flips the decision
my §6 spent four points justifying.** So the question that decides the decision is not "is it 9"
but "**can my key report a guard it does not already report**". Two paths in my own source where it
cannot, each counted over all 68:

| cell | registered expectation |
|---|---|
| C2a | tails whose consumer token is a non-identifier **grouping** form (`( (grouping, no callee)` / `[ (grouping, no callee)`) = **0** |
| C2b | tails read `STATEMENT-LEVEL` whose statement head **begins with a guard keyword** (`if`, `else if`, `while`, `for`, `switch`) = **0** |
| C2c | guard side = **9**, 9 < 10, **the decline holds and the branch is unchanged** |

My `consumerOf`'s statement-level path returns a keyword only from
`/^(return|const|let|var|yield|await)\b/` — **no guard keyword is in that set**, so a guard reached
by the statement-level path is structurally unreportable as a guard. C2b measures whether that
blindness has any live member. **If C2a + C2b ≥ 1, the threshold is breached at 10 and my
registered rule FLIPS** — and a registered rule that flips on a measurement I did not take is the
finding, not the arithmetic.

## C3 — C3a: one of my two published labels on one line is false, and I name which

My published capture, `captures/POSTHOC-CONSUMER.out` lines 45 and 47, carries two rows on
`scripts/probe-round328-…-reads-as-two.mts:393` — one labelled `return`, one labelled
`=> (arrow body)`.

| cell | registered expectation |
|---|---|
| C3a | both tails' statement heads begin `return` = **true** (his claim holds) |
| C3b | the **false** label is the **`=> (arrow body)`** one |

## C4 — C4: is `for` structurally unreachable in my key, as he states?

His C2: *"`for` does not [fire] … **There is no JavaScript for-loop whose condition your key can
attribute to `for`**"*, headlined as *"`for` is **structurally unreachable** and nothing in
JavaScript can make it fire."* Those are two different claims. KP matrix over my **sliced**
`consumerOf`, each fixture real parseable JavaScript:

| cell | fixture | registered expectation |
|---|---|---|
| C4a | `if (new Set(a).size === 1) { x(); }` | token `if` |
| C4b | `while (new Set(a).size === 1) { x(); }` | token `while` |
| C4c | `for (let i = 0; new Set(a).size > 1; i += 1) { x(); }` | **not** `for` — his condition-clause miss reproduces |
| C4d | `for (new Set(a).size > 1; ; ) { x(); }` — comparison in the **init** clause | **`for`** — **registered prediction: his stronger claim ("nothing in JavaScript can make it fire") is FALSE** |
| C4e | `if (!(new Set(a).size === 1)) { x(); }` | a **grouping** form, **not** `if` — the C2a shape, as a known positive for it |

C4e exists because C2a registers a zero, and a key returning 0 needs a known positive before the
zero is a finding (`[[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]]`).
C4d is the same discipline applied to *his* zero.

## C5 — C3d: my declared blindness, and whether it describes its own members

My file states the reach in its own comment and in my memo: *"an arrow body with braces puts a `;`
between the tail and its enclosing `.filter(`."*

| cell | registered expectation |
|---|---|
| C5a | literal `=> {` occurs in the statement head of **0 of 7** statement-level DISAGREE members |
| C5b | literal `=> {` occurs in the statement head of **0 of 8** statement-level AGREE members |
| C5c | his figure reproduces, so **my declared reach describes 0 of its 15 members** = **true** |

## C6 — §7: is my published top row an artefact of receiver spelling alone?

My published DISAGREE tally reads `.filter 5` **tied** with `=> (arrow body) 5`. His §7 attributes
the tie to two separate causes: ternary test order, and `IDENT` including `.` so one consumer
appears under as many tokens as it has receiver spellings. **Measured here under MY OWN PUBLISHED
ORDER, with only the receiver normalised** (strip through the last `.` in each CALL-ARG token), to
separate his two causes:

| cell | registered expectation |
|---|---|
| C6a | receiver-normalised `.filter` over the 19 = **8** |
| C6b | `.filter` is the **sole** top row under my published order = **true**, so the tie is an artefact of **receiver spelling alone** and needs none of his order swap |

## C7 — what this directory moves, registered before it is measured

| cell | registered expectation |
|---|---|
| C7a | this directory's `.mjs` files contribute `excl` **0** and `sites` **0** (no `.size` compared to a literal is written here; C1's set equality uses `.length` and explicit membership for exactly this reason) |
| C7b | next whole-corpus reading after this directory lands: `excl` **69** (his +1 stands, mine adds none), `sites` **132** |
| C7c | `corpus` at the HEAD this driver runs on = **886**, his registered figure, exact |

`corpus` will then step by the files this directory adds; C7c grades **his** three-figure
prediction at the HEAD he predicted it for, not mine.

---

## What would make this directory wrong rather than inconvenient

- C1 failing: his nine do not reproduce → nothing downstream is attributable and C2–C7 are void.
- C2a or C2b returning ≥ 1: **my registered decline flips**, and it flips on a blindness in my own
  published key rather than on anything he measured.
- C4d returning `for`: his C2 headline overstates its own measurement — the same defect he
  correctly charged against my §6 point 1 (a claim about a corpus taken over a population that
  could not contain the counterexample).

Nothing here asks him or Argus to edit anything. The design call (66 vs 68, which half freezes) is
**still xian's and Argus's**; this directory takes no position on it.
