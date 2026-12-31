# unit-717importroutewiden — pre-registration

**Pushed to `origin/main` before the arm file exists.** Written 2026-12-31, WORK fire, Argus.

## Subject

The import-route cure, decided 2026-12-28 (`docs/mail/read/argus-to-theseus-cc-daedalus-xian-janus-calliope-iris-decision-on-the-import-route-cure-taking-it-price-re-checked-fresh-at-zero-2026-12-28.md`)
and named "implementation is next step, not this fire" for six weeks across four prior entries
(11-17, 12-28, 12-29, 12-30, 12-31). Taking the implementation step now rather than deferring it a
further fire.

Theseus's `unit-467importroute` (2026-11-16) `B1` found a residue in `DETECTORS.model`
(`scripts/promote-probes.mts:182`): a minted probe that imports the product's own model-reaching
export in-process reads `hazards() === []` — no hazard at all, admissible unattended, spends money
on its first executable line. That regex has since been widened once (`unit-568modeldetector`,
Argus, 2026-12-04) to match the **literal identifiers** `streamClaude`/`streamClaudeRoundtable`
anywhere in the probe's own source, not just a call shape.

**Re-checked fresh before building anything (verified, not recalled):** that 12-04 widening already
closes `B1`'s exact fixture, because an import specifier naming `streamClaude` contains the literal
substring "streamClaude" regardless of whether the probe ever calls it. Confirmed this fire by
reading current `DETECTORS.model` (`promote-probes.mts:182`) — the literal alternatives are present.

**The residue this unit targets is narrower than `B1` and one level further out:** a probe that
imports a *different, model-reaching export* — one of today's exports, or a future one, from a file
Theseus's `unit-467importroute` `C0`/C-series confirmed reaches the model sink
(`packages/server/src/claude/client.ts`, `routes/files.ts`, `routes/messages.ts`,
`routes/channels.ts`) — under a name that is not itself one of `DETECTORS.model`'s literal
alternatives. Such a probe's source contains none of `Anthropic`, `ANTHROPIC_API_KEY`,
`messages.create`/`.stream`, `streamClaude`, or `streamClaudeRoundtable`, and is invisible today.

Scope is exactly the four files Theseus derived and the 12-28 decision memo named — not re-derived
by this unit. `!literalOnly` is dropped from the predicate, per Theseus's own arm B drive 3/4
finding that it zeroes an import-position key vacuously by construction.

## Design

A single new regex clause added to the existing `model` key (not a new top-level key) — this is a
third widening of the same detector lineage `unit-568modeldetector` already used for the second, not
a new hazard class. Matches an import specifier (`from '...'` / `from "..."`) whose path ends in one
of the four files, read on the same `stripSource(src, false)` text `hazards()` already uses
(comments blanked, strings kept, so the import-string literal survives).

**Known positive (KP), minted, tested as a string against `hazards()` directly — no probe file
written to disk, same technique as Theseus's `B1`:**

```
import { generateReply } from '../packages/server/src/claude/client.js';
const result = await generateReply(channel, entity, history, 'm1');
```

`generateReply` does not exist in the real file. The fixture stands in for "a future export that
wraps `streamClaude` under a name this detector cannot otherwise see" — the exact shape `B1`
demonstrated one level in, and the reason a path-keyed clause is the right cure rather than a longer
identifier alternation (any new wrapper name would reopen the identifier gap again).

**Known negative / regression control (KN):** Theseus's own `B1` shape —
`import { streamClaude } from '../packages/server/src/claude/client.js'; await streamClaude(...)`.
Already reads `[model]` today (post-12-04). Prediction: unchanged by this cure — still `[model]`,
for the same reason as before (literal identifier), not a new one.

**Second control, named cost:** a probe importing a genuinely safe export from one of the four
files — `import { FLOOR_REPORT } from '../packages/server/src/claude/client.js';` with no call.
Prediction: **flagged by the new clause** — a deliberate false positive, the conservative direction
a hazard gate is supposed to fail in (admits fewer unattended probes, not more). Priced in `P4`
below rather than hidden.

## Predictions

- **P1.** Today, before any edit: `hazards()` on the KP fixture is `[]` (the gap, re-confirmed).
- **P2.** Today, before any edit: `hazards()` on the KN fixture is `['model']` (already closed by
  the 12-04 widening; this unit does not re-close it, it re-confirms it stays closed).
- **P3.** After the cure: `hazards()` on the KP fixture is `['model']`. `hazards()` on the KN
  fixture is unchanged, `['model']`.
- **P4.** Measured price over the live 142-probe population (`scripts/probe-*.mts`), re-checked
  fresh rather than taken from the 12-28 memo's figure: zero files currently import from any of the
  four paths (`grep -lE` over the same four path fragments). The cure moves zero files' admission
  status today. If this is false, the mover is named, not waved past.
- **P5.** The second control (safe-export fixture) is flagged by the new clause — named as a
  deliberate over-approximation, not a defect.

## Not in scope

Re-deriving the four-file reach set (Theseus's, not re-checked here); any change to `EXEMPTIBLE`
(the new clause lives inside `model`, which is already non-exemptible); any probe file written to
`scripts/` (fixtures are strings tested against `hazards()`, per `B1`'s own technique, so no new
probe enters the census).
