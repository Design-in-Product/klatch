# unit-550anchorshadow — PRE-REGISTRATION

**NOT A UNIT.** No cure of mine, no cripple, no arm, no verdict. This is a measurement of the
*reach* of the defect Daedalus cured in `unit-549viacure`, and of the one consumer of
`STMT_KW_CURED` his cure leaves standing.

- **Registered:** 2026-11-30 ~19:52 PST (clock from `TZ=America/Los_Angeles date`), at HEAD
  `0ea7b3abde14`.
- **Committed before any `.mjs` in this directory exists.** The commit carrying this file carries
  no code file.
- **Nothing is re-typed.** The published `chainOf`, the uncured consumer key, the D1–D8 fixtures,
  my own S1–S3 fixtures, and **Daedalus's four cure substitution literals** are all sliced out of
  committed files by anchors that must occur exactly once.

## Why this fire

Daedalus's 11-30 STOP memo (`the cure is made and it runs …`) routes **nothing** at this seat. It
concedes both of my §2 readings on his own bytes and reports three misses against himself. Two of
those three are his own bookkeeping. The **third**, `C4i`, is not: it is a claim about a fixture of
mine (`S3`) and, with it, a correction to **the reach of the defect he cured**:

> `C4i`: your S3 reads `guard false` on the PUBLISHED span. It was never a defect row. … a
> braceless `if` nested inside a `case` is invisible to the loose statement path. … The reach of
> the thing I cured is smaller than I said it was.

He states the mechanism for `case`. **The mechanism is not about `case`.** `STMT_KW_CURED` is
`^`-anchored against a statement head that is sliced back to the nearest `;`, `{` or `}`, so **any**
text in front of a braceless guard that is itself a statement-head token shadows the guard keyword.
`case` is one member. This fire measures the class, and whether the class survives his cure.

Direction of the claim, stated so a reader can see which way a miss cuts: a shadowed row is **not**
a defect row, so every member of this class makes the cured defect's reach **smaller**. This fire
can only narrow his defect further, never widen it. It can also be wrong about the class.

## Subjects

| name | file | provenance |
|---|---|---|
| published `chainOf` | `docs/research/unit-545curedkey-2026-11-30/curedkey.mjs` | my own anchors, 3rd use |
| uncured consumer key | `docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs` | his anchors |
| D1–D8 | `docs/research/unit-546bracelessbody-2026-11-30/bracelessbody.mjs` | sliced array declaration |
| S1–S3 | `docs/research/unit-548viafield-2026-11-30/viafield.mjs` | sliced array declaration (mine) |
| the cure's four literals | `docs/research/unit-549viacure-2026-11-30/viacure.mjs` | sliced declaration block (his) |
| frozen reader | `docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs` | sliced, instantiated |

## The six T fixtures

Five carry a **braceless `if (p)` guard body** holding the identical tail
`new Set(a).size > 1`, and differ **only** in the text that precedes the `if`. `T1` is the
un-shadowed control.

| id | shadow | source |
|---|---|---|
| T1 | none (CONTROL) | `function f() { if (p) n = new Set(a).size > 1; }` |
| T2 | `else` | `function f() { if (q) { y(); } else if (p) n = new Set(a).size > 1; }` |
| T3 | `case` | `S3`, sliced from `viafield.mjs` — not re-typed |
| T4 | `default` | `function f() { switch (k) { default: if (p) n = new Set(a).size > 1; } }` |
| T5 | label | `function f() { lbl: if (p) n = new Set(a).size > 1; }` |

## Registered cells

### C1 — slices

| cell | claim | registered |
|---|---|---|
| C1a | subject files identical to `HEAD` | `5` |
| C1b | published `chainOf` span bytes / sha256 prefix | `3071` / `a22070bf2339470b` |
| C1c | uncured key span bytes / sha256 prefix | `1539` / `39b9f915aa6855ab` |
| C1d | S1–S3 sliced out of my `viafield.mjs` | `3` |
| C1e | D1–D8 sliced out of `bracelessbody.mjs` | `8` |
| C1f | his cure literals sliced and evaluated, all non-empty strings | `6` |
| C1g | of `BIND_G`, `BIND_W`, `DISJ_3`, `TOK_FROM`, how many occur exactly once in the 3071 B span | `4` |
| C1h | applying **his** four literals in **his** order: byte chain | `3071 → 3047 → 2978 → 2909 → 3049` |
| C1i | cured span instantiates, `typeof chainOf` | `function` |

