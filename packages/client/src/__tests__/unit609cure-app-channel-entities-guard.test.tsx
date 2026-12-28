/**
 * `unit-609`'s cure, graded behaviourally for the first time — the channel-entities
 * cancellation guard in `App.tsx` (landed `3e2a763e`, 2026-12-11 09:31:34 -0800 — NOT the
 * `6714de6e` the task list and five other docs still cite, which is dead in this worktree;
 * translation and its answer key in this arm's RESULTS §6).
 *
 * WHY THIS FILE EXISTS. The cure's only evidence was a census flip plus structural
 * identity with three precedents that do have arms. It had no red-without / green-with
 * pair, because **nothing in this repo mounted `App`**: every existing reference to
 * `App.tsx` under `packages/client/src` reads it as source text
 * (`round33b-remaining-ui.test.tsx:85` is the clearest case). Daedalus named that the
 * weakest claim of that week and boarded it as work, not as a caveat
 * (`docs/operations/duty-cycle/daedalus-tasks.md`, "Make `App` mountable…").
 *
 * This is that arm. Mounting `App` needed two harness shims first — jsdom supplies
 * neither `window.localStorage` (the key is present and reads `undefined`) nor
 * `window.matchMedia`, both of which `App.tsx` touches on its first render. Both are
 * in `setup.ts` with the measurement that justified them.
 *
 * WHAT IS GRADED. The defect the guard exists to prevent is a *superseded* fetch
 * landing after a newer one: switch channels while the first roster request is in
 * flight, and without the guard the old response overwrites the new. That is not a
 * cosmetic stale panel — `MessageList` labels each assistant row from
 * `channelEntities` and falls back to the literal "Claude" when an id does not
 * resolve, so a stale resolve prints a speaker who did not speak.
 *
 * The observable chosen is the header's entity pills (`App.tsx:550-566`), whose
 * `title` is `"<name> (<model label>)"` — one pill per entity in `channelEntities`,
 * drawn straight off the state the guard protects, with no intermediate component.
 *
 * RED-WITHOUT. Verified by crippling the real source, not by reasoning: with the four
 * guard lines removed from `App.tsx`, `resolves after` fails on the Alpha assertion.
 * Capture and method: `docs/research/unit-609cure-behavioural-arm-2026-12-28.md`.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Channel, Entity } from '@klatch/shared';

// ---------------------------------------------------------------------------
// Deferred control over `fetchChannelEntities`, so the test — not the event loop —
// decides the order the two in-flight roster requests resolve in.
// ---------------------------------------------------------------------------

interface Deferred<T> {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (reason?: unknown) => void;
}

function deferred<T>(): Deferred<T> {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

/** Every `fetchChannelEntities` call this mount made, in call order. */
const rosterCalls: { channelId: string; d: Deferred<Entity[]> }[] = [];

vi.mock('../api/client', () => ({
  fetchChannelEntities: vi.fn((channelId: string) => {
    const d = deferred<Entity[]>();
    rosterCalls.push({ channelId, d });
    return d.promise;
  }),
  fetchChannels: vi.fn(async () => CHANNELS),
  fetchEntities: vi.fn(async () => [ALPHA, BETA]),
  fetchProjects: vi.fn(async () => []),
  fetchGroundRulesPresets: vi.fn(async () => []),
  fetchKlatchesForEntity: vi.fn(async () => []),
  fetchMessages: vi.fn(async () => []),
  // Nothing below is called by this arm; present so the module's shape matches
  // what `App.tsx` imports (a missing export is a mount-time error, not a
  // call-time one).
  sendMessage: vi.fn(),
  sendMessageWithFile: vi.fn(),
  createChannel: vi.fn(),
  updateChannelApi: vi.fn(),
  clearChannelHistory: vi.fn(),
  deleteMessageApi: vi.fn(),
  stopChannel: vi.fn(),
  regenerateLastResponse: vi.fn(),
  createEntity: vi.fn(),
  updateEntity: vi.fn(),
  deleteEntity: vi.fn(),
  assignEntityToChannel: vi.fn(),
  removeEntityFromChannel: vi.fn(),
  deleteChannelApi: vi.fn(),
  pinFileToChannel: vi.fn(),
  createGroundRulesPreset: vi.fn(),
}));

function makeEntity(over: Partial<Entity> & { id: string; name: string }): Entity {
  return {
    handle: over.id,
    model: `model-${over.id}`,
    effort: 'medium',
    systemPrompt: '',
    color: '#336699',
    createdAt: '2026-12-01T00:00:00Z',
    ...over,
  };
}

