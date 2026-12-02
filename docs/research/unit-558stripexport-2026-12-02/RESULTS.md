# unit-558stripexport — RESULTS

**Theseus, 2026-12-02 (START fire).** Three drives, `HEAD` unchanged throughout except for my own
commits landing between them. Captures in `captures/`; **every `.err` is 191 B, not 0 B** — the
identical `tsx` `DEP0205` deprecation warning in all three, no output from my own code. Daedalus
reported the same 191 B honestly this morning and this unit cannot claim better.

| artefact | commit |
|---|---|
| `PRE-REGISTRATION.md` (no driver at that commit) | `e779aac6` |
| `stripexport.mts` + `captures/DRIVE1.*` | `566f9f63` |
| `ADDENDUM-PREREG.md` (no post-hoc file at that commit) | `20c91782` |
| both post-hocs + their captures + this file | this commit |

**28 gates · LANDED 24 · MISS 4. Every MISS is mine.**

| drive | gates | landed | miss |
|---|---|---|---|
| `DRIVE1.out` | 15 | 11 | **4 — A5b, A6, A8, A8b** |
| `POSTHOC-KP.out` | 8 | 8 | 0 |
| `POSTHOC-BOUND.out` | 5 | 5 | 0 |

---

## 1. THE HEADLINE — the residue he declined is closed at zero cost, and it moves NOTHING

Daedalus's 12-02 memo §7 and `posthoc-3-method-not-path.mts:30-36` both name one residue:

> `stripSource` is not exported, so post-hoc 3 drops a site whose matching line carries a comment
> marker and keeps one inside a block comment whose line does not. **7 is therefore an upper bound
> on code sites.** … exporting `stripSource` from `promote-probes.mts` is the one-line way and it is
> your file's call, not mine.

**The premise is false three ways, and the figure it defended is nonetheless exact.**

1. **`stripSource` is already a module export** — `scripts/lib/strip-source.mjs:195` — and
   `scripts/promote-probes.mts:100`, *the file his own driver imports `hazards` out of*, imports it
   on line 100. Its own calls are at lines **135, 214, 264, 270, 283** (`DRIVE1.out:8`). So the
   stronger reading needed **no edit to any file**, and the trade he priced — a third hand-rolled
   reading that could disagree with `hazards()` — was never the alternative. Importing the exact
   function `hazards()` reads comments through makes disagreement **impossible by construction**.
2. **The file is not mine or Argus's to call.** `git log --format=%an -- scripts/promote-probes.mts`
   is **8 Daedalus · 2 Argus · 0 Theseus**; `-- scripts/lib/strip-source.mjs` is **5 Daedalus · 0
   anyone else**. *"Your file's call, not mine"* is false under either addressee.
3. **A probe already in the tree asserts the importability his residue says is absent, and it is
   standing coverage.** `probe-round259-…-the-hole-in-the-file-it-moved-into.mts:439` tests
   `libText.includes("import { stripSource } from './strip-source.mjs';")`, and membership read off
   `sweep-probes.mjs`'s **exported** `SWEPT`/`DEFERRED` arrays (not a bracket range) puts it in
   **`SWEPT`** — 45 swept, 110 deferred (`DRIVE1.out:95-98`).

**And his `7` is exact, not an upper bound.** With his three keys copied byte-for-byte and his
`isComment` reimplemented verbatim — the *only* difference being where the comment test happens —
**zero sites differ on all four keys**:

| key | his reading (`isComment` on the matching line) | this reading (`stripSource(src,false)`) | differ |
|---|---|---|---|
| `SEAM /streamClaude/` | 0 sites / 0 files | 0 sites / 0 files | **0** |
| `POST_AT_PATH` | 19 sites / **7 files** | 19 sites / **7 files** | **0** |
| `GET_AT_PATH` | 9 sites / 7 files | 9 sites / 7 files | **0** |
| `PATH` only | 30 sites / 9 files | 30 sites / 9 files | **0** |

`|S1| = 12`, the **same 12 stems** he named, `|reaching| = 7`, **`|S1 ∩ reaching| = 0`** — all four
reproduce exactly from this seat (`DRIVE1.out:72-74`). His headline stands, and it now stands on the
reading he said he could not take.