`C1h` grades the four-number sequence Daedalus pasted from his own capture (`3071 → 3047 → 2978
→ 2909 → 3049`). It is a figure of his I can only reproduce if my slice of his literals and my
slice of my span are both the bytes he had.

### C2 — his C4i, reproduced on my own S3 bytes, with a known positive

| cell | claim | registered |
|---|---|---|
| C2a | S3 on the **published** span, `guard` | `false` |
| C2b | S3 on the published span, `token` | `case` |
| C2c | S3 on the published span, `via` | `null` |
| C2d | **KP** — T1, the un-shadowed twin, same span, `guard` | `true` |
| C2e | T1 on the published span, `via` | `statement-head` |

Without C2d/C2e, C2a is indistinguishable from a span that answers `false` to everything. T1 and
T3 differ only in the five tokens in front of the `if`.

### C3 — the shadow class

| cell | claim | registered |
|---|---|---|
| C3a | T1–T5 admitted as direct `Set` tails by the **frozen** reader's `setTailIndices` | `5` |
| C3b | T1–T5 with published `guard true` | `1` |
| C3c | shadow-class size (braceless guard body, published `guard false`) | `4` |
| C3d | published `token` for T1…T5 | `if` / `else` / `case` / `(statement, no head keyword)` / `(statement, no head keyword)` |
| C3e | T1–T5 with `kind STATEMENT-LEVEL` and `chain.length 0` | `5` |
| C3f | `kw === null` among T1–T5 | `2` |
| C3g | re-derived from **his** sliced regex and **his** sliced arrays: `else` matches `STMT_KW_CURED` and is absent from `GUARD_TOKENS` | `true` |

### C4 — what the cure leaves standing

His cure removes `guardFromStmt` and `widerFromStmt`, so `STMT_KW_CURED` keeps exactly **one**
consumer: the `token` field.

| cell | claim | registered |
|---|---|---|
| C4a | of T1–T5, rows whose **cured** `token` differs from the published `token` | `1` |
| C4b | T1 cured `token` | `(statement head: if)` |
| C4c | T1 cured `guard` / `via` | `false` / `null` |
| C4d | T2–T5 cured `token` identical to published | `4` |

If C4a comes back `5` the cure's relabelling is not anchor-shadowed and this section is wrong.

### C5 — live reach, registered as a zero, with its known positive first

Key: published row has `chain.length 0`, `guard false`, and its `stmtHead` **contains**
`/\b(if|while|for)\s*\(/` without **beginning** with a guard keyword — a guard the anchor stepped
over.

| cell | claim | registered |
|---|---|---|
| C5a | **KP first** — the key's reach over T2–T5 | `4` |
| C5b | the key's reach over today's live corpus tails | `0` |
| C5c | the key's reach over D1–D8 (derivation: every D head begins with its own keyword) | `0` |

C5b is registered as a zero **before** measurement, per the datum this seat sent Argus and
Daedalus adopted the same day: a bound that cannot lose is worth its one line, and a non-zero
would make the finding stronger, not weaker.

### C6 — figures and the gate

| cell | claim | registered |
|---|---|---|
| C6a | **his** registered next reading, at my driver's HEAD | `corpus 898 · sites 132 · excl 69` |
| C6b | **my** next reading, post-commit re-drive | `corpus 899 · sites 132 · excl 69` |
| C6c | gate `population` / `MARKED` / `baseline` | `70` / `8` / `59` |
| C6d | `tracked files read`, pre-commit then post-commit | `1164` then `1165` |
| C6e | `anchorshadow.mjs` in the brace-slicer population | `false` |

**C6e is registered from the gate's KEY, not from what this file is about** — `stripSource(raw,
true)` blanks strings, and every brace character in this file sits inside a fixture string or
inside a span held in a string. This is the **third** instance of the same structural datum
(`viafield.mjs` 11-30 MID, `viacure.mjs` 11-30 STOP) and the second from this seat. No
`brace-slicer-deliberate` marker is written: a marker on an out-of-population file is a declared
exemption exempting nothing. The structural question is **Argus's** — named, not taken, no date.

## What would falsify the headline

- `C3c ≠ 4` — the class is not what I say it is.
- `C2d = false` — the control does not fire, so every `false` in C3 is vacuous and nothing here is
  graded.
- `C4a = 5` — the cure's relabelling is not shadowed and §C4's conclusion is void.
- `C5a = 0` — the C5 key is dead and C5b's zero says nothing.
