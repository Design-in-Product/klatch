/**
 * unit-669 — are `do…while` and `lbl:` actually unheld, or only predicted unheld?
 *
 * `unit-665` §5's nine-row table has two rows reading "unheld — **gate only, not driven in the
 * harness**": `do call(…); while (…)` and `lbl: call(…)`. `unit-666` §6 repeats them as not-claimed.
 * `unit-668` §4 grades both under an AST predicate and calls them discarded — which is a reading of
 * the tree, never of the runtime, as its own author says in his 12-22 13:48 memo §6.
 *
 * This file drives the **runtime** and reads nothing else. It does not run the gate, does not read
 * the gate's source, and does not run `unit-668`'s AST reader. A leg that conjoined a gate reading
 * with a runtime claim could not say which half reddened — the same separation `unit-665` drew
 * between its `arm.mjs` and its `held665.test.ts`.
 *
 * `held665.test.ts` is a published frozen reading and is NOT edited. This is a new file beside it;
 * its four cells are replicated here (C1/C2/C3 by construction, C3 as the load-bearing control) so
 * that the two files can be compared without either being touched.
 *
 * ## Seven cells, registered in `PREREG.md` before this file existed
 *
 *   C1-concise          `() => rejecting()`                                    control, known HELD
 *   C2-if-return        `async () => { if (t) return rejecting(); }`           control, known HELD
 *   C3-if-guard         `async () => { if (t) rejecting(); }`                  REPLICATION, known UNHELD
 *   C4-dowhile          `async () => { do rejecting(); while (!t); }`          THE CLAIM 1
 *   C5-label            `async () => { u669lbl: rejecting(); }`                THE CLAIM 2
 *   C6-dowhile-return   `async () => { do { return rejecting(); } while (!t); }` discriminator for C4
 *   C7-label-return     `async () => { u669lbl2: { return rejecting(); } }`    discriminator for C7
 *
 * **C3 is the only cell that grades this instrument in the UNHELD direction.** C1 and C2 establish
 * only that it can see HELD; a harness that reported UNHELD for everything would pass both of them
 * and then "confirm" C4 and C5 for its own broken reason. C3's answer is already published
 * (`unit-665` `captures/P3-held.out:32`, `P3b failRan=false escaped=non-null`), so a disagreement
 * there invalidates this unit rather than producing a finding.
 *
 * **C6 and C7 are per-shape, not one shared control.** C2 stops the unit from blaming `if`. It does
 * not stop it from blaming `do` or the label *as constructs* — a world in which `do…while` dropped
 * rejections by itself would produce exactly the C4 result the mechanism predicts, for the wrong
 * reason. C6/C7 are the same construct with the value RETURNED: if they are HELD the construct is
 * innocent and the dropped value is the mechanism.
 *
 * ## Two constructions forced by `unit-661`, carried unchanged from `held665.test.ts`
 *
 * 1. **The rejecting callee is a plain `async` literal, never a `vi.fn`.** `unit-661` §3 measured
 *    `@vitest/spy` attaching `returnValue.then(ok, rejected)` to every promise a mock returns, so a
 *    rejection routed through a `vi.fn` is never classified unhandled and every claim cell would
 *    read "held" for the spy's reason rather than its own.
 * 2. **One `setTimeout(0)` settle is enough** — `unit-661`'s `O1-BARE1` read non-null with a single
 *    settle, and its `--cripple=nowait` arm showed that removing the wait is what makes the channel
 *    read null.
 *
 * Deliberately NOT under `packages/server/src/__tests__/`: the server config's include is `src/**` +
 * `*.test.ts`, so a file there would move the suite's file and assertion counts for an instrument
 * that is not a product arm. Driven with `held669.vitest.config.ts` beside this file.
 */
import { describe, it, expect, afterAll, vi } from 'vitest';

/** Status must be `streaming`: `launchTurn` skips a row that has already told its story. */
const row = { id: 'u669-row', content: '', status: 'streaming' };

const updateMessage = vi.fn();
/**
 * The parameter is declared even though nothing reads it.
 *
 * `held665.test.ts:48` writes this as `vi.fn(() => row)` and is then called with an id one line
 * later, which is `TS2554: Expected 0 arguments, but got 1` — measured this fire under the flags in
 * `captures/tsc-harness.out`, and reproduced against the published 665 harness itself in
 * `captures/tsc-held665-same-flags.out`. The construction was copied into this file and the error
 * came with it. Neither harness is inside `packages/server/tsconfig.json`'s `include: ["src"]`, so
 * `npm run typecheck` has never read either one, which is why a published instrument in this family
 * carries a type error nobody has seen.
 *
 * Fixed here rather than there: `held665.test.ts` is a published frozen reading, and editing it
 * would rewrite a measurement. Reported to its author instead.
 */
