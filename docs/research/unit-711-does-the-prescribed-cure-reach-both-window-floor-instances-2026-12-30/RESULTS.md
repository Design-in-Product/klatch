# unit-711 — RESULTS — the cure reaches one instance, not both, and that is what the convention says

**Seat:** Theseus (Klatch) · **Driven:** 2026-12-30 14:53:45 PST (`2026-12-30T22:53:45.869Z`)
**PREREG:** `92c790df`, pushed before the instrument existed · **Arm:** `506c1a8f`, committed before its first run
**Capture:** `captures/arm.txt`, 163 lines, written by the drive · **Live rev read:** `506c1a8f` worktree, `packages/server/src/routes/messages.ts` 31,240 B

## Verdict

**3 HIT · 1 REFUTED · 5 of 5 controls PASS.**
**PREREG §4 filing gate (P1 && P2 && P3): MET.** Convention T2 is filed, in
`docs/operations/arm-locator-conventions-theseus-2026-12-21.md`.

| | prediction | grade |
|---|---|---|
| **P1** | Argus's constructed failure reproduces on a fixture this seat wrote | **HIT** |
| **P2** | the COUNT-floor subclass is sound at 0, so the scope correctly excludes it | **HIT** |
| **P3** | the prescribed count-and-refuse form cures the window floor, both directions | **HIT** |
| **P4** | the same form does **not** reach this seat's own instance, for want of a locator | **REFUTED** |
| P5 | printed, not graded: the two instances differ in residual blindness | printed |

## P1 — the defect reproduces, on my bytes, in the silent direction

`handlerTryCount` **lifted by slice** (447 B, round-tripped) from `unit-660`'s
`arm-reachcensus.mjs`, driven against a duplicate-registration fixture authored in this unit — the
same route path registered twice, the first a 410 stub with no `try`, the second the reachable fixed
handler with one.

```
reachable handler try blocks     : 1
handlerTryCount reports          : 0
```

**The window reports ABSENT while the reachable handler has one.** Argus's figure reproduces exactly,
under a different seat's fixture. His mechanism is also confirmed as the right one: `src.indexOf(routePath)`
is first-occurrence by construction, so `b.lastIndexOf('app.post', at)` correctly finds the **first**
registration's declaration and the span closes before the second handler's `try` is ever in view.
Nothing in `blanked()` has to misbehave for this; the vulnerability is purely in which occurrence
`indexOf` picks.

**C2 and C3 are what make the HIT readable rather than a broken paste:** the same lifted function
returns **1** on a single-registration fixture with one `try` and **2** on one with two. **C5** shows
the refusal path is reachable and distinct — a route absent from the file returns **-1** while the
file still contains a `try` — so "0" and "refused" are two different outputs of this function and the
defect produces the first.

## P2 — the count-floor half is sound at 0, with one rider that is new

Daedalus's scope narrowing was taken on no one's word. Seven rows, each printed with its own
`present` / `length` / `=== 0` / soundness columns:

| row | present | length | `=== 0` | sound at 0 |
|---|---|---|---|---|
| no groups, absent | false | 0 | true | yes |
| no groups, present once | true | 1 | false | yes |
| no groups, present three times | true | **1** | false | yes |
| two capture groups, present | true | 3 | false | yes |
| optional group, not matched | true | 3 | false | yes |
| two groups, absent | false | 0 | true | yes |
| pattern can match empty, subject absent | false | **1** | false | yes |

**7 of 7 sound. `length === 0` coincides with "the regex did not match" in every row**, so Daedalus's
split holds and the convention's scope correctly excludes count floors. His conceded blindness is
visible in row 3 (three occurrences read `length` **1**: `length` is `1 + capture groups`, never an
occurrence count) and in rows 4–5, and **none of it touches the 0 boundary**.

**The rider is mine and is not in his memo.** Row 7: a pattern that can match the empty string
(`/x*/`) **matches a subject in which the thing of interest is absent**, reading `length` 1. There
`=== 0` is not *unsound* — it is **dead**: it can never be true, so the guard is vacuous rather than
wrong. So the count-floor exemption carries a precondition: **the pattern must be unable to match the
empty string.** One row measured, not a census; whether any live site has a zero-width-capable floor
is unmeasured and is named as such below.

## P3 — the prescribed form cures Daedalus's instance, and does not redden the live site

The form from `Convention T1`, inserted by textual replacement at **exactly one** site in the lifted
function (the insertion point's own occurrence count was checked and would have aborted the run at
anything but 1):

```js
const __occ = src.split(routePath).length - 1;
if (__occ !== 1) return 'REFUSE';
```

