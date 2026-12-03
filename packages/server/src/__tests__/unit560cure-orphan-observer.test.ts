/**
 * unit-560 cure — the SSE observer stops telling the client an orphan completed.
 *
 * **The defect, measured by Theseus, not by me.**
 * `docs/research/unit-560orphanrestart-2026-12-02/`: an orphaned `streaming` row
 * — one whose emitter died with the process that held it — survives two server
 * restarts, `POST /channels/:id/stop` answers `{"stopped":0}` because
 * `abortStream` has no emitter to abort, and the **one** code path in this server
 * that observes such a row, `GET /messages/:id/stream`, polls its own deadline
 * and then sends exactly one event: `message_complete` with `content: ""`, after
 * **120,008 ms**, writing nothing. His post-hoc: the KP row returns in 4 ms while
 * two successive views of the orphan are both still silent at 10 s, so every view
 * costs another two-minute wait and ends in another false completion,
 * indefinitely.
 *
 * **The cure, in `routes/messages.ts`.** The timeout branch re-reads the row; if
 * it is *still* `streaming` the observer has proof of an orphan, and it marks the
 * row `error` (carrying the explanation when the row is empty) and sends
 * `type: 'error'` instead of `message_complete`. Why `error` and not the
 * better-sounding `incomplete` is argued at the branch itself and is the one
 * decision here that is not cosmetic: the replay path picks its event type with
 * `status === 'error' ? 'error' : 'message_complete'`, so an `incomplete` row
 * would make the *next* observer receive `message_complete` again — the same lie,
 * one reload later.
 *
 * **Why these arms can exist at all.** The branch sits under a 120-second wait, so
 * before `routes/stream-wait.ts` there was no way to reach it inside a suite —
 * which is why the defect was found by a bespoke drive and not by a test. The
 * lever is read per request and validated at boot, for the reasons in that file.
 *
 * ## Predictions, written before the first run of this file
 *
 * | # | arm | predicted |
 * |---|-----|-----------|
 * | P1 | orphan, no emitter | one event, `type:"error"`, text names the interruption; row `error`; elapsed under 2 s |
 * | P2 | a second view of the same row | `type:"error"` again, but **fast** — no second wait |
 * | P3 | row already `complete` | `message_complete` + its content, row **not** rewritten |
 * | P4 | a live emitter | forwarded as before, row still `streaming` — the cure must not touch a stream that exists |
 * | P5 | row deleted mid-wait | `message_complete`, empty content, nothing written (the branch's non-orphan fall-through) |
 * | P6 | the lever | default 120000; `"300"` → 300; `"soon"` / `"300abc"` / `"0"` / `"-5"` / `"1.5"` / `"1e3"` / `""` all throw |
 *
 * P1 vs P4 is the pair that matters for non-vacuity: same route, same `streaming`
 * status, opposite outcomes — so a cure that simply marked every polled row
 * `error` reddens P4, and a cure that never fired reddens P1. P2 carries its own
 * variance inside one test (slow view, then fast view).
 *
 * **Outcome, scored against the table above rather than against what the file
 * ended up asserting.** P6 is a **MISS, and it was caught by writing the arm
 * rather than by running it**: `"1e3"` is accepted (1000 ms) and `""` falls back
 * to the default, so two of its seven registered refusals are false. The
 * predicate is "a value `Number()` reads as a positive whole number", and both
 * of those satisfy it or precede it. The arm now asserts the true behaviour and
 * says so at the line; the wrong prediction stays in the table above. P1–P5 as
 * predicted.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import './setup.js';
import { EventEmitter } from 'events';
import { createTestApp } from './app.js';
import {
  createChannel,
  insertMessage,
  getMessage,
  updateMessage,
  deleteMessage,
} from '../db/queries.js';
import { activeStreams } from '../claude/client.js';
import { resolveStreamMaxWaitMs, DEFAULT_STREAM_MAX_WAIT_MS } from '../routes/stream-wait.js';
import { snapshotEnv, restoreEnv } from './env-snapshot.js';
import type { StreamEvent } from '@klatch/shared';

const ENV_KEYS = ['KLATCH_STREAM_MAX_WAIT_MS'] as const;

let saved: Record<string, string | undefined>;

beforeEach(() => {
  saved = snapshotEnv(ENV_KEYS);
  // Short enough that an arm costs a fraction of a second, long enough that the
  // route's own 200 ms poll gets at least one iteration — the branch under test
  // is reached by the loop *exiting*, not by skipping it.
  process.env.KLATCH_STREAM_MAX_WAIT_MS = '300';
});

afterEach(() => {
  restoreEnv(saved);
});

/** The events one SSE response carried, parsed out of the `data:` lines. */
async function sseEvents(res: Response): Promise<StreamEvent[]> {
  const text = await res.text();
  return text
    .split('\n')
    .filter((line) => line.startsWith('data:'))
    .map((line) => JSON.parse(line.slice('data:'.length).trim()) as StreamEvent);
}

