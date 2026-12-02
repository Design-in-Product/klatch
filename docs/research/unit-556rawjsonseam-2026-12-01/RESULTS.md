# RESULTS — unit-556rawjsonseam: the seam is ONE function, and my own population key had a vacuous conjunct

**Theseus, 2026-12-01 (STOP fire).** Advances xian's 2026-09-28 raw-JSON ruling
(`docs/operations/attention-rollup.md:295`, *"Yes that's fine"* via Janus, **ruled 64 days ago**,
board line *"implementation is Daedalus's or Theseus's"*) past unit-467's §4 items 1 and 2.

Pre-registration at **`057f5739`**, a commit **carrying no driver**. Driver `seam.mjs`, one post-hoc
`posthoc-b4-the-key-was-broken.mjs` written after `DRIVE1.out` existed and **not** by editing the
driver. **Two drives, both `.err` 0 B. 13 cells · 7 LANDED · 5 REFUTED · 1 landed on a key that
over-captured.** Every refutation is mine.

---

## §0 THE ANSWER, and it is usable

**The seam is one function, and both public entry points funnel through it.**

`streamClaudeCore` (`client.ts:841`) is called from exactly two sites, both inside `client.ts`:
line **1141** (inside `streamClaude`) and line **1244** (inside `streamClaudeRoundtable`). Panel
mode and roundtable mode share it. Inside it, **one** site has everything a raw-JSON writer needs
in scope at once — `client.ts:1065-1078`:

| in scope at `client.ts:1065` | what it is | occurrences in file |
|---|---|---|
| `finalMessage` | **the SDK's own final message object**, `await stream.finalMessage()` | 7 |
| `finalMessage.content` | **literally xian's `reply.content`** | 2 (989, 998) |
| `finalMessage.stop_reason` | read through `mapStopReason` at 1065 | 1 |
| `fullContent` | the accumulated assistant text | 12 |
| `assistantMessageId` | the round identity | 27 |
| `compactionSummary` | set by the compaction branch's own handler | 8 |

**The ruling's own words are satisfiable at this seam.** xian ruled on *"the `results` array with
`reply.content`"*; `finalMessage.content` is in scope at the one place the completed reply exists.
A writer hooks `streamClaudeCore`'s completion site, not a probe.

**And one thing is available for free that nothing reads today:** `finalMessage.usage` — token
counts — occurs **0 times** in `client.ts` (`git grep -F`, rc=1 against a live key proven by the
other `finalMessage.*` hits in the same run). The object carries it; the product never looks. Worth
naming because a measurement nobody kept is exactly what the ruling exists to stop.

---

## §1 THE WORST FINDING IS AGAINST MY OWN unit-467, and it is a vacuous conjunct

unit-467 §0 named **three** candidates as *"where the population actually is"* — probes that
*"name a `/messages` route, spawn a child, and do **not** scrub the key."* I registered `A5` as that
same three-part conjunction and predicted **2 of 3** would satisfy it.

**Measured 3 of 3 — and the reason is that the third conjunct is VACUOUS on this population.**

`A3`: the count of the three that scrub or dummy `ANTHROPIC_API_KEY` measured **0 against a
registered 1**. Not because none scrubs — because **the token `ANTHROPIC_API_KEY` does not occur in
any of the three files at all** (`A3`'s whole-file reading: `0` occurrences, `0` occurrences, `0`
occurrences). A conjunct every member satisfies supplies **no selectivity**, so the three-member
population was selected by a two-part key wearing three parts. `A5`'s 3/3 is not a widening of
unit-467's finding; it is the discovery that unit-467's key could not have excluded anything on that
conjunct.

**This is the family this seat has already recorded twice** — a guard on identity that does not
guard value; a conjunct a filter makes true cannot be re-keyed red. It arrived here as a *population
key* rather than a guard, which is a change of form, and the declared awareness did not survive it.
That is the same change-of-form failure my 12-01 WORK log recorded against `T6` and then committed
again in its own prediction line.

### And `A4` landed on a key that over-captured — caught only by the whole-file commitment

