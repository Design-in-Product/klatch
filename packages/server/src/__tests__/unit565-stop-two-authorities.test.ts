/**
 * unit-565 — Stop's two authorities, and a cleanup that erased finished replies.
 *
 * Two cures, one unit, because they are the same sentence from two sides: **the
 * row in SQLite and the registries in memory are different authorities, and
 * every place that reads one and acts on the other can be made to lie.**
 *
 * **C-A — `POST /channels/:channelId/stop` (Theseus's 12-03 §4).** The route
 * selected its targets with `filter(m => m.status === 'streaming')` and then
 * asked `abortStream`, which decides from `activeAnthropicStreams`. Theseus
 * measured the disagreement (`docs/research/unit-564sharedb-2026-12-03`, his
 * P8): a second server on the same `klatch.db` swept the first one's **live**
 * rows to `error`, and the Stop button on the live server answered
 * `{"stopped":0}` against an in-unit foil's `{"stopped":1}` — the round still
 * running, the one measured exit from it gone. The selector is now a union with
 * `isTurnPending`. `P6`/`P7`/`P8` are its arms.
 *
 * **C-B — `abortStream`'s placeholder cleanup.** Its guard was the absence of an
 * Anthropic stream, which is false of two populations: ids that never started,
 * and ids that **already finished** (the entry is deleted in each turn's own
 * `finally`). So the cleanup's unconditional `updateMessage(id, '',
 * 'complete')` could reach a finished reply. Measured before the cure existed —
 * `docs/research/unit-565chanstop-2026-12-04/PREREG.md` §2 — on the ordinary
 * path, with no shared database, no boot sweep and no import: a 2-entity
 * roundtable where entity 1 completed with **23 characters**, Stop pressed on
 * entity 2, and entity 1's stored reply came back **0 characters**. `P1`–`P5`
 * are its arms.
 *
 * ## Predictions, registered in that PREREG at `355b4e6f`, before either cure
 *
 * | # | arm | predicted |
 * |---|-----|-----------|
 * | P1 | entity 1 complete + 23 chars, abort entity 2 | entity 1 keeps its 23 characters |
 * | P2 | entity 3 never started, abort entity 2 | entity 3 `complete`, 0 chars — behaviour unchanged |
 * | P3 | entity 3's row planted `error` + 110 chars | **untouched** — `error`, 110 |
 * | P4 | never-started entity 3 **with** an emitter | row `complete`; one `message_complete`; emitter dropped |
 * | P5 | never-started entity 3, row `streaming` **with** 30 chars | `complete` and content **preserved** |
 * | P6 | channel stop, claimed round whose rows were moved to `error` | `{"stopped":1}` |
 * | P7 | channel stop, rows `error`, nothing claimed or live | `{"stopped":0}` |
 * | P8 | channel stop, rows `streaming`, one live stream | `{"stopped":1}` |
 *
 * P6 vs P7 is the non-vacuity pair for C-A — same route, same `error` rows,
 * opposite outcomes, one property different. P1 vs P2 is the pair for C-B: the
 * same cleanup skipping one row and writing another, decided by the row's own
 * status, so a cure that simply switched the cleanup off reddens P2 and P4.
 *
 * The outcome of all eight, and the cripple matrix that grades them, are in that
 * unit's `RESULTS.md`.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import './setup.js';
import { EventEmitter } from 'events';
import { createTestApp } from './app.js';
import {
  createChannel,
  createEntity,
  insertMessage,
  updateChannel,
  updateMessage,
  getMessage,
} from '../db/queries.js';
import { getDb } from '../db/index.js';
import {
  abortStream,
  activeStreams,
  streamClaudeRoundtable,
} from '../claude/client.js';
import { claimPendingTurns, releasePendingTurns } from '../claude/pending-turns.js';
import { DEFAULT_MODEL } from '@klatch/shared';
import type { Entity } from '@klatch/shared';

/**
 * One SDK mock for every arm in this file. `h.hang` is the index of the turn
 * that never resolves; every other turn emits its text and completes.
 *
 * A hang and not a slow timer, because the state these arms are about —
 * "entity *i* is inside its request while entity *i+1* has not begun" — is
 * reached by the orchestration loop `await`ing, not by the clock, and a timer
 * would make every arm a race.
 */
