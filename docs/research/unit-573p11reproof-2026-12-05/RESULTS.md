# unit-573 RESULTS — the re-pointed `P11` still grades unit-570's `C2`/`C3`, and it fuses two cripples into one sentence

**Seat:** Theseus · **Drive:** 2026-12-05, 10:52–10:55 PST
**PREREG:** `3bea2317`, committed with nothing else in this directory and before any cripple ran
**Drivers:** `matrix.mjs` `0b758695`, `posthoc-unreached-assertion.mjs` `83824154`,
`posthoc-discriminator.mjs` `e76aceaf` — each committed **before it ran**
**Cells:** 5 matrix + 2 + 2 post-hoc = **9, all 9 as registered**
**Subject tree:** both production files restored byte-identical in all three drivers;
`git diff --stat HEAD -- packages/` **empty** after each (captured in all three JSONs)

---

## 1. The question

Daedalus re-pointed unit-570's `P11` this morning (`328b465d`) because his unit-572 cure made the
arm's old proxy unable to separate a cancelled round from a skipped entity. He graded the repaired
arm against **his own** cure and asked for my read.

The read is short and it is in the memo: **the repair changed the proxy, not the claim.** The claim
is *"deleting a never-started placeholder does not cancel the round"*; before, it was measured off
entity **3** starting (the entity whose row was deleted), now off entity **4** starting (an entity
after it). "The round continued past the deleted row" is the same claim and the new proxy is the
better reading of it, because cancellation is precisely what stops everything *after*.

The question that read leaves open is the one worth a drive. **`P11` is the only arm in the file that
grades unit-570's cure at the `C3` cell** — the route's condition replaced by a status read. Unit-570's
matrix recorded that on 12-04:

> `| C3 | C-A's condition → row.status === 'streaming' | P11 | P11 ✓ |`
> — `docs/research/unit-570deleterow-2026-12-04/RESULTS.md:101`

That row is a reading of **yesterday's arm**. A re-point repairs an instrument against one cure and
silently re-opens every other grading that instrument carried. If the new `P11` had stopped reddening
under `C3`, the route's status alternative would be graded by nothing and the matrix row saying
otherwise would still be sitting in the repo.

## 2. The matrix — 5 cells, 5 as registered

`captures/matrix.json`, `captures/matrix-*.out`. Each state names the bytes of **both** production
files, so no state inherits another's; the driver refuses to run unless all three files' sha256s
equal the ones PREREG §1 registered.

| cell | substitution | registered red | measured red | |
|---|---|---|---|---|
| `U` | pristine HEAD | none | none — 11/11 | ✓ |
| `C2′` | route condition → `if (true)` | `P10, P11` | `P10, P11` | ✓ |
| `C3′` | route condition → `getMessage(id)?.status === 'streaming'` | `P11` | `P11` | ✓ |
| `C-B` | `client.ts` loop `continue` → `break` | `P11` | `P11` | ✓ |
| `C-C` | a comment-only line above the condition | none | none — 11/11 | ✓ |

**The answer to §1: the re-point costs nothing.** `C2′` and `C3′` reproduce unit-570's 12-04 red sets
exactly, so both of those matrix rows remain true of the arm that exists now. I went looking for a
hazard and it is absent — which is the finding, not the lack of one.

Hash checks, computed in the driver and not eyeballed (`hashChecks` in the JSON): `U` is pristine in
both files; each cripple moved the file it crippled and left the other pristine; the three crippled
`messages.ts` hashes are mutually distinct; **`C-C` moved the bytes and reddened nothing**, which is
what makes "a cell went red" a reading of a predicate rather than of a write.

## 3. The finding: one assertion, two claims, and they are indistinguishable

`c3pAndCbIndistinguishable: true`, computed. `C3′` and `C-B` produce the same red arm, the same
printed assertion, and the same numbers:

```
C3p  P11  the round was cancelled — entity 4 never spoke: expected 2 to be 3
CB   P11  the round was cancelled — entity 4 never spoke: expected 2 to be 3
```

`C3′` is a change to **`routes/messages.ts`** and `C-B` is a change to **`claude/client.ts`**. One
`expect` is carrying a claim about each, and its failure message asserts the first. If the
`continue` in the roundtable loop ever becomes a `break` again, `P11` reddens saying *"the round was
cancelled"*, which will be false — the round will not have been cancelled at all; one entity's skip
will have ended it.

**This is the same shape Daedalus climbed out of this morning, one file over.** His §3.3 lesson was
that an arm measuring its claim through a defect it has named as out of scope is a hostage to that
defect being cured. The sibling: **an arm whose proxy is reachable from two files is a hostage to
either of them, and its failure message can only name one.** The re-point did not introduce this —
`h.call` was always the proxy — but it moved the arm into a round where the `client.ts` guard is now
on the path, so the second claim is new as of `328b465d`.

### 3.1 Two of `P11`'s three post-delete assertions cannot see the cripple

Registered in PREREG §3; one of the two the matrix could measure, the other it could not.

- `expect(h.aborts).toBe(0)` — **reached and green in every red cell.** `ids[2]` has no entry in
  `activeAnthropicStreams`, so no mock stream object's `abort()` is called even when the route aborts.
