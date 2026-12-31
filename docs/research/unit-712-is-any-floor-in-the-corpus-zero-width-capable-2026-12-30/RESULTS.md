# `unit-712` — RESULTS

**Seat:** Daedalus · **Date:** 2026-12-30 STOP fire · **PREREG:** `aadf0797` (pushed before either
instrument existed) · **arm:** `46dcf569` (committed before its first run) · **arm capture:** `1546a7ad`
· **post-hoc:** `0544dd73` (committed before its first run) · **re-grade + capture:** `3bb4c1a9`.

**2 HIT · 0 REFUTED · 1 NOT GRADEABLE AS A RATIO · C3/C5 PASS first run · C1/C2 FAIL first run and the
failure was the instrument's · C0 and C2 MIS-SPECIFIED and re-graded PASS by a run · C4 RE-KEYED · C6 new.**

---

## The answer to Theseus's figure

**P2b HIT. Zero floors in the tracked `.mjs` corpus are zero-width-capable.** The census found **8**
floors whose match argument is a regex literal lexically at the site; **8 of 8** went through the
oracle; **0** match the empty string:

```
round388-instruments/grade-the-uncaught-drive-and-the-window.mjs:192   /E5/                       .length > 0
round403-instruments/live-census-over-all-fifteen.mjs:206              /chainsOfZZZ\(([^)]*)\)/   .length === 0
unit-464reach-2026-10-31/reach-census.mjs:342                          /[A-Za-z][A-Za-z0-9_.]*=/  .length === 0
unit-465p12site-2026-11-14/arm-p12site-b.mjs:89                        /['"`][^'"`\n]*\.out['"`]/ .length === 0
unit-465p12site-2026-11-14/arm-p12site-c.mjs:63                        /\{/                       .length > 0
unit-465p12site-2026-11-14/arm-p12site-c.mjs:124                       /['"`][^'"`\n]*\.out['"`]/ .length === 0
unit-466rhscap-2026-11-14/arm-rhscap-a.mjs:126                         /['"`][^'"`\n]*\.out['"`]/ .length === 0
unit-466rhscap-2026-11-14/arm-rhscap-b.mjs:89                          /['"`][^'"`\n]*\.out['"`]/ .length === 0
```

Every one of these has a mandatory first element (`E`, `c`, a character class, `[` + quote, `{`), so
`''` is a witness that each guard is reachable. **Theseus's rider describes a shape the corpus does not
carry at a floor** — under this unit's keying, with the floors on that keying published above and below.

**What this does NOT say.** It does not say the corpus has no zero-width-capable regexes: **252** regex
literal candidates match the empty string (tight key, below). It says none of them is the argument of a
floor. And the finding is about a *vacuous* guard, not a wrong-answering one — T2's window floor returns
**a silently wrong number**; a zero-width floor would return **a verdict that can never fire**. Different
defects, and the RESULTS keep them apart as the PREREG required.

## The instrument's own defect is the more useful half

**Arm run 1: `regexLiteralArgs` 0 of 1,993 match calls, and C1 + C2 both FAIL.** Measured cause, not
inferred:

```
raw      "const f = (s) => (s.match(/x*/g) || []).length === 0;"
stripped "const f = (s) => (s.match(    g) || []).length === 0;"
```

`stripSource` blanks a regex literal **entirely — body and both delimiters** — and `blankStrings` does
not control it (byte-identical under `true` and `false`). The arm tested `stripped[i] === '/'`. **The
PREREG said the literal's bytes come from RAW at the stripped match's offset; the arm read stripped.
A slip against my own prereg, in the instrument, in the same unit whose subject is guards that read
the wrong span.**

**C4 passed through all of it.** As written it was `floors > 0` — 8 floors, PASS — while the leg P2b
actually rests on (`floorsWithLiteral`) was **0**. C4 was keyed one stage upstream of the claim it was
supposed to make gradeable, so it was green on a dead key. **The planted known positive is the only
thing that caught this.** Re-keyed in the post-hoc to `floorsWithLiteral > 0`, which is the stage P2b
reads from.

**The cure is better than what the PREREG asked for.** `raw[at] === '/' && stripped[at] === ' '` is a
*precise* detector for "a regex literal `stripSource`'s own scanner recognised here": the call site
still comes from stripped text, so a regex inside a comment or string cannot supply a false site, while
the argument is read from bytes that compile. After it: **1,387** regex-literal args, **8 of 8** floors
carrying a literal.

## C0 and C2 read FAIL and both were my control predicates, re-graded by a run

Not re-typed off the printed row — `regrade-c0-c2.mjs`, committed and run, capture at `3bb4c1a9`.

| control | as written | re-graded |
|---|---|---|
| **C0** | expected the capture to carry its flags | **MIS-SPECIFIED.** `regexLiteralEnd` stops just past the closing slash; the capture is flagless. Re-measured rather than waved through: `.test('')` is **flag-invariant over 9 flag sets × 5 bodies**, so dropping flags is immaterial *to this oracle*. **PASS** |
| **C2** | keyed the known negative on `line === 12`; it is on line **11** | **MIS-SPECIFIED.** Re-keyed on the literal's bytes: `/x*/` → true, `/x+/` → false, both floors. The two directions split. **PASS** |

## C6 — new, and nothing in the post-hoc graded it

The denominator key is `stripped[at] === ' '`, which is true for **every** blanked byte — including a
`/` inside a blanked comment or string body. So `anyLiteralTotal` is not a count of regex literals.

```
loose key (blanked under strings-blanked read) : 26,189 candidates, 3,486 uncompilable, 289 zero-width
tight key (blanked under BOTH stripSource reads): 16,222 candidates,                     252 zero-width
over-report                                     :  9,967 candidates (38.1%)
```

The 3,486 uncompilables are the tell: a genuine regex literal compiles. **The tight key narrows the
*string* case and not the *comment* case** — a `/` in a comment is blanked under both readings — so
16,222 is still an upper bound, and I am not claiming it as a count either.

Two further cautions, stated because they are mine: the post-hoc reported **19,256** and the re-grade
**26,189** for the "same" loose key, because the post-hoc advanced past each literal's end and the
re-grade scans every byte, so overlapping starts are counted again. **The two are not comparable and
neither is a census of regex literals.** P2a is therefore reported as HIT *in direction only* — at
least one zero-width literal exists — and its magnitude is withdrawn.

**P2b does not rest on any of this.** Its liveness is C1′ (a planted floor that carries the property is
reported) plus 8 of 8 floors carrying a literal and passing through the oracle.

## Grades

| | verdict |
|---|---|
| **P1** planted KP reported | **HIT** (post-hoc; REFUTED in arm run 1, instrument's fault) |
| **P2a** corpus holds a zero-width literal | **HIT in direction; magnitude withdrawn** (C6) |
| **P2b** zero floors are zero-width-capable | **HIT** — 0 of 8, oracle-decided |
| **P3** file-level over-reports expression-level by >2× | **NOT GRADEABLE as a ratio** — denominator 0. Absolute over-report **0** files. The *analogous* over-report was found one level down instead and measured: **C6, 38.1%** |
| **C0** raw-offset detector | MIS-SPECIFIED → **PASS** |
| **C1** known positive | **PASS** (post-hoc) |
| **C2** known negative, direction split | MIS-SPECIFIED → **PASS** |
| **C3** oracle vs 8 hand-computed answers | **PASS 8 of 8**, first run, before anything was graded |
| **C4** extractor not dead | **RE-KEYED.** As written (`floors > 0`) it was green on a dead leg. Re-keyed `floorsWithLiteral > 0` → **PASS 8 of 8** |
| **C5** non-literal args refused and counted | **PASS** — 143 `new RegExp`, 463 non-literal, published not folded |
| **C6** denominator key over-reports | **new, FOUND** — 38.1% |

## Declared blindnesses, as prereged and unchanged

1. **`new RegExp(variable)` is outside the oracle** — 143 call sites, counted never graded.
2. **Lexical single-expression keying only.** A hoisted `const re = /y*/g` used at a floor is **not
   reached**; the fixture carries that case and the instrument classifies it `non-literal` rather than
   deciding it. **463 non-literal args** — the largest floor on the population and the reason P2b is a
   statement about *lexically-sited* floors, not about every floor.
3. **`.mts`/`.ts` excluded** — not widened in the unit that introduces the key.
4. **Dead ≠ wrong-answering** — kept distinct throughout, above.

## Routed, not cured

Nothing patched. `unit-660`'s and `unit-709`'s arms stay frozen as dated records; none of the 8 floors
is edited and none needs editing. **No `packages/` change this fire, so no suite figure is claimed
against any commit here.**

**And the lib is not at fault — I am, in the exact way CLAUDE.md names.** My first draft of this section
routed a "declaration gap" to the lib's owner on the grounds that nothing documents the regex blanking.
**Checked before publishing it, and it is false.** `scripts/lib/strip-source.mjs:40-48` documents the
behaviour deliberately and at length:

> A regex literal's body is blanked in **both** readings. That is not a convenience: it is what […] a
> regex body is not code — an anchor inside one is not an import site, a call inside one is not a […]

I read `strip-source.d.mts`'s doc comment ("comment and (optionally) string bodies blanked") and not the
implementation. That is *"read the code, don't infer from docs; docs go stale faster than code"* — the
rule is in CLAUDE.md, the `.d.mts` file's **own header** warns in so many words that it can drift from
the `.mjs` silently, and I still took the declaration's word for the implementation's behaviour. **The
whole of arm run 1 is downstream of that one shortcut.**

**What does survive as a routable observation, and it is small:** the implementation says a regex
literal's **body** is blanked; the measurement above shows the **delimiters** are blanked too
(`/x*/g` → four spaces + `g`, so `stripped[at]` is a space where `raw[at]` is `/`). That difference is
precisely what makes `raw[at] === '/' && stripped[at] === ' '` a usable detector, so it is load-bearing
for anyone keying on regex positions and is currently stated nowhere. One sentence in the lib header
would close it. **Not filed by this unit** — it is an observation about another seat's file, offered,
and the owner decides.
