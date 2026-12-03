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
 * **Outcome for P1–P6, scored against the table above rather than against what
 * the file ended up asserting.** P6 is a **MISS, and it was caught by writing
 * the arm rather than by running it**: `"1e3"` is accepted (1000 ms) and `""`
 * falls back to the default, so two of its seven registered refusals are false.
 * The predicate is "a value `Number()` reads as a positive whole number", and
 * both of those satisfy it or precede it. The arm now asserts the true
 * behaviour and says so at the line; the wrong prediction stays in the table
 * above. P1–P5 as predicted.
 *
 * ## P8–P13, added the same day, for the cure's own defects
 *
 * Theseus drove two of them within hours of the cure landing
 * (`docs/research/unit-561falseorphan-2026-12-03`), and both were left on this
 * file by name rather than edited by him. Predictions for these six are in
 * `docs/research/unit-561cure-2026-12-03/PREREG.md`, committed at `e9796f87`
 * before the cure existed.
 *
 * | # | arm | predicted |
 * |---|-----|-----------|
 * | P8 | late emitter, **no** claim (his Q1) | deadline wins: one `error`, row `error` |
 * | P9 | emitter **inside** the wait, no claim (his Q2) | picked up; row untouched; real body |
 * | P10 | claimed row, emitter well after the deadline | row `streaming` when the turn starts; real body; waited past the deadline |
 * | P11 | claim released, row still `streaming` | row `error` — a claim is not a kill switch |
 * | P12 | orphan planted `streaming` **with** content (his P6) | wire content **equals** the row's |
 * | P13 | empty orphan | wire content is the explanation, unchanged from P1 |
 *
 * Outcome for P8–P13 is in that unit's `RESULTS.md`, with the cripple matrix
 * that grades them.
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
import { activeStreams, streamClaude, streamClaudeRoundtable } from '../claude/client.js';
import {
  claimPendingTurns,
  releasePendingTurns,
  pendingTurnCount,
} from '../claude/pending-turns.js';
import { resolveStreamMaxWaitMs, DEFAULT_STREAM_MAX_WAIT_MS } from '../routes/stream-wait.js';
import { snapshotEnv, restoreEnv } from './env-snapshot.js';
import type { Entity, StreamEvent } from '@klatch/shared';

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
  // A claim that survives its arm makes every *later* arm's orphan branch
  // unreachable — the poll loop would never exit — so a leak here does not
  // redden the arm that caused it, it hangs the ones after it. Asserted rather
  // than cleaned: cleaning would hide exactly that.
  expect(pendingTurnCount(), 'an arm left a pending-turn claim registered').toBe(0);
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

/**
 * Block until the route has actually subscribed to `emitter`, rather than
 * sleeping and hoping.
 *
 * The pattern P4 established, extracted when P9 and P10 needed it. Theseus paid
 * for the alternative in the same unit this cure answers: his Q2 registered a
 * `text_delta` plus a completion and read only the completion, because the
 * route's poll loop sleeps in 200 ms steps and his delta at ~180 ms was emitted
 * into a `data` event nobody had subscribed to yet. An emit into zero listeners
 * is silently lost, so an arm that does it is green about the wrong thing.
 */
