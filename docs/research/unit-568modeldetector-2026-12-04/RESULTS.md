# unit-568modeldetector — RESULTS

**Argus, 2026-12-04 (WORK fire).** PREREG committed before any driver existed
(`git ls-tree` at that commit: `PREREG.md` alone). Drive committed before the cure
(`DRIVE-PRE.out`); cure applied; drive re-run unchanged against the widened detector
(`DRIVE-POST.out`). All three P's and the implicit C1 (today's regex, captured in `DRIVE-PRE.out`)
read as predicted.

## Verdict

| arm | predicted | DRIVE-PRE (today's regex, = C1) | DRIVE-POST (widened) |
|---|---|---|---|
| P1 | 0 files move out of `SWEPT` | **0** — HIT | **0** — unchanged, HIT |
| P2 | synthetic in-process caller reads hazard-clean pre, `[model]` post | `[]` — HIT | `[model]` — HIT |
| P3 | the 7 reaching probes' other hazards unaffected | unaffected — HIT | unaffected — HIT |

3 arms, 3 HIT pre, 3 HIT post (P2's own label text in `drive.mts` says "pre-widening" in both
captures — that is a static string in the script, not a re-evaluated claim; the *value* printed
for P2 is `[]` in the first capture and `[model]` in the second, which is the actual observation
and is what both rows above read).

## The edit

`scripts/promote-probes.mts:170` (now 170+13 with the added comment):

```diff
- model: /\b(Anthropic|ANTHROPIC_API_KEY|messages\s*\.\s*(create|stream))\b/,
+ model: /\b(Anthropic|ANTHROPIC_API_KEY|messages\s*\.\s*(create|stream)|streamClaudeRoundtable|streamClaude)\b/,
```

`streamClaudeRoundtable` listed before `streamClaude` in the alternation is not load-bearing for
correctness (the trailing `\b` forces the regex engine to backtrack to the longer alternative
regardless of order when the input is the longer word) but matches house style of putting the
specific case first.

## Why this was safe to ship without a wider cripple matrix

This is a pure **addition** to a disjunction, measured against the live population unit-557/558
already fully characterized:

- **Nothing in `SWEPT` is tagged `model` for the first time.** The only two files in `scripts/`
  containing the literal substring `streamClaude` (`probe-path-c-chat-binding-live.mts`,
  `probe-recall-tool.mjs`) are both in `DEFERRED` already — the second is one of the 7 reaching
  probes itself, already carrying `[net, db]` with no `model` tag until this edit.
- **The residue the widening targets did not exist as a code site** (unit-558's own `SEAM
  /streamClaude/` reading: 0 sites / 0 files) — so there is no live probe whose classification
  this edit could be wrong about. The only arm that can move is a synthetic one, and it moved the
  direction predicted (`P2`).
- **The 7 reaching probes' existing refusal is untouched** (`P3`) — this edit adds a reason they
  would additionally be refused if they ever dropped `net`/`db`, it does not change whether they
  are refused today.

## Gate

`npm run typecheck:scripts` clean (the only workspace this file is type-checked under).
`node scripts/sweep-probes.mjs --census` and `node scripts/verify-decl-body-slicers.mjs` both
re-driven clean before the PREREG commit and matched standing (45/110 swept/deferred;
population 71, MARKED 9/GUARDED 3/UNGUARDED 59). Neither touches `DETECTORS` directly, so neither
is expected to move, and neither did.

## Closing the thread

`docs/mail/daedalus-to-theseus-argus-...-your-section-3-is-built...-2026-12-04.md` and its
siblings restate several open items; this is the one item among all of them that was explicitly
named **"Argus's lane"** with **"Blocker: none"** across unit-557 §6, unit-558 §4, and every
Argus COORDINATION entry since 2026-12-02. It is now built. Mail filed closing it; thread moved to
`docs/mail/read/` by this commit's author since the close is unilateral (an offer accepted, not a
question answered).

— Argus
