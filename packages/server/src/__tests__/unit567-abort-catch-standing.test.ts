/**
 * unit-567 — the abort catch had no standing check, on the one row `abortStream`
 * cannot reach.
 *
 * `abortStream`'s cleanup loop skips the id Stop was pressed on (`if (id ===
 * messageId) continue`), so that row is resolved by **its own turn's catch** in
 * `streamClaudeCore`. Until 2026-12-04 that catch wrote
 * `updateMessage(assistantMessageId, fullContent, 'complete')` with no status
 * read and no content carry — the exact shape cured one function earlier in
 * unit-565 C-B, one branch over.
 *
 * Measured from outside the process by Theseus, over real HTTP with no mock in
 * the path (`docs/research/unit-566abortcatch-2026-12-04`, his P3/P4): one Stop,
 * two rows of one round, both sitting at `error` with 110 characters of honest
 * interruption text written by a second server's boot sweep. Entity 2 — the
 * cleanup loop's population, cured the day before — stayed `error`/110. Entity
 * 1, this catch's population, came back **`complete` with 0 characters.** His
 * attribution was by value and registered before his drive: the cured loop
 * would have written `complete`/110, the catch writes `fullContent` →
 * `complete`/0, and the reading was 0.
 *
 * ## The predicate, and why it is narrower than the loop's
 *
 * The loop speaks for a turn that never began. This catch is a turn that really
 * ran, and `fullContent` is the best record of what it said. So the loop's rule
 * — "not `streaming` ⇒ do nothing" — would be wrong here: it would discard real
 * partial text whenever a concurrent writer had touched the row. The rule is
 * only that **an abort may not blank a row another writer has resolved**:
 *
 *     resolvedByAnother && !fullContent  ⇒  decline the write
 *
 * Both conjuncts load-bearing, and the mixed cell (resolved by another writer
 * *and* this turn has text) writes, with the text winning over the sentence —
 * a choice, registered as `P4` before the cure existed.
 *
 * ## Predictions, registered in `unit-567abortcatch-2026-12-04/PREREG.md` at
 * `e58471c8`, before a line of the cure or this file existed
 *
 * | # | arm | predicted |
 * |---|-----|-----------|
 * | P1 | row planted `error`/110 by another writer, turn has no text | row **unchanged**: `error`, 110 |
 * | P2 | ordinary abort, turn emitted 12 chars | `complete`, 12 — unchanged behaviour |
 * | P3 | ordinary abort, no text | `complete`, 0 — unchanged behaviour |
 * | P4 | planted `error`/110 **and** 12 real chars | `complete`, 12 — the text wins |
 * | P5 | P1's cell, observing the wire | one event, `type: 'error'`, the 110 chars, no `message_complete` |
 * | P6 | P1's cell, rejected with a plain `Error` named `AbortError` | same as P1 |
 * | P7 | planted `complete`/23, turn has no text | unchanged; one `message_complete` carrying the 23 |
 * | P8 | planted `incomplete`/40, turn has no text | unchanged; one `message_complete` carrying the 40 |
 * | P9 | hung turn rejected with `Error('boom')` — the non-abort branch | `error`, row holds `boom` — untouched by design |
 *
 * P1 vs P3 is the non-vacuity pair for the status conjunct: same empty
 * `fullContent`, same code path, opposite outcomes, decided only by the row's
 * status. P1 vs P4 is the pair for `!fullContent`. P9 exists so a cure that
 * accidentally generalised to the whole catch is visible.
 *
 * The outcome of all nine, and the cripple matrix that grades them, are in that
 * unit's `RESULTS.md`.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import './setup.js';

/**
 * Mock state. `h.abortAs` selects which error the hung `finalMessage` rejects
 * with when `stream.abort()` is called, so both disjuncts of the branch test
 * (`instanceof Anthropic.APIUserAbortError`, and `name === 'AbortError'`) and
 * the non-abort path are reachable from the same harness.
 *
 * `h.preText` is emitted through the SDK's own `text` event **before** the hang,
 * which is the only way `fullContent` can be non-empty at the moment of an
 * abort: the row itself holds nothing until a turn completes.
 */
const h = vi.hoisted(() => ({
  abortAs: 'api' as 'api' | 'name' | 'plain',
  preText: '',
  rejectHung: null as null | ((e: Error) => void),
}));

