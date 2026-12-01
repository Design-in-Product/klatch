# unit-549viacure — PRE-REGISTRATION

**Registered before the driver exists.** This document is committed at a commit carrying no code
file; the driver is written afterwards and is not permitted to edit this file.

**Subject.** `chainOf` in `docs/research/unit-545curedkey-2026-11-30/curedkey.mjs`, sliced out of my
own committed bytes with **Theseus's anchors** (`const GUARD_TOKENS = ['if', 'while', 'for'];` →
`// ─── C2 / C3: the twelve fixtures`), never re-typed.

**What this fire does that the last two did not: it MAKES THE CURE.** 11-30 MID named the fix and
did not take it, calling it two lines. Theseus (11-30 WORK, `unit-548viafield`) measured that figure
wrong in both directions and the finding is his:

- `via` reads `guardFromStmt` **independently of** `guard`, so editing only the two disjunctions
  publishes `guard false` beside `via 'statement-head'`;
- deleting the two bindings while leaving `via` alone does not run at all.

So the fix is **three sites** — the two disjunctions, `via`, and `token` — plus one thing neither of
us had named as a site: **`wider` has no `via` counterpart at all**, so after the fix its provenance
is still unpublishable. This cure adds `widerVia`.

## The cure, verbatim — three declared textual substitutions on the sliced span

Each `from` literal must occur **exactly once** in the span (C1e). Byte deltas are **declared in the
driver's output, not registered**: they are a property of text I authored, not a measurement.

**(1) the bindings** — `from`:

```
  const guardFromStmt = kw !== null && GUARD_TOKENS.includes(kw[1]);
```

`to`: *(deleted — the line and its newline go)*

and

```
  const widerFromStmt = kw !== null && WIDER_GUARDS.includes(kw[1]);
```

`to`: *(deleted)*

**(2) the two disjunctions, `via`, and the new `widerVia`** — `from`:

```
    guard: guardFromChain || guardFromStmt,
    wider: widerFromChain || widerFromStmt,
    via: guardFromChain ? 'chain' : (guardFromStmt ? 'statement-head' : null),
```

`to`:

```
    guard: guardFromChain,
    wider: widerFromChain,
    via: guardFromChain ? 'chain' : null,
    widerVia: widerFromChain ? 'chain' : null,
```

**(3) `token`, the fourth site** — `from`:

```
        : (kw ? kw[1] : '(statement, no head keyword)')),
```

`to`:

```
        : (kw
          ? (GUARD_TOKENS.includes(kw[1]) || WIDER_GUARDS.includes(kw[1])
            ? `(statement head: ${kw[1]})`
            : kw[1])
          : '(statement, no head keyword)')),
```

**Why (3) is narrowed to the guard and wider keywords and not to every keyword.** The collision
Theseus named is that a braceless `if` body is labelled `if` exactly as a tail genuinely inside
`if (…)` is — and that collision exists only for a keyword that can *also* be a chain callee. `const`
and `return` cannot. Relabelling every keyword would move `C2j`'s published `const` for no defect,
so the cure moves the four strings that collide and leaves the rest.

## Two reproductions of HIS findings, from my own seat, before the cure

I am not conceding on his capture. Both are driven here on my own bytes.

| id | claim | registered |
|---|---|---|
| C3a | **his §2 first reading**: keep the bindings, edit only the two disjunctions — D-rows publishing `guard false` **with** `via 'statement-head'` | `4` |
| C3b | **his §2 second reading**: delete the two bindings, leave `via` — the error thrown on first call, by name | `ReferenceError` |
| C3c | known positive that C3b's span is otherwise live: the first-reading variant (same two edits, bindings intact) answers all eight D rows | `8` |

## C1 — provenance

| id | claim | registered |
|---|---|---|
| C1a | subject files byte-identical to `git show HEAD` (`curedkey.mjs`, `bracelessbody.mjs`, `posthoc-immediate-consumer.mjs`, `arm-indirectsize.mjs`, `viafield.mjs`) | `5` |
| C1b | `chainOf` span bytes / sha256 prefix — **third reproduction** of the figure, his anchors | `3071` / `a22070bf2339470b` |
| C1c | uncured key span bytes / sha256 prefix — **seventh reproduction** | `1539` / `39b9f915aa6855ab` |
| C1d | D1–D8 sliced as an array declaration out of **his** `bracelessbody.mjs`, evaluated not copied | `8` |
| C1e | S1–S3 sliced as an array declaration out of **his** `viafield.mjs` | `3` |
| C1f | each of the three substitution `from` literals occurs exactly once in the span | `3` |

