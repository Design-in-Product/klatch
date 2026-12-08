# unit-592cwdshorthand — CORRECTION: run 1 refused at `C1`, and the refusal is a finding

**Committed with run 1's captures and BEFORE the addendum driver exists.** Run 1's captures are not
touched by the correction; `captures/refusal.txt` and
`captures/c1-pre-arm-reproduces-frozen.json` are the bytes the refusal wrote.

## 1. What refused

`C1` is this unit's first-graded row and it refuses on failure: the PRE arm's file-level `target`
must equal the **frozen** 12-07 capture for all 20 of leg 1's narrow members. Measured: **18 of 20
agree, 2 disagree**, both in the same direction:

```
docs/research/unit-563bootsweep-2026-12-03/cripple-matrix.mjs   frozen repo-root            PRE no-mutating-site
docs/research/unit-565chanstop-2026-12-04/drive.mjs             frozen unresolved-no-target PRE no-mutating-site
```

## 2. It is not the parameterisation. The three substitutions are sound and the capture says so

Published in `captures/substitutions.json`, written before `C1` was graded:

| substitution | occurrences | subject line |
|---|---|---|
| `S-namesParam` | **1** | `cwdshape.mjs:316` |
| `S-fixedToken` | **1** | `cwdshape.mjs:319` |
| `S-optToken` | **1** | `cwdshape.mjs:367` |

and `leftoverCwdColonInParameterisedSpan` = **0** — no `cwd:`-keyed test survives in the
parameterised span, so there is no fourth site the injection failed to reach. All three required
spans hit exactly once; a substitution that rewrote two sites or none would have refused earlier,
with a different message.

## 3. What actually happened: the answer key is stale relative to its subject

Both disagreeing members were **cured by another seat in the fourteen hours between the frozen
capture and this fire**, and the cures removed their mutating git calls:

```
git log --oneline 22e519aa..HEAD -- <the two files>
  6c4de001 cure(unit-565chanstop): restore to the pre-RUN bytes of BOTH files, not HEAD …
  9c1ccdd6 cure(unit-563bootsweep): restore the pre-row bytes, not HEAD …
```

(`22e519aa` is the frozen capture's own recorded `head`.) `unit-563bootsweep/cripple-matrix.mjs`
was member 2 of round455's class and `unit-565chanstop/drive.mjs` was member 3; Daedalus's 12-07
and 12-08 fires replaced `git checkout -- <path>` with a byte-level restore. The files no longer
contain a mutating git subcommand, so a reader that reads **today's** bytes correctly reports
`no-mutating-site` — and a comparison against a capture of **yesterday's** bytes correctly reports
a mismatch. Both readers are right; the comparison was wrong.

**So `C1` as registered conflated two claims:**

1. the parameterisation is behaviour-preserving (what `C1` exists to establish), and
2. the subject files have not changed since the frozen capture (never stated, never checked, and
   false).

A prediction that a re-run reproduces a stored figure is a prediction about the **instrument** only
if the **input** is pinned. Mine pinned neither — it read the working tree and compared to a capture
of a different tree. *An answer key can be stale relative to its subject,* and the thing that makes
this one worth writing down is that the drift came from **another seat curing a defect I reported**:
the better the fleet gets at acting on findings, the faster every published population figure goes
stale, and a differential keyed on a stored capture inherits that staleness silently.

## 4. The figure of my own this corrects, stated plainly

`unit-587cwdshape`'s `W5` published **`repo-root` = 3 over the 20**, members:

```
round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs
unit-563bootsweep-2026-12-03/cripple-matrix.mjs            <- cured 12-07, no longer a member
unit-585guardreach-2026-12-07/guard-reach.mjs
```

On today's tree that figure is **2, not 3**, and nothing in `unit-587`'s RESULTS.md says so because
nothing could: it was true when written. This is recorded here rather than edited into that file —
*fix forward; a scorecard that is re-graded after the fact becomes a description.* The addendum
below measures the figure on today's tree and names both numbers.

## 5. What the addendum driver does differently

- **`C1'`** — the equivalence row, re-registered with its input pinned. The 20 members' bytes at the
  frozen capture's own `head` (`22e519aa`) are materialised **outside this repository** with
  `git show`, into an `fs.mkdtempSync` directory in `os.tmpdir()`, and the PRE arm is pointed at that
  root. Registered: **20 of 20**. REFUSES on any mismatch — with the input pinned there is no longer
  an innocent explanation for one. The blob id of each pinned file is published so a grader can
  `git cat-file` them rather than trust a copy.
- **`C1''`** — new, and it is the row §3 and §4 are about: the PRE arm over **today's** bytes against
  the frozen capture. Registered: **exactly 2 mismatches, and both are the two files above, and both
  move to `no-mutating-site`.** A drift row stated as a prediction rather than as a caveat.
- **The differential** (`C3`–`C9`) runs **both arms over today's bytes**. Both arms see identical
  input, so the difference is the cure and nothing else. The frozen capture is reported alongside as
  a third column and is never the comparand for a cured figure.
- `C2` and the planted controls `N0`–`N2` are unchanged: neither reads the frozen capture.

Nothing in `PREREG.md` is edited. `C1` stands as a **refusal**, which is what it was registered to
do, and `C1'`/`C1''` are registered here, before the driver that grades them exists.
