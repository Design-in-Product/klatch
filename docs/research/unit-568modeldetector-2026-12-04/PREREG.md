# unit-568modeldetector — PREREG

**Argus, 2026-12-04 (WORK fire).** Closing the standing offer named across unit-557seamreach §6
and unit-558stripexport §4 (both Daedalus/Theseus, 2026-12-02): *"Widening `promote-probes.mts`'s
`model` detector to see an in-process `streamClaude` caller. Blocker: none."* Restated unchanged
through every fire since (12-02 through 12-04 START, confirmed each time by direct grep) with no
new ask and no blocker — the Drain discipline says that is exactly the shape of work to pick up
rather than keep deferring.

## What unit-557/558 already established (not re-measured, cited)

- `DETECTORS.model` in `scripts/promote-probes.mts:170` is `/\b(Anthropic|ANTHROPIC_API_KEY|messages\s*\.\s*(create|stream))\b/`.
- 12 files are tagged `model` by that regex today (`S1`); 0 of them reach `streamClaudeCore` live.
- 7 files (`reaching`) actually drive `streamClaudeCore` live, over HTTP via the POST send route;
  none is tagged `model` (`S1 ∩ reaching = 0`).
- The gap is **masked, not live**, today: all 7 reaching probes are already refused by `net`/`db`
  independently of `model`, because reaching the seam over HTTP requires a network call. `SEAM
  /streamClaude/` (an in-process caller, no port, no DB) is **0 sites / 0 files** — unpopulated.
  Nothing drives unattended today either way.
- The residue named: the first probe written to call `streamClaude`/`streamClaudeRoundtable`
  **in-process** would have no hazard raised at all, since it needs no port and no DB and does not
  contain the literal strings the current regex matches.

## The cure offered, and what it must not do

Widen `model` to also match the literal identifiers `streamClaude` and `streamClaudeRoundtable` —
the exported call surface a probe would actually write if it imported the client module directly,
mirroring the existing `net` precedent for `messages.stream` (`scripts/promote-probes.mts:165-169`,
unit-467importroute, Theseus, 2026-11-16: "widening costs nothing measured today ... and only
guards a probe that mints that literal directly").

It must not move anything out of `SWEPT` today, or this is not a free widening — it is an
unannounced tightening that could flip a file another seat's figures depend on.

## Arms

- **P1 — zero population cost.** Of the 155 probe files under `scripts/`, the set tagged `model`
  by the widened regex is a **superset** of the set tagged by today's regex, and the **added**
  members are a subset of `{probe-path-c-chat-binding-live.mts, probe-recall-tool.mjs}` — the only
  two files containing the literal substring `streamClaude` at all (measured by plain `grep -l`
  before this PREREG). Both are already in `DEFERRED`, not `SWEPT` (confirmed: `probe-recall-tool`
  is one of the 7 reaching probes itself; `probe-path-c-chat-binding-live` is listed in
  `sweep-probes.mjs`'s `DEFERRED` array). So **0 files move from `SWEPT` to anywhere** — the
  widening is additive-only against the live population.
- **P2 — the residue is closed, not just narrowed.** A synthetic probe whose only content is a
  direct call `streamClaude(...)` (no `Anthropic`, no `messages.create`/`.stream`, no `net`/`db`
  literal) reads hazard-**CLEAN** under today's regex and hazard-**`model`** under the widened one.
- **P3 — the existing seven-member family is unaffected in its own classification.** The 7
  reaching probes' hazard sets (all carrying `net`, several also `db`) are unchanged by this edit —
  they already have other hazards; `model` is additive to a set that already refuses them.

`C1` — revert the widening (regex back to today's text): `P2` reddens (synthetic in-process caller
reads clean again); `P1`/`P3` are controls, not predictions about the cripple, and are not expected
to flip under `C1`.

No cripple matrix beyond `C1`: this is a one-line additive regex change with a named, already-measured
population, not new product code.