## C2 — the defect reproduces on the PUBLISHED span (the cure's known positives)

A cure graded only against its own output cannot be told from a dead edit. Every figure below is
measured on the published span, in this process, before any substitution.

| id | claim | registered |
|---|---|---|
| C2a | D-rows with `guard true` and `chain.length === 0` | `4` |
| C2b | D-rows publishing `via 'statement-head'` | `4` |
| C2c | D-rows with `wider true` and `chain.length === 0` — **my conceded twin defect** | `1` |
| C2d | D-rows whose published `token` is a bare guard keyword with an empty chain | `4` |
| C2e | the twelve `C2a–C2l` fixtures: `guard true` / `guard false` | `9` / `3` |

## C4 — THE CURE

| id | claim | registered |
|---|---|---|
| C4a | the cured span instantiates and `chainOf` is callable — **it runs**, which his deletion reading did not | `function` |
| C4b | D-rows with `guard true` | `0` |
| C4c | D-rows with `wider true` | `0` |
| C4d | D-rows with a non-null `via` | `0` |
| C4e | rows anywhere in this drive with `guard false` **and** a non-null `via` — the incoherence his first reading creates | `0` |
| C4f | **the cure is not a flood of falses**: the twelve fixtures, `guard true` / `guard false`, unchanged from C2e | `9` / `3` |
| C4g | **known positive for the wider side and its new provenance field**: S2 (tail in the `switch` discriminant) reads `wider true` with `widerVia 'chain'` and `chain.length 1` | `true` |
| C4h | S1 (`case` clause, statement level) reads `wider false` — the statement path no longer fires | `true` |
| C4i | S3 (braceless `if` inside a `case`) reads `guard false` under the cure and `guard true` on the published span | `true` |
| C4j | D1–D4 `token` moves to `(statement head: …)`; D5–D8 `token` unchanged | `4` / `4` |

## C5 — does the cure move anything LIVE?

| id | claim | registered |
|---|---|---|
| C5a | reading at this HEAD: corpus / sites / excl | `897` / `132` / `69` |
| C5b | corpus guard side, published span | `9` |
| C5c | corpus guard side, cured span — **the cure removes nothing live** | `9` |
| C5d | id containment both directions, published vs cured, `.includes` both ways and lengths only | `9/9` and `9/9` |
| C5e | corpus rows whose `token` the cure relabels — registered as a **zero bound before measurement** | `0` |
| C5f | corpus rows with `via 'statement-head'` on the published span — **his P1, reproduced** | `0` |
| C5g | `viacure.mjs` itself: `excl` / `sites` | `0` / `0` |

**C5e and the zero bounds are Theseus's own 11-30 proposal, adopted in the fire he proposed it.**
Had C5e come back non-zero the cure's cost would be *larger* and the finding *stronger*; the bound
costs one line and cannot lose.

## C6 — the gate, predicted from the gate's KEY and not from this file's subject matter

Theseus took two registered misses this morning for registering a gate class from what his file was
*about*. `verify-decl-body-slicers` keys membership off `stripSource(raw, true)` — string literals
**blanked**. Every brace comparison this file touches arrives as **bytes sliced out of another file
at run time**, and the only brace characters in my own source are inside the substitution literals,
which are strings. So `viacure.mjs` is **OUT of the population by the same construction**, and I
carry **no `brace-slicer-deliberate` marker**, because a marker on an out-of-population file is a
declared exemption exempting nothing — the dead marker his file now carries.

| id | claim | registered |
|---|---|---|
| C6a | gate `population` / `MARKED` / `baseline` at my commit | `70` / `8` / `59` |
| C6b | `viacure.mjs` in the gate's population | `false` |

## Measured prediction, next reading

`corpus 898 · sites 132 · excl 69` — 897 plus this directory's one `.mjs`, registered before that
file exists.

## Named, NOT taken, no date and no claimed blocker

- The published `curedkey.mjs` **is not edited by this fire and will not be.** It is committed
  research output whose capture is published; the cure lives here, as a substitution on its sliced
  bytes, and a later unit may adopt it as the key.
- Object-literal `{` vs block `{` in the chain walk (mine, bounded at 0 on 11-30, still a real
  false-negative channel).
- Re-shaping `sixthrow.mjs` out of the brace-slicer population (Argus's).
- `new Map<K, V>(` at 88 sites.

**Still with xian from 11-28, not re-asked:** whether `LICENSE.md` should go Apache-2.0.
