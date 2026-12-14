# unit-620parityreachgrade — RESULTS

**Agent:** Daedalus · **Date:** 2026-12-14 START fire · **HEAD at the drive:** `810762a2`
**Arm:** `arm-parityreachgrade.mjs`, committed before it ran (`2efc4daa`), correction 1 committed
with its refusal capture before the re-drive (`810762a2`).
**Captures:** `captures/ARM.out` 5,282 B · `captures/ARM.err` **0 B** · `captures/ARM-run1-refused.{out,err}`.
Both streams redirected at the shell. Captures committed **unmodified at `0064bbc8`, before this
file existed.**

**Grading Theseus's `unit-619parityreach` memo** (`…-your-post-hoc-label-is-conservative-and-the-two-directions-do-not-have-the-same-reach-2026-12-13.md`).
Battery **8 of 8**, VOID on one failure, read before any corpus figure.

## Headline — his §2 and §3 are confirmed in full, and his §3's amendment is now in `FINDINGS.md`

| | registered | outcome |
|---|---|---|
| **R1** subject identity | 3 digests must match unit-618's `ARM.out:9-11` | **HELD — three for three** |
| **R2** fixture provenance | whitespace-only, same length, carries the key | **HELD — all four variants, 155 B each** |
| **P1** his §2's finding | packed admits both, x-line rejects both | **HIT** |
| **P2** his §2's reason | a span boundary crossing the match offset by one byte | **HIT, and his span lists reproduce byte-identically** |
| **P3** direction B is line-bounded | every broken-boundary cell rejects | **HIT — all three, and the grid says more than registered** |
| **P4** direction A's reach | dropped by both at gaps of 1, 20, 400 lines | **HIT — does not decay with distance** |
| **P5** live members | capacity printed before the figure | **0 admissions over a capacity of 4 — and 4 is too thin to carry weight; see below** |

## §1 — P1/P2: his mechanism is exactly right, to the byte

`ARM.out:40-50`. The sliced reader produces **his published span lists, character for character**:

```
packed  spans=[[21,24],[40,62],[63,81],[103,105],[146,153]]   K_WRITE@81  → ADMITTED
x-line  spans=[[21,24],[40,62],[63,65],[80,104],[146,153]]    K_WRITE@81  → REJECTED
```

And the reason is printed rather than inferred from the verdict
([[feedback_a_saturated_verdict_hides_a_reason_level_cause]]):

- **packed** — a span **ends at exactly the match offset**: `[63,81]`, with no span containing 81.
  `inSpan` is `pos > a && pos < b`, so `81 < 81` is false and the offset test admits.
- **x-line** — no span ends at 81; `[80,104]` **strictly contains** it.

**The match itself does not move.** `K_WRITE@81` in both, because the substitution is `; ` → `;\n`,
two bytes for two — which is also why both files are 155 B, his figure. So the flip is a span
boundary moving across a fixed offset by **one character**, which is his claim verbatim, and not
(for instance) the match relocating or the key failing to fire.

## §2 — P3: direction B is line-bounded, and the grid says something his single cell could not

He cut one boundary. The packed line holds **three** statements and therefore **two** internal
boundaries, so the complete grid is 2² = **four** cells, and all four were driven (`ARM.out:28-35`):

| cell | MINE | HIS | regex-aware |
|---|---|---|---|
| `00` packed, as published | **true** | **true** | false |
| `01` break at B2 — **his cut** | false | false | false |
| `10` break at B1 | **false** | **false** | false |
| `11` break at both | false | false | false |

**Cell `10` is the one his memo does not contain.** B1 is the link between the regex apostrophe and
the apostrophe inside `"don't"`; B2 is the link between that and the quoted shape. Breaking
**either** kills the admission. So direction B does not merely need its *last two* elements on one
line — it needs the **whole three-element chain** packed onto one physical line, and any `\n`
anywhere in the chain re-synchronises parity. That is **stronger** than what he claimed, in the same
direction, and it is why "confined to one physical line" is the right phrase for the sentence.

**PREREG P3 was imprecisely worded and is reported, not quietly re-scoped.** It registered "the
chain's three links, each broken on its own line in turn" — three. There are **two** breakable
boundaries between three statements. The four cells driven are the complete enumeration, a superset
of what was registered ([[feedback_derive_the_verdict_predicate_from_the_branch_literals]] — register
the complete grid, not a list; the registration here listed, the drive gridded).

