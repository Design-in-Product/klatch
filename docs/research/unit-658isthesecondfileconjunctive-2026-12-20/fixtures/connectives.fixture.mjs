/**
 * unit-658 CONTROL FIXTURE — one member per cell of §6 of the PRE-REGISTRATION.
 *
 * NEVER EXECUTED. This file is read as text by the arm, exactly the way the arm reads the 28 census
 * files, so that every bucket of the key has a member whose correct answer was fixed before the
 * instrument existed. It lives in `unit-658…`, which the census regex `^unit-6(4[5-9]|5[0-5])`
 * cannot match, so it cannot contaminate the population it grades.
 *
 * Each guard below is labelled with the id from the PREREG §6 table and the bucket it MUST land in.
 */

const out = (/** @type {string} */ s) => console.log(s);

const a1 = 1;
const pOr = 1, qOr = 2;
const pAnd = 1, qAnd = 2;
const pD1 = 1, qD1 = 2;
const pMix = 1, qMix = 2, rMix = 3;
const pBlk = 1, qBlk = 2;
const pNeg = 1, qNeg = 2;

// ---- KN-SINGLE — `NONE` / NOT-FUSED. One operand, no top-level split.
out(`  a1 ${a1}`);
if (a1 > 5) { console.error('REFUSED (s): single operand'); process.exit(11); }

// ---- KP-OR-D3 — `OR` / D3. Trace above names both; the guard's own string names neither.
out(`  pOr ${pOr} · qOr ${qOr}`);
if (pOr !== 1 || qOr !== 2) { console.error('REFUSED (o): a registered pair did not match'); process.exit(12); }

// ---- KP-AND-D3 — `AND` / D3. Same shape, conjoined. This is the E2 shape.
out(`  pAnd ${pAnd} · qAnd ${qAnd}`);
if (pAnd && qAnd) { console.error('REFUSED (a): both conditions held'); process.exit(13); }

// ---- KN-OR-D1 — `OR` / D1. The guard's own string names one operand; the trace above names none.
out(`  nothing useful on this line`);
if (pD1 !== 1 || qD1 !== 2) { console.error(`REFUSED (d): pD1 ${pD1} was not the registered value`); process.exit(14); }

// ---- KP-MIXED — `MIXED`, 3 facts. Splits on both operators at top level.
out(`  pMix ${pMix} · qMix ${qMix} · rMix ${rMix}`);
if (pMix !== 1 || qMix === 2 && rMix === 3) { console.error('REFUSED (m): mixed'); process.exit(15); }

// ---- KP-BLOCK — collected under the if-line gate, DROPPED under `exitgate`.
// The `if` is at column 0; only the body is a block, so the exit line is deep and the `if` is not.
out(`  pBlk ${pBlk} · qBlk ${qBlk}`);
if (pBlk !== 1 || qBlk !== 2) {
  console.error('REFUSED (b): a registered pair did not match'); process.exit(16);
}

// ---- KN-NEGPAREN — instantiates PREREG limit 2. A single top-level negated parenthesis.
// `factsOf`'s paren scan never splits inside it, so this reads as ONE fact / `NONE`, even though
// the guard is disjunctive in effect. The label is wrong for this member BY CONSTRUCTION.
out(`  pNeg ${pNeg} · qNeg ${qNeg}`);
if (!(pNeg === 1 && qNeg === 2)) { console.error('REFUSED (n): negated parenthesis'); process.exit(17); }

// ---- KN-NESTED — DROPPED under the if-line gate. Genuinely inside a function body.
function nestedCheck(/** @type {number} */ pNst, /** @type {number} */ qNst) {
  out(`  pNst ${pNst} · qNst ${qNst}`);
  if (pNst !== 1 || qNst !== 2) { console.error('REFUSED (x): nested'); process.exit(18); }
  return true;
}

export { nestedCheck };
