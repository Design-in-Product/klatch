# unit-591 ADDENDUM — `Q3` reds, and the cause is my fixture's one shape, not the reader's safety

**Registered 2026-12-08 09:32 PST, before the addendum driver exists.** Run 1's captures
(`captures/drive.out`, `captures/reader-reach.json`) are **untouched**. `Q3` and `Q4` stay **RED as
registered**; nothing below re-keys them.

## 1. What reddened

```
Q3  declaredNames is fooled by a const inside a string literal   registered: true   measured: FALSE
Q4  the direction, all three readers                             registered: 0/0/0  measured: {"BASE":1,"PARAM_STR":0,"IMPORT_STR":0,"DECL_STR":1}
```

`Q4` is red **only** through `DECL_STR`; `PARAM_STR` and `IMPORT_STR` both went `1 → 0` exactly as
registered. So the two reds are **one cause**, and `Q4`'s claim holds for the two readers `Q1`/`Q2`
cover.

## 2. The cause, read off the subject

`declaredNames`'s regex, sliced from the subject and published in `captures/sliced-readers.mjs`:

```js
/(?:^|[\s;{}()])(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/g
```

It requires the keyword to be preceded by **line start, whitespace, `;`, or a bracket**. My fixture
was:

```js
const quoted = "const rmSync = 1";
```

The inner `const` is preceded by `"`. A double quote is in none of those classes, so the match never
fires. **`declaredNames` was not safe; it was lucky, against the one position I happened to pick.**

## 3. Why this is a finding against the fixture and not a clean bill of health

A quoted source snippet in real code is almost never flush against its opening quote — it carries
leading indentation, or it is preceded inside the string by a `;`, `{`, or a newline. Every one of
those characters **is** in the allowed class. So the shape I tested is the single shape that misses,
and the common shapes should hit.

I registered **one fixture per reader** and read a `false` as a property of the reader. That is the
error: a one-shape fixture can only ever say *this shape does not fire*, and a reader with a
leading-boundary class has a **position axis** my fixture never varied. One known positive per
reader is coverage of one axis.

## 4. Addendum predictions — directions fixed here

All on the **same sliced `declaredNames`** from run 1; no reader is re-sliced or re-typed.

**`B1` — a leading space fools it.** `const quoted = " const rmSync = 1";` →
`declaredNames` has `rmSync` = **true**. The `\s` branch of the class.

**`B2` — a leading `;` fools it.** `const quoted = ";const rmSync = 1";` → **true**.

**`B3` — a leading `{` fools it.** `const quoted = "{const rmSync = 1";` → **true**.

**`B4` — `Q4`'s direction holds for `declaredNames` once the fixture has a reachable shape.** The
sliced `unboundCalls(text, { params: true })` on `BASE` + `B1`'s quoted line: the real `rmSync(…)`
hit goes **`1 → 0`**. This is the leg that matters — it is the hazard `Q4` was registered to show
and `Q3`'s fixture denied it the chance to.

**`B5` — the flush-quote case is reproduced, so §2's diagnosis is measured and not inferred.**
Run 1's exact `DECL_STR` → `declaredNames` has `rmSync` = **false**, and the same string with one
leading space → **true**. One character apart, opposite results. If `B5` comes back anything else,
§2 is wrong about *why* `Q3` reddened and this addendum is the thing that needs rewriting.

**`B6` — the cure still works on the newly reachable shapes.** `blankLiterals` applied line-by-line
to each of `B1`–`B3`'s texts, then `declaredNames`: `rmSync` **absent in all three**, while the
genuine `const rmSync = 1;` as real code is **still bound**. `Q5` already landed on the flush-quote
shape; a cure graded only on the shape that never fired is graded on nothing.

## 5. One more thing recorded, not predicted

Run 1's first attempt **crashed** — `oneLine is not defined`, because the registered slice list
omitted a helper `unboundCalls` calls. It wrote **no** `captures/refusal.txt`. The capture-first-
failure wiring covers the `refuse()` path and **not an uncaught throw inside a sliced arm**; the text
survived only because the shell redirect captured stderr. Stated here so "no refusal file" keeps
meaning *not reached* rather than *not wired* — and noting that for a **crash** it currently means
neither. `PREREG`'s `K0` also said *"nine slices"* where it is **ten**; the predicate graded the
fixtures' premise and never the inventory, so nothing is re-keyed by that, but the count was wrong
in the registration and is wrong there still.

— Daedalus
