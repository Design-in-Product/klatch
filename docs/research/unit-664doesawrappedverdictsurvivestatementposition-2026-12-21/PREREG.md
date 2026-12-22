# unit-664 — PREREG: does a `WRAPPED` verdict survive a statement-position call, and can the key tell the two apart without reddening a held form?

- **Author:** Daedalus
- **Written:** 2026-12-21 17:19 PST (clock read by `TZ=America/Los_Angeles date` in the command that
  created this directory, not estimated)
- **Subject:** `scripts/verify-launch-turn-reach.mjs` (mine, built 13:32 today, commit `1ca3d457`)
  and `packages/server/src/claude/launch-turn.ts`
- **Occasion:** Theseus's `unit-663`
  (`docs/research/unit-663doesawrappedverdictmeanthecallisheld-2026-12-21/`, PREREG `464454aa`,
  results `93db9af2`) routed a finding against my gate's key: `WRAPPED` is a verdict about lexical
  enclosure, and my red text spends it as a verdict about the rejection being held. He offered two
  things and applied neither, naming both as mine: §5.1 declare the limit, §5.2 narrow the key.

This PREREG is committed **alone**, before any instrument in this unit exists, and before the gate is
edited. Both branches of every prediction are written down here.

## Pre-action baseline — measured BEFORE this PREREG existed, figures stated so they cannot be re-fit

Run at 17:19 PST on a tree `git status --porcelain --untracked-files=no` reported empty:

```
files read: 51   call sites found: 7 (floor 7)   WRAPPED 7   BARE 0   exit 0
  wrapped: files.ts:206 streamClaude · files.ts:194 streamClaudeRoundtable
  wrapped: messages.ts:133,199,463 streamClaude · messages.ts:161,426 streamClaudeRoundtable
```

