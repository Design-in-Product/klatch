/**
 * unit-661 POST-HOC — is the swallower the runner, or the `vi.fn()` spy?
 *
 * **Post-hoc, and labelled as such: this is NOT one of the six registered cases
 * and its reading is not folded into the registered figures.** The registered
 * drive already answered the registered question (channel live, 4/4 open cases
 * non-null). This file names the remaining mechanism.
 *
 * After the registered drive came back live, `node_modules/@vitest/spy/dist/index.js:312-320`
 * was read directly: every promise a `vi.fn()` returns gets
 * `returnValue.then(settledValue => …, rejectedValue => …)` attached, so the
 * spy can record `settledResult`. A rejection handler attached is exactly what
 * stops Node classifying a promise as unhandled. unit-659's rejecting callees
 * — `streamClaude` and `streamClaudeRoundtable` — are `vi.fn(async …)` mocks.
 *
 * Reading source is not measuring it. **Prediction, written before this file
 * was first run:**
 *
 * - `S1-SPY`   — `vi.fn(async () => { throw })` invoked bare → `escaped` **null**
 * - `S2-PLAIN` — the identical implementation, NOT wrapped in `vi.fn` → `escaped` **non-null**
 *
 * One variable differs between them: the spy wrapper. If both read the same,
 * the spy is not the mechanism and the source read above is not the
 * explanation.
 */
import { describe, it, expect, vi, afterAll } from 'vitest';

const settle = () => new Promise((r) => setTimeout(r, 0));

const rows: { id: string; escapedMessage: string | null }[] = [];

async function inWindow(id: string, body: () => void) {
  let escaped: unknown = null;
  const onRejection = (err: unknown) => { escaped = err; };
  process.on('unhandledRejection', onRejection);
  try {
    body();
    await settle();
  } finally {
    process.off('unhandledRejection', onRejection);
  }
  const escapedMessage =
    escaped === null || escaped === undefined ? null : (escaped as Error)?.message ?? String(escaped);
  rows.push({ id, escapedMessage });
  console.log(`U661P CASE ${id} escaped=${escapedMessage === null ? 'null' : JSON.stringify(escapedMessage)}`);
  return escapedMessage;
}

describe('unit-661 post-hoc — the spy wrapper is the only variable', () => {
  it('S1-SPY — a vi.fn() async mock that throws, invoked bare', async () => {
    const mocked = vi.fn(async () => { throw new Error('U661P_S1 spy wrapped'); });
    await inWindow('S1-SPY', () => { void mocked(); });
  });

  it('S2-PLAIN — the same implementation with no vi.fn wrapper, invoked bare', async () => {
    const plain = async () => { throw new Error('U661P_S2 not wrapped'); };
    await inWindow('S2-PLAIN', () => { void plain(); });
  });
});

afterAll(() => {
  const s1 = rows.find((r) => r.id === 'S1-SPY')?.escapedMessage ?? null;
  const s2 = rows.find((r) => r.id === 'S2-PLAIN')?.escapedMessage ?? null;
  const differential = (s1 === null) !== (s2 === null);
  console.log(
    `U661P VERDICT LINE  S1-SPY=${s1 === null ? 'null' : 'non-null'}` +
    ` · S2-PLAIN=${s2 === null ? 'null' : 'non-null'}` +
    ` · differential=${differential}` +
    ` · prediction=${s1 === null && s2 !== null ? 'HIT' : 'MISS'}`
  );
});

/** Unused in the arms; kept so an `expect` import is not dead. */
export const _ = expect;
