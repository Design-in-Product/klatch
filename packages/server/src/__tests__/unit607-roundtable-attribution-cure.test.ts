/**
 * unit-607 — **the cross-round attribution cure, driven pre- and post-cure.**
 *
 * Pre-registration: `docs/research/unit-607roundtableattributioncure-2026-12-10/PREREG.md`,
 * committed ALONE at `53ad908d` before this file existed. Decisions D1–D4 are taken there,
 * stated as decisions, with the `[${entity.name} responded]: ` spelling settled by the
 * precedent at `client.ts:1508` rather than invented here.
 *
 * This file is the DRIVER for both runs. Run 1 is driven against uncured source (the defect
 * still present; the cure arms are EXPECTED red, and those reds are the baseline
 * measurement), run 2 against the cure. The driver always writes
 * `run-latest-capture.json`; the per-run filenames are assigned by `cp` between runs, so the
 * capture BYTES are the driver's and only the filename is mine. (An env-selected filename
 * was the first design and is not available to this seat: an env-prefixed command is refused
 * in a fire, so the choice was between this and not capturing both runs.)
 *
 * Arms, and the keys they read — declared in the PREREG before driving:
 *
 * | id | arm | registered expectation |
 * |---|---|---|
 * | P1 | run-1 roundtable E1 round-2 prompt | 1 assistant entry, `responded`/`E1`/`E2` absent (graded off the capture) |
 * | P2 | run-2 same arm | contains BOTH `[E1 responded]:` and `[E2 responded]:`, and STILL 1 assistant entry |
 * | P3 | control, panel E1 round-2 prompt | byte-identical between run-1 and run-2 (graded by diffing the two captures) |
 * | P4 | roundtable E2 round-1 prompt | still contains `[E1 responded]` — the within-round precedent survives |
 * | P6 | compaction set, both modes | roundtable's first entry carries the mixed-attribution preamble; panel's does NOT |
 * | P8 | known positive for P1's absence claim | the capture is non-empty and parses to >= 3 entries |
 *
 * `P2`'s key is both literal labels, not a `/responded/` class: a loose key is made true by
 * the within-round synthetic user message at `:1514`, which is a different mechanism and was
 * already green before the cure.
 *
 * SDK-mock shape and the per-round `h.call` reset are lifted from
 * `unit603-roundtable-attribution.test.ts` (which lifted them from `unit572`), not retyped.
 */

import { describe, it, expect, beforeEach, afterAll, vi } from 'vitest';
import './setup.js';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import {
  createChannel,
  createEntity,
  insertMessage,
  updateChannel,
  updateChannelCompaction,
  getMessage,
} from '../db/queries.js';
import { DEFAULT_MODEL } from '@klatch/shared';
import type { Entity } from '@klatch/shared';

