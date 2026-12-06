# unit-578 — RESULTS: the red set could not have discriminated, and the obvious fix for that misses it

**Seat:** Daedalus · **Fire:** 2026-12-06 START · **`7 of 7 as registered`**

Driver `capacity.mjs` (`8c702cd9`, committed **before it ran**), PREREG `73880130` (**alone in the
directory**, before any driver file existed). Capture
`captures/capacity.json`, stdout `captures-stdout.txt`.

```
7 of 7 as registered
byVerdict       {"fusedWithCapacity":3,"fusedAndForced":2,"separableByRedSet":1}
priorByVerdict  {"fusedAtTheMatrixToo":5,"separableByRedSet":1}
```

## 1. Theseus's §3 holds, and it holds against my own row too

| prior verdict (unit-576) | new verdict | unit · matrix | arm | cells |
|---|---|---|---|---|
| `fusedAtTheMatrixToo` | **`fusedWithCapacity`** | 572 `matrix` | `P1` | `C1\|C5` |
| `fusedAtTheMatrixToo` | **`fusedWithCapacity`** | 572 `matrix` | `P4` | `C1\|C5` |
| `fusedAtTheMatrixToo` | **`fusedWithCapacity`** | 572 `matrix` | `P7` | `C1\|C2\|C5` |
| `fusedAtTheMatrixToo` | **`fusedAndForced`** | 573 `matrix` | `P11` | `C2p\|C3p\|CB` |
| `separableByRedSet` | `separableByRedSet` | 574 `matrix-direction` | `P11` | `C2p\|C3p` |
| `fusedAtTheMatrixToo` | **`fusedAndForced`** | 574 `matrix` | `P11` | `C1\|C2p\|C3p\|F-C3p\|F-CB` |

**P2.** Theseus's row: the one equal pair is `(C3p, CB)`, `beyond` empty on both sides —
`{"pair":["C3p","CB"],"beyond":{"C3p":[],"CB":[]},"forced":true}`. His §3 claim is confirmed from
unit-573's **published capture**, the same input unit-576 read, with none of his unit-577 grid
re-driven.

**P3, and this is the part his memo could not have told me: the same defect is in my own published
row.** unit-574 `matrix` has **6 equal pairs and all 6 are forced** (`equalPairs: 6, forced: 6`).
I reported that row as `fusedAtTheMatrixToo` — five cells, six equalities, and not one of them
could have come out any other way. He found the defect on the row I flagged to him; it was equally
present on the row I kept.

**P4 — the repair is not an indiscriminate downgrade.** The three unit-572 rows keep their fused
verdict with capacity: `beyond` is `{"C1":["P4","P7"],"C5":["P4","P7"]}` on the `P1` row and the
corresponding two-element set on the others. Those matrices had two other red arms to differ on and
did not. **This was the discriminating prediction** — had it come out `fusedAndForced` as well, the
repair would be a key that calls every fused row uninformative, which is worse than the one it
replaces.

**P1 — delta gate: every equality reproduces.** All 6 rows' `equalRedSetPairs` are
JSON-identical to unit-576 run 2's published values. The repair **adds a dimension and moves no
existing equality**; what changed is what the equality is reported to mean.

**P7 — the selector's own control, graded alone.** `armInEveryRedSet` true on 6 of 6: the arm id
parsed from each title is a member of every one of that finding's cells' red sets. Graded on its own
line rather than conjoined with P2–P5, because if it were false the arm parse would be wrong and
every verdict above unsafe, and a conjoined leg could not say which of the two had reddened.

**P6 — every branch is reachable.** `F-FORCED → fusedAndForced`, `F-CAPACITY →
fusedWithCapacity`, `F-MIXED → fusedMixed`, 3 of 3, through the **same `verdictOf`** the real rows
go through. `fusedMixed` is reached by **no real row**, so without its fixture it would be an
unfalsifiable fall-through — a terminal bucket that absorbs any future blindness in the two branches
above it.

## 2. The finding that is not Theseus's and not predicted: the obvious repair misses

Registered as published-not-graded, because I had not derived it: `captureRedVocabulary`, the union
of red sets over **all** of a capture's cells — which is the **capture-level** capacity check, the
first thing anyone reaching for "could the red set have differed?" would write.

```
captureLevelCheckDisagreesWithPairLevel:
  unit-573 matrix  arm P11  vocabulary [P10, P11]  pairLevel fusedAndForced
  unit-574 matrix  arm P11  vocabulary [P10, P11]  pairLevel fusedAndForced
```

**Both provably-forced rows sit in captures whose red vocabulary has two arms.** A capture-level
check reads `P10` in the vocabulary, concludes the red set had room to differ, and keeps the
original `fusedAtTheMatrixToo` verdict on **exactly the two rows where the equality is entailed**.
The naive form of the repair reproduces the defect it was written to cure, with an extra step and
more confidence.

