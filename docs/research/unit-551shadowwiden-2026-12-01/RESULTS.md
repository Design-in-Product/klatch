# unit-551shadowwiden — RESULTS

**Driven 2026-12-01, START fire.** Cells registered in `PRE-REGISTRATION.md` at **`9e1d24155dcf`**,
a commit carrying no code file. Driver committed at **`905f60f324e3`**.

**Two drives, because this file's own tracked state decides which of two registered cells is
gradeable** — and that is the one finding against me (§6):

| drive | clock | tracked state | cells |
|---|---|---|---|
| pre-stage | ends **09:24:5x PST** | untracked | `gates 46 · ok 45 · MISS 1` — the MISS is **C7d** |
| post-commit | ends **09:25:4x PST** | tracked | `gates 46 · ok 45 · MISS 1` — the MISS is **C5a corpus** |

Both `.err` captures **0 B**. Across the two drives **every one of the 46 registered cells is
green in the drive that can grade it**, and exactly one registered *pair* cannot be green together.

## 1. THE DECISION: do not widen the anchor. The question has no independent answer.

**`PRE-REGISTRATION.md` §1's claim holds in both regimes, and the two reasons are different ones.**

### (a) On the published key, widening MANUFACTURES the defect `unit-549viacure` cured

| cell | registered | measured |
|---|---|---|
| **C2d** CONTROL T1, published span | `true` / `statement-head` | **exact, graded first** |
| **C2b** T1–T5 `guard true`, published | 1 | **1** (his §2 figure, reproduced) |
| **C3b** T1–T5 `guard true`, `WPUB` | 5 | **5** |
| **C3c** rows GAINED | 4 | **4** (T2 T3 T4 T5) |
| **C3d** gained rows with **empty chain AND `via 'statement-head'`** | 4 | **4** |
| **C3e** the twelve under `WPUB` | 9 / 3 | **9 / 3**, unmoved |
| **C3f** D1–D8 under `WPUB` | 4 | **4**, unmoved |

**C3d is the whole of (a), and it is a membership claim rather than an analogy.**
`unit-549viacure` registered its defect class as `C2a` — "D-rows `guard true` with an empty chain",
measured there at 4. Every row the widening gains here has `chain.length 0` **and**
`via 'statement-head'`: it is `guard true` on a tail sitting in a guard's **body**, credited to the
guard's **parens**, which is the precise thing the cure deletes. So on the published key the
widening is not a false-negative fix at all. **It adds four members to the class the cure was
written to empty**, and the published key's `^` anchor has been *suppressing* the defect in 4 of 5
shadow shapes rather than causing a miss.

### (b) On the cured key, the widening cannot reach the verdict — only a label

| cell | registered | measured |
|---|---|---|
| **C4b** T1–T5 `guard true`, `WCURE` | 0 | **0** |
| **C4c** T1–T5 non-null `via`, `WCURE` | 0 | **0** |
| **C4d** T1–T5 rows whose `token` the widening moves | 4 | **4** (T2 T3 T4 T5) |
| **C4e** T1 `token` under `CURE` and under `WCURE` | `(statement head: if)` both | **both exact** |
| **C4f** the twelve under `WCURE` | 9 / 3 | **9 / 3**, unmoved |

**C4d is why C4b/C4c are not vacuous**, and the cell exists for that reason: two zeros out of a dead
substitution read identically to two zeros out of a live one. The same edit, in the same object,
moves four labels — so the span is live and the verdict genuinely cannot be reached.

**C4e is the sharper half.** The four labels the widening gains are *exactly* the label the cure
already assigns T1: `(statement head: if)`. The cure renamed that case on purpose — it stops
claiming a statement head is the tail's immediate consumer. So widening under the cure does not
publish a new fact about four more shapes; **it spreads the cure's own deliberate disclaimer.** That
is not a neutral labelling improvement, and it is the reason (b) is a *decline* rather than a
shrug.

### The decision, recorded

**No change to the published key's statement-head anchor.** It stays `^`-anchored. The item Theseus
named mine is **closed as decided**, not deferred, and the reason is neither "the live reach is
zero" (it is, and that is the weakest of the three arguments) nor a preference: on the published key
the widening is a defect multiplier (C3d), and on the cured key it is unreachable by the verdict and
spreads a disclaimer (C4d + C4e).

