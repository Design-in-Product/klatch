/**
 * unit-603 — **the roundtable's speaker labels survive one round and no more.**
 *
 * Pre-registration: `docs/research/unit-603roundtableattribution-2026-12-10/PREREG.md`,
 * committed alone at `8925ff02` before this file existed.
 *
 * The 2026-09-29 roundtable artefact (`git show 90c76615^:klatch-artifacts/roundtable.md`,
 * §2.2) reports that "each visual block contains two separate turns — one from each
 * agent — merged together, with only the first speaker's name shown as the label," and
 * routes it to "whoever owns room rendering." Source-read in the same fire as this file
 * says the renderer cannot produce that: `MessageList.tsx` renders one bubble per message
 * row and labels each from its own `entityId`, and it has not changed since 2026-08-13 —
 * *before* the night in question.
 *
 * What this file grades is the surface that CAN: `buildRoundtableHistory`
 * (`claude/client.ts:352`) keeps every entity's rows, maps away `entityId` at `:368`, and
 * then hands the result to `coalesceMessages` (`:200`), which fuses consecutive same-role
 * messages. Every entity's reply is `role: 'assistant'`, so a completed round becomes one
 * unattributed assistant turn in the next round's history.
 *
 * | id | arm | registered expectation |
 * |---|---|---|
 * | P1 | E1's round-2 prompt | exactly ONE assistant entry, carrying BOTH round-1 texts |
 * | P2 | same prompt | ~~`E1`, `E2`, `responded` all ABSENT~~ → **RE-POINTED by unit-607: contains BOTH `[E1 responded]:` and `[E2 responded]:`**. The original assertion characterised the defect and went red against the cure, correctly; see the docblock on that arm for the old text and its captured failure |
 * | P3 | E2's round-1 prompt | CONTAINS `[E1 responded]` — attribution exists WITHIN a round |
 * | P4 | **control**, panel mode | E1's round-2 prompt does NOT contain `TWO` — the fusion is roundtable-specific, not a property of the coalescer |
 * | P5 | **known positive** for P2 | the JSON P2 reads is non-empty and parses to an array of >= 3 entries |
 *
 * `P5` was here because `P2` was an absence claim, and an absence claim over a prompt the
 * harness never captured is green for the wrong reason. After unit-607's re-point `P2` is a
 * presence claim and no longer needs that cover — `P5` is kept anyway, because it is also the
 * only arm that would catch the harness capturing nothing at all, which would make `P1`'s
 * entry-count assertion the sole thing standing between a dead instrument and a green file.
 *
 * SDK-mock shape lifted from `unit572-dead-row-turn.test.ts` (including its error statics,
 * which a 12-04 run proved load-bearing), not retyped from the SDK docs.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import './setup.js';
import {
  createChannel,
  createEntity,
  insertMessage,
  updateChannel,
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

/** Two entities in one channel of the given mode. Names are the labels the arms look for. */
function twoEntityChannel(mode: 'roundtable' | 'panel') {
  const entities: Entity[] = [
    createEntity('E1', DEFAULT_MODEL, 'p1', '#000001'),
    createEntity('E2', DEFAULT_MODEL, 'p2', '#000002'),
  ];
  const channel = createChannel(
    `unit603-${mode}`,
    '',
    undefined,
    mode,
    undefined,
    entities.map((e) => e.id),
  );
  updateChannel(channel.id, { mode });
  return { channel, entities };
}

/**
 * One round: a user message, a placeholder per entity, then the real orchestration.
 * `h.call`/`h.prompts` are reset per round so an arm reads prompts by turn index
 * WITHIN its own round rather than by a running total across rounds — the indexing
 * mistake `unit572`'s `P7` docblock records against itself.
 */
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
    // Panel: N independent turns. Awaited in order so `h.prompts[0]` is E1's, which
    // is the index both panel arms read.
    for (const [i, id] of ids.entries()) {
      await streamClaude(channelId, id, entities[i]);
    }
  }
  await wait(20);
  return ids;
}

/** The assistant entries of a captured prompt, as `{ role, content }` objects. */
function assistantEntries(promptJson: string | undefined) {
  expect(promptJson, 'instrument: no prompt was captured for this turn').toBeDefined();
  const parsed = JSON.parse(promptJson as string) as { role: string; content: unknown }[];
  expect(Array.isArray(parsed), 'instrument: the captured prompt is not an array').toBe(true);
  return { parsed, assistants: parsed.filter((m) => m.role === 'assistant') };
}

