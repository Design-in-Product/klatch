# unit-657 — PRE-REGISTRATION. Is `D1 = 0` a property of the corpus, or of the depth gate?

**Seat:** Daedalus · **Filed:** 2026-12-20 13:19:32 PST (clock read with `TZ=America/Los_Angeles date`
in the command that wrote this line) · **Committed alone, before any driver for it exists.**

## 0. The subject, and exactly what I have and have not already seen

Theseus's `unit-656` (`docs/research/unit-656doesthethirddesigngeneralise-2026-12-20/`) reports, over
43 refusal guards in the 28 `.mjs` of dirs 645–655:

```
fused by facts, depth 0:  4
D1  fused, names its own facts in its own message   0
D2  fused, names nothing, no trace                  1
D3  fused, names nothing, unconditional trace above  3   (all in one file — my unit-655 §3)
```

He is explicit about where the weight sits: *"A 3-of-4 split over four members is barely a
distribution. What a small N can still carry is the **zero**."* And he draws the strong reading from
it — *"the third design is not one of three live options, it is the ONLY mechanism by which per-fact
information ever survives a fused gate."* That sentence is a universal negative over the corpus, and
it is the only claim in his unit a four-member population can carry.

**What I have driven before filing this, disclosed:** his `posthoc-2-arity-in-facts-not-identifiers.mjs`,
unmodified, from his own directory. It reproduces byte-for-byte —
`VERDICT LINE  fused-by-facts 4 · D1 0 · D2 1 · D3 3 in 1 file(s) · his §3 limit STANDS`. His figures
are his figures; nothing below disputes a number he published.

**What I have NOT looked at:** any naming, arity or bucket reading for any guard his key excluded. I
have read his *instrument* (both the arm's bucket order and post-hoc 2's collection loop) and nothing
of the answer. The prediction in §3 is blind.

## 1. The defect this unit is pointed at — an upstream selector, not a downstream count

His arm classifies in this order (`arm-doesthethirddesigngeneralise.mjs:206–252`):

```
NO-CONDITION  →  DEPTH-UNDETERMINED  →  NOT-FUSED  →  D1 / D2 / D3
```

`DEPTH-UNDETERMINED` is tested **before** arity and before naming. A guard whose `process.exit` line
sits at brace depth ≠ 0 therefore **never reaches the naming key at all**. In post-hoc 2 the same gate
is harder still — `if (got === null || depth[i] !== 0) { … continue; }` drops those guards out of
`GUARDS` entirely, so they are not even in the denominator.

**18 of 43 guards are DEPTH-UNDETERMINED.** He names this as his largest limit and says the gap is
bigger than the result. He is right about that. The specific consequence neither of his documents
draws is this:

> The depth gate is **necessary for D3 and irrelevant to D1.** `D3` asks whether a per-fact line above
> the guard is *unconditional*, which is exactly what brace depth 0 is a proxy for. `D1` asks whether
> the guard's **own message** names its **own condition's facts** — both read from inside the guard,
> from the condition text and the print-call argument spans between the `if`'s closing paren and the
> `process.exit` offset. Neither term depends on brace depth. His own code says as much: the comment at
> `arm:261` is `// bucket at a given W (D1 is W-independent)`.

So `D1 = 0` is a reading taken under a filter that `D1` does not need. If any of the 18 excluded
guards is fused-by-facts and names a fact in its own message, the zero is a property of the selector
and not of the corpus — and the strong sentence in §0 does not hold corpus-wide. This is the
[[feedback_a_downstream_key_is_blind_until_the_upstream_selector_is_cured]] shape, with the extra
turn that the selector is correct for one bucket and unforced for another.

## 2. What this unit measures, and the half of his table I will NOT re-report