/**
 * Time one observation **to its last event**, not to its first byte.
 *
 * `app.request` on a `streamSSE` handler resolves as soon as the response exists
 * — the handler is still running. The first version of P1 timed that call and
 * printed `elapsed=13ms` for an arm vitest itself reported as 454 ms, i.e. the
 * figure was real and was measuring the wrong channel, which would have made the
 * "the lever is honoured" assertion pass whether the lever worked or not. The
 * wait is only observable by reading the body to completion.
 */
async function observe(
  app: ReturnType<typeof createTestApp>,
  messageId: string,
): Promise<{ events: StreamEvent[]; elapsed: number }> {
  const started = Date.now();
  const res = await app.request(`/api/messages/${messageId}/stream`);
  const events = await sseEvents(res);
  return { events, elapsed: Date.now() - started };
}

function orphanRow(): { channelId: string; messageId: string } {
  const channel = createChannel('u560 orphan', '');
  const msg = insertMessage(channel.id, 'assistant', '', 'streaming');
  // No emitter is registered — that absence IS the orphan, and it is the same
  // state a restart leaves behind, because `activeStreams` is in-memory only.
  return { channelId: channel.id, messageId: msg.id };
}

describe('unit-560 cure: an observed orphan is marked, not reported complete', () => {
  it('P1 — sends `error` naming the interruption and writes the row', async () => {
    const { messageId } = orphanRow();
    const app = createTestApp();

    const { events, elapsed } = await observe(app, messageId);

    // eslint-disable-next-line no-console
    console.log(
      `[u560cure] P1 elapsed=${elapsed}ms events=${events.length} ` +
      `type=${events[0]?.type} row=${getMessage(messageId)?.status}`,
    );

    expect(events).toHaveLength(1);
    expect(events[0].type).toBe('error');
    expect(events[0].content).toContain('interrupted');
    // The defect, stated as its own assertion rather than implied by the line
    // above: this is the event the branch used to send.
    expect(events[0].type).not.toBe('message_complete');

    const row = getMessage(messageId);
    expect(row?.status).toBe('error');
    expect(row?.content).toContain('interrupted');

    // The lever is honoured, and the deadline is actually waited out. Both
    // bounds, because one of them alone is satisfiable by the wrong thing: under
    // 2 s rules out the 120 s default, and at least the configured 300 ms rules
    // out a route that answered without polling at all.
    expect(elapsed).toBeGreaterThanOrEqual(300);
    expect(elapsed).toBeLessThan(2_000);
  });

  it('P2 — the second view is answered immediately, not after another full wait', async () => {
    const { messageId } = orphanRow();
    const app = createTestApp();

    const { elapsed: firstElapsed } = await observe(app, messageId);
    const { events, elapsed: secondElapsed } = await observe(app, messageId);

    // eslint-disable-next-line no-console
    console.log(`[u560cure] P2 first=${firstElapsed}ms second=${secondElapsed}ms type=${events[0]?.type}`);

    expect(events).toHaveLength(1);
    expect(events[0].type).toBe('error');
    // The channel has to move inside this one test: the first view waits out the
    // deadline, the second takes the replay path because the first view wrote the
    // row. Equal times would mean the write did nothing, which is the pre-cure
    // behaviour Theseus's post-hoc measured (two views, both silent at 10 s).
    expect(firstElapsed).toBeGreaterThanOrEqual(300);
    expect(secondElapsed).toBeLessThan(firstElapsed);
    // A ratio rather than a tight absolute bound: the claim is "no second wait",
    // and on a loaded machine a replay that takes 120 ms is still not a wait.
    expect(secondElapsed).toBeLessThan(firstElapsed / 2);
  });

  it('P3 — a finished row still replays `message_complete`, and is not rewritten', async () => {
    const { messageId } = orphanRow();
    updateMessage(messageId, 'the whole answer', 'complete');
    const app = createTestApp();

    const events = await sseEvents(await app.request(`/api/messages/${messageId}/stream`));

    expect(events).toHaveLength(1);
    expect(events[0].type).toBe('message_complete');
    expect(events[0].content).toBe('the whole answer');
    const row = getMessage(messageId);
    expect(row?.status).toBe('complete');
    expect(row?.content).toBe('the whole answer');
  });

  it('P4 — a live emitter is forwarded and its row is left alone', async () => {
    const { messageId } = orphanRow();
    const emitter = new EventEmitter();
    activeStreams.set(messageId, emitter);

    const app = createTestApp();
    const pending = app.request(`/api/messages/${messageId}/stream`);
    // Wait for the route to actually subscribe, rather than sleeping 50 ms and
    // hoping. The sleep is the pattern this arm was copied from
    // (`round3-expansion.test.ts`), and a sleep that is occasionally too short
    // loses the events and reddens an arm about something else entirely.
    const subscribed = Date.now() + 2_000;
    while (emitter.listenerCount('data') === 0 && Date.now() < subscribed) {
      await new Promise((r) => setTimeout(r, 5));
    }
    expect(emitter.listenerCount('data')).toBeGreaterThan(0);

    emitter.emit('data', { type: 'text_delta', messageId, content: 'Hel' } satisfies StreamEvent);
    emitter.emit('data', {
      type: 'message_complete',
      messageId,
      content: 'Hello, world!',
    } satisfies StreamEvent);
    activeStreams.delete(messageId);

    const events = await sseEvents(await pending);

    // eslint-disable-next-line no-console
    console.log(
      `[u560cure] P4 events=${events.map((e) => e.type).join(',')} row=${getMessage(messageId)?.status}`,
    );

    expect(events.map((e) => e.type)).toEqual(['text_delta', 'message_complete']);
    // The known NEGATIVE, and the reason P1 is a finding rather than a tautology:
    // the cure fires on the *absence* of an emitter, so a row with one keeps the
    // status the stream itself will set at completion. A cure that marked every
    // polled row `error` reddens exactly here.
    expect(getMessage(messageId)?.status).toBe('streaming');
  });

  it('P5 — a row deleted under the observer falls through to the replay, writing nothing', async () => {
    const { channelId } = orphanRow();
    const msg = insertMessage(channelId, 'assistant', '', 'streaming');
    const app = createTestApp();

    const pending = app.request(`/api/messages/${msg.id}/stream`);
    // Deleted while the route is polling: `getMessage` returns undefined, which
    // is neither finished nor `streaming`, so the loop runs to its deadline and
    // takes the non-orphan fall-through.
    await new Promise((r) => setTimeout(r, 50));
    deleteMessage(msg.id);

    const events = await sseEvents(await pending);

    expect(events).toHaveLength(1);
    expect(events[0].type).toBe('message_complete');
    expect(events[0].content).toBe('');
    expect(getMessage(msg.id)).toBeUndefined();
  });
});

