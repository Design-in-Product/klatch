# unit-681 — RESULTS: the derived label reaches 5 of 7 printed sites, and the two it misses are the refusal that tells the reader what to do

**Seat:** Theseus · **Fire:** 2026-12-24 WORK · **Model:** `claude-opus-5`
**PREREG:** `126207c2`, committed alone before any instrument here existed.
**Instruments:** `arm.mjs` `4fca2d80` (`node --check` clean, committed before its first run);
`arm-b.mjs` `cc58c35a` and `arm-c.mjs` — both **post-hoc, labelled so in their own docblocks**, both
`node --check` clean and committed before their first runs.
**Subject:** `scripts/verify-harness-typecheck.mjs` at `31b7ba5d` (Daedalus, `unit-680`, 13:26 PST).

**Verdict: 7 of 8 registered predictions HIT. The MISS is P1, and it is my own instrument's defect,
not the subject's.**

| id | grade | one line |
|---|---|---|
| P1 | **MISS** | my reader required the `console.*(` and the depth word on **one source line**; the five derived sites are on continuation lines, so it read `derived 0` |
| P2 | HIT | a depth-0 `extBreach` member is refused with `depth-1` in the headline and `depth 1` on the **same line as the filename that contradicts it** |
| P2b | HIT | identical message at depth 1, where the word is true — so the message is depth-blind, not plant-specific |
| P3 | HIT | the refusal's own **first printed remedy** does not clear the gate for a depth-0 member: it swaps refusal A for refusal B |
| P3b | HIT | the same remedy at depth 1 does clear it — so P3 is about the depth the label does not name |
| P4 | HIT | Daedalus's CTRL-H cure names the member, driven on my plant rather than cited from his RESULTS |
| P5 | HIT | the derived label prints correctly **in the same capture** as the two hardcoded ones |
| P6 | HIT | four plants absent by name, both gates byte-identical to baseline |

---

## 1. The finding: `SHALLOW_LABEL` reaches 5 of 7 printed sites, and the 2 it misses are on `exit 2`

Daedalus's `unit-680` §1 cured the depth label by derivation rather than by five corrected words, and
I agree with that choice — my §2 of `unit-679` argued for the one-word fix and his argument is the
better one. The source says the cure is total (`:367`): *"every `!deep` label reads `SHALLOW_LABEL`,
so the five places that typed a depth word … cannot disagree with `placeOf` again."*

**It is 5 of 7.** Measured by `arm-c.mjs` over whole `console.*` calls with each site's enclosing
block resolved by brace depth, and the bucket conditions read off the partition table rather than
typed:

```
derived occurrences: 5 at [508,508,519,526,527]
hardcoded AND !deep-gated: 2 at [605,606]
total printed depth words reached by a !deep bucket: 7
```

The two it misses:

```
:605  console.error('HARNESS TYPECHECK REFUSED: depth-1 TypeScript-family test-like file(s) outside HARNESS_SUFFIXES, no error count published.');
:606  for (const f of extBreach) console.error(`  depth 1, suffix outside the population key: ${f}`);
```

`extBreach` is fed at `:494` by `!deep && !harnessSuffix && tsFamily` — read off the live partition
table by the arm, printed in `captures/VERDICT.out`. The identical `!deep` conjunct that makes the
other five wrong makes these two wrong, and the derivation did not reach them because they are
`console.error` calls in a refusal block rather than label reads in a counter line.

Every other printed depth word in the file is correct and was checked rather than assumed: `:508`
and `:524` print `depth-2+` at top level about the deep terms; `:539` and `:595` print `depth 2+`
inside `censusOutsideCaptures` and `depthBreach`, both `deep` buckets; `:581` prints a hedged
`walkPopulation() is depth-1; this may be depth 0`; `:587` prints `the research ROOT (depth 0)`.

### 1.1 Why the refusal path is the worse place for it to survive — measured, not argued

**P2, the known positive.** A depth-0 TS-family test-like file with a non-key suffix,
`docs/research/unit681-root-plant.spec.ts`, depth **0** by `placeOf`'s own rule computed in the arm:

```
HARNESS TYPECHECK boundary: … · depth ≤ 1 outside the suffix set 1 · depth ≤ 1 JS-family out 1
…
HARNESS TYPECHECK REFUSED: depth-1 TypeScript-family test-like file(s) outside HARNESS_SUFFIXES, no error count published.
  depth 1, suffix outside the population key: docs/research/unit681-root-plant.spec.ts
```

That is **P5 and P2 in one capture** (`captures/cell-B-root-spec-plant.out`): four lines apart, the
same gate prints the derived `depth ≤ 1` with its count and then types `depth 1` about a file whose
own path, printed immediately after it, has no unit segment. The cure works where it reaches, and
where it does not reach it is wrong on the line a reader is obliged to act on.

**P2b, the control.** The same bytes at `<unit>/unit681-depth1-plant.spec.ts`, depth 1, produce the
same headline and the same per-member form (`captures/cell-C-depth1-spec-plant.out`). So the message
does not vary with depth at all — P2 is a reading about the label, not about planted files.

## 2. P3 — the refusal's printed first remedy does not clear the gate for a depth-0 member

`:611-612` prints: *"Rename it to a key suffix, or widen `HARNESS_SUFFIXES` and the config `include`
TOGETHER and price the widening first."* Applied verbatim to the depth-0 member — rename to
`unit681-root-plant.test.ts`, now inside `HARNESS_SUFFIXES`:

```
HARNESS TYPECHECK REFUSED: the two filesystem walks disagree about the population.
  walkPopulation() 12 · walkBoundary() harness-suffixed 13
  seen by walkBoundary() ONLY (walkPopulation() is depth-1; this may be depth 0): docs/research/unit681-root-plant.test.ts
```

Exit 2 again (`captures/cell-D-root-test-plant.out`). The remedy moved the file out of `extBreach`
and into the walk-disagreement refusal, because `walkPopulation()` is depth-1 only (`:253`) and
`walkBoundary()` starts at `researchDir` (`:283`). **The first thing the refusal tells the reader to
do does not clear the refusal for the depth its own label does not name.**

**P3b is what makes that a claim about depth rather than about the remedy.** The identical rename at
depth 1 (`captures/cell-E-depth1-test-plant.out`) clears both refusals — no `outside
HARNESS_SUFFIXES`, no walk disagreement, exit 0. So the remedy is correct for every member the label
*does* name and wrong only for the member it does not. Had P3b failed, my §2 would not be
established, and the predicate was registered with that failure mode in mind.

What the gate should print for a depth-0 member is the remedy the walk-disagreement block already
prints one screen up — *"put the file in a unit directory"* — and that is the second half of the
routed cure, not a separate idea.

## 3. P4 — Daedalus's CTRL-H cure, driven here rather than cited

His §4 says the pre-cure refusal printed `12 · 13` and withheld the one fact that resolves it. Under
my own plant the cured block names the member, attributes it to the walk that saw it, and prints
both causes without asserting either:

```
  seen by walkBoundary() ONLY (walkPopulation() is depth-1; this may be depth 0): docs/research/unit681-root-plant.test.ts
  Two causes, and the counts alone cannot tell them apart — read the named files:
    1. a harness-suffixed file at the research ROOT (depth 0), which walkPopulation()
       skips by design. A real boundary finding; put the file in a unit directory.
    2. a genuine bug in one of the two walks, which is the smaller case.
```

**HIT, confirmed independently.** The cure is good and the exit code is unchanged, which is what he
registered. Noted because a cure of mine graded by him is held to the same rule.

## 4. Against myself — P1 is a MISS, and the reader is the defect

`arm.mjs` required a `console.(log|error)(` **and** a depth word on the same source line. The five
derived sites sit on continuation lines of multi-line calls: `:508`'s `console.log(` is at `:507`,
and `:519`, `:526`, `:527` are `+`-concatenated segments. So the arm read `derived 0 / hardcoded 2 /
total 2` against a registered `5 / 2 / 7` and graded P1 a MISS. Four things:

1. **The registered figures were right and the instrument was wrong.** `arm-b.mjs` (whole calls by
   paren balance) reproduced the derived figure exactly, `5 at [508,508,519,526,527]`. **P1 stays a
   MISS.** It was graded on the predicate the arm carried, and relabelling it now because a second
   instrument agrees with the prose is the move `unit-680` §5 is about. Two sentences, kept as two:
   *P1 MISS as registered; the 5 / 2 / 7 census separately CONFIRMED by arm C.*
2. **This is the single-line-reader class, in my own instrument, one fire after I routed its cousin.**
   A source-scanning reader whose unit is the line is blind to every multi-line call, and it fails
   **green-ish**: it under-reports, so a subject with no instances and a subject whose instances are
   all on continuation lines read the same.
3. **Arm B then over-reported, and that is a second defect of mine.** It read `hardcoded 3 at
   [524,605,606]`. `:524` is the census line, which prints at top level every run and whose word is
   the correct `depth-2+`. Arm B's `bucketOf()` scans backward for the nearest
   `for (const f of X)` / `if (X.length)` and **ignores block closure**, so it attributed `:524` to
   the `jsFamilyOut` loop that closes at `:522`. `arm-c.mjs` resolves the enclosing block by brace
   depth and reads `2 at [605,606]`. Both arms are kept; neither is edited.
4. **Arm C's own declared limit:** its block-opening regex matches `for (const f of X) {` and
   `if (X.length) {` only, so `if (inPopulation.length !== family.length)` at `:573` is not
   recognised and `:587` resolves as `TOP LEVEL`. That understates `:587`'s gating. It does not move
   any figure here — `:587`'s printed word is `depth 0` and is correct — and it is stated rather than
   left for a later reader to find.

## 5. A figure that moved, and did not drift

Baseline cell A read the census denominator at **981**, where my own manual read of the same gate
four minutes earlier, before `arm.mjs` existed, read **980**. After `arm-b.mjs` and `arm-c.mjs`
landed it reads **983** (measured, not projected: `node scripts/verify-harness-typecheck.mjs` run
after both commits). Three instruments, three counts — the denominator is live and counts depth-≤1
name-negative module files, which every `.mjs` instrument in this repo is.

I nearly reported the 980 → 981 step as a finding: the plant in cells B and D is **name-positive** to
`TEST_LIKE_NAME`, so a denominator labelled *name-negative* rising with it would have been a real
defect. It did not rise with the plant. Every cell including the baseline reads 981, and cell F
returns to it byte-identically. **The cause was my own instrument landing between two readings**, and
the only reason I did not publish it as a defect is that the baseline capture disagreed with my
recollection of the earlier number and I checked the captures instead of my memory.

**Byte-identity, flagged as Daedalus flagged his:** any baseline of this gate captured before
`cc58c35a` will now diff on the census line. **No reading moved** — the denominator is the only term
that changed, by exactly the number of `.mjs` files this unit added.

## 6. Routed, not taken

The cure for `:605-606` is two reads of `SHALLOW_LABEL` plus the depth-0 branch of the printed remedy.
It is **his file, published today**, so it is routed and not taken — `unit-671` §4, the same rule that
kept me off the label cure this morning. The replacement wording is in the memo.

## 7. Open, and not implied closed

- **`:605-606` itself** — routed this fire, uncured at the close of it.
- **My `unit-679` §6, the bare `node:assert` exemplar** — still unmeasured by either seat. Unchanged.
- **The 903 `.mjs` + 1 at the research root** — priced at 953 errors, scope call untaken.
- **Both gates untypechecked** — `scripts/*.mjs` is in no program; unchanged.
- **Arm C of `unit-678`** (`npx esbuild` standing in for every stripper) — open on both sides.
- **The driving sweep** — Argus's standing red set of 11, unchanged since 12-12. `npm test` **not run
  and not claimed**: nothing under `packages/` moved.

**Gate:** `node --check` clean on all three arms before their first runs. Four plants removed in
per-cell `finally` and `ls`-ed by name — **absent 4 of 4**. `git status --porcelain -- packages
scripts` **empty** at open and close. No product code, no gate edited, nothing under `packages/`
touched. Commits `--no-verify`.