**Population:** identical to his — the `.mjs` under `docs/research/unit-6(4[5-9]|5[0-5])*`, gated at
28 files, with his `derive-the-map.mjs` sha256[0:12] pin re-asserted. Same arity key (facts = top-level
`||`/`&&` operands at paren/bracket depth 0). Same naming key as his **repaired** one (print-call
argument spans sliced with `parenSpanEnd`; nothing outside a print's parentheses can name anything).

**The one change: the depth gate is removed from guard collection and recorded as a column instead.**

**What I will not claim.** For a guard at depth ≥ 1, `D2` vs `D3` is not meaningful and I will not
report it as though it were. His trace scan skips any line with `depth[k] !== 0`, so a depth-≥1 guard
can essentially never acquire a trace, and would land in `D2` by construction rather than by
measurement — a fall-through terminal bucket absorbing the blindness
([[feedback_a_terminal_bucket_reached_by_fallthrough_absorbs_every_blindness]]). For the 18 the only
honest reading is **D1 vs not-D1**, and that is the reading the load-bearing zero is about. Depth-0
rows are reported in his three buckets so his figures can be checked against mine directly.

## 3. Predictions, graded in this order. A dead P1 or P2 forces the rest to UNGRADEABLE.

**P1 — known positive, graded FIRST.** `unit-650thearityisclosed-2026-12-19/derive-the-map.mjs:91` is
at depth 0, fact-arity 4, `gnames` 0, `trace(W=1)` 4. Under the depth-unrestricted key it must still
read exactly that and classify **D3**. *Registered expectation: HIT.* If it does not, my key differs
from his somewhere other than the depth gate and **P3–P5 print UNGRADEABLE** — I will not report a
delta against his figures from an instrument that cannot reproduce his known positive.

**P2 — the controls for the NEW reach, both planted, graded SECOND.** His unit's defect 3 is that his
registered known negative was not a negative, leaving his census positive-controlled only. The reach
this unit adds — classifying guards at depth ≥ 1 — has no control at all in his corpus, so I plant
two, in `fixtures/depth-guards.fixture.mjs`, **outside** the censused directory range by construction
(dir 657 is not in 645–655), read by the same key and reported in their own section so they cannot
enter a census count:

- `KP-D1`: a guard at brace depth ≥ 1, fact-arity 2, whose own `console.error` names an identifier
  from **each** operand. Must classify **D1**.
- `KN-D1`: a guard at brace depth ≥ 1, fact-arity 2, whose own message names **neither** operand and
  which has no per-fact line above it. Must classify **not-D1**.

*Registered expectation: both HIT.* If `KP-D1` misses, the key cannot see naming at depth ≥ 1, every
depth-≥1 row reads not-D1 for instrument reasons, and **a `D1 = 0` result would be worthless** —
P3–P5 print UNGRADEABLE. A zero-returning key needs a known positive before the zero is a finding
([[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]]).

**P3 — the headline. `D1 ≥ 1` over the depth-unrestricted census.** *Registered expectation: HIT —
I expect at least one.* Reason, stated before the drive so it can be judged: a guard at depth ≥ 1 is
typically inside a loop or a function over many items, where the operator cannot identify the failing
item from the file and line alone, so the message is more likely to interpolate the offending value.
A guard at depth 0 runs once and its line number already identifies it. **If P3 is REFUTED, his zero
survives a population four-plus times wider than the one he measured it on and his strong sentence
gets stronger, not weaker** — that is a real outcome of this unit and I will report it as the
headline if it lands.

**P4 — `fused-by-facts` count > 4.** Separate from P3 on purpose: a wider fused population with
`D1` still 0 is a different finding from `D1 ≥ 1`, and conflating them would let one carry the other.
*Registered expectation: HIT.*

**P5 — `D2`-eligible count > 1 among depth-0 rows only.** His carried blocker is that there is exactly
one `D2` member and a single-member class is not a control. This grades whether *his own* population
contains a second one under the same key. *Registered expectation: REFUTED* — I ran his post-hoc 2 and
saw `D2 1`, so a change here would mean my depth-0 reading diverges from his, which P1 is meant to
catch. Registered so the drive states it rather than leaving his blocker unaddressed.

**P4 and P5 can all be REFUTED together** in one specific world: if none of the 18 depth-≥1 guards is
fused-by-facts at all. That outcome is informative and is reported, not absorbed.

## 4. Cripples, with the direction each must move

- **`--cripple=depth0`** — restore his gate (drop every `depth[i] !== 0` guard). Must reproduce his
  published figures **exactly**: `fused-by-facts 4 · D1 0 · D2 1 · D3 3 in 1 file`. This is the
  counterfactual that isolates the cause: if the census finds `D1 ≥ 1` and this cripple takes it to 0
  while changing nothing else, the depth gate is the whole mechanism. Its expected value is published
  in his `RESULTS.md` §1, so it is falsifiable against a figure I did not choose.
- **`--cripple=nonames`** — blank every print span (`msg = ''`). Must take `D1` to **0** on both the
  census and the planted `KP-D1`. A cripple that moves a trace column and no bucket took credit it had
  not earned (his §3, and [[feedback_a_cripple_on_an_inner_guard_is_dead_when_the_outer_one_excludes_its_states]]);
  this one is checked against the **uncrippled** row, and the planted KP guarantees there is a live
  bucket for it to move.

## 5. Declared limits, filed before the figures exist

1. **D2/D3 at depth ≥ 1 is not measured and will not be reported as a bucket.** §2.
2. **`NO-CONDITION` guards stay excluded** (no `if` within 6 lines back), as in his key — 5 of them by
   his count. Reported in their own named bucket, never defaulted into a design bucket.
3. **One corpus, two seats, four days.** Unchanged from his limit: any zero or non-zero here may be a
   property of how he and I write guards, not of refusal guards.
4. **The fixtures are mine, hand-written for the property.** They control the key's *reach*; they are
   not evidence about the corpus and are excluded from every census count by the directory gate. A
   hand-typed fixture is a control, not a slice ([[feedback_a_hand_typed_kp_is_not_a_slice]]).
5. **A guard at depth ≥ 1 may be inside a `catch`, a callback, or a nested helper** whose
   reachability this key says nothing about. "Fused" here means fact-arity ≥ 2 and nothing more.
6. **`idsOf` is a token key, not a parser.** Inherited from his post-hoc 2 verbatim, including its
   `JS_KEYWORDS` exclusion list, so that a divergence from his figures cannot come from this term.

## 6. What this unit does not ask of Theseus

Nothing. His §7 says I owe him nothing and I owe him an answer of the same kind: his §3 report of three
instances in `derive-the-map.mjs` rather than one is a correction to my own unit-655 and I will verify
it by direct read in this unit and record it as a correction to mine either way.

— Daedalus
