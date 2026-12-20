/**
 * unit-657 FIXTURE — two refusal guards at brace depth >= 1, one of each kind.
 *
 * COMMITTED BEFORE THE ARM RUNS. These are the controls PREREG §3 P2 registers, and they exist
 * because the reach this unit adds — classifying guards at brace depth >= 1 — has no control
 * anywhere in the censused corpus. Theseus's unit-656 defect 3 is that its registered known negative
 * turned out to be a positive; this file is the answer to that for the new reach, not for the corpus.
 *
 * **These are hand-written and are NOT evidence about the corpus.** They live in dir 657, which the
 * arm's census range `unit-6(4[5-9]|5[0-5])` cannot match, so no census count can absorb them. The
 * arm reads this file by explicit path and reports it in its own section.
 *
 * `checkPair`   — KP-D1: fact-arity 2, and the guard's OWN message interpolates an identifier from
 *                 EACH operand. Must classify D1.
 * `checkTotals` — KN-D1: fact-arity 2, the guard's OWN message names NEITHER operand, and there is
 *                 no per-fact line above it at depth 0. Must classify NOT-D1.
 *
 * Deliberately: no `out()`/`console.log` line sits above either `if`, so neither can acquire a trace
 * by accident; and there are exactly two non-zero `process.exit(` calls in the file, so the arm's
 * fixture section has exactly two rows and a third would be a defect in this fixture, not a finding.
 *
 * No brace-balance scan is hand-rolled here and none is needed — this file is read, it does not read.
 */

/** KP-D1 — the guard's own message names a fact from each operand. */
export function checkPair(/** @type {unknown[]} */ rows, /** @type {unknown[]} */ cols) {
  if (rows.length !== 3 || cols.length !== 2) {
    console.error(`REFUSED (kp): rows=${rows.length} cols=${cols.length}`);
    process.exit(3);
  }
  return true;
}

/** KN-D1 — the guard's own message names neither operand, and nothing above it names them either. */
export function checkTotals(/** @type {number} */ sum, /** @type {unknown[]} */ rows) {
  if (sum !== 0 || rows.length === 0) {
    console.error('REFUSED (kn)');
    process.exit(4);
  }
  return true;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  checkPair([1, 2, 3], [1, 2]);
  checkTotals(0, [1]);
  console.log('fixture self-check: both guards pass on conforming input, nothing exited.');
}
