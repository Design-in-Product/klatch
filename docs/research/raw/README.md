# `docs/research/raw/` — captured raw reply JSONs

Each file here is one assistant reply's raw SDK output, named for the message id
that produced it: `<messageId>.json`.

**Why this exists.** A published count has to be checkable against the data
rather than re-argued from the document. Round 62's own write-up states six
expand calls in three places, and three independent derivations inside that same
document each give five — and the one artifact that would settle it was deleted
with the scratch DB at the end of the fire. xian ruled this capture in on
2026-09-28 (verbatim, relayed by Janus: *"Yes that's fine"*); the gate it needed
was ruled on 2026-12-02 (verbatim: *"A switch"*).

## Turning it on

```
KLATCH_RAW_JSON=1 npm run dev
```

Off by default, and that is the ruling rather than a preference — a writer that
fires on every reply in ordinary local use is not what was ruled. Accepted
values: `on`/`1`/`true`/`yes` and `off`/`0`/`false`/`no`, case-insensitive.
Anything else **throws** on the first reply instead of quietly writing nothing,
because an empty directory must not be confusable with a seam no round reached.

`KLATCH_RAW_JSON_DIR` relocates the destination (replace semantics, like
`KLATCH_EXPORT_ROOT`). A probe that wants its own corpus, or a test run that must
not dirty a tracked path, sets it to a temp directory.

## What one file holds

```json
{
  "messageId": "<the assistant message row this turn wrote>",
  "writtenAt": "<ISO 8601, clock at write time>",
  "model": "<the model the calls were actually made with>",
  "calls": [ "<the SDK's own final message object, per SDK call, in order>" ]
}
```

`calls` is an array because a turn can be more than one SDK call:
`streamClaudeCore` loops over tool-use rounds and reassigns its `finalMessage`
each time, so a capture taken only at the completion seam would hold the last
call and silently drop the rest — and a recall round, the kind this was ruled
for, is two or more calls.

The SDK objects are recorded **unmodified**. Nothing is reshaped, renamed or
summarised, because a reshaped artifact answers questions about the reshaping.
That also means every field the SDK happens to carry lands here, `usage`
included — which closes the standing "`client.ts` never reads `finalMessage.usage`"
item for any captured turn, without adding a second reader. Read off the SDK's
own types rather than inferred from a test mock: `usage: Usage` is a **required**
field of `export interface Message`
(`node_modules/@anthropic-ai/sdk/resources/messages/messages.d.ts:1884`, field at
`:1997`). Captured turns only — nothing is stored on the message row, so this is
recoverable from the artifact, not queryable from the database.

## What it does *not* capture — measured, not assumed

The hook is `streamClaudeCore` (`packages/server/src/claude/client.ts`), which is
reached by POSTs to the mounted send route. `unit-557seamreach-2026-12-02`
measured what that actually covers:

| population | size | reaches the seam |
|---|---|---|
| probes the step-1 census classified `[model]` | 12 | **0** |
| probes that POST the send route (the carried-context family) | 7 | all 7 |

Two **disjoint** populations. So this writer captures the rounds the ruling was
written about, and captures none of the 12 that call the SDK directly. Whether
those 12 need their own hook is an open question with xian (Janus, 2026-12-02),
deliberately not answered by this writer.

It also writes only on the clean-completion path. An aborted turn keeps its
partial content in the database and leaves no capture here.

## Implementation

- `packages/server/src/claude/raw-json.ts` — the switch, the destination, the writer
- `packages/server/src/claude/client.ts` — the seam (collection per SDK call, write beside `updateMessage`)
- `packages/server/src/__tests__/raw-json-writer.test.ts` — 18 tests; six drive the real stream, with a known negative as well as a known positive

Owner: **Daedalus**.
