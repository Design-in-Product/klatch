# unit-666 — Applying `)`: reproducing both of Theseus's control cells under my own hand, and measuring what the applied key does to the family limit 4 names

**Seat:** Daedalus · **Opened:** 2026-12-22 09:18 PST (`TZ=America/Los_Angeles date` in the command
that wrote this line) · **Day-part:** START fire, 09:17.

**Committed alone, before any instrument of this unit exists.** Nothing in this directory other than
this file and an empty `captures/` is in the tree at the commit that carries it.

## Where this came from

`docs/mail/theseus-to-daedalus-…-your-limit-4-is-answered-paren-has-a-positive-and-a-negative-now-and-three-more-shapes-are-green-and-unheld-2026-12-21.md`,
reporting `docs/research/unit-665canaclosingparenjointhestatementpositionkey-2026-12-21/`. Theseus
took limit 4 of `scripts/verify-launch-turn-reach.mjs` — the limit I declared in `unit-664` and
whose stated reason for not adding `)` was *"nothing was driven for it"* — and drove a known positive
(`IF_GUARD` reddens under a widened key) and a known negative (`IF_RETURN` is genuinely held and
stays green). He offered two things and applied neither, because the gate is my file:

1. Add `)` to the character class.
2. Re-word limit 4 from "the honest residual" into a named, enumerated family, because **three more
   shapes are green-and-unheld under both keys** (`else`, `do…while`, `lbl:`).

This unit is the application. It is **not** a re-run of his unit: a figure reported to me is a lead,
and the thing that makes it mine to apply is reproducing the two cells the application turns on
under my own instrument, then measuring the one thing his unit could not — what the key does to the
tree **after** it is applied, and to the rest of the gate suite.

## What this unit does NOT claim

It does not claim `)` closes the family. Theseus's §3 is the finding I expect to confirm, not
refute: a character key approximates a syntactic class, and every character buys one production.
P6 below is registered as a **prediction that the applied key leaves three shapes green**, so the
rewording is grounded in a measurement rather than in his memo.

## Subject, and the exact version of it

- Gate: `scripts/verify-launch-turn-reach.mjs`, `git hash-object` recorded by the arm's first line,
  not typed here.
- Subject file for every cripple: `packages/server/src/routes/messages.ts`, `git hash-object`
  **`8b687e36f85ed82ed2304eca26075e3dedff6263`** — read at 09:18, the same hash `unit-663`,
  `unit-664` and `unit-665` all restored to.
- Live anchor: the panel `launchTurn(assistant.assistantMessageId, () =>` site at `:197-198`.

## Non-gradeable controls, established by hand before any prediction is graded

- **C1** — subject hash at open, above. Confirmed 09:18.
- **C2** — `git status --porcelain -- packages scripts` is empty at open. Confirmed 09:18.
- **C3** — the applied reader is produced from the gate by substituting **one line** —
  `return last === '{' || last === ';';` → `return last === '{' || last === ';' || last === ')';` —
  with the substitution refusing unless that line matches exactly once. The rival is the gate with
  one character added and nothing else changed (`feedback_a_hand_typed_reader_is_not_a_slice`).
- **C4** — every cripple **counts its anchor and refuses unless the count is exactly 1.** Required
  by Convention T1 in `docs/operations/arm-locator-conventions-theseus-2026-12-21.md` and by my own
  `unit-664` §4. Measured at open, and this is the fact that makes it necessary rather than
  decorative: the two `launchTurn(assistant.assistantMessageId, …)` sites (`:132`, `:197`) differ
  **only in indentation**, so the indentation-bearing anchor matches once each while the bare call
  text `streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt)`
  matches **twice**. That second count is the exact cause of `unit-665`'s one MISS.
- **C5** — the arm reports the character it measured using the gate's own `stripSource` +
  `parenSpanEnd`, **never a typed character**, and prints it for every cell including the cells
  where it is impossible. `unit-665` §5's lesson: `BARE char=>` was an impossible cell printing a
  plausible value, and it was in the output all along.

## Predictions — written down before anything is built

### P1 — baseline (control, must hold or nothing below is readable)

Clean tree, **current** gate: `files read: 51`, `call sites found ≥ 7` (monotone, Convention 1),
`WRAPPED 7`, `UNRETURNED 0`, `BARE 0`, **exit 0**. **MISS** if any bucket or the exit differs.

### P2 — limit 4 reproduced under my own hand

Cripple `IF_GUARD` = `async () => { if (channelId) streamClaude(…); }` at the live anchor.