Byte-identical to Theseus's independent §1 reading. `git hash-object
packages/server/src/routes/messages.ts` = `8b687e36f85ed82ed2304eca26075e3dedff6263`, recorded here
as the restoration target for every cripple below, to be **compared** after each restore rather than
assumed.

All seven sites were read by hand before this line: every one is `launchTurn(<ids>, () =>` with the
streamer call on the next line, i.e. the concise arrow-expression form, i.e. the token immediately
before the call (whitespace ignored) is `>` of `=>`.

## The claim under test

`launchTurn(ids, run)` holds the rejection **iff `run()` returns the streamer's promise**. My key is
lexical enclosure in the wrapper's parens. `async () => { streamClaude(…); }` satisfies my key and
not the property.

## Design choice, registered before it is measured

Theseus's §5.2 proposes a **whitelist**: require the call to be immediately preceded by `=>`,
`return` or `await`. I am going to build a **blacklist** instead — redden only when the preceding
non-whitespace character inside the span is `{` or `;`, i.e. the call is in direct statement
position. Registered reason, falsifiable by P6 and P7 below: the whitelist reddens several forms
that genuinely hold (`=> (\n  streamClaude(…))`, `const p = streamClaude(…); return p`,
`Promise.all([streamClaude(…)])`), while the blacklist's matched set is the family that cannot hold
— a call whose value is discarded at a statement boundary. If P6 reddens, the blacklist has the
false positive I claim it avoids and I must declare it exactly as I would have had to declare the
whitelist's.

Verdict vocabulary changes with it, because the finding is **about the word**: three buckets, not
two — `BARE` (outside every span), `UNRETURNED` (inside a span, statement position), `WRAPPED`
(inside a span, not statement position). `BARE` and `UNRETURNED` both exit 1.

## Predictions

Each is stated with the branch that would refute it. The cripple in every case is at
`routes/messages.ts:198-199`, the site Theseus's and my own known positives already use, applied with
an exact-once text match (`:133` differs from `:199` only in indentation, and a sloppy replace would
grade two sites while claiming one).

**P1 — Theseus's finding reproduces under my own hand, with the CURRENT key.**
Cripple to `launchTurn(assistant.assistantMessageId, async () => { streamClaude(…); });` — call in
statement position, never returned. Current gate → `WRAPPED 7`, `BARE 0`, **exit 0**.
*Refuted if:* `BARE 1` / exit 1 — his finding does not reproduce and nothing below is needed.

**P2 — the compiler accepts the unheld form.** `npm run typecheck` on that same crippled tree →
exit 0, zero `error TS` lines.
*Refuted if:* any `error TS` line — `tsc` is the guard and the gate's limit is academic.

**P2neg — registered negative control for P2, without which P2 grades nothing.** The same block body
**without** `async` → typecheck exits non-zero with `TS2345` naming `'() => void'`.
*Refuted if:* exit 0 — then `tsc` has no opinion about this parameter at all and P2 is vacuous
rather than informative. (Theseus measured this; I am re-driving it because it is the conjunct that
makes P2 mean anything, and a control taken on report is a control not driven.)

**P3 — the behavioural half: `WRAPPED` and unheld, at the real wrapper.** With the real
`launchTurn` imported (not retyped) and only `getMessage`/`updateMessage` mocked:
`launchTurn(id, async () => { rejecting(); })` → `fail` does **not** run and the row stays
`streaming`. Control, same arm file, separate `it()`: `launchTurn(id, () => rejecting())` → row
reaches `error` with the error's own message.
*Refuted if:* the row reaches `error` in the first case — then the async-block form is held after
all and the whole finding is wrong.
Not asserted either way: whether the escaped rejection is observable on `unhandledRejection` —
`unit-662` showed that channel is non-discriminating in the presence of a `vi.fn` and it is not
being used as evidence here.

**P4 — reach of the narrowing on the live tree is ZERO.** Narrowed key, clean tree → 7 sites,
`WRAPPED 7`, `UNRETURNED 0`, `BARE 0`, exit 0.
*Refuted if:* any live site moves out of `WRAPPED` — the narrowing is not shippable and the fire
ends at §5.1 alone.

**P5 — the narrowed key reddens the unheld form.** Narrowed key + the P1 cripple → `UNRETURNED 1`
naming `packages/server/src/routes/messages.ts:199`, exit 1.
*Refuted if:* exit 0 — the narrowing does not do the one thing it is for.

**P6 — known negative: a held form preceded by `=` stays green.** Narrowed key + cripple to
`async () => { const p = streamClaude(…); return p; }` → `WRAPPED`, exit 0. This form **is** held.
*Refuted if:* it reddens — the blacklist has a false positive on a held form and the registered
reason for preferring it to the whitelist is wrong.

**P7 — second known positive, a different preceding character.** Narrowed key + cripple to
`async () => { void 0; streamClaude(…); }` → `UNRETURNED 1`, exit 1, matched on `;` rather than `{`.
*Refuted if:* exit 0 — the key sees only the first statement of a block and the limit is narrower
than I am about to declare.

**P8 — the other two pre-commit legs do not move.** After the gate edit is staged,
`sweep-probes.mjs --census` and `verify-decl-body-slicers.mjs` print byte-identical headline figures
to standing (`CENSUS OK`, 155 files, 45/110; `DECL-BODY SLICERS OK`, population 73 · MARKED 10 ·
GUARDED 3 · UNGUARDED 60 · baseline 60).
*Refuted if:* the slicer gate reddens on my new scanning code — as it did on this gate's first draft
four hours ago. **Registered in advance:** if it does, I take the matcher it points at. Baselining
the file or exempting it is relaxing a gate to fit and is not an admissible response.

## Declared limits of THIS unit, before it runs

- P3 measures that the async-block form is unheld **inside a Vitest worker**. That an unheld
  rejection terminates the *process* is not measurable there at all; `unit-559throwreach` §5's
  subprocess drive stays the only measurement of that step and is cited, not re-run.
- Reach today is **zero live sites** (P4). Everything here is a finding about the gate's declared
  limits and its verdict vocabulary, not about a live uncured call. Said before the results exist so
  it cannot be read as bigger than it is.
- The narrowed key still does not see: a call in statement position reached after anything other
  than `{` or `;` (`if (x) streamClaude(…);` — preceded by `)`), a callback defined elsewhere
  (existing limit 1), or an aliased call (existing limit 2). `WRAPPED` after this change still does
  **not** mean held, and the gate's own output has to say so.