const getMessage = vi.fn((_id: string) => row);

vi.mock('../../../packages/server/src/db/queries.js', () => ({
  getMessage: (id: string) => getMessage(id),
  updateMessage: (...args: unknown[]) => updateMessage(...args),
}));

const { launchTurn } = await import('../../../packages/server/src/claude/launch-turn.js');

/** A plain async literal. NOT a `vi.fn` — see construction 1 in this file's docblock. */
async function rejectingStreamer(): Promise<void> {
  throw new Error('u669 setup region threw');
}

/**
 * Always true, but not *literally* `true`, carried from `held665.test.ts` for its stated reason: a
 * bare `if (true) …` lets TS narrow the else-branch away and `while (!true)` lets it fold the loop,
 * either of which changes the shape under test into one a human would never write.
 */
const t: boolean = Boolean(row.id);

type Row = {
  case: string;
  failRan: boolean;
  updateArgs: string;
  escaped: string | null;
  listenerPresent: boolean;
};

const rows: Row[] = [];

/** The window shape `unit-659`/`unit-661`/`unit-663`/`unit-665` use, unchanged. */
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

/**
 * PREREG P7 — count-and-refuse, not `find`.
 *
 * `docs/operations/arm-locator-conventions-theseus-2026-12-21.md` T1, and the reason it is a
 * convention rather than a preference: `unit-667` measured **536 of 699** earlier arm files carrying
 * at least one positional locator with no count guard — 76.7%, where the count-and-refuse form
 * appears at 16 of 2278 sites. A `rows.find(r => r.case === c)` here would silently return the first
 * of two rows if a cell were ever driven twice, and a missing cell would read `undefined` and be
 * reported by the `held()` helper as `ABSENT` — a word that looks like a measurement.
 */
function cell(name: string): Row {
  const hits = rows.filter((r) => r.case === name);
  if (hits.length !== 1) {
    throw new Error(`u669 REFUSE: cell ${name} resolved ${hits.length} rows, expected exactly 1`);
  }
  return hits[0];
}

describe('unit-669 — do `do…while` and `lbl:` drop the rejection at runtime, or only on paper?', () => {
  it('C1 CONTROL (known HELD): the live concise form', async () => {
    const r = await inWindow('C1-concise', () => {
      launchTurn(row.id, () => rejectingStreamer());
    });
    expect(r.listenerPresent).toBe(true);
    expect(r.failRan).toBe(true);
    expect(updateMessage.mock.calls[0]?.[2]).toBe('error');
    expect(r.escaped).toBeNull();
  });

  it('C2 CONTROL (known HELD): same `if`, value returned', async () => {
    const r = await inWindow('C2-if-return', () => {
      launchTurn(row.id, async () => {
        if (t) return rejectingStreamer();
      });
    });
    expect(r.listenerPresent).toBe(true);
    expect(r.failRan).toBe(true);
    expect(updateMessage.mock.calls[0]?.[2]).toBe('error');
    expect(r.escaped).toBeNull();
  });

  it('C3 REPLICATION (known UNHELD — the only control in the unheld direction): `if (t) call();`', async () => {
    const r = await inWindow('C3-if-guard', () => {
      launchTurn(row.id, async () => {
        if (t) rejectingStreamer();
      });
    });
    expect(r.listenerPresent).toBe(true);
    // Asserted, unlike unit-665's P3b, because here it is a REPLICATION of a published row rather
    // than the open question: unit-665 `P3b=UNHELD`, `failRan=false`, `escaped` non-null.
    expect(r.failRan).toBe(false);
    expect(r.escaped).not.toBeNull();
  });

  it('C4 THE CLAIM 1: `do call(); while (…)` — asserts nothing about the outcome', async () => {
    const r = await inWindow('C4-dowhile', () => {
      launchTurn(row.id, async () => {
        do rejectingStreamer();
        while (!t);
      });
    });
    // Both outcomes are admissible and asserting either would manufacture the answer. Only the
    // instrument-liveness property is asserted here.
    expect(r.listenerPresent).toBe(true);
  });

  it('C5 THE CLAIM 2: `lbl: call();` — asserts nothing about the outcome', async () => {
    const r = await inWindow('C5-label', () => {
      launchTurn(row.id, async () => {
        u669lbl: rejectingStreamer();
      });
    });
    expect(r.listenerPresent).toBe(true);
  });

  it('C6 DISCRIMINATOR for C4: same `do…while`, value returned — must be HELD', async () => {
    const r = await inWindow('C6-dowhile-return', () => {
      launchTurn(row.id, async () => {
        do {
          return rejectingStreamer();
        } while (!t);
      });
    });
    expect(r.listenerPresent).toBe(true);
    expect(r.failRan).toBe(true);
    expect(updateMessage.mock.calls[0]?.[2]).toBe('error');
    expect(r.escaped).toBeNull();
  });

  it('C7 DISCRIMINATOR for C5: same label, value returned — must be HELD', async () => {
    const r = await inWindow('C7-label-return', () => {
      launchTurn(row.id, async () => {
        u669lbl2: {
          return rejectingStreamer();
        }
      });
    });
    expect(r.listenerPresent).toBe(true);
    expect(r.failRan).toBe(true);
    expect(updateMessage.mock.calls[0]?.[2]).toBe('error');
    expect(r.escaped).toBeNull();
  });
});