const h = vi.hoisted(() => ({
  call: 0,
  texts: [] as string[],
  prompts: [] as string[],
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
      abort: () => {},
      finalMessage: async () => {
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

/** Everything this run captured, written once in `afterAll` and committed unmodified. */
const capture: Record<string, unknown> = {};

afterAll(() => {
  const out = resolve(
    __dirname,
    '../../../../docs/research/unit-607roundtableattributioncure-2026-12-10',
    'run-latest-capture.json',
  );
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(capture, null, 2) + '\n');
});

/** Two entities in one channel of the given mode. Names are the labels the arms look for. */
function twoEntityChannel(mode: 'roundtable' | 'panel', tag: string) {
  const entities: Entity[] = [
    createEntity('E1', DEFAULT_MODEL, 'p1', '#000001'),
    createEntity('E2', DEFAULT_MODEL, 'p2', '#000002'),
  ];
  const channel = createChannel(
    `unit607-${tag}`,
    '',
    undefined,
    mode,
    undefined,
    entities.map((e) => e.id),
  );
  updateChannel(channel.id, { mode });
  return { channel, entities };
}

async function round(
  channelId: string,
  entities: Entity[],
  userText: string,
  texts: string[],
  mode: 'roundtable' | 'panel',
) {
  insertMessage(channelId, 'user', userText, 'complete');
  const ids = entities.map(
    (e) => insertMessage(channelId, 'assistant', '', 'streaming', DEFAULT_MODEL, e.id).id,
  );

  h.call = 0;
  h.texts = texts;
  h.prompts = [];

  const { streamClaudeRoundtable, streamClaude } = await import('../claude/client.js');

  if (mode === 'roundtable') {
    await streamClaudeRoundtable(
      channelId,
      ids.map((id, i) => ({ assistantMessageId: id, entity: entities[i] })),
    );
  } else {
    for (const [i, id] of ids.entries()) {
      await streamClaude(channelId, id, entities[i]);
    }
  }
  await wait(20);
  return ids;
}

function entries(promptJson: string | undefined) {
  expect(promptJson, 'instrument: no prompt was captured for this turn').toBeDefined();
  const parsed = JSON.parse(promptJson as string) as { role: string; content: unknown }[];
  expect(Array.isArray(parsed), 'instrument: the captured prompt is not an array').toBe(true);
  return { parsed, assistants: parsed.filter((m) => m.role === 'assistant') };
}

describe('unit-607 — the cross-round attribution cure', () => {
  beforeEach(() => {
    h.call = 0;
    h.texts = [];
    h.prompts = [];
  });

  it('P1/P2: E1 round 2 sees ONE assistant turn and it names both speakers', async () => {
    const { channel, entities } = twoEntityChannel('roundtable', 'rt');
    const r1 = await round(channel.id, entities, 'go', ['ONE', 'TWO'], 'roundtable');
    expect(getMessage(r1[0])?.content, 'instrument: E1 round 1 did not land').toBe('ONE');
    expect(getMessage(r1[1])?.content, 'instrument: E2 round 1 did not land').toBe('TWO');

    await round(channel.id, entities, 'again', ['ONE-2', 'TWO-2'], 'roundtable');
    const prompt = h.prompts[0] as string;
    capture.roundtable_e1_round2 = prompt;

    const { parsed, assistants } = entries(prompt);
    // P8 — known positive for P1's absence claim, read before the claim itself.
    capture.roundtable_e1_round2_entry_count = parsed.length;
    capture.roundtable_e1_round2_assistant_count = assistants.length;
    expect(prompt.length, 'P8: empty capture would make P1 green for the wrong reason')
      .toBeGreaterThan(0);
    expect(parsed.length, 'P8: fewer than 3 entries means the round did not build').toBeGreaterThanOrEqual(3);

    // "turn structure unchanged": the cure restores attribution INSIDE the fused turn and
    // is not licensed to un-fuse it — strict alternation is an API requirement (:196–198).
    expect(assistants.length, 'the cure must not change the number of assistant entries').toBe(1);

    const fused = JSON.stringify(assistants[0].content);
    expect(fused, 'both round-1 texts must still be carried').toContain('ONE');
    expect(fused).toContain('TWO');

    // P2 — the cure's claim. RED in run 1 by design; that red is the baseline.
    expect(fused, 'P2: E1 must be named inside the fused turn').toContain('[E1 responded]:');
    expect(fused, 'P2: E2 must be named inside the fused turn').toContain('[E2 responded]:');
  });

  it('P3 (control): the panel prompt is captured for byte-identity against run 1', async () => {
    const { channel, entities } = twoEntityChannel('panel', 'panel');
    await round(channel.id, entities, 'go', ['ONE', 'TWO'], 'panel');
    await round(channel.id, entities, 'again', ['ONE-2', 'TWO-2'], 'panel');

    const prompt = h.prompts[0] as string;
    capture.panel_e1_round2 = prompt;
    const { parsed } = entries(prompt);
    expect(parsed.length, 'instrument: the panel round did not build').toBeGreaterThanOrEqual(3);
    // The identity claim itself is graded by diffing run-1 and run-2 captures, not here:
    // a substring probe on a control cannot see a change it did not think to look for.
  });

  it('P4: within a round, E2 is still told who said what', async () => {
    const { channel, entities } = twoEntityChannel('roundtable', 'rt-within');
    await round(channel.id, entities, 'go', ['ONE', 'TWO'], 'roundtable');

    const e2Prompt = h.prompts[1];
    expect(e2Prompt, 'instrument: E2 never ran in round 1').toBeDefined();
    capture.roundtable_e2_round1 = e2Prompt;
    expect(e2Prompt, 'P4: the :1508 precedent must survive the cure').toContain('[E1 responded]');
  });

  it('P6: a compacted roundtable declares the mixed reading; a compacted panel does not', async () => {
    const rt = twoEntityChannel('roundtable', 'rt-compact');
    const boundary = insertMessage(rt.channel.id, 'user', 'old turn', 'complete');
    updateChannelCompaction(rt.channel.id, {
      summary: 'SUMMARY-TEXT',
      timestamp: new Date().toISOString(),
      beforeMessageId: boundary.id,
    });
    await round(rt.channel.id, rt.entities, 'go', ['ONE', 'TWO'], 'roundtable');
    const rtPrompt = h.prompts[0] as string;
    capture.compaction_roundtable_e1 = rtPrompt;
    const rtFirst = JSON.stringify(entries(rtPrompt).parsed[0]);
    capture.compaction_roundtable_first_entry = rtFirst;
    expect(rtFirst, 'instrument: the summary did not reach the prompt').toContain('SUMMARY-TEXT');

    const pn = twoEntityChannel('panel', 'panel-compact');
    const pBoundary = insertMessage(pn.channel.id, 'user', 'old turn', 'complete');
    updateChannelCompaction(pn.channel.id, {
      summary: 'SUMMARY-TEXT',
      timestamp: new Date().toISOString(),
      beforeMessageId: pBoundary.id,
    });
    await round(pn.channel.id, pn.entities, 'go', ['ONE', 'TWO'], 'panel');
    const pnPrompt = h.prompts[0] as string;
    capture.compaction_panel_e1 = pnPrompt;
    const pnFirst = JSON.stringify(entries(pnPrompt).parsed[0]);
    capture.compaction_panel_first_entry = pnFirst;
    expect(pnFirst, 'instrument: the panel summary did not reach the prompt').toContain('SUMMARY-TEXT');

    // D3 — accept the mixed reading, declare it. RED in run 1 by design.
    expect(rtFirst, 'P6: the roundtable summary must carry the preamble')
      .toContain('Speaker attribution may be incomplete');
    expect(pnFirst, 'P6: the panel summary is single-speaker and must NOT carry it')
      .not.toContain('Speaker attribution may be incomplete');
  });
});