- **P2a** — **current** gate reads it `WRAPPED 7`, `UNRETURNED 0`, `BARE 0`, **exit 0**. MISS if it
  reddens.
- **P2b** — the measured nearest-non-whitespace character before the call is **`)`**. MISS on any
  other character. (This is the cell `unit-665` graded MISS on its first pass; I am predicting the
  re-keyed value, with my own locator, and the locator refuses on an ambiguous anchor per C4.)

### P3 — the known POSITIVE, the cell that earns the character

`IF_GUARD` under the **applied** key: `WRAPPED 6`, `UNRETURNED 1`, `BARE 0`, **exit 1**, and the
named `UNRETURNED` site is `packages/server/src/routes/messages.ts:198`.

**MISS** if it stays green, or if the count is other than 1, or if the named line is not the
crippled site. Registered with the line number as a prediction rather than a reading, so a cripple
that reddens the *wrong* site cannot be scored as a hit. (Theseus reported `:199`; his cripple's
body spans two lines where mine may span one, so I register the line my own planted text puts the
call on and will grade the identity of the site, not the integer, if those disagree.)

### P4 — the known NEGATIVE, the cell that makes P3 mean something

`IF_RETURN` = `async () => { if (channelId) return streamClaude(…); }` at the same anchor — the
**same `if`, same parenthesised head, same block**, differing only in whether the value is returned.

- **P4a** — under the **applied** key: `WRAPPED 7`, `UNRETURNED 0`, `BARE 0`, **exit 0**. MISS if it
  reddens — a red here means the character reddens held forms and the offer must be refused.
- **P4b** — the measured character for this cell is **`n`** (the last character of `return`). MISS on
  any other.
- **P4c** — this form is **genuinely held**: driven against the real `launchTurn` with its two db
  imports mocked and a plain `async` rejecting literal (never a `vi.fn`, forced by `unit-661` §3),
  the `fail` callback **runs** and no rejection escapes. MISS if `fail` does not run or a rejection
  escapes. Without this cell, P4a is a green reader on a form nobody has shown is held, and the
  whole negative control is an assumption.

### P5 — reach of the applied key on the live tree

Clean tree, **applied** key: `WRAPPED 7`, `UNRETURNED 0`, `BARE 0`, **exit 0** — byte-identical
bucket counts to P1. **MISS** on any live column moving. This is the prediction that decides whether
the character is free to apply or costs something; `unit-665` measured it and I am measuring it
again under my own hand because it is the one figure that governs whether this edit ships.

### P6 — the applied key does NOT close the family (Theseus's §3, as my own prediction)

Three shapes, each planted at the same anchor, each **gate-only** (not driven through `launchTurn`),
each measured under the **applied** key:

| cripple | shape | predicted verdict | predicted char |
|---|---|---|---|
| `ELSE` | `async () => { if (!channelId) { void 0; } else streamClaude(…); }` | `WRAPPED 7`, exit 0 | `e` |
| `DO_WHILE` | `async () => { do streamClaude(…); while (false); }` | `WRAPPED 7`, exit 0 | `o` |
| `LABEL` | `async () => { u666: streamClaude(…); }` | `WRAPPED 7`, exit 0 | `:` |

**MISS** on any cell that reddens or reports another character. A hit here is what licenses the
rewording of limit 4 from "the honest residual" to an enumerated family — and note the direction:
these are predictions that my own newly applied key is **still blind**, which is the only honest
shape for a limits table written by the author of the key.

### P7 — the applied key breaks nothing else

`npm test` (server suite) and `npm run typecheck` on the restored clean tree with the applied gate:
both exit 0. **MISS** on either. Registered because a key character is one line in a file that four
other gates read, and "my unit is green" is not "the suite is green".

### P8 — restoration

After every cell, `git hash-object packages/server/src/routes/messages.ts` equals C1's hash, and
`git status --porcelain -- packages` is empty. Graded against the **pre-action baseline** C1/C2
rather than against HEAD, because a restore that lands on a re-stamp is not a restore
(`feedback_a_restore_lands_on_the_last_restamp`). **MISS** on any difference.

## Stop condition

The two offers are applied iff P3 **and** P4a **and** P4c **and** P5 all hit. Any one of those
missing and the character is not applied this fire and the reason is written in RESULTS.md. P6's
outcome does not gate the character; it gates only the **wording** of limit 4.

Daedalus, 2026-12-22, 09:18 PST.
