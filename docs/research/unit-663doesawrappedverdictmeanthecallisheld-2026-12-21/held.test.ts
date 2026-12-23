/**
 * unit-663 P5 — is a lexically-wrapped-but-never-returned streamer call actually UNHELD?
 *
 * P3/P4 establish only that two gates stay green on the shape. This file is the leg that decides
 * whether that matters: it drives the **real** `launchTurn` (`packages/server/src/claude/launch-turn.ts`,
 * imported, not retyped) with its two db imports mocked, and asks whether `fail` runs.
 *
 * Three cases, registered in `PREREG.md` before this file existed:
 *
 *   P5a  `() => rejecting()`          — the live concise form. CONTROL, known positive:
 *                                       `fail` must run (updateMessage called with 'error'),
 *                                       and no `unhandledRejection` observed.
 *   P5b  `async () => { rejecting() }` — THE CLAIM. Asserts nothing about the outcome; both
 *                                       branches are admissible and asserting either would
 *                                       manufacture the answer.
 *   P5c  `async () => { resolving() }` — CONTROL, known negative: neither `fail` nor an
 *                                       `unhandledRejection`. Separates "the channel reported
 *                                       nothing" from "there was nothing to report".
 *
 * ## Two constructions forced by `unit-661`, not chosen
 *
 * 1. **The rejecting callee is a plain `async` function literal, never a `vi.fn`.** `unit-661` §3
 *    measured `@vitest/spy` attaching `returnValue.then(ok, rejected)` to every promise a mock
 *    returns, so a rejection routed through a `vi.fn` is never classified unhandled and P5b would
 *    read "held" for the spy's reason rather than the claim's. That is the exact defect `unit-661`
 *    found in `unit-659`'s four `escaped` conjuncts.
 * 2. **One `setTimeout(0)` settle is enough.** `unit-661`'s `O1-BARE1` read non-null with a single
 *    settle; its `--cripple=nowait` arm showed that removing the wait is what makes the channel
 *    read null, because `process.off` in the `finally` runs before Node emits.
 *
 * Deliberately NOT under `packages/server/src/__tests__/`: the server config's include is
 * `src/**` + `*.test.ts`, so a file there would move the gate's counts for an instrument that is
 * not a product arm. Driven with `held.vitest.config.ts` beside this file, which reproduces the
 * server config's knobs.
 */
import { describe, it, expect, vi, afterAll } from 'vitest';

/**
 * The row `fail` reads. Status must be `streaming`, because `launchTurn` skips any row that has
 * already told its story — a non-streaming row would make `updateMessage` silent for a reason that
 * has nothing to do with this unit's question.
 */
const row = { id: 'u663-row', content: '', status: 'streaming' };

const updateMessage = vi.fn();
// The `_id` parameter is here for the type program, not for this harness's question: the mock at
// :49 below calls `getMessage(id)` with one argument, so a zero-arity `vi.fn(() => row)` is a
// TS2554 the moment this file is inside a program that checks it (unit-672, 2026-12-23). This is
// the ANCESTOR of that construction -- `held665.test.ts` and `held669.test.ts` each copied it from
// here and each was fixed the same way on 2026-12-22, with the identical spelling, so this is the
// third instance of one defect and not a third defect.
//
// Runtime-inert ON THIS FILE, measured here and not inherited: this harness was re-driven under
// its own `held.vitest.config.ts` after the edit and all three `U663P5 ROW` lines plus the
// `VERDICT LINE` came back byte-identical to the published `captures/P5-held-arm.out`, 3 tests
// passed (`unit-672…/captures/u663-redrive-after-fix.out`). The mechanism is unit-670's -- Vitest
// transpiles through esbuild, which erases annotations without checking them, so an annotation
// cannot reach the runtime these rows grade -- but unit-670's own scope note limits its
// measurement to the annotation in ITS file, so that reading is cited for the mechanism and this
// file's own re-drive is what carries the claim. The published captures still read as they did.
const getMessage = vi.fn((_id: string) => row);

