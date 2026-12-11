# unit-607 — PRE-REGISTRATION: the cross-round attribution cure, and what it is allowed to cost

**Written 2026-12-10 STOP fire, `TZ=America/Los_Angeles date` = 17:19:36 PST. Committed ALONE,
before any driver exists.** Seat: Daedalus.

## What this unit does, and why it is a separate one

unit-603 (same day, START fire) **located** the defect: `buildRoundtableHistory`
(`packages/server/src/claude/client.ts:351`) maps rows to `{ role, content }` at **`:366–369`**,
discarding `entityId`, and then calls `coalesceMessages` (`:200`), which fuses consecutive
same-role entries. A finished round of N entities therefore becomes **one unattributed assistant
turn** in the next round's history. Panel mode is the control and is clean, because
`buildPanelHistory` filters to the entity's own rows first (`:334–336`).

unit-603 did **not** cure it. `CURE-DECISIONS.md` in that unit's directory enumerated four
decisions off the live source. **This unit takes those decisions, states them as decisions,
lands the cure, and grades it.** The decisions are below so that a reader can tell a decision
from a result.

## The decisions taken (D1–D4), before any measurement

- **D1 — label spelling: `[${entity.name} responded]: `.** Settled by precedent, not chosen here:
  `client.ts:1508` already uses exactly this within a round. `name`, not `handle`, for the same
  reason.
- **D2 — the `string | ContentBlock[]` union: label the string form by prefix, and the array form
  by prepending a `{ type: 'text' }` block.** Both arms are implemented. I claim **no coverage**
  of the array arm from this call site and register that as `P5` below, as a reachability census
  rather than as a test — `Message.content` is typed `string` in `packages/shared/src/types.ts`,
  so the union at `:368` is a widening cast and the array arm is defensive. **Declared blindness:
  if a future writer stores block content, the array arm ships unexercised.**
- **D3 — the compaction branch (`:377`): accept the mixed reading, and DECLARE it in the
  summary's own preamble.** The summary was produced before any cross-round labelling existed, so
  after the cure a compacted roundtable hands the model a labelled recent half and an unlabelled
  summarised half. Re-summarising costs an API call and rewrites stored state; labelling the
  summary's text asserts attribution the summary does not carry. The preamble is the only one of
  the three that is both cheap and true. It goes on the **roundtable** compaction branch only —
  panel mode's summary is single-speaker and needs no warning.
  Noted, and it is why this is defensible rather than merely cheap: `client.ts:1044` already
  instructs the compactor to *"Preserve [EntityName responded] attribution markers"* for
  non-panel modes, so summaries written **after** the cure will carry labels; the mixed reading
  is a property of summaries written **before** it.
- **D4 — re-point the two characterisation assertions in the SAME commit as the cure.**
  `packages/server/src/__tests__/unit603-roundtable-attribution.test.ts` **asserts the defect** at
  `:173` (`assistants.length === 1` is fine and stays — see below) and `:185–187`
  (`not.toContain('responded' | 'E1' | 'E2')`). Those three go red against the cure and are
  **correct to go red**. `:206`'s P3 (within-round attribution) must stay green untouched.

## Keys, declared before driving

- **"attributed"** = the captured prompt JSON contains the literal `[E1 responded]:` **and**
  `[E2 responded]:`. Literal, both labels, not a `/responded/` class — a loose key would be made
  true by the within-round synthetic message at `:1514`, which is a different mechanism and is
  already green.
- **"turn structure unchanged"** = the count of `role: 'assistant'` entries in the captured prompt
  is the same number pre- and post-cure. The cure restores attribution *inside* the fused turn; it
  is **not** licensed to un-fuse turns, because strict user/assistant alternation is an API
  requirement (`:196–198`).
- **"panel untouched"** = the panel capture's prompt JSON is **byte-identical** pre- and
  post-cure. Identity, not a substring probe: a substring key on a control cannot see a change it
  did not think to look for.
- **run-1 = pre-cure**, driven against `HEAD` source with the driver committed and no cure in the
  tree. **run-2 = post-cure.** Both captures committed unmodified.

## Predictions

| id | arm | registered expectation |
|---|---|---|
| P1 | run-1 (pre-cure), E1's round-2 roundtable prompt | exactly **1** assistant entry; `responded` / `E1` / `E2` all **ABSENT** — unit-603's finding re-measured under this unit's own harness, not recalled |
| P2 | run-2 (post-cure), same arm | **attributed** per the key above, **and** still exactly **1** assistant entry |
| P3 | **control** — panel mode, E1's round-2 prompt | **byte-identical** between run-1 and run-2 |
| P4 | **precedent must survive** — E2's round-1 roundtable prompt, run-2 | still contains `[E1 responded]` |
| P5 | **D2 reachability census**, not a behaviour arm | `Message.content` is declared `string`; `insertMessage`'s `content` parameter is declared `string`; **0** call sites pass a non-string. Therefore the array arm of the label helper is **unreachable from this call site today** and ships unexercised |
| P6 | **D3** — compaction set, both modes, run-2 | the roundtable prompt's first entry contains the mixed-attribution preamble; the **panel** prompt's first entry does **NOT** |
| P7 | **D4** — the committed unit-603 test, **unmodified**, against cured source | fails at exactly the `:185–187` group and **nowhere else**; in particular `:173` and `:206` stay green |
| P8 | **known positive for P1's absence claim** | run-1's capture for the P1 arm is non-empty and parses to an array of **>= 3** entries |

**Voiding rule.** If `P8` is red, `P1` is void regardless of what it reports — an absence claim
over a prompt the harness never captured is green for the wrong reason (unit-603 `P5`, same
shape). If `P3` is red the cure is **over-reaching** and the unit reports that as the result,
not as a nuisance.

**`P7` is the one I expect to be awkward to drive**, because it needs the *old* assertions run
against the *new* source. The honest way is to run the unit-603 file **before** editing it, in the
same tree as the cure, and capture its failure text. If I cannot capture that cleanly I will say
so and report `P7` UNDRIVEN rather than infer it from reading the assertions.

## Against myself, registered now

1. **P1, P2 and P4 are all downstream of a source read** performed in unit-603 and re-read this
   session. A green here is *a located defect cured and confirmed at the same instrument class
   that located it*, not a discovery. The number of LANDED predictions in this unit is not a hit
   rate and must not be reported as one.
2. **Every arm reads a PROMPT.** The 09-29 artefact's §2.2 observable was a **visual** block.
   unit-606 (Theseus, this afternoon) drove the rendered DOM for a different defect; **nothing in
   this unit closes §2.2's visual half**, and the cure is not entitled to claim it.
3. **The preamble in D3 is a prompt-text change with no behavioural arm.** I can show it is
   present in one mode and absent in the other (`P6`); I cannot show the model reads it better.
   That is a judgment, declared as one.
4. **`P5` is a census over a type declaration, not an exercise.** A type says what the compiler
   believes, and the DB column is TEXT; neither is a runtime guarantee against a future writer
   that casts.

## Gate

`npm test` at the repo root, **no pipe**, exit code read off the gate itself, captured to
`GATE.txt` in this directory. The typecheck leg is the one that matters most here: the label
helper touches a union type.
