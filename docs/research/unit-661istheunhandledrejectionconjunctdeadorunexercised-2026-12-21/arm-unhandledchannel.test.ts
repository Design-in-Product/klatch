/**
 * unit-661 — is `expect(escaped).toBeNull()` dead, or merely never exercised positively?
 *
 * Daedalus's 2026-12-21 §3 filed the conjunct as vacuous in all four of
 * `unit659-launch-turn-holds-the-rejection.test.ts`'s uses, with the reason
 * "the `unhandledRejection` channel is non-discriminating under this runner."
 * The finding is an observation; the reason came from a key that returned 0
 * with no known positive. This file is the known positive, plus a direct read
 * of the listener registry inside the worker.
 *
 * Registered in PRE-REGISTRATION.md, committed alone before this file existed.
 * The four `O*` cases ASSERT NOTHING about `escaped` — both outcomes are
 * admissible and asserting either one would manufacture the answer.
 *
 * Deliberately NOT under `packages/server/src/__tests__/`: the server config's
 * include is `src/**-/*.test.ts`, so a file there would move the gate's counts
 * for an instrument that is not a product arm. Driven with the probe-local
 * config beside this file, which reproduces the server config's knobs.
 *
 * Cripples: KLATCH_U661_CRIPPLE = nolistener | noreject | nowait
 */
import { describe, it, expect, afterAll } from 'vitest';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * The cripple switch is read from a sentinel FILE beside this arm, not only
 * from the environment: an env-var-prefixed command is not a permitted
 * invocation in a duty-cycle fire, so an env-only switch would have left the
 * three registered cripples undriven. The env var is still honoured and takes
 * precedence. Added after the uncrippled drive, which read neither — the
 * sentinel file did not exist then, so that drive's figures are unaffected.
 */
const SENTINEL = fileURLToPath(new URL('./CRIPPLE', import.meta.url));
const fromFile = fs.existsSync(SENTINEL) ? fs.readFileSync(SENTINEL, 'utf8').trim() : '';
const CRIPPLE = process.env.KLATCH_U661_CRIPPLE ?? fromFile ?? '';
const NOLISTENER = CRIPPLE === 'nolistener';
const NOREJECT = CRIPPLE === 'noreject';
const NOWAIT = CRIPPLE === 'nowait';

/** Identical to unit-659's own `settle` (its line 109), deliberately. */
const settle = () =>
  NOWAIT ? Promise.resolve() : new Promise((r) => setTimeout(r, 0));
const immediate = () =>
  NOWAIT ? Promise.resolve() : new Promise((r) => setImmediate(r));

type Row = {
  id: string;
  escapedMessage: string | null;
  tagMatched: boolean | null;
  listenerCountBefore: number;
  listenerCountAfter: number;
  listenerPresent: boolean;
};

const rows: Row[] = [];

/**
 * Runs `body` inside the IDENTICAL window unit-659 uses: `process.on`, body,
 * one wait, `process.off` in a `finally`. The wait is passed in so the window
 * shape is the only thing that varies across cases.
 */
async function inWindow(id: string, tag: string, wait: () => Promise<unknown>, body: () => void) {
  let escaped: unknown = null;
  const onRejection = (err: unknown) => { escaped = err; };

  const listenerCountBefore = process.listenerCount('unhandledRejection');
  if (!NOLISTENER) process.on('unhandledRejection', onRejection);
  const listenerCountAfter = process.listenerCount('unhandledRejection');
  const listenerPresent = process.listeners('unhandledRejection').includes(onRejection as never);

  try {
    body();
    await wait();
  } finally {
    if (!NOLISTENER) process.off('unhandledRejection', onRejection);
  }

  const escapedMessage =
    escaped === null || escaped === undefined
      ? null
      : (escaped as Error)?.message ?? String(escaped);

  const row: Row = {
    id,
    escapedMessage,
    tagMatched: escapedMessage === null ? null : escapedMessage.includes(tag),
    listenerCountBefore,
    listenerCountAfter,
    listenerPresent,
  };
  rows.push(row);
  // Printed per case, not only in the final line: if a bare rejection takes the
  // worker down, the capture still shows every case that got that far.
  console.log(
    `U661 CASE ${id} escaped=${escapedMessage === null ? 'null' : JSON.stringify(escapedMessage)}` +
    ` tagMatched=${row.tagMatched} listenerPresent=${listenerPresent}` +
    ` count=${listenerCountBefore}->${listenerCountAfter}`
  );
  return row;
}

describe('unit-661 — can this listener, in this window, report anything at all?', () => {
  it('C1-HANDLED (control) — a rejection with .catch attached must not reach the listener', async () => {
    const row = await inWindow('C1-HANDLED', 'U661_C1', settle, () => {
      const p = Promise.reject(new Error('U661_C1 handled'));
      p.catch(() => { /* handled, deliberately */ });
    });
    // Asserted: if this moves, every O* reading below is cross-talk.
    expect(row.escapedMessage).toBeNull();
  });

  it('C2-NOTHING (control) — a window with no rejection at all must read null', async () => {
    const row = await inWindow('C2-NOTHING', 'U661_C2', settle, () => {
      /* nothing rejects here, deliberately */
    });
    expect(row.escapedMessage).toBeNull();
  });

  it('O1-BARE1 (open, recorded not asserted) — bare Promise.reject, one settle', async () => {
    await inWindow('O1-BARE1', 'U661_O1', settle, () => {
      if (NOREJECT) { void Promise.resolve('U661_O1 noreject'); return; }
      void Promise.reject(new Error('U661_O1 bare one settle'));
    });
  });

  it('O2-BARE2 (open, recorded not asserted) — bare Promise.reject, two settles', async () => {
    await inWindow('O2-BARE2', 'U661_O2', async () => { await settle(); await settle(); }, () => {
      if (NOREJECT) { void Promise.resolve('U661_O2 noreject'); return; }
      void Promise.reject(new Error('U661_O2 bare two settles'));
    });
  });

  it('O3-SEAM (open, recorded not asserted) — async fn invoked without await, the bare-route-call shape', async () => {
    await inWindow('O3-SEAM', 'U661_O3', settle, () => {
      const fn = async () => {
        if (NOREJECT) return 'U661_O3 noreject';
        throw new Error('U661_O3 seam shape');
      };
      void fn();
    });
  });

  it('O4-IMMEDIATE (open, recorded not asserted) — bare Promise.reject, setImmediate', async () => {
    await inWindow('O4-IMMEDIATE', 'U661_O4', immediate, () => {
      if (NOREJECT) { void Promise.resolve('U661_O4 noreject'); return; }
      void Promise.reject(new Error('U661_O4 bare setImmediate'));
    });
  });
});

afterAll(() => {
  const open = rows.filter((r) => r.id.startsWith('O'));
  const controls = rows.filter((r) => r.id.startsWith('C'));
  const nonNullOpen = open.filter((r) => r.escapedMessage !== null);
  const crosstalk = rows.filter((r) => r.tagMatched === false);
  console.log(
    `U661 VERDICT LINE  cripple=${CRIPPLE || 'none'}` +
    ` · cases ${rows.length}/6` +
    ` · controls null ${controls.filter((r) => r.escapedMessage === null).length}/${controls.length}` +
    ` · open non-null ${nonNullOpen.length}/${open.length}` +
    ` [${nonNullOpen.map((r) => r.id).join(',') || 'none'}]` +
    ` · listenerPresent ${rows.filter((r) => r.listenerPresent).length}/${rows.length}` +
    ` · crosstalk ${crosstalk.length}`
  );
});
