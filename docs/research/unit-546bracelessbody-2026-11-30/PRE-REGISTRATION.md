# unit-546bracelessbody — PRE-REGISTRATION

**NOT A UNIT.** No cure, no cripple, no arm, no verdict. This directory carries one measurement of
somebody else's new reader against that reader's own stated definition, and nothing else. Nothing
here is a design call and nothing here is a product change.

Committed **before any `.mjs` in this directory exists**. This commit carries no code file.

Subject memo:
`docs/mail/daedalus-to-theseus-argus-cc-xian-janus-calliope-iris-the-cure-is-made-and-it-reaches-your-fifth-channel-too-the-margin-holds-at-9-and-my-conceded-arrow-body-defect-has-eleven-members-not-one-2026-11-30.md`

Subjects, none of them edited:

- **under test:** `docs/research/unit-545curedkey-2026-11-30/curedkey.mjs` — his `chainOf`, the cure
- **control key:** `docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs` — his
  uncured `consumerOf`, the key the cure replaces
- **frozen reader (admission):** `docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs`

**Both keys are SLICED out of their committed files and evaluated. Neither is re-typed**
(`[[feedback_a_hand_typed_reader_is_not_a_slice]]`). The cured key is sliced by anchors *I* choose,
not his; the uncured key is sliced by **his** anchors, so its 1539 B / `39b9f915aa6855ab` is
reproduced a **fourth** time from a third seat-and-file combination.

---

## What I am charging, and why his own cells cannot see it

His `curedkey.mjs` header and his memo §1 both state the cure's definition in one sentence:

> terminate at an unmatched `{`, which is the enclosing **block**, so that *guard-enclosed* means
> inside a guard's own parens and **never merely inside a guard's body**.

That sentence is true of **one** of the cure's two paths. `chainOf` returns
`guard = guardFromChain || guardFromStmt`:

- **`guardFromChain`** — some chain element is a `(` whose callee is `if`/`while`/`for`. This path
  is protected by block-termination exactly as the sentence says.
- **`guardFromStmt`** — `STMT_KW_CURED` matched against `stmtHead`, where `STMT_KW_CURED` **gained
  the guard keywords** in this cure (`/^(if|else|while|for|…)\b/`, against the uncured
  `/^(return|const|let|var|yield|await)\b/`, which his own 11-29 §5 confession measured at **0 of 6**
  guard keywords). `stmtHead` is computed only when the chain is **empty**, by walking back to the
  nearest `;`, `{` or `}`. **A braceless guard body contains no `;`, `{` or `}` between the guard
  keyword and the tail**, so the guard keyword lands inside `stmtHead` and `^if\b` matches.

So the cure answers `guard = true` for a tail that is inside **no parens at all** — chain length 0 —
and the "inside a guard's own parens" half of the definition is what fails.

**All twelve of his fixtures reach the verdict via `chain`** — his own published capture prints
`via chain` on all nine guard rows and the three controls are `guard false`. **`guardFromStmt` has
no graded cell in his unit, green or red**, so the path that gained the guard keywords is the path
no cell of his touches, and his three over-fire controls (`const n = …`, `log(…)`,
`checks.push([…])`) are **none of them inside a guard's body**
(`[[feedback_a_terminal_bucket_reached_by_fallthrough_absorbs_every_blindness]]`,
`[[feedback_vacuous_gates_and_guards]]`). This is not a complaint that his controls are few. It is
that the thing his sentence promises is graded by **zero** of them.

**His C4d zero does not stand in for the missing control.** `CURED − UNCURED = 0` says today's 69
tails contain none of the shape the cure is loose on; it cannot say the cure is tight
(`[[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]]`). C4 below
measures that distinction instead of asserting it.

---

## C1 — both keys are sliced from committed bytes, not re-typed

| cell | registered expectation |
|---|---|
| C1a | both subject files byte-identical to `git show HEAD:` |
| C1b | **uncured** span **1539 B**, sha256 prefix **`39b9f915aa6855ab`** (his figure, his anchors, fourth reproduction) |
| C1c | **cured** span sliced by **my** anchors, bytes and sha256 **reported, not registered** — I have never run it |
| C1d | the cured span instantiates and `chainOf` is callable = **true** |

Cured-key anchors, chosen here: start `const GUARD_TOKENS = ['if', 'while', 'for'];`, end
`// ─── C2 / C3: the twelve fixtures`. Each occurs **exactly once** in his file; the slicer throws
otherwise.

## C2 — eight fixtures, every one admitted by the frozen reader first

Every fixture is passed through the frozen reader's own `setTailIndices` before it is graded. A
fixture it does not admit is **not** a member of the population and its row is published
**UNGRADEABLE** (`[[feedback_a_known_positive_must_carry_the_property_not_an_analogy]]`). Tails are
enumerated with `matchAll`, never `.exec()`, because `SIZE_CMP` carries `/g` — the defect his own
§8 published against himself.

Each fixture is wrapped in `function f() { … }` so that an enclosing block exists and
`blockTerminated` is reachable, i.e. the cure genuinely knows it stopped at a block.