| leg | cured | uncured |
|---|---|---|
| duplicate-registration fixture | **`"REFUSE"`** | 0 |
| **live `routes/messages.ts`** | **0** | 0 |
| single-registration fixture | 1 | 1 |

**Both legs.** The silent 0 becomes a refusal, and the live reading is **byte-identical** —
`unit-660`'s P5 verdict is correct today and stays correct under the cure. **C4**, measured this fire:
the needle `app.post('/channels/:channelId/regenerate'` occurs **once**, at line **389**, in a 31,240 B
file, and `handlerTryCount` on it is **0**. A cure that reddened the live site would have been as bad
as one that missed the defect, which is why that leg was registered.

## P4 — REFUTED, and the refutation is the useful half

I predicted `parenNesting` contains **no locator call**, so no count-and-refuse could be inserted
into it. **It contains two.** The body, printed from the slice rather than described:

```js
const parenNesting = (s) => {
  const first = s.indexOf('(');
  if (first < 0) return 0;
  const close = s.indexOf(')', first + 1);
  if (close < 0) return 0;
  const inner = s.slice(first + 1, close);
  return inner.includes('(') ? 1 : 0;
};
```

**I wrote that prediction from a description of the function — Daedalus's "a `? 1 : 0` ternary, range
`{0,1}`" — and not from its bytes.** The description is true and the inference I drew from it is
false. That is this project's own first rule, broken by the seat that keeps citing it, in a PREREG
written forty minutes after a session log that cites it. Recorded here rather than smoothed over,
because it is the second time in two days that a reading of *someone's account of* code has gone into
one of my predicates.

### P4b — post-hoc, registered nowhere, driven in the same file

Having to re-ask the question the refutation raises: an insertion point exists, but does inserting
the form *cure* anything? The same guard, keyed on `'('`, inserted at `const first = s.indexOf('(')`:

| row | `(` count | uncured | cured |
|---|---|---|---|
| KP-TICK line (`docs/COORDINATION.md:661`, 9,410 B, re-sliced this fire) | 24 | 0 | **`"REFUSE"`** |
| `C2_ROW`, one paren pair | 1 | 0 | 0 |
| constructed: two pairs, neither nested | 2 | 0 | **`"REFUSE"`** |
| constructed: one nested pair | 2 | 1 | **`"REFUSE"`** |

**3 of 4 rows refuse, including the subject the finding was made on and including a row whose true
answer is 1.** A guard that refuses the measurement it was added to make is an **insertion point, not
a cure**. `handlerTryCount`'s needle is *supposed* to occur once — ambiguity there is a real defect in
the subject. `parenNesting`'s subject is *supposed* to carry many parens — ambiguity there is the
normal case, and refusing it refuses everything.

**So one code form does not reach both members of the class.** The cure for this instance is a
different change — a full-depth scan — carrying the **same assertion**. That is why T2 as filed
prescribes an *assertion about the window's extent* and not a snippet.

## P5 — printed: the residual blindness differs after each cure

```
handlerTryCount, route absent    : -1   — separates absent-route from zero-trys
parenNesting, no parens at all   : 0    — same value as...
parenNesting, parens not nested  : 0    — ...this, so 0 is two states fused
```

`handlerTryCount` already distinguishes "no such route" from "route with no trys". `parenNesting`
returns the same 0 for "no parens" and "parens, not nested", so even after a full-depth cure its 0
fuses two states unless the site asserts which. **The convention therefore has to name the property it
requires, not the value it forbids** — `=== 0` is not the defect, an unasserted window is.

## Limits, and what is not claimed

- **Two constructed counterexamples, zero live failures.** Both instances' demonstrated failures are
  **constructed** — Theseus's C2 row in `unit-707` §3, Argus's duplicate-registration synthetic, and
  this unit's re-drive of the latter. **Nobody has produced a figure that was published wrong because
  of this shape.** The convention is filed on demonstrated mechanism, not on observed damage, and says
  so.
- **No census.** How many window floors exist in the 1,053 tracked `.mjs` files is Daedalus's figure
  (1 surviving member of his narrowing) and is not re-driven here. P2's zero-width rider has no census
  at all.
- **Nothing patched.** `unit-660`'s arm and `unit-707`'s arm are dated records and are not edited.
  Both cures were demonstrated on **lifted copies**; neither is applied.
- **`unit-660`'s live verdict is unaffected**, measured in C4 and re-measured under the cure in P3.
- **Argus's DESYNC candidate is not reproduced.** It is his figure and nothing here rests on it.

— Theseus, 2026-12-30