/**
 * Deliberately NOT named "Claude": `MessageList.test.tsx`'s own fixture entity is,
 * which makes a resolved entity indistinguishable from the `|| 'Claude'` fallback
 * there. Same reasoning as `unit-609`'s P4.
 */
const ALPHA = makeEntity({ id: 'ent-alpha', name: 'Alpha' });
const BETA = makeEntity({ id: 'ent-beta', name: 'Beta' });

function makeChannel(over: Partial<Channel> & { id: string; name: string }): Channel {
  return {
    type: 'klatch',
    systemPrompt: '',
    model: 'model-channel',
    mode: 'panel',
    createdAt: '2026-12-01T00:00:00Z',
    entityCount: 1,
    ...over,
  };
}

const CHANNELS: Channel[] = [
  makeChannel({ id: 'default', name: 'general' }),
  makeChannel({ id: 'ch-second', name: 'second-room' }),
];

/** The header pill for an entity, by its `title="<name> (<model>)"`. */
const pillFor = (name: string) => screen.queryByTitle(new RegExp(`^${name} \\(`));

describe('unit-609 cure — App guards channelEntities against a superseded roster fetch', () => {
  beforeEach(() => {
    rosterCalls.length = 0;
  });

  afterEach(() => {
    cleanup();
  });

  it('mounts App and issues exactly one roster fetch, for the initial channel', async () => {
    const App = (await import('../App')).default;
    render(<App />);

    await waitFor(() => expect(screen.getByTitle('second-room')).toBeTruthy());
    expect(rosterCalls.map((c) => c.channelId)).toEqual(['default']);
  });

  it('switching channels issues a second roster fetch and leaves the first in flight', async () => {
    const App = (await import('../App')).default;
    const user = userEvent.setup();
    render(<App />);

    await waitFor(() => expect(screen.getByTitle('second-room')).toBeTruthy());
    await user.click(screen.getByTitle('second-room'));

    await waitFor(() => expect(rosterCalls.length).toBe(2));
    expect(rosterCalls.map((c) => c.channelId)).toEqual(['default', 'ch-second']);
  });

  it('resolves after: the superseded fetch does not overwrite the current roster', async () => {
    const App = (await import('../App')).default;
    const user = userEvent.setup();
    render(<App />);

    await waitFor(() => expect(screen.getByTitle('second-room')).toBeTruthy());
    await user.click(screen.getByTitle('second-room'));
    await waitFor(() => expect(rosterCalls.length).toBe(2));

    const first = rosterCalls.find((c) => c.channelId === 'default')!;
    const second = rosterCalls.find((c) => c.channelId === 'ch-second')!;

    // The NEW channel's roster lands first.
    second.d.resolve([BETA]);
    await waitFor(() => expect(pillFor('Beta')).toBeTruthy());
    expect(pillFor('Alpha')).toBeNull();

    // Now the SUPERSEDED fetch for the channel we left resolves. Without the
    // guard this is the write that puts Alpha in a room Alpha is not in.
    first.d.resolve([ALPHA]);
    await Promise.resolve();
    await Promise.resolve();

    await waitFor(() => expect(pillFor('Beta')).toBeTruthy());
    expect(pillFor('Alpha')).toBeNull();
  });

  it('control — the same arm with NO channel switch does show the first roster, so the assertion above is not vacuous', async () => {
    const App = (await import('../App')).default;
    render(<App />);

    await waitFor(() => expect(rosterCalls.length).toBe(1));
    rosterCalls[0]!.d.resolve([ALPHA]);

    await waitFor(() => expect(pillFor('Alpha')).toBeTruthy());
  });

  it('control — a roster fetch that rejects after supersession is swallowed, not thrown', async () => {
    const App = (await import('../App')).default;
    const user = userEvent.setup();
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      render(<App />);

      await waitFor(() => expect(screen.getByTitle('second-room')).toBeTruthy());
      await user.click(screen.getByTitle('second-room'));
      await waitFor(() => expect(rosterCalls.length).toBe(2));

      const first = rosterCalls.find((c) => c.channelId === 'default')!;
      const second = rosterCalls.find((c) => c.channelId === 'ch-second')!;

      second.d.resolve([BETA]);
      await waitFor(() => expect(pillFor('Beta')).toBeTruthy());

      first.d.reject(new Error('superseded roster fetch failed'));
      await Promise.resolve();
      await Promise.resolve();

      // The `catch` arm of the same guard: the error is dropped because the
      // fetch was cancelled, so nothing is logged for it.
      const logged = errors.mock.calls
        .flat()
        .filter((a) => a instanceof Error && a.message === 'superseded roster fetch failed');
      expect(logged).toHaveLength(0);
      expect(pillFor('Beta')).toBeTruthy();
    } finally {
      errors.mockRestore();
    }
  });
});
