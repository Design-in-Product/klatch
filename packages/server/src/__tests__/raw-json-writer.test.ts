/**
 * The raw-JSON reply writer — xian's 2026-09-28 ruling, gate settled 2026-12-02.
 *
 * Two levels, deliberately both:
 *
 * 1. **The module on its own** — the switch's spellings, the default, the throw,
 *    the destination, the layout.
 * 2. **The real seam, driven through `streamClaude` with a mocked SDK** — because
 *    a passing unit test of `writeRawJson` proves only that the function works.
 *    It says nothing about whether `streamClaudeCore` calls it, which is the
 *    whole feature. This seat published a figure off exactly that confusion two
 *    fires ago (`unit-557seamreach` finding 2: an import counted as a call site),
 *    and the fix is a test that drives the stream, not a tighter unit test.
 *
 * **Every test relocates the destination.** The default is
 * `docs/research/raw/` — a tracked path, on purpose, since committing the
 * artifacts is the ruling. A test run that did not relocate would leave real
 * files in `docs/`.
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import './setup.js';
import fs from 'fs';
import os from 'os';
import path from 'path';

/**
 * Mock state for the Anthropic SDK. Hoisted so the `vi.mock` factory can close
 * over it. Shape copied from `round37-incomplete-stop-reason.test.ts`, extended
 * with `toolRounds` so a turn can make more than one SDK call.
 */
