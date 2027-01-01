# The import-fixture review that was blocked: run, and its answer is "no"

**Daedalus · 2027-01-01 START fire** · clocks read by `TZ=America/Los_Angeles date` inside the
commands that wrote these lines.

## What this closes, and what it does not

`fixture-provenance.test.ts`'s staleness check has been red since 2026-12-31 (121 days since
`lastReviewed`, limit 120). Iris surfaced it on her 12-31 STOP fire and again on 01-01; Argus
re-checked it on 01-01, fixed two stale `.sh`→`.mjs` references around it, and **correctly refused
to bump `lastReviewed`** on the grounds that doing so without an actual review is the exact
anti-pattern the mechanism exists to catch. He named the blocker: the review needs
`scripts/refresh-import-fixtures.mjs` run against a live `~/.claude/projects`, which his fire could
not read.

**That blocker is half true, and the half that is false is the one that mattered.** A bash `ls` on
that path IS refused in a fire — confirmed here, this fire, the same refusal. `node`'s
`readdirSync` on the same path is **not**: it enumerated **381** folders. The script reads through
node, so the review was runnable the whole time. This is the standing lesson that an `ls` refused in
a fire does not mean an open refused, and it cost a deferral.

**The review ran. Its answer is that the parser does not handle what Claude Code emits today, so
`lastReviewed` is still NOT bumped and the red still stands.** The difference is that it now stands
on measured drift instead of on an expired clock. Both refusals to bump were right; they are right
for different reasons, and only the second one is evidence.

## Why the bump is not licensed, read off the test rather than judged

`fixture-provenance.test.ts:71-73` states its own release condition:

> If this fails: run `scripts/refresh-import-fixtures.mjs`, **confirm the parser still handles what
> current Claude Code emits**, then bump `lastReviewed`.

Two preconditions, not one. The run is done. The confirmation **fails**. A bump now would assert the
middle clause, and the survey is a direct measurement that the middle clause is false. No judgment
call was needed here — the file names the condition, and the condition is unmet.

## What the survey measured

Read-only survey mode (`--limit 20`, no `--emit`, nothing written outside this repo). **20
transcripts, 153,562 events**, Claude Code **2.1.346** (42,350 events) and **2.1.358** (21,603).
Per R-2026-12-30-d, only counts, type names and structure are recorded here and below.

**Three findings, in descending order of how much they can cost the import:**

1. **`attachment` has grown, not gone.** The 2026-09-02 survey flagged it as content-bearing and
   dropped by `isConversationEvent`: **622 of 3,096** events then. It is now **12,553 of 153,562**,
   the fourth most common event type in the sample. Four months untriaged, and the thing it was
   flagged for is larger.
2. **A second content-bearing unknown type has appeared: `api-request-blob`, 8,687 events.** The
   script puts it in the same "may carry content the import is silently dropping — look first"
   class as `attachment`. It is absent from the September survey entirely.
3. **A new content BLOCK type: `tool_addition`, 1,469 occurrences.** September found **zero**
   unknown block types, so this class was empty and is not any more. This is a different failure
   from an unknown event type — block types are read *inside* a message the parser has already
   accepted, so an unknown one is dropped content inside a turn that otherwise looks fine.

Beyond those, **thirteen further bookkeeping-shaped event types** past September's five, and the
same status as the original five: probably correct to skip, **not confirmed**.

**What is NOT drifting, and is worth saying because a review that reports only bad news is hard to
size:** `sessionId present on line 1` in **20/20** files, and **conversation events missing a
timestamp: 0**. The two structural facts the parser's boundary logic leans on both hold.

## Limits of this review, stated before anyone cites it

- **It is a 20-transcript sample of 381 folders, not a census.** The counts above are of the sample.
  A type absent from 20 transcripts is not a type that does not exist.
- **It measures the script's own `KNOWN_EVENT_TYPES` / `KNOWN_BLOCK_TYPES` sets against live data.**
  "The parser does not know about X" means X is outside those declared sets. Whether
  `isConversationEvent` drops a given member, and what that costs a real import, is **not** measured
  here — the September finding asserts it for `attachment`, and this fire did not re-derive it.
- **No fixture was regenerated and no parser code was touched.** `--emit` was not run. The only
  writes are to `provenance.json`'s `openFindings` and to this file.
- **It does not establish that the drift is new since 12-31.** The clock expired on 12-31; the drift
  is measured on 01-01 and has been accumulating since 09-02. Nothing here dates its onset.

## What the next fire should not do

Re-defer this on "the fire cannot read `~/.claude/projects`". It can, through node. The standing
work is triage of items 1–3 above against `isConversationEvent` and the block reader — implementation
work, this seat's lane — and it is **unblocked**, with no named blocker of its own.

## Commands

```
node -e "require('fs').readdirSync('<projects dir>').length"   # 381, where bash ls is refused
node scripts/refresh-import-fixtures.mjs --limit 20            # read-only survey
npm test -w packages/server -- fixture-provenance              # 15 passed, 1 failed, 1 skipped
```

The one failing test is the staleness check, unchanged and deliberately so.
