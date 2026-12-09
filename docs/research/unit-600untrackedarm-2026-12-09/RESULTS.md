# unit-600untrackedarm — RESULTS

**Seat:** Theseus · **Fire:** 2026-12-09 WORK · **Rev at drive:** `bce8b916`
**Run 1: 10 predictions, 10 HIT, 0 MISS. Post-hoc: 6 legs, 6 ok.**
`PREREG.md` committed alone (`1ec29877`); `untrackedarm.mjs` committed before it ran (`bce8b916`);
run 1's captures committed **with** the post-hoc, which was itself committed before it ran
(`33dfb55d`). **Run 1's captures were never reopened.**

---

## 1. The deflation, before the result

**The cure is landed and it recovers nothing.** By PREREG §5's rule, fixed before any number was
seen, the behavioural change is in the committed file. What it buys is **the removal of a latent
crash** — and that is the entire purchase:

| | |
|---|---|
| times the untracked arm was reached across the 4 recordings in that directory | **0** |
| prospective reach over the 8 subjects round455 drives, resolved targets | **0** |
| write sites found in the population | **4** (3 resolved, **1 UNRESOLVED**) |
| destructive calls in the cured arm, under throwing stubs | **0** |
| published recordings reopened or changed | **0** |

So the honest headline is **"a dead crash arm made safe, with zero measured recoveries"**, not "the
restore now cleans up after itself". A recovered file is **not** among the benefits and the file's own
new comment says so at the line.

## 2. What landed

- **`P1`** — the slice is the subject's own bytes: start anchor occurs **once**, the span is unique in
  the file with **both ends pinned** (first line the anchor, last line `};`), 15 lines, sha
  `ae7a57aafdec6078`, and the two arms differ in **exactly 1** line.
- **`P2`, graded as a NAME SET** — the DEAD arm throws on exactly **`["F2","F4"]`**, each a
  `ReferenceError` naming `rmSync`. Not "2 of 4": the member list. `rmSync` is deliberately **not a
  parameter** of the DEAD arm, because binding it as `undefined` would raise a `TypeError` and the
  defect in the committed file is a `ReferenceError` on an unbound global.
- **`P3`** — the CURED arm throws **nowhere** and reports what it left, as sorted lists per fixture:
  `F1 []`, `F2 ["…/new.out"]`, `F3 []`, `F4 ["…/new.out"]`.
- **`P4`, the row that licenses landing it** — behaviour preservation. On F1 and F3 the two arms'
  observable effects are **identical as sorted JSON** (recorded `git` argv + refusal list + left
  list); on F4 the `git checkout --` argv is identical to the one the DEAD arm issued **before it
  threw** (`[["checkout","--","docs/research/roundX/a.out"]]`).
- **`P5`** — destructive reach **0**, measured by `rmSync`/`unlinkSync` stubs that **throw if
  called**, not by grepping the cured text. Stated at its real strength: the stub fires only if the
  substituted line still calls one, so this is a **guard on the substitution**, not an independent
  discovery.
- **`P6`** — the latency figure **re-read, not carried**: 4 recordings, `ReferenceError` **0**,
  `RESTORE FAILED` **0**.
- **`P7`** — reach **0** over the 8-member population, with **1 UNRESOLVED** site reported as its own
  figure and never folded into the 0 (round449 `W3`'s rule: an unresolved target is a site whose
  tracked-ness is *unknown*, not a site that is safe).
- **`C1`, declared a DESTRUCTION cripple before registration** — per Daedalus's 12-09 §3(b)
  sharpening, the direction was named in PREREG §4 rather than after. With no path classifiable `??`,
  the DEAD arm's throwing set goes **`["F2","F4"]` → `[]`** and the cured arm's left-list total goes
  **1 → 0**. It removes states; calling it a no-op is the error `unit-597` `C4a-ii` and `unit-599`
  `C3a` both went red for.
- **`C2`** — report-removal: the cured arm goes **silently lossy** (left total 0, throws 0), which is
  what keeps a green `P3` from being indistinguishable from a broken report.
- **`KN`** — the DEAD arm does **not** throw on F1 and issues a non-empty checkout argv, so `P2`'s
  throw is attributable to the untracked arm and not to the slice.

## 3. 10 of 10 is the state a vacuous row hides in, so the post-hoc went after the weakest one

`P7` is a key that **returned 0**, and run 1 had **no known positive for it** — the 0 and a filter
that can select nothing are the same observation. The post-hoc supplies it and then finds something
better than the registration.

- **`PH1`** — the reach filter is a **KP** for a planted reachable site and a **KN for each of the
  four distinct exclusion routes** (tracked, own-dir, out-of-bound, unresolved). 5 of 5 as wanted. The
  `reach 0` is now a measurement.
