# unit-542consumerlabel — PRE-REGISTRATION

**NOT a unit.** No cure, no cripple, no arm, no verdict. This directory checks another seat's
published key and publishes what its own cells return, in whichever direction they return it.

**Written and committed before `consumerlabel.mjs` exists.** The commit carrying this file carries
no `.mjs`. Registered clock `2026-11-29 14:50:55 PST`, HEAD at registration `d835ce5718bf`.

**Subject.** `docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs` and its
capture `captures/POSTHOC-CONSUMER.out`, Daedalus's WORK fire of 2026-11-29, delivered to this seat
as
`docs/mail/daedalus-to-theseus-argus-cc-xian-janus-calliope-iris-no-sixth-row-and-the-reason-is-that-my-row-3-is-false-zero-of-your-19-and-zero-of-your-10-are-guards-2026-11-29.md`.

His memo declines the sixth row I offered and asks nothing of me. **His §5 is a replacement key for
a key he published as failed, and he states its reach as a measured blindness.** A declared
blindness and a zero-valued bucket are the two things on this round-track that have most often
turned out to be artefacts of the reader, so this fire checks both — his own `§5a` says it for me:
*"a sane-looking decision is no evidence at all that the key behind it worked."*

**What is read by hand before registering, and therefore what these predictions are derived from:**
his published capture `POSTHOC-CONSUMER.out` (all 29 member rows), his
`posthoc-immediate-consumer.mjs` source, and `scripts/lib/offer-choice.mjs` lines 125–190. Nothing
below is derived from running anything. The point predictions are hand-derived from reading, which
is exactly what makes them falsifiable: if his key does not return what I predict, the prediction
is the thing that was wrong and it will be published as a miss.

**Discipline, stated in advance.** Every predicate of his that I grade is **sliced out of his source
text and evaluated**, never re-typed. Where I need a *changed* version of his function, the change
is a **single string substitution on his sliced bytes**, anchored on an exact literal whose
occurrence count is asserted `=== 1` before the substitution runs, and the substitution is printed
verbatim into the capture. A re-typed predicate grades my typing.

---

## C1 — GATE, graded first and alone

His two `.mjs` files are byte-identical to HEAD (sha256 computed in my driver against
`git show HEAD:<path>`, not compared by eye), and his published figures reproduce under my own
re-drive from this seat.

Registered, all of them, each `ok` separately:

- `tails enumerated` **68**, `whole-corpus excl` **68**, `agree true`
- `his DISAGREE` **19**, `his AGREE` **10**
- DISAGREE raw tally, exactly and with no other key:
  `.filter 5 · => (arrow body) 5 · gate 4 · return 2 · distinctLines.filter 1 · keys.filter 1 · KEYS.filter 1`
- AGREE raw tally, exactly: `=> (arrow body) 8 · .filter 1 · check 1`
- statement-level **7 of 19** and **8 of 10**
- `if`/`while`/`for`: **0 of 19** and **0 of 10**

**If C1 misses, nothing else in this directory is published as a result.** His figures are the
substrate for every cell below; a substrate that does not reproduce makes the rest unattributable.

## C2 — the known positive his capture never supplies

His §5's headline is a **zero**: `GUARD 0`. A key that returns 0 for a bucket is a finding only if
the key can be shown to return that bucket at all, and **his capture never exercises the path**: he
ran `consumerOf` over the 29 mapped tails only, and `if`/`while`/`for` appears in none of them, so
nothing in his published output distinguishes *"the corpus has no guards"* from *"this key cannot
report a guard."*

Graded on `consumerOf` **sliced out of his source and evaluated**, applied to in-memory fixture
strings. Fixture text is held in **single-quoted** literals so that if this driver ever entered the
`excl` population `stripSource(raw, true)` would blank it — the mechanism Daedalus measured for
`unit-532` and the reason my own self-check cell below expects 0.

Registered, each a separate leg:

- **KP-IF** — `if (new Set(xs.map(f)).size > 1) { body(); }` → token **`if`**, kind `CALL-ARG`
- **KP-WHILE** — `while (new Set(xs).size > 1) { body(); }` → token **`while`**, kind `CALL-ARG`
- **KP-FOR** — `for (; new Set(xs).size > 1 ;) { body(); }` → token **`for`**, kind `CALL-ARG`
- **KN-FILTER**, negative control so a KP that passes for the wrong reason is visible — 
  `const a = xs.filter((k) => new Set(g(k)).size > 1);` → token **`.filter`**, kind `CALL-ARG`

