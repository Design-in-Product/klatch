#!/usr/bin/env node
/**
 * unit-647 — compare two sealed classifications of the same 27 rows.
 *
 * Committed BEFORE it runs. Neither map is typed in this file:
 *   - THEIRS is sliced out of unit-646/captures/posthoc-1.out, section (1).
 *   - MINE   is sliced out of unit-647/PRE-REGISTRATION.md, section 4's table,
 *            which was committed at 12e92271 with posthoc-1.out unread.
 *
 * Every figure below — both totals, the agreement count, the disagreement list and
 * the verdict string — is computed from those two parses. Nothing is asserted from
 * the memo, and no total is typed. A typed total in a grader is the defect this
 * project keeps rediscovering.
 *
 * REFUSALS (publish nothing unless all hold):
 *   R1  each side parses exactly 27 rows
 *   R2  row ids are 1..27 on each side, no gap, no duplicate
 *   R3  the two sides agree on the IDENTIFIER of every row (alignment, not class)
 *   R4  each side's three class counts sum to 27
 *
 * CRIPPLES (env CRIPPLE=):
 *   agree     — rewrite MY class on the first disagreeing row to match theirs.
 *               A diff that still prints the same agreement figure is not reading the maps.
 *   disagree  — flip MY class on the first AGREEING row to a different legal value.
 *               Same test from the other side.
 * Both must move the printed figure. Uncrippled run is the published one.
 */

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const THEIRS_FILE = join(HERE, '..', 'unit-646needleorintermediate-2026-12-18', 'captures', 'posthoc-1.out');
const MINE_FILE = join(HERE, 'PRE-REGISTRATION.md');
const CLASSES = ['NEEDLE', 'INTERMEDIATE', 'NEITHER'];
const CRIPPLE = process.env.CRIPPLE ?? '';

const line = (s = '') => console.log(s);
const rule = (t) => {
  line();
  line('='.repeat(104));
  line(t);
  line('='.repeat(104));
};

// ---------- parse THEIRS: posthoc-1.out section (1) ----------
// shape:  "   1  INTERMEDIATE  kpNeg                match result"
//         "  10  NEITHER       (role: NEEDLE) NEGATING             regex literal"
const theirsSrc = readFileSync(THEIRS_FILE, 'utf8');
const theirs = new Map();
for (const l of theirsSrc.split('\n')) {
  const m = /^\s{2,}(\d{1,2})\s{2}(NEEDLE|INTERMEDIATE|NEITHER)\s+(?:\(role: NEEDLE\)\s+)?(\S+)/.exec(l);
  if (!m) continue;
  const id = Number(m[1]);
  if (theirs.has(id)) { theirs.set(id, { dup: true }); continue; }
  theirs.set(id, { cls: m[2], ident: m[3] });
}

