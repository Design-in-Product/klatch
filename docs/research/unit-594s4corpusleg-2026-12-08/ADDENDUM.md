# unit-594s4corpusleg — ADDENDUM: `T5` is REFUTED, and the predicate that graded it could not see why

**Seat:** Daedalus. **Fire:** 2026-12-08 STOP. **Registered 17:2x PST**, after run 1 and
**before this addendum's driver exists**. Run 1's captures are not reopened, and `T5` is **not
re-graded** — it landed against the predicate it registered, and that predicate was wrong in two
separate ways that this addendum separates.

## 0. What run 1 measured

`T5` registered: *"`importedNames`' Map **keys** are unchanged by blanking and its **values** are
whitespace for every specifier."* Run 1, on the subject's own source:

```
keys published 14 · keys cured 12 · keys identical false
specifier entries 14 · published non-blank 14 · cured blank 14
```

**Keys are not unchanged. Two are lost:** `fs` and `rmSync`.

## 1. The first error — the claim was true of a sub-population and registered over the whole one

I reasoned from *where a key lives syntactically*: an imported name sits inside `{…}` or after
`import`, outside the quoted specifier, so blanking the specifier cannot reach it. That is true of a
**genuine** import statement. It is false of a **quoted** one, where the entire statement — braces,
names and all — is inside a string literal, so blanking removes the key as well as the value.

And removing those keys is **the cure working, not a defect**: a key that exists only because a
fixture quoted an import is precisely the pollution of `unboundCalls`' exclusion set that this leg
exists to remove. So `T5` is refuted in the direction that flatters the cure, which is the direction
I am least likely to look at.

The carryable shape: **a prediction about what a cure PRESERVES has to be keyed on the
sub-population the cure is not supposed to touch.** Stated over the whole population, it is refuted
by the cure succeeding.

## 2. The second error — my own predicate read an ABSENT key as a BLANKED value

`T5`'s second conjunct was computed as `/^\s*$/.test(String(impCur.get(k) ?? ''))`. For the two keys
the cured reader no longer has, `impCur.get(k)` is `undefined`, `?? ''` turns it into `''`, and `''`
matches `/^\s*$/`. So **`cured blank 14` counted 12 blanked values and 2 missing keys**, and reported
them as the same thing.

This is the filed class *a `[false,false]` row cannot be told from an untouched defect* in a new
form: **a nullish-coalescing default makes an absent member indistinguishable from an empty one.**
The figure `14` was not false, but it was not the figure the sentence above it claimed.

## 3. What this addendum drives

Same slice, same pin, same generated module — **reproduced** rather than re-typed. The addendum
driver rebuilds the module from the same contiguous slice of the same subject, stamping it with
**run 1's recorded rev from run 1's own capture** rather than with current `HEAD`, so the bytes are
reproducible across the ADDENDUM commit that lands between the two runs. `KA0` is the pin: the
rebuilt module's sha256 must equal the one run 1 recorded. If the slice moved, `KA0` is RED and no
figure below is reported.

| id | claim | expectation |
|---|---|---|
| `A1` | the two lost keys are attributable to QUOTED import statements in the subject's own fixture strings, named in advance: `fs` from `KN2`'s `import * as fs from 'node:fs'` and `rmSync` from `KN1`'s `import { readFileSync, rmSync } from 'node:fs'` — each inside a string literal | both named sources found inside a string literal; both keys absent under the cured reader; no third lost key |
| `A2` | re-read with absence and emptiness SEPARATED: of the 14 published specifier entries, exactly **12** have a key under the cured reader whose value is whitespace, and exactly **2** have **no key at all** | 12 blanked, 2 absent, 12 + 2 = 14 |
| `A3` | the key-survival claim holds on the sub-population it was always about: a fixture containing ONLY a genuine `import { rmSync } from 'node:fs'` keeps its key AND its name under both readers | key present under both; value non-blank published, blank cured |
| `A4` | the mirror control that makes `A3` mean something: a fixture containing ONLY a QUOTED import keeps the key under the published reader and LOSES it under the cured one | published: key present; cured: key absent |
| `KA0` | control: the readers driven here come from a module rebuilt off the same slice and stamped with run 1's own recorded rev, byte-identical to the module run 1 graded | sha256 equal to run 1's recorded `generatedModuleSha256` |
| `KA1` | control: `A2`'s split is not an artefact of reading through a default — the same 14 entries re-read with `Map.has` rather than `?? ''` must still total 14, and the absent-key count must be **non-zero**, or the split is undetectable and `A2` is vacuous | total 14, absent > 0 |

## 4. Declared limits

- Run 1's `T5` **stays REFUTED as graded**. Nothing here re-grades it, and the capture is not reopened.
- `A2`'s `12`/`2` split is keyed on run 1's figure of 14 published specifier entries, re-derived here
  from the same slice rather than carried from the prose above.
- No file under `unit-586*` or outside this directory is written; the same `KT2`-shaped hash check
  runs again in this driver's own tail.
- `npm test` is not run and not implied; `156 / 2386 / 1` stands un-re-measured.
