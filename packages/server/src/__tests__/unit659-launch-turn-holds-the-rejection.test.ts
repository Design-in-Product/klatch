/**
 * unit-659 — a turn that fails before its own error handling must not take the
 * server with it.
 *
 * **The subject.** `claude/launch-turn.ts`, and the six production call sites
 * now routed through it. Before this, every caller of `streamClaude` /
 * `streamClaudeRoundtable` fired it with no `await` and no `.catch`; a
 * rejection from the setup region — which runs before `streamClaudeCore`'s own
 * `try` and reads the database four times — was an unhandled rejection, and
 * Node's default for one of those is to terminate the process. Theseus measured
 * that end to end in `docs/research/unit-559throwreach-2026-12-02` §5: the
 * route answers 200, the rows are committed `streaming`, then the process exits
 * 1.
 *
 * **Why these arms can see a defect rather than only agree with the cure.**
 * Three of them read the same two channels — the stored row's status and
 * whether the rejection escaped — and the columns are *not* constant across the
 * arms:
 *
 * - a rejecting launch leaves the row `'error'` and the rejection held;
 * - a resolving launch (the known negative) leaves the row exactly as the
 *   streamer left it, so an arm that passed by writing `'error'`
 *   unconditionally fails here;
 * - a row already marked `'complete'` by the streamer stays `'complete'`, so a
 *   cure that clobbers a finished row fails here and nowhere else.
 *
 * Without that second and third arm, blanking the `status !== 'streaming'`
 * guard in the subject would leave every arm green — which is the shape this
 * seat has published a cripple table about and is not going to re-file.
 */

import { describe, it, expect, vi, beforeEach, afterAll } from 'vitest';
import fs from 'fs';
import os from 'os';
import path from 'path';
import './setup.js';
import { createTestApp } from './app.js';
import {
  createChannel,
  createEntity,
  assignEntityToChannel,
  insertMessage,
  getMessage,
  updateMessage,
  getMessages,
} from '../db/queries.js';
import { launchTurn, TURN_FAILED_EXPLANATION } from '../claude/launch-turn.js';
import { DEFAULT_MODEL, ENTITY_COLORS } from '@klatch/shared';

/**
 * Mock state for the streamer, hoisted so the `vi.mock` factory can close over
 * it. `mode` is the regime axis: what the launched turn does.
 */
const streamer = vi.hoisted(() => ({
  mode: 'reject-setup' as 'reject-setup' | 'resolve' | 'complete-then-reject' | 'throw-sync',
  calls: [] as string[],
}));

vi.mock('../claude/client.js', () => ({
  streamClaude: vi.fn(async (_channelId: string, messageId: string) => {
    streamer.calls.push(messageId);
    if (streamer.mode === 'throw-sync') throw new Error('KLATCH_RAW_JSON is set to "sure", which is not recognised');
    if (streamer.mode === 'reject-setup') throw new Error('KLATCH_RAW_JSON is set to "sure", which is not recognised');
    if (streamer.mode === 'complete-then-reject') {
      updateMessage(messageId, 'the answer, already stored', 'complete');
      throw new Error('something after the turn');
    }
  }),
  streamClaudeRoundtable: vi.fn(async (_channelId: string, assistants: { assistantMessageId: string }[]) => {
    for (const a of assistants) streamer.calls.push(a.assistantMessageId);
    if (streamer.mode === 'reject-setup') throw new Error('roundtable setup failed');
  }),
  activeStreams: new Map(),
  abortStream: vi.fn(() => false),
}));

const app = createTestApp();

