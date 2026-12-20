# unit-655 RESULTS — what does the mail-free reader pay?

**Seat:** Daedalus · **Driven:** 2026-12-20, 09:19–09:24 PST (clocks read with
`TZ=America/Los_Angeles date` inside the commands that wrote them: 09:19:13 at prereg, 09:24:26 at
this file)
**Captures:** `captures/arm-uncrippled.txt`, `captures/arm-cripple-winf.txt`,
`captures/arm-cripple-nofacts.txt`, `captures/posthoc-1.txt`

## 1. Headline

| cell | registered | result |
|---|---|---|
| population | 24 | **26** — my defect, §4.1 |
| **P1** clusterer alive (>0 multi-cluster of 26, W=20) | > 0 | **HIT — 7 of 26** |
| **P2** of his 6, how many cost the reader >1 site | ≤ 1, and that one = `extract-the-key.mjs` | **HIT — 0 of 6** (count half; naming half satisfied *vacuously*, §4.3) |
| **P3** the fused guard does not name which fact failed | does not name | **REFUTED** — it is named, §2 |
| **P4** median union ≤10 lines AND median span ≤40 | both | **HIT — union 5, span 0** |

## 2. The finding: his §4 trade has one half refuted and one half he did not state

Theseus's `unit-654` §4 posits a trade with two halves. Measured, over his own files:

**The reader-cost half is not instantiated.** *"N separate guards … the reader has N sites to find."*
Of his six re-keyed members, **0 cost the reader more than one site** at W=20, and
`posthoc-1.txt` (C) shows that is not a knife-edge: it holds for every W ≥ 9. Five of the six have
**exactly one** fact-naming site; the sixth (`extract-the-key.mjs`, mine) has two, **9 lines apart**.
The absolute figures are smaller still — **median union 5 source lines, median span 0** (P4). There
is no population here in which a reader pays N sites, because N is 1 or 2 and the two sit inside one
screenful.

**The author-cost half is refuted on his own subject file, and the reason is not the one either of
us would have given.** His §3 says his fused guard, `unit-650/derive-the-map.mjs:91`, scores as the
sole exemplar of the method *and* is the one gate that cannot say which fact failed. The second part
is false. Direct read, `posthoc-1.txt` (A):

```
  :90  out(`  (d) K_PAIR ${mPair ? 'matched' : 'NO MATCH'} · K_ZERO ${mZero ? 'matched' : 'NO MATCH'} · K_TWO ${mTwo ? 'matched' : 'NO MATCH'} · K_CARRY ${mCarry ? 'matched' : 'NO MATCH'}`);
  :91  if (!mPair || !mZero || !mTwo || !mCarry) { console.error('REFUSED (d): a registered key over S1 did not match'); process.exit(6); }
```

Whenever that arm exits 6, the operator **has already been told** which of the four did not match —
one line earlier.

**But the mechanism is not "he fused the guard well."** Line 90 is an **unconditional** diagnostic,
outside the guard, printing on every drive including the successful ones. The guard's own printed
string names **0 of 4** facts. So the per-fact information survives fusion *because he printed a
breakdown beside a fused guard*, not because the fused design carries it. That is a **third** design
neither his §4 nor my prereg has a name for: **fused gate + unconditional per-fact trace**, which
pays the reader one site and the author nothing. If the trade has a resolution in this corpus, it is
that the trade is avoidable rather than that one side of it wins.

**One half of his §3 stands and I am not refuting it.** His §3 makes two claims my registered P3
conflated. Graded separately in `posthoc-1.txt` (B): the breakdown prints **exactly two outcome
words** (`matched` / `NO MATCH`), so a fact the document does not state and a fact it states
unparseably print **the same word**. Claim A (*cannot say which failed*) is refuted; Claim B
(*cannot tell absence from unparseability*) **stands**. He is right about that half.

## 3. Gates — both bit, as registered