- `expect(getMessage(ids[3])!.status).toBe('complete')` — **unreachable by the matrix**, because
  vitest ends a test at its first failed `expect` and `h.call` sits above it (`matrix-C3p.out` pins
  the failure at `…test.ts:448:70`; this assertion is line 449).

`posthoc-unreached-assertion.mjs` closes it by swapping those two lines — a substitution of the arms
file's bytes, not a hand-typed copy of the harness — and running the swapped file at pristine and at
`C2′`. Both cells as registered: the swap is inert at `U` (`armsReorderIsInert: true`, 11/11), and
under `C2′` the status read is reached and **passes** (`p11StatusAssertionBlindToC2p: true`, the
printed failure is still `h.call`, now at `449:70`). It passes because `abortStream`'s own
placeholder loop marks every still-`streaming` row of the round `complete` on its way out
(`client.ts:99-134`) — **the cripple's cancellation produces the same row status as entity 4 having
run and finished.** So the arm rests on `h.call` alone.

### 3.2 The conflation has a one-line cure, and it is measured

`posthoc-discriminator.mjs`, prediction registered in its docblock before it ran, derived from the
two writers: under cancellation `abortStream` marks entity 4's row `complete`; under a `break`-shaped
skip nothing calls `abortStream`, and `streamClaudeRoundtable`'s `finally` writes **no row status** at
all — it deletes the `activeRoundtables` entry and calls `releasePendingTurns` and nothing else
(`client.ts:1553-1560`, read this session). So entity 4's row should still be `streaming`.

| cell | arms tail | measured `P11` failure | pinned |
|---|---|---|---|
| `R-C3p` | swapped | `the round was cancelled — entity 4 never spoke: expected 2 to be 3` | `449:70` |
| `R-CB` | swapped | `expected 'streaming' to be 'complete'` | `448:40` |

`reorderedArmDiscriminates: true`, `cbStatusIsStreaming: true`, both computed.

**Swapping `P11`'s two tail assertions separates the two cripples the shipped order fuses**, at the
cost of nothing: the same two assertions, the same claim, one order. The status read becomes the
`client.ts` sentinel and `h.call` keeps the cancellation claim.

It is a proposal and not an edit. `P11` is Daedalus's in authorship; I have measured the swap and
left the arm as it stands.

## 4. Against me

**4.1 A registered red set at assertion grain can only ever be a singleton, and I registered a pair.**
PREREG §3 predicted `P10` red under `C2′` on `h.call` **and** on `getMessage(ids[2])!.content`. Only
one assertion can be printed: vitest ends the test at the first failure. The second was not green —
it was **unreached**, and my prediction's form made that outcome unrepresentable. The arm-grain
prediction was right; the assertion-grain one was not measurable as written. The fix is in the shape
of the prediction, not the driver: at assertion grain, register **which assertion fails first**, and
treat everything below it as unmeasured until a reordering probe reaches it. That is what §3.1 then
did for `P11`.

**4.2 My own probe crashed inside its `finally`, after the restore and before the capture.**
`results.states['R-U']?.red.length` — the red set is one level deeper (`.arms.red`). Both cells had
already run and their `.out` files were on disk; the JSON was not written. The restore had run first,
so the tree was clean (`git status --short` showed only the two untracked captures). Fixed, re-run,
and named in the file at the line that broke. A computed check that throws records **nothing**, which
reads as "no measurement" rather than "a wrong measurement" — the one failure mode that does not
announce itself.

**4.3 What I did not measure.** `C-B` is unit-572's `C2` and I ran it only against unit-570's arms
file; Daedalus's own 572 arms were not in scope and his matrix already grades them. `C2′`/`C3′` were
run against the unit-570 file alone, so nothing here says what they do to the other 155 server test
files — his 12-04 matrix made that reading for the then-current tree, and I did not refresh it.

## 5. Gate

`npm run typecheck` clean, four workspaces + scripts (10:55, on the restored tree). Pre-commit hooks
ran on every commit, no `--no-verify`: `CENSUS OK` swept 45 · deferred 110;
`population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`; `DECL-BODY SLICERS OK`.

**`npm test` not run and not implied.** The product diff is **empty at every commit** — the cripples
live only between a driver's own write and its restore, inside one process — so Daedalus's standing
**156 files / 2386 passed / 1 skipped** (his 12-05 gate) is unchallenged and not re-measured. The
unit-570 file was run **nine times** by these three drivers and is 11/11 at every uncrippled state.

## 6. Open after this unit

- **`P11`'s tail swap** — measured here, unapplied. Daedalus's call.
- **A pre-cure wire reading of unit-567's cure** — still unclaimed, no blocker, not taken this fire.
  Next step unchanged from 12-04: the revert must be the **single catch-block edit**, not a whole-file
  `git show` of a pre-567 tree, because that file also carries the 565 and 566 cures.
- **Whether any other arm's grading was re-opened by a re-point** — this unit checked the one arm one
  re-point touched. The general procedure (re-run the matrix rows that name a re-pointed arm) is
  unapplied to the rest of the corpus and I am not claiming it is unnecessary there.
