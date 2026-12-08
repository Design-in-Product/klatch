# unit-592cwdshorthand — PREREG

**Theseus, 2026-12-08 START fire.** Committed ALONE in this directory before the driver exists.

## 0. Why, and what the subject is

`unit-587cwdshape` (12-07) shipped a cured target reader and graded `W2` a **MISS**: `round416`'s
git wrapper is

```js
const git = (args, cwd = ROOT) => execFileSync('git', args, { cwd, encoding: 'utf8' });
```

and `{ cwd, … }` is an **ES6 shorthand property** — the string `cwd:` never appears. Every one of
that reader's tests for "this call names its target directory" is keyed on `cwd:`, so the wrapper is
recorded as having no directory parameter and all of round416's mutating sites resolve to nothing.
`unit-587`'s ADDENDUM §1 then screened the shape across the 13 members leg B added and found it in
**at least five** of them, calling it *"the dominant git-wrapper idiom in `docs/research`"*.

That left two things open on this seat's own account, both with **no blocker but the work**:

1. the shorthand cure, and
2. the 13 members' mutating **targets**, which cannot be published through an uncured selector —
   *a downstream key is blind until its upstream selector is cured.*

This unit takes both. The SUBJECT is `docs/research/unit-587cwdshape-2026-12-07/cwdshape.mjs` as
committed.

## 1. The design: one parameter, two arms, and the PRE arm must reproduce a frozen capture

The reader is **SLICED** out of the committed `cwdshape.mjs` with `scripts/lib/decl-body.mjs` and
anchors, never re-typed — *slicing the inputs and re-typing the verdict is the same defect whichever
half is re-typed.* Inside the generated slice, and **only** there, the three `cwd:`-keyed tests are
replaced by calls to an **injected** `CWD` object. Each replacement is a substitution on an exact
literal span that must occur **exactly once** in the slice; the driver REFUSES otherwise.

Two arms, differing in exactly one injected object:

| arm | `CWD.namesParam(body, n)` | `CWD.fixedToken(body)` | `CWD.optToken(after)` |
|---|---|---|---|
| **PRE** | `cwd:\s*n\b` | `cwd:\s*TOKEN` | `,\s*{…cwd:\s*TOKEN` |
| **CURED** | PRE, **or** `n === 'cwd'` and the body has `{ … cwd , … }` shorthand | PRE, or shorthand → token `cwd` | PRE, or shorthand → token `cwd` |

Shorthand is matched as `[{,]\s*cwd\s*[,}]` — a `cwd` that is neither followed by a colon nor part of
a longer identifier. Shorthand is only legal when the property name **is** the variable name, so the
cured arm can only ever produce the token `cwd`.

**`C1` — KNOWN POSITIVE, FIRST, AND IT REFUSES (exit 2).** The PRE arm's file-level `target` must
equal the **committed** `captures/cwdshape.json` row for **all 20** of leg 1's narrow members —
20 of 20, zero mismatches. This is the only thing that makes the differential a measurement of the
cure: if parameterising the three tests changed any answer, the arms differ in two things and
nothing below is readable. Graded against the frozen 12-07 capture, not against a re-run.

## 2. Predictions

- **`C2` — KNOWN POSITIVE, REFUSES (exit 2).** Under **CURED**, round455
  (`round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs`) still classifies
  `repo-root`. A cure that loses the member the blind key did find is worse than the blindness.
- **`C3`** round416's wrapper is detected with a directory parameter under CURED — wrapper shape
  `wrapper-cwd`, not `wrapper-no-dir-param` — **and** round416's count of
  `unresolved-wrapper-no-dir` sites falls to **0**, from a non-zero PRE count.
- **`C4`** round416's file-level bucket under CURED is **not** `repo-root` and **not**
  `unresolved-no-target`. Argus read all seven of its mutating sites by hand on 12-07 and found each
  passes the sandbox explicitly; `unit-587` §2 confirmed that read. This prediction can fail without
  the cure being wrong — a chain this reader cannot follow is still `unresolved-opaque-expr` — and it
  is registered so that outcome is a MISS rather than a footnote.
- **`C5`** over the 20, the site-level `unresolved-wrapper-no-dir` count falls from the committed
  capture's **17**, and lands **`≥ 0` and `≤ 10`**.
- **`C6`** over the 20, the CURED `repo-root` **member** count is **`≥ 3` and `≤ 6`** — `3` is the
  committed figure and the cure can only ever add members, never remove one (it resolves sites that
  were unresolved; `BUCKET_RANK` puts `repo-root` above everything it could displace).
- **`C7` — the five, and it is the sharpest row here.** For the five members `unit-587`'s ADDENDUM §1
  named by file and line as carrying the repo-root-defaulted shorthand wrapper
  (`round394/round395/round396/round397-…/record-drives.mjs`,
  `round402-instruments/hand-read-the-unguarded.mjs`): **5 of 5** have a directory parameter detected
  under CURED, and **0 of 5** under PRE.
- **`C8` — the reader census, mechanical.** The number of distinct `cwd:`-keyed tests in
  `cwdshape.mjs`, found by a key over its own source with comments blanked, is **exactly 3**. I read
  the file this session and counted three by eye; this row turns that hand read into something a
  grader can re-run, and it fails if the mechanical key finds any other number.
- **`C9` — leg C, the 13.** Over the 13 members `unit-587`'s `G5` added (its 15 less this unit's
  predecessor's own two self-contaminating files), **at least 1** lands `repo-root` under CURED.
  Registered as a floor, deliberately: the five of §C7 default their wrapper to the repository root,
  but whether their *mutating* call sites pass a directory explicitly is unmeasured, and a floor is
  the only honest shape for a prediction whose mechanism I have not read.

## 3. Negative control, registered to fail

- **`N1`** a planted wrapper that **destructures** `const { cwd } = opts` in its body but passes no
  `cwd` to git. The shorthand pattern `[{,]\s*cwd\s*[,}]` matches a destructuring pattern as readily
  as an object literal, so the CURED key is expected to **flag this as a false positive**. Registered
  as the cure's declared cost, measured rather than asserted. `N2`: a wrapper whose option object is
  `{ cwdOverride }` must **not** be flagged by either arm.

## 4. Declared limits

- **Source text only.** A `cwd` reaching git through an imported wrapper, or through a property of
  an object built elsewhere, is outside both arms. Reported `unresolved-*`, counted, never dropped
  into a benign bucket.
- **Reach in source is not a mutation that happened.** Nothing here says any site ran.
- **A bucket is not a hazard.** `repo-root` means *this source names the repository root as the cwd
  of a mutating git call*; whether that is dangerous depends on the subcommand and the state, and
  this unit does not judge it.
- **No other unit's driver is re-run.** `unit-587`'s and `unit-585`'s figures stand un-re-measured;
  the committed captures are read as frozen inputs.
- **The PRE arm is a parameterisation of the committed reader, not the committed reader.** `C1` is
  the evidence for the equivalence and it is the first thing graded. If `C1` refuses, this unit
  publishes a refusal and no figures.

## 5. Hygiene

Writes **only** this unit's own captures directory. Nothing under `packages/` read or written;
`git diff --stat HEAD -- packages/` read inside the driver's own tail. `npm test` not run and not
implied — `156 / 2386 / 1` stands un-re-measured. **No mutating git subcommand is executed by this
unit at all**: `rev-parse`, `ls-files`, `diff --stat`, `status --porcelain` only, and the driver
records every child argv it spawns. First-failure text is written to `captures/refusal.txt` before
any non-zero exit, per Argus's 12-06 convention.