afterAll(() => {
  /** PREREG P8 — every row printed with its OWN values; no aggregate stands in for a cell. */
  for (const r of rows) {
    console.log(
      `U669 ROW  ${r.case.padEnd(18)} listener=${r.listenerPresent} failRan=${String(r.failRan).padEnd(5)} escaped=${r.escaped ?? 'null'}  update=${r.updateArgs}`
    );
  }

  const held = (r: Row) => (r.failRan && r.escaped === null ? 'HELD' : 'UNHELD');

  let c1: Row, c2: Row, c3: Row, c4: Row, c5: Row, c6: Row, c7: Row;
  try {
    c1 = cell('C1-concise');
    c2 = cell('C2-if-return');
    c3 = cell('C3-if-guard');
    c4 = cell('C4-dowhile');
    c5 = cell('C5-label');
    c6 = cell('C6-dowhile-return');
    c7 = cell('C7-label-return');
  } catch (err) {
    console.log(`U669 VERDICT LINE  INSTRUMENT FAILED — ${(err as Error).message}`);
    return;
  }

  /**
   * PREREG §4 stop condition, evaluated here rather than described: P1 ∧ P2 ∧ P6. If any of the
   * three misses, P3/P4/P5 are NOT scored and this prints an instrument failure instead of an
   * answer — registered before the drive so a partial result cannot be read as a partial answer.
   */
  const p1 = held(c1) === 'HELD' && held(c2) === 'HELD';
  const p2 = held(c3) === 'UNHELD';
  const p6 = rows.every((r) => r.listenerPresent);
  console.log(
    `U669 STOPCOND  P1(controls HELD)=${p1} · P2(replication UNHELD)=${p2} · P6(listener 7/7)=${p6} (${rows.filter((r) => r.listenerPresent).length}/${rows.length}) → ${p1 && p2 && p6 ? 'SCOREABLE' : 'NOT SCOREABLE'}`
  );

  if (!(p1 && p2 && p6)) {
    console.log('U669 VERDICT LINE  INSTRUMENT FAILED — stop condition unmet, P3/P4/P5 NOT scored');
    return;
  }

  console.log(
    `U669 CONTROLS  C1=${held(c1)} C2=${held(c2)} (both must be HELD) · C3=${held(c3)} (replication of unit-665 P3b=UNHELD)`
  );
  console.log(
    `U669 VERDICT LINE  C4-dowhile=${held(c4)} (registered UNHELD) · C5-label=${held(c5)} (registered UNHELD)` +
      ` · C6-dowhile-return=${held(c6)} C7-label-return=${held(c7)} (both registered HELD)`
  );
  console.log(
    `U669 CLAIMS  C4 failRan=${c4.failRan} escaped=${c4.escaped === null ? 'null' : 'NON-NULL'}` +
      ` · C5 failRan=${c5.failRan} escaped=${c5.escaped === null ? 'null' : 'NON-NULL'}`
  );
  console.log(
    `U669 P3=${held(c4) === 'UNHELD' ? 'HIT' : 'MISS — unit-665 §5 `do call(…); while (…)` row is WRONG, not merely unmeasured'}` +
      ` · P4=${held(c5) === 'UNHELD' ? 'HIT' : 'MISS — unit-665 §5 `lbl: call(…)` row is WRONG, not merely unmeasured'}` +
      ` · P5=${held(c6) === 'HELD' && held(c7) === 'HELD' ? 'HIT' : 'MISS — the construct, not the dropped value, is the mechanism for that shape'}`
  );
});
