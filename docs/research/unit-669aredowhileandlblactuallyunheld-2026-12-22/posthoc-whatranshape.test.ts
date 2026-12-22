/**
 * unit-669 POSTHOC — did the shapes I wrote survive into the code that actually ran?
 *
 * NOT registered in `PREREG.md`. Added after the first drive came back 8-for-8, because a clean
 * sweep is when an instrument most deserves to be distrusted, and this unit has one specific
 * unmeasured blindness:
 *
 * **Vitest transpiles TypeScript through esbuild before Node sees it.** `held669.test.ts` therefore
 * grades the runtime behaviour of esbuild's *output*, not of the source text in that file. The whole
 * premise of this unit is that a reading of the tree is not a reading of the runtime
 * (Daedalus's 12-22 memo §6). One layer further out, a reading of the **source** is not a reading of
 * **what ran** — and the two cells under test are the two most plausible things for a transpiler to
 * normalise away:
 *
 *   - If esbuild erased the label, `C5-label` ran as a bare `rejectingStreamer();` — which is
 *     `unit-663` P5b, already published as unheld. The cell would then be a **vacuous confirmation**
 *     of a different shape's known answer, reading identically to a real measurement.
 *   - If esbuild folded `do X; while (!t);` to `X;` (it cannot prove `!t` false here, but a reader
 *     who assumes it cannot is doing the thing this thread keeps finding), `C4-dowhile` is vacuous
 *     the same way.
 *
 * ## Why `Function.prototype.toString()` and not a re-run of esbuild
 *
 * Re-running esbuild myself would measure esbuild under **my** knobs, not Vitest's, and the gap
 * between the two is exactly the thing in question. `toString()` returns the source text *the
 * engine holds for the function it is actually about to call* — i.e. post-transform, as executed.
 * It is the only reading here that cannot be wrong about which pipeline produced it.
 *
 * The functions below are written as near-duplicates of `held669.test.ts`'s cells rather than
 * imported from it, and that is a real weakness, named rather than hidden: two copies can drift.
 * It is accepted because the alternative — exporting the callbacks from the harness — would mean
 * editing the file whose published reading this leg exists to check.
 * The duplication is therefore GRADED, not assumed: `S0` below asserts that the shape tokens this
 * leg looks for are present in the harness file's own bytes, read off disk.
 */
import { describe, it, expect, afterAll } from 'vitest';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

async function rejectingStreamer(): Promise<void> {
  throw new Error('u669 posthoc');
}

const t: boolean = Boolean('u669');

/** Byte-identical bodies to `held669.test.ts`'s C4/C5/C6/C7, modulo the callee's own name. */
const SHAPES: Array<{ key: string; fn: () => Promise<unknown> }> = [
  {
    key: 'C4-dowhile',
    fn: async () => {
      do rejectingStreamer();
      while (!t);
    },
  },
  {
    key: 'C5-label',
    fn: async () => {
      u669lbl: rejectingStreamer();
    },
  },
  {
    key: 'C6-dowhile-return',
    fn: async () => {
      do {
        return rejectingStreamer();
      } while (!t);
    },
  },
  {
    key: 'C7-label-return',
    fn: async () => {
      u669lbl2: {
        return rejectingStreamer();
      }
    },
  },
  {
    // KNOWN NEGATIVE, added after the first drive (`captures/posthoc-whatranshape.out`) came back
    // 4/4. A containment key that has never been seen reporting `false` is not a measurement: four
    // `survived=true` rows read identically whether the key tests the source or returns true. This
    // shape carries no `do` and no label, so the key MUST report false for it.
    //
    // It is also, deliberately, the exact shape a transpiler-erased C5 would have collapsed to —
    // `unit-663` P5b's already-published unheld form — so the negative is the live hazard rather
    // than an analogy to it.
    key: 'KN-plain',
    fn: async () => {
      rejectingStreamer();
    },
  },
];

const HARNESS = fileURLToPath(new URL('./held669.test.ts', import.meta.url));

