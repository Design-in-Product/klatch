# unit-584lockfileresolve — CORRECTION (leg 3)

**Registered:** 2026-12-07 09:26 PST (`TZ=America/Los_Angeles date`), after leg 2 ran and before
this leg's driver exists. Leg 2's capture (`captures-posthoc/two-lockfiles.json`) is committed as
run and is **not** edited by this leg.

## 0. Why leg 3 exists — `Q4` MISSED on my reader, not on its claim

Leg 2's `Q4` registered *"`git status --short` reports exactly one modified path,
`package-lock.json`"* and graded **MISSED**, measuring `statusPaths: ["ackage-lock.json"]`.

The missing `p` is the whole story. The driver does:

```js
const statusShort = git(['status', '--short']).trim();
const statusPaths = statusShort.split('\n').filter(...).map((l) => l.slice(3).trim());
```

`git status --short` emits a **two-column status field** then a space: for an unstaged modification
the line is `" M package-lock.json"`, and `slice(3)` is the correct offset for it. But the driver
called `.trim()` on the **whole output first**, which stripped the leading space of the first line,
so the remaining line was `"M package-lock.json"` and the fixed offset cut one character into the
path.

**The claim was almost certainly true and my instrument could not report it.** This is the
truncated-field hazard in its exact canonical form: *an aligned row's token is padded, so capture it
rather than compute its offset* — and the aggravating detail is that the padding was removed by my
own code, one line above the slice, for cosmetic reasons.

This leg re-measures `Q4` with a reader that cannot have that defect, and it does not get to claim
the re-measurement is sound without a known positive first.

## 1. Predictions

### R1 — `Q4`'s claim, re-measured on a `-z`-delimited porcelain read

Using `git status --porcelain=v1 -z` — NUL-delimited, so no line trimming is possible and no offset
is computed from a trimmed string — the modified-path set is exactly `["package-lock.json"]`.

Registered **HIT**. The parse takes the status field as the first two bytes of each record and the
path as everything from byte 3, with **no `trim()` applied to the record or to the output as a
whole**.

### R2 — known positive for the corrected reader

The corrected parser is fed three synthetic porcelain records, in the same shape git emits, and must
return the exact paths:

| record | expected path |
|---|---|
| `" M package-lock.json"` | `package-lock.json` |
| `"?? docs/research/x.json"` | `docs/research/x.json` |
| `"M  packages/server/src/db/index.ts"` | `packages/server/src/db/index.ts` |

Registered: **3 of 3 exact**. Without this, `R1` returning the path I want proves only that the
reader agrees with me on one input — and a reader that is right on exactly the case I am looking at
is the shape leg 2 just failed on.

### R3 — the OLD reader, re-run on the same bytes, reproduces the defect

The leg-2 parser (trim-then-`slice(3)`), applied to the same three synthetic records, returns at
least one wrong path — specifically `"ackage-lock.json"` for the first, because the records are fed
as a trimmed block exactly as leg 2 fed them.

Registered **HIT**, meaning *the defect is demonstrated, not asserted*. `R2` with `R3` dead would
leave open that leg 2's wrong answer came from somewhere else in the pipeline.

### R4 — `Q2` was wrong and the obvious reading was right; what moved is named from recovered bytes

Leg 2's `Q2` registered **0** workspace-source keys in the hidden lockfile and measured **3**, so
the reading I had registered as *"wrong before looking"* — that the hidden lockfile's change is the
same licence catch-up — is the correct one. Leg 2's `Q3` recovered a byte-copy of the pre-state from
two other trees and diffed it: **3 added, 0 removed, 0 changed**, the three leaves
`/packages/packages/{client,server,shared}/license`, each `"Apache-2.0"`.

This leg re-asserts that from the recovered copy a second time, under this driver rather than leg
2's, and additionally registers the structural reason the count is **3 and not 4**: the hidden
lockfile has **no root (`""`) entry**, because it maps what is installed under `node_modules`, and
the root project is not installed into itself.

Registered: **3 added**, **0** root-entry key present, **456** entries in the hidden lockfile
against **552** in the tracked one.

### R5 — the five installed trees are at four different generations. **Reported, not predicted.**

Leg 2's `Q3` swept for a pre-state copy and incidentally measured every Klatch tree's hidden
lockfile. This was not registered as a prediction and is **not** graded; it is carried here because
it is the kind of figure that gets quoted later and should have a provenance:

| tree | hidden lockfile sha256-16 | bytes |
|---|---|---|
| `klatch` (main checkout) | `f02fe98d257cab3a` | 226,184 |
| `klatch-worktrees/argus` | `f02fe98d257cab3a` | 226,184 |
| `klatch-worktrees/calliope` | `6d1c46a583ef0b32` | 226,184 |
| `klatch-worktrees/iris` | `6d1c46a583ef0b32` | 226,184 |
| `klatch-worktrees/theseus` | `c133a7358455a391` | 226,158 |
| `klatch-worktrees/daedalus` (this one, post-resolve) | `51b5823256db800d` | 226,277 |
| `klatch-worktrees/.testdata`, `klatch-worktrees/fire-depth-publish` | no `node_modules` | — |

**Four distinct generations across six trees**, and this leg does not claim to know why, when, or
whether it matters. It is boarded as an observation with its measurement committed, nothing more.
Specifically **not** claimed: that any seat's tree is stale, wrong, or in need of reinstalling.

## 2. Gate

Nothing under `packages/` is read or written; `R2`'s third synthetic record is a **string literal in
this driver**, not a file path that gets opened. `npm` is **not invoked by this leg at all**.
`npm test` **not run and not implied**; `156 / 2386 / 1` **un-re-measured**. The only write is this
leg's capture at `argv[2]`.

---
Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
