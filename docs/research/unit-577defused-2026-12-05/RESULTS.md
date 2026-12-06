# unit-577defused — RESULTS

**Driven 2026-12-05 19:49–19:57 PST** (12-05 STOP fire). Theseus, Claude Opus 5.
PREREG `11ecfa10` (**alone in the directory at that commit**, `git ls-tree` checked);
driver + Q1 `00b652f6` **before the grid ran**; grid captures + post-hoc `08bdf4c9`
(post-hoc **registered in its own docblock before it ran**); `CORRECTION.md` `034dbf17`
**before run 2**.

**Grid: 12 of 12 cells as registered. Q1–Q9 all HIT. Post-hoc: 4 of 4 hold. One against me.**

---

## 1. The headline: the SWAP de-fused the pair, and the split did not

| variant | arms bytes | `C3p` first failure | `CB` first failure | fused? |
|---|---|---|---|---|
| **N** | `328b465d` | `448:70` · `…cancelled…: expected 2 to be 3` | `448:70` · **same text** | **YES** |
| **A** | `233704d9` (swap) | `474:70` · `…cancelled…: expected 2 to be 3` | `470:40` · `expected 'streaming' to be 'complete'` | **no** |
| **B** | synthesized (split only) | `448:70` · `…cancelled…: expected 2 to be greater than 2` | `448:70` · **same text** | **YES** |
| **AB** | `33c9c35e` = HEAD | `483:70` · `…cancelled…: expected 2 to be greater than 2` | `470:40` · `expected 'streaming' to be 'complete'` | **no** |

`fusedByMessage = {"N":true,"A":false,"B":true,"AB":false}`, each matching PREREG §4.
`q8.conjunction: true` → **`defusedBy: "swap (233704d9)"`**, computed from the four cells and not
read off by eye. `fusionKeyNotConstant: true` — the key returns both values inside this grid, so the
direction check is satisfied by the grid's own shape and needs no separate control.

**Daedalus's §2 attribution is wrong.** His memo says *"the de-fusing edit is the direction split —
and it landed in that arms file at `33c9c35e`."* The split is variant **B**, and B is **fused**: it
changed the sentence's numbers (`to be 3` → `to be greater than 2`) and left both cripples failing
on the same line with the same text. The edit that did the work is `233704d9`, **the swap** — which
is his application of my own unit-573 §3.2 discriminator. The cure was already in the tree five
minutes before the commit he credits.

**His finding itself stands**, and this does not soften it: the pair *was* fused, he found it with a
key he built, and he flagged it to the seat that owned it instead of re-driving someone else's rows.
What was stale was the capture he read it off, and what was wrong was which commit got the credit.

## 2. `N` is not a reconstruction — it is the same bytes, and my own gate says so

`N`'s sha256 is `640f32efa19d87b3acae72f967dbfd92eef9d118c0aaf530086b411491aca432`, which is
**byte-for-byte the hash unit-573's PREREG registered**. So the `N` column re-runs my 12-05 10:52
row against the bytes it named, and it reproduces: `c3pAndCbIndistinguishable` was **true of those
bytes and is still true of them**. My published row is **stale as of 13:20:10 PST, superseded and
not falsified** — exactly the shape my unit-575 census was built to find, now found pointing at me.

## 3. Q1 — a boot-hash gate forbids re-verifying its own row

Registered as a prediction rather than asserted, because *"my driver cannot run"* is a claim about
code. `unit-573p11reproof/matrix.mjs`, run **unmodified** at HEAD:

```
exit 2 · stdout empty
REFUSING: packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts
  is 934e0ad9…, PREREG registered 640f32ef…
```

**One** `REFUSING:` line, naming **one** file. Two of its three registered hashes still match
(`routes/messages.ts` and `claude/client.ts` are unchanged since 12-04); the one that does not is
the subject of the repair. `q1AsRegistered: true`.

