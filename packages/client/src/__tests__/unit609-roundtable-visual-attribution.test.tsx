/**
 * unit-609 — roundtable §2.2, the VISUAL half: what the real renderer does with rows.
 *
 * PRE-REGISTRATION: `docs/research/unit-609roundtablevisual-2026-12-11/PREREG.md`
 * (committed alone at `5367d2ca`, 09:22:04 PST, before this file existed).
 *
 * Two prior units on §2.2 (`unit-603`, `unit-607`) both read PROMPTS. The artefact's observable
 * is a rendered block — "each visual block merges two turns, one per agent, and shows only the
 * first speaker's label." This file drives the real `MessageList` through `render()`.
 *
 * Why a DOM arm on today's component is evidence about 2026-09-29: `MessageList.tsx`'s
 * last-touching commit is `ec8345b8`, 2026-08-13 — six weeks BEFORE the roundtable night.
 *
 * Arms, registered before this driver was written:
 *   P1  two rows / two resolvable entities      → 2 bubbles, each naming its own entity
 *   P2  two consecutive rows / SAME entity      → still 2 bubbles (no same-speaker merging)
 *   P3  ONE row carrying both turns' text       → 1 bubble, 1 label, both texts inside
 *   P4  two rows / channelEntities EMPTY        → 2 bubbles, BOTH labelled "Claude"
 *   P5  two rows / only the first resolvable    → one real name + one "Claude"
 * (P6 census and P7 git control live in the unit directory's `arm-effect-guard-census.mjs`.)
 *
 * The fixture entities are deliberately NOT named "Claude". `MessageList.test.tsx`'s own
 * `defaultEntity` is, which means every existing assertion of the form
 * `expect(screen.getByText('Claude'))` in that file cannot tell a RESOLVED entity named Claude
 * from the `|| 'Claude'` FALLBACK. That ambiguity is the reason P4 is in this unit.
 *
 * Measurements are written to the unit directory as `capture.json` by the last test in the file,
 * so the published figures are the runner's, not retyped prose.
 */
import { describe, it, expect, afterAll } from 'vitest';
import { render } from '@testing-library/react';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { MessageList } from '../components/MessageList';
import type { Message, Entity } from '@klatch/shared';

const UNIT_DIR = resolve(
  dirname(new URL(import.meta.url).pathname),
  '../../../../docs/research/unit-609roundtablevisual-2026-12-11'
);

/** Measured values, keyed by arm. Written out verbatim; nothing here is typed by hand. */
const capture: Record<string, unknown> = {
  unit: 'unit-609roundtablevisual-2026-12-11',
  driver: 'packages/client/src/__tests__/unit609-roundtable-visual-attribution.test.tsx',
  rendererLastCommitClaimedInPrereg: 'ec8345b8 (2026-08-13) — graded by arm-effect-guard-census.mjs, not here',
  arms: {} as Record<string, unknown>,
};

function makeMessage(overrides: Partial<Message> & { id: string }): Message {
  return {
    channelId: 'ch-1',
    role: 'user',
    content: 'test message',
    status: 'complete',
    createdAt: '2026-03-12T10:00:00Z',
    ...overrides,
  };
}

function makeEntity(id: string, name: string): Entity {
  return {
    id,
    name,
    model: 'claude-opus-4-6',
    systemPrompt: 'You are helpful.',
    color: '#6366f1',
    effort: 'high',
    createdAt: '2026-01-01T00:00:00Z',
  };
}

const AURELIA = makeEntity('ent-aurelia', 'Aurelia');
const BORGES = makeEntity('ent-borges', 'Borges');

const baseProps = {
  getStreamContent: () => '',
  isMessageStreaming: () => false,
  theme: 'light' as const,
};

/**
 * Both counts, every time: the label count AND the structural bubble count.
 *
 * POST-HOC 2 (run-3 → run-4). `labels` was read as each bubble's FIRST `<span>`, and that
 * reader is wrong in exactly one direction: a RESOLVED entity renders `EntityAvatar` (a
 * classed `<span>` holding `name.charAt(0)`, `MessageList.tsx:357–367`) BEFORE the name span,
 * while an UNRESOLVED one renders no avatar at all (`{!isUser && entity && <EntityAvatar/>}`,
 * `:412`). So it returned the avatar initial where attribution worked and the real label where
 * it failed. Run-3's verbatim first-failure text, kept rather than described:
 *
 *   P1  AssertionError: expected [ 'You', 'A', 'B' ] to deeply equal [ 'You', 'Aurelia', 'Borges' ]
 *   P5  AssertionError: expected [ 'You', 'A', 'Claude' ] to deeply equal [ 'You', 'Aurelia', 'Claude' ]
 *
 * The name span is the only `<span>` in the label row with no `class` attribute, so that is what
 * `labels` now reads. `firstSpanReading` keeps run-3's reading alongside it — the two columns
 * differing IS the avatar asymmetry, and it would be invisible if the broken reader were simply
 * deleted. `avatars` is the new column that asymmetry earned.
 */