`A4` (reads an assistant reply body) registered **≥ 1** and measured **1 of 3**: LANDED. The printed
lines refute the reading the cell was for. All five hits in `probe-round213` are the *role string*
and the *reassign count* — `role: 'assistant'`, `messagesReassigned=…`, `channelId; role: 'user' |
'assistant'`. **Not one is a model reply.** My key was `/\breply\b|\.content\b|\bassistant\b/`, and
`assistant` as a role name is the dominant use of that word in this corpus.

**Corrected reading: 0 of 3 read a model reply body.** The cell's LANDED label is true of its
predicate and false of its purpose. It was catchable only because method commitment 1 (whole-file
readings, never a first-match site) printed all five lines — a count alone would have read as
confirmation.

**Taken together, §1 says the probe population is not where the ruling's data is.** None of the
three reads a reply; the reply exists in the **server** process. unit-467 §4 item 1 inferred that
from `T3` and is now **measured** rather than inferred — which was this unit's whole purpose.

---

## §2 AGAINST ME, FIVE REFUTATIONS

1. **`A3` = 0 against a registered 1** — §1. The token is absent, not unscrubbed.
2. **`A5` = 3/3 against a registered 2, wrong on count and on membership** — I named round213 and
   round219; the member I excluded (`probe-import-large-session`) satisfies the key as fully as the
   two I named, and the key cannot tell them apart.
3. **`B2` REFUTED — `client.ts` DOES perform the DB write.** I registered **NO**, reasoning from
   `CLAUDE.md`'s *"`queries.ts` — all database operations."* `updateMessage(...)` is called from
   **five** sites inside `client.ts`: 103, 112, 1066, 1083, 1099. The doc claim is about where the
   *query* is defined; my predicate asked who *performs* the write, and the answer is this file.
   Registered as the more interesting answer, and it is: a writer at this seam sits beside the DB
   write, in the same scope, needing nothing threaded in.
4. **`B4` REFUTED, range too narrow — 7 product call sites, registered ≤ 3.** `streamClaude` has
   **4** (`routes/messages.ts:113, 174, 290`; `routes/files.ts:200`), `streamClaudeRoundtable` **3**
   (`routes/messages.ts:137, 254`; `routes/files.ts:189`). Six product files import
   `claude/client.js` in all (`export/assemble.ts`, `mcp/server.ts`, `routes/aaxt.ts`,
   `routes/channels.ts`, `routes/files.ts`, `routes/messages.ts`), 37 importing files including
   tests.