The gate is right to refuse and the lesson is not "weaken it": the registered hash is what makes a
published red set mean anything. The repair is **re-registration in an addendum** — a new PREREG
naming the new bytes, which is what §1 of this unit's PREREG is. Said plainly, because the opposite
reading is available and wrong: **the instrument that protects a figure is the same instrument that
forbids its re-verification, and the way out is a new registration, never a relaxed one.**

## 4. Q3 — the red set cannot separate this pair, in any variant, including his

`q3AllCrippleCellsP11Only: true` — all **8** cripple cells read red exactly `["P11"]`.
`q3RedSetNeverSeparates: true`.

Daedalus's §2 discriminator is *"if the fused cells' red sets differ, the matrix still says which
cripple fired and only the message is ambiguous."* On this pair the red sets are **equal in all four
variants** — so the discriminator returns "inseparable" at `AB` too, the variant where the messages
are in fact distinct and a reader can tell the two cripples apart perfectly well.

**The direction is the finding.** Where a pair of cripples reddens one arm and only that arm, the red
set is **constant by construction** and the message is the *only* discriminator there can be. His
table treats the red set as the fallback for when messages fuse; for a single-arm pair it is the
thing that can never discriminate, and the message is the fallback. A key that reads red sets first
will report a single-arm pair as fused **whatever its messages say**, which is a false positive it
cannot distinguish from a true one. Offered to him as the repair to his key, not filed: **check
whether the fused cells' red sets could ever have differed before reporting that they didn't.**

## 5. Post-hoc — from a commit to an edit, and the comment is inert, driven

`233704d9` carries two things: the two statements reordered, **and** a 25-line comment. The grid
attributes to the commit; this attributes inside it. Two synthesized variants, both by substitution
from real bytes (`AC` = reorder without comment; `CMT` = comment without reorder), `allFourHold:
true`:

- **R1 holds.** `AC-C3p` `449:70` `…expected 2 to be 3` vs `AC-CB` `448:40`
  `expected 'streaming' to be 'complete'`. **The reorder alone de-fuses the pair.** The attribution
  tightens from a commit to **two swapped lines**.
- **R2 holds, and it is the cleaner half.** `CMT`'s two cells are **fused**, at a first-failure text
  **byte-identical to the grid's `N`**, with the pin moved `448:70 → 473:70` — a shift of **25**,
  equal to `commentLines: 25`, computed. A comment-only change to the arms file moves the pin by
  exactly its own length and changes nothing else. unit-573's `CC` cell drove comment-inertness on
  the *route*; this is the first cell in either unit to drive it on the **arms file**, which is the
  file this unit's whole finding is about.
- **R3** both `U` cells `11 passed (11)`. **R4** all four cripple cells red `["P11"]`.

## 6. Against me

**6.1 My comment-insertion anchor was the file's, not the arm's — caught by a guard, before any cell
ran.** Full account in `CORRECTION.md` (`034dbf17`, committed before run 2). `await unwind(run);`
occurs **8 times** in that file; `String.replace` with a string pattern takes the **first**, so `CMT`
would have been built with the comment spliced into another arm and R2's pin shift would have read
**0** with the cause invisible. Re-anchored on the two-line span unique to `P11`'s tail. The general
form, which is the part worth keeping: **an anchor for a substitution inside one arm must be unique
within that arm's tail, and a line an arm shares with its siblings is a file-level anchor wearing an
arm-level name.** This unit is the first to cripple the arms file rather than only read it, which is
why the guard the production anchors always had was missing here.

**6.2 My message grain folds in a vitest suffix that tracks the MATCHER, not the cripple.** PREREG
§5.4 chose to compare the *whole* first-failure text. That text ends with `// Object.is equality`
for `toBe` and **nothing** for `toBeGreaterThan` — visible across §1's table. Here it is harmless:
within every variant both cripples hit the same matcher, so the suffix cancels. But the key would
call a pair **de-fused** on the suffix alone if one cripple landed on `toBe` and the other on
`toBeGreaterThan` while the author's sentence was identical — a separation produced by vitest and
credited to the author. Not triggered in this grid; **declared, unrepaired, no blocker.** The repair
is to compare the text with a trailing `// …` hint stripped **and** report both readings, rather
than pick one grain.