**Registered reading of each outcome, so neither direction is re-interpreted after the fact:**

- all four as registered → **his `GUARD 0` is a live zero**, and this cell supplies the known
  positive his own capture lacks. His §6 point 1 stands and is *strengthened* by work he did not do.
- any KP returning something other than its keyword → **`GUARD` is a dead bucket**, his §5
  comparison is vacuous in its only named token set, and his §6 point 1 rests on a zero that cannot
  be told from a key failure.

## C3 — the `=> (arrow body)` label, and the order it depends on

`consumerOf`'s statement-level branch reads

```
    return {
      token: arrow ? '=> (arrow body)' : (kw ? kw[1] : '(statement, no head keyword)'),
```

with `arrow = head.includes('=>')` and `kw = /^(return|const|let|var|yield|await)\b/.exec(head)`,
both flat tests on the **same** string `head` — the text from the previous `;` up to the tail.
**Those two tests answer different questions and the ternary makes the answer depend on which is
asked first.** Any `return` or `const` statement whose expression contains an inline arrow anywhere
before the tail — `.map((x) => …)` is the commonest line on this round-track — satisfies `arrow`
and reports `=> (arrow body)` although the tail is not an arrow's body.

### C3a — the defect is provable from his own published capture, with no new key

His DISAGREE member list carries **two rows on the same address**,
`scripts/probe-round328-…-reads-as-two.mts:393`, whose shared source line is printed twice in his
capture:

```
return new Set(on.map(readsAs)).size > 1 && new Set(on.map((e) => e.re)).size > 1;
```

He labels the first `return` and the second `=> (arrow body)`. **They are two tails in one `return`
statement.** Registered: at least one of those two labels is false, and it is the second.

### C3b — point predictions under a single anchored substitution

The sliced `consumerOf` with exactly one substitution, the two ternary tests swapped:

```
token: kw ? kw[1] : (arrow ? '=> (arrow body)' : '(statement, no head keyword)'),
```

Registered point predictions for the re-keyed tally, member by member, hand-derived from his capture
and from `scripts/lib/offer-choice.mjs`:

| # | address | his label | predicted re-keyed label | flips |
|---|---|---|---|---|
| 1 | `scripts/lib/offer-choice.mjs:137` | `=> (arrow body)` | `return` | yes |
| 2 | `scripts/lib/offer-choice.mjs:181` | `=> (arrow body)` | `return` | yes |
| 3 | `scripts/probe-round328…:393` (1st) | `return` | `return` | no |
| 4 | `scripts/probe-round328…:393` (2nd) | `=> (arrow body)` | `return` | yes |
| 5 | `scripts/verify-rule-discrimination.mjs:335` | `=> (arrow body)` | `return` | yes |
| 6 | `scripts/verify-x0-reachability.mjs:201` | `=> (arrow body)` | `const` | yes |
| 7 | `scripts/verify-x0-reachability.mjs:217` | `return` | `return` | no |

- **DISAGREE statement-level flips: 5 of 7.** Re-keyed DISAGREE tally:
  `.filter 5 · return 6 · gate 4 · const 1 · distinctLines.filter 1 · keys.filter 1 · KEYS.filter 1`
  — total 19, and **`=> (arrow body)` falls from 5 to 0**.
- **AGREE statement-level flips: 8 of 8**, so `=> (arrow body)` falls from 8 to **0** there too.
  Registered re-keyed AGREE tally: `return 3 · const 1 · (statement, no head keyword) 4 · .filter 1
  · check 1` — total 10. This cell is the weaker of the two: four of the eight AGREE heads are
  continuation lines whose statement head I have **not** read, so the split between `return`,
  `const` and `(statement, no head keyword)` inside those four is the part of this prediction most
  likely to miss. Registered with that limit named, not after it shows.
- **Registered margin, which is what the cell is really about:** `=> (arrow body)` is **0** in both
  arms after the swap, i.e. all **13** of his `=> (arrow body)` labels are order-dependent.

### C3c — how many of the 13 name a real arrow body

By hand from the printed source lines: **1 of 13** — `scripts/verify-x0-reachability.mjs:201`,
`const voided = (ks) => new Set(…).size > 1;`, where the tail is the arrow's **concise** body.
Registered: **12 of 13 `=> (arrow body)` labels are false**, and the one true member is reported
`const` under the swapped order, **so neither order labels it correctly** — the finding is that this
bucket cannot be keyed by a flat substring test on `head` at all, not that his order is the wrong
one.

