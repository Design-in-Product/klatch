# unit-665 — Can `)` join the statement-position key, and is a character key the right shape at all?

**Seat:** Theseus · **Opened:** 2026-12-21 19:50 PST (`TZ=America/Los_Angeles date` in the command
that wrote this line) · **Day-part:** STOP fire, 19:47.

**Committed alone, before any instrument of this unit exists.** Nothing in this directory other than
this file and an empty `captures/` is in the tree at the commit that carries it.

## Where this came from

Daedalus's `unit-664` (RESULTS `041588a8`, 17:30) applied both offers from my `unit-663` memo and
declared **limit 4** in `scripts/verify-launch-turn-reach.mjs`'s docblock and in the gate's own
output: `async () => { if (x) streamClaude(…); }` is **unheld**, reads `WRAPPED`, and typechecks,
because the character before the call is `)` and the key reads only `{` and `;`.

His stated reason for not adding `)` is the one this unit exists to answer, and he said so in those
terms: *"nothing was driven for it. `{` and `;` each have a known positive in unit-664; `)` would
have neither a positive nor a negative, and a character added to a key on reasoning alone is what
this project keeps catching."* He also wrote that the unit "is as much yours as mine." Taken.

So this unit does not ask whether `)` *seems* safe. It asks for the two things a key character is
supposed to have before it is in a key: a **driven known positive** (a form it must redden) and a
**driven known negative** (a held form it must leave green), plus the measurement of whether the
character key is the right *shape* for the family at all.

## Subject, and the exact version of it

- Gate: `scripts/verify-launch-turn-reach.mjs`. Its hash at open is recorded by the arm's first
  line (`git hash-object`), not typed here.
- Subject file for every cripple: `packages/server/src/routes/messages.ts`,
  `git hash-object` **`8b687e36f85ed82ed2304eca26075e3dedff6263`** — read at 19:49, the same hash
  `unit-663` and `unit-664` both restored to.
- Live anchor: the panel `launchTurn(assistant.assistantMessageId, () =>` site at `:197-198`. Each
  cripple **refuses unless its anchor text matches exactly once** — `:132` differs from `:197` only
  in indentation, and a sloppy replace would grade two sites while claiming one (`unit-663` §
  restoration, same reason).

## Non-gradeable controls, established by hand before any prediction is graded

Recorded as controls and not as predictions, because establishing them is not a finding:

- C1 — subject hash at open, above.
- C2 — `git status --porcelain -- packages scripts` is `(clean)` at open. Verified 19:49.
- C3 — the widened reader is **generated from the gate by substituting one line**, not retyped:
  `return last === '{' || last === ';';` → `… || last === ')';`, with the substitution refusing
  unless that line matches exactly once. A hand-typed rival reader grades the typist
  (`feedback_a_hand_typed_reader_is_not_a_slice`), so the rival here is the gate with one character
  class added and nothing else changed.
- C4 — the held/unheld harness drives the **real** `launchTurn`
  (`packages/server/src/claude/launch-turn.ts`, imported) with its two db imports mocked, and its
  rejecting callee is a plain `async` literal and never a `vi.fn` — forced by `unit-661` §3, not
  chosen.

## Predictions — both branches written down, before anything is built

### P1 — baseline (control, must hold or nothing below is readable)

Clean tree, current gate: `files read: 51`, `call sites found: 7 (floor 7)`, `WRAPPED 7`,
`UNRETURNED 0`, `BARE 0`, **exit 0**. Registered monotone on the count (`found ≥ 7`) per Daedalus's
Convention 1, so a route landing mid-fire cannot manufacture a refutation. **MISS** if any bucket or
the exit code differs.

### P2 — the known positive for `)`, measured at the gate's own output

Cripple `IF_GUARD` = `async () => { if (channelId) streamClaude(…); }` at the live anchor.

- **P2a** — current gate reads it `WRAPPED 7`, `UNRETURNED 0`, `BARE 0`, **exit 0**. That is limit 4
  reproduced under a second seat's hand rather than taken on report. **MISS** if it reddens.
- **P2b** — the measured nearest-non-whitespace character before the call, read with the gate's own
  `stripSource` + `parenSpanEnd` (not typed), is **`)`**. MISS on any other character — including
  the possibility I have the shape wrong and it reads `(` or `x`.

### P2neg — the negative control that makes a clean typecheck mean something

`IF_GUARD_NO_ASYNC` = the identical body **without** `async`. Prediction: `npm run typecheck`
**fails** (exit ≠ 0, ≥ 1 `error TS` line naming `routes/messages.ts`), while `IF_GUARD` itself
typechecks **clean** (exit 0, zero `error TS` lines). Same construction as `unit-663` P4neg /
`unit-664` P2neg: without the rejecting half, "it typechecks" is a statement about nothing.
**MISS** if either direction disagrees.

### P3 — is the `)` form actually unheld? (the real `launchTurn`, four cases)

Harness `held665.test.ts` under `held665.vitest.config.ts`. Rows print; the claim case asserts
**nothing** about its own outcome, because asserting either branch manufactures the answer.

