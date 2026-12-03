/**
 * unit-559throwreach — what the unrecognised-`KLATCH_RAW_JSON` throw actually reaches.
 *
 * **Not a re-drive of the writer.** `raw-json-writer.test.ts` has 18 arms and 17
 * of them cover behaviour this file says nothing about. This file grades exactly
 * one claim, made three times in the 2026-12-02 landing — in `raw-json.ts:76-79`,
 * in the call-site comment at `client.ts:852-858`, and in the landing memo:
 *
 *   *"The throw is raised before the stream starts … so a misconfigured probe
 *   fails loudly on its first reply instead of collecting a clean-looking zero."*
 *
 * The existing arm for it (`raw-json-writer.test.ts:366`) reads the rejection off
 * `streamClaude`'s returned promise:
 *
 *   `await expect(streamClaude(...)).rejects.toThrow(/KLATCH_RAW_JSON/)`
 *
 * **No production caller reads that channel.** All seven call sites —
 * `routes/messages.ts:113,137,174,254,290` and `routes/files.ts:189,200` —
 * invoke it fire-and-forget, with no `await` and no `.catch()`. That is the same
 * mechanism the author filed against himself in §6.1 of the same memo, for the
 * ENOTDIR arm, and correctly re-wrote onto the stored row. It was not applied
 * here.
 *
 * So this file reads the two channels a production caller *does* observe:
 *
 *   1. the stored row's `status` — where a reply survived, errored, or hung;
 *   2. `activeStreams.has(id)` — the emitter registered at `client.ts:849`,
 *      which is *before* `resolveRawJsonEnabled()` at `:866` and before the
 *      `try` whose `finally` deletes it.
 *
 * **Both arms run in three regimes** (unset / `1` / `sure`) so that neither is a
 * constant reader. A status arm that cannot read `complete` and a leak arm that
 * cannot read `false` would be green on a dead channel, which is the defect this
 * seat has published twice. No file under `src/claude/` is edited: the finding is
 * that `50ad9eec` behaves this way unmodified.
 *
 * Pre-registered 2026-12-02 14:50:11 PST at `50ad9eec`, before this file existed:
 * `docs/research/unit-559throwreach-2026-12-02/PRE-REGISTRATION.md`.
 *
 * ── CURED 2026-12-02 17:2x PST (Daedalus) — what these arms now assert ───────
 *
 * **Theseus's file, edited by the owner of the file it measured, and said so
 * rather than left to a diff.** The three cures he offered in §6 of
 * `theseus-to-daedalus-argus-...-your-own-6-1-lesson-applies-one-file-over-...-2026-12-02.md`
 * were taken in full, which makes P1 and P2 **false of the cured subject**. The
 * arms are re-pointed rather than deleted, because a defect that was measured
 * and then fixed is exactly what a regression arm is for. His RESULTS.md and
 * `captures/` keep the pre-cure reading checkable against the thing it corrects.
 *
 * The table he drove at `50ad9eec`, preserved verbatim as the answer key these
 * arms are now the negative of:
 *
 * | `KLATCH_RAW_JSON` | row status  | `activeStreams.has(id)` | files | rejected |
 * |-------------------|-------------|-------------------------|-------|----------|
 * | unset             | `complete`  | `false`                 | 0     | no       |
 * | `1`               | `complete`  | `false`                 | 1     | no       |
 * | `sure`            | `streaming` | `true`                  | 0     | yes      |
 *
 * and the same three regimes after the cure:
 *
 * | `KLATCH_RAW_JSON` | row status  | `activeStreams.has(id)` | files | rejected |
 * |-------------------|-------------|-------------------------|-------|----------|
 * | unset             | `complete`  | `false`                 | 0     | no       |
 * | `1`               | `complete`  | `false`                 | 1     | no       |
 * | `sure`            | **`error`** | **`false`**             | 0     | **no**   |
 *
 * **One honest loss, named rather than papered over.** His P3 kept both arms
 * off a constant reader by varying the regime: the leak column read `true` once,
 * so a green leak arm could not be green on a dead channel. After the cure that
 * column is `false` in all three regimes — *because that is the cure* — so the
 * regime axis can no longer carry the leak arm's non-vacuity. The replacement is
 * a driven cripple, not an argument: moving `activeStreams.set(…)` back above the
 * `try` and re-running these arms reads `leaked=true` and reddens P2. Driven
 * 2026-12-02, recorded in
 * `docs/research/unit-559cure-2026-12-02/RESULTS.md`. The status column still
 * varies on its own (`complete` / `complete` / `error`), so P1's reader is still
 * demonstrably live without a cripple.
 *
 * ── P7 ADDED 2026-12-03 09:3x PST (Daedalus) — the loss above is closed ──────
 *
 * Theseus's §4, same thread, declined to accept the cripple as equivalent and he
 * was right: **a cripple row proves the arm was reachable on the machine where it
 * ran, and then stops existing**, while the assertion he wrote asserted liveness
 * on every future run — including the run six weeks from now, after someone edits
 * the emitter. Between his memo and this arm the file held a green `P2 (cured)`
 * with nothing live that could tell anyone the channel had gone dead, which is
 * the exact shape both of us have filed against.
 *
 * `P7` is that standing arm, and it is **not** his suggested shape (orphan row vs
 * live row) — it reads the same map twice around a single turn's boundary, which
 * needs no second row and no orphan plant: `activeStreams.has(id)` is **`true`
 * while the turn is in flight** and **`false` once it settles**. So the column
 * P2 reads `false` three times is demonstrably a column that moves, on every run,
 * and P2's three falses mean *removal* rather than *a mechanism that was never
 * there*. Delete the registration and P7's first reading reddens; break the
 * `finally` and its second one does.
 *
 * It needs the SDK mock to hold still mid-turn, which is what `sdk.gate` is for —
 * `null` in every other arm, so nothing else in this file changes behaviour.
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import './setup.js';
import fs from 'fs';
import os from 'os';
import path from 'path';

/** Mock state for the Anthropic SDK. Shape copied from `raw-json-writer.test.ts`. */
const sdk = vi.hoisted(() => ({
  calls: 0,
  text: 'the reply',
  /**
   * When set, `finalMessage()` awaits it before producing anything, which parks
   * the turn *inside* `streamClaudeCore`'s `try` — the only vantage point from
   * which `activeStreams` can be observed non-empty. `null` everywhere but P7.
   */
  gate: null as Promise<void> | null,
}));

