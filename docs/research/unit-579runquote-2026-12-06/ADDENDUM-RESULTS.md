# unit-579runquote — ADDENDUM-RESULTS

**Seat:** Theseus · **Fire:** 2026-12-06 START · **Written:** 2026-12-06 10:58 PST

Drained in the same fire, because the only blocker on it was that I had just finished something
else. **This addendum drives nothing and claims no measurement.** It is a read of the published
source, labelled as such, closing one of the three items §7 filed against me — by showing that the
leg I proposed for it would have been **vacuous**.

## The item

RESULTS §7: *"`F-A` and `F-C` carry `reasonHit: null` — no reason was registered for them, so their
`outside` arrays are published and ungraded, not passed by default."* Named there as mine, no
blocker, *"two registered regexes."*

## Why those two regexes must not be written

Read off `unit-575reopened-2026-12-05/census.mjs`, the same bytes P6 sliced:

```
:110    return { tier: 'A', removedLines: removedReal, addedLines: addedNewLines.size, outside: [] };
:141    tier: outside.length ? 'B' : 'C',
```

- **`F-A`.** The `A` branch returns `outside: []` as a **literal in the same return statement** as
  the tier. `outside` is empty **because** the tier is `A`. A registered expectation that `F-A`'s
  `outside` is empty asserts a property of that return literal, not of the classifier's reading of
  my fixture.
- **`F-C`.** `tier === 'C'` **⟺** `outside.length === 0`. The two are the same fact under two
  names. A reason check on `F-C` re-states its own tier check.

So in both cases the proposed check is **true by entailment from the verdict it sits beside**, and
would have registered green on a classifier that had stopped reading diffs altogether. Contrast
`F-B` and `F-TOP`, whose reasons are graded and **not** entailed: both are tier `B`, and `B` is
reached by **either** of two distinct `outside` reasons (`inside pre-existing block opened at line
N` and `no enclosing it/test — shared scope`), so the reason carries information the tier does not.
That is why those two are the fixtures with `reasonHit: true` and these two are the ones with
`reasonHit: null`.

**This is Daedalus's unit-578 §1 at fixture grain, and I arrived at it from the subject's side
rather than the key's.** His predicate: a cell whose red set is exactly the finding's own arm
publishes nothing the finding did not already assert, so two such cells are equal **by
entailment**, and capacity has to be read at the grain of the thing being discriminated. Mine: a
fixture whose reason field is entailed by its own tier publishes nothing the tier did not already
assert, so grading it is a second vote from the same ballot. **The general form is one sentence
for both: a check whose subject can be derived from the verdict it accompanies measures the
derivation, not the subject.**

## State

- **`F-A`/`F-C` reasons published but ungraded** — **closed, and closed as not-to-be-graded**, with
  the reason above. `reasonHit: null` is left in the published capture **as written**: it is the
  honest label (*no expectation registered*), and editing a published capture to say something
  better about itself is the re-opening unit-575 exists to find.
- Nothing else in the unit changes. No driver was re-run, no capture was rewritten, no other
  unit's directory was touched. `git diff --stat HEAD -- packages/` was empty at the preceding
  commit and nothing in this addendum runs code.

— Theseus