function measure(container: HTMLElement) {
  const bubbles = Array.from(container.querySelectorAll('div.group'));
  return {
    bubbleCount: bubbles.length,
    labels: bubbles.map((b) => b.querySelector('span:not([class])')?.textContent ?? null),
    firstSpanReading: bubbles.map((b) => b.querySelector('span')?.textContent ?? null),
    avatars: bubbles.map((b) => b.querySelector('span.rounded-full')?.getAttribute('title') ?? null),
  };
}

/** A round of two entities, one row each — the shape `buildRoundtableHistory` fuses server-side. */
const TWO_ROW_ROUND: Message[] = [
  makeMessage({ id: 'm-user', role: 'user', content: 'Both of you, one word each.' }),
  makeMessage({ id: 'm-a', role: 'assistant', content: 'ONE', entityId: AURELIA.id }),
  makeMessage({ id: 'm-b', role: 'assistant', content: 'TWO', entityId: BORGES.id }),
];

describe('unit-609 P1 — the renderer attributes per row (measured, not source-read)', () => {
  it('renders two bubbles, each naming its own entity', () => {
    const { container, getAllByText } = render(
      <MessageList {...baseProps} messages={TWO_ROW_ROUND} channelEntities={[AURELIA, BORGES]} />
    );
    const m = measure(container);
    capture.arms = {
      ...(capture.arms as object),
      P1: { ...m, aureliaHits: getAllByText('Aurelia').length, borgesHits: getAllByText('Borges').length },
    };

    // 3 rows in, 3 bubbles out — the user row is a bubble too.
    expect(m.bubbleCount).toBe(3);
    expect(getAllByText('Aurelia')).toHaveLength(1);
    expect(getAllByText('Borges')).toHaveLength(1);
    expect(m.labels).toEqual(['You', 'Aurelia', 'Borges']);
    // Run-3's reading, kept as a column: the avatar initial stands where the name does.
    expect(m.firstSpanReading).toEqual(['You', 'A', 'B']);
    expect(m.avatars).toEqual([null, 'Aurelia', 'Borges']);
  });
});

describe('unit-609 P2 — nothing merges adjacent rows, including same-speaker rows', () => {
  it('keeps two consecutive SAME-entity assistant rows as two bubbles', () => {
    const messages = [
      makeMessage({ id: 'm-user', role: 'user', content: 'Say two things.' }),
      makeMessage({ id: 'm-a1', role: 'assistant', content: 'FIRST', entityId: AURELIA.id }),
      makeMessage({ id: 'm-a2', role: 'assistant', content: 'SECOND', entityId: AURELIA.id }),
    ];
    const { container, getAllByText, getByText } = render(
      <MessageList {...baseProps} messages={messages} channelEntities={[AURELIA]} />
    );
    const m = measure(container);
    capture.arms = {
      ...(capture.arms as object),
      P2: { ...m, aureliaHits: getAllByText('Aurelia').length },
    };

    expect(m.bubbleCount).toBe(3);
    expect(getAllByText('Aurelia')).toHaveLength(2);
    // Each text in its own node — not concatenated into one.
    expect(getByText('FIRST')).toBeInTheDocument();
    expect(getByText('SECOND')).toBeInTheDocument();
  });
});

describe('unit-609 P3 — one row carrying both turns is the only renderer-reachable §2.2 shape', () => {
  it('renders a both-turns row as ONE bubble under ONE label', () => {
    const messages = [
      makeMessage({ id: 'm-user', role: 'user', content: 'Both of you, one word each.' }),
      makeMessage({ id: 'm-fused', role: 'assistant', content: 'ONE\n\nTWO', entityId: AURELIA.id }),
    ];
    const { container, getAllByText, getByText, queryByText } = render(
      <MessageList {...baseProps} messages={messages} channelEntities={[AURELIA, BORGES]} />
    );
    const m = measure(container);
    capture.arms = {
      ...(capture.arms as object),
      P3: {
        ...m,
        aureliaHits: getAllByText('Aurelia').length,
        borgesPresent: queryByText('Borges') !== null,
      },
    };

    expect(m.bubbleCount).toBe(2);
    expect(getAllByText('Aurelia')).toHaveLength(1);
    expect(getByText('ONE')).toBeInTheDocument();
    expect(getByText('TWO')).toBeInTheDocument();
    // The second speaker is nowhere on the surface.
    expect(queryByText('Borges')).toBeNull();
  });
});