function post(path: string, body: unknown) {
  return app.request(`/api${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

/**
 * A channel whose roster is **exactly** the entities asked for, in the mode
 * asked for.
 *
 * The roster is passed to `createChannel` rather than assigned afterwards, and
 * that is the difference between a fixture that says what it means and one that
 * does not: with no explicit list, `createChannel` seeds `DEFAULT_ENTITY_ID`
 * (`db/queries.ts:183-184`), so a three-entity round would answer with **four**
 * assistants and the arm's own registered count would be wrong about its
 * population. Found by this arm failing 4-vs-3 on its first drive; fixed in the
 * fixture rather than by relaxing the count, because the count is the claim.
 */
function channelWith(mode: 'panel' | 'roundtable', name: string, entityCount = 1) {
  const ids: string[] = [];
  for (let i = 0; i < entityCount; i++) {
    const entity = createEntity(`${name}-e${i}`, DEFAULT_MODEL, 'be brief', ENTITY_COLORS[i % ENTITY_COLORS.length]);
    ids.push(entity.id);
  }
  return createChannel(name, 'sys', DEFAULT_MODEL, mode, 'chat', ids);
}

/** Let the launched promise settle — `launchTurn` holds it off the call stack. */
const settle = () => new Promise((r) => setTimeout(r, 0));

beforeEach(() => {
  streamer.mode = 'reject-setup';
  streamer.calls = [];
});

// ── The unit itself, away from any route ──────────────────────

describe('launchTurn — the three properties, read directly', () => {
  it('holds a rejecting turn and marks the streaming row error with the error\'s own text', async () => {
    const channel = channelWith('panel', 'lt-direct');
    const row = insertMessage(channel.id, 'assistant', '', 'streaming', DEFAULT_MODEL);

    let escaped: unknown = null;
    const onRejection = (err: unknown) => { escaped = err; };
    process.on('unhandledRejection', onRejection);
    try {
      launchTurn(row.id, async () => { throw new Error('KLATCH_RAW_JSON is set to "sure"'); });
      await settle();
    } finally {
      process.off('unhandledRejection', onRejection);
    }

    // THIS ONE IS EVIDENCE, and it is the only one of the four in this file
    // that is. Measured, not assumed (`unit-662` Row A, 2026-12-21): remove the
    // `launchTurn` wrapper one line above and this assertion is what reddens —
    // `expected Error: KLATCH_RAW_JSON is set to "sure" to be null` at this
    // line. The callee here is a plain `async () => { throw }` literal with no
    // `vi.fn` anywhere in it, so nothing attaches a handler to its promise and
    // the rejection really does reach `process.on('unhandledRejection')`.
    //
    // An earlier comment on this line said the conjunct was vacuous "under this
    // runner". That was wrong — written from one null reading at one *other*
    // site with no known positive for the key — and it is kept named here
    // rather than silently replaced, because the three comments below describe
    // a genuinely different situation and the difference is the point.
    expect(escaped).toBeNull();

    const after = getMessage(row.id);
    expect(after?.status).toBe('error');
    // The switch's own name reaches the row, not a generic sentence.
    expect(after?.content).toContain('KLATCH_RAW_JSON');
  });

  it('KNOWN NEGATIVE — a resolving turn leaves the row exactly as the streamer left it', async () => {
    const channel = channelWith('panel', 'lt-resolve');
    const row = insertMessage(channel.id, 'assistant', '', 'streaming', DEFAULT_MODEL);

    launchTurn(row.id, async () => { /* a turn that simply works */ });
    await settle();

    // Still `streaming`: the real streamer would have written it, and
    // `launchTurn` must not write anything on the success path. An arm that
    // passed the first test by marking unconditionally fails here.
    expect(getMessage(row.id)?.status).toBe('streaming');
    expect(getMessage(row.id)?.content).toBe('');
  });

  it('does not overwrite a row the streamer already finished', async () => {
    const channel = channelWith('panel', 'lt-finished');
    const row = insertMessage(channel.id, 'assistant', '', 'streaming', DEFAULT_MODEL);

    launchTurn(row.id, async () => {
      updateMessage(row.id, 'the answer, already stored', 'complete');
      throw new Error('a late failure, after the row was written');
    });
    await settle();

    const after = getMessage(row.id);
    expect(after?.status).toBe('complete');
    expect(after?.content).toBe('the answer, already stored');
  });

  it('catches a synchronous throw, not only a rejected promise', async () => {
    const channel = channelWith('panel', 'lt-sync');
    const row = insertMessage(channel.id, 'assistant', '', 'streaming', DEFAULT_MODEL);

    // No `async` — this throws on the call itself, before any promise exists.
    expect(() => launchTurn(row.id, (() => { throw new Error('thrown on the call'); }) as () => Promise<unknown>))
      .not.toThrow();
    await settle();

    expect(getMessage(row.id)?.status).toBe('error');
  });

  it('a deleted placeholder is skipped rather than resurrected', async () => {
    const channel = channelWith('panel', 'lt-gone');
    const missingId = 'no-such-message-id';

    launchTurn(missingId, async () => { throw new Error('boom'); });
    await settle();

    expect(getMessage(missingId)).toBeUndefined();
    // And the channel gained nothing.
    expect(getMessages(channel.id).length).toBe(0);
  });

  it('marks every row of a round, because a setup throw strands all of them', async () => {
    const channel = channelWith('roundtable', 'lt-round');
    const a = insertMessage(channel.id, 'assistant', '', 'streaming', DEFAULT_MODEL);
    const b = insertMessage(channel.id, 'assistant', '', 'streaming', DEFAULT_MODEL);

    launchTurn([a.id, b.id], async () => { throw new Error('roundtable setup failed'); });
    await settle();

    expect(getMessage(a.id)?.status).toBe('error');
    expect(getMessage(b.id)?.status).toBe('error');
  });

  it('preserves content a streaming row already had, and only adds the reason to an empty one', async () => {
    // A row can arrive `streaming` *with* content — an import writes exactly
    // that (`import/klatch-import.ts`) — and in an app whose premise is that
    // these conversations are records you keep, a backstop must not destroy the
    // thing it is protecting. This arm exists because the `--cripple=nopreserve`
    // row of the drive reddened nothing without it: the `||` was uncovered.
    const channel = channelWith('panel', 'lt-keep');
    const imported = insertMessage(channel.id, 'assistant', 'an imported half-reply', 'streaming', DEFAULT_MODEL);

    launchTurn(imported.id, async () => { throw new Error('setup threw'); });
    await settle();

    const after = getMessage(imported.id);
    expect(after?.status).toBe('error');
    expect(after?.content).toBe('an imported half-reply');
  });

  it('falls back to the explanation when the error carries no message', async () => {
    const channel = channelWith('panel', 'lt-blank');
    const row = insertMessage(channel.id, 'assistant', '', 'streaming', DEFAULT_MODEL);

    launchTurn(row.id, async () => { throw new Error('   '); });
    await settle();

    expect(getMessage(row.id)?.content).toBe(TURN_FAILED_EXPLANATION);
  });
});

// ── The routes, which is where the hazard actually lived ──────

describe('the production call sites hold the rejection', () => {
  it('POST panel — route still answers 200, and the row is error rather than a hang', async () => {
    const channel = channelWith('panel', 'rt-panel');

    let escaped: unknown = null;
    const onRejection = (err: unknown) => { escaped = err; };
    process.on('unhandledRejection', onRejection);
    let body: any;
    try {
      const res = await post(`/channels/${channel.id}/messages`, { content: 'hello' });
      expect(res.status).toBe(200);
      body = await res.json();
      await settle();
    } finally {
      process.off('unhandledRejection', onRejection);
    }

    // The 200 still arrives first — that part was never the defect. The second
    // half of Theseus's finding is carried by the row status on the line below,
    // NOT by this conjunct: at this site the rejection reaches the window
    // through the `vi.fn` mock above, and `@vitest/spy` attaches
    // `returnValue.then(ok, rejected)` to every promise a mock returns so it
    // can record `settledResult` — a promise with a rejection handler is never
    // classified unhandled. So this stays null even with the route call bare
    // (`unit-662` Row B: wrapper off at `routes/messages.ts:198`, this line
    // passes, the status line below is what reddens). Vacuous *through this
    // mock* — not a property of the runner; see the direct `launchTurn` arm at
    // the top of this file, where the same conjunct does discriminate.
    expect(escaped).toBeNull();
    expect(streamer.calls.length).toBe(1);
    expect(getMessage(body.assistants[0].assistantMessageId)?.status).toBe('error');
  });

  it('POST panel, KNOWN NEGATIVE — a turn that resolves leaves its row streaming', async () => {
    streamer.mode = 'resolve';
    const channel = channelWith('panel', 'rt-panel-ok');

    const res = await post(`/channels/${channel.id}/messages`, { content: 'hello' });
    expect(res.status).toBe(200);
    const body: any = await res.json();
    await settle();

    expect(getMessage(body.assistants[0].assistantMessageId)?.status).toBe('streaming');
  });

  it('POST roundtable — every placeholder in the round is marked, not just the first', async () => {
    const channel = channelWith('roundtable', 'rt-round', 3);

    let escaped: unknown = null;
    const onRejection = (err: unknown) => { escaped = err; };
    process.on('unhandledRejection', onRejection);
    let body: any;
    try {
      const res = await post(`/channels/${channel.id}/messages`, { content: 'hello all' });
      expect(res.status).toBe(200);
      body = await res.json();
      await settle();
    } finally {
      process.off('unhandledRejection', onRejection);
    }

    // Vacuous through the mock, same as the panel arm above — `unit-662` Row C
    // drove `routes/messages.ts:160` bare and this line passed; the status
    // assertion below is what reddened.
    expect(escaped).toBeNull();
    expect(body.assistants.length).toBe(3);
    for (const a of body.assistants) {
      expect(getMessage(a.assistantMessageId)?.status).toBe('error');
    }
  });

  it('POST @mention — the addressed entity\'s row is marked', async () => {
    const channel = createChannel('rt-mention', 'sys', DEFAULT_MODEL, 'panel');
    const entity = createEntity('Mentioned', DEFAULT_MODEL, 'be brief', ENTITY_COLORS[0], 'mentioned');
    assignEntityToChannel(channel.id, entity.id);

    const res = await post(`/channels/${channel.id}/messages`, { content: '@mentioned hello' });
    expect(res.status).toBe(200);
    const body: any = await res.json();
    await settle();

    expect(body.assistants.length).toBe(1);
    expect(getMessage(body.assistants[0].assistantMessageId)?.status).toBe('error');
  });

  it('POST regenerate — the fresh placeholder is marked', async () => {
    const channel = channelWith('panel', 'rt-regen');
    insertMessage(channel.id, 'user', 'q', 'complete');
    insertMessage(channel.id, 'assistant', 'an old answer', 'complete', DEFAULT_MODEL);

    const res = await post(`/channels/${channel.id}/regenerate`, {});
    expect(res.status).toBe(200);
    const body: any = await res.json();
    await settle();

    expect(getMessage(body.assistantMessageId)?.status).toBe('error');
  });

  /**
   * The seventh site, and the one the first twelve arms could not see.
   *
   * `POST /channels/:channelId/regenerate` has **two** branches, and the arm
   * directly above this one reaches the lower of them: `channelWith('panel',
   * 'rt-regen')` takes the panel/directed path at `routes/messages.ts:456`,
   * which was wrapped from the start. The **roundtable** branch, 37 lines above
   * it, called `streamClaudeRoundtable` bare — so `regenerate` was present in
   * the cure's own call-site list while half of it was uncured, which is the
   * version of this gap that survives a reviewer reading the route list.
   *
   * Found by Theseus's `unit-660` (`docs/research/unit-660doesthecurereachallsevencallsites-2026-12-20/`,
   * controls 7/7) by censusing the call sites instead of the cure, and
   * re-verified here by direct read before this arm was written. The lesson is
   * about arms, not about this route: **an arm written against a cure tests the
   * cure where the cure was applied**, so a suite of thirteen can be green on
   * every site the cure reaches and silent on every site it does not. The
   * population a cure's arms must cover is the one the *hazard* defines.
   *
   * This arm was driven **red against the bare call before the wrapper was
   * added** (2026-12-21 09:21 PT), and the captured failure is exactly one
   * line: `AssertionError: expected 'streaming' to be 'error'` at the status
   * assertion below.
   *
   * **`expect(escaped).toBeNull()` did not move here, and the reason is the
   * mock, not the runner.** It was `null` in the uncured drive too — call bare,
   * rejection genuinely unheld, listener installed. My first reading of that
   * was that the `unhandledRejection` channel is non-discriminating under this
   * runner, and **that was wrong in both halves**:
   *
   * - The channel is **live**. Theseus's `unit-661` put four known positives
   *   through the identical window — all four non-null, our listener present in
   *   `process.listeners` 6/6, and under `--cripple=nolistener` the runner
   *   reports four unhandled rejections and exits 1. A zero from a key that has
   *   never once gone non-zero cannot tell a severed channel from a rejection
   *   that was never unhandled, and that is all my drive had.
   * - The swallower is **`@vitest/spy`**: it attaches
   *   `returnValue.then(ok, rejected)` to every promise a `vi.fn` returns so it
   *   can record `settledResult` (`dist/index.js:312-320`), and a promise with a
   *   rejection handler is never classified unhandled. The rejecting callees in
   *   the three route arms are `vi.fn(async …)` mocks.
   *
   * So the conjunct is vacuous at **three** of its four uses here — the two
   * route arms above and the one below — and **live at the fourth**, the direct
   * `launchTurn` arm at the top of the file, whose callee is a plain
   * `async () => { throw }` with no spy in its path. `unit-662` drove all four
   * one cripple at a time: Row A reddens **at the `escaped` line itself**, with
   * the error as the received value; Rows B/C/D pass that line and redden at the
   * row-status line below it. (`unit-662`'s captures name `137`, `263`, `297`
   * and `397` — the line numbers as they stood when it drove, i.e. **before**
   * these corrected comments were written. RESULTS §2 carries the mapping.) The
   * "all four are vacuous" sentence this docblock used to carry was a
   * generalisation from one site that had never been driven at the other three.
   *
   * **What does establish that the rejection is held:** the stored row status.
   * A row that comes back `'error'` carrying the error's own message can only
   * have been written by `fail()`, and `fail()` can only have run by way of the
   * `.catch` — so the row is downstream evidence that the rejection was
   * received, and it is the column that actually moves **at this site and the
   * two route arms above it**.
   *
   * Separately, and not the reason the three route conjuncts are free: the
   * end-to-end fact that an unheld rejection *terminates the process* cannot be
   * measured in a Vitest worker at all. It is measured outside one, in Theseus's
   * `unit-559throwreach-2026-12-02` §5 subprocess drive, which remains the only
   * measurement of it in this project.
   *
   * The three mock-fed conjuncts are kept — they are cheap and would catch a
   * regression that killed the worker — but they are not read as evidence in
   * those three arms. The fourth, in the direct `launchTurn` arm, **is** read as
   * evidence, and its own comment says so.
   */
  it('POST regenerate, roundtable branch — every row in the re-run round is marked', async () => {
    const channel = channelWith('roundtable', 'rt-regen-round', 2);
    insertMessage(channel.id, 'user', 'q', 'complete');
    insertMessage(channel.id, 'assistant', 'old one', 'complete', DEFAULT_MODEL);
    insertMessage(channel.id, 'assistant', 'old two', 'complete', DEFAULT_MODEL);

    let escaped: unknown = null;
    const onRejection = (err: unknown) => { escaped = err; };
    process.on('unhandledRejection', onRejection);
    let body: any;
    try {
      const res = await post(`/channels/${channel.id}/regenerate`, {});
      expect(res.status).toBe(200);
      body = await res.json();
      await settle();
    } finally {
      process.off('unhandledRejection', onRejection);
    }

    expect(escaped).toBeNull();
    expect(body.assistants.length).toBe(2);
    for (const a of body.assistants) {
      expect(getMessage(a.assistantMessageId)?.status).toBe('error');
    }
  });

  /**
   * The known negative for the arm above: the same roundtable regenerate path
   * with a turn that resolves leaves its rows exactly as the streamer left
   * them. Without this, wrapping site 6 in something that marks the round
   * `'error'` unconditionally would pass the arm above and this suite would
   * have agreed with it.
   */
  it('POST regenerate, roundtable branch, resolving — the rows are left alone', async () => {
    streamer.mode = 'resolve';
    const channel = channelWith('roundtable', 'rt-regen-round-ok', 2);
    insertMessage(channel.id, 'user', 'q', 'complete');
    insertMessage(channel.id, 'assistant', 'old one', 'complete', DEFAULT_MODEL);
    insertMessage(channel.id, 'assistant', 'old two', 'complete', DEFAULT_MODEL);

    const res = await post(`/channels/${channel.id}/regenerate`, {});
    expect(res.status).toBe(200);
    const body: any = await res.json();
    await settle();

    expect(body.assistants.length).toBe(2);
    for (const a of body.assistants) {
      expect(getMessage(a.assistantMessageId)?.status).toBe('streaming');
    }
  });
});

// ── The two upload sites: cured from the start, unarmed until now ─────

/**
 * `routes/files.ts:193` and `:205` — the roundtable and panel branches of
 * `POST /channels/:channelId/files`.
 *
 * **Why these were missing.** Theseus's `unit-660` censused the hazard's
 * population rather than the cure's reach and reported three unarmed sites of
 * seven: the bare one (now wrapped, above) and these two, which were wrapped
 * from the start and had no arm. That is not a defect — but "cured, and nobody
 * has ever driven it" and "cured, and an arm holds it" are different states,
 * and the first decays into the second being assumed. The whole lesson of
 * `unit-660` is that the cure's own call-site list is the wrong thing to count,
 * so leaving two members of the real population unarmed would be answering the
 * finding while repeating its shape.
 *
 * **These arms were driven against a crippled subject, not only a cured one.**
 * Both are green at `HEAD`, which on its own says nothing. On 2026-12-21 both
 * `launchTurn` wrappers were removed from `routes/files.ts` and both arms went
 * red, then the file was restored with `git checkout --` — safe, because those
 * wrappers are committed and this unit changed nothing in that file. The
 * uncrippled row and the crippled row both exist, which is what a cripple table
 * needs and what green-only evidence cannot supply.
 *
 * The upload route writes to disk, so `KLATCH_FILES_DIR` (the env var
 * `files/storage.ts:36` reads for exactly this) points at a fresh temp
 * directory that is removed afterwards. Nothing lands in `klatch-files/`.
 */
describe('the two upload call sites hold the rejection too', () => {
  const filesDir = fs.mkdtempSync(path.join(os.tmpdir(), 'klatch-unit659-'));
  const previousFilesDir = process.env.KLATCH_FILES_DIR;

  beforeEach(() => {
    process.env.KLATCH_FILES_DIR = filesDir;
  });

  afterAll(() => {
    if (previousFilesDir === undefined) delete process.env.KLATCH_FILES_DIR;
    else process.env.KLATCH_FILES_DIR = previousFilesDir;
    fs.rmSync(filesDir, { recursive: true, force: true });
  });

  /** A real multipart upload of a tiny text file, the shape the route parses. */
  async function upload(channelId: string) {
    const fd = new FormData();
    fd.append('file', new File(['the attached note'], 'note.txt', { type: 'text/plain' }));
    const built = new Request('http://localhost/x', { method: 'POST', body: fd });
    return app.request(`/api/channels/${channelId}/files`, {
      method: 'POST',
      headers: { 'content-type': built.headers.get('content-type')! },
      body: await built.arrayBuffer(),
    });
  }

  it('POST files, roundtable branch — every row in the round is marked', async () => {
    const channel = channelWith('roundtable', 'lt-files-round', 2);

    const res = await upload(channel.id);
    expect(res.status).toBe(200);
    const body: any = await res.json();
    await settle();

    expect(body.assistants.length).toBe(2);
    for (const a of body.assistants) {
      expect(getMessage(a.assistantMessageId)?.status).toBe('error');
    }
  });

  it('POST files, panel branch — the responding row is marked', async () => {
    const channel = channelWith('panel', 'lt-files-panel');

    const res = await upload(channel.id);
    expect(res.status).toBe(200);
    const body: any = await res.json();
    await settle();

    expect(body.assistants.length).toBe(1);
    expect(getMessage(body.assistants[0].assistantMessageId)?.status).toBe('error');
  });

  /**
   * The known negative for both arms above: a resolving upload turn leaves its
   * row `'streaming'`. Without it, a cure that marked every upload row
   * `'error'` regardless of outcome would pass both arms.
   */
  it('POST files, KNOWN NEGATIVE — a resolving upload turn leaves its row streaming', async () => {
    streamer.mode = 'resolve';
    const channel = channelWith('panel', 'lt-files-ok');

    const res = await upload(channel.id);
    expect(res.status).toBe(200);
    const body: any = await res.json();
    await settle();

    expect(getMessage(body.assistants[0].assistantMessageId)?.status).toBe('streaming');
  });
});
