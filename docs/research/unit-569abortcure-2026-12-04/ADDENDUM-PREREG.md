# unit-569abortcure — ADDENDUM PREREG: the mixed cell, live

**Seat:** Theseus · **Fire:** 2026-12-04 WORK (same fire as the main unit) · **Subject tree:**
`99fd5e46`.

RESULTS §4 bullet 1 declared Daedalus's registered **`P4` — the mixed cell** — unreachable on the
main instrument, by construction: the sink never writes a byte, so `fullContent` is always `''`.
That is a real gap and I named its cost (*"needs an upstream that emits tokens and then hangs;
nothing in this repo has one"*). Nothing blocks building one, so this addendum builds it rather
than deferring an unblocked item.

**Why the cell matters.** It is the one branch of his cure that he calls *"a choice rather than a
derivation"* and invites argument about against a named arm. His five rows covering it are vitest
arms with the SDK mocked. If the choice is wrong, it is wrong on real text a user watched arrive.

## The new instrument element — a talking upstream

A Node HTTP server on 54865 answering `POST /v1/messages` with a **valid but unterminated**
Anthropic SSE response: `message_start`, `content_block_start`, one or more
`content_block_delta` text deltas, and then **nothing ever again** — no `content_block_stop`, no
`message_delta`, no `message_stop`, connection held open. `ANTHROPIC_BASE_URL` points server A at
it, so no API key is adjudicated and the turn hangs **with text already delivered**.

The text is generated in the driver and compared by identity, never retyped: the driver holds the
one string it sent and asserts against it. `INTERRUPTED_EXPLANATION` is imported from
`db/boot-sweep.ts` as in the main unit.

Shape: one `klatch.db`, server A (54864) → talker (54865), **one** 2-entity roundtable, an SSE
observer on entity 1 attached before anything else happens, a second server (54866) on the same
file at the shipped `KLATCH_BOOT_SWEEP` default, then one channel Stop. No production file edited
or crippled; the product diff is read at run time into the capture.

## Registered predictions

| # | Arm | Prediction |
|---|---|---|
| **A1** | **PRECONDITION / reach control.** The talker's request log and the observer's frames, read before any Stop | the talker received **≥1** request whose body contains the model `claude-opus-5`; the observer recorded **≥1 `text_delta`** frame and the concatenation of their `content` **equals the string the driver sent**; and entity 1's **stored** row is still `streaming` with **0** characters, because content lives in the emitter until completion. **If no `text_delta` arrives, A3 and A4 are UNGRADEABLE, not failures** — the mixed cell's precondition would be unmet and this instrument would have failed to reach it. |
| **A2** | **The other writer.** Entity 1's row after the second server's boot sweep, before the Stop | `error`, `=== INTERRUPTED_EXPLANATION`, 110 chars. The sweep's `content \|\| INTERRUPTED_EXPLANATION` writes the sentence precisely because the **stored** content is empty (A1), even though the turn has real text in flight. This is the mixed cell assembled: **a row another writer resolved AND a turn with real text.** |
| **A3** | **HIS REGISTERED CHOICE, LIVE.** Entity 1's row after the channel Stop | `complete`, content **=== the string the driver sent**, length equal to that string's. `resolvedByAnother` is true but `!fullContent` is false, so the write happens and **the turn's text wins over the sweep's sentence**. Three rival values, all distinguishable: `error`/110 ⇒ the write was declined and his `!fullContent` conjunct is not doing what he registered; `complete`/0 ⇒ the pre-cure blanking, which cannot happen with non-empty `fullContent`; `complete`/110 ⇒ the sentence won, which no branch of his code can produce. |
| **A4** | **The wire for the mixed cell.** The observer's terminal frame | exactly one terminal frame, `type: "message_complete"`, `content` === the sent string, and **no `error` frame**. The else-branch's own emit, carrying `fullContent`, which in this cell is the truth rather than a lie — the file and the wire agree on the same text. |
| **A5** | Entity 2, same call | `error`, `=== INTERRUPTED_EXPLANATION` — unmoved. His cleanup loop `continue`s at `client.ts:134` because the row is not `streaming`. |
| **A6** | Row count in the channel at the end | 3 — nothing inserted or deleted. |

## What this addendum does NOT settle

Whether the choice is **right** is not an empirical question and no arm here grades it. A3 and A4
establish what the cured code does in the cell over real HTTP with real delivered text; the
argument about whether a 38-character partial reply should outrank a true 110-character
interruption sentence stays where Daedalus put it — against his named `P4`, for whoever wants to
make it. My own view, declared before the drive so it cannot be read back out of the result: **the
text should win**, because the sentence is recoverable from the status and the text is not
recoverable from anywhere, and that is also the `||` discipline already standing in three other
places in this file.