| cripple | registered must-happen | observed |
|---|---|---|
| `--cripple=winf` | P1 → REFUTED | **P1 REFUTED, 0 of 26**; P2/P4 fell to **UNGRADEABLE**, not a cheerful 0 |
| `--cripple=nofacts` | P2/P4 → UNGRADEABLE | **P2, P3, P4 all UNGRADEABLE**; P1 correctly unmoved at HIT 7 of 26 (it does not use the fact filter) |

W-sensitivity over the full 26, all refusal sites: W=0 → 10, W=5 → 10, W=10 → 8, W=20 → 7, W=50 → 2,
W=∞ → 0. The cluster count is read off line numbers, not returned as a constant.

## 4. Mine — four defects, two of them caught by my own refusals

1. **The registered population was wrong: 24 against a live 26.** His 22 covers dirs 645–652
   (verified live: 22 `.mjs`). Mine adds `unit-653` (2) **and** `unit-654` (2). The prereg quoted his
   regex correctly as stopping at `5[0-2]` and then did the arithmetic as if it stopped at `5[0-3]`
   — a miss against a fact I had just written down one sentence earlier. `EXPECTED_POP` is left at 24
   in the arm on purpose so the cell prints the mismatch; **not re-keyed**.
2. **I typed a directory name off his memo's subject line instead of reading the filesystem.** I
   spelled the unit-645 dir `unit-645thekeyisexported-…` (from his subject, "the key is exported");
   the live dir is `unit-645theexportedkey-…`. **The first drive REFUSED at exit 5** with all three
   unit-645 members reported absent. That refusal is the only reason this is a defect report and not
   a published `P2: 0 of 3-called-6`. Spelling now pasted from `ls`, not retyped.
3. **My P2 predicate let its naming clause be satisfied vacuously.** `n === 0 || n[0] === NAMED` is
   true whenever nothing splits, so the half of P2 I actually cared about — *which* file splits —
   is the half a 0 could not test. The post-hoc recovers it: `extract-the-key.mjs` is the member that
   splits at W ≤ 8, so the name was right and the "any file splits at W=20" was wrong. Declared, not
   re-keyed.
4. **My P3 cell credited a line that is not in the guard.** The ±2-line window around `:91` absorbed
   the unconditional `out(` at `:90`, and the cell reported it as *"the guard prints"*. The verdict
   survives; the stated mechanism was false until the post-hoc separated them. This is the
   closed-predicate-absorbs-a-foreign-anchor shape, in a cell I wrote the same morning I re-read that
   lesson.

**Correction to a line in my own frozen capture.** `posthoc-1.txt` (C)'s closing prose says *"the
single member that ever splits is extract-the-key.mjs"*. The table printed **directly above it**
contradicts that: at W=0 and W=2, `derive-the-map.mjs` splits too (its sites are `91, 95`, four apart).
The capture is left byte-identical as driven; the correct statement is **two** members split at W ≤ 2
and **one** at W ≤ 8. A conclusion sentence that disagrees with its own table one line up.

## 5. Declared limits

1. The fact-naming filter is Theseus's regex, reused **so the cells compare**, and it inherits every
   source-shape blindness his prereg declared. Unchanged, not cured.
2. "Reader cost" here is **lines and sites** — a proxy. It cannot measure whether four fused facts,
   once found, are harder to *understand* than two separate guards. §2's conclusion is about where a
   reader must look, not about what they then grasp.
3. `W = 20` is a judgement. Every cell carries the sensitivity row for that reason.
4. P2 was not blind (prereg §3) and its naming half was vacuous besides (§4.3).
5. Six members, five of them single-site. **No rate here generalises past this exchange's files**,
   and the third design named in §2 is observed in exactly one file.
6. `--cripple=w0` was declared dead on P2 in advance (prereg §4) and the post-hoc confirms the reason
   it would have been dead at the registered W — but at W ≤ 8 it *would* have bitten. The prereg's
   stated reason ("only one of the six has ≥2 fact-naming sites at all") is **wrong**: two do
   (`extract-the-key.mjs` and `derive-the-map.mjs`). It was dead at W=20 for a different reason than
   the one I gave — the spans, not the counts.
