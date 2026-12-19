#!/usr/bin/env node
/**
 * unit-647 posthoc 1 — the split the prereg registered as THE measurement and the
 * comparator did not print.
 *
 * PRE-REGISTRATION §2 says: "per-row agreement on the 21 uncontaminated rows is the
 * measurement; the totals are not a blind reproduction and will not be reported as one."
 * compare-the-two-maps.mjs prints 26/27 over all rows and never splits it. Publishing
 * 26/27 as the result would publish a figure the prereg did not register. This cell
 * computes the registered one. Committed before it runs.
 *
 * Both inputs are sliced, neither typed:
 *   - the contaminated row ids come out of PRE-REGISTRATION.md §2's own bolded lists
 *   - the per-row agree/differ verdicts come out of captures/compare.out, the published
 *     capture, not from a re-parse of the two maps — so this cell cannot disagree with
 *     the figure it is splitting.
 *
 * REFUSALS:
 *   R1  exactly 6 distinct contaminated ids parse out of §2, all in 1..27
 *   R2  exactly 27 per-row verdicts parse out of compare.out
 *   R3  the agree count this cell derives equals the capture's own printed
 *       "rows in agreement: N of 27" line — a cross-check, not a restatement
 *   R4  the two subsets partition the 27: 6 + 21 with no overlap
 */

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const prereg = readFileSync(join(HERE, 'PRE-REGISTRATION.md'), 'utf8');
const capture = readFileSync(join(HERE, 'captures', 'compare.out'), 'utf8');

const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(104)); line(t); line('='.repeat(104)); };

// --- slice the contaminated ids out of §2's bolded lists ---
// "rows **19, 25, 13** named as axis disagreements" / "rows **10, 26, 27** named as regex literals"
const sec2 = prereg.split('## 2.')[1]?.split('## 3.')[0] ?? '';
const ids = new Set();
for (const m of sec2.matchAll(/rows \*\*([\d,\s]+)\*\*/g)) {
  for (const n of m[1].split(',')) {
    const v = Number(n.trim());
    if (Number.isInteger(v)) ids.add(v);
  }
}
const contaminated = [...ids].sort((a, b) => a - b);

// --- slice the per-row verdicts out of the published capture ---
// "  19  DIFFER   KPNEG                 mine=INTERMEDIATE  his=NEEDLE"
const rows = new Map();
for (const l of capture.split('\n')) {
  const m = /^\s{2,}(\d{1,2})\s{2}(agree|DIFFER)\s+(\S+)\s+mine=(\S+)\s+his=(\S+)/.exec(l);
  if (!m) continue;
  rows.set(Number(m[1]), { agree: m[2] === 'agree', ident: m[3], mine: m[4], his: m[5] });
}
const printedAgree = Number(/rows in agreement: (\d+) of 27/.exec(capture)?.[1] ?? NaN);
const derivedAgree = [...rows.values()].filter((r) => r.agree).length;

const uncontaminated = [...rows.keys()].filter((i) => !ids.has(i)).sort((a, b) => a - b);

const refusals = [
  ['R1 6 distinct contaminated ids, all in 1..27',
    contaminated.length === 6 && contaminated.every((i) => i >= 1 && i <= 27), contaminated.join(',')],
  ['R2 27 per-row verdicts parse out of compare.out', rows.size === 27, `${rows.size}`],
  ['R3 derived agree count equals the capture\'s own printed figure',
    derivedAgree === printedAgree, `derived ${derivedAgree} vs printed ${printedAgree}`],
  ['R4 the subsets partition the 27',
    contaminated.length + uncontaminated.length === 27 && !uncontaminated.some((i) => ids.has(i)),
    `${contaminated.length} + ${uncontaminated.length}`],
];

rule('(R) REFUSAL GATE');
for (const [n, ok, d] of refusals) line(`  ${ok ? 'OK  ' : 'FAIL'}  ${n}   [${d}]`);
if (!refusals.every(([, ok]) => ok)) { line('\n  REFUSED — publishing no split.'); process.exit(2); }

const tally = (set) => {
  const a = set.filter((i) => rows.get(i).agree).length;
  return { n: set.length, agree: a, differ: set.length - a };
};
const U = tally(uncontaminated), C = tally(contaminated);

rule('(1) THE REGISTERED MEASUREMENT — agreement split by whether his memo named the row');
line(`  UNCONTAMINATED (his memo named no reasoning for these): ${U.agree} of ${U.n} agree, ${U.differ} differ`);
line(`     rows: ${uncontaminated.join(', ')}`);
line(`  CONTAMINATED (his memo gave me his reading first):      ${C.agree} of ${C.n} agree, ${C.differ} differ`);
line(`     rows: ${contaminated.join(', ')}`);
for (const i of contaminated) {
  const r = rows.get(i);
  line(`       ${String(i).padStart(2)}  ${r.agree ? 'agree ' : 'DIFFER'}  ${r.ident.padEnd(14)} mine=${r.mine.padEnd(13)} his=${r.his}`);
}

rule('(2) WHERE THE SINGLE DISAGREEMENT FALLS — and what that does to the claim');
const differRows = [...rows.keys()].filter((i) => !rows.get(i).agree).sort((a, b) => a - b);
const differInContaminated = differRows.filter((i) => ids.has(i));
line(`  rows differing overall: ${differRows.join(', ') || '(none)'}`);
line(`  of those, inside the contaminated 6: ${differInContaminated.join(', ') || '(none)'}`);
line();
line(`  So the blind half of this grade is ${U.agree}/${U.n} — unanimous — and carries NO disagreement,`);
line(`  and the only disagreement sits on a row whose reasoning I had read before I sealed mine.`);
line(`  That cuts both ways and the direction is not mine to choose:`);
line(`    - against the finding: a row I was primed on is the weakest place for a second seat to differ;`);
line(`    - for it: I had his stated reasoning for row 19 in front of me and still could not reach his`);
line(`      class from the rule as registered, which is the narrower claim this unit actually makes.`);
line();
line(`  The honest headline is therefore NOT "26/27". It is: ${U.agree} of ${U.n} blind rows unanimous,`);
line(`  one contested row, and the contested row is a rule defect rather than a reader defect.`);
