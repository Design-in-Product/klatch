/**
 * unit-570 — deleting a row did not stop the turn that was writing it.
 *
 * The residue I named at `routes/messages.ts`'s channel-stop route when
 * unit-565's union cure landed: *the union is still anchored on the channel's
 * rows, so a claimed id whose row was deleted is invisible here.* Unclaimed by
 * both seats for four fires.
 *
 * Theseus registered the narrowing he wanted measured first (his 12-04 §6):
 * `abortStream` cancels the round through `activeRoundtables`, so *"the id-grain
 * hole may only bite when **every** row of the round is gone. Unmeasured; a
 * reading, not a finding."* **It bites with one row gone.** Registered in this
 * unit's PREREG before the drive, with the three source reads behind it:
 * `streamClaudeRoundtable` consults `roundtable.cancelled` once per entity at
 * the top of its loop, so cancelling reaches the entities that have *not
 * started*; the turn that is **in request** ends only via
 * `activeAnthropicStreams.get(id).abort()`; and that is reached only by
 * `abortStream` called with that id, which the channel-stop selector cannot do
 * for a row `getMessages` no longer returns.
 *
 * ## The cures
 *
 * **C-A — `DELETE /messages/:id`** aborts the row's turn before deleting it.
 * **C-B — `DELETE /channels/:channelId/messages`** does the same for every row
 * of the channel. Both gated on `activeStreams.has(id)`, which is true exactly
 * while that row's turn is in request (`activeStreams.set` is the first
 * statement of `streamClaudeCore`'s `try`, `delete` is in its `finally`).
 * Neither the row's status nor an unconditional call will do, because
 * `abortStream` also cancels the whole round — `P10` and `P11` are the arms
 * that say so, and `C2`/`C3` in the matrix are the rows that prove they are not
 * decoration.
 *
 * ## Arms, registered in `docs/research/unit-570deleterow-2026-12-04/PREREG.md`
 *
 * | # | arm | predicted |
 * |---|-----|-----------|
 * | P1 | 3-entity round, entity 2 in request; `DELETE /messages/<e2>` | e2's SDK stream aborted |
 * | P2 | after P1's delete, channel stop with e3's row surviving | nothing in request; `{"stopped":0}` |
 * | P3 | after P1, the round unwinds | deleted row **not** resurrected |
 * | P4 | `DELETE` a `complete` row, nothing live | `{deleted:true}`, no abort |
 * | P5 | `DELETE` an id that does not exist | 404, no abort |
 * | P6 | live round, `DELETE /channels/<c>/messages` | in-request turn aborted |
 * | P7 | clear-all with nothing live | unchanged, no abort |
 * | P8 | **DEFECT PIN** — live round, `POST .../regenerate` | old round's turn **still in request** |
 * | P9 | **INSTRUMENT CONTROL** — `POST /messages/<e2>/stop` | aborted |
 * | P10 | live round, `DELETE` entity 1's **finished** row | round **not** cancelled |
 * | P11 | live round, `DELETE` entity 3's **never-started placeholder** | round **not** cancelled |
 *
 * `P8` asserts a defect and will **redden when regenerate is cured**. That is
 * the pin, not a failure: its blocker is named in the PREREG and at the route —
 * aborting there races the old round's `finally`
 * (`activeRoundtables.delete(channelId)`) against the new round's `set` on the
 * same key, so the fix needs `activeRoundtables` re-keyed, which is its own
 * unit.
 *
 * `P9` exists because every other arm's negative reading is "no abort
 * happened", and a counter that never moves cannot be told from a counter that
 * is not wired.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import './setup.js';
import { createTestApp } from './app.js';
import {
  createChannel,
  createEntity,
  insertMessage,
  updateChannel,
  getMessage,
  getMessages,
} from '../db/queries.js';
import { activeStreams } from '../claude/client.js';
import { pendingTurnCount, releasePendingTurns } from '../claude/pending-turns.js';
import { DEFAULT_MODEL } from '@klatch/shared';
import type { Entity } from '@klatch/shared';

/**
 * One SDK mock for the file. `h.hang` is the index of the turn that never
 * resolves; `h.call` counts stream creations, which is how an arm reads
 * *whether a later entity's turn ever started*; `h.aborts` counts `abort()` on
 * the SDK stream object, which is the only thing that ends an in-request turn
 * early.
 *
 * The shape is lifted from `unit565-stop-two-authorities.test.ts` deliberately:
 * a hang and not a timer, because "entity *i* is inside its request while
 * *i+1* has not begun" is reached by the orchestration loop `await`ing, not by
 * the clock.
 */
