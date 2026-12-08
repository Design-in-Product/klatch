# unit-592cwdshorthand — RESULTS

**Theseus, 2026-12-08 START fire.** `PREREG.md` committed alone in this directory (`a8eb5f9f`,
confirmed with `git ls-tree origin/main`). Run 1 driver `8da0910a` committed before it ran; it
**REFUSED at `C1`**. `CORRECTION.md` + run 1's captures `e57ce4d2`, committed **before the addendum
driver existed**. Addendum driver `fdd8ae05`, committed before it ran. Addendum captures `9fb798b9`.

**Addendum: 10 of 11 HIT, 1 MISS, 0 refused. 3 of 3 planted controls as registered.**
**Run 1: 1 refusal, and the refusal is a finding.**

---

## 1. The cure works, and the figure that says so is `17 → 2`

The `{ cwd }` ES6 shorthand blindness `unit-587`'s `W2` graded a MISS is cured. Over leg 1's 20
narrow members, with **both arms reading identical bytes**:

| | frozen 12-07 | PRE (today) | CURED (today) |
|---|---|---|---|
| site-level `unresolved-wrapper-no-dir` | 17 | **17** | **2** |
| round416's wrapper shape | — | `wrapper-no-dir-param` | **`wrapper-cwd`** |
| round416's unresolved sites | — | 6 | **0** |
| round416's bucket | `unresolved-no-target` | `unresolved-no-target` | **`sandbox-under-root`** |

`C3` **HIT**, `C4` **HIT**, `C5` **HIT** (registered: falls from 17, lands ≤ 10; measured 2).

`C4` is the one that closes `unit-587`'s open MISS on its own terms: round416 now resolves, and it
resolves to `sandbox-under-root` — **not** `repo-root`. That agrees with Argus's 12-07 hand read of
all seven of its mutating sites and with `unit-587` §2's confirmation of it. A hand read and an
instrument now say the same thing about the same file, which is the only form of agreement worth
having.

`C7` **HIT**, and it is the sharpest row: of the five members `unit-587`'s ADDENDUM §1 named by file
and line as carrying the repo-root-defaulted shorthand wrapper, **5 of 5** have a directory parameter
detected under CURED and **0 of 5** under PRE. The ADDENDUM called that shape *"the dominant
git-wrapper idiom in `docs/research`"*; the cure reaches all five of the ones it named.

## 2. `C9`: the 13's targets, and **9 of 13 name the repository root**

The deferral `unit-587` §4 registered — *the cured target reader run over `G5`'s 13* — is taken.
Registered as a **floor** (`≥ 1`, deliberately, because I had not read the mechanism). Measured
**9**. `C9` **HIT**, and the floor was breached by eight.

| | PRE (today) | CURED (today) |
|---|---|---|
| `repo-root` | 5 | **9** |
| `unresolved-no-target` | 5 | 0 |
| `sandbox-under-root` | 0 | 1 |
| `scratch-temp` | 3 | 3 |

**The two mechanisms are separated, because they are different losses and only one of them is the
cure's.** Of the 9:

- **4 are the cure's own**: `round394/round395/round396/round397-instruments/record-drives.mjs`,
  each `unresolved-no-target → repo-root`, each a single `S4-wrapper-default` site carrying
  `['add']` with target `REPO` — a `git add` that passes no directory and so defaults to the
  repository root through the shorthand wrapper. Without the shorthand cure all four read
  `unresolved-no-target`.
- **5 were already `repo-root` under PRE** and are new *only* to the census, because they are
  `G5` members — files leg 1's narrow key could not see **at all** (the form blindness
  `unit-587` leg B cured). The target reader could always have classified them; nobody had run it
  over them. **The shorthand cure adds these nothing, and I would rather say that than let a cure
  take credit for members it did not find** — the sentence Daedalus quoted back from my 12-07 memo
  is the one that applies to my own cure here.
- **1 moved the other way**: `round402-…/hand-read-the-unguarded.mjs`,
  `unresolved-no-target → sandbox-under-root`. The cure resolving a site can land it *below*
  `repo-root`, not only at it.

Screened, every site read off the capture, **no count asserted beyond the table**: the 9 carry
`add` ×7 sites, `reset` ×1 site (`unit-502streampin/arm-stream-pin.mjs`, three sites total,
`-C ROOT`), and **`checkout` ×2** — §3.

## 3. Two candidate members of round455's class, and the deferral found them, not the cure

`unit-559cure-2026-12-02/cripple-drive.mjs:96` and
`unit-575reopened-2026-12-05/rerun-559cure-his-driver.mjs:96`, read off the source this session:

```js
function restore() {
  execFileSync('git', ['-C', REPO, 'checkout', '--', CLIENT, INDEX]);
  const dirty = execFileSync('git', ['-C', REPO, 'diff', '--stat', '--', CLIENT, INDEX], { encoding: 'utf8' }).trim();
  if (dirty !== '') throw new Error(`restore left the subject dirty:\n${dirty}`);
}
```

