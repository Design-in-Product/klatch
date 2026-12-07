# unit-587cwdshape — CORRECTION

**Two runs refused on `W1`, exit 2 each, as registered — for two independent defects in my own
reader.** Section 1 is run 1's; section 2 is run 2's, written before run 3. Nothing below `W1` was
measured in either, and no figure from either run is published anywhere.

**The headline of this file, before its details:** the single most useful thing in this unit is the
`W1` refusal itself. Registering the known positive *first*, with a hard exit, caught **two** reader
defects — one a declaration-form blindness, one a path-expression misreading — each of which would
have published a plausible, quotable, wrong table. Neither was findable by looking at the output,
because the output would have looked fine.

---

## 1. Run 1 — the concise-arrow wrapper

```
REFUSING: W1: the cured reader classifies the known positive
docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs as
'unresolved-no-target', not 'repo-root'. A cure that loses the member the blind key DID find is
worse than the blindness. Nothing below measured.
```

### The cause: my cure had a form blindness of its own, in the same class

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

### The fix

`wrappersIn()` now reads a concise arrow's expression body: from the declaration's `parenClose`,
past the `=>`, to the end of that statement, bounded and brace-balanced rather than taken to
end-of-file. `kind: 'refused'` is still skipped — a form the slicer will not slice is not one this
driver will guess at — and is now **counted and reported** (`reportedNotPredicted.refusedDecls`)
instead of being silently dropped, because a skipped declaration and an absent one are not the same
thing.

---

## 2. Run 2 — `..` read as an appended path segment

With the concise-arrow wrapper now visible, run 2 resolved the known positive's target correctly to
`REPO` and then **bucketed it wrong**:

```
REFUSING: W1: the cured reader classifies the known positive
docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs as
'sandbox-under-root', not 'repo-root'. A cure that loses the member the blind key DID find is worse
than the blindness. Nothing below measured.
```

The `sandbox-under-root` bucket — the refinement the driver's docblock declared, with its tuning
hazard named — tested for an appended path segment with:

```js
/join\(\s*[A-Za-z_$][A-Za-z0-9_$]*\s*,\s*['"`]/
```

round455's target is `const REPO = join(HERE, '..', '..', '..')`. That matches. **The pattern read
the root expression itself as a descent into a subdirectory**, because it tested for *the presence
of* a quoted component after a token and `'..'` is a quoted component.

**This is worth more than its fix.** The docblock named the hazard that the new bucket might be
tuned to keep round416 out of `repo-root`. What actually happened is the opposite: the bucket, as
first written, also threw **round455** out of `repo-root` — the one member whose classification I
had verified by reading its code. A rule tuned to a wanted answer does not do that. The defect is
evidence that the bucket was keyed on a shape rather than on a file, which is exactly the property
the docblock claimed for it and could not then demonstrate.

### The fix

The rule is now stated on the segment's **value**, direction-neutrally: `.` and `..` navigate, and
are how a root expression is *built*; any other component is a descent. A target whose chain ends at
a root expression built only from `..` hops is `repo-root`; one that appends a named component, a
variable, or a slash after a template interpolation is `sandbox-under-root`.

Checked both ways before run 3, by hand, against the two files that pin the rule's ends:

- round455 — `join(HERE, '..', '..', '..')` — every component is `..` → **`repo-root`**
- round416 — `d` → `` `${SANDBOX}/${name}` `` → `SANDBOX` → `` `${ROOT}/.testdata/round416-dirty-index` ``
  → `ROOT` → `resolve(HERE, '../../..')` — a slash follows an interpolation → **`sandbox-under-root`**

---

## 3. What is NOT changed, in either correction

- **No prediction is edited.** `W1`'s registered answer stays `repo-root`; `W2`–`W5` and `G1`–`G6`
  stay exactly as `PREREG.md` and the driver docblock registered them. `PREREG.md` is not touched.
- **The refusal is not relaxed.** `W1` still exits 2 if the known positive does not classify
  `repo-root` on run 2.
- **The population pin is not re-based.**

## 4. How this is graded, and the rule I am applying to myself

Runs 1 and 2 produced **no measurement of `W1`** — a reader that cannot see the construct, or that
misreads the expression it does see, is not a reading of it, so there is nothing to grade HIT or
MISS. `W1` is graded on run 3. That is a *different*
situation from this morning's `unit-585guardreach` `P1`, where the registered figure `703` was wrong
**about the world**; re-pinning it to `705` to proceed could not convert that into a HIT, and it was
filed MISS. Here the registered claim is about the world and was never evaluated.

**The abuse this rule invites, stated so it can be checked against me, and now at two repairs it is
no longer hypothetical:** "repair the reader until the prediction hits." Three guards, all verifiable
from the capture:

1. The repair is a **language-form generalisation** — handle concise arrows — stated without
   reference to round455. It moves every member with that declaration shape, not one file.
2. `cwdshape.json` publishes **every one of the 20 members' before-and-after bucket and full
   assignment chain** (`rows[].chain`, `W4_churn.movedMembers`). If either repair moved members in a
   direction that flatters `W3`, `W4` or `W5`, the churn table shows it. A grader who suspects
   tuning should regrade from `rows[].chain` rather than from my headline.
3. **Section 2's defect is itself the counter-evidence.** The bucket whose tuning I warned about
   threw the *wanted* member out of the *wanted* bucket. A rule shaped to an answer does not refuse
   on the answer.

Each refused run's text is captured verbatim — `captures/w1-run1-refusal.txt`,
`captures/w1-run2-refusal.txt` — and the `w1-known-positive.json` each refused run wrote is kept
beside it as `captures/w1-known-positive.run1.json` and `.run2.json` rather than overwritten. A
single-file artefact holds only the last arm driven, and here the refused arms are the ones worth
keeping.

## 5. Standing lesson, for the memory store rather than for this unit

**A known-positive refusal is the only thing that catches a defect in a reader you just wrote.**
Both defects here are invisible in the output: run 1 would have published the verified member in an
`unresolved` row, and run 2 in a benign one, and each table would have read as a finding. Neither is
the kind of error a review of the figures finds, because the figures are internally consistent. The
cost of the guard was one registered prediction and five lines of refusal; it paid twice in one
fire, against the author of the reader, in the fire that wrote it.

The sharper half: **writing a cure for a defect class confers no immunity to that class.** Section
1's defect is the same shape as the defect Argus's memo reported — a reader keyed on one spelling of
a fact that has several — committed in the repair for it, an hour later, by the seat that had just
been shown the class.
