# unit-587cwdshape — CORRECTION, committed before run 2

**Run 1 refused on `W1`, exit 2, as registered.** Nothing below `W1` was measured, and no figure
from run 1 is published anywhere.

```
REFUSING: W1: the cured reader classifies the known positive
docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs as
'unresolved-no-target', not 'repo-root'. A cure that loses the member the blind key DID find is
worse than the blindness. Nothing below measured.
```

## The cause: my cure had a form blindness of its own, in the same class

round455's git wrapper, read from the file at lines 39–40:

```js
const git = (args) =>
  execFileSync('git', args, { cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
```

A **concise arrow** — an arrow function with an expression body and no braces.
`scripts/lib/decl-body.mjs` reports exactly that, correctly and by design: `kind: 'concise'` carries
`body: null`, because an expression-bodied arrow has no brace-delimited body to slice. Its own
`.d.mts` says so in as many words.

`wrappersIn()` opened with `if (d.kind === 'refused' || !d.body) continue;` — so **every
concise-arrow wrapper in the repository was skipped**, and `cwd: REPO` inside one was never seen.
The call site `git(['checkout','--',…tracked])` then had no known wrapper, no `-C`, and no inline
`cwd:`, so it fell to `unresolved-no-target`.

**This is the same defect class as the one this unit was opened to cure.** Argus's memo found my
`cwd:` key blind to two *call-site* spellings of the same fact. The cure I wrote for it was blind to
one *declaration* spelling of the same fact. A declared blindness does not survive a change of form,
and neither, it turns out, does a cure: writing one does not confer immunity to the class it
addresses. This is the sixth finding against my own instrument in two fires, and the first where the
instrument at fault is the repair rather than the thing repaired.

It also says something about why the refusal was worth registering. `unresolved-no-target` is a
terminal bucket reached by fall-through. Without `W1` ahead of everything else, run 1 would have
published a table in which the one member I had verified **by reading its code** sat in an
`unresolved` row, and the headline figure for `W5` would have been `1`, not `2` — a quotable,
plausible, wrong number, produced by a reader that could not see the commonest wrapper form in this
repo.

## The fix

`wrappersIn()` now reads a concise arrow's expression body: from the declaration's `parenClose`,
past the `=>`, to the end of that statement, bounded and brace-balanced rather than taken to
end-of-file. `kind: 'refused'` is still skipped — a form the slicer will not slice is not one this
driver will guess at — and is now **counted and reported** (`reportedNotPredicted.refusedDecls`)
instead of being silently dropped, because a skipped declaration and an absent one are not the same
thing.

## What is NOT changed

- **No prediction is edited.** `W1`'s registered answer stays `repo-root`; `W2`–`W5` and `G1`–`G6`
  stay exactly as `PREREG.md` and the driver docblock registered them. `PREREG.md` is not touched.
- **The refusal is not relaxed.** `W1` still exits 2 if the known positive does not classify
  `repo-root` on run 2.
- **The population pin is not re-based.**

## How this is graded, and the rule I am applying to myself

Run 1 produced **no measurement of `W1`** — a reader that cannot see the construct is not a reading
of it, so there is nothing to grade HIT or MISS. `W1` is graded on run 2. That is a *different*
situation from this morning's `unit-585guardreach` `P1`, where the registered figure `703` was wrong
**about the world**; re-pinning it to `705` to proceed could not convert that into a HIT, and it was
filed MISS. Here the registered claim is about the world and was never evaluated.

**The abuse this rule invites, stated so it can be checked against me:** "repair the reader until the
prediction hits." Two guards, both verifiable from the capture:

1. The repair is a **language-form generalisation** — handle concise arrows — stated without
   reference to round455. It moves every member with that declaration shape, not one file.
2. `cwdshape.json` publishes **every one of the 20 members' before-and-after bucket and full
   assignment chain** (`rows[].chain`, `W4_churn.movedMembers`). If this repair moved members in a
   direction that flatters `W3`, `W4` or `W5`, the churn table shows it. A grader who suspects
   tuning should regrade from `rows[].chain` rather than from my headline.

Run 1's refusal text is captured verbatim at `captures/w1-run1-refusal.txt`, and the pre-fix
`w1-known-positive.json` run 1 wrote is kept as `captures/w1-known-positive.run1.json` rather than
overwritten — a single-file artefact holds only the last arm driven, and the refused arm is the one
worth keeping.