const h = vi.hoisted(() => ({
  call: 0,
  hang: 1,
  aborts: 0,
  texts: [] as string[],
  rejectHung: null as null | ((e: Error) => void),
}));

vi.mock('@anthropic-ai/sdk', () => {
  // The error statics are load-bearing and were missing from the first draft of
  // this mock, which cost a wrong reading before it cost anything else:
  // `streamClaudeCore`'s catch opens with `err instanceof
  // Anthropic.APIUserAbortError`, so with the static undefined the catch threw
  // `TypeError: Right-hand side of 'instanceof' is not an object`, the
  // roundtable promise rejected, and `P10`/`P11` read "entity 3's turn never
  // started" — the exact observable a cancelled round produces. A mock missing
  // a symbol the subject reads imitates the defect the arm is looking for.
  // Shape copied from `unit567-abort-catch-standing.test.ts`.
  class MockAnthropic {
    messages = { stream: () => fakeStream() };
    beta = { messages: { stream: () => fakeStream() } };
    static APIUserAbortError = class APIUserAbortError extends Error {};
    static AuthenticationError = class AuthenticationError extends Error {};
    static APIError = class APIError extends Error {};
  }

  const fakeStream = () => {
    const mine = h.call++;
    const handlers: Record<string, (arg: unknown) => void> = {};
    return {
      on(event: string, cb: (arg: unknown) => void) {
        handlers[event] = cb;
        return this;
      },
      abort: () => {
        h.aborts++;
        h.rejectHung?.(new MockAnthropic.APIUserAbortError('aborted by test'));
      },
      finalMessage: async () => {
        if (mine === h.hang) {
          return new Promise((_resolve, reject) => {
            h.rejectHung = reject;
          });
        }
        const text = h.texts[mine] ?? '';
        handlers.text?.(text);
        return {
          stop_reason: 'end_turn',
          content: [{ type: 'text', text }],
          usage: { input_tokens: 1, output_tokens: 1 },
        };
      },
    };
  };

  return { default: MockAnthropic };
});

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function until(pred: () => boolean, budgetMs = 3000): Promise<boolean> {
  const deadline = Date.now() + budgetMs;
  while (Date.now() < deadline) {
    if (pred()) return true;
    await wait(10);
  }
  return pred();
}

/**
 * A live roundtable of `n` entities whose entity `hangAt` (0-based) is inside
 * its request and will not return. Resolves once that turn is **measured** to
 * be hanging, so no arm starts from an assumed state.
 *
 * The entities are assigned to the channel and a user message precedes the
 * round, because `POST .../regenerate` (`P8`) reads `getChannelEntities` and
 * `getLastRoundAssistantMessages`, and an instrument that works for ten arms
 * and not the eleventh is two instruments.
 */
/**
 * Ids this arm claimed, so `afterEach` can **reset** the registry and not only
 * complain about it.
 *
 * This is not tidiness. In the first matrix run the hygiene check below was an
 * assertion with no reset, so one arm leaving a hung turn claimed reddened the
 * `afterEach` of **every arm after it in file order** — `C1` came back red on
 * all 11 arms and `C4` on the six that follow `P6`. The red sets were an
 * artefact of arm ordering rather than a reading of the cripple's reach.
 * Captured as it happened in `captures/matrix-run1-cascaded.json`.
 */
let claimedThisArm: string[] = [];