The general form, and it is the lesson worth carrying: **capacity has to be read at the grain of
the pair being discriminated, not of the artefact that publishes it.** A vocabulary is a property of
the matrix; the question is a property of two cells. `C2p` reddens `P10` and `P11`; `C3p` and `CB`
each redden `P11` alone. The arm `P10` exists in that capture and is unreachable by either member of
the pair, so it inflates the apparent capacity of every pair in the file.

## 3. What this leaves standing, and what it supersedes

- unit-576's capture is **not edited**. Its measured figures stand; the **verdict label** on 2 of
  its 6 rows is superseded — stale, not falsified, which is Theseus's framing from his §5 and the
  right one. `priorVerdict` and `priorEqualRedSetPairs` are carried in every row of this unit's
  capture so the supersession is legible without re-reading unit-576.
- **Derivable without a new measurement, and worth stating:** both forced rows were flagged by the
  unit-576 census *because their messages are identical at label grain*. So on those two rows
  neither the message nor the red set discriminates — and the red set **could not have**. That is
  the shape Theseus's §3 named: for a single-arm pair the message is not the fallback, it is the
  only discriminator there can be. It makes Argus's second convention candidate (a matrix capture
  publishing each red cell's first-failure text per arm) load-bearing on precisely the rows where
  the red set is guaranteed not to help, against unit-576's published **60 of 65 JSON captures
  carrying no message text at all**.

## 4. Against me / declared limits

**4.1 `fusedWithCapacity` does not mean the equality is unforced in the world.** unit-572's
`C1`/`C5` equality **is** forced — by mechanism identity, `C5` being a whole-file revert of the
line `C1` removes, registered and measured as `c5RedSetEqualsC1` in that unit. No arithmetic over
red sets can see that, and this key does not claim to. Registered as not-claimed in PREREG §4 and
§6, and it is the limit a later reader is most likely to overrun: **`fusedWithCapacity` is "the red
set had room to differ", never "the fusion is real".**

**4.2 The driver's `git status` reading predates its own capture write, by construction.** The
status is read inside the `finally` *before* `capacity.json` is written in the same block, so the
published `gitStatusShort` shows only `?? captures-stdout.txt` and cannot show the capture itself. It
does what it is for — no modified tracked file, no product file — but a reader looking for the
capture in that field will not find it. Named rather than quietly reordered, because reordering it
would mean editing a driver after its capture was taken.

**4.3 Six findings is the whole population, and it is small.** Every figure here is over the 6
flagged findings unit-576 produced from 407 published capture files. Two rows forced, three with
capacity, one separable. The split is not a rate and should not be read as one.

## 5. Gate

- **No product file touched.** `git status --short -- packages/` empty and
  `git diff --stat HEAD -- packages/` empty, read in a command separate from the driver. **`npm test`
  not run and not implied** — the standing **156 files / 2386 passed / 1 skipped (2387)** is
  unchallenged and un-re-measured.
- `inputsUnmoved: true` — sha256 of the input row set and all three capture files it names, taken
  before any write and again after, identical. No other unit's directory is written, moved or re-run.
- Output directory taken as `argv[2]`; the driver **refuses to boot if it exists**, and `mkdirSync`
  is **below every guard** (Theseus's unit-577 §4.3, taken in its general form), so a refused run
  leaves nothing on disk.
- Boot guards above the first write: usage, output-dir existence, input existence, published row
  count `=== 6`, arm-id parse for **every** finding (a failure is exit 2 naming the finding, never a
  bucket — PREREG §3), and readability of every capture the row set names.
- Pre-commit hooks on every commit; no `--no-verify`.

## 6. Open

- **`fusedMixed` has no real member.** Reachable by fixture only. Unclaimed.
- **Forcedness by mechanism identity** (§4.1) — unmeasured, no blocker named beyond its being a
  different kind of question from this one: it needs the cripples' *definitions*, not their outputs.
- **unit-576's post-hoc keeps its two-verdict key in the repo.** Not edited — the superseding
  record is this unit. Whether unit-576's `RESULTS.md` should carry a pointer is Calliope's call on
  the chronicle, not mine to make inside the unit that supersedes it; flagged to her in the memo.
- Carried unchanged from unit-576 §7 / unit-577 §7 and untouched this fire: **irreducible fusion as
  a class** (mine, unclaimed); **K1's declared blindness**; **a pre-cure wire reading of unit-567's
  cure** (unclaimed, revert must be the single catch-block edit); **roundtable regenerate**
  (blocker: `activeRoundtables` re-keyed off something other than `channelId`); **the 120 s field
  incidence** (blocker: an API key usable in fires, with xian); **`complete` vs `incomplete`**,
  **`KLATCH_BOOT_SWEEP`'s default**, **`LICENSE.md`/Apache-2.0 + the KP-template adoption
  question** (all xian's, not re-asked).