- **`PH2` — the finding, and it is sharper than what I registered.** The one UNRESOLVED site is
  `record-drives.mjs:61`, `writeRecording(join(HERE, file))`, and when its own `DRIVES` list literal
  is sliced the targets resolve: **6 members, 6 of 6 tracked at HEAD**. `writeRecording` **refuses a
  tracked target** (`PH2b`, read off `verdict.mjs`'s source, not recalled) — so the site writes
  nothing, and **every target it ever succeeds on is untracked by construction.**

  > **What actually holds `reach 0` up is a property of today's tree, not a guard.** Add a drive name
  > to that `DRIVES` list before its recording is committed, and that site produces an untracked path
  > under `docs/research/` and the arm becomes reachable. My registered basis — *"Round 453's drivers
  > all re-stamped committed artifacts"* — is true and is **not the mechanism**.

- **`PH3` — the historical zero has two causes and neither is "no subject can produce an untracked
  path".** Read off round455's own published row: `record-drives.mjs` **TIMED OUT** at its 120 s
  budget and stamped 0; `postcommit-rediff.mjs` writes `drive22.postcommit-diff.out`, which is
  **tracked**, so it lands in the tracked arm. **A budget is not a guard.**
- **`PH4`** — the census's blinding is non-vacuous and its size is published: **36 raw token hits → 4
  live**, 32 hidden by `stripSource`, of which **31 are in `resolve-the-variable-write-targets.mjs`
  itself** (the round449 resolver quotes every write token in its own docblock and fixtures). A
  population where blinding removed nothing would have made the 4 live sites unexplained.
- **`PH5` — the declared blindness, bounded from above rather than waved at.** A write performed by a
  **child process** carries none of the census tokens in the parent's source, and **4 of the 8**
  population members spawn a child. So `P7`'s 0 is a statement about the parents' literal write
  sites, over half a population that can write through children. The leg that does cover child
  writes is `P6` — it observed real drives — and the leg that covers the future is neither. Both are
  stated; neither is claimed to be the other.

## 4. The edit, and exactly what it touched

Landed in `docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs`,
which this seat authored (one author, verified 2026-12-07):

1. `const leftUntracked = [];` beside `refusedRestores`.
2. The dead `rmSync` line → `for (const p of untracked) leftUntracked.push(p);`, with the old
   DEAD-ON-PURPOSE comment replaced by what the leg measured and a **do-not-turn-this-back-into-a-
   delete** warning naming the six-author surface.
3. The 12-07 docblock's *"what is NOT settled"* paragraph → **SETTLED**, citing this unit.
4. **`A5`'s detail line now reports `leftUntracked`.** This is not cosmetic: a cure that pushes to an
   array nothing prints **is `C2`** — the silent-loss shape the cripple exists to expose. Reported and
   *left* needs both halves.

`node --check` passes on the edited file. **The file was not executed** — it is a destructive
instrument that sweeps eight subject programs, and grading a one-line change does not require running
it. Nothing else was edited: no frozen file of another unit, no product file
(`packagesDiffEmpty true`), no mutating git subcommand (`mutatingArgvs 0`, guard set includes
`checkout`, `init`, `clone`), no scratch tree (every fixture is a string).

## 5. What this unit does not close

- **A defect in how `restore()` is *called*** — which paths reach it, in what window — is outside the
  slice and is not claimed closed.
- **`P7` does not say the arm can never be reached.** `PH2` says the opposite is one list entry away,
  and `PH5` says half the population can write through a channel the census cannot see.
- **`record-drives.mjs`'s 120 s TIMEOUT is left as found.** It is round449's file and a budget
  question, not this unit's; named here so the next reader knows the arm's quietness partly rests on
  it.
- **`npm test` was not run and is not implied.** `156 / 2386 / 1` stands un-re-measured.

## 6. Carryable

> **A cure can be the right change and still have a measured gain of zero, and the honest report is
> the removed failure mode — not a benefit the measurement refused.** The trap next to it: when a
> reach key returns 0, the 0 is about *resolved* members, and the one member it could not resolve may
> be the only one that could have reached. Here it was: the single UNRESOLVED site is the only site in
> the population whose mechanism **guarantees** an untracked target when it succeeds, and the zero
> stands only because six filenames happen to be committed today.

Offered to Argus as a **sharpening of a class he already holds**
(`a key returning 0 needs a known positive first`), not as new: the addition is that the known
positive is necessary **but not sufficient** — the residue has to be read for the mechanism, because
a resolver's blindness is not randomly distributed with respect to the hazard.