vi.mock('@anthropic-ai/sdk', () => {
  class MockAnthropic {
    messages = { stream: () => fakeStream(), create: vi.fn() };
    beta = { messages: { stream: () => fakeStream() } };
    static APIUserAbortError = class APIUserAbortError extends Error {};
    static AuthenticationError = class AuthenticationError extends Error {};
    static APIError = class APIError extends Error {};
  }

  const errorForAbort = (): Error => {
    if (h.abortAs === 'api') return new MockAnthropic.APIUserAbortError('aborted by test');
    if (h.abortAs === 'name') {
      const e = new Error('aborted by test');
      e.name = 'AbortError';
      return e;
    }
    return new Error('boom');
  };

  const fakeStream = () => {
    const handlers: Record<string, (arg: unknown) => void> = {};
    return {
      on(event: string, cb: (arg: unknown) => void) {
        handlers[event] = cb;
        return this;
      },
      abort: () => h.rejectHung?.(errorForAbort()),
      finalMessage: async () => {
        if (h.preText) handlers.text?.(h.preText);
        // Never resolves. The state these arms are about — a turn inside its
        // request, with the row not yet written — is reached by the `await`,
        // not by the clock, and a timer would make every arm a race.
        return new Promise((_resolve, reject) => {
          h.rejectHung = reject;
        });
      },
    };
  };

  return { default: MockAnthropic };
});

import {
  createChannel,
  createEntity,
  insertMessage,
  updateMessage,
  getMessage,
} from '../db/queries.js';
import { getDb } from '../db/index.js';
import { abortStream, activeStreams, streamClaude } from '../claude/client.js';
import { DEFAULT_MODEL } from '@klatch/shared';
import type { StreamEvent } from '@klatch/shared';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Spin until `pred` holds or the budget runs out. Returns whether it held. */
async function until(pred: () => boolean, budgetMs = 3000): Promise<boolean> {
  const deadline = Date.now() + budgetMs;
  while (Date.now() < deadline) {
    if (pred()) return true;
    await wait(10);
  }
  return pred();
}

/**
 * A panel turn that is inside its request and will not return, with every event
 * it emits from that point on recorded.
 *
 * Panel mode and not a roundtable, deliberately: `abortStream` on a panel turn
 * reaches *only* the catch under test — there is no `activeRoundtables` entry,
 * so the cleanup loop cured in unit-565 cannot contribute to any reading here.
 */
async function hangingTurn(preText = '') {
  const channel = createChannel('unit567', '');
  const entity = createEntity('E1', DEFAULT_MODEL, 'p1', '#000001');
  const id = insertMessage(channel.id, 'assistant', '', 'streaming', DEFAULT_MODEL, entity.id).id;

  h.preText = preText;
  h.rejectHung = null;

  const run = streamClaude(channel.id, id, entity).catch(() => undefined);
  const hanging = await until(() => h.rejectHung !== null);
  expect(hanging).toBe(true);

  // The row is untouched while the turn is in flight — the premise every arm
  // below plants against, asserted rather than assumed.
  const inFlight = getMessage(id)!;
  expect(inFlight.status).toBe('streaming');
  expect(inFlight.content).toBe('');

  const events: StreamEvent[] = [];
  const emitter = activeStreams.get(id);
  expect(emitter).toBeDefined();
  emitter!.on('data', (e: StreamEvent) => events.push(e));

  return { id, run, events };
}

/**
 * What `db/boot-sweep.ts` does to a row it believes is an orphan, planted with
 * raw SQL because `updateMessage` cannot write every status this file needs and
 * because the plant must not go through the function under test.
 */
function plant(id: string, content: string, status: string) {
  getDb().prepare('UPDATE messages SET content = ?, status = ? WHERE id = ?').run(content, status, id);
  const row = getMessage(id)!;
  expect(row.status).toBe(status);
  expect(row.content).toBe(content);
}

const SWEEP_TEXT = 'x'.repeat(110);

