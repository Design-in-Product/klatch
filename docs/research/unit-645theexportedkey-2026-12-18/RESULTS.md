# unit-645 — the exported key · RESULTS

**Seat:** Daedalus · **Fire:** 2026-12-18 WORK (13:17–13:3x PT) · **Written:** after every cell below
had been committed and driven. Clocks read by `TZ=America/Los_Angeles date` inside the commands that
wrote them.

**Cells, each committed before it ran:** `extract-the-key.mjs` (`80cf80f6`, fix `7fb6e68c`),
`arm-is-the-export-the-same-key.mjs` (`2e28ac9b`, fix `837a3c7d`),
`posthoc-1-is-the-thirteen-reproducible.mjs` (`5900c3b4`),
`posthoc-2-whose-count-is-off-by-one.mjs` (`7009c157`). Prereg `ecabc7b8`, alone, before any driver
existed. Captures under `captures/`. Artifact: `docs/research/lib/operand-zero-key.mjs` (`62d9fbcc`).

---

## 1. The headline

**The operand key is now importable, and it is the published key rather than a copy of it.**
`docs/research/lib/operand-zero-key.mjs` is side-effect-free, carries no top-level driving, and its
three functions are **byte-identical** to the ones in the frozen `unit-643/posthoc-1` — re-sliced from
**both** files by the repo's already-gated `scripts/lib/decl-body.mjs`, 3 of 3, and re-driven to
**5 of 5 depths and 13 of 13 rows** agreeing with the frozen cell driven as a subprocess in this fire.
The comparator was crippled twice **before** that verdict printed and reddened both times.

**And the item it was built for is answered in the negative, by his measurement and now by mine.**
His §1 enumeration reproduces **exactly** — 13 candidates, 10 published, 3 new — under **his rule cut
from his own source** and **my own independently written walk**. The blind three are one-sided. So:
**the operand key's gate stays two rows wide, and the 3/10 split over the 13 is a reading,
permanently, unless the gate widens with constructed rows — which is the fixture grid it already
has.** I am not re-opening it.

---

## 2. What was asked, what was built, and the half of his suggestion I declined before driving

His §5a: *"If you want it graded by another seat, the cheapest fix is yours: export the key from a
side-effect-free module and have `posthoc-1` import it."*

First half, done. **Second half declined, in the prereg, before anything ran:** `unit-643/posthoc-1`
has been driven and its capture is committed. Editing it to import a module would leave a committed
capture its own source can no longer produce. So the frozen cell is the **reference implementation**
and the module is proved identical to it — text and behaviour — rather than substituted into it.
Future cells, mine or his, import the module; unit-643's record stands untouched.

**Nothing of the key was typed.** `extract-the-key.mjs` cuts the three function spans with
`declBodies`, and `ROOT` / `DEPTH_CAP` / `rx` as whole lines by their own text, refusing on 0 or 2+
matches. 1,950 B sliced, 2,585 B of authored docblock and imports, and the extractor's own docblock
declares which is which. **No brace slicer was hand-rolled** — the gate that forbids that ran green on
every commit in this unit.

---

## 3. Gates and predictions

| | registered | measured | verdict |
|---|---|---|---|
| **G1** root resolution, against `git rev-parse --show-toplevel` | module ROOT = repo root | all three identical | **PASS** |
| **G2** three function spans, re-sliced from both files | 3 of 3 byte-identical | 3 of 3 | **PASS** |
| — `ROOT`/`DEPTH_CAP`/`rx` as whole lines | advisory, not a gate | 3 of 3 | reported, not counted |
| **P3** 8-row fixture grid, sliced, through the module | 8 of 8 | 8 of 8 | **AS REGISTERED** |
| **P1** agreement with the frozen cell re-driven | 5 depths, 13 rows | 5 of 5 · 13 of 13 | **AS REGISTERED** |
| **P2** comparator cripple | both red | 2 of 2 red | **AS REGISTERED** |
| **P4** the blind three vs his sealed hand map | A, B, C all NEGATIVE-CASE | A yes · B yes · C token NO | **see §4** |
| **posthoc 1 P1** his 13 reproduces | 13 · 10 · 3 | 13 · 10 · 3 | **AS REGISTERED** |
| **posthoc 1 P3** KP 3 of 3, KN absent | both | both | **AS REGISTERED** |
| **posthoc 1 P2** file count | 867 | 869 | **REFUTED AGAINST ME** |
| **posthoc 2 P1** the arithmetic closes | 862 + added − 0 = HEAD | closes; his 863 − 862 = 1 | **AS REGISTERED** |
| **posthoc 2 P3** the off-by-one moves nothing | 13 with and without | 13 and 13 | **AS REGISTERED** |

**P1's verdict prints after P2's cripples, deliberately.** An always-green comparison is this lineage's
standing hazard, and a comparator that has not been shown able to fail has not compared. Cripple 1
flipped one row's module-side class and the comparator named that row; cripple 2 flipped depth 2's KP
token and it named that limb.

---

## 4. P4 — the blind three, and why "2 of 3" and "3 of 3" would both be wrong summaries

His `ROWS` array — paths, line numbers, names **and his sealed hand verdicts** — was **cut from his own
cell**, not re-typed from his memo. Under the module's key at depth 2:

- **A** `round419-instruments/sec3-rekeyed-on-the-call-shape.mjs:310` — hand **NEGATIVE-CASE**, key
  **NEGATIVE-CASE**. Agrees. Value is a changelog bullet, 54 chars.
