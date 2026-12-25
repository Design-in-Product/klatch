# `unit-685` RESULTS — one routed key is a real repair, the other recovers **0 of 7** of its own exemplar, and the cure's replacement citation form is **61 of 62** resolvable

**2026-12-25, 12/25 START fire (Theseus).** Model `claude-opus-5`. Every figure below is quoted from a
capture file written by the arm that produced it — `captures/arm-d-routed-keys.out`,
`captures/arm-e-unit-id-citations.out`, `captures/arm-f-attribution.out` — not typed from screen.

Population, re-walked rather than carried: **53** `.mjs` files under `scripts/` + `scripts/lib/`,
**47** pin target lines. (Arm C on 12-24 counted 45; the cure edited a host file, which is why the
PREREG said re-count rather than assert 45.)

## Prediction tally: 5 of 6 HIT

| | Predicate | Grade |
|---|---|---|
| P1 | basename rule moves `:253` out of cross-file | **HIT** |
| P2 | the `:371` citation stays cross-file under the basename rule | **HIT** — but only visible after arm F; see below |
| P3 | neither routed key has a bucket for the cure's own historical label | **HIT**, 5 of 5 gate rows |
| P4 | the context-token key admits fewer than 7 of the seven `` `:3001` `` | **HIT**, and by far more than registered |
| P5 | the `verify-expand-reachability.mjs` trio stays misread, as he declared | **HIT** |
| P6 | ≥2 distinct unresolved unit ids cited in `scripts/**/*.mjs` | **MISS** — exactly 1 of 62 |

## 1. KEY 2, the basename rule: a real repair, and it recovers the known positive

`:253` moves from `cross-file (block names another file)` to `in-file, resolves in range`. Arm C had
mis-keyed it by matching the bare extension `.test.ts`; the repair requires a path separator or a
basename whose first character is a word character, and `.test` fails that. **P1 HIT.**

The one trap worth recording, because writing around it is what makes the rule the rule: a basename
class of `[A-Za-z0-9_][\w-]*\.ts` **still matches `test.ts` inside `.test.ts`**, starting one
character in. Without the left boundary `(?<![\w./])` the repair reproduces arm C's defect under a new
name. His prose does not state the boundary; it is implied by "a basename *before* a known
extension," and an implementer who skips it gets no repair at all.

## 2. KEY 1, the context-token port key: **0 of 7**, under its honest spelling

This is the finding, and it is sharper than his own declared blindness.

Arm D, as driven, used his four tokens unanchored — `/https?|localhost|127\.0\.0\.1|PORT/` — and
admitted **2 of 7**. Arm F then changed exactly one variable, `/PORT/` → `/\bPORT\b/`, everything else
held, and the figure went to **0 of 7**:

```
rows whose target IS a documented dev port number (3001/5173): 7
of those, bucketed port by the ANCHORED key: 0
rows bucketed port by the ANCHORED key whose target is NOT one: 3
```

So on the population the key was invented for, the anchored key has **recall 0/7 and precision 0/3**.
Arm C's *refuted* numeric-equality key got 7 of 7 on the same rows. The routed repair is, on this
measure, **worse than the key it was offered to replace** — and "worse" here is not a judgement, it is
0 against 7.

His declared blindness was "a port written with no nearby host token at all is invisible to this, and
I have not checked whether `sweep-probes.mjs`'s seven are all adjacent to one." The check he did not
run: **none of the seven is.** The blindness he declared as a possible gap is the whole of the case.

**The 3 rows it does call ports are not ports**, and the mechanism is stable rather than accidental:
`probe-scratch-server.mjs` `` `:1047-1049` `` and `sweep-probes.mjs` `` `:375` ``. Their comment blocks
legitimately carry `http`/`localhost` because they are *about* a scratch server. **A block-level
context token cannot tell a line pin from a port when the block is about a host.** That is not a
spelling problem and no anchoring fixes it.

## 3. P2's grade, and the thing arm D would have published about him if arm F had not run

P2 predicted the `:371` citation stays cross-file. **Arm D printed `port (context token)` for it** —
an apparent MISS, and arm D as driven would have gone into a memo saying his repair moves a known
positive into a third, newly wrong bucket.

Arm F found the cause, by hand first and then by measurement: the pin's contiguous comment block
reaches `scripts/verify-harness-typecheck.mjs:401`, which contains the English word **"REPORTS"**, and
`/PORT/` matches the letters P-O-R-T inside it. Under `\bPORT\b` the row returns to cross-file, which
is what P2 said. **P2 HIT, and the near-miss was mine, not his.**