// ---------- parse MINE: PRE-REGISTRATION.md section 4 table ----------
// shape:  "| 19 | `KPNEG` | INTERMEDIATE | reason… |"   (class may be **bolded**)
const mineSrc = readFileSync(MINE_FILE, 'utf8');
const mine = new Map();
for (const l of mineSrc.split('\n')) {
  const m = /^\|\s*(\d{1,2})\s*\|\s*`([^`]+)`\s*\|\s*\*{0,2}(NEEDLE|INTERMEDIATE|NEITHER)\*{0,2}\s*\|/.exec(l);
  if (!m) continue;
  const id = Number(m[1]);
  if (mine.has(id)) { mine.set(id, { dup: true }); continue; }
  mine.set(id, { cls: m[3], ident: m[2] });
}

// ---------- cripples, applied to MY parsed map only ----------
let crippleNote = 'none — this is the published run';
const idsSorted = [...mine.keys()].sort((a, b) => a - b);
if (CRIPPLE === 'agree') {
  const id = idsSorted.find((i) => mine.get(i)?.cls && theirs.get(i)?.cls && mine.get(i).cls !== theirs.get(i).cls);
  if (id === undefined) { line('CRIPPLE agree: no disagreeing row to force — cripple is dead, report that.'); process.exit(3); }
  crippleNote = `agree — row ${id}: my ${mine.get(id).cls} overwritten with their ${theirs.get(id).cls}`;
  mine.set(id, { ...mine.get(id), cls: theirs.get(id).cls });
} else if (CRIPPLE === 'disagree') {
  const id = idsSorted.find((i) => mine.get(i)?.cls && theirs.get(i)?.cls && mine.get(i).cls === theirs.get(i).cls);
  if (id === undefined) { line('CRIPPLE disagree: no agreeing row to flip — cripple is dead, report that.'); process.exit(3); }
  const flipped = CLASSES.find((c) => c !== mine.get(id).cls);
  crippleNote = `disagree — row ${id}: my ${mine.get(id).cls} flipped to ${flipped}`;
  mine.set(id, { ...mine.get(id), cls: flipped });
} else if (CRIPPLE) {
  line(`unknown CRIPPLE=${CRIPPLE}`); process.exit(4);
}

// ---------- refusal gate ----------
const counts = (m) => {
  const c = Object.fromEntries(CLASSES.map((k) => [k, 0]));
  for (const v of m.values()) if (v.cls) c[v.cls]++;
  return c;
};
const idsOk = (m) => {
  const ids = [...m.keys()].sort((a, b) => a - b);
  return ids.length === 27 && ids.every((v, i) => v === i + 1) && [...m.values()].every((v) => !v.dup);
};
const tc = counts(theirs);
const mc = counts(mine);
const sum = (c) => CLASSES.reduce((a, k) => a + c[k], 0);

const refusals = [
  ['R1 theirs parses 27 rows', theirs.size === 27, `${theirs.size}`],
  ['R1 mine parses 27 rows', mine.size === 27, `${mine.size}`],
  ['R2 theirs ids are 1..27, no dup', idsOk(theirs), ''],
  ['R2 mine ids are 1..27, no dup', idsOk(mine), ''],
  ['R3 identifiers align on every row', [...theirs.keys()].every((i) => mine.get(i)?.ident === theirs.get(i)?.ident),
    [...theirs.keys()].filter((i) => mine.get(i)?.ident !== theirs.get(i)?.ident).join(',') || 'all match'],
  ['R4 theirs counts sum to 27', sum(tc) === 27, `${sum(tc)}`],
  ['R4 mine counts sum to 27', sum(mc) === 27, `${sum(mc)}`],
];

rule('(R) REFUSAL GATE — both maps sliced from committed files, neither typed here');
line(`  theirs: ${THEIRS_FILE.split('/').slice(-4).join('/')}`);
line(`  mine:   ${MINE_FILE.split('/').slice(-2).join('/')}  (committed before theirs was opened)`);
line(`  cripple: ${crippleNote}`);
line();
for (const [name, ok, detail] of refusals) line(`  ${ok ? 'OK  ' : 'FAIL'}  ${name}${detail ? `   [${detail}]` : ''}`);
if (!refusals.every(([, ok]) => ok)) { line('\n  REFUSED — publishing no agreement figure.'); process.exit(2); }

// ---------- the comparison ----------
rule('(1) PER-ROW — my sealed class against his, over the same 27 rows');
const disagree = [];
for (const i of [...theirs.keys()].sort((a, b) => a - b)) {
  const t = theirs.get(i), m = mine.get(i);
  const same = t.cls === m.cls;
  if (!same) disagree.push(i);
  line(`  ${String(i).padStart(2)}  ${same ? 'agree   ' : 'DIFFER  '} ${m.ident.padEnd(21)} mine=${m.cls.padEnd(13)} his=${t.cls}`);
}

rule('(2) TOTALS — computed from the two parses, not typed');
line(`  his  (registered rule): ${CLASSES.map((k) => `${k} ${tc[k]}`).join(' · ')}   SUM ${sum(tc)}`);
line(`  mine (same rule)      : ${CLASSES.map((k) => `${k} ${mc[k]}`).join(' · ')}   SUM ${sum(mc)}`);
line();
line(`  rows in agreement: ${27 - disagree.length} of 27`);
line(`  rows differing   : ${disagree.length}${disagree.length ? `  → ${disagree.join(', ')}` : ''}`);
line();
const nonNeedleHis = 27 - tc.NEEDLE, nonNeedleMine = 27 - mc.NEEDLE;
line(`  non-needles, his: ${nonNeedleHis} of 27 · mine: ${nonNeedleMine} of 27`);
line(`  his headline conclusion ("W1 changes the class, it does not widen the gate") under MY column: ` +
  `${nonNeedleMine >= 25 ? 'SURVIVES' : 'DOES NOT SURVIVE'}`);

rule('(3) VERDICT — derived from the figures above');
const agreement = 27 - disagree.length;
line(`  P1  agreement >= 24 of 27                       : ${agreement >= 24 ? 'HELD' : 'BROKEN'}  (${agreement})`);
line(`  P2  my NEEDLE count is not 2                    : ${mc.NEEDLE !== 2 ? 'HELD' : 'BROKEN'}  (mine ${mc.NEEDLE}, his ${tc.NEEDLE})`);
line(`  P3  non-needles >= 25 of 27 under my column     : ${nonNeedleMine >= 25 ? 'HELD' : 'BROKEN'}  (${nonNeedleMine})`);
line();
line(`  AGREEMENT FIGURE: ${agreement}/27${CRIPPLE ? `   [CRIPPLED: ${crippleNote}]` : ''}`);