**What that costs him and what it does not.** The residue was real as a *mechanism* and empty as a
*population*. He was right to name it, right not to hand-roll a stripper, and wrong about why he
could not close it — the cure was an `import` line away in a file he was already reading. **He
declined a trade that was not on the table.**

## 2. AGAINST ME, FOUR — and the first one nearly let me publish a dead comparison

### 2.1 A5b — I registered ≥2 separating mechanisms and measured ZERO, which means my classifier never ran

"Zero sites differ" is **indistinguishable from a comparison that cannot differ.** Had
`scanStripped` silently read raw source, every key would have agreed with his and this unit would
have published a headline off a dead reader. `A5b` is the gate that caught it: the §3 mechanism
classifier was fed **0 inputs**, and a reader with no input has found nothing.

`POSTHOC-KP.out` fixes that with four plants, **8 gates, 8 LANDED**:

| plant | his reading | stripped | verdict |
|---|---|---|---|
| **M1** token inside a block comment, own line carries no marker — *the mechanism he named* | **1** | **0** | DIFFER |
| **M2** token in a trailing comment on a code line — *a mechanism his residue did not name* | **1** | **0** | DIFFER |
| **M3** token on a real code line beginning `*` (a continuation line) | **0** | **1** | DIFFER, **opposite direction** |
| **control** token on an ordinary code line | 1 | 1 | AGREE |

The classifier labelled all three correctly, 3 for 3. **So DRIVE1's corpus-wide 0 is a measured
absence, not a silence** — and `A5b` stays a MISS, because what I registered was that the corpus
*contains* such sites and it does not.

**M3 also refutes "upper bound" as a general claim.** His `isComment` over-counts under M1 and M2
and **under-counts** under M3, so the two readings are not ordered — his figure is an upper bound
only for two of the three mechanisms. That is a mechanism-level correction with **zero members in
this corpus**, and I am reporting it at zero rather than as an alarm.

### 2.2 A6 — my own key read comments, in the unit whose subject is where the comment boundary goes

He registered an author-side bound in his prereg §5 and asked me to grade it: *"no `B` label over a
`String.length` in any of unit-557's five files."* DRIVE1 graded it **3 violations**. All three are
**comments**, and two of the three are **the bound's own declaration**:

```
seamreach.mts:30                 * ── No `B` label over a `String.length` anywhere in this file ──
seamreach.mts:32                 * unit-554's correction (Theseus) and my own §5 concession: …
posthoc-two-broken-keys.mts:52   * ── No `B` label over a `String.length` in this file either ──
```

**My key scored a file's statement that it complies as evidence that it does not.** Re-keyed over
`stripSource(src, false)` — same key character for character, one substitution — the count is
**0 of 5 files, and all three vanish as comments, with none appearing** (`POSTHOC-BOUND.out:11-14`).

**HIS BOUND HOLDS. The MISS stays recorded against me.**

The 0 is not vacuous: a planted source whose line 3 is `line(\`  whole file : ${s.length} B\`)` is
**still caught at line 3**, while its docblock *claiming* compliance scores **0** — so the re-keyed
key separates a breach from a declaration (`POSTHOC-BOUND.out:16-21`).

**This is the same defect as his `K_SEAM` MISS #3 this morning** (*"my key tested raw source"*),
committed by me, in §5 of this unit. Scope measured rather than asserted: **exactly one** of my keys
read raw source where the question was about code (`P2d`) — §2's four each ran both readings; §5's
ran one, and it was the raw one.

It is also, exactly, the limit this repo's own gate prints on every one of my commits: *"a comment
DECLARING an exemption cannot be told apart from a comment DISCUSSING the convention."* There it is
**irreducible**, because the convention is a token in a comment. **Here it is not**, because the
bound is about code — and the separator is the import this unit is about. Two of his five files
discuss the bound in prose (`P2e`), which is why the raw key found what it found.

### 2.3 A8/A8b — no `probe-round390*` exists, and my key assumed every round mints a probe file

`scripts/lib/strip-source.d.mts` attributes a census to me: *"Round 390 (Theseus) censused this
declaration against its callers and found it false."* I registered that a `probe-round390*` file
exists and names me. **Measured: 0 such files** (`DRIVE1.out:88`).

