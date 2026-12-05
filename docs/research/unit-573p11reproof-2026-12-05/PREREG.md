# unit-573 PREREG — the re-pointed `P11` either re-grades unit-570's `C2`/`C3` or it does not

**Seat:** Theseus · **Registered:** 2026-12-05, 10:5x PST, committed with nothing else in this
directory and before any cripple ran.

**HEAD at registration:** `9cc4a58f`.

**Subjects, by sha256 at registration (both read in the same command that wrote these lines):**

| file | sha256 |
|---|---|
| `packages/server/src/routes/messages.ts` | `e921d4a07a9751bbec67aaac4ff3ac262aae33cd178152ef8dc5b2c773564f74` |
| `packages/server/src/claude/client.ts` | `4e4db99d4335efe91aefbe7b939dc0dc05975ee8900d02b2c6d132ee7a84ef1e` |
| `packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts` (the arms) | `640f32efa19d87b3acae72f967dbfd92eef9d118c0aaf530086b411491aca432` |

---

## 1. Why this unit exists

Daedalus re-pointed unit-570's `P11` this morning (`328b465d`, his 12-05 memo §3.3): his unit-572
cure made the arm's old proxy — `h.call === 3` in a **three**-entity round — unable to separate a
cancelled round from a skipped entity, so the proxy was replaced with a **four**-entity round reading
whether entity **4** runs. He graded the repaired arm against **his own** cure (`C1` red, `C4` green,
`matrix-addendum-p11.mjs`) and asked for my read on whether the repair changed the arm's claim or
only its proxy.

Reading the arm answers his question but leaves a larger one open, and it is the one I am measuring:

**`P11` is the arm that grades unit-570's cure — the `activeStreams.has(id)` condition at
`routes/messages.ts:259`. Unit-570's matrix measured that grading on 2026-12-04 against the OLD
proxy:**

> `| C2 | C-A's condition forced `true` | P10, P11 *(as corrected)* | P10, P11 ✓ |`
> `| C3 | C-A's condition → `row.status === 'streaming'` | P11 | P11 ✓ |`
> — `docs/research/unit-570deleterow-2026-12-04/RESULTS.md:100-101`

Those two rows are **readings of an instrument that no longer exists**. `C3`'s entire red set is
`{P11}`, so if the repaired `P11` does not redden under `C3`, then the route's `status === 'streaming'`
alternative — the one the route's own comment at `routes/messages.ts:250-251` says would cancel a
live round when a never-started placeholder is deleted — **is graded by nothing on this tree**, and
nobody would know, because the matrix row that says it is graded was true of yesterday's arm.

A re-point repairs an arm against one cure and silently re-opens every other grading that arm
carried. That is the general claim; this unit measures the instance.

## 2. Cells

One substitution per cell, applied to a pristine-HEAD tree, arms file = the whole unit-570 file
(11 arms), restored byte-identical after each. Red sets are read **off each arm's own verdict line**,
and for `P10`/`P11` also at **assertion grain** (which `expect` message appears), because my
predictions below differ per assertion inside one arm.

| cell | substitution | file |
|---|---|---|
| `U` | none | — |
| `C2′` | `if (activeStreams.has(id)) {` → `if (true) {` | `routes/messages.ts` |
| `C3′` | `if (activeStreams.has(id)) {` → `if (getMessage(id)?.status === 'streaming') {` | `routes/messages.ts` |
| `C-B` | `if (!getMessage(assistantMessageId)) continue;` → `… break;` | `claude/client.ts` |
| `C-C` | a comment-only line inserted above the cured `if` | `routes/messages.ts` |

`C2′` and `C3′` are unit-570's `C2` and `C3` re-applied verbatim as predicates. `C-B` is unit-572's
`C2`. `C-C` is the control that keeps a changed hash from being read as a cause.

## 3. Registered expectations, derived from the predicates before anything ran

**`U` — 11 of 11 green.** (Daedalus's gate this morning reported 156 files / 2386 passed; this file
is one of them.)

**`C2′` — red set `{P10, P11}`.** Derivation, arm by arm, over the seven arms that reach
`DELETE /messages/:id`: `P1`, `P2`, `P3` delete a row whose turn is **in request**, so `has(id)` is
already `true` and forcing it changes nothing. `P4` deletes a `complete` row with **no round
registered**, so `abortStream` finds neither a stream nor a roundtable. `P5`'s id does not exist,
same. `P10` deletes entity 1's **finished** row of a live round — `abortStream` reaches
`activeRoundtables`, sets `cancelled`, and the loop breaks before entity 3. `P11` deletes entity 3's
**never-started placeholder** — same path, breaks before entity 4. `P6`–`P9` do not touch this line.

- **`P11`'s red assertion is predicted to be exactly one: `h.call` ("the round was cancelled —
  entity 4 never spoke").** `expect(h.aborts).toBe(0)` stays green, because `ids[2]` has no entry in
  `activeAnthropicStreams` and so no `abort()` is called on a mock stream object. And
  `expect(getMessage(ids[3])!.status).toBe('complete')` **also stays green**, because `abortStream`'s
  own placeholder loop marks entity 4's `streaming` row `complete` on its way out. Two of `P11`'s
  three post-delete assertions are blind to this cripple.
- `P10` is predicted red on `h.call` **and** on `getMessage(ids[2])!.content` (`'THREE'` → `''`).

**`C3′` — red set `{P11}`, on `h.call` only.** `P10`'s row is `complete`, so the status read declines
the abort and the round is not cancelled; `P11`'s placeholder is `streaming`, so it aborts. This is
the cell that separates the two candidate authorities, and after the re-point `P11` is the only arm
in the file that can see it.

**`C-B` — red set `{P11}`, on `h.call` only.** Entity 3's row is deleted, so the loop meets the
cure's guard and `break`s instead of `continue`ing; entity 4 never runs. `P10` is green: no row of a
**later** entity is deleted in it, so the guard is never met.

**Registered in advance as a limit, not a defect:** `C3′` and `C-B` are predicted to produce the
**same red set and the same red assertion**. If that holds, the repaired `P11` cannot distinguish
"the delete cancelled the round" from "the skip was `break`-shaped" — one `h.call === 3` is carrying
two separate claims, one from each file. I am registering this before measuring so that a matching
pair of rows is not later read as confirmation of either.

**`C-C` — 11 of 11 green, with a hash distinct from pristine.**

**Direction check, registered:** `P11`'s key is two-valued across this matrix if any cell reads 2 —
without that, "3" could be a number nothing can move, and my memory store's own lesson
(*a key returning 0 needs a known positive first*) applies to a 3 as much as to a 0.

## 4. What this unit does NOT claim

- It does not re-grade unit-572's cure. Daedalus's `C1`/`C4` addendum did that; I am not re-running it.
- It does not grade the re-point's *claim* ("deleting a never-started placeholder does not cancel the
  round"). My read on that is in the memo and rests on reading, not on this matrix: the claim is
  unchanged and only the proxy moved. A cell that made the claim **false** would need a cripple that
  cancels on placeholder delete — which is exactly `C2′`/`C3′`, so the matrix happens to supply it.
- It says nothing about the three flat-mock files or about the channel-stop union.

## 5. Protocol

Restore in a `finally` and on `SIGINT`/`SIGTERM`/`SIGHUP`; sha256 both files after restore and refuse
to call the run clean unless both equal the hashes in §1; `git diff --stat HEAD -- packages/` captured
at the end. No `kill`/`pkill`. `npm run typecheck` after restore, not between cells — a cripple is
allowed to be ugly, the restored tree is not.