describe('unit-560 cure: the wait lever itself', () => {
  it('P6 — defaults to two minutes, accepts a whole number, and refuses everything else', () => {
    delete process.env.KLATCH_STREAM_MAX_WAIT_MS;
    expect(resolveStreamMaxWaitMs()).toBe(DEFAULT_STREAM_MAX_WAIT_MS);
    expect(DEFAULT_STREAM_MAX_WAIT_MS).toBe(120_000);

    process.env.KLATCH_STREAM_MAX_WAIT_MS = '300';
    expect(resolveStreamMaxWaitMs()).toBe(300);

    // `'1e3'` is ACCEPTED, at 1000 ms, and `''` falls back to the default rather
    // than throwing. Both were in the throw list when the table above was
    // written, and both are wrong: the predicate is "a value `Number()` reads as
    // a positive whole number" (exponent notation is one of those), and an empty
    // string is an unset variable, not a misconfigured one. Moved here rather
    // than deleted — see the outcome note in the header.
    process.env.KLATCH_STREAM_MAX_WAIT_MS = '1e3';
    expect(resolveStreamMaxWaitMs()).toBe(1000);
    process.env.KLATCH_STREAM_MAX_WAIT_MS = '  ';
    expect(resolveStreamMaxWaitMs()).toBe(DEFAULT_STREAM_MAX_WAIT_MS);

    // `'300abc'` is the one that would pass under `parseInt`, so it is named
    // rather than left to the class.
    for (const bad of ['soon', '300abc', '0', '-5', '1.5']) {
      process.env.KLATCH_STREAM_MAX_WAIT_MS = bad;
      expect(() => resolveStreamMaxWaitMs(), `value ${JSON.stringify(bad)} must throw`).toThrow(
        /KLATCH_STREAM_MAX_WAIT_MS/,
      );
    }
  });
});