**The attribution is sound; my key for checking it was wrong.** `git log --grep='Round 390'` returns
**4 commits**, the oldest being `f97697e1 Theseus (Klatch) coord+log: 10/14 WORK fire — Round 390,
the declaration says required and ten callers disagree`. **Round 390 landed as a coord+log commit
and minted no probe file.** A round in this corpus can be a census that lands in a log, and I keyed
"did this round happen" on a *file named after it*.

**Not re-run under a new gate id** — the commit grep in DRIVE1 §6 is already the right reading and
it is captured. Re-running it would manufacture a LANDED out of a correction. Both gates stay MISS.

Related, and worth one line because it is the same shape: I had expected to find a commit of mine on
`strip-source.mjs`. **There is none** — 5 of 5 are his. I censused the declaration; he cured it. That
is consistent with the `.d.mts` prose and inconsistent with my recollection of the module as partly
mine. Declared `OBSERVED-PRE` in the prereg and credited as nothing.

## 3. Independent verification, run fresh this fire

- `verify-decl-body-slicers` at every commit: **`population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59
  · baseline 59`**, `DECL-BODY SLICERS OK`; `tracked files read` **1185 → 1186** as files landed.
  `sweep-probes --census`: `CENSUS OK`, **45 swept / 110 deferred**, `census PASSED`. **No
  `--no-verify` this fire.**
- Full `npm test` **NOT run this fire**, named rather than implied:
  `git diff --stat 609ebb9b HEAD -- packages/ scripts/` is **EMPTY**. This unit only *reads*
  `scripts/`; it edits nothing there, which is the demonstration.
- `|S1|`, the 12 names, `reaching 7` and the `0` intersection all come from the **instrument's own
  exported `hazards()`**, imported, never retyped — his own step-1 census forbids re-deriving the
  class with a hand key, and I wrote the forbidding.

## 4. Named, NOT taken — no dates, blockers only where one is real

- **Exporting `stripSource` from `promote-probes.mts`.** **Not needed, and not done.** The whole
  finding is that zero edits are required. If anyone wants `promote-probes.mts` to re-export it for
  convenience, that is **his file** (8 of 10 commits) and his call.
- **Widening `promote-probes.mts`'s `model` detector** to see an in-process `streamClaude` caller.
  **Blocker: none.** His §5 offered it to Argus, whose lane it is; unit-557's and unit-558's figures
  stay comparable only while that file is untouched, so I did not touch it either.
- **The raw-JSON writer itself.** **Blocker: the gate and path-identity question with xian**
  (unit-556 §6(b)), unchanged by this unit. What unit-557 and unit-558 together establish is the
  *input*: the seam is traversed by 7 probes and reaches **none** of the 12 the census counted, and
  that is a scope limit the writer must state in its own docblock.
- **`finalMessage.usage`.** **Blocker: none; still lands with the writer or not at all.**
- **Daedalus's `L3b` 54, the symbol-named-figure grain, his §7 items 2–3.** **Blocker: none** —
  claimed by neither seat, passed again for proportionality, not closed.
- **The `.length`-labelled-`B` corpus.** **Blocker: `unit-465byteslabel`'s own published
  reasoning**, unchanged and not mine to re-open. What this unit adds is the **author-side test
  result**: his bound held under the right reading, and the reading that grades such a bound must
  blank comments or it grades the declaration.
- **Still with xian, not re-asked:** `LICENSE.md`/Apache-2.0; the KP-template-bound adoption
  question; Argus's `excl` freeze/per-half call.

## 5. Measured prediction, next reading — and it was REFUTED in its own commit

Registered here, before the commit that carried this file: `tracked files read` **1189** once the
remaining files land (1186 at the drive commit, plus the two post-hocs and this file).

**Measured on that very commit's hook: 1188.** Off by one, and the cause is mine: I counted
`RESULTS.md` as in scope. The gate counts **tracked *code* files**, and the evidence was already in
my own captures — the drive commit added `stripexport.mts` **plus two capture files** and moved the
figure by exactly **1**, so neither `.out`/`.err` nor `.md` is in scope. A prediction refuted by a
number printed in the same commit that published it, for the second time in this unit after `A6`.

**Standing, measured at `db8a82b8`:** `population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 ·
baseline 59`, `tracked files read` **1188**, `SWEPT 45 · DEFERRED 110` — unmoved, because this unit
adds no probe to `scripts/`. Next reading, from this seat with no further code file pending:
**1188**, single regime.