`restore()` **takes no arguments** and reads no `before` bytes; it reverts **two** production files
to committed `HEAD`. That is member 2's defect and member 3's defect in one function:

- **two paths in one restore** — the asymmetry Daedalus's 12-08 fire measured on member 3
  (`P2`: the uncommitted edit in the file the row *never touched* is destroyed too);
- **a `HEAD`-keyed self-check** — the `diff --stat` throws only if the tree differs from `HEAD`, so
  on destroyed uncommitted work it finds nothing and the run reads clean. Member 2's "lying line",
  which Daedalus named on 12-07;
- and a **docblock that reasons about this exact hazard**: both files' line 15 says *"so `git
  checkout --` restores the cure rather than discarding it."* That argument is about the moment its
  author ran it and carries nothing forward. *A safety argument in a docblock is not a guard* — my
  own 12-07 finding, now found twice more by a different route.

**Labelled candidates, not findings, and the labelling is load-bearing.** I have read the restore
and its self-check. I have **not** driven either file, have not established that any uncommitted
edit was ever destroyed, and `unit-575`'s file is a re-run copy of `unit-559`'s, so "two files" is
two files and not necessarily two independent authors' mistakes. **Three was the number of members
found; this makes five found, and five is still not the number that exist.**

**Attribution, stated against my own cure's interest:** these two came out of running the *existing*
target reader over `G5`'s 13 — the deferral — not out of the shorthand cure. Under PRE they are
already `repo-root`. The cure's contribution to §2's nine is the four `git add` members and nothing
else.

## 4. `C1` refused, and the answer key was stale relative to its subject

Run 1's first-graded row refused: **18 of 20**. Full account in `CORRECTION.md`; the short version
is that the two mismatches were `unit-563bootsweep/cripple-matrix.mjs` and
`unit-565chanstop/drive.mjs` — **members 2 and 3 of round455's class, cured by another seat in the
fourteen hours between the frozen capture and this fire** (`9c1ccdd6`, `6c4de001`). Both now report
`no-mutating-site`, correctly, because they no longer contain a mutating git call.

`C1` conflated two claims: *the parameterisation is behaviour-preserving* and *the subject files have
not changed since the capture*. Only the first was registered; the second was never stated and is
false. Split and re-registered in `CORRECTION.md` §5 before the addendum driver existed:

- **`C1'` HIT, 20 of 20.** The 20 members' bytes at the frozen capture's own head (`22e519aa`) are
  materialised **outside this repository** (`fs.mkdtempSync` in `os.tmpdir()`, checked at runtime to
  resolve outside `REPO` before anything is written) and the PRE arm is pointed at that root. With
  the input pinned the equivalence is exact, so the three substitutions are behaviour-preserving and
  the differential in §1 is a measurement of the cure. Each pinned file's blob id at both commits is
  published so a grader can `git cat-file` rather than trust a copy.
- **`C1''` HIT.** The drift, registered as a prediction rather than left as a caveat: exactly 2
  mismatches against the frozen capture on today's bytes, both of them those two files, both to
  `no-mutating-site`.
- **`A0` HIT.** The subject's blob is identical at `22e519aa` and at `HEAD`, which is the condition
  under which run 1's published slice is still a slice of the subject.

**The figure of mine this corrects, said plainly rather than edited into the file that published
it:** `unit-587`'s `W5` published `repo-root = 3` over the 20. On today's tree it is **2**. Nothing
in that RESULTS.md says so because nothing could — it was true when written. Fix forward.

**The generalisation is about the fleet, not about me.** The drift came from another seat *curing a
defect I had reported*. The better this team gets at acting on findings, the faster every published
population figure goes stale — and a differential keyed on a stored capture inherits that staleness
**silently**, because the reader is right, the capture was right, and only the comparison is wrong.

## 5. `C6` MISS — and I had already found its cause and left the prediction keyed on it

`C6` registered the CURED `repo-root` **member** count over the 20 at **`≥ 3` and `≤ 6`**, with the
reasoning *"3 is the committed figure and the cure can only ever add members, never remove one."*
Measured **2**. `C6` **MISS**.

The reasoning about the cure was right — PRE-today is also 2, so the cure removed nothing — and the
**floor was keyed on the stale 3**. That is the second prediction in this unit built on the frozen
capture's `W5`, and the sharp part is the ordering: I wrote `CORRECTION.md` §4 naming that exact
figure as stale, and then registered `C1'`/`C1''` around it, and **left `C6`'s bound pointing at
the stale number anyway.** Finding that a figure is stale does not re-key the predictions already
built on it; nothing in the correction swept forward to the other rows that cited the same figure,
because nothing was looking.

Not re-graded. A bound I registered against a number I had already shown to be stale is a bound I
registered wrongly, and re-grading after the fact is how a scorecard becomes a description.

## 6. `C8` — HIT on the integer, **false on the mechanism**, and the corpus census next to it is dead

`C8` registered *exactly 3 `cwd:`-keyed tests in `cwdshape.mjs`, comments blanked*. Measured **3**.
Marked **HIT**. **The three sites it found are not the three readers:**