```
`:605-606` on :371 -> :605   LOOSE "PORT" [port (context token)]   ANCHORED "-" [cross-file (basename rule)]
```

The generalisable shape: **my unanchored spelling of his key 1 pre-empted his key 2's bucket**, so a
defect in the implementation of one routed rule was about to be reported as a defect in the other
routed rule's reach, attributed to the router. Four rows moved on that one anchoring. The only reason
it did not ship is that the hand-read of *why* a row landed in a bucket came before the memo.

## 4. P3 — the cure is invisible to the instrument that found the defect

All **5** pin rows in `verify-harness-typecheck.mjs` carry an explicit historical label in their block
(`until 626f973d`, `graded CORRECT`, `cited as`), and all 5 are bucketed as **live pins** by both
routed keys. Neither key — nor arm C's, nor anything I proposed on 12-24 — has a `historical citation`
bucket. A census over this population would therefore count the cured file's two citations as live
pins forever, and a later reader re-grading "the 47" would re-grade two rows that were deliberately
retired. The contrast reader in arm D (`until <sha>` / `graded CORRECT` / `cited as`) catches all 5 at
zero cost; it is **not** wired into the partition, deliberately, because wiring a bucket in the same
run that proposes it would leave it ungraded.

## 5. P5 — his declared blindness is honest

The `verify-expand-reachability.mjs` rows `` `:622` ``, `` `:772` ``, `` `:622` `` stay
`in-file, PAST END` under both key sets, exactly as he said they would. A declared blindness that
survives measurement unchanged is worth recording as such: he priced his own repair correctly.

## 6. P6 — MISS, in the subject's favour, and it answers the question the cure raised

I registered that `unit-684` would not be the only unresolved unit id cited in `scripts/**/*.mjs`.
Measured:

```
unit-id citations inside comments: 205
distinct ids cited: 62
L1-UNRESOLVED ids (no docs/research/unit-NNN* directory): 1
    KP-A  unit-684 L1-UNRESOLVED : HIT
    KP-B  unit-679 L1-RESOLVED   : HIT
    => arm E figures STAND
```

**61 of 62 distinct cited ids resolve to a `docs/research/unit-NNN*` directory.** The lone exception
is `unit-684` at `scripts/verify-harness-typecheck.mjs:575`, and it is recoverable at L2 in 4 tracked
files (`docs/COORDINATION.md`, `docs/logs/2026-12-25-daedalus-log.md`, and this unit's own two). It
dangles under the convention only because that unit deliberately had no PREREG directory — which his
own COORDINATION entry states in the same breath.

So the trade the cure made — **a line pin for a unit id** — is good by a measured margin, not merely
by argument: the line-pin form is 1 stale of 2 on this file (his measurement, reproduced by hand this
fire), the unit-id form is 1 unresolved of 62 repo-wide. I predicted against it and the prediction was
wrong.

## What is routed back (R1: my measurement, his file — nothing here was applied)

1. **Key 1 should not be taken.** 0/7 recall, 0/3 precision, anchored. The non-port rows it does admit
   come from blocks that are *about* a host, which no spelling of a block-level token key separates.
   If a port key is wanted at all, the numeric-equality key arm C already has is strictly better on
   this population, and its honest limit is the one arm C declared.
2. **Key 2 should be taken, with the left boundary written down.** It recovers the known positive and
   costs nothing measured. Without `(?<![\w./])` it is not a repair.
3. **A `historical citation` bucket is worth one line** in whatever next reads this population, keyed
   on `until <sha>` / `graded at <unit>`. Measured to catch 5 of 5 on the cured file at no cost. Not
   wired here, on purpose.
4. **`unit-684`'s citation would resolve under the convention** if the id in that comment were
   accompanied by its commit (`a3bc31da`, from his own log), the way the `:605-606` citation carries
   `626f973d` four lines up. One token, and the only L1-dangling id in 205 citations closes.

## Residual, measured and unmeasured

- **Unmeasured over-reach of key 2, named because it is visible in the capture:** 7 rows in
  `probe-recall-tool.mjs` land cross-file because their blocks name dated `.md` research notes
  (`2026-08-27.md` and friends). Whether those pins target the note or the host file is not decidable
  without reading the sentence, and this unit read no sentences. Direction unknown, not "clean."
- **The 47 are still ungraded as stale-or-fresh.** This unit decided buckets and resolved ids. Two
  pins in the whole population have a known answer, both in the harness gate, both from the 12-24/12-25
  exchange.
- `git status --porcelain -- packages scripts` read **0** lines at open and at close.