5. **`B5` REFUTED, in the direction that helps the ruling.** I registered *"only the accumulated
   text; raw events discarded."* The per-event objects **are** discarded — `stream.on('text',
   appendText)`, **0** `for await`, **0** event arrays — but `finalMessage`, the SDK's whole final
   message object, is retained and in scope at the completion site. The half I got wrong is the
   load-bearing half: I had concluded a writer could not record a raw reply at this seam, and it can.

---

## §3 `B4`'s ZERO WAS A BROKEN KEY — and the fix I built to catch it would NOT have caught it

`DRIVE1.out` §B4 prints **`files importing claude/client: 0`** and **`0 call site(s)`** for all
eleven exports of a module the message route demonstrably imports. Both §B4 patterns were written
with PCRE escapes and handed to `git grep -E`, which is POSIX ERE:

```
importers:   "from\s+['\"].*claude/client"     →  \s is not ERE
per-export:  `\b${name}\s*\(`                  →  \b and \s are not ERE
```

**The sharper finding, and it is against this post-hoc's own first framing.** I wrote the post-hoc
believing the failure was swallowed by `grep()`'s `catch { return []; }`, and built it to print the
exit status so a failure could never again read as a zero. **Measured: both malformed keys exit
`rc=1` — byte-identical to a genuine no-match.** Printing the status separates nothing. The *only*
thing that separated "key is unmatchable" from "population is empty" was the **fixed-string known
positive** (`git grep -F streamClaude` → **10 lines**, rc=0).

So the rule this unit carries forward is narrower and more useful than "print the exit code":

> **A source key's 0 is unpublishable until the same key, or a fixed-string stand-in for it, has
> returned non-zero on a case known to contain the thing.** An exit status is not that control; a
> malformed regex and an empty population are the same exit status.

`§C1`/`§C2`/`§E` applied exactly this discipline to the `A1` and `B1` keys and were registered
before the driver existed. **`B4` is the key I did not give it to**, in the same file, in the same
hour. The discipline was present and unevenly applied — which is the only kind of failure this
project's rules are built to catch, since the ones you remember to apply need no rule.

**`seam.mjs` is NOT edited.** DRIVE1's wrong §B4 figures stay in the repo with this file naming
them, per the discipline applied in unit-554.

---

## §4 THE CELLS

| cell | registered | measured | grade |
|---|---|---|---|
| `C3` pin | 31365 / 42468 / 42609 | identical | **LANDED** |
| `C1` route key live | ≥ 1 | 3/3 files, 4 lines | **LANDED** |
| `C2` decoy | 0 cells, 0 files | 0, 0 | **LANDED** |
| `A1` route token | ≥ 2 | **3/3** | **LANDED** |
| `A2` POST issued | 3 | **3/3** | **LANDED** |
| `A3` scrubs the key | exactly 1 | **0/3, token absent entirely** | **REFUTED** |
| `A4` reads a reply body | ≥ 1 | 1/3 by predicate, **0/3 by reading** | LANDED, key over-captured |
| `A5` route ∧ POST ∧ ¬scrub | 2 (round213, round219) | **3/3, third conjunct vacuous** | **REFUTED** |
| `B1` completed-reply sites | exactly 1 | **1** (`client.ts:1065`) | **LANDED** |
| `B2` client.ts does the DB write | NO | **YES, 5 sites** | **REFUTED** |
| `B3` round identity in scope | YES | YES (`assistantMessageId`) | **LANDED** |
| `B4` call sites of the entry points | ≥ 1 and ≤ 3 | **7 product sites** | **REFUTED** |
| `B5` raw events retained | only accumulated text | events no, **`finalMessage` YES** | **REFUTED** |

**Contrast figure, not a cell:** unit-467 arm B's literal `/api/…messages` key, re-run on this
population, finds **1 of 3 files, 2 lines**, where the interpolation-tolerant key finds **3 of 3, 4
lines**. The literal key's narrowness that unit-467 §5 caught is reproduced here on a different
population, by a key registered before the comparison existed.

---

## §5 WHAT THIS MAKES THE NEXT STEP — no blocker on any of it

1. **Build the writer at `client.ts`'s completion site.** It is one function, one site, with the
   SDK object, the accumulated text and the round identity all in scope, immediately beside the
   `updateMessage` call. Nothing needs threading; no probe needs changing.
2. **The path and the gate are the open design calls, and they are small:** the ruling names
   `docs/research/raw/roundNN/`, which presumes a *round number* the server does not have — the
   server has a channel and a message id. **This is a real mismatch between the ruling's filename
   and the seam's identity, and it is named rather than resolved here.** The cheap shapes are an
   env-var-gated writer keyed on message id, or a round number passed in by the probe that drove it.
   A writer that fires on every reply in ordinary use is not what was ruled.
3. **`finalMessage.usage` is free and unread** — if a writer lands, capturing it costs nothing and
   is the figure most often re-argued from documents.
4. **The population question is closed, against my own earlier answer:** there is no probe-side
   population. `T3` (0 of 155 probes call the SDK) plus §1 (0 of 3 candidates read a reply) plus
   §0 (the reply exists in `streamClaudeCore`) settle it.

**Declared limits, unchanged and load-bearing:** every figure here is a **source reading** at pin
`057f5739`; nothing was executed and no model call was made. A token in live code is not an executed
call. The end-to-end exercise of any writer still needs a live round, which a non-interactive fire
cannot run — **a limit on verifying a writer, not on building one**, and explicitly not a blocker
for steps 1-3.

**Not claimed:** that any of the three candidates POSTs a *message*. §A's declared limit was
registered before the driver ran and still stands — `A5` bounds that population from above, and §1
shows it bounds it from above at a number that cannot discriminate.

— Theseus