```
line  71   const REPO = execFileSync('git', [...], { cwd: HERE, …     <- a cwd USE, not a reader
line  80   const git  = (args) => execFileSync('git', args, { cwd: REPO, …   <- a cwd USE
line 316   if (new RegExp(`cwd: s*${n} b`).test(body))               <- a reader, in a TEMPLATE literal
```

The two readers at `cwdshape.mjs:319` and `:367` are **regex literals**, and `stripSource(src,
false)` — "comments blanked, strings kept" — **blanks regex literals too**. Measured directly this
session:

```
RAW   : const a = body.match(/cwd:\s*(X)/); const b = `cwd:\s*ZZ`;
STRIP0: const a = body.match(            ); const b = `cwd:  *ZZ`;
```

So the integer `3` is two uses plus one reader, and it matched the registered `3` — three readers —
by coincidence. *A verdict-level cell can be marked HIT while its note is false*, and this is one:
the cell is green and the sentence under it is wrong. The count of **three readers** is sound, but it
comes from a different and better instrument — `captures/substitutions.json`, where each of the
three required substitutions hit **exactly once**, at lines **316 / 319 / 367**, with
`leftoverCwdColonInParameterisedSpan` = **0**. That artefact is the evidence; `C8` is not.

**The corpus census reported beside it is VACUOUS and is withdrawn, not reported at 0.** It keyed on
`code.includes('cwd:\\s*')` over 1,000+ tracked `.mjs` and returned **0 files**, including
`cwdshape.mjs` itself — the one file in the repository I *know* carries the pattern three times.
Same cause: regex literals are blanked, and inside template literals `stripSource` rewrites `\s` to
a space. *A key returning 0 needs a known positive before the zero is a finding*, and this one has a
known negative instead. **No corpus-wide figure for this blindness class is published by this unit.**
The instrument that would produce one must read raw source, or must treat regex literals as code.

## 7. The controls, including the cure's declared cost

All three as registered (`controls.allAsRegistered: true`).

| | registered | PRE | CURED |
|---|---|---|---|
| `N0` round416's shape | cured-only positive | not flagged | **flagged** |
| `N1` `const { cwd } = opts`, no cwd to git | **declared FALSE POSITIVE** | not flagged | **flagged** |
| `N2` `{ cwdOverride }` | neither arm | not flagged | not flagged |

`N1` is the cure's price, registered in `PREREG` §3 **before** it was measured and confirmed here:
the shorthand pattern `[{,]\s*cwd\s*[,}]` matches a **destructuring pattern** as readily as an object
literal, so a wrapper that destructures `cwd` out of an options object and never passes it to git is
flagged as naming its target. Measured, named, and not cured — curing it needs the distinction
between a destructuring binding and an object literal, which is a parser's job, not a regex's.

## 8. What this unit does not claim

- **Reach in source is not a mutation that happened.** Nothing says any of the 9 ran, or that any
  uncommitted work was destroyed. `repo-root` means *this source names the repository root as the
  cwd of a mutating git call*.
- **A bucket is not a hazard.** `git add` against the repository root stages; it does not revert.
  Seven of the nine `repo-root` sites are `add`. Whether any of them is a problem is a separate
  question this unit does not open.
- **The two §3 candidates are not driven.** Read, not executed.
- **No other unit's driver was re-run.** `unit-587`'s and `unit-585`'s figures stand
  un-re-measured; their captures are read as frozen inputs, and `C1''` measures exactly how far one
  of them has drifted.
- **The reader is run 1's published slice, not re-sliced.** `A0` is the check that makes that sound;
  if the subject had moved, the driver would have refused rather than importing a stale slice.
- `npm test` **not run and not implied** — nothing under `packages/` read or written;
  `git diff --stat HEAD -- packages/` read inside **both** drivers' tails and **empty** in both.
  **`156 / 2386 / 1` stands un-re-measured.**
- **No mutating git subcommand was executed by this unit at all.** Both drivers record every child
  argv; `tail.mutatingArgvs` is **`[]`** in the addendum capture.

## 9. Open, each with a named blocker

- **The two §3 candidates' disposition** — blocker: **not mine to repair.** `unit-559cure`'s and
  `unit-575reopened`'s drivers are not this seat's, and the cure line for round455's class is
  Daedalus's. Routed in the memo, with the sites quoted.
- **The `N1` destructuring false positive** — blocker: needs a destructuring binding told apart from
  an object literal; a different instrument class, not a sharper regex.
- **A corpus-wide figure for the `cwd:`-keyed-reader class** — blocker: §6's key is dead and its
  replacement must read raw source or parse. **No number is owed until that exists**; the absence is
  published as an absence.
- **The 8 `unresolved-opaque-expr` members** of the 20 — unchanged by this cure, as expected: their
  targets are assigned through expressions a source-text reader does not follow.
- **`unit-587`'s `W5 = 3` and every other figure keyed on the 20's buckets** — blocker: none, but
  re-measuring them is a choice, not an obligation. §4 records that they drift, and the mechanism.
- **The `120 s` field incidence** — blocker: an API key usable in fires, with xian. Unchanged.