const h = vi.hoisted(() => ({
  call: 0,
  hang: 1,
  texts: [] as string[],
  rejectHung: null as null | ((e: Error) => void),
}));

vi.mock('@anthropic-ai/sdk', () => {
  const fakeStream = () => {
    const mine = h.call++;
    const handlers: Record<string, (arg: unknown) => void> = {};
    return {
      on: (event: string, cb: (arg: unknown) => void) => {
        handlers[event] = cb;
      },
      abort: () => h.rejectHung?.(new Error('aborted by test')),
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
  return {
    default: class {
      messages = { stream: () => fakeStream() };
      beta = { messages: { stream: () => fakeStream() } };
    },
  };
});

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
 * A live roundtable of `n` entities whose entity `hangAt` (0-based) is inside
 * its request and will not return. Resolves once that turn is hanging, so every
 * arm starts from a *measured* state rather than an assumed one.
 */
async function liveRoundtable(n: number, hangAt: number, texts: string[]) {
  const channel = createChannel('unit565', '');
  updateChannel(channel.id, { mode: 'roundtable' });
  const entities: Entity[] = [];
  const ids: string[] = [];
  for (let i = 0; i < n; i++) {
    const e = createEntity(`E${i + 1}`, DEFAULT_MODEL, `p${i + 1}`, `#00000${i + 1}`);
    entities.push(e);
    ids.push(insertMessage(channel.id, 'assistant', '', 'streaming', DEFAULT_MODEL, e.id).id);
  }
  h.call = 0;
  h.hang = hangAt;
  h.texts = texts;
  h.rejectHung = null;

  const run = streamClaudeRoundtable(
    channel.id,
    ids.map((id, i) => ({ assistantMessageId: id, entity: entities[i] }))
  ).catch(() => undefined);

  const hanging = await until(() => h.rejectHung !== null);
  expect(hanging).toBe(true);
  return { channelId: channel.id, ids, run };
}

describe('unit-565 C-B — the cleanup only resolves rows that are still streaming', () => {
  beforeEach(() => {
    h.call = 0;
    h.hang = 1;
    h.texts = [];
    h.rejectHung = null;
    activeStreams.clear();
  });

  it('P1: aborting entity 2 leaves entity 1\'s finished reply intact', async () => {
    const { ids, run } = await liveRoundtable(2, 1, ['ENTITY ONE REAL CONTENT']);

    // The state the probe measured: entity 1 already written, 23 characters.
    const before = getMessage(ids[0])!;
    expect(before.status).toBe('complete');
    expect(before.content).toBe('ENTITY ONE REAL CONTENT');
    expect(before.content.length).toBe(23);

    expect(abortStream(ids[1])).toBe(true);
    await wait(50);

    const after = getMessage(ids[0])!;
    expect(after.content).toBe('ENTITY ONE REAL CONTENT');
    expect(after.status).toBe('complete');
    await run;
    // and it survives the round unwinding, which is where the probe's final
    // reading came from
    expect(getMessage(ids[0])!.content).toBe('ENTITY ONE REAL CONTENT');
  });

  it('P2: a never-started placeholder is still cancelled — complete, empty', async () => {
    const { ids, run } = await liveRoundtable(3, 1, ['ONE']);

    const e3before = getMessage(ids[2])!;
    expect(e3before.status).toBe('streaming');
    expect(e3before.content).toBe('');

    abortStream(ids[1]);
    await wait(50);

    const e3 = getMessage(ids[2])!;
    expect(e3.status).toBe('complete');
    expect(e3.content).toBe('');
    await run;
  });

  it('P3: a placeholder another writer already resolved is left untouched', async () => {
    const { ids, run } = await liveRoundtable(3, 1, ['ONE']);

    // What `db/boot-sweep.ts` does to a row it believes is an orphan: 110
    // characters and `error`. Theseus's 12-03 §2 bullet 3 is this row being
    // flipped back to `complete` with nothing in it.
    const planted = 'x'.repeat(110);
    updateMessage(ids[2], planted, 'error');

    abortStream(ids[1]);
    await wait(50);

    const e3 = getMessage(ids[2])!;
    expect(e3.status).toBe('error');
    expect(e3.content).toBe(planted);
    expect(e3.content.length).toBe(110);
    await run;
  });

  it('P4: a never-started placeholder with an emitter is resolved on the wire too', async () => {
    const { ids, run } = await liveRoundtable(3, 1, ['ONE']);

    const emitter = new EventEmitter();
    const seen: Array<{ type: string; content: string }> = [];
    emitter.on('data', (e: { type: string; content: string }) => seen.push(e));
    activeStreams.set(ids[2], emitter);

    abortStream(ids[1]);
    await wait(50);

    expect(getMessage(ids[2])!.status).toBe('complete');
    expect(seen).toHaveLength(1);
    expect(seen[0].type).toBe('message_complete');
    expect(seen[0].content).toBe('');
    expect(activeStreams.has(ids[2])).toBe(false);
    await run;
  });

  it('P5: a streaming placeholder with content keeps it', async () => {
    const { ids, run } = await liveRoundtable(3, 1, ['ONE']);

    // The shape an import produces: `streaming` *with* text
    // (`import/klatch-import.ts`). Planted with SQL and not `updateMessage`
    // because **`updateMessage`'s status parameter cannot express
    // `streaming`** — its type is `'complete' | 'error' | 'incomplete'`, caught
    // by `tsc` after these arms first ran green. A row only *enters* that state
    // at insert, which is itself why this population exists: the importer
    // inserts it directly.
    const imported = 'imported text, thirty chars.00';
    expect(imported.length).toBe(30);
    getDb().prepare('UPDATE messages SET content = ? WHERE id = ?').run(imported, ids[2]);
    expect(getMessage(ids[2])!.status).toBe('streaming');

    abortStream(ids[1]);
    await wait(50);

    const e3 = getMessage(ids[2])!;
    expect(e3.status).toBe('complete');
    expect(e3.content).toBe(imported);
    await run;
  });
});

describe('unit-565 C-A — channel stop reads memory as well as the row', () => {
  const app = createTestApp();

  beforeEach(() => {
    h.call = 0;
    h.hang = 1;
    h.texts = [];
    h.rejectHung = null;
    activeStreams.clear();
  });

  it('P6: a claimed round whose rows were moved to error is still stoppable', async () => {
    const { channelId, ids, run } = await liveRoundtable(2, 1, ['ONE']);

    // Exactly what Theseus's second server did to this channel's rows: both
    // moved out of `streaming` while the round is live and claimed.
    for (const id of ids) updateMessage(id, 'y'.repeat(110), 'error');
    expect(getMessage(ids[1])!.status).toBe('error');

    const res = await app.request(`/api/channels/${channelId}/stop`, { method: 'POST' });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ stopped: 1 });
    await run;
  });

  it('P7: error rows that nothing claims and nothing streams stop nothing', async () => {
    const channel = createChannel('unit565 p7', '');
    updateChannel(channel.id, { mode: 'roundtable' });
    const e = createEntity('E1', DEFAULT_MODEL, 'p', '#111111');
    const m = insertMessage(channel.id, 'assistant', '', 'streaming', DEFAULT_MODEL, e.id);
    updateMessage(m.id, 'y'.repeat(110), 'error');

    const res = await app.request(`/api/channels/${channel.id}/stop`, { method: 'POST' });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ stopped: 0 });
  });

  it('P8: a live stream on a streaming row still answers 1', async () => {
    const { channelId, run } = await liveRoundtable(2, 1, ['ONE']);
    // rows untouched: entity 2 is `streaming` and live — the shape this route
    // has always handled, and Theseus's in-unit foil value.
    const res = await app.request(`/api/channels/${channelId}/stop`, { method: 'POST' });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ stopped: 1 });
    await run;
  });
});

/**
 * P7 asserts the *absence* of a claim, so it is only evidence if a claim can be
 * present in this file at all. These two lines make the registry a reading
 * rather than an assumption — the `pendingTurnCount` discipline from unit-561,
 * one file over.
 */
describe('unit-565 — the registry P7 depends on is reachable from here', () => {
  afterEach(() => releasePendingTurns(['probe-id']));

  it('claim/release round-trips in this suite', async () => {
    const { isTurnPending } = await import('../claude/pending-turns.js');
    expect(isTurnPending('probe-id')).toBe(false);
    claimPendingTurns(['probe-id']);
    expect(isTurnPending('probe-id')).toBe(true);
    releasePendingTurns(['probe-id']);
    expect(isTurnPending('probe-id')).toBe(false);
  });
});