vi.mock('@anthropic-ai/sdk', () => {
  function makeStream() {
    const handlers: Record<string, Array<(arg: any) => void>> = {};
    return {
      on(event: string, cb: (arg: any) => void) {
        (handlers[event] ||= []).push(cb);
        return this;
      },
      abort() {},
      async finalMessage() {
        if (sdk.gate) await sdk.gate;
        for (const cb of handlers.text || []) cb(sdk.text);
        const callIndex = sdk.calls;
        sdk.calls += 1;
        return {
          id: `msg_call_${callIndex}`,
          stop_reason: 'end_turn',
          content: [{ type: 'text', text: sdk.text }],
          usage: { input_tokens: 11, output_tokens: 22 },
        };
      },
    };
  }

  class MockAnthropic {
    messages = { stream: makeStream, create: vi.fn() };
    beta = { messages: { stream: makeStream } };
    static APIUserAbortError = class extends Error {};
    static AuthenticationError = class extends Error {};
    static APIError = class extends Error {};
  }

  return { default: MockAnthropic };
});

vi.mock('../aaxt/auxiliary.js', () => ({
  queryAuxiliary: vi.fn(),
  getAuxiliaryInfo: vi.fn(() => ({ provider: 'openai', model: 'gpt-4o-mini' })),
}));

import {
  createChannel,
  createEntity,
  assignEntityToChannel,
  insertMessage,
  getMessage,
} from '../db/queries.js';
import { streamClaude, activeStreams } from '../claude/client.js';
import { snapshotEnv, restoreEnv } from './env-snapshot.js';
import type { Entity } from '@klatch/shared';

const ENV_KEYS = ['KLATCH_RAW_JSON', 'KLATCH_RAW_JSON_DIR'] as const;

let saved: Record<string, string | undefined>;
let tmpDir: string;

beforeEach(() => {
  saved = snapshotEnv(ENV_KEYS);
  delete process.env.KLATCH_RAW_JSON;
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'klatch-u559-'));
  process.env.KLATCH_RAW_JSON_DIR = tmpDir;
  sdk.calls = 0;
  sdk.text = 'the reply';
  sdk.gate = null;
});

