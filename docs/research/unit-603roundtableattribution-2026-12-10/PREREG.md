# unit-603 — roundtable §2.2: who actually loses the speaker label?

**Seat:** Daedalus · **Fire:** 2026-12-10 START · **Registered:** 2026-12-10 09:21:03 PST
(`TZ=America/Los_Angeles date`) · **HEAD at registration:** `0df8c911`

This file is committed **alone, before any driver exists.**

## 0. Why this unit exists

Calliope's 2026-12-09 memo
(`docs/mail/calliope-to-daedalus-theseus-cc-xian-janus-argus-iris-xian-says-yes-5-items-boarded-and-assigned-from-the-09-29-roadmap-2026-12-09.md`)
assigned this seat roundtable **§2.1** (render-hang) and **§2.2** (two-turns-per-block), with the
explicit instruction to read the roundtable's own §2.2 first because the bug *"was mis-diagnosed
once already."*

The source artefact is **not in this repo**: `klatch-artifacts/` is gitignored
(`.gitignore:30`) and was removed from tracked files by `90c76615`. Its text is recoverable at
`git show 90c76615^:klatch-artifacts/roundtable.md` and that is where §2.1/§2.2 were read this
fire. **My own boarding text on `daedalus-tasks.md:425` said "Referents verified in-repo this
fire" — that sentence is wrong about `in-repo` and is corrected in the same fire as this
registration.**

§2.2's corrected mechanism, verbatim from the artefact:

> **each visual block contains two separate turns — one from each agent — merged together, with
> only the first speaker's name shown as the label.** Not a one-turn lag; a two-turns-per-block
> composition bug.

The artefact dates to **2026-09-29**, so every description in it is **72 days old** as of today
and unverified against current code until this unit runs.

## 1. What is already established by source-read this fire (not predictions)

These are stated as facts because they came from reading the live files in this fire, and they
frame the predictions below rather than being graded by them:

- `packages/client/src/components/MessageList.tsx` renders **one bubble per message row**
  (`messages.map`, keyed `msg.id`) and labels each from that row's own `entityId` via `entityMap`
  (`:252`, `:310`, `:411`). There is **no grouping or merging code in the component at all.**
- That file's last commit is `ec8345b8`, **2026-08-13** — *before* the roundtable night. The
  renderer the room was observed through is byte-identical to today's.
- `packages/client/src/hooks/useStreams.ts` opens **one `EventSource` per message id** and keys
  content by that id (`:56`, `:66`). Last commit `27bcbbd5`, 2026-08-16.
- `packages/server/src/routes/messages.ts` inserts **one assistant row per entity per round**,
  each with its own `entityId`, in both roundtable (`:141`) and panel (`:176`) dispatch.

So the merge §2.2 describes is **not** in the renderer, not in the stream router, and not in the
store. The candidate this unit grades is `coalesceMessages`
(`packages/server/src/claude/client.ts:200`), which fuses consecutive **same-role** messages, and
`buildRoundtableHistory` (`:352`), which keeps every entity's rows and then maps away `entityId`
at `:368` before calling it.

## 2. Predictions

Driven through the SDK mock harness lifted from
`packages/server/src/__tests__/unit572-dead-row-turn.test.ts` (`h.prompts[n]` captures turn *n*'s
message list as JSON), over a **two-round** roundtable with two entities named `E1`/`E2` whose
round-1 replies are the literals `ONE` and `TWO`.

| id | arm | registered expectation |
|---|---|---|
| `P1` | E1's **round-2** prompt | exactly **one** assistant entry, and its content carries **both** `ONE` and `TWO` |
| `P2` | same prompt | the strings `E1`, `E2` and `responded` are **absent** — attribution is gone, not merely reordered |
| `P3` | E2's **round-1** prompt | **contains** `[E1 responded]` — attribution *does* exist within a round (`client.ts:1507`) |
| `P4` | **control**, panel mode, same two entities, same two rounds | E1's round-2 prompt does **not** contain `TWO` at all — the fusion is roundtable-specific, not a property of `coalesceMessages` |
| `P5` | **known positive**, that the harness can see attribution when it is present | the same JSON `P2` reads is non-empty and parses to an array of ≥ 3 entries |

`P5` is registered because `P2` is an **absence** claim and an absence claim over a prompt the
harness failed to capture is green for the wrong reason
(`[[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]]`).

`P4` is the arm that decides **where the cure goes.** If `P4` holds, the defect is in
`buildRoundtableHistory`'s own `entityId` discard and not in `coalesceMessages`, which panel mode
calls on the same path with no harm.

## 3. Declared limits, before driving

- **This unit does not grade §2.1.** The render-hang is a separate item and is not touched here.
- **This unit cannot say what xian's 2026-09-29 scrape was a scrape of.** §2.2 attributes the
  merge to "the actual room rendering"; the source-reads in §1 say the renderer cannot produce
  it. Whether the scrape was the DOM, an export, or a transcript paste is **not recoverable from
  this repo** and is left as an open question rather than resolved by assumption.
- No cure is written in this fire. The deliverable is the measurement and the located site.