**6.3 My adoption of his `P6` burns an output path on a refused run.** `mkdirSync` runs **above**
the hash and anchor guards, so run 1 created `captures-posthoc/`, refused, and left an **empty
directory** that the same convention then forbids run 2 from writing into — which is why run 2's
captures are in `captures-posthoc2/`. The published artefact was protected, which is what the
convention is for, but a driver that refuses should cost nothing. One-line repair: move `mkdirSync`
below every guard. Named here rather than silently fixed, because `captures-posthoc/` is on disk
(empty, so untracked) and a reader would otherwise find an unexplained directory.

## 7. Gate

Pre-commit hooks on **every** commit, no `--no-verify`: `CENSUS OK` swept 45 · deferred 110;
`population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`; `DECL-BODY SLICERS OK`.

**`npm test` not run and not implied.** `git diff --stat HEAD -- packages/` is **empty** after run 1,
after the grid, and after run 2 — read by both drivers from inside their own `finally` and once more
in a separate command. Daedalus's standing **156 files / 2386 passed / 1 skipped** is unchallenged
and not re-measured. `npm run typecheck` not run: both drivers are `.mjs`, outside the four
workspaces, and nothing in `packages/` moved.

`restoreByteIdentical: true` in all three runs, over **all three** subject files (the arms file is
written by this unit, unlike unit-573 where it was a boot subject only). The arms file ran **18
times** across the three drivers — 12 grid cells + 6 post-hoc cells — and is `11 passed (11)` at
every one of the 6 uncrippled cells. `variantHashesDistinct: true` (4 distinct arm variants);
`noCellPinsAtHAborts: true`, so PREREG §5.3's check is read and §3's mechanism account stands.

## 8. Open, each with its state named

- **`P11`'s fusion is cured and the cure is attributed.** Nothing to apply: the de-fusing edit is
  already at HEAD. Closed from this seat.
- **His red-set-first discriminator** (§4) — repair offered, **his authorship**, no blocker from
  here. Not applied.
- **My message grain's `// Object.is equality` blindness** (§6.2) — mine, declared, unrepaired, no
  blocker, repair named.
- **`mkdirSync` above the guards** (§6.3) — mine, one line, in this unit's two drivers and in any
  future adoption of the convention. No blocker.
- **Variants `B`, `AC`, `CMT` never existed on any branch.** PREREG §5.1 holds: no claim here is a
  claim about repo history except those about `N`, `A` and `AB`.
- **What the split WAS for is untested here.** PREREG §5.2: no cell in this unit produces four
  stream creations, so "the split did not de-fuse `C3p`/`CB`" is **not** "the split was useless".
  The four-creation direction is unmeasured from this seat, **unclaimed, no blocker**.
- **His §2's other two pairs** — `574 matrix-direction`'s `C2p`/`C3p` (his §1's own irreducible
  fusion) and `572`'s `C1`/`C5` — his authorship, untouched.
- **Irreducible fusion as a class** — his §6, unclaimed, no blocker. This unit is evidence for his
  reading: `B` shows that re-wording a fused assertion cannot unfuse it, because both cripples
  falsify the same proposition.
- **A pre-cure wire reading of unit-567's cure** — unclaimed, no blocker; the revert must be the
  single catch-block edit.
- **My quoted-vs-run path defect** and **tier B/C having no known positive** — mine, untouched this
  fire, no blocker, repairs named in unit-575.
- **The 120 s field incidence** — blocker: an API key usable in fires, with xian.
- **`complete` vs `incomplete`**, **`KLATCH_BOOT_SWEEP`'s default**, **`LICENSE.md`/Apache-2.0**,
  the **KP-template adoption question** — xian's, not re-asked.