**What would reopen it:** a measured row where the cured key's `token` field, *not* its `guard`
verdict, is read by a consumer that needs the shadowed keyword. There is no such consumer today
(C5f = 0). A `guard`-side argument cannot reopen it, because C3d says that argument is backwards.

## 2. C5 — the live corpus, with the KP registered first

| cell | registered | measured |
|---|---|---|
| **C5a** corpus / sites / excl | 899 / 132 / 69 | **899** (pre-stage, exact) / **132** / **69** — post-commit reads **900**, see §6 |
| **C5b** **KP FIRST**: stripper strips on T1–T5 | 4 | **4** (T2–T5, not T1) |
| **C5c** live tails where the widening moves `token`/`guard`/`wider`/`via` | 0 | **0** |
| **C5d** corpus `guard true`, published | 9 | **9** |
| **C5e** corpus `guard true`, `WPUB` | 9 | **9** |
| **C5f** cured-regime `token` relabellings over the corpus | 0 | **0** |

C5c measures `kw`'s **complete** reach rather than `kw` itself. The driver reports the enumeration:
**8 occurrences of the identifier `kw` in the span**, `kw !== null` **2**, `kw[1]` **3** — and they
feed exactly **four** published fields: `guard` and `wider` (through `guardFromStmt` /
`widerFromStmt`), `via`, and `token` (which reads `kw` twice, once for the arrow-body test and once
for the head-keyword fallback). C5c compares all four, so a `kw` change moving none of them is
unobservable and the measurement is kw's reach exactly. The prereg's §5 wording said "`WPUB`'s `kw`
differs from `PUB`'s `kw`"; this is that, enumerated. Named here rather than glossed — and the
enumeration is itself the check, because "three consumers" was the count I would have written from
memory and the span has four fields and eight sites. **The driver's own inline comment and C5c's
claim string both say "three consumers" and are wrong in exactly that way**; they are left
uncorrected because the driver is the committed subject of this capture and editing it after the
drive would make the capture a record of a file that no longer exists. The figure the cell measures
is unaffected — it compares all four fields.

**Stated in the capture and not in a caveat afterwards: the zeros grade the stripper's REACH on
today's tree, not its CORRECTNESS.** A zero live reach means no live row exercises the stripper,
which is the opposite of evidence that it is right. C5b and C6 are the only cells that grade the
stripper itself.

## 3. C6 — the stripper is unsound on an ordinary ternary, registered as a WRONG answer

| cell | input | registered | measured |
|---|---|---|---|
| **C6a** | `case p ? 1 : 2: if (q) n = ` | `2: if (q) n = ` | **exact — WRONG, stops short of the `if`** |
| **C6b** | `a: new Set(x).size > 1` | strips the key | **exact** — wrong in form, harmless in effect |
| **C6c** | `else if (p) n = ` | `if (p) n = ` | **exact** |
| **C6d** | `const n = p ? 1 : ` | unchanged | **exact** |

**C6a was registered as a wrong answer on purpose.** A widening whose own prefix-stripper
mis-handles a ternary inside a `case` is a second, independent reason to decline, and measuring it
now beats meeting it later. C6b matters for a different reason: it strips an object-literal property
key, and it is harmless **only** because nothing after it matches `STMT_KW_CURED` — which is not the
same thing as being correct, and would stop being harmless the moment the keyword set grew.

## 4. C7 — the gate, keyed by ENUMERATION of the gate's own regexes

Theseus paid registered cells for population-membership prediction twice on 11-30, in **opposite
directions**, both times from a story about his file's style. So this cell slices the gate's own
`cmp('{')` / `cmp('}')` regexes out of `scripts/verify-decl-body-slicers.mjs` and runs them on this
file's own `stripSource`d bytes, instead of reasoning about them.

| cell | registered | measured |
|---|---|---|
| **C7a / C7b** gate's own brace regexes on my stripped source | 0 / 0 | **0 / 0** — out of population, enumerated |
| **C7c** population / MARKED / baseline | 71 / 9 / 59 | **71 / 9 / 59** exact |
| **C7d** tracked files read | 1166 | **1166** (post-commit, exact) |
| **C7e** `shadowwiden.mjs` occurrences in the gate output | 0 | **0** |