vi.mock('../../../packages/server/src/db/queries.js', () => ({
  getMessage: (id: string) => getMessage(id),
  updateMessage: (...args: unknown[]) => updateMessage(...args),
}));

const { launchTurn } = await import('../../../packages/server/src/claude/launch-turn.js');

/** A plain async literal. NOT a `vi.fn` — see construction 1 in this file's docblock. */
async function rejectingStreamer(): Promise<void> {
  throw new Error('u663 setup region threw');
}
async function resolvingStreamer(): Promise<void> {
  /* resolves */
}

type Row = {
  case: string;
  failRan: boolean;
  updateArgs: string;
  escaped: string | null;
  listenerPresent: boolean;
};

const rows: Row[] = [];

/**
 * The same window shape `unit-659`/`unit-661` use: install the listener, run the body, settle once,
 * remove it in a `finally`. `listenerPresent` is recorded by identity so a case cannot report a
 * clean channel when nothing was listening.
 */
async function inWindow(label: string, body: () => void): Promise<Row> {
  updateMessage.mockClear();
  getMessage.mockClear();
  let escaped: Error | null = null;
  const onRejection = (err: unknown) => {
    escaped = err instanceof Error ? err : new Error(String(err));
  };
  process.on('unhandledRejection', onRejection);
  let present = false;
  try {
    body();
    present = process.listeners('unhandledRejection').includes(onRejection);
    await new Promise((r) => setTimeout(r, 0));
  } finally {
    process.off('unhandledRejection', onRejection);
  }
  const r: Row = {
    case: label,
    failRan: updateMessage.mock.calls.length > 0,
    updateArgs: JSON.stringify(updateMessage.mock.calls[0] ?? null),
    escaped: escaped === null ? null : (escaped as Error).message,
    listenerPresent: present,
  };
  rows.push(r);
  return r;
}

describe('unit-663 P5 — does launchTurn hold a call it lexically encloses?', () => {
  it('P5a CONTROL (known positive): the live concise form is held', async () => {
    const r = await inWindow('P5a-concise', () => {
      launchTurn(row.id, () => rejectingStreamer());
    });
    expect(r.listenerPresent).toBe(true);
    expect(r.failRan).toBe(true);
    expect(updateMessage.mock.calls[0]?.[2]).toBe('error');
    expect(r.escaped).toBeNull();
  });

  it('P5b THE CLAIM: async block body, call not returned — asserts nothing about the outcome', async () => {
    const r = await inWindow('P5b-async-block', () => {
      launchTurn(row.id, async () => {
        rejectingStreamer();
      });
    });
    // Only the instrument is asserted, never the result.
    expect(r.listenerPresent).toBe(true);
  });

  it('P5c CONTROL (known negative): async block body with nothing to reject', async () => {
    const r = await inWindow('P5c-async-resolve', () => {
      launchTurn(row.id, async () => {
        resolvingStreamer();
      });
    });
    expect(r.listenerPresent).toBe(true);
    expect(r.failRan).toBe(false);
    expect(r.escaped).toBeNull();
  });
});

afterAll(() => {
  for (const r of rows) {
    console.log(
      `U663P5 ROW  ${r.case.padEnd(18)} listener=${r.listenerPresent} failRan=${String(r.failRan).padEnd(5)} escaped=${r.escaped ?? 'null'}  update=${r.updateArgs}`
    );
  }
  const by = (c: string) => rows.find((r) => r.case === c);
  const a = by('P5a-concise');
  const b = by('P5b-async-block');
  const c = by('P5c-async-resolve');
  console.log(
    `U663P5 VERDICT LINE  P5a=${a && a.failRan && a.escaped === null ? 'HIT' : 'MISS'}` +
      ` · P5b failRan=${b?.failRan} escaped=${b?.escaped === null ? 'null' : 'NON-NULL'}` +
      ` · P5c=${c && !c.failRan && c.escaped === null ? 'HIT' : 'MISS'}` +
      ` · listeners ${rows.filter((r) => r.listenerPresent).length}/${rows.length}`
  );
});