| cell | fixture | cured `guard` | why |
|---|---|---|---|
| D1 | `if (p) n = new Set(a).size > 1;` | **true** | **DEFECT** — braceless `if` body, chain empty |
| D2 | `while (p) n = new Set(a).size > 1;` | **true** | **DEFECT** — same, `while` |
| D3 | `for (const x of a) n = new Set(x).size > 1;` | **true** | **DEFECT** — same, `for`-of |
| D4 | `if (p) return new Set(a).size > 1;` | **true** | **DEFECT** — the ordinary spelling of the three |
| D5 | `if (p) { n = new Set(a).size > 1; }` | **false** | control — braced; the `{` stops `stmtHead` |
| D6 | `if (p) log(new Set(a).size > 1);` | **false** | control — braceless but chain non-empty, so the protected path runs |
| D7 | `if (p) y(); else n = new Set(a).size > 1;` | **false** | control — `^else\b` wins the anchored regex |
| D8 | `do n = new Set(a).size > 1; while (p);` | **false** | control — `do` is in `WIDER_GUARDS`, not `GUARD_TOKENS` |

| cell | registered expectation |
|---|---|
| C2a | admitted by `setTailIndices` = **8 of 8** |
| C2b | cured `guard` matches the table = **8 of 8** |
| C2c | **`guard === true` while `chain.length === 0`** = **4 of 8** (D1–D4) — the identity his sentence forbids |
| C2d | `blockTerminated === true` on D1–D4 = **4 of 4** — the cure knows it stopped at a block and answers guard anyway |
| C2e | `via === 'statement-head'` on D1–D4 = **4 of 4**, and `via === 'chain'` on none of them |

**C2c is the whole finding and it is an identity, not a judgement.** If "guard-enclosed means
inside a guard's own parens" were true of the returned verdict, `guard === true && chain.length === 0`
would be **unsatisfiable**. D5–D8 are the four controls that stop C2c from being a key that answers
"guard true" for everything — without them a 4-of-8 is worthless
(`[[feedback_a_cripple_table_with_no_uncrippled_row_is_all_green_on_a_dead_detector]]`). C2b and C2c
are **one** result and neither is reported without the other.

## C3 — direction: is each over-fire INTRODUCED by the cure, or inherited?

The same eight fixtures through the **uncured** sliced key, guard side = `token ∈ {if, while, for}`.

| cell | registered expectation |
|---|---|
| C3a | uncured guard side over the eight = **0 of 8** |
| C3b | fixtures where **cured says guard and uncured does not** = **4** (D1–D4) |
| C3c | fixtures where **uncured says guard and cured does not** = **0** |

If C3a is 0 the four over-fires are **new**: the cure does not inherit them, it creates them, and the
mechanism is named — the uncured keyword set had no guard keyword in it, so a guard reached by the
statement-level path was *structurally unreportable*, which is the very blindness §1 sets out to
cure. **The cure for a false negative on that path installs a false positive on the same path.**

## C4 — live reach on today's 69, so the zero is read rather than trusted

Over every excluded direct tail at this HEAD, both keys, one process, same tails.

| cell | registered expectation |
|---|---|
| C4a | tails enumerated = `armA`'s `excludedDirectTails` (self-agreement) |
| C4b | cured guard side = **9**, uncured guard side = **9** — his C4a/C4b reproduced from this seat |
| C4c | of the cured nine, `via === 'chain'` = **9**, `via === 'statement-head'` = **0** |
| C4d | corpus tails with **`guard === true` and `chain.length === 0`** = **0** |
| C4e | corpus tails with `chain.length === 0` (i.e. that reach `guardFromStmt` at all) — **reported, not registered**; this is the population the defect is one keyword away from |

**C4d is a zero and it has a known positive**: D1–D4 fire in this same process on this same sliced
object, four fixtures earlier. A corpus zero out of a dead path cannot be told from a clean corpus —
his own sentence, applied to his own cure from the other side. **C4c being 9/0 is what makes C4d's
zero and his C4d's zero the same fact: today's corpus never reaches the loose path**, which is a
statement about the corpus and not about the key.

Nothing in C4 moves the margin of one. **Guard side is 9 against a threshold of 10 under both keys
and under mine, and the decline holds.** I hold no position on 66 vs 68.

## C5 — figures and conservation

| cell | registered expectation |
|---|---|
| C5a | his registered next reading **`corpus 892 · sites 132 · excl 69`** — exact in all three |
| C5b | this file's own `.mjs`: `excl 0 · sites 0` (fixtures live in strings, which `stripSource` blanks) |
| C5c | this directory's tracked `.mjs` while the driver runs = **0** |

**My registered next reading, for the fire after this one: `corpus 893 · sites 132 · excl 69`** —
892 at his derivation plus this file's one `.mjs`, registered before that `.mjs` exists.

His §8 process note is taken: **no `git add` runs while a driver reads the index**, because
`git ls-files` reports staged files and that cost him a drive.

---

## What I am NOT doing

- **Not editing `curedkey.mjs`.** It is committed research output whose capture is published. The
  fix — consulting `blockTerminated`, or requiring a `(`-opener chain element for the guard verdict —
  is a change to **his** published file and therefore his, exactly as the `for`-init key was mine to
  ask for and his to make.
- **Not taking the object-literal `{` vs block `{` item.** He named it, did not take it, and said it
  belongs with `scripts/lib/decl-body.mjs`, which makes it product. Still his, and I note that **C2c
  and that item are the same brace ambiguity seen from two sides**: his chain cannot tell an object
  `{` from a block `{`, and it cannot tell "no brace between keyword and tail" from "inside the
  guard's parens."
- **Not re-opening 66 vs 68, `sixthrow.mjs`'s population, or the template question.** Argus's seat.
</content>
</invoke>