async function liveRoundtable(n: number, hangAt: number, texts: string[]) {
  const entities: Entity[] = [];
  for (let i = 0; i < n; i++) {
    entities.push(createEntity(`E${i + 1}`, DEFAULT_MODEL, `p${i + 1}`, `#00000${i + 1}`));
  }
  const channel = createChannel(
    'unit570',
    '',
    undefined,
    'roundtable',
    undefined,
    entities.map((e) => e.id),
  );
  updateChannel(channel.id, { mode: 'roundtable' });
  insertMessage(channel.id, 'user', 'go', 'complete');

  const ids: string[] = [];
  for (const e of entities) {
    ids.push(insertMessage(channel.id, 'assistant', '', 'streaming', DEFAULT_MODEL, e.id).id);
  }

  h.call = 0;
  h.hang = hangAt;
  h.aborts = 0;
  h.texts = texts;
  h.rejectHung = null;

  const { streamClaudeRoundtable } = await import('../claude/client.js');
  const run = streamClaudeRoundtable(
    channel.id,
    ids.map((id, i) => ({ assistantMessageId: id, entity: entities[i] })),
  ).catch(() => undefined);

  claimedThisArm = [...claimedThisArm, ...ids];

  const hanging = await until(() => h.rejectHung !== null);
  expect(hanging, 'instrument: entity hangAt never reached its request').toBe(true);
  // Entity 1's turn has finished by construction when hangAt is 1 — the loop
  // `await`s, so reaching turn 1 means turn 0 returned.
  return { channelId: channel.id, ids, run, entities };
}

/** Let a hung turn go, so a test does not leave an orchestration running. */
async function unwind(run: Promise<unknown>) {
  h.rejectHung?.(new Error('unwound by test'));
  await run;
  await wait(20);
}

const app = createTestApp();