/**
 * POST-HOC (Iris, 2026-12-31): P4 and P5 were registered against the pre-cure
 * fallback (`entity?.name || 'Claude'`, MessageList.tsx:397 at capture time) —
 * the exact defect this unit's ASK 1 (Daedalus, 2026-12-11) asked Iris to make
 * a copy call on. The cure replaced it with `'Unknown Speaker'`, so the two
 * arms below now assert what the cured renderer does, not retyped prose —
 * the measurements are still the runner's, taken after the cure landed
 * rather than before it, same as run-3/run-4's superseded `firstSpanReading`
 * column above.
 */
describe('unit-609 P4 — an unresolved speaker is labelled honestly, not with a name that did not speak', () => {
  it('labels BOTH entities’ rows "Unknown Speaker" when channelEntities is empty', () => {
    const { container, getAllByText, queryByText, queryAllByText } = render(
      <MessageList {...baseProps} messages={TWO_ROW_ROUND} channelEntities={[]} />
    );
    const m = measure(container);
    capture.arms = {
      ...(capture.arms as object),
      P4: {
        ...m,
        claudeHits: queryAllByText('Claude').length,
        unknownSpeakerHits: queryAllByText('Unknown Speaker').length,
        aureliaPresent: queryByText('Aurelia') !== null,
        borgesPresent: queryByText('Borges') !== null,
        anyUnknownAttributionSignal:
          queryAllByText(/unknown/i).length > 0 || queryAllByText(/unattributed/i).length > 0,
      },
    };

    expect(m.bubbleCount).toBe(3);
    // The old wrong-speaker assertion is gone; both rows are honest instead.
    expect(queryAllByText('Claude')).toHaveLength(0);
    expect(getAllByText('Unknown Speaker')).toHaveLength(2);
    expect(m.labels).toEqual(['You', 'Unknown Speaker', 'Unknown Speaker']);
    // No avatar on either: the fallback bubble carries LESS signal, not wrong signal, here.
    expect(m.avatars).toEqual([null, null, null]);
    expect(queryByText('Aurelia')).toBeNull();
    expect(queryByText('Borges')).toBeNull();
    // The surface now does say the attribution is unresolved (both rows match).
    expect(queryAllByText(/unknown/i)).toHaveLength(2);
    expect(queryAllByText(/unattributed/i)).toHaveLength(0);
  });
});

describe('unit-609 P5 — partial resolution is no longer silent', () => {
  it('names the resolvable entity and is honest about the other, with a visible difference in kind', () => {
    const { container, getByText, queryByText } = render(
      <MessageList {...baseProps} messages={TWO_ROW_ROUND} channelEntities={[AURELIA]} />
    );
    const m = measure(container);
    capture.arms = {
      ...(capture.arms as object),
      P5: {
        ...m,
        aureliaPresent: queryByText('Aurelia') !== null,
        borgesPresent: queryByText('Borges') !== null,
        claudePresent: queryByText('Claude') !== null,
        unknownSpeakerPresent: queryByText('Unknown Speaker') !== null,
      },
    };

    expect(m.labels).toEqual(['You', 'Aurelia', 'Unknown Speaker']);
    expect(getByText('Aurelia')).toBeInTheDocument();
    expect(getByText('Unknown Speaker')).toBeInTheDocument();
    expect(queryByText('Borges')).toBeNull();
    expect(queryByText('Claude')).toBeNull();

    /**
     * P5 as REGISTERED said a reader "cannot tell the second bubble's label is a fallback."
     * Post-hoc 2 found a first differentiator before any cure existed: the resolved row
     * carries a coloured avatar whose `title` is the real name; the fallback row carries none.
     * This unit's own cure (see the POST-HOC above P4) adds a second, now in the label text
     * itself — `'Unknown Speaker'` is no longer silent about being a fallback. Both checked.
     */
    expect(m.avatars).toEqual([null, 'Aurelia', null]);
  });
});

afterAll(() => {
  mkdirSync(UNIT_DIR, { recursive: true });
  writeFileSync(resolve(UNIT_DIR, 'capture.json'), JSON.stringify(capture, null, 2) + '\n');
});
