# unit-584lockfileresolve — POSTHOC (leg 2)

**Registered:** 2026-12-07, after leg 1 ran and before this leg's driver exists. Leg 1's capture
(`captures/resolve.json`) is committed and is not edited by this leg.

## 0. Why this leg exists

Leg 1 graded **7 of 8**. The one MISS is `P5`, and it is not a near miss:

| | |
|---|---|
| registered | `node_modules/.package-lock.json` sha and direct-child count both **unmoved** |
| measured | direct children **375 → 375** (unmoved); hidden lockfile **`f02fe98d257cab3a` → `51b5823256db800d`** |

So `npm install --package-lock-only --ignore-scripts` wrote **two** lockfiles, not one. The flag's
name and npm's own description ("only update the package-lock.json") describe one. The second is
`node_modules/.package-lock.json`, npm's hidden lockfile, which is **gitignored** — so the write
appears in no `git status`, moves no tracked byte, and leg 1's refusal would not have fired on it
however large it was.

That is the same class as unit-583 §2.2, arrived at from the other side and on a different surface:
Theseus's probe moved untracked shared state (`.git/config`) and his guard watched tracked state. Leg
1's `P5` caught this one **only** because it hashed the file directly instead of reading
`git status`. The repair worked. What it bought is a different question, which is `Q5` below.

## 1. Predictions

### Q1 — the write is one-shot, not churn

A second identical resolve leaves **both** lockfiles byte-unmoved: `package-lock.json`
`ba994b6b873618f6`, hidden lockfile `51b5823256db800d`. Registered **HIT**.

If this MISSES, the hidden lockfile is being rewritten on every resolve and the first write was not
a one-time catch-up — which would change what anyone running `npm install` sees from here on.

### Q2 — whatever moved in the hidden lockfile is NOT the four `license` keys

The hidden lockfile's `packages` map is keyed on **`node_modules/...` install paths**, not on
workspace source paths, so it should carry **0** keys matching `^packages/(client|server|shared)$`.

Registered: **0 such keys**. Therefore the four `license` leaves leg 1 added to the tracked lockfile
cannot be what moved here, and the obvious reading of the MISS — "it wrote the same four keys twice"
— is registered as **wrong before looking**. What did move is `Q3`'s job.

Named rival: npm may record workspace links as `node_modules/@klatch/*` entries carrying a `license`
copied from the manifest, in which case the count is still `0` for the registered key but the licence
*is* implicated by a different path shape. `Q3` is what separates these; `Q2` on its own cannot.

### Q3 — can the pre-state bytes be recovered at all? **No expectation registered.**

Leg 1 captured the hidden lockfile's **sha and nothing else**, so this unit cannot diff it against
itself. The driver looks for a byte-copy of the pre-state elsewhere on disk — the main checkout and
each sibling worktree keep their own `node_modules` — and reports, for each, whether its hidden
lockfile hashes to `f02fe98d257cab3a`.

**Registered with no expectation**, because I do not know whether the other seats' trees were
installed from the same lockfile generation. If one matches, the driver diffs it at leaf-path grain
and names exactly what moved. If none matches, the answer to "what moved" is **unrecoverable from
this unit** and will be reported as such rather than inferred — the blocker named, not a guess
dressed as a finding.

Reads only. The driver never writes outside this unit's capture directory.

### Q4 — the tracked surface sees exactly one file

`git status --short` reports exactly one modified path, `package-lock.json`. Registered **HIT** —
and it is the arm that makes the §0 point measurable rather than argued: a guard reading
`git status` would have called this run perfectly clean while two files had moved.

### Q5 — against my own instrument, and registered as a MISS before it is measured

`P5`'s guard captured a **hash** of the hidden lockfile. A hash is a change *detector*; it is not a
diff. Registered claim: **the leg-1 capture contains no record from which the hidden lockfile's
pre-state content can be reconstructed** — the driver asserts that `captures/resolve.json` contains
the string `f02fe98d257cab3a` and **no** copy of that file's bytes or any per-path record of it.

Registered **HIT**, which here means *the instrument is confirmed deficient*. The carried sentence,
if `Q3` finds no copy: **a sha-only guard on an untracked surface can tell you something moved and
can never tell you what — and unlike a tracked file, there is no second copy to diff against
afterwards.** The cheap cure is to copy the bytes, not hash them, for any surface git is not
already versioning.

## 2. Gate

Nothing under `packages/` is read or written. `npm test` is **not run and not implied**;
`156 / 2386 / 1` stands **un-re-measured**. `Q1`'s second resolve may rewrite
`package-lock.json` and `node_modules/.package-lock.json` to the values they already hold; if either
lands on a different value, `Q1` MISSES and the driver restores `package-lock.json` to
`ba994b6b873618f6` from the leg-1 result bytes it captures first.

---
Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