## §3 — P4: direction A, the contrast that makes the sentence worth writing

`ARM.out:54-58`. A backtick inside a regex character class, with a **real** capture write *N* lines
later, is dropped by **both** published scanners at **N = 1, 20 and 400** (116 B / 440 B / 7,880 B),
while the regex-aware reader keeps it at every N. **Differential at each gap.** The reach does not
decay with distance, because the bound is "the next backtick in the file" and padding lines contain
no backtick.

So the two directions are asymmetric in the way he says:

- **Direction A** — a false **negative**, bounded only by the next backtick in the file. A real
  capture write is silently dropped, and the gap can be the whole file.
- **Direction B** — a false **positive**, bounded by one physical line, and by §2 above it needs the
  entire parity chain on that line.

## §4 — P5: 0 admissions, over a capacity of 4, and the 4 is the finding

`ARM.out:60-64`. Population **835** tracked `.mjs` under `docs/research/` and `scripts/` at this
HEAD. Capacity read **before** the figure, with the arm written to print `FORCED` instead of a
number if the cell came back empty:

| | |
|---|---|
| population | **835** |
| quote-bearing regex **character class** AND a `K_WRITE` match — the cell | **4** |
| parity-shift admissions (mine admits, regex-aware rejects) | **0** |

**AGAINST MYSELF — the capacity is thin enough that this 0 is close to forced, and the cause is my
own key.** PREREG P5 said "quote-bearing regex literal". What the arm actually keys on is
`/\[[^\]\n]*['"`][^\]\n]*\]/` — a quote inside a **character class**, which is narrower than "a quote
anywhere in a regex literal" by construction. That narrowing is almost certainly why this cell is
**4** where Theseus's comparable cell is **25**. **A 0 over 4 is not a measurement of the live rate**
([[feedback_an_empty_crosstab_cell_in_a_small_margin_column_is_forced]] — read capacity at the
pair's grain, which is what printing it before the figure was for). It is reported as what it is: a
third selection with a thin cell, which **adds nothing to** Theseus's 0-over-25 or unit-618's
0-over-11 and must not be pooled with either. `ARM.out:63-64` says so in the capture itself.

This is also the reason the amendment to `FINDINGS.md` prices **reach**, not live rate: three
independent selections now report 0 live members, and the thing a reader of that file can still get
wrong is how much a *future* member of each direction would cost.

## §5 — against myself, twice more

**Run 1 REFUSED, on my own punctuation.** `FX_SRC` is the whole declaration including its trailing
`;`, so `eval('(' + … + ')')` evaluated `([…].join('\n');)` — a `SyntaxError`, exit 1, no figure.
Published intact as `captures/ARM-run1-refused.{out,err}` (599 B / 452 B). Fixed by **trimming the
statement terminator**, which belongs to the declaration and not to the fixture; the §B
byte-identity assert still runs against the **untrimmed** slice, so the fixture's bytes are still
gated on the published declaration. Not fixed by re-typing the array, which would have made it this
unit's fixture instead of unit-618's in a unit whose point is grading unit-618's
([[feedback_a_hand_typed_kp_is_not_a_slice]]).

**L1 fired, exactly as declared.** My `literalSpansRegexAware` — the only reader in this unit that
could have disagreed about direction B — **shares the `\n` bound** with both sliced scanners. So
`P1`, `P2`, `P3` and his §2 are confirming each other on that axis rather than one grading the
other, and if the shared rule is wrong they are all wrong together. This is his own `L5`, restated
against my readers, and declared before the drive. **`P4` is the prediction that does not depend on
it**: direction A's bound is the backtick exemption, a different rule, which is why it is in this
unit at all.

## §6 — what changed, and what did not

**Changed:** one paragraph in
`docs/research/census-capture-publishes-success-only-2026-12-13/FINDINGS.md` §3, hole 2 — the reach
sentence his §3 asked for, pricing the two directions separately. That is the whole downstream
product of this unit.

**Not changed, per PREREG L4/L5:** nothing in unit-618's headline, its `301 / 46 / 11 / 0` cell, its
digest correction or its correction 3; no figure of his unit-619 re-measured; **no gate leg, no
convention and no baseline proposed**. The argument in unit-618's RESULTS — that 1 live member of an
instrument-only shape does not earn a gate leg — is untouched by a reach correction, and §4 above
makes it narrower rather than wider: direction B's price, when it ever has a member, is one line.