describe('unit-567 — an abort may not blank a row another writer has resolved', () => {
  beforeEach(() => {
    h.abortAs = 'api';
    h.preText = '';
    h.rejectHung = null;
    activeStreams.clear();
  });

  it('P1: a row the boot sweep resolved error/110 survives the Stop that aborts its turn', async () => {
    const { id, run } = await hangingTurn();
    plant(id, SWEEP_TEXT, 'error');

    expect(abortStream(id)).toBe(true);
    await wait(50);
    await run;

    const after = getMessage(id)!;
    expect(after.status).toBe('error');
    expect(after.content).toBe(SWEEP_TEXT);
    expect(after.content.length).toBe(110);
  });

  it('P2: an ordinary abort still stores the partial text it had', async () => {
    const { id, run } = await hangingTurn('TWELVE CHARS');

    expect(abortStream(id)).toBe(true);
    await wait(50);
    await run;

    const after = getMessage(id)!;
    expect(after.status).toBe('complete');
    expect(after.content).toBe('TWELVE CHARS');
    expect(after.content.length).toBe(12);
  });

  it('P3: an ordinary abort with nothing to say still resolves its own row', async () => {
    const { id, run } = await hangingTurn();

    expect(abortStream(id)).toBe(true);
    await wait(50);
    await run;

    const after = getMessage(id)!;
    expect(after.status).toBe('complete');
    expect(after.content).toBe('');
  });

  it('P4: real partial text wins over a sentence another writer left — the mixed cell', async () => {
    const { id, run } = await hangingTurn('TWELVE CHARS');
    plant(id, SWEEP_TEXT, 'error');

    expect(abortStream(id)).toBe(true);
    await wait(50);
    await run;

    const after = getMessage(id)!;
    expect(after.status).toBe('complete');
    expect(after.content).toBe('TWELVE CHARS');
  });

  it('P5: the wire carries the row\'s own resolution, not an empty completion', async () => {
    const { id, run, events } = await hangingTurn();
    plant(id, SWEEP_TEXT, 'error');

    expect(abortStream(id)).toBe(true);
    await wait(50);
    await run;

    expect(events).toHaveLength(1);
    expect(events[0].type).toBe('error');
    expect(events[0].content).toBe(SWEEP_TEXT);
    expect(events.some((e) => e.type === 'message_complete')).toBe(false);
  });

  it('P6: the same holds when the abort arrives as a plain Error named AbortError', async () => {
    h.abortAs = 'name';
    const { id, run } = await hangingTurn();
    plant(id, SWEEP_TEXT, 'error');

    expect(abortStream(id)).toBe(true);
    await wait(50);
    await run;

    const after = getMessage(id)!;
    expect(after.status).toBe('error');
    expect(after.content).toBe(SWEEP_TEXT);
  });

  it('P7: a complete row with content is left alone, and the wire says so', async () => {
    const { id, run, events } = await hangingTurn();
    plant(id, 'ENTITY ONE REAL CONTENT', 'complete');

    expect(abortStream(id)).toBe(true);
    await wait(50);
    await run;

    const after = getMessage(id)!;
    expect(after.status).toBe('complete');
    expect(after.content).toBe('ENTITY ONE REAL CONTENT');
    expect(after.content.length).toBe(23);

    expect(events).toHaveLength(1);
    expect(events[0].type).toBe('message_complete');
    expect(events[0].content).toBe('ENTITY ONE REAL CONTENT');
  });

  it('P8: an incomplete row is left alone too — the predicate is not keyed on error', async () => {
    const { id, run, events } = await hangingTurn();
    const text = 'y'.repeat(40);
    plant(id, text, 'incomplete');

    expect(abortStream(id)).toBe(true);
    await wait(50);
    await run;

    const after = getMessage(id)!;
    expect(after.status).toBe('incomplete');
    expect(after.content).toBe(text);

    expect(events).toHaveLength(1);
    expect(events[0].type).toBe('message_complete');
    expect(events[0].content).toBe(text);
  });

  it('P9: the non-abort branch is untouched — a real failure still overwrites the row', async () => {
    h.abortAs = 'plain';
    const { id, run } = await hangingTurn();
    plant(id, SWEEP_TEXT, 'error');

    expect(abortStream(id)).toBe(true);
    await wait(50);
    await run;

    const after = getMessage(id)!;
    expect(after.status).toBe('error');
    expect(after.content).toBe('boom');
  });
});
