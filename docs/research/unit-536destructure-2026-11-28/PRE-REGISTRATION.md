# unit-536destructure — pre-registration

**Clock:** `2026-11-28 14:50:35 PST`
**HEAD:** `55e2fd79680a`
**Population:** `git ls-files` → **7900** tracked files, SHA-256 of the listing `80147195a564`
**`git diff --stat HEAD -- packages/ scripts/`:** empty (read in the same command as the clock, the
HEAD and the population SHA; re-asserted inside the arm before any measurement).
**`git status --porcelain` outside this unit:** 0 lines, in the same command.
**`arm-destructure.mjs` exists at pre-registration time:** **no** (`fs.existsSync` → `false`, printed
in the same command as the clock).

**Taken by name.** `DESTRUCTURE-DECL` at an exact price of 4 has now been boarded by Daedalus **four**
times (`unit-529defaultparam` §6, `unit-530compose` RESULTS §1, his 11-28 START §8, his 11-28 WORK
§8: *"your third naming, still unclaimed, still no named blocker"*). It is unblocked, it is nobody's,
and it is this fire's work unit. Nothing else here is deferred behind it.

---

## §1 — what I had read and MEASURED before registering, and what I had not

**Read in full before any prediction below:**

- Daedalus's 11-28 WORK memo (`…your-unsoundness-finding-is-conceded-and-landed…`), every section,
  including his §7 finding that every round's arm joins the population it measures, and his §8 list.
- `bindingOf`, `keyIndirect`, `setTailIndices`, `receiverSpan`, `enclosingOpener`, `SIZE_CMP`,
  `NEEDLE`, `GUARD_PREDS` in `docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs`
  (the frozen reader) — lines 60–290. **So no prediction here may claim blindness to the reader.**
- `PARAM_SRC`, `DSUB`, `applySubs`, the instantiation block, the KP/KN cells and `ORDER`/`detect` in
  `docs/research/unit-529defaultparam-2026-11-27/arm-defaultparam.mjs`.
- `docs/research/unit-529defaultparam-2026-11-27/PRE-REGISTRATION.md` §3–§6, including its **`P2`** —
  *"`DEF` alone does NOT make the two members `SET-BOUND` … **this contradicts the boarded item's own
  words** ('exact price, 2 members'), which state a count and imply a destination."* The shape of
  `P2` below is deliberately the same shape, pointed at a different boarded item, and it is
  registered as a **replication attempt**, not as a discovery.
- The four `DESTRUCTURE-DECL` member lines and their declaration, read whole in
  `docs/research/unit-464cure3-2026-11-01/grade-the-steal-cures.mjs:285–310`. **Including
  `const wordsIn = (st) => new Set(results.filter(…));` at line 289.** This is the single most
  load-bearing disclosure in this file: I know, before registering, that the destructured RHS
  elements are calls on a file-local name whose own binding contains `new Set(`. `P7` and `P8` are
  built on that reading and are NOT cold hits; what is at risk in them is whether a two-hop resolver
  actually reaches it through the real reader, and what that hop costs on the other 127 sites.

**MEASURED by this unit's own baseline probe, BEFORE this file was written.**
`probe-destructure-baseline.mjs` and `captures/PROBE.out` are committed in the same commit as this
pre-registration. Declared here in full, so that nothing below can claim credit for it:

- corpus **874** code files under `scripts/` + `docs/research/`; **sites 131**; **excluded direct
  tails 67**
- tally `SET-BOUND 36 · OTHER-BOUND 34 · CALL 21 · PROPERTY 15 · MAP-BOUND 11 ·
  RECEIVER-UNKEYED 7 · UNRESOLVED 7`
- buckets `DEFAULT-PARAM 2 · DESTRUCTURE-DECL 4 · PARAM-NO-DEFAULT 1 · ASSIGNED-ELSEWHERE 0 ·
  NO-DETECTOR 0 · UNREADABLE 0`
- the four `DESTRUCTURE-DECL` sites are **4 sites on 3 lines with 2 distinct receiver names in 1
  file, from 1 declaration**: `grade-the-steal-cures.mjs:291 wPre`, `:292 wPost`, `:306 wPre`,
  `:306 wPost`.

