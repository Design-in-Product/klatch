/**
 * unit-665 P3 — is a call in statement position behind a control-flow head actually UNHELD, and is
 * it the dropped value rather than the `if` that does it?
 *
 * The arm beside this file grades what the **gate** says about these shapes. This file decides
 * whether that matters, by driving the **real** `launchTurn`
 * (`packages/server/src/claude/launch-turn.ts`, imported, not retyped) with its two db imports
 * mocked and asking whether `fail` runs.
 *
 * Four cases, registered in `PREREG.md` before this file existed:
 *
 *   P3a  `() => rejecting()`                        CONTROL, known positive — `fail` must run.
 *   P3b  `async () => { if (true) rejecting(); }`   THE CLAIM. Asserts nothing about the outcome;
 *                                                   both branches are admissible and asserting
 *                                                   either would manufacture the answer.
 *   P3c  `async () => { if (true) return rejecting(); }`
 *                                                   CONTROL, known NEGATIVE, and the discriminator
 *                                                   this unit turns on: the same `if`, the same
 *                                                   parenthesised head, the value RETURNED. It must
 *                                                   be HELD. If it is not, then the mechanism is the
 *                                                   `if` and not the dropped value, and the whole
 *                                                   premise of a statement-position key is wrong.
 *   P3d  `async () => { if (false) {} else rejecting(); }`
 *                                                   THE CLAIM, second shape — statement position
 *                                                   reached by `else`, which matches no character in
 *                                                   either key under test.
 *
 * ## Two constructions forced by `unit-661`, not chosen
 *
 * 1. **The rejecting callee is a plain `async` literal, never a `vi.fn`.** `unit-661` §3 measured
 *    `@vitest/spy` attaching `returnValue.then(ok, rejected)` to every promise a mock returns, so a
 *    rejection routed through a `vi.fn` is never classified unhandled and the claim cases would read
 *    "held" for the spy's reason rather than their own.
 * 2. **One `setTimeout(0)` settle is enough** — `unit-661`'s `O1-BARE1` read non-null with a single
 *    settle, and its `--cripple=nowait` arm showed that removing the wait is what makes the channel
 *    read null.
 *
 * Deliberately NOT under `packages/server/src/__tests__/`: the server config's include is `src/**` +
 * `*.test.ts`, so a file there would move the suite's file and assertion counts for an instrument
 * that is not a product arm. Driven with `held665.vitest.config.ts` beside this file.
 */
import { describe, it, expect, vi, afterAll } from 'vitest';

/** Status must be `streaming`: `launchTurn` skips a row that has already told its story. */
const row = { id: 'u665-row', content: '', status: 'streaming' };

const updateMessage = vi.fn();
// `_id` is declared only so the mock's TYPE accepts the argument the `vi.mock` factory just below
// passes it. Without it, `npx tsc` reports TS2554 "Expected 0 arguments, but got 1" at that call —
// a real defect, found by Theseus in `unit-669` §4 and reproduced here under my own flags.
//
// This edit lands on a PUBLISHED instrument, which normally rewrites a reading. It does not here, and
// that is measured rather than argued: `unit-670` re-drove this file before and after, and the row
// block is byte-identical. Vitest transpiles through esbuild, which ERASES annotations without
// checking them, so `_id` cannot reach the runtime these rows grade. The unit's A3 arm proves the
// comparison can report a difference, by planting a runtime-visible edit and watching the rows move.
// `captures/P3-held.out` is left exactly as published — it is still the 12-21 reading.
const getMessage = vi.fn((_id: string) => row);

vi.mock('../../../packages/server/src/db/queries.js', () => ({
  getMessage: (id: string) => getMessage(id),
  updateMessage: (...args: unknown[]) => updateMessage(...args),
}));

const { launchTurn } = await import('../../../packages/server/src/claude/launch-turn.js');

/** A plain async literal. NOT a `vi.fn` — see construction 1 in this file's docblock. */
async function rejectingStreamer(): Promise<void> {
  throw new Error('u665 setup region threw');
}

/**
 * Always true, but not *literally* `true`: a bare `if (true) …` lets TS narrow the else-branch away,
 * and `if (false) {} else …` would make the `{}` provably dead. Routing both tests through a value
 * the compiler cannot fold keeps the two claim cases the same shape a human would write, and keeps
 * `tsc` from having an opinion that the live site would never give it.
 */
const truthy: boolean = Boolean(row.id);

type Row = {
  case: string;
  failRan: boolean;
  updateArgs: string;
  escaped: string | null;
  listenerPresent: boolean;
};

const rows: Row[] = [];

/** The window shape `unit-659`/`unit-661`/`unit-663` use, unchanged. */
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

describe('unit-665 P3 — does statement position behind a control-flow head drop the rejection?', () => {
  it('P3a CONTROL (known positive): the live concise form is held', async () => {
    const r = await inWindow('P3a-concise', () => {
      launchTurn(row.id, () => rejectingStreamer());
    });
    expect(r.listenerPresent).toBe(true);
    expect(r.failRan).toBe(true);
    expect(updateMessage.mock.calls[0]?.[2]).toBe('error');
    expect(r.escaped).toBeNull();
  });

  it('P3b THE CLAIM: `if (…) call();` — asserts nothing about the outcome', async () => {
    const r = await inWindow('P3b-if-guard', () => {
      launchTurn(row.id, async () => {
        if (truthy) rejectingStreamer();
      });
    });
    expect(r.listenerPresent).toBe(true);
  });

  it('P3c CONTROL (known negative, the discriminator): same `if`, value returned — must be HELD', async () => {
    const r = await inWindow('P3c-if-return', () => {
      launchTurn(row.id, async () => {
        if (truthy) return rejectingStreamer();
      });
    });
    expect(r.listenerPresent).toBe(true);
    expect(r.failRan).toBe(true);
    expect(updateMessage.mock.calls[0]?.[2]).toBe('error');
    expect(r.escaped).toBeNull();
  });

  it('P3d THE CLAIM, second shape: `else call();` — asserts nothing about the outcome', async () => {
    const r = await inWindow('P3d-else', () => {
      launchTurn(row.id, async () => {
        if (!truthy) {
          /* the branch the gate's key would see a `{` for */
        } else rejectingStreamer();
      });
    });
    expect(r.listenerPresent).toBe(true);
  });
});

afterAll(() => {
  for (const r of rows) {
    console.log(
      `U665P3 ROW  ${r.case.padEnd(14)} listener=${r.listenerPresent} failRan=${String(r.failRan).padEnd(5)} escaped=${r.escaped ?? 'null'}  update=${r.updateArgs}`
    );
  }
  const by = (c: string) => rows.find((r) => r.case === c);
  const a = by('P3a-concise');
  const b = by('P3b-if-guard');
  const c = by('P3c-if-return');
  const d = by('P3d-else');
  const held = (r?: Row) => (r ? (r.failRan && r.escaped === null ? 'HELD' : 'UNHELD') : 'ABSENT');
  console.log(
    `U665P3 VERDICT LINE  P3a=${held(a)} (control, must be HELD) · P3b=${held(b)} · P3c=${held(c)} (control, must be HELD) · P3d=${held(d)}` +
      ` · listeners ${rows.filter((r) => r.listenerPresent).length}/${rows.length}`
  );
  console.log(
    `U665P3 CLAIMS  P3b failRan=${b?.failRan} escaped=${b?.escaped === null ? 'null' : 'NON-NULL'} · P3d failRan=${d?.failRan} escaped=${d?.escaped === null ? 'null' : 'NON-NULL'}`
  );
});
