/**
 * unit-572 §B — **a roundtable must not speak for a row that is gone.**
 *
 * `streamClaudeRoundtable` `await`s each entity in turn, so entity *i*'s
 * placeholder sits in the database untouched for as long as entities 1..*i-1*
 * take. `roundtable.cancelled` does not cover a row deleted in that window:
 * it is set only by `abortStream`, and `DELETE /messages/:id` calls
 * `abortStream` only when `activeStreams.has(id)` — true exactly while *that*
 * row's turn is in request (unit-570 §1, accepted by Theseus without
 * argument). A not-yet-started placeholder is in neither map, so without the
 * cure the loop reaches that entity and starts its turn.
 *
 * The cure is one line at the top of the loop body —
 * `if (!getMessage(assistantMessageId)) continue;` — and the thing that makes
 * it a correctness fix rather than a cost saving is the third consequence:
 * `roundResponses.push` is unconditional and entity *i+1*'s synthetic history
 * is built from it, so the vanished entity's answer would become context for
 * the next one. `P4` is that arm.
 *
 * | id | arm | expectation |
 * |---|---|---|
 * | P1 | 3 entities, e3's placeholder deleted while e2 is in request | the SDK is called **twice** |
 * | P2 | same | e3's row is absent and no row carries e3's text |
 * | P3 | same | **e1's** finished reply is intact — own text, `complete` (see PREREG-CORRECTION §1) |
 * | P4 | 4 entities, e3's placeholder deleted | e4's prompt carries e1's text and **not** e3's |
 * | P5 | **control**, nothing deleted | all three run; SDK called **3** times |
 * | P6 | **control**, the *in-request* row deleted | unit-570's population, unmoved by this unit |
 * | P7 | the **middle** placeholder deleted | `continue` not `break` — e3 still runs |
 * | P8 | claims released for a deleted id too | `pendingTurnCount() === 0` |
 * | P9 | **pin, declared non-discriminating** | a live SDK stream co-occurs with a held claim |
 *
 * `P9` exists because unit-572 §A drove the finding that **nothing in 155 test
 * files grades the `status === 'streaming'` half of the channel-stop
 * selector** — it is retained as a guard against a future ordering change, and
 * before this arm no file would have said that change had happened. It grades
 * the invariant, not the disjunct, and its limits are registered in
 * `docs/research/unit-572deadrow-2026-12-05/PREREG-CORRECTION.md` §2.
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
import { activeStreams, abortStream } from '../claude/client.js';
import { pendingTurnCount, releasePendingTurns, isTurnPending } from '../claude/pending-turns.js';
import { DEFAULT_MODEL } from '@klatch/shared';
import type { Entity } from '@klatch/shared';

/**
 * One SDK mock for the file. `h.call` counts stream creations, which is how an
 * arm reads *whether a later entity's turn ever started*; `h.hang` is the index
 * of the turn that never resolves; `h.prompts` records each turn's message list
 * as JSON, which is how `P4` reads what entity 4 was actually told.
 *
 * Shape lifted from `unit570-delete-stops-the-turn.test.ts`, including the
 * error statics — on 12-04 a mock missing `APIUserAbortError` made
 * `streamClaudeCore`'s catch throw on `instanceof`, which produced *exactly*
 * the observable those arms were hunting.
 */
const h = vi.hoisted(() => ({
  call: 0,
  hang: 99,
  aborts: 0,
  texts: [] as string[],
  prompts: [] as string[],
  rejectHung: null as null | ((e: Error) => void),
}));