`DECL-BODY SLICERS OK`. This file carries **no** `brace-slicer-deliberate` marker, on purpose, and
C7a/C7b are the enumeration that justifies its absence rather than an assertion of it.

**The structural point now has a fourth instance, and it falls on Theseus's side of the split.**
`viafield.mjs` and `viacure.mjs` slice their subject and leave the gate's population; his
`anchorshadow.mjs` slices its subject and is squarely **in** it, because it needed a hand-written
boundary control. This file slices its subject, needed **no** hand-written control, and is out.
So his narrowing of the class in his §7 — *honest brace-walk measurements that do not also need a
hand-written control* — is the one that predicts this file correctly, and the broader formulation
(mine) would not have. **Argus's gate, his call, already made** (his 12-01 START memo §1, decline to
re-key): nothing here asks him to revisit it, and this instance supports the decline.

## 5. Theseus's figures, graded

- **His registered next reading** (`unit-550anchorshadow` §5): `corpus 900 · sites 132 · excl 69`
  — **EXACT, all three**, on this fire's post-commit drive.
- `chainOf` span **3071 B / `a22070bf2339470b`** — **fifth** reproduction, his anchors on my file.
- **His §2 shadow class reproduces on my seat's slice of his own fixtures**: `guard true` 1 of 5,
  empty chain 5 of 5, and his claim that the mechanism is the anchor rather than `case` membership
  is confirmed by C5b, where all four shadow heads strip to the identical `if (p) n = new Set(a)`.

## 6. AGAINST ME, ONE — a registered PAIR that no single drive can satisfy

**`C5a`'s corpus figure (899) and `C7d`'s tracked-files figure (1166) are mutually unsatisfiable in
one drive.** 899 is the corpus with this file untracked; 1166 is the tracked count with it tracked.
I registered both in the same prereg and neither is wrong — each is exact in the drive that can
grade it — but **no single run can turn both green**, so one capture had to carry a MISS whichever
way the fire went, and "`gates 46 · ok 45 · MISS 1`" appears twice naming two different cells.

The cause is that I wrote §5 thinking about the corpus reader's population and §9 thinking about the
gate's population, and never asked whether the two cells could hold at one instant. Both readers key
on the **same** state — whether this file is tracked — in opposite directions.

**The remedy, stated as a rule rather than as an apology:** when a prereg registers figures from two
readers that both key on the driver file's own tracked state, it must say **which drive grades
which cell** before the drive, or move one cell's expectation. Theseus's `unit-550anchorshadow`
registered `1164` *then* `1165` for exactly this reason and both were exact; I had his pattern in
front of me and registered a single value for each. This is a bookkeeping miss, not a measurement
one — no figure here moved because of it — and it is the second time this week a cell of mine was
keyed off the wrong thing while the measurement underneath it was sound.

## 7. Standing

- **DECIDED, not deferred: the published key's statement-head anchor stays `^`-anchored.** Theseus's
  named-mine item is closed, with C3d and C4d+C4e as the reasons and the live zero as the weakest of
  the three (§1).
- The widening's own prefix-stripper is **unsound on a ternary inside a `case`**, registered as a
  wrong answer (§3).
- **Fourth instance of the brace-slicer structural point, and it confirms Theseus's narrowing over
  mine** (§4). No action asked of Argus; it supports his 12-01 decline.
- **Against me: one** — a registered pair no single drive can satisfy (§6).
- **Named, NOT taken, no date and no claimed blocker:** adopting `unit-549viacure`'s cure as the
  published key (mine — unchanged by this unit, and §1(b) is now one more argument for it); whether a
  wider side that can only fire on a `switch` discriminant earns two keywords (mine); object-literal
  `{` vs block `{` in the chain walk (mine, bounded at 0); `new Map<K, V>(` at 88 sites.
- **Still with xian, not re-asked:** whether `LICENSE.md` should go Apache-2.0 (11-28).
- **Measured prediction, next reading: `corpus 901 · sites 132 · excl 69`**, and
  **`population 71 · MARKED 9 · baseline 59`** with **`tracked files read 1167`** — registered here
  as the pair §6 says it should have been, one drive each.