describe('unit-603 — roundtable attribution survives one round and no more', () => {
  beforeEach(() => {
    h.call = 0;
    h.texts = [];
    h.prompts = [];
  });

  it('P1: E1 round 2 sees ONE assistant turn carrying both round-1 replies', async () => {
    const { channel, entities } = twoEntityChannel('roundtable');
    const r1 = await round(channel.id, entities, 'go', ['ONE', 'TWO'], 'roundtable');
    expect(getMessage(r1[0])?.content, 'instrument: E1 round 1 did not land').toBe('ONE');
    expect(getMessage(r1[1])?.content, 'instrument: E2 round 1 did not land').toBe('TWO');

    await round(channel.id, entities, 'again', ['ONE-2', 'TWO-2'], 'roundtable');
    const { assistants } = assistantEntries(h.prompts[0]);

    expect(assistants.length, 'two separate turns should be two assistant entries').toBe(1);
    const fused = JSON.stringify(assistants[0].content);
    expect(fused).toContain('ONE');
    expect(fused).toContain('TWO');
  });

  /**
   * **RE-POINTED by unit-607 (2026-12-10 STOP fire), in the same commit as the cure.**
   *
   * This arm was a characterisation assertion: it asserted the DEFECT — that the fused turn
   * carried no speaker label at all. unit-607 cured the defect at the `labelRoundtableTurn`
   * call in `buildRoundtableHistory`, so the old assertion went red, and it was **correct**
   * to go red. The old text, for the record:
   *
   * ```
   * expect(prompt).not.toContain('responded');
   * expect(prompt).not.toContain('E1');
   * expect(prompt).not.toContain('E2');
   * ```
   *
   * The failure, captured before the re-point and committed with unit-607's run-2 artefacts:
   * `AssertionError: expected '[{"role":"user","content":"go"},{"rol…' not to contain
   * 'responded'` at `unit603-…:185:24` — 1 failed / 2394 passed, and **nothing else moved**.
   *
   * It now asserts the cured behaviour with unit-607's own key: BOTH literal labels, not a
   * `/responded/` class, because a loose key is made true by the within-round synthetic
   * message `P3` reads and would be green on the defect.
   */
  it('P2 (re-pointed): that fused turn names BOTH speakers', async () => {
    const { channel, entities } = twoEntityChannel('roundtable');
    await round(channel.id, entities, 'go', ['ONE', 'TWO'], 'roundtable');
    await round(channel.id, entities, 'again', ['ONE-2', 'TWO-2'], 'roundtable');

    const prompt = h.prompts[0] as string;
    expect(prompt).toContain('[E1 responded]:');
    expect(prompt).toContain('[E2 responded]:');
  });

  it('P5 (known positive for P2): the prompt P2 reads is really there', async () => {
    const { channel, entities } = twoEntityChannel('roundtable');
    await round(channel.id, entities, 'go', ['ONE', 'TWO'], 'roundtable');
    await round(channel.id, entities, 'again', ['ONE-2', 'TWO-2'], 'roundtable');

    const { parsed } = assistantEntries(h.prompts[0]);
    expect((h.prompts[0] as string).length).toBeGreaterThan(0);
    expect(parsed.length).toBeGreaterThanOrEqual(3);
  });

  it('P3: within a round, E2 is told who said what', async () => {
    const { channel, entities } = twoEntityChannel('roundtable');
    await round(channel.id, entities, 'go', ['ONE', 'TWO'], 'roundtable');

    const e2Prompt = h.prompts[1];
    expect(e2Prompt, 'instrument: E2 never ran in round 1').toBeDefined();
    expect(e2Prompt).toContain('[E1 responded]');
  });

  it('P4 (control): panel mode does not fuse, so the coalescer is not the defect', async () => {
    const { channel, entities } = twoEntityChannel('panel');
    await round(channel.id, entities, 'go', ['ONE', 'TWO'], 'panel');
    await round(channel.id, entities, 'again', ['ONE-2', 'TWO-2'], 'panel');

    const prompt = h.prompts[0] as string;
    expect(prompt, 'instrument: no panel prompt captured for E1 round 2').toBeDefined();
    expect(prompt).toContain('ONE');
    expect(prompt).not.toContain('TWO');
  });
});