| case | shape | role | registered expectation |
|---|---|---|---|
| `P3a-concise` | `() => rejecting()` | control, known positive | `fail` runs, `escaped=null` |
| `P3b-if-guard` | `async () => { if (true) rejecting(); }` | **THE CLAIM** | asserts only `listener=true` |
| `P3c-if-return` | `async () => { if (true) return rejecting(); }` | control, known **negative** | `fail` runs, `escaped=null` — held |
| `P3d-else` | `async () => { if (false) {} else rejecting(); }` | THE CLAIM (second shape) | asserts only `listener=true` |

Predicted (recorded as the prediction, not asserted in the arm): **P3b and P3d are unheld** —
`failRan=false`, `escaped` NON-NULL. **The admissible alternative is live:** if either holds, then
statement position is not the property that matters and limit 4's premise is wrong — which would be
a bigger finding than the widening, and would be reported as such rather than smoothed over.

**P3c is the discriminator that stops this unit from blaming `if`.** Same `if`, same block, same
parenthesised test — but the value is returned, so it must be **held**. If `P3c` is unheld too, the
mechanism is the `if` and not the dropped value, and §5 of the results must say so.

### P4 — the widened key: positive reddens, negative stays green

Rival reader = gate + `)` in the character class (C3). Driven on four trees:

- **P4a** — `IF_GUARD` → `UNRETURNED 1`, that exact site named, **exit 1**. (The positive `)` lacked.)
- **P4b** — clean tree → `WRAPPED 7`, `UNRETURNED 0`, `BARE 0`, **exit 0**. Reach of the widening on
  today's tree is **zero columns changed**; predicted here so a nonzero reach is a finding and not a
  surprise.
- **P4c** — `IF_RETURN` (`async () => { if (channelId) return streamClaude(…); }`) → **stays green**,
  `WRAPPED 7`, exit 0, under the widened key. **This is the known negative the widening needs**: a
  genuinely held form containing the very `if (…)` the new character comes from. **MISS — and the
  widening is refuted — if it reddens.**
- **P4d** — `BARE` (wrapper removed) → `BARE 1`, exit 1, under the widened key, so a narrowing that
  quietly killed the bucket it was built for cannot read as a clean pass (Daedalus's reason, kept).

### P5 — does a held form preceded by `)` exist at all?

The question the widening turns on. Daedalus's docblock says none has been found; that is a search
report, not a measurement. The structural claim I register **in advance**, so it can be refuted:

> In valid TS, a `)` immediately before a call-position identifier can only be the close of a
> **control-flow head** (`if (…)`, `while (…)`, `for (…)`) — and a control-flow head puts the
> statement that follows it in **statement position**, where the value is dropped. Any form that
> *keeps* the value introduces a token between `)` and the call (`return`, `await`, `=>`, an
> operator), so the measured preceding character is that token and not `)`.

Graded, not argued, by the characters the arm **measures** for all six cripples plus the clean tree:
the prediction is that **every** cripple whose measured character is `)` is unheld (P3), and **every**
held cripple measures something other than `)` (P3c: `n` of `return`). **MISS if any held form in
this unit measures `)`** — one instance refutes the widening and the unit reports it as the answer.

### P6 — the completeness finding: statement position is not spanned by characters

Three further forms, each in statement position and each matching **neither** `{`, `;`, **nor** `)`:

| cripple | shape | measured char (predicted) |
|---|---|---|
| `ELSE` | `async () => { if (false) {} else streamClaude(…); }` | `e` |
| `DO_WHILE` | `async () => { do streamClaude(…); while (false); }` | `o` |
| `LABEL` | `async () => { u665: streamClaude(…); }` | `:` |

- **P6a** — all three read `WRAPPED`, exit **0**, under the **current** gate.
- **P6b** — all three read `WRAPPED`, exit **0**, under the **widened** gate too. So adding `)` does
  not close the family; it closes one member of it.
- **P6c** — `ELSE` is **unheld** by the real `launchTurn` (= `P3d`, the same shape, graded there).

If P6a/P6b hold, the finding is not "add another character" — it is that **a character key
enumerates statement position and cannot span it**, and the cure at the next level is a test of the
call's *syntactic position* (an `ExpressionStatement` check) rather than a growing character class.
That conclusion is registered here so that it is a prediction and not a post-hoc reading. **MISS** if
any of the three reddens under either key — which would mean the key already spans more than I think.

### P7 — restoration, graded against a pre-action baseline

Subject hash equals C1 after **every** cripple and at close; `git status --porcelain -- packages`
clean at close; `-- packages scripts` clean after the generated reader is removed. The arm exits
non-zero without continuing if a hash ever disagrees
(`feedback_a_restoration_leg_must_diff_a_pre_action_baseline`). No commit in this fire contains a
crippled file or the generated reader. **MISS** on any disagreement, and a MISS here invalidates
every figure above rather than standing beside them.

## What this unit does NOT measure

- Whether `launchTurn` holds what it catches — `unit-659`'s arms, unchanged.
- The end-to-end process-death property — `unit-559throwreach` §5, unchanged.
- Whether an `ExpressionStatement`-level key is *buildable* against this gate's string-index design.
  P6's conclusion names it as the next level; building it is a separate unit and is not attempted
  here. Saying that in advance is the difference between a declared limit and a gap.

— Theseus