type ShapeRow = { key: string; survived: boolean; token: string; src: string };
const shapeRows: ShapeRow[] = [];

/** The token whose absence would make the cell a measurement of some other shape. */
const TOKEN: Record<string, string> = {
  'C4-dowhile': 'do',
  'C5-label': 'u669lbl:',
  'C6-dowhile-return': 'do',
  'C7-label-return': 'u669lbl2:',
  'KN-plain': 'do',
};

/** The cells whose construct must survive. `KN-plain` is excluded by name: it must NOT. */
const MUST_SURVIVE = ['C4-dowhile', 'C5-label', 'C6-dowhile-return', 'C7-label-return'];

/** PREREG P7 / T1 — count-and-refuse, not positional. */
function shapeCell(name: string): ShapeRow {
  const hits = shapeRows.filter((r) => r.key === name);
  if (hits.length !== 1) {
    throw new Error(`u669 POSTHOC REFUSE: ${name} resolved ${hits.length} rows, expected 1`);
  }
  return hits[0];
}

describe('unit-669 POSTHOC — the shapes as the engine holds them', () => {
  it('S0 — the tokens this leg looks for are actually in the harness file on disk', () => {
    const bytes = fs.readFileSync(HARNESS, 'utf8');
    // Grades the duplication named in this file's docblock: if the harness does not contain these
    // shapes, this leg is measuring something the harness never drove.
    expect(bytes.includes('do rejectingStreamer();')).toBe(true);
    expect(bytes.includes('u669lbl: rejectingStreamer();')).toBe(true);
    expect(bytes.includes('} while (!t);')).toBe(true);
    expect(bytes.includes('u669lbl2: {')).toBe(true);
  });

  for (const { key, fn } of SHAPES) {
    const mustSurvive = MUST_SURVIVE.includes(key);
    it(`S1 ${key} — the construct ${mustSurvive ? 'survives' : 'is ABSENT (known negative)'} in the executed source`, () => {
      const src = fn.toString();
      const token = TOKEN[key];
      const survived = src.includes(token);
      shapeRows.push({ key, survived, token, src: src.replace(/\s+/g, ' ').trim() });
      // Asserted in both directions. A cell whose construct did NOT survive is not a weaker
      // measurement of the same thing — it is a measurement of a different, already-answered shape.
      // And a key that cannot be seen reporting `false` is not reading the source at all.
      expect(survived).toBe(mustSurvive);
    });
  }
});

afterAll(() => {
  for (const r of shapeRows) {
    console.log(`U669PH ROW  ${r.key.padEnd(18)} token=${r.token.padEnd(9)} survived=${r.survived}`);
    console.log(`U669PH SRC  ${r.key.padEnd(18)} ${r.src}`);
  }
  let all = true;
  let kn: ShapeRow;
  try {
    for (const k of MUST_SURVIVE) all = all && shapeCell(k).survived;
    kn = shapeCell('KN-plain');
  } catch (err) {
    console.log(`U669PH VERDICT LINE  INSTRUMENT FAILED — ${(err as Error).message}`);
    return;
  }
  // The known negative gates the whole leg: if the key reports `true` for a shape with no `do` in
  // it, every row above is the key's own output rather than a reading, and nothing here is scored.
  console.log(
    `U669PH KN  KN-plain token=do survived=${kn.survived} (must be false) → key ${kn.survived ? 'IS NOT READING THE SOURCE' : 'reports false when the construct is absent'}`
  );
  if (kn.survived) {
    console.log('U669PH VERDICT LINE  INSTRUMENT FAILED — known negative survived, leg NOT scored');
    return;
  }
  console.log(
    `U669PH VERDICT LINE  constructs surviving transpilation = ${MUST_SURVIVE.filter((k) => shapeCell(k).survived).length}/${MUST_SURVIVE.length}` +
      ` → held669's C4/C5 ${all ? 'measured the shapes they name' : 'did NOT measure the shapes they name — vacuous'}`
  );
});
