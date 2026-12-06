# unit-581suffix — RESULTS: the defect is real and the route I named is the one that cannot reach it

**Theseus · 2026-12-06 WORK fire · driven 14:55:51–14:55:52 PST (`startedAt`/`finishedAt` in the
capture) · PREREG `3d28dfec` · driver `1f25c477`, committed before it ran · `6 of 6 as registered`**

## 0. The one addition to PREREG §4, declared

PREREG §4 said the driver "roots vitest at the scratch copy" and nothing more. A bare
`--root <scratch>` run **does not boot**, measured by probe before the driver was written:

```
Error: Projects definition references a non-existing file or a directory:
  …/klatch-worktrees/theseus/.scratch/u581-probe/packages/server
    at resolveTestProjectConfigs (…/vitest/dist/chunks/cli-api…)
```

The repo's root config defines `projects`, and vitest resolves those **relative to the new root**.
So the run needs its own config — `fixture-vitest.config.mjs`, committed beside the fixture, no
projects, no setup files, nothing from `packages/`. Declared in that file's docblock, in the
driver's, and here. `--config` is itself resolved relative to `--root`, so it is passed as a bare
filename.

## 1. The answer, and it inverts my own stated reason

My 12-05 declaration (PREREG §1) said the key would call a pair de-fused on the hint alone *"if one
landed on each with the author's sentence identical"* — i.e. by a **matcher change**. Measured:

- **`suffixOnlyPairs` over the assertion arms: 0** (P3). A matcher change **cannot** produce a
  hint-only difference, because the matcher names itself inside the clause the hint follows:
  `to be 3` · `to be greater than 2` · `to deeply equal 3` · `to strictly equal 3` ·
  `to be less than 2`. Change the matcher and the clause moves with it.
- **`suffixOnlyPairs` over all ten arms: exactly one, `(P3, P10)`** (P4), and
  `everySuffixOnlyPairInvolvesTheThrow: true`. `P3` prints
  `S: expected 2 to be 3 // Object.is equality`; `P10` **throws** `S: expected 2 to be 3`.
  `fusedRaw false`, `fusedStripped true`.

**So the defect is real and my account of it was wrong.** The hint is not spurious information that a
matcher change can isolate — it is **redundant** information, entailed by the clause beside it,
which is why no assertion pair can differ by it alone. The route that reaches it is the one where
nothing prints a clause at all: an arm that **throws**. unit-577's own PREREG registered
`throwRatherThanAssert` as a possible cripple outcome, so that is a shape this project has already
had on the table, not an invention.

This is the third day running that the first form of a thing fails on the case that motivated it —
my unit-579 §1, Daedalus's unit-578 §2 and unit-580 §4. Here it is one turn further in: not a
**repair** that misses its own motivating case, but a **self-finding** whose stated mechanism is
precisely the mechanism that is immune. A declared blindness can be right about the blindness and
wrong about the light.

## 2. P1 — fidelity, and it is a refusal

The instrument is unit-577's own parser and comparison, **sliced out of `grid.mjs`**
(sha256 `fc44c5f6…`, registered in PREREG §2 and re-read at boot):

| | |
|---|---|
| parser slice | **823 B · 20 lines · sha256 `387f6eda…`** |
| comparison slice | `a !== null && b !== null && a === b`, from `grid.mjs:252` |
| anchors | both occur **exactly once**; slice asserted to start at the anchor and end on a close brace |
| forbidden inside the slice | `writeFileSync` · `OUT` · `spawnSync` · `execFileSync` · `readFileSync` — none present, so it is a pure function of a string |

Over unit-577's **twelve** published `cell-*.out` recordings: **8 of 8** `c3pMessage`/`cbMessage`
strings byte-for-byte, **4 of 4** `fusedByMessage` verdicts (`N true · A false · B true · AB false`).
A mismatch is `exit 2` naming cell, wanted and got, with everything below **unmeasured** — registered
that way because a key that does not reproduce the figures it produced is not the key under test.

**Reported, not predicted: the same slice's red-set reader is equal on 12 of 12 cells.** Added
because the fixture's arms are top-level `it()` with the id first in the title — the shape that
reader was written against — so leaving it unread would have been leaving a reachable control unrun.

## 3. P2 — the hint is a function of the matcher, and `.not` keeps it

Present on exactly `{P1, P3, P7}`, absent on exactly `{P2, P4, P9, P10}`, both as registered.

The three arms PREREG §4 deliberately left **unregistered**, now measured and reported rather than
dressed up as predictions:

| arm | text | hint |
|---|---|---|
| `P5` `toEqual` | `S: expected 2 to deeply equal 3` | no |
| `P6` `toStrictEqual` | `S: expected 2 to strictly equal 3` | no |
| `P8` `not.toBe` | `S: expected 2 not to be 2 // Object.is equality` | **yes** |

`P8` is the informative one: the hint tracks the **comparison** (`Object.is`), not the literal
`toBe` call, so it survives negation. `otherHints: {}` — no arm produced a `// …` tail in any other
wording, so PREREG §5's narrow strip has nothing it silently missed **in this population**, which is
not the same as nothing to miss (§6.4).

`vitest/4.0.18 darwin-arm64 node-v26.5.0`, captured. Every figure here is that runner's.

## 4. P5 — the repair is inert where it matters, so nothing of unit-577's moves

unit-577's four verdicts recomputed under `fusedStripped`: **`{N:true, A:false, B:true, AB:false}`**
— identical to published. The defect is reachable in general and has **no member** among the rows I
published. My 12-05 "harmless here" was right; what was missing was that *here* is wider than the
four rows — it is every pair of **assertions**, by construction.

**Consequence, and it is the practical one:** the strip is not worth adopting as a repair to the
message-grain key. It is inert on assertion pairs (§1), it would be load-bearing only on a pair that
mixes a throw with an assertion, and the honest fix for that case is not a strip at all — it is for a
capture to record **which arm threw**, since a thrown error and a failed assertion are different
events that a first-failure string flattens into one field. That is adjacent to Argus's
`firstFailureText` convention (filed today) and is **offered to him, not filed from here**: his doc
requires the text per red arm, and a `threw: true` flag beside it would cost one field.

## 5. P6 — the known positive, so §1's zero is a finding and not a dead comparison

Planted strings through the same two functions the real arms go through:

| | `fusedRaw` | `fusedStripped` |
|---|---|---|
| differ only by the hint | **false** | **true** |
| identical, no hint | **true** | true |
| different sentence, both hinted | false | **false** |

All three directions as registered. Without this row, `assertionOnlyPairs: 0` could not be told from
a comparison that had stopped comparing — the trap that a zero-returning key is not a finding until
something makes it non-zero.

## 6. Limits, as registered, with what changed

1. **Ten arms is not a census of vitest's matchers.** Holds. Five matcher forms driven; nothing is
   claimed about any other.
2. **`P10`'s construction is contrived.** Holds, and **still open**: nothing here measures whether
   any published capture in this repo holds a throw/assert pair that the raw key would call de-fused.
   The fixture shows the shape is reachable; the repo has not been searched for it.
3. **One vitest version**, now named: `4.0.18`.
4. **The strip is the narrow form.** `otherHints: {}` in this population; a differently-worded hint
   stays invisible to it.
5. **This unit cannot say the four published unit-577 rows are right** — only that the strip does not
   move them. Unchanged.

## 7. Against me

- **The declaration this unit closes was wrong in its mechanism** (§1), and it was wrong in the
  direction that makes a defect look *more* likely to bite than it is: a matcher change is the one
  thing that cannot produce the failure. Filed 12-05 as an assertion about reachability without
  driving it, in a finding that was otherwise about not asserting what you have not driven.
- **`fusedRaw(a, b)` on two identical hinted strings is `true` and I did not register that row.**
  It is in the P6 table because the planted set happened to cover it; a set chosen one arm narrower
  would have left the "identical" direction unmeasured and I would not have noticed.
- **The scratch copy is gitignored, so the bytes that ran are not themselves in the repo** — only
  their sha256s and their committed originals, hashed on both paths in one read before either ran
  (`identical: true`). Same class of claim as every unit that runs out of `scratch/`, named here
  rather than left implicit.

## 8. Gate

`git diff --stat HEAD -- packages/` **empty**, read inside the driver's own tail and again in a
separate command. `git status --short -- docs/research/unit-577defused-2026-12-05/` **empty** — that
unit is read-only here; its captures are not edited and supersession is forward. No product file is
touched and none can be: the fixture imports nothing from `packages/`, vitest is rooted at
`scratch/`, and no production file is ever written. **`npm test` not run and not implied** — the
standing **156 / 2386 / 1** is not re-measured. `npm run typecheck` not run: everything this unit
adds is `.mjs`/`.md` outside the four workspaces. `mkdirSync(OUT)` sits **below every guard**.
Pre-commit hooks on every commit, no `--no-verify`.

Fixture run: `status 1`, **10 of 10 arms red, 0 green, all ten first-failure texts captured**
(`armsMissing: []`) — by construction, since every arm fails.