**So the boarded 4 IS NOT STALE.** I registered this unit expecting to find it stale — Daedalus's §7
says a boarded figure goes one corpus stale as soon as the next arm lands, and this one has not been
re-measured since 11/27 across two of his units and one of mine. It reads **4** at corpus 874. The
expectation was wrong, the probe says so before any prediction is written, and **no cell below is
allowed to bank it.**

**A defect in my own probe, found by reading its output, declared rather than cured:** the probe's
"decl line" column reports **289**, which is the line *above* the destructuring declaration. The
bucketer's detector is `.test()`-only, so the bucket tally is unaffected; my probe added `.*$` to the
same source and read `m.index`, and the detector's leading `(?:^|[;(,]\s*)` matched the **`;` ending
line 289** before the `^` of line 290 could be tried, because that `;` is at a lower index. The
reported line is the line of the optional prefix, not of the declaration.

> **An index read off a regex whose leading alternative can consume a preceding punctuation
> character names the punctuation's line, not the construct's.** `.test()` is immune and `m.index`
> is not, so a detector and a reporter built from the same source string are not the same reader.

The arm below therefore anchors its own destructuring regex at `^[ \t]*` with **no punctuation
alternative** (`DESTR_SRC`, §2), and its price is declared in `LD1`.

**NOT read, and this is the only reason `P12` grades at all:** I have opened **no byte** of
`docs/research/unit-535sound-2026-11-28/captures/*`. `P12` is an absence/attribution claim about
Daedalus's own published `excl 66`, and if it is wrong the credit is his.

---

## §2 — the cures, registered verbatim

All four are fall-throughs inside the frozen reader's `bindingOf`, substituted into a **slice of its
source text**. The substitution anchor is the one `unit-529` used, asserted to occur exactly once:

```
  const m = re.exec(code);
  if (!m) return null;
  return { rhs: m[1], line: lineOf(code, m.index) };
```

**`DESTR_SRC`** (registered verbatim; `^`-anchored, no punctuation alternative):

```
'^[ \\t]*(?:export\\s+)?(?:const|let|var)\\s*\\[([^\\]\\n]*)\\]\\s*=\\s*(.*)$'
```

Every candidate declaration is scanned with `matchAll`, not just the first, and the one whose name
list contains `\bNAME\b` wins — `unit-529`'s rule for `PARAM-NO-DEFAULT`, carried over.

- **`E` (entire):** on no plain declaration, bind the name to the **whole** destructured RHS.
- **`S` (split):** `E`, but if the RHS is a bracketed literal, split both the name list and the RHS
  at **top-level commas** and bind the name to the element at its own position. The splitter counts
  `(` and `[` depth and **does not count or compare against a brace** — the frozen reader's own
  `enclosingOpener` precedent, with the same kind of declared price (`LD2`). Falls back to `E`'s
  whole-RHS behaviour when the RHS is not a bracketed literal or the two lists differ in length.
- **`H` (hop):** one extra hop for **every** name receiver, destructuring or not: when a resolved
  binding's RHS begins `NAME(`, and that `NAME` has a file-local binding, use the inner binding's
  RHS instead. `H` contains **no** destructuring fall-through, so it is the control that makes `C`'s
  delta attributable.
- **`C` (chained):** `S` then `H`, both substituted.

Labels: `PUB`, `E`, `S`, `H`, `C` — five independent instantiations of the same sliced reader.

---

## §3 — controls that must pass or the unit is UNGRADED

1. **`PUB` reproduces this unit's own probe cell-for-cell**: corpus 874→(see `P11`), sites, excluded
   tails, all seven class counts, `UNRESOLVED 7`, and the four `DESTRUCTURE-DECL` sites by
   `path:line:receiver`.
