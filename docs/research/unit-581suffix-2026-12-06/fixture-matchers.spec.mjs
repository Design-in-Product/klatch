/**
 * unit-581suffix — the fixture. Ten arms, every one of them FAILS on purpose.
 *
 * PREREG §4. The author sentence is held constant (`S`) wherever one is passed, so the
 * only thing varying across arms is the matcher — which is the variable my 12-05
 * declaration claimed could move the vitest hint without moving anything else.
 *
 * `P10` is the arm my declaration did not name: it THROWS, with a message built to be
 * byte-identical to `P3`'s printed text up to the hint. If vitest prints either of them
 * differently from that, PREREG §6's P4 MISSes and the §1(b) route is refuted.
 *
 * Arms are top-level `it()` with ids first in the title, matching the shape unit-577's
 * sliced parser was written against — so its `red`/`green` reader applies here too and
 * is read as a cross-check rather than left untested on a shape it cannot see.
 *
 * Plain `.mjs` and under `docs/`, deliberately: the server suite's `include` is
 * `src/** / *.test.ts` and both typechecks are workspace-scoped, so NOTHING collects
 * these bytes. It imports nothing from `packages/`. Run only by this unit's driver,
 * rooted at a scratch copy.
 */
import { it, expect } from 'vitest';

const S = 'S';

it('P1 toBe no sentence', () => {
  expect(2).toBe(3);
});

it('P2 toBeGreaterThan no sentence', () => {
  expect(2).toBeGreaterThan(2);
});

it('P3 toBe with sentence', () => {
  expect(2, S).toBe(3);
});

it('P4 toBeGreaterThan with sentence', () => {
  expect(2, S).toBeGreaterThan(2);
});

it('P5 toEqual with sentence', () => {
  expect(2, S).toEqual(3);
});

it('P6 toStrictEqual with sentence', () => {
  expect(2, S).toStrictEqual(3);
});

it('P7 toBe on strings with sentence', () => {
  expect('streaming', S).toBe('complete');
});

it('P8 negated toBe with sentence', () => {
  expect(2, S).not.toBe(2);
});

it('P9 toBeLessThan with sentence', () => {
  expect(2, S).toBeLessThan(2);
});

it('P10 throws the text P3 prints, minus the hint', () => {
  throw new Error('S: expected 2 to be 3');
});