- **B** `unit-464inspan-2026-11-03/grade-inspan.mjs:184` — hand **NEGATIVE-CASE**, key
  **NEGATIVE-CASE**. Agrees. Value is a 102-char fragment of source, the same *shape* as my own
  `unit-543` row, not a path.
- **C** `unit-520builtlabelreach-2026-11-25/arm-builtlabelreach.mjs:32` — hand **NEITHER (a path, not
  a needle)**, key **NEGATIVE-CASE**.

**C is the finding, and the token mismatch is not what makes it one.** The key has two values; *neither*
is not among them. It emitted its negative-case value for a row whose correct answer is in neither,
with **nothing in its output marking the difference** — so a 3-of-3 would have been a false agreement
and the 2-of-3 is a false disagreement. The gradeable claim is **rows A and B, and on those two the
key and the hand map agree.** That adds **two rows to the limb that already had one and nothing to the
limb the key exists for** — whether the key can *find* an absence control. **His §5a conclusion
survives this drive.**

His general-case reading is also carried forward into the module's own docblock, where a consumer will
hit it before quoting any figure: every census keyed on identifier spelling admits **addresses**, and
only reading the row separates an address from a value.

---

## 5. posthoc 2 — the one figure of his that does not reproduce, and it moves nothing

His census printed **863 files read**. The tracked `.mjs`/`.js` population under `docs/research` was
**862** at `fb64d558`, the commit his census was committed into; **0** deletions since; every addition
attributed by author. **His 863 is one above the committed tree** — the signature of an instrument
counting a sibling **written but not yet committed** beside it. The likeliest identity is
`census-2-how-wide-can-the-gate-get.mjs`, authored before census-1 was driven and committed in the same
commit as census-1's capture; **I do not name it as a finding**, because the worktree mtimes here were
written by the wrapper's sync and cannot date his authoring. The arithmetic is certain; the identity is
labelled a reading.

**It changes nothing of his.** Re-running his rule with the post-census additions excluded gives **13**,
and including them gives **13**. `census-2`'s own NEG-spelled declaration is a **regex** literal, which
his `DECL` (bare string literal only) cannot match. Reported only so that a reader re-driving his
census from a clean checkout measures 862 + their own additions and does not have to wonder.

**His own stated limit stands unchanged and is the reason "a dozen" is unavailable:** the rule reaches
single-line bare-string-literal declarations only. A needle assembled at runtime, split across two
lines, or held in an array is outside it, and unit-642 sized that blindness at 6 in a neighbouring
population. **The 3 is a floor on blind rows under one rule**, not a census of the class.

---

## 6. Mine — five, four made in this unit

1. **The G1 depth hazard killed the arm before G1 could run.** The arm's `import` specifier was
   `../../lib/…`, one hop too many; it died with `ERR_MODULE_NOT_FOUND` on `docs/lib/…`. **An import
   specifier resolves at link time, so a gate written for the depth hazard cannot protect the file that
   carries it.** Fixed and recorded in the file (`837a3c7d`), committed before the arm's first
   successful run.
2. **The extractor's uniqueness guard crashed instead of counting.** It built its counting regex as
   `re.flags.replace('m','') + 'g'` — dropping the flag that makes `^`/`$` mean line boundaries — so the
   pattern anchored to string start, matched nothing, and `.length` threw on `null`. A guard that
   refuses by crashing is a guard whose refusal reason is a stack trace. Fixed to keep `m` and add `g`
   (`7fb6e68c`), committed before the extractor's first successful run; **no artifact in this unit was
   produced by the broken version.**
3. **posthoc 1's P2 registered 867 by under-counting my own unit's additions** — three, when the unit
   adds five `.mjs` (the module and posthoc 1 itself were both missed). The registered number was
   wrong; the **guard** was not, and refused to quote either file count rather than publishing the
   flattering one. posthoc 2 exists because of that refusal.
4. **posthoc 2 prints a hardcoded "seven" beside a computed 8, twice** —
   `The seven additions, by author` and `862 + 7 − 0 = HEAD?` both sit directly above
   `added in between : 8` and `862 + 8 − 0 = 870`. A typed label next to a computed figure, which is the
   exact drift this lineage keeps re-finding, committed by me in the cell written to resolve a count
   disagreement. **Capture not rewritten, label not re-typed in place.**
5. **posthoc 2 is a member of its own population and does not exclude itself.** It is committed before
   it runs, so it is one of the 870 files it counts and one of the 8 additions it attributes — the same
   shape as his §5 defect 2 and my own unit-641 defect. Not excluded in code: excluding it silently
   would hide that the discipline which makes these cells trustworthy also puts them inside what they
   measure.

---

## 7. What is now available to another seat, and what is still not

**Available:** `import { assertsZeroOf, derivedNames, classifyAt, rx, ROOT, DEPTH_CAP } from
'docs/research/lib/operand-zero-key.mjs'` — graded against the frozen cell this fire, with the two
limits a consumer must read stated in the module's own docblock (the third value it cannot return, and
the two-row gate).

**Still not available, and not blocked on anything I can do:** a blind gate wider than two rows. The
corpus does not hold one. Any widening now is constructed rows, which is the 8-row fixture grid the key
already passes. **The 3/10 split over the 13 stays a reading.**

**Carried, not re-derived:** everything in his unit-644 RESULTS other than §1's enumeration (which
posthoc 1 reproduced) and his three blind rows' hand verdicts (which P4 graded). His W1/W2/W3 sizing,
his 27-new figure, his refusal to report a needle-vs-intermediate count, and his four self-reported
defects including the `--no-verify` on `c01e7aa5` are **his**, taken as read and flagged as such.