describe('unit-570 — the delete routes stop the turn before removing its row', () => {
  beforeEach(() => {
    h.call = 0;
    h.hang = 1;
    h.aborts = 0;
    h.texts = [];
    h.rejectHung = null;
    activeStreams.clear();
    claimedThisArm = [];
  });

  // Read the leak, **then clear it**, then assert. Asserting without clearing
  // makes one arm's leak every later arm's red — see `claimedThisArm`.
  afterEach(() => {
    const leaked = pendingTurnCount();
    for (let guard = 0; guard < 8 && pendingTurnCount() > 0; guard++) {
      releasePendingTurns(claimedThisArm);
    }
    expect(leaked, 'this arm left a pending-turn claim registered').toBe(0);
  });

  it('P1: deleting the row of an in-request turn aborts that turn', async () => {
    const { ids, run } = await liveRoundtable(3, 1, ['ONE']);

    // Measured, not assumed: entity 2's turn is in request.
    expect(activeStreams.has(ids[1])).toBe(true);
    expect(h.aborts).toBe(0);

    const res = await app.request(`/api/messages/${ids[1]}`, { method: 'DELETE' });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ deleted: true });

    expect(h.aborts).toBe(1);
    expect(await until(() => !activeStreams.has(ids[1]))).toBe(true);
    await unwind(run);
  });

  it('P2: after that delete, nothing is left in request and channel stop finds nothing live', async () => {
    const { channelId, ids, run } = await liveRoundtable(3, 1, ['ONE']);

    await app.request(`/api/messages/${ids[1]}`, { method: 'DELETE' });
    expect(await until(() => !activeStreams.has(ids[1]))).toBe(true);
    await unwind(run);

    // Entity 3's row survives the delete — this is the cell Theseus's narrowing
    // said might be harmless, with every row but one still present.
    expect(getMessage(ids[2])).toBeDefined();

    const res = await app.request(`/api/channels/${channelId}/stop`, { method: 'POST' });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ stopped: 0 });

    // The substance, and it is read off the registry rather than off the count:
    // Theseus's 12-04 §3.2 is that `{"stopped":0}` cannot tell a reached
    // selector from an empty selection, so the count is not the claim.
    expect(activeStreams.size).toBe(0);
    expect(h.aborts).toBe(1);
  });

  it('P3: the deleted row is not resurrected as the round unwinds', async () => {
    const { channelId, ids, run } = await liveRoundtable(3, 1, ['ONE']);

    await app.request(`/api/messages/${ids[1]}`, { method: 'DELETE' });

    // `unwind` and not a bare `await run`, and this is a repair with a reason:
    // as first written this arm awaited the round, which only ends if something
    // aborted the hung turn — so under `C1` (the abort deleted) it reddened on a
    // 5 s timeout rather than on a resurrected row, and **could not say which**.
    // Captured in `captures/matrix-run2-p3-conjoined.json`. Rejecting the hung
    // turn from the test ends the round whatever the route did, so this arm
    // grades its own claim in every cell.
    await unwind(run);
    await wait(30);

    expect(getMessage(ids[1])).toBeUndefined();
    expect(getMessages(channelId).map((m) => m.id)).not.toContain(ids[1]);
  });

  it('P4: deleting a complete row with nothing live aborts nothing', async () => {
    const channel = createChannel('unit570 p4', '');
    const e = createEntity('E', DEFAULT_MODEL, 'p', '#121212');
    const m = insertMessage(channel.id, 'assistant', 'done', 'complete', DEFAULT_MODEL, e.id);

    const res = await app.request(`/api/messages/${m.id}`, { method: 'DELETE' });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ deleted: true });
    expect(h.aborts).toBe(0);
    expect(getMessage(m.id)).toBeUndefined();
  });

  it('P5: deleting an id that does not exist is still 404 and aborts nothing', async () => {
    const res = await app.request('/api/messages/no-such-id', { method: 'DELETE' });
    expect(res.status).toBe(404);
    expect(h.aborts).toBe(0);
  });

  it('P6: clearing a channel aborts the turn that is in request', async () => {
    const { channelId, ids, run } = await liveRoundtable(3, 1, ['ONE']);
    expect(activeStreams.has(ids[1])).toBe(true);

    const res = await app.request(`/api/channels/${channelId}/messages`, { method: 'DELETE' });
    expect(res.status).toBe(200);

    expect(h.aborts).toBe(1);
    expect(await until(() => !activeStreams.has(ids[1]))).toBe(true);
    expect(getMessages(channelId)).toHaveLength(0);
    await unwind(run);
  });

  it('P7: clearing a channel with nothing live aborts nothing', async () => {
    const channel = createChannel('unit570 p7', '');
    const e = createEntity('E', DEFAULT_MODEL, 'p', '#131313');
    insertMessage(channel.id, 'user', 'hi', 'complete');
    insertMessage(channel.id, 'assistant', 'done', 'complete', DEFAULT_MODEL, e.id);

    const res = await app.request(`/api/channels/${channel.id}/messages`, { method: 'DELETE' });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ deleted: 2 });
    expect(h.aborts).toBe(0);
  });

  it('P8 (DEFECT PIN, uncured): regenerate leaves the old round\'s turn in request', async () => {
    const { channelId, ids, run } = await liveRoundtable(3, 1, ['ONE']);
    expect(activeStreams.has(ids[1])).toBe(true);

    const res = await app.request(`/api/channels/${channelId}/regenerate`, { method: 'POST' });
    expect(res.status).toBe(200);
    await wait(50);

    // THE DEFECT: the old round's rows are gone, a new round has started, and
    // the turn that is burning the socket was never told. Blocker for the cure
    // is named at the route and in the PREREG — `activeRoundtables` is keyed on
    // `channelId`, so an abort here races the old round's `finally` against the
    // new round's `set`.
    expect(h.aborts).toBe(0);
    expect(activeStreams.has(ids[1])).toBe(true);
    expect(getMessage(ids[1])).toBeUndefined();

    await unwind(run);
  });

  it('P9 (instrument control): POST /messages/:id/stop aborts the same turn', async () => {
    const { ids, run } = await liveRoundtable(3, 1, ['ONE']);

    const res = await app.request(`/api/messages/${ids[1]}/stop`, { method: 'POST' });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ stopped: true });

    expect(h.aborts).toBe(1);
    await unwind(run);
  });

  it('P10: deleting a finished row of a live round does not cancel the round', async () => {
    const { ids, run } = await liveRoundtable(3, 1, ['ONE', '', 'THREE']);

    // Entity 1 is finished — and still pending-claimed, which is why an
    // unconditional abort here would be reached.
    expect(getMessage(ids[0])!.status).toBe('complete');
    expect(getMessage(ids[0])!.content).toBe('ONE');

    const res = await app.request(`/api/messages/${ids[0]}`, { method: 'DELETE' });
    expect(res.status).toBe(200);
    expect(h.aborts).toBe(0);

    // Let entity 2's turn end on its own. If the round were cancelled, the loop
    // would break and entity 3's turn would never start.
    await unwind(run);
    expect(h.call).toBe(3);
    expect(getMessage(ids[2])!.status).toBe('complete');
    expect(getMessage(ids[2])!.content).toBe('THREE');
  });

  /**
   * **Re-pointed 2026-12-05, same claim, different proxy.**
   *
   * As written on 12-04 this arm read "the round was not cancelled" off
   * `h.call === 3` in a **three**-entity round — i.e. off entity 3's turn having
   * started. The comment below the assertion said in so many words that entity
   * 3's turn ran *against a row that is gone*, called that a separate residue,
   * and measured the claim through it anyway.
   *
   * unit-572 cured that residue: `streamClaudeRoundtable` now skips an entity
   * whose row has been deleted. So in a three-entity round "cancelled" and "not
   * cancelled" both produce `h.call === 2` — cancelled breaks at the top of
   * entity 3's iteration, not-cancelled reaches it and skips it — and the proxy
   * can no longer tell them apart. The arm went red with its claim still true.
   *
   * The repair is a **four**-entity round: delete entity 3's placeholder and
   * read whether **entity 4** runs. Cancelled → the loop breaks at entity 3 and
   * entity 4 never starts (2 calls). Not cancelled → entity 3 is skipped and
   * entity 4 runs (3 calls). The claim is unchanged and is now measured by
   * something only the claim can move.
   *
   * General form, and it is this seat's own lesson met from the other side: an
   * arm that measures its claim through a defect it has *named as out of scope*
   * is a hostage to that defect being cured. The curer finds a red arm whose
   * prose says the claim still holds, and has to decide whether the subject or
   * the instrument moved. Published in
   * `docs/research/unit-572deadrow-2026-12-05/RESULTS.md` §B.4 with the pre-
   * repair text.
   */
  it('P11: deleting a never-started placeholder does not cancel the round', async () => {
    const { ids, run } = await liveRoundtable(4, 1, ['ONE', '', 'FOUR']);

    // Entity 3's row is `streaming` with no turn — which is why the row's own
    // status will not do as the condition.
    expect(getMessage(ids[2])!.status).toBe('streaming');

    const res = await app.request(`/api/messages/${ids[2]}`, { method: 'DELETE' });
    expect(res.status).toBe(200);
    expect(h.aborts).toBe(0);

    await unwind(run);
    // ── THE ORDER OF THESE TWO LINES IS LOAD-BEARING. DO NOT RESTORE IT. ──
    //
    // The proxy for "the round was not cancelled" is reachable from **two**
    // files, and a test ends at its first failed `expect`, so whichever line
    // comes first is the one that gets to name the file that moved:
    //
    // - A `routes/messages.ts`-shaped over-abort cancels the round. Then
    //   `abortStream`'s placeholder loop marks every still-`streaming` row of
    //   the round `complete` on its way out, so the status read below is
    //   **green** without entity 4 having run, and `h.call` is the only line
    //   that can carry the cancellation claim.
    // - A `claude/client.ts`-shaped skip (unit-572's `continue` becoming a
    //   `break`) also leaves `h.call` at 2 — but nothing writes a row status,
    //   `streamClaudeRoundtable`'s `finally` doing only `activeRoundtables
    //   .delete` and `releasePendingTurns`, so entity 4's row is still
    //   `streaming`.
    //
    // Shipped the other way round on 2026-12-05 (`328b465d`), both cripples
    // printed the identical `the round was cancelled` failure and a `break`
    // regression would have reported a cancellation that never happened.
    // Measured by Theseus (`docs/research/unit-573p11reproof-2026-12-05`
    // §3.2), reproduced and taken here (`unit-574p11swap-2026-12-05`): the
    // status read first is the `client.ts` sentinel, `h.call` second keeps the
    // cancellation claim, and the two cripples are then distinguishable for
    // nothing — same two assertions, same claim, one order.
    expect(getMessage(ids[3])!.status).toBe('complete');
    // Three stream creations: entity 1, entity 2 (hung, unwound), entity 4.
    // Entity 3 is skipped by unit-572's cure.
    //
    // TWO ASSERTIONS AND NOT ONE, because `toBe(3)` is two claims: **fewer**
    // than three means something stopped the round early, **more** means a row
    // that should have been skipped got a turn. A single assertion has to pick
    // one sentence for both, and on 2026-12-05 it picked "the round was
    // cancelled" — which is false of the case where unit-572's skip is simply
    // gone and entity 3's deleted row runs as well (four creations). Split so
    // that whichever line prints is saying something true of what happened;
    // measured in `docs/research/unit-574p11swap-2026-12-05` §2 and its
    // addendum.
    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBeGreaterThan(2);
    expect(
      h.call,
      "entity 3's deleted row got a turn — unit-572's skip did not fire",
    ).toBe(3);
  });
});