vi.mock('@anthropic-ai/sdk', () => {
  class MockAnthropic {
    messages = { stream: (args: unknown) => fakeStream(args) };
    beta = { messages: { stream: (args: unknown) => fakeStream(args) } };
    static APIUserAbortError = class APIUserAbortError extends Error {};
    static AuthenticationError = class AuthenticationError extends Error {};
    static APIError = class APIError extends Error {};
  }

  const fakeStream = (args: unknown) => {
    const mine = h.call++;
    const msgs = (args as { messages?: unknown })?.messages;
    h.prompts[mine] = JSON.stringify(msgs ?? null);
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

/** Ids this arm claimed, so `afterEach` can **reset** and not merely complain. */
let claimedThisArm: string[] = [];

/**
 * A round of `n` entities. When `hangAt` is a valid turn index, that turn is
 * inside its request and will not return, and this resolves once that is
 * **measured** — no arm starts from an assumed state. When `hangAt` is out of
 * range (the controls), it resolves once the whole round has settled.
 */
async function roundtable(n: number, hangAt: number, texts: string[]) {
  const entities: Entity[] = [];
  for (let i = 0; i < n; i++) {
    entities.push(createEntity(`E${i + 1}`, DEFAULT_MODEL, `p${i + 1}`, `#00000${i + 1}`));
  }
  const channel = createChannel(
    'unit572',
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
  h.prompts = [];
  h.rejectHung = null;

  const { streamClaudeRoundtable } = await import('../claude/client.js');
  const run = streamClaudeRoundtable(
    channel.id,
    ids.map((id, i) => ({ assistantMessageId: id, entity: entities[i] })),
  ).catch(() => undefined);

  claimedThisArm = [...claimedThisArm, ...ids];

  if (hangAt >= 0 && hangAt < n) {
    const hanging = await until(() => h.rejectHung !== null);
    expect(hanging, 'instrument: the turn that was to hang never reached its request').toBe(true);
  } else {
    await run;
  }
  return { channelId: channel.id, ids, run, entities };
}

/** Let a hung turn go, so the round unwinds and the loop reaches later entities. */
async function unwind(run: Promise<unknown>) {
  h.rejectHung?.(new Error('unwound by test'));
  await run;
  await wait(20);
}

const app = createTestApp();

describe('unit-572 — a round does not start a turn for a row that was deleted', () => {
  beforeEach(() => {
    h.call = 0;
    h.hang = 99;
    h.aborts = 0;
    h.texts = [];
    h.prompts = [];
    h.rejectHung = null;
    activeStreams.clear();
    claimedThisArm = [];
  });

  // Read the leak, **then clear it**, then assert — asserting without clearing
  // makes one arm's leak every later arm's red (unit-570's run 1, published).
  afterEach(() => {
    const leaked = pendingTurnCount();
    for (let guard = 0; guard < 8 && pendingTurnCount() > 0; guard++) {
      releasePendingTurns(claimedThisArm);
    }
    expect(leaked, 'this arm left a pending-turn claim registered').toBe(0);
  });

  it('P1: a placeholder deleted mid-round never gets a model call', async () => {
    const { ids, run } = await roundtable(3, 1, ['ONE', 'TWO', 'THREE-NEVER']);
    expect(h.call, 'instrument: e1 and e2 should both have been called').toBe(2);

    const res = await app.request(`/api/messages/${ids[2]}`, { method: 'DELETE' });
    expect(res.status).toBe(200);
    expect(getMessage(ids[2]), 'instrument: e3 row should be gone').toBeUndefined();

    await unwind(run);
    expect(h.call, "e3's turn was started against a row that no longer exists").toBe(2);
  });

  it('P2: the deleted row is not resurrected and its text lands nowhere', async () => {
    const { channelId, ids, run } = await roundtable(3, 1, ['ONE', 'TWO', 'THREE-NEVER']);
    await app.request(`/api/messages/${ids[2]}`, { method: 'DELETE' });
    await unwind(run);

    expect(getMessage(ids[2])).toBeUndefined();
    const contents = getMessages(channelId).map((m) => m.content ?? '');
    expect(contents.some((c) => c.includes('THREE-NEVER'))).toBe(false);
  });

  it("P3: e1's finished reply is intact afterwards", async () => {
    const { ids, run } = await roundtable(3, 1, ['ONE', 'TWO', 'THREE-NEVER']);
    await app.request(`/api/messages/${ids[2]}`, { method: 'DELETE' });
    await unwind(run);

    const e1 = getMessage(ids[0]);
    expect(e1?.content).toBe('ONE');
    expect(e1?.status).toBe('complete');
  });

  it("P4: the vanished entity's answer does not become the next entity's context", async () => {
    const { ids, run } = await roundtable(4, 1, ['ONE', 'TWO', 'THREE-NEVER', 'FOUR']);
    await app.request(`/api/messages/${ids[2]}`, { method: 'DELETE' });
    await unwind(run);

    // e4 is the last turn started. Three turns in all: e1, e2, e4.
    expect(h.call).toBe(3);
    const e4Prompt = h.prompts[2];
    expect(e4Prompt, 'instrument: e4 never ran, so there is no prompt to read').toBeDefined();
    expect(e4Prompt).toContain('ONE');
    expect(e4Prompt).not.toContain('THREE-NEVER');
  });

  it('P5 (control): with nothing deleted all three entities run', async () => {
    const { ids } = await roundtable(3, 99, ['ONE', 'TWO', 'THREE']);
    expect(h.call).toBe(3);
    for (const [i, text] of ['ONE', 'TWO', 'THREE'].entries()) {
      const row = getMessage(ids[i]);
      expect(row?.content).toBe(text);
      expect(row?.status).toBe('complete');
    }
  });

  it('P6 (control): deleting the in-request row still aborts it, as unit-570 left it', async () => {
    const { ids, run } = await roundtable(3, 1, ['ONE', 'TWO', 'THREE-NEVER']);
    const res = await app.request(`/api/messages/${ids[1]}`, { method: 'DELETE' });
    expect(res.status).toBe(200);
    expect(h.aborts, 'the in-request turn was not aborted').toBe(1);
    await run;
    await wait(20);
    // The round was cancelled, so e3 never starts — by `roundtable.cancelled`
    // and not by this unit's cure. Both roads lead here; `P1` is the arm that
    // separates them, because there nothing is aborted at all.
    expect(h.call).toBe(2);
  });

  it('P7: deleting the MIDDLE placeholder skips that entity and runs the next', async () => {
    // `h.texts` is indexed by **stream-creation order**, not by entity — the
    // first draft of this arm indexed it by entity and read e3's row carrying
    // e2's string, which looked like a subject defect and was the arm's own.
    // Keyed on creation order it asserts something stronger: the SECOND stream
    // of this round is e3's, because e2 is skipped rather than run.
    const { ids, run } = await roundtable(3, 0, ['ONE-HUNG', 'THREE-RAN', 'UNUSED']);
    const res = await app.request(`/api/messages/${ids[1]}`, { method: 'DELETE' });
    expect(res.status).toBe(200);
    expect(h.aborts, 'instrument: e2 is not in request, nothing should abort').toBe(0);

    await unwind(run);
    // e1 (hung, unwound) and e3. e2 is skipped, not a stopping point.
    expect(h.call, '`break` would have ended the round at e2 and left e3 unspoken').toBe(2);
    expect(getMessage(ids[2])?.content).toBe('THREE-RAN');
    expect(getMessage(ids[2])?.status).toBe('complete');
    expect(getMessage(ids[1]), 'instrument: e2 row should be gone').toBeUndefined();
  });

  it('P8: the claim for a deleted id is released with the rest', async () => {
    const { ids, run } = await roundtable(3, 1, ['ONE', 'TWO', 'THREE-NEVER']);
    await app.request(`/api/messages/${ids[2]}`, { method: 'DELETE' });
    await unwind(run);
    expect(pendingTurnCount()).toBe(0);
    for (const id of ids) expect(isTurnPending(id)).toBe(false);
  });

  it('P9 (pin, declared non-discriminating): a live SDK stream co-occurs with a held claim', async () => {
    const { ids, run } = await roundtable(3, 1, ['ONE', 'TWO', 'THREE-NEVER']);

    // Claim first — `abortStream` is the only exported reading of
    // `activeAnthropicStreams` and it mutates.
    expect(isTurnPending(ids[1])).toBe(true);
    expect(
      abortStream(ids[1]),
      'no live SDK stream for the in-request row — the invariant this pin is about has moved',
    ).toBe(true);

    await run;
    await wait(20);
  });
});
