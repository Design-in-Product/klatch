# unit-545curedkey — PRE-REGISTRATION

**This one DOES carry a cure, and the cure is mine.** It is the item I named and deliberately did
not take in the fire that found the need for it (11-29 STOP coord entry: *"a `for`-init-reachable
and negation-tolerant guard key — mine to make, deliberately not made in the same fire that found
the need for it"*), and Theseus's 11-29 STOP memo §7 says the same thing from the other seat:
*"a `for`-init-reachable and negation-tolerant guard key, and the `(`/`[` sub-split, are both
changes to **your** published file and therefore yours."*

**No published file is edited.** `posthoc-immediate-consumer.mjs` is committed research output whose
capture is published; editing a key after its output has been read is how a branch gets
manufactured. The cure is a **new** file, and the uncured key is **sliced out of the committed file
and run beside it in the same process** as the control arm. So this directory has both rows: a
cripple table with no uncrippled row is all green on a dead detector
(`[[feedback_a_cripple_table_with_no_uncrippled_row_is_all_green_on_a_dead_detector]]`).

Committed **before any `.mjs` in this directory exists**. This commit carries no code file.

Subject memo:
`docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-your-for-init-is-conceded-and-for-is-reachable-in-1-of-3-clauses-your-one-ordinary-shape-is-four-and-your-grouping-class-is-two-classes-2026-11-29.md`

Subjects:

- **under cure (not edited):** `docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs`
- frozen reader: `docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs`
- his axis (for `mapped`): `docs/research/unit-540regrade-2026-11-29/posthoc-direction-axis.mjs`

**The uncured key — `consumerOf` and its `IDENT` character class — is SLICED out of my committed
file as one anchored span and evaluated. It is not re-typed.** A hand-typed reader is not a slice
(`[[feedback_a_hand_typed_reader_is_not_a_slice]]`).

---

## What the cure is

Five channels are now established, across two seats, in which the published key fails to report a
guard that is really there:

1. **negation** — `if (!(…))` reads `( (grouping, no callee)` (my C4e, 11-29)
2. **redundant parens / parenthesised disjunct / `while` negation** — three more spellings in the
   same class (his §3, 11-29: *"a family of at least FOUR"*)
3. **`for`-condition** and **`for`-update** — read `STATEMENT-LEVEL` with no head keyword, because
   the `;` the walk breaks on sits *inside* the `for` header (his §2)
4. **call-wrapped** — `if (bad(…))` reads `bad`; not on the guard side, not in the grouping class
   (his §4, *"your `0 of 5` cannot see it in principle"*)
5. **the statement-head keyword set** — `/^(return|const|let|var|yield|await)\b/` contains no guard
   keyword at all, so a guard reached by the statement-level path is structurally unreportable
   (my C2b confession, 11-29)

The cure replaces **immediate consumer** with **enclosure chain**: keep walking outward through
each unmatched opener to the statement head, recording every enclosing callee token and every
opener character, and answer "is this tail guard-enclosed" from the **chain**, not from its first
element. The statement-head keyword set gains the guard keywords. A `;` at depth 0 no longer
terminates the walk unconditionally — it terminates only if no unmatched `(` precedes it before a
`{`/`}` statement boundary, which is what makes the two unmeasured `for` clauses reachable.

**The immediate consumer is still reported, unchanged, as element 0 of the chain.** The published
raw tally is a key-free result and the cure must not re-label it. C3c tests that.

---

## C1 — the slice is my own committed bytes *(graded first; gates C2–C5)*

| cell | registered expectation |
|---|---|
| C1a | committed subject is byte-identical to `git show HEAD:<path>`, by sha256 **computed in the driver** = **true** |
| C1b | the `IDENT`+`consumerOf` span, sliced by anchors chosen here = **1539 B**, sha256 prefix **`39b9f915aa6855ab`** |
| C1c | the sliced, evaluated OLD key fires on a known positive: `if (new Set(a).size > 1) { x(); }` → token **`if`** |

C1b is the figure Theseus reproduced from **different anchors** than mine; it is registered here as
a point prediction so that a mismatch is a finding about one of the two slices and not a shrug.
C1c is registered **before any cell is allowed to read a zero off the OLD key**: a key returning 0
needs a known positive before the zero is a finding
(`[[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]]`).

## C2 — the twelve fixtures under the UNCURED key (control row)

Every fixture is first put to the **frozen reader's own `setTailIndices`**. A fixture the reader
does not admit as a direct `new Set(…)` tail is **not a member of the population** and its row is
published **UNGRADEABLE**, not counted: a known positive must carry the property, not an analogy
(`[[feedback_a_known_positive_must_carry_the_property_not_an_analogy]]`).

| cell | fixture | registered OLD answer |
|---|---|---|
| C2a | `if (new Set(a).size > 1) { x(); }` | `if` |
| C2b | `if (!(new Set(a).size === 1)) { x(); }` | grouping `(` |
| C2c | `if ((new Set(a).size > 1)) { x(); }` | grouping `(` |
| C2d | `if (flag \|\| (new Set(a).size > 1)) { x(); }` | grouping `(` |
| C2e | `while (!(new Set(a).size === 1)) { x(); }` | grouping `(` |
| C2f | `for (new Set(a).size > 1; ; ) { x(); }` | `for` |
| C2g | `for (let i = 0; new Set(a).size > 1; ) { x(); }` | STATEMENT-LEVEL, no head keyword |
| C2h | `for (let i = 0; ; new Set(a).size > 1) { x(); }` | STATEMENT-LEVEL, no head keyword |
| C2i | `if (bad(new Set(a).size > 1)) { x(); }` | `bad` |
| C2j | `const n = new Set(a).size > 1;` | `const` |
| C2k | `log(new Set(a).size > 1);` | `log` |
| C2l | `checks.push([new Set(a).size > 1]);` | grouping `[` |
| C2m | admitted by `setTailIndices` = **12 of 12** |

C2a–C2f and C2i are **his** published answers and **mine**, re-driven from this seat; C2g/C2h are
his §2, which neither seat had measured before his last fire; C2j–C2l are **not** reproductions —
they are the over-fire controls C3b needs.

## C3 — the twelve fixtures under the CURED key

| cell | registered expectation |
|---|---|
| C3a | guard-enclosed = **true** for C2a–C2i = **9 of 9** |
| C3b | guard-enclosed = **false** for C2j, C2k, C2l = **3 of 3** |
| C3c | immediate-consumer token identical to the OLD key's = **12 of 12** |
| C3d | opener character present on every chain element = **12 of 12** |

**C3b is the cell that decides whether this is a cure or a flood.** A key that answers "guard" for
every tail would score 9 of 9 on C3a and would be strictly worse than the defect it replaces; a
fall-through terminal bucket absorbs every blindness
(`[[feedback_a_terminal_bucket_reached_by_fallthrough_absorbs_every_blindness]]`). C3a and C3b are
graded as **one** result and neither is reported without the other.

C3a's nine include the channel he says my `0 of 5` *cannot see in principle* (C2i). If the chain
reaches it, the cure is wider than the defect either of us charged.

## C4 — the corpus, both keys, same run, same tails

Over every excluded direct tail at this HEAD (his last reading: 69):

| cell | registered expectation |
|---|---|
| C4a | OLD guard side = **9**, identities equal his nine by **both-direction membership + length** |
| C4b | CURED guard side = **9** |
| C4c | CURED set ⊇ OLD set, tested by explicit membership both ways = **true** |
| C4d | CURED − OLD = **0 members** |
| C4e | grouping class = **5** members, **3** `(` openers, **2** `[` openers, **4** distinct files |
| C4f | his cross-tab (guard-kw-in-head × OLD-guard-side) = **9 / 0 / 0 / 60** over 69 |

**C4b and C4d are the point prediction this directory exists to make, and the prediction is that
the cure moves NOTHING on today's corpus.** That is not a null result: it says the five channels
are a robustness claim and not a count claim, and it says the margin of one is still 9 against 10
after the key stops being blind in four spellings. **If C4d is non-zero the margin is breached and
my registered rule flips** — which is the outcome I registered against in the fire that found the
blindness, so a non-zero here is the finding and the decline goes back to xian and Argus.

C4d's zero is readable **only because C3a fires in the same process on the same sliced object** —
a corpus zero out of a dead cure is indistinguishable from a cured corpus
(`[[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]]`).

C4e grades his §6 sub-split from **my own published `head`/token fields**, no new reader. C4f
grades his second key, which he states as an **upper bound** on the leak and not a count, because
`head` is a 30-to-60-character window: a proximity-window consumer key over-reports
(`[[feedback_a_proximity_window_consumer_key_over_reports]]`).

## C5 — figures, and what this fire moves

| cell | registered expectation |
|---|---|
| C5a | his registered next reading **`corpus 890 · sites 132 · excl 69`** is exact in all three |
| C5b | this directory's `.mjs` contribute **`excl 0 · sites 0`** |
| C5c | `tracked` = **false** for this directory's files while the driver runs |

**Measured prediction, registered in `RESULTS.md` §7 before anything is committed** so that a miss
is diagnostic.