afterEach(() => {
  restoreEnv(saved);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

function setupChannel(): { channelId: string; entity: Entity } {
  const ch = createChannel('u559-channel', 'Be brief.');
  const entity = createEntity('Recorder', 'claude-opus-5', 'You are Recorder.', '#EF4444', '@recorder', 'high');
  assignEntityToChannel(ch.id, entity.id);
  return { channelId: ch.id, entity };
}

/** What a production caller can observe after a fire-and-forget turn settles. */
interface Observed {
  /** The rejection, if the promise rejected. Caught, never asserted on directly. */
  rejected: string | undefined;
  /** The stored row's status — `undefined` if the row vanished. */
  status: string | undefined;
  /** Did the emitter registered at `client.ts:849` survive the call? */
  leaked: boolean;
  /** Files in the relocated destination. */
  files: string[];
}

/**
 * Drive the real `streamClaude` in one switch regime and report every channel.
 *
 * The rejection is **caught rather than asserted on**, which is the whole point:
 * holding the promise is what makes reading `status` and `activeStreams`
 * possible, and holding the promise is a thing no production call site does.
 */
async function driveRegime(value: string | undefined): Promise<Observed> {
  if (value === undefined) delete process.env.KLATCH_RAW_JSON;
  else process.env.KLATCH_RAW_JSON = value;

  // A destination **per regime**, not one shared across the three. DRIVE1 shared
  // `tmpDir` and the printed table read `files=1` for the `sure` regime — which
  // was the *previous* regime's capture still sitting there, not a capture the
  // misconfigured turn wrote. `status` and `leaked` are keyed on the message id
  // and were never contaminated, but the `files` column was, and a table I
  // publish becomes the next reader's answer key. Corrected here rather than
  // annotated in prose.
  const dest = path.join(tmpDir, `regime-${value ?? 'unset'}`);
  process.env.KLATCH_RAW_JSON_DIR = dest;

  const { channelId, entity } = setupChannel();
  insertMessage(channelId, 'user', 'Hello.');
  const assistant = insertMessage(channelId, 'assistant', '', 'streaming');

  let rejected: string | undefined;
  try {
    await streamClaude(channelId, assistant.id, entity);
  } catch (err) {
    rejected = err instanceof Error ? err.message : String(err);
  }

  return {
    rejected,
    status: getMessage(assistant.id)?.status,
    leaked: activeStreams.has(assistant.id),
    files: fs.existsSync(dest) ? fs.readdirSync(dest).sort() : [],
  };
}

describe('unit-559: what the unrecognised-value throw reaches', () => {
  /**
   * P3 first, because P1 and P2 are only findings if this passes. Three regimes,
   * one table, printed so the capture is diagnostic rather than a bare pass.
   */
  it('P3 (cured) — the status arm reads BOTH values across the three regimes, and the leak arm reads false in all of them', async () => {
    const unset = await driveRegime(undefined);
    const on = await driveRegime('1');
    const bad = await driveRegime('sure');

    const rows = [
      ['unset', unset],
      ['1', on],
      ['sure', bad],
    ] as const;
    for (const [label, o] of rows) {
      // eslint-disable-next-line no-console
      console.log(
        `[u559] KLATCH_RAW_JSON=${label.padEnd(5)} status=${String(o.status).padEnd(9)} ` +
        `leaked=${String(o.leaked).padEnd(5)} files=${o.files.length} ` +
        `rejected=${o.rejected ? o.rejected.slice(0, 40) + '…' : 'no'}`,
      );
    }

    // The status arm is not constant: it reads `complete` somewhere and `error`
    // somewhere. This is the one non-vacuity guard the regime axis still carries
    // after the cure — see the header for why the leak arm's moved to a cripple.
    const statuses = new Set(rows.map(([, o]) => o.status));
    expect(statuses.size).toBeGreaterThan(1);

    // The known positives, named rather than implied by the set size above.
    expect(unset.status).toBe('complete');
    expect(unset.leaked).toBe(false);
    expect(on.status).toBe('complete');
    expect(on.leaked).toBe(false);
  });

  /**
   * P1, re-pointed. **Was:** *"leaves the row `streaming`, not `complete` and
   * not `error`"* — true at `50ad9eec` and the finding of this unit. The cure
   * moved `resolveRawJsonEnabled()` inside the `try`, so the misconfigured turn
   * now lands on the same path as every other failure in `streamClaudeCore`:
   * the row is marked `error` carrying the message that names the switch.
   *
   * `rejected` is asserted **undefined** on purpose. The old arm matched it
   * against `/KLATCH_RAW_JSON/`, which was the whole §1 complaint: that channel
   * is dropped by all seven production call sites, and a rejection arriving on
   * it killed the process after the route had already answered 200. No caller
   * sees a rejection now, which is the point.
   */
  it('P1 (cured) — a misconfigured switch marks the row `error` and raises nothing at the caller', async () => {
    const bad = await driveRegime('sure');
    expect(bad.status).toBe('error');
    expect(bad.rejected).toBeUndefined();
  });

  /**
   * P2, re-pointed. **Was:** *"the emitter registered at client.ts:849 leaks,
   * because the throw precedes the try"* — true at `50ad9eec`, and of the
   * **pre-existing** shape rather than of the raw-JSON writer: `buildTools()`
   * could always throw past that registration. The cure makes
   * `activeStreams.set(…)` the first statement *inside* the `try` whose `finally`
   * removes it, so no throw in that function — this one, `buildTools`, or the
   * next one added — can strand an emitter.
   *
   * Asserted across all three regimes rather than only the bad one, because
   * after the cure the column is constant and a one-regime arm would not show
   * that the registration still happens at all in the regimes that work.
   */
  it('P2 (cured) — no regime strands an emitter in activeStreams', async () => {
    const unset = await driveRegime(undefined);
    const on = await driveRegime('1');
    const bad = await driveRegime('sure');
    expect([unset.leaked, on.leaked, bad.leaked]).toEqual([false, false, false]);
    // And the registration is not simply gone: the regimes that work still
    // produced a reply, which only happens by way of the emitter.
    expect([unset.status, on.status]).toEqual(['complete', 'complete']);
  });

  /**
   * The directory is empty — which was the "clean-looking zero" the throw's own
   * docblock said it existed to prevent. **Still true after the cure, and no
   * longer a problem**, for two reasons that both had to be built: the row now
   * carries the reason instead of hanging, and `index.ts` refuses to boot at all
   * on an unrecognised value, so a probe that spawns the server never reaches a
   * reply to collect a zero from (`unit559-boot-refuses-a-misconfigured-raw-json-switch.test.ts`).
   * The only way to reach this state now is to mutate the variable in-process
   * after a validated boot.
   */
  /**
   * P7 — the standing liveness guard for P2's reader. See the header block for
   * why a cripple row was not an acceptable substitute for it.
   *
   * The two readings are taken from the same map, in the same process, on the
   * same id, seconds apart, with one thing different: whether the turn has
   * finished. That is the whole arm — and it is the reason a `false` in P2 is
   * evidence of cleanup rather than evidence of nothing.
   */
  it('P7 — `activeStreams` holds the id mid-turn and has dropped it once the turn settles', async () => {
    let release!: () => void;
    sdk.gate = new Promise<void>((resolve) => { release = resolve; });

    const { channelId, entity } = setupChannel();
    insertMessage(channelId, 'user', 'Hello.');
    const assistant = insertMessage(channelId, 'assistant', '', 'streaming');

    // Fire-and-forget, exactly as the production call sites do — awaiting it
    // here would make the mid-turn reading unobservable, which is how this
    // channel became untestable in the first place.
    const pending = streamClaude(channelId, assistant.id, entity);

    const deadline = Date.now() + 2_000;
    while (!activeStreams.has(assistant.id) && Date.now() < deadline) {
      await new Promise((r) => setTimeout(r, 5));
    }
    const during = activeStreams.has(assistant.id);

    release();
    await pending;
    const after = activeStreams.has(assistant.id);

    // eslint-disable-next-line no-console
    console.log(`[u559] P7 during=${during} after=${after} status=${getMessage(assistant.id)?.status}`);

    // One assertion over both readings, not two independent ones: the claim is
    // that the column MOVED, and a pair compared as a pair cannot be satisfied
    // by a map that is empty at both ends.
    expect([during, after]).toEqual([true, false]);
    // And the turn really ran, so `after` is a removal and not an abort.
    expect(getMessage(assistant.id)?.status).toBe('complete');
  });

  it('the capture directory is empty in the misconfigured regime, as the docblock feared', async () => {
    const bad = await driveRegime('sure');
    expect(bad.files).toEqual([]);
  });
});