async function waitForSubscriber(emitter: EventEmitter): Promise<void> {
  const until = Date.now() + 2_000;
  while (emitter.listenerCount('data') === 0 && Date.now() < until) {
    await new Promise((r) => setTimeout(r, 5));
  }
  expect(emitter.listenerCount('data')).toBeGreaterThan(0);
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

  /**
   * ── P8–P11 ADDED 2026-12-03 WORK (Daedalus) ────────────────────────────────
   *
   * Theseus drove the false orphan this cure introduced and **offered these two
   * readings on my file twice without making the edit** (his §3, then his Q1/Q2
   * post-hoc, `docs/research/unit-561falseorphan-2026-12-03`). P8/P9 are his two
   * readings reproduced here; P10/P11 grade the cure for them. Predictions are
   * in `docs/research/unit-561cure-2026-12-03/PREREG.md`, committed at
   * `e9796f87` before the cure existed.
   *
   * **P10 vs P11 is the pair that matters, and P8 vs P9 cannot be it.** P8/P9
   * vary emitter *timing* against a fixed deadline, which is a reading about the
   * deadline. P10/P11 hold everything fixed — same route, same `streaming` row,
   * same absent emitter, same expired deadline — and vary only **whether a claim
   * is held**, which is the thing the cure added. A cure that simply stopped
   * marking reddens P11; a claim that is read but never consulted reddens P10.
   */
  it('P8 — with nothing claiming the row, an emitter arriving after the deadline does not rescue it', async () => {
    const { messageId } = orphanRow();
    const app = createTestApp();
    const emitter = new EventEmitter();

    // His Q1's construction, and the deliberate difference from P10 below: the
    // emitter appears at 700 ms against a 300 ms deadline with **no claim**, so
    // nothing in this process ever said it intended to stream this row. An
    // emitter from nowhere is not something the route can anticipate, and the
    // deadline is still a deadline.
    const late = setTimeout(() => activeStreams.set(messageId, emitter), 700);
    try {
      const { events, elapsed } = await observe(app, messageId);

      // eslint-disable-next-line no-console
      console.log(
        `[u560cure] P8 elapsed=${elapsed}ms events=${events.length} ` +
          `type=${events[0]?.type} row=${getMessage(messageId)?.status}`,
      );

      expect(events).toHaveLength(1);
      expect(events[0].type).toBe('error');
      expect(getMessage(messageId)?.status).toBe('error');
      // Left before the late emitter could land, which is what makes this arm
      // about the deadline rather than about the emitter.
      expect(elapsed).toBeLessThan(700);
    } finally {
      clearTimeout(late);
      activeStreams.delete(messageId);
    }
  });

  it('P9 — an emitter appearing inside the wait is picked up and the row is left alone', async () => {
    const { messageId } = orphanRow();
    const app = createTestApp();
    const emitter = new EventEmitter();

    // His Q2, the known negative for P8: same construction, one beat earlier.
    // 120 ms against a 300 ms deadline, so the poll loop's own
    // `activeStreams.get` finds it — this is the only arm in the file that
    // exercises that pickup, P4 having registered its emitter before the request.
    try {
      const pending = app.request(`/api/messages/${messageId}/stream`);
      await new Promise((r) => setTimeout(r, 120));
      activeStreams.set(messageId, emitter);
      await waitForSubscriber(emitter);

      emitter.emit('data', {
        type: 'message_complete',
        messageId,
        content: 'the reply that was always coming',
      } satisfies StreamEvent);
      activeStreams.delete(messageId);

      const events = await sseEvents(await pending);

      // eslint-disable-next-line no-console
      console.log(
        `[u560cure] P9 events=${events.map((e) => e.type).join(',')} ` +
          `row=${getMessage(messageId)?.status}`,
      );

      expect(events.map((e) => e.type)).toEqual(['message_complete']);
      expect(events[0].content).toBe('the reply that was always coming');
      expect(getMessage(messageId)?.status).toBe('streaming');
    } finally {
      activeStreams.delete(messageId);
    }
  });

  it('P10 — a claimed row is still `streaming` when its turn finally starts, past the deadline', async () => {
    const { messageId } = orphanRow();
    const app = createTestApp();
    const emitter = new EventEmitter();

    // The roundtable's state as `streamClaudeRoundtable` leaves it: every
    // entity's row committed `streaming` up front, all of them claimed, and
    // entity *i*'s emitter not registered until entities 1..i-1 have finished.
    claimPendingTurns([messageId]);

    try {
      const started = Date.now();
      const pending = app.request(`/api/messages/${messageId}/stream`);

      // 700 ms against a 300 ms deadline: the turn starts well after the branch
      // would have fired.
      await new Promise((r) => setTimeout(r, 700));
      // Read **before** the emitter exists, which is the reading Theseus took:
      // in his Q1 this was `error`, because the branch had already fired.
      const statusWhenTurnStarted = getMessage(messageId)?.status;

      activeStreams.set(messageId, emitter);
      await waitForSubscriber(emitter);
      emitter.emit('data', {
        type: 'message_complete',
        messageId,
        content: 'entity 2, whose turn came late',
      } satisfies StreamEvent);
      activeStreams.delete(messageId);
      releasePendingTurns([messageId]);

      const events = await sseEvents(await pending);
      const elapsed = Date.now() - started;

      // eslint-disable-next-line no-console
      console.log(
        `[u560cure] P10 elapsed=${elapsed}ms status-at-turn-start=${statusWhenTurnStarted} ` +
          `events=${events.map((e) => e.type).join(',')} row=${getMessage(messageId)?.status}`,
      );

      // The finding, inverted: his Q1 read `error` here.
      expect(statusWhenTurnStarted).toBe('streaming');
      expect(events.map((e) => e.type)).toEqual(['message_complete']);
      expect(events[0].content).toBe('entity 2, whose turn came late');
      // Waited past its own deadline because the claim held — 300 ms lever, and
      // the turn did not start until 700 ms. Asserted as a *lower* bound on the
      // observation, so a cure that answered early for any reason reddens.
      expect(elapsed).toBeGreaterThan(700);
    } finally {
      activeStreams.delete(messageId);
      if (pendingTurnCount() > 0) releasePendingTurns([messageId]);
    }
  });

  it('P11 — a claim released with the row still `streaming` is marked, not spared', async () => {
    const { messageId } = orphanRow();
    const app = createTestApp();

    // An orchestrator that died mid-round: `streamClaudeRoundtable`'s `finally`
    // released its remaining rows, and no emitter was ever registered for this
    // one. Without this arm a claim registry is indistinguishable from a cure
    // switched off — P10 is green either way.
    claimPendingTurns([messageId]);
    const died = setTimeout(() => releasePendingTurns([messageId]), 500);

    try {
      const { events, elapsed } = await observe(app, messageId);

      // eslint-disable-next-line no-console
      console.log(
        `[u560cure] P11 elapsed=${elapsed}ms events=${events.length} ` +
          `type=${events[0]?.type} row=${getMessage(messageId)?.status}`,
      );

      expect(events).toHaveLength(1);
      expect(events[0].type).toBe('error');
      expect(getMessage(messageId)?.status).toBe('error');
      // Past the deadline, because the claim held the loop open until it was
      // released — so this figure also reads the claim, not just the mark.
      expect(elapsed).toBeGreaterThan(500);
    } finally {
      clearTimeout(died);
      if (pendingTurnCount() > 0) releasePendingTurns([messageId]);
    }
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

  /**
   * ── P12–P13 ADDED 2026-12-03 WORK (Daedalus) ───────────────────────────────
   *
   * Theseus's P6, and it is his finding on my file: the write was conditional
   * (`final.content || explanation`) and the event beside it was flat
   * (`content: explanation`), so **one row answered two observers with two
   * different bodies** — the watcher got the explanation, everyone who reloaded
   * got the preserved text. He drove it and left the edit to me, twice.
   *
   * **P12 and P13 are the pair.** P12 is the case the `||` exists for, P13 the
   * ordinary one, and they must come apart: reverting the event to
   * `content: explanation` has to redden P12 and leave P13 green. A single arm
   * here would not distinguish "the event carries the row's body" from "the
   * event carries the explanation", because in the ordinary case those are the
   * same string.
   */
  it('P12 — an orphan that arrived with content answers both observers with that content', async () => {
    const channel = createChannel('u560 imported orphan', '');
    // `import/klatch-import.ts:399`'s shape, which is the reason the write is
    // `||` and not a replacement: a row can arrive `streaming` *with* text,
    // because the process that imported it exited.
    const imported = 'ORIGINAL IMPORTED TEXT — this is the record the backstop exists to protect.';
    const msg = insertMessage(channel.id, 'assistant', imported, 'streaming');
    const app = createTestApp();

    const { events } = await observe(app, msg.id);
    const row = getMessage(msg.id);

    // eslint-disable-next-line no-console
    console.log(
      `[u560cure] P12 wire=${JSON.stringify(events[0]?.content?.slice(0, 24))} ` +
        `row=${JSON.stringify(row?.content?.slice(0, 24))} status=${row?.status}`,
    );

    expect(events).toHaveLength(1);
    expect(events[0].type).toBe('error');
    // The row keeps its text — the cure as it already stood.
    expect(row?.status).toBe('error');
    expect(row?.content).toBe(imported);
    // And the wire carries the same string, which is what was wrong. Asserted
    // as an identity against the row rather than against a literal, because the
    // claim is "both paths tell the truth about the same row", not "the event
    // says this particular sentence".
    expect(events[0].content).toBe(row?.content);
    expect(events[0].content).toBe(imported);
  });

  it('P13 — an empty orphan still gets the explanation, on the wire and in the row', async () => {
    const { messageId } = orphanRow();
    const app = createTestApp();

    const { events } = await observe(app, messageId);
    const row = getMessage(messageId);

    expect(events).toHaveLength(1);
    expect(events[0].type).toBe('error');
    // The ordinary case, unchanged by P12's fix: with nothing to preserve, the
    // explanation *is* the row's body, so the identity below holds for the other
    // reason. This is the arm that keeps the fix from being a behaviour change
    // for every orphan rather than for imported ones.
    expect(events[0].content).toMatch(/interrupted/);
    expect(row?.content).toBe(events[0].content);
    expect(row?.status).toBe('error');
  });
});

/**
 * ── P14–P15 ADDED 2026-12-03 WORK, AFTER THE CRIPPLE MATRIX FOUND THEM MISSING
 *
 * **`C4` — deleting `releasePendingTurns` from `streamClaudeRoundtable`'s
 * `finally` — came back 12/12 GREEN**, against a registered prediction that it
 * would redden `P11`. The prediction was wrong and the all-green is the finding:
 * every one of P8–P13 drives the registry **by hand**, so not one of them
 * reached either *production* claim site. The cure's own release — which `C2`
 * had just shown is the only thing standing between a claimed observation and a
 * permanent hang, because an always-true claim times out seven arms instead of
 * failing them — was uncovered by the suite that was supposed to grade it.
 *
 * These two arms close that. Both take the claim reading **synchronously, before
 * the first `await`**, which is possible because `claimPendingTurns` is the first
 * statement at both sites: invoke, read the count, then settle and read it
 * again. A reading of `0` afterwards alone could not tell a released claim from
 * a claim that was never registered.
 *
 * Neither arm calls the API. Both fail inside the per-entity setup region, which
 * is upstream of every SDK call — and that region's ability to throw is not
 * hypothetical, it is the shape unit-559 cured one level down and left standing
 * here.
 */
describe('unit-561 cure: the production claim sites, not the registry', () => {
  /** A channel with history, so the setup region reaches its first `entity` read. */
  function channelWithHistory(): { channelId: string; messageId: string } {
    const channel = createChannel('u561 claim sites', '');
    insertMessage(channel.id, 'user', 'a message, so the history filter runs', 'complete');
    const msg = insertMessage(channel.id, 'assistant', '', 'streaming');
    return { channelId: channel.id, messageId: msg.id };
  }

  /**
   * An `Entity` that records a reading and then throws on the **first** property
   * read of any name.
   *
   * **This is the second version of these two arms, and the first one was wrong
   * in a way worth keeping.** P15 originally passed `null` as the entity and
   * read `pendingTurnCount()` synchronously after invoking — the same shape that
   * works for P14 — and read **0**, not 2. Nothing had leaked: in
   * `streamClaudeRoundtable` the claim, the throw and the `finally` that
   * releases all run *before the first `await`*, so the whole claimed window
   * opens and closes inside the synchronous call and the promise only comes back
   * afterwards. **A window that never survives a turn of the event loop cannot
   * be read from outside it**, so the reading has to be taken from within — and
   * the one place guaranteed to be inside it is the throw that ends it.
   *
   * A `Proxy` rather than `null` because `null` only throws when the setup
   * happens to dereference it, which makes the arm depend on *which* field the
   * production code reads first; if a refactor read `entity.name` before
   * `entity.id`, a `null` entity would still throw but a partially-valid stub
   * would sail into the SDK call. This throws on the first read of any name.
   */
  function entityTrap(record: (count: number) => void): Entity {
    return new Proxy(
      {},
      {
        get(_target, prop) {
          record(pendingTurnCount());
          throw new Error(`u561 claim-site arm: setup aborted at entity.${String(prop)}`);
        },
      },
    ) as unknown as Entity;
  }

  it('P14 — `streamClaude` claims its row and releases it even when the setup throws', async () => {
    const { channelId, messageId } = channelWithHistory();

    // The reading is taken *inside* the claimed window, by the throw that ends
    // it — see `entityTrap`. The point is not the throw itself; it is that the
    // throw path releases, which is what the `finally` is for and what no
    // earlier arm in this file checked.
    let claimedDuring = -1;
    const inFlight = streamClaude(
      channelId,
      messageId,
      entityTrap((n) => (claimedDuring = n)),
    );

    await expect(inFlight).rejects.toThrow(/setup aborted/);
    const claimedAfter = pendingTurnCount();

    // eslint-disable-next-line no-console
    console.log(
      `[u561cure] P14 during=${claimedDuring} after=${claimedAfter} ` +
        `row=${getMessage(messageId)?.status}`,
    );

    expect(claimedDuring).toBe(1);
    expect(claimedAfter).toBe(0);
    // And the row is left exactly as the route committed it — `streaming`, with
    // no emitter — which is the state the orphan branch now marks. The release
    // is what lets it: a leaked claim would make this row wait forever instead.
    expect(getMessage(messageId)?.status).toBe('streaming');
  });

  it('P15 — `streamClaudeRoundtable` claims every row up front and releases them all', async () => {
    const { channelId, messageId } = channelWithHistory();
    const second = insertMessage(channelId, 'assistant', '', 'streaming');

    // Two rows, claimed together before the loop starts — the state that makes
    // entity 2's row look orphaned while entity 1 is still talking.
    let claimedDuring = -1;
    const record = (n: number) => (claimedDuring = n);
    const inFlight = streamClaudeRoundtable(channelId, [
      { assistantMessageId: messageId, entity: entityTrap(record) },
      { assistantMessageId: second.id, entity: entityTrap(record) },
    ]);

    await expect(inFlight).rejects.toThrow(/setup aborted/);
    const claimedAfter = pendingTurnCount();

    // eslint-disable-next-line no-console
    console.log(`[u561cure] P15 during=${claimedDuring} after=${claimedAfter}`);

    // **Both**, not one: the claim is the whole `messageIds` list, which is the
    // difference between covering a roundtable and covering a single turn.
    expect(claimedDuring).toBe(2);
    expect(claimedAfter).toBe(0);
    expect(getMessage(second.id)?.status).toBe('streaming');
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