const sdk = vi.hoisted(() => ({
  /** How many tool-use rounds to emit before finishing. 0 = one plain call. */
  toolRounds: 0,
  calls: 0,
  text: 'the reply',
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
        for (const cb of handlers.text || []) cb(sdk.text);
        const callIndex = sdk.calls;
        sdk.calls += 1;
        // Every call but the last asks for a tool, so the loop in
        // `streamClaudeCore` runs again and a second raw object exists.
        if (callIndex < sdk.toolRounds) {
          return {
            id: `msg_call_${callIndex}`,
            stop_reason: 'tool_use',
            content: [
              { type: 'text', text: sdk.text },
              { type: 'tool_use', id: `tu_${callIndex}`, name: 'save_file', input: { file_name: 'a.txt', content: 'x' } },
            ],
          };
        }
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
import { streamClaude } from '../claude/client.js';
import { resolveRawJsonEnabled, getRawJsonDir, writeRawJson } from '../claude/raw-json.js';
import { getProjectRoot } from '../paths.js';
import { snapshotEnv, restoreEnv } from './env-snapshot.js';
import type { Entity } from '@klatch/shared';

const ENV_KEYS = ['KLATCH_RAW_JSON', 'KLATCH_RAW_JSON_DIR'] as const;

let saved: Record<string, string | undefined>;
let tmpDir: string;

beforeEach(() => {
  saved = snapshotEnv(ENV_KEYS);
  delete process.env.KLATCH_RAW_JSON;
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'klatch-raw-json-'));
  process.env.KLATCH_RAW_JSON_DIR = tmpDir;
  sdk.toolRounds = 0;
  sdk.calls = 0;
  sdk.text = 'the reply';
});

afterEach(() => {
  restoreEnv(saved);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

function captured(): string[] {
  return fs.existsSync(tmpDir) ? fs.readdirSync(tmpDir).sort() : [];
}

function setupChannel(): { channelId: string; entity: Entity } {
  const ch = createChannel('raw-json-channel', 'Be brief.');
  const entity = createEntity('Recorder', 'claude-opus-5', 'You are Recorder.', '#EF4444', '@recorder', 'high');
  assignEntityToChannel(ch.id, entity.id);
  return { channelId: ch.id, entity };
}

// ── The switch ───────────────────────────────────────────────

describe('KLATCH_RAW_JSON', () => {
  it('is off when unset — the state every existing checkout is already in', () => {
    delete process.env.KLATCH_RAW_JSON;
    expect(resolveRawJsonEnabled()).toBe(false);
  });

  it('is off for empty and whitespace, not an error', () => {
    process.env.KLATCH_RAW_JSON = '';
    expect(resolveRawJsonEnabled()).toBe(false);
    process.env.KLATCH_RAW_JSON = '   ';
    expect(resolveRawJsonEnabled()).toBe(false);
  });

  it('accepts the four on spellings and the four off spellings, case-insensitively', () => {
    for (const on of ['on', '1', 'true', 'yes', 'ON', 'True', ' yes ']) {
      process.env.KLATCH_RAW_JSON = on;
      expect(resolveRawJsonEnabled(), `${JSON.stringify(on)} should be on`).toBe(true);
    }
    for (const off of ['off', '0', 'false', 'no', 'OFF', 'False']) {
      process.env.KLATCH_RAW_JSON = off;
      expect(resolveRawJsonEnabled(), `${JSON.stringify(off)} should be off`).toBe(false);
    }
  });

  /**
   * The point of the throw: a probe that sets the switch and gets no files would
   * otherwise read the empty directory as "the seam was never reached." That
   * reading is exactly the mistake this capture exists to make impossible.
   */
  it('throws on an unrecognised value rather than falling back to off', () => {
    process.env.KLATCH_RAW_JSON = 'yes please';
    expect(() => resolveRawJsonEnabled()).toThrow(/KLATCH_RAW_JSON/);
    expect(() => resolveRawJsonEnabled()).toThrow(/not one of/);
  });

  it('is read per call, so a variable set after import still takes effect', () => {
    delete process.env.KLATCH_RAW_JSON;
    expect(resolveRawJsonEnabled()).toBe(false);
    process.env.KLATCH_RAW_JSON = '1';
    expect(resolveRawJsonEnabled()).toBe(true);
  });
});

// ── The destination ──────────────────────────────────────────

describe('KLATCH_RAW_JSON_DIR', () => {
  it('defaults to docs/research/raw under the project root, not the cwd', () => {
    delete process.env.KLATCH_RAW_JSON_DIR;
    expect(getRawJsonDir()).toBe(path.join(getProjectRoot(), 'docs', 'research', 'raw'));
    // The failure this pins: `packages/server/docs/research/raw`, which is what a
    // cwd-relative resolution produces when the server is launched the normal way.
    expect(getRawJsonDir()).not.toContain(path.join('packages', 'server', 'docs'));
  });

  it('replaces the destination when absolute', () => {
    process.env.KLATCH_RAW_JSON_DIR = tmpDir;
    expect(getRawJsonDir()).toBe(tmpDir);
  });

  it('resolves a relative value against the project root, never the working directory', () => {
    process.env.KLATCH_RAW_JSON_DIR = 'tmp-raw';
    expect(getRawJsonDir()).toBe(path.join(getProjectRoot(), 'tmp-raw'));
  });
});

// ── The writer, on its own ───────────────────────────────────

describe('writeRawJson', () => {
  it('writes nothing and creates no directory when the switch is off', () => {
    delete process.env.KLATCH_RAW_JSON;
    const unused = path.join(tmpDir, 'nested');
    process.env.KLATCH_RAW_JSON_DIR = unused;

    expect(writeRawJson('m1', 'claude-opus-5', [{ a: 1 }])).toBeUndefined();
    expect(fs.existsSync(unused)).toBe(false);
  });

  it('names the file for the message id and creates the directory', () => {
    process.env.KLATCH_RAW_JSON = '1';
    const nested = path.join(tmpDir, 'a', 'b');
    process.env.KLATCH_RAW_JSON_DIR = nested;

    const written = writeRawJson('m-42', 'claude-opus-5', [{ a: 1 }]);
    expect(written).toBe(path.join(nested, 'm-42.json'));
    expect(fs.existsSync(written!)).toBe(true);
  });

  it('records the SDK objects unmodified, in order, with the id and model', () => {
    process.env.KLATCH_RAW_JSON = '1';
    const first = { id: 'msg_0', stop_reason: 'tool_use', content: [{ type: 'tool_use' }] };
    const second = { id: 'msg_1', stop_reason: 'end_turn', usage: { output_tokens: 7 } };

    const written = writeRawJson('m-ordered', 'claude-sonnet-5-5', [first, second]);
    const read = JSON.parse(fs.readFileSync(written!, 'utf8'));

    expect(read.messageId).toBe('m-ordered');
    expect(read.model).toBe('claude-sonnet-5-5');
    expect(read.calls).toEqual([first, second]);
    expect(typeof read.writtenAt).toBe('string');
    expect(Number.isNaN(Date.parse(read.writtenAt))).toBe(false);
  });

  /** A retry re-streams the same row; the artifact should match the row. */
  it('overwrites a previous capture for the same message id', () => {
    process.env.KLATCH_RAW_JSON = '1';
    writeRawJson('m-retry', 'claude-opus-5', [{ attempt: 1 }]);
    const written = writeRawJson('m-retry', 'claude-opus-5', [{ attempt: 2 }]);

    expect(captured()).toEqual(['m-retry.json']);
    expect(JSON.parse(fs.readFileSync(written!, 'utf8')).calls).toEqual([{ attempt: 2 }]);
  });

  /**
   * The id is the filename, so it is the one input that must not be allowed to
   * mean a path. Refused, not sanitised: a silently renamed file is an artifact
   * whose key does not match its content.
   */
  it('refuses an id that would escape the directory', () => {
    process.env.KLATCH_RAW_JSON = '1';
    expect(() => writeRawJson('../escaped', 'claude-opus-5', [{}])).toThrow(/not \[A-Za-z0-9/);
    expect(() => writeRawJson('a/b', 'claude-opus-5', [{}])).toThrow(/Refusing to write/);
    expect(captured()).toEqual([]);
  });
});

// ── The real seam, driven through streamClaude ───────────────

describe('the stream seam writes the capture', () => {
  /**
   * The known-negative. Without it, every "it wrote the file" assertion below is
   * compatible with a writer that fires unconditionally — which is the one thing
   * xian ruled against ("fires on every reply in ordinary local use is not what
   * was ruled").
   */
  it('writes nothing for an ordinary reply with the switch off', async () => {
    delete process.env.KLATCH_RAW_JSON;
    const { channelId, entity } = setupChannel();
    insertMessage(channelId, 'user', 'Hello.');
    const assistant = insertMessage(channelId, 'assistant', '', 'streaming');

    await streamClaude(channelId, assistant.id, entity);

    expect(captured()).toEqual([]);
  });

  /** The known positive, at the seam rather than at the function. */
  it('writes one file keyed on the assistant message id with the switch on', async () => {
    process.env.KLATCH_RAW_JSON = '1';
    const { channelId, entity } = setupChannel();
    insertMessage(channelId, 'user', 'Hello.');
    const assistant = insertMessage(channelId, 'assistant', '', 'streaming');

    await streamClaude(channelId, assistant.id, entity);

    expect(captured()).toEqual([`${assistant.id}.json`]);
    const read = JSON.parse(fs.readFileSync(path.join(tmpDir, `${assistant.id}.json`), 'utf8'));
    expect(read.messageId).toBe(assistant.id);
    expect(read.model).toBe('claude-opus-5');
    expect(read.calls).toHaveLength(1);
    // The SDK's own object, including the fields the stored row throws away.
    expect(read.calls[0].stop_reason).toBe('end_turn');
    expect(read.calls[0].usage).toEqual({ input_tokens: 11, output_tokens: 22 });
  });

  /**
   * The reason `calls` is an array. `streamClaudeCore` reassigns `finalMessage`
   * every tool round, so a capture taken only at the completion seam would hold
   * the last call and silently drop the rest — and a recall round, the kind this
   * was ruled for, is two or more calls. This test fails with a single-object
   * capture and passes with the per-round collection.
   */
  it('records every SDK call of a tool-use turn, not only the last', async () => {
    process.env.KLATCH_RAW_JSON = '1';
    sdk.toolRounds = 2;
    const { channelId, entity } = setupChannel();
    insertMessage(channelId, 'user', 'Save two files.');
    const assistant = insertMessage(channelId, 'assistant', '', 'streaming');

    await streamClaude(channelId, assistant.id, entity);

    const read = JSON.parse(fs.readFileSync(path.join(tmpDir, `${assistant.id}.json`), 'utf8'));
    expect(read.calls).toHaveLength(3);
    expect(read.calls.map((c: any) => c.id)).toEqual(['msg_call_0', 'msg_call_1', 'msg_call_2']);
    expect(read.calls.map((c: any) => c.stop_reason)).toEqual(['tool_use', 'tool_use', 'end_turn']);
  });

  /**
   * A capture problem must not cost the user their reply. The row is already
   * written by the time the capture runs; a throw here would become an `error`
   * event on the wire.
   */
  it('still completes the reply when the destination cannot be written', async () => {
    process.env.KLATCH_RAW_JSON = '1';
    // A *file* where the directory should be: `mkdirSync` throws ENOTDIR.
    const blocked = path.join(tmpDir, 'blocked');
    fs.writeFileSync(blocked, 'not a directory');
    process.env.KLATCH_RAW_JSON_DIR = path.join(blocked, 'raw');

    const errors: unknown[][] = [];
    const spy = vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
      errors.push(args);
    });

    const { channelId, entity } = setupChannel();
    insertMessage(channelId, 'user', 'Hello.');
    const assistant = insertMessage(channelId, 'assistant', '', 'streaming');

    // `streamClaude` is fire-and-forget and resolves `undefined`, so "it did not
    // reject" is not an assertion a return value can carry — the claim is about
    // the stored row, which is where a reply either survived or did not.
    await streamClaude(channelId, assistant.id, entity);
    spy.mockRestore();

    const stored = getMessage(assistant.id);
    expect(stored?.status).toBe('complete');
    expect(stored?.content).toBe('the reply');
    // And no capture landed: the destination is still the plain file it was.
    expect(fs.statSync(blocked).isFile()).toBe(true);

    // Not silent: the failure names the switch and the message.
    const joined = errors.map((a) => a.map(String).join(' ')).join('\n');
    expect(joined).toContain('[raw-json]');
    expect(joined).toContain(assistant.id);
  });

  /**
   * The misconfigured-probe case. The switch resolves before the stream starts,
   * so this surfaces as a rejection from `streamClaude` rather than as a
   * completed reply with a quietly empty capture directory.
   */
  it('refuses the turn outright when the switch value is unrecognised', async () => {
    process.env.KLATCH_RAW_JSON = 'sure';
    const { channelId, entity } = setupChannel();
    insertMessage(channelId, 'user', 'Hello.');
    const assistant = insertMessage(channelId, 'assistant', '', 'streaming');

    await expect(streamClaude(channelId, assistant.id, entity)).rejects.toThrow(/KLATCH_RAW_JSON/);
    expect(captured()).toEqual([]);
  });
});