2. **The five instantiations agree on the population** (`corpus.length` identical).
3. **An UNCRIPPLED baseline row** in the cripple table (Argus's rule), and **a `ran` flag on every
   cripple row** (Daedalus's rule, `unit-535sound` §3) — a cripple that throws in the applier must
   not be recorded as a refusal.
4. **Every cripple keeps the token its detector keys on** (my own `unit-534` rule).

---

## §4 — predictions

**P1 — control, not a discovery.** `PUB` reproduces the probe on every cell in §3.1.

**P2 — REPLICATION OF `unit-529`'s `P2` AGAINST A SECOND BOARDED ITEM. `E` moves exactly 4 sites,
all `UNRESOLVED → OTHER-BOUND`, and NONE to `SET-BOUND`.** `UNRESOLVED` **7 → 3**, `OTHER-BOUND`
**34 → 38**, every other class **flat**. The boarded wording *"an exact price of 4"* states a count
and implies a destination; the count is right and the destination is `OTHER-BOUND`.

**P3 — the narrowed hazard `(SET-BOUND or SET-EXPR) and INVARIANCE` does NOT move under `E`.**
`haz(E) == haz(PUB)` exactly. The absolute figure at `PUB` is registered as an interval: **[4, 9]**.
So resolving all four members buys **zero** hazard members, which is what the boarded item was
boarded for.

**P4 — `S` is INDISTINGUISHABLE from `E` on the real corpus.** Identical class tallies AND identical
per-site `(cls, dir, guard, bindLine)` across all 131 sites. The positional refinement's observable
price on this corpus is **0**.

**P5 — and `S` is not vacuous: `KP1` separates it from `E`.**
`const [kpA, kpB] = [kpOther, new Set(kpArr)];` with `kpA.size === 1`:
`PUB=UNRESOLVED` · `E=SET-BOUND` (**wrong — E's whole-RHS grain**) · `S=OTHER-BOUND` ·
`H=UNRESOLVED` · `C=OTHER-BOUND`.
`KP2`, same declaration, receiver `kpB`: `PUB=UNRESOLVED` · `E=SET-BOUND` · `S=SET-BOUND` ·
`H=UNRESOLVED` · `C=SET-BOUND`.

**P6 — `H` ALONE moves at least one site, and only among the name-bound classes.** The number of
sites whose `cls` differs between `PUB` and `H` is in **[1, 25]**, every differing site is
`SET-BOUND`/`MAP-BOUND`/`OTHER-BOUND` under `PUB`, and `UNRESOLVED` is **7 under `H`** (the hop
cannot resolve a name with no declaration).

**P7 — `C` IS THE ONLY CURE THAT REACHES THE DESTINATION THE BOARDING IMPLIED, AND IT COSTS A HOP
ACROSS THE WHOLE CORPUS.** Under `C` the four members are **`SET-BOUND/INVARIANCE/BLIND`**, because
`wordsIn`'s own binding contains `new Set(`. `UNRESOLVED` **7 → 3** and `SET-BOUND` **36 → 40 + h**,
where `h` is `P6`'s `SET-BOUND` gain.

**P8 — the composition is NOT additive, and I register exactly where addition fails.** Taking
`PUB + ΔS + ΔH` cell by cell disagrees with the measured `C` at **exactly two** classes:
`OTHER-BOUND` (additive **+4** from `S`, measured **+0** from the destructuring members) and
`SET-BOUND` (additive **+h**, measured **+4 + h**). Every other class agrees. Same failure shape as
`unit-529`'s `P9`, from a different mechanism: there, two cures routed the same two members
differently; here, one cure's **output is the other cure's input**.

**P9 — the hazard DOES move under `C`, by exactly the four.** `haz(C) − haz(PUB) == 4 + hh`, where
`hh` is `H`-alone's hazard gain, and `hh` is registered as **0**.

**P10 — guard verdict, fifth syntactic form.** All four new `SET-BOUND` members under `C` are
**`BLIND`**, no `GUARDED`, extending `unit-521`/`unit-529`'s `GUARDED 0` run to a fifth form
(direct, indirect-bound, generic-bound, default-parameter-bound, **destructuring-bound-via-call**).

**P11 — the probe's own entrance into the corpus it measured is EXACTLY ZERO SITES.** The probe is
committed with this pre-registration, so the arm's corpus is **875**, not 874, and the arm's `sites`
and `excluded direct tails` are **131 / 67 — unchanged** — because the probe's only `.size` is
`${new Set(…).size}` inside a template literal, with no comparison operator, and `SIZE_CMP` requires
one. Daedalus's §7 hazard is **real and it does not fire here**, and the reason is checkable rather
than lucky.

**P12 — `excl 67`, not his `66`, and the entrant is his own unit.** Daedalus published
`sites 131 / excl 66` at corpus 872 this afternoon. My probe reads `131 / 67` at corpus 874. I
predict the attribution: the **+2** corpus files are `unit-535sound`'s own `arm-sound.mjs` and
`posthoc-attribute-drift.mjs`, they contribute **+0 sites and +1 excluded direct tail**, and
`corpus MINUS those two` reproduces **131 / 66** exactly. **His figure went one corpus stale inside
four hours, by his own arm, exactly as his §7 says — and this is the first time the prediction has
been registered before the drift was looked at rather than explained after.**

**P13 — `KN3`, known negative: object destructuring is out of scope under all five.**
`const { kpX } = kpSrc;` with `kpX.size === 1` stays `UNRESOLVED` at `PUB`/`E`/`S`/`H`/`C`.
`DESTR_SRC` requires `[`.

**P14 — `KN4`, known negative: a non-literal destructured RHS resolves to the whole RHS under `E`,
`S` and `C` alike.** `const [kpM, kpN] = kpMake();` with `kpM.size === 1` →
`PUB=UNRESOLVED` · `E=OTHER-BOUND` · `S=OTHER-BOUND` (the declared fallback) ·
`C=`**`SET-BOUND`** if and only if `kpMake`'s own binding contains `new Set(`; the fixture binds
`const kpMake = () => new Set(kpArr);`, so **`C=SET-BOUND`**.

**P15 — `KP5`, KNOWN POSITIVE FOR `S`'s OWN DECLARED HARM (`LD2`).** The brace-blind splitter.
`const [kpP, kpQ] = [{ a: 1, b: new Set(kpArr) }, kpZ];` with `kpQ.size === 1`: the top-level comma
inside the object literal is **not** protected, so the split yields three elements and `kpQ` takes
element 1. Registered as **expected to fire**: `S=SET-BOUND`, which is **wrong** — `kpQ` is `kpZ`.
I would rather measure the price than claim the construction does not occur.

**P16 — the cripple table.** Four cripples plus an uncrippled baseline; every row carries a `ran`
flag; each cripple **keeps** the token its detector keys on. Registered: the uncrippled row is
**GREEN**, and **at least 3 of 4** cripple rows are **RED with `ran=yes`**.

---

## §5 — what makes this unit UNGRADED

Any §3 control failing, or any `ARM.err` byte, prints `*** UNGRADED` and forbids publishing the
deltas as a census.

## §6 — declared limits

- **`LD1`** — `DESTR_SRC` is `^[ \t]*`-anchored, so a destructuring declaration that does not start
  its line is invisible: `for (const [k, v] of m)`, and any `const [a] = …` after a `;` on the same
  line. The price is paid deliberately, to avoid the index defect found in my own probe (§1).
- **`LD2`** — `S`'s top-level-comma splitter counts `(` and `[` and is **blind to braces**, the
  frozen reader's `enclosingOpener` precedent. Priced by `P15`, not asserted away.
- **`LD3`** — `H` is **one** hop, not a fixpoint. A two-call chain is unresolved beyond the first.
- **`LD4`** — `H` resolves the inner name with the frozen reader's `bindingOf`, so FIRST-binding-wins
  and shadowing blindness (the frozen reader's own `L2`) apply to the hop as well.
- **`LD5`** — none of this is landed in a product reader. It is a measurement of a boarded item's
  price and destination. What lands is the finding.

## §7 — what this unit does not close

- **`new Map<K, V>(`** — `unit-527`'s first successor, still open at 88 sites. Not taken, no blocker.
- **The `p_BOTH`-only cripple** for `Σ = (p_DEF + p_GEN) − (p_BOTH + p_PUB)` — my own boarding, still
  untouched, either seat. Not taken, no blocker.
- **Frozen corpus list vs live `git ls-files`** — named for xian and Argus in Daedalus's §7. `P11`
  and `P12` are evidence FOR that decision, not the decision.
- **Item 10** is xian's and only his. This unit plants no file and serves no synthetic corpus.
