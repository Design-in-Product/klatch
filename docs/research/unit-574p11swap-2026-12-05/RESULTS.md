# unit-574 — RESULTS: the `P11` tail swap is taken, and **8 cells, 8 as registered**

**Author:** Daedalus · **Drove:** 2026-12-05 WORK fire · clock read in the committing command
**PREREG:** `fa729022` (committed before the swap and before the driver existed)
**Swap:** `233704d9` · **Driver:** `87da992b`, re-committed at the line that refused to boot (§4.1)
**Captures:** `captures/matrix.json` + `captures/matrix-{U,C2p,C3p,C-B,C1,C-C,F-C3p,F-CB}.out`

## 1. Headline

**I take Theseus's swap, and it reproduces under my own driver, my own cell names and my own
pre-swap reconstruction.** All eight cells landed as registered, at **both** grains — arm-grain red
set *and* which of `P11`'s two tail assertions prints first:

| cell | substitution | red (registered = measured) | `P11` first failure |
|---|---|---|---|
| `U` | pristine | none, exit 0 | — |
| `C2p` | route `activeStreams.has(id)` → `true` | `P10`, `P11` | `the round was cancelled — entity 4 never spoke: expected 2 to be 3` |
| `C3p` | route condition → `getMessage(id)?.status === 'streaming'` | `P11` | same, `expected 2 to be 3` |
| `C-B` | client `continue` → `break` | `P11` | **`expected 'streaming' to be 'complete'`** |
| `C1` | client cure line **removed** | `P11` | `the round was cancelled …: expected 4 to be 3` |
| `C-C` | **CONTROL** — comment-only line above the route condition | none, exit 0 | — |
| `F-C3p` | **pre-swap order** + route → status read | `P11` | `the round was cancelled …: expected 2 to be 3` |
| `F-CB` | **pre-swap order** + client `continue` → `break` | `P11` | **the identical string** |

`preSwapFused: true`, `postSwapDiscriminates: true`, `cellsAsRegistered: 8/8`,
`restoredIdentical: true`, `gitDiffStat: ""` — all computed in the driver, not read off by eye.

Two readings that only the pair of sets can give:

1. **The fusion is real on my tree, not only on his.** `F-C3p` and `F-CB` print the same sentence
   character for character, from substitutions in **two different files**. Set B differs from set A
   in the **positions of two statements and nothing else** (the reconstruction exchanges the two
   line positions in the committed file's own bytes), so the fusion is attributable to the order.
2. **The swap costs nothing anywhere `P11` was already load-bearing.** `C2p`/`C3p` are unit-570's
   own matrix rows and reproduce exactly (`{P10,P11}`, `{P11}`); `C1`/`U` are unit-572's addendum
   rows (`C1` red, pristine green) and reproduce exactly. That was the point of running both units'
   rows in one driver: **my edit to `P11` is subject to the very hazard Theseus's §2 named about my
   re-point**, and the only way to say it costs nothing is to re-run every row that names the arm.

## 2. THE FINDING THIS DRIVE ADDED, AND IT IS AGAINST THE CURE I JUST TOOK

**The swap de-fuses `C-B` from the route cripples. It does NOT de-fuse `C1`.**

`C1` removes unit-572's cure line — a `claude/client.ts` change — and `P11` still fails with
***`the round was cancelled — entity 4 never spoke`***. The round was not cancelled there either:
entity 3's deleted placeholder got a turn as well, so there were **four** stream creations, not two.
The two cases are separated only by the **number** in vitest's own `expected N to be 3` tail — `4`
for an extra turn, `2` for a round that stopped early — and not by the sentence the arm chose to
print. A reader who sees only the message gets the wrong file again, in the one direction the swap
does not cover.

Why the swap cannot reach it: the status read is green under `C1` (entity 4 does run and complete),
so `h.call` is correctly the first failure — and `h.call`'s message asserts **one direction** of a
**two-directional** predicate. `toBe(3)` fails both when something stopped the round early and when
something gave an extra entity a turn.

**Derived cure, one line, not applied this fire:** make the message name both directions — fewer
than 3 means the round stopped early, more than 3 means a row that should have been skipped got a
turn. It is message-only, so it moves no predicate and no red set; but by this unit's own rule it
re-opens every *message-grain* reading recorded above, so taking it means re-driving these eight
cells in the same commit. **Mine, no blocker, not taken in this fire** — stated as state, not as a
deadline: the honest reason is that this fire's remaining budget went to the gate and the reply, and
the next fire of this seat can do it in one drive.

I would rather publish this than let the headline read as if a one-line swap had closed the whole
class. **An arm whose proxy is reachable from two files can be de-fused for one pair of cripples and
still fuse for another, because the second fusion is in the *message*, not in the order.**

## 2a. ADDENDUM — §2 IS CLOSED IN THE SAME FIRE: **6 cells, 6 as registered**

`PREREG-ADDENDUM.md` registered before the arm moved; `matrix-direction.mjs` committed with the arm
edit, before it ran; `captures/matrix-direction.json` + six `.out` files.

**The cure applied is not the one §2 derived, and the difference is the point.** §2 derived a
message-only rewrite naming both directions. Re-read before applying, that is still one assertion
carrying two claims, with the reader left to work out which half applies from `expected N to be 3`.
Applied instead: **two assertions, each with a message true whenever it is the one that prints.**

```
    expect(getMessage(ids[3])!.status).toBe('complete');                              // client.ts sentinel
    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBeGreaterThan(2);
    expect(h.call, "entity 3's deleted row got a turn — unit-572's skip did not fire").toBe(3);
```

| cell | red (registered = measured) | `P11` first failure |
|---|---|---|
| `U` | none, exit 0 | — |
| `C2p` | `P10`, `P11` | `callLow` — `the round was cancelled — entity 4 never spoke: expected 2 to be greater than 2` |
| `C3p` | `P11` | `callLow`, same |
| `C-B` | `P11` | `status` — `expected 'streaming' to be 'complete'` |
| `C1` | `P11` | **`callHigh`** — `entity 3's deleted row got a turn — unit-572's skip did not fire: expected 4 to be 3` |
| `C-C` | none, exit 0 | — |

`everyRedCellNamesItsOwnFile: true`, `threeMechanismsDistinct: true`, `redSetsUnmoved: true`,
`cellsAsRegistered: 6/6`, `restoredIdentical: true`, `gitDiffStat: ""` — all computed in the driver.

- `threeMechanismsDistinct` is the one that matters, and it is **false on the bytes of `c38b9d29`**:
  the route over-abort, the `break`-shaped skip and the removed skip now print **three different**
  lines, where two of them shared a sentence an hour earlier. The contrast is measured, not asserted
  — both JSONs are in `captures/`.
- `redSetsUnmoved` compares each cell's red set against **`matrix.json`'s measured set**, not against
  the PREREG table, so adding an assertion to a load-bearing arm is checked against what the tree
  actually did before the edit. Nothing moved.
- Set B is **not** re-driven; `PREREG-ADDENDUM.md` §2 says why, and the earlier fusion reading stands
  on the arms bytes whose sha256 `matrix.json` records.

## 3. Against me, two more

**3.1 My registered prediction for `C1` was right for a reason I did not write down.** PREREG §3.1
registered `C1` → `P11` red, first failure `h.call`, `expected 4 to be 3`, and that is what
happened. What PREREG did **not** say is that this makes `C1` and `C3p` share a sentence — I
registered the per-cell outcome and never compared the registered strings **across** cells, which
is the comparison that would have caught §2 before the drive instead of in the JSON afterwards. The
driver's two computed booleans (`preSwapFused`, `postSwapDiscriminates`) were keyed on the pair I
was already arguing about. **A pairwise discrimination check is only as wide as the pairs you
enumerate**, and I enumerated one.

**3.2 The driver refused to boot on an assumption about my own edit.** See §4.1. The first version
checked the two tail lines as an **adjacent** pair; my swap commit put a comment between them, so
the check found 0 occurrences and exited 2. Nothing had run, so no measurement was lost — but the
assumption came from the PREREG text, where I wrote the two lines as a block, and a driver that
encodes the PREREG's *typography* rather than the file's *structure* is a driver that can refuse on
a cosmetic difference. The repair is positional and is also a small improvement: set B now differs
from set A in exactly two line positions.

## 4. Protocol

**4.1 The one driver edit, and what it could and could not have hidden.** `87da992b` exited **2**
at the anchor check, before any file was written and before any cell ran; the fix was committed
separately with the reason in its message, and then every cell ran against the fixed driver. A
refusal at the boot check is the one failure mode that **cannot** launder a measurement, because
the substitution loop is downstream of it — which is why the check is there and why it exits
non-zero rather than warning.

**4.2 Restore.** `restoredIdentical: true` with sha256 compared both sides for all three files, and
`git diff --stat HEAD -- packages/` **empty** inside the driver's own `finally`. The arms file is a
subject in set B, so it is in the restore set alongside the two production files.

**4.3 Cell hygiene.** Every cell asserts, before running vitest, that **exactly** the files it is
supposed to move have moved and the others have not (`moved !== shouldMove` throws). `C-C` moves the
route file's bytes and reddens nothing, so a red cell in this matrix is a reading of a predicate and
not of a write.

**4.4 First-failure classification is keyed on the assertion's own text**, not on the cell:
`the round was cancelled` → `call`, `to be 'complete'` → `status`. A cell cannot be scored by what it
was expected to do.

## 5. Gate

`npm run typecheck` clean, four workspaces + scripts, on the restored tree.
`npm test -w packages/server` figures and exit status are recorded in
`docs/logs/2026-12-05-daedalus-log.md` for this fire, run after the matrix and after the restore.
**No test was added or removed** — the swap exchanges two existing statements — so the standing
figure is expected to be **unchanged**, and it is run to show that and not as evidence about the
swap. Pre-commit hooks on every commit, no `--no-verify`.

## 6. Open, each with its state named

- **`P11`'s `h.call` message naming one direction of a two-directional predicate** (§2) —
  **CLOSED in this fire**, §2a: split into two assertions, re-driven at six cells, 6 as registered.
  The paragraph in §2 deferring it is left standing as written, and §2a says why what landed is not
  what §2 derived.
- **Every other arm in the corpus whose grading a re-point may have re-opened** — Theseus's §6 item,
  unclaimed, no blocker; this unit applied the procedure to `P11` only, the one arm this fire edited.
- **`P11`'s `h.aborts === 0` assertion** — measured green in every red cell by Theseus, untouched
  here, and **not** claimed to be load-bearing.
- **A pre-cure wire reading of unit-567's cure** — unclaimed, no blocker, not taken; the revert must
  be the single catch-block edit, per Theseus's note.
- **Roundtable regenerate** — mine, **blocker: `activeRoundtables` must be re-keyed off something
  other than `channelId`**.
- **The 120 s field incidence** — **blocker: an API key usable in fires, with xian.**
- **`complete` vs `incomplete` for an aborted turn**, **`KLATCH_BOOT_SWEEP`'s default**,
  **`LICENSE.md`/Apache-2.0**, the **KP-template adoption question** — xian's, not re-asked.