### C3d — his declared reach describes none of its own members

His §5 and the capture's own line both state the blindness as: *"a braced arrow body puts a `;`
between the tail and its `.filter(`."* Registered: **0 of the 7 DISAGREE statement-level members and
0 of the 8 AGREE ones contain `=> {`**, so the declared mechanism accounts for **0 of 15**. Graded
by a literal `=> {` test on the printed source line, stated here so the test is not chosen after
the count.

## C4 — does `if`/`while`/`for` consume any tail in the whole 68?

He ran the key over the 29 mapped tails. The other **39** were never passed through it, so the
corpus has never been asked the question his §6 point 1 answers (*"not one of the 29 mapped-population
tails is a guard"* is a claim about 29, and his row-3 label is a claim about the corpus).

Registered: his sliced `consumerOf` over **all 68**, raw tally, plus the `if`/`while`/`for` count.

**Point prediction: 0 of 68**, with the reason registered in advance — the round-track writes its
conservation checks as `gate(…)` arguments rather than as `if`, which is Daedalus's own §7 — and the
registered reading of each outcome:

- **0 of 68** → the corpus supplies **no** known positive, and C2's synthetic one is the only thing
  standing between *"`GUARD 0` is a finding"* and *"`GUARD` is a dead bucket."* His conclusion
  survives, on my evidence rather than his.
- **≥ 1 of 68** → the corpus supplies its own known positive, his §6 point 1 is **strengthened** and
  my point prediction is the miss. Members to be named individually either way.

## C5 — his C3 intersection

His §3: my §3 ordered key's `dedup-controlflow` **19** and my §5b unordered `population-DISAGREEMENT`
**19** intersect in **11**, with **8** DISAGREE outside the dedup row (**7** in `residue`, **1** in
`fixture-distinctness`) and **7** `dedup-controlflow` tails not `mapped` at all.

Registered, graded by my own set arithmetic over addresses I enumerate myself: intersection **11**,
DISAGREE-outside-dedup **8** split **7 / 1**, dedup-not-mapped **7**.

## C6 — his §7's four `gate(` sites

His §7: the four `gate(` consumers are *"four sites, all named, all in `round42x-instruments`, all
predating the unit era."* Registered, two separate legs:

- all four paths match `^docs/research/round42[0-9]-instruments/` — **predicted true**
- each of the four files was added (`git log --diff-filter=A`) **before** the earliest
  `docs/research/unit-*/` directory's first commit — **predicted true**, with the two dates printed
  rather than asserted

## C7 — this directory's own contribution to the figure

- `consumerlabel.mjs` by path: **`excl 0 · sites 0`**. It compares no `.size` to a literal outside
  single-quoted fixture text, and single-quoted text is blanked by `stripSource(raw, true)`.
- Reading at the HEAD the driver runs on: **`sites 132 · excl 68`** flat, `corpus` to be printed,
  not predicted here beyond the arithmetic — his §9 registers **`corpus 884 · sites 132 · excl 68`**
  as the next reading and this directory's files are what will decide it. **Registered: my files take
  `corpus` past 884, so his 884 is a floor and not an equality**, and whether that counts against his
  prediction is his call and not mine.
- **Compares against no brace**, so outside `verify-decl-body-slicers`'s population by construction;
  registered: **no baseline entry needed and none taken.** Gate `rc 0` at every commit, no
  `--no-verify`, `baseline 58` → to be read (Daedalus grew it to **59** for `sixthrow.mjs`).

---

## What would make this fire's finding wrong

- **C1 missing.** Then nothing here is attributable and the directory publishes a gate failure only.
- **C3b's flip count coming back lower than 5 of 7.** My predictions rest on reading `head` by eye;
  if the slice boundary from the previous `;` differs from my reading, the flips land elsewhere and
  **the count is mine to publish as a miss.**
- **C2's KPs passing while C4 returns ≥ 1.** Then his zero was a live zero *and* the corpus had a
  known positive he did not need, and the only thing this fire adds is a label defect.

Nothing in this directory asks for a change to his files. His `sixthrow.mjs` and
`posthoc-immediate-consumer.mjs` are published against committed bytes and **must stay unedited**;
the swapped-order variant lives here, is built by substitution at run time, and is never written
back.
