/**
 * unit-552regimeword — ADDENDUM driver: the table-aware re-key.
 *
 * Cells declared in ADDENDUM-PREREG.md at `de4838bc`, a commit carrying no code file, written
 * AFTER the pre-stage drive's seven misses were committed at `7b5ffc4c` and BEFORE this file ran.
 *
 * The §1 key paired a label with an ADJACENT digit group and was blind to markdown table cells,
 * where the label and the value sit in different cells. This re-key is line-level. Its declared
 * price is over-capture, so every count here is an UPPER BOUND; the only member with confirmed
 * ground truth is unit-551, from its own §5 text.
 *
 * NOTHING from the first key is relaxed, re-scored or re-labelled. This file reports a second,
 * differently-keyed measurement beside the first, and prints both.
 *
 * This file compares no braces and carries no `brace-slicer-deliberate` marker.
 */

import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const occ = (hay, needle) => hay.split(needle).length - 1;
const pad = (s, n) => String(s).padEnd(n, ' ');

const GATES = [];
const gate = (id, claim, got, want) => {
  GATES.push({ id, claim, got, want, ok: String(got) === String(want) });
};

console.log('=== unit-552regimeword ADDENDUM — THE TABLE-AWARE RE-KEY =======================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells in ADDENDUM-PREREG.md at de4838bc, a commit carrying no code file.');
console.log('  The seven §1 misses at 7b5ffc4c STAND. This is a second key, not a relaxation.');

const CORPUS_LABEL = 'corpus';
const GATE_LABEL = 'tracked files read';
const REGIME_WORDS = ['pre-stage', 'post-commit', 'untracked', 'tracked', 'pre-commit',
  'post-stage'];

const firstGroup = (line, re) => {
  const m = new RegExp(re.source).exec(line);
  return m === null ? null : m[1];
};

const classify2 = (text) => {
  const lines = text.split('\n');
  const hits = { corpus: [], gate: [] };
  const figLines = new Set();
  for (let i = 0; i < lines.length; i += 1) {
    const L = lines[i];
    const g4 = firstGroup(L, /\b(\d{3,4})\b/);
    const g5 = firstGroup(L, /\b(\d{3,5})\b/);
    if (L.includes(CORPUS_LABEL) && g4 !== null) { hits.corpus.push(g4); figLines.add(i); }
    if (L.includes(GATE_LABEL) && g5 !== null) { hits.gate.push(g5); figLines.add(i); }
  }
  let named = 0;
  const words = new Set();
  for (const i of figLines) {
    // the regime-word test runs with the GATE LABEL removed, because `tracked` is a substring of
    // it and would be trivially true — the same removal §1 declared, kept across the re-key.
    const scrub = lines[i].split(GATE_LABEL).join('X');
    for (const w of REGIME_WORDS) {
      if (scrub.includes(w)) { named += 1; words.add(w); break; }
    }
  }
  const total = hits.corpus.length + hits.gate.length;
  return {
    corpusN: hits.corpus.length,
    gateN: hits.gate.length,
    total,
    atRisk: total >= 2,
    bothFamilies: hits.corpus.length >= 1 && hits.gate.length >= 1,
    named: named >= 1,
    namedLines: named,
    words: [...words],
    pair: ['corpus', 'gate'].some((k) => new Set(hits[k]).size >= 2),
    values: { corpus: [...new Set(hits.corpus)], gate: [...new Set(hits.gate)] },
  };
};

const UNIT_DIRS = readdirSync(`${ROOT}docs/research`).filter((d) => d.startsWith('unit-')).sort();
const PREREGS = [];
for (const d of UNIT_DIRS) {
  const rel = `docs/research/${d}/PRE-REGISTRATION.md`;
  try {
    PREREGS.push({ rel, text: readFileSync(`${ROOT}${rel}`, 'utf8') });
  } catch { /* no prereg in this unit dir */ }
}
console.log('');
console.log(`  population: unit dirs ${UNIT_DIRS.length}   preregs ${PREREGS.length}`);
console.log('  NOTE, against me: the pre-prereg grep read 170 and the driver reads'
  + ` ${PREREGS.length}. Both`);
console.log('  are right — mine was created between the two reads. That is 551 §5\'s own defect,');
console.log('  found in my own §0 an hour after reading his memo, and it is recorded as such.');

const byRel = new Map(PREREGS.map((p) => [p.rel, p]));
const F551 = 'docs/research/unit-551shadowwiden-2026-12-01/PRE-REGISTRATION.md';

console.log('');
console.log('  === D1 — KNOWN POSITIVES, graded FIRST, both directions ===');
const K = classify2(byRel.get(F551).text);
gate('D1a', '551 FAM2_GATE occurrences >= 1', K.gateN >= 1, true);
gate('D1b', '551 FAM2_CORPUS first-groups include 899', K.values.corpus.includes('899'), true);
console.log(`    D1a  551 gate occurrences ${K.gateN}   values [${K.values.gate.join(' ')}]`);
console.log(`    D1b  551 corpus occurrences ${K.corpusN}   values [${K.values.corpus.join(' ')}]`);

const CRIP = byRel.get(F551).text.split(GATE_LABEL).join('Z');
const delta = occ(byRel.get(F551).text, GATE_LABEL) - occ(CRIP, GATE_LABEL);
const KC = classify2(CRIP);
gate('D1c', 'crippled 551 bothFamilies', KC.bothFamilies, false);
gate('D1c2', 'the substitution removed at least one occurrence', delta >= 1, true);
console.log(`    D1c  crippled 551  bothFamilies ${KC.bothFamilies}  gateN ${KC.gateN}`
  + `   substitution removed ${delta} occurrence(s)`);

console.log('');
console.log('  === D2 — the census under the table-aware key ===');
const ALL = PREREGS.map((p) => ({ rel: p.rel, k: classify2(p.text) }));
const both = ALL.filter((x) => x.k.bothFamilies);
const atRisk = ALL.filter((x) => x.k.atRisk);
const named = atRisk.filter((x) => x.k.named);
const paired = atRisk.filter((x) => x.k.pair);
const bare = atRisk.filter((x) => !x.k.named && !x.k.pair);
const bothBare = both.filter((x) => !x.k.named && !x.k.pair);

gate('D2a', 'preregs carrying BOTH families', both.length, 11);
gate('D2b', 'preregs AT RISK', atRisk.length, 34);
gate('D2c', 'of D2b, naming a regime', named.length, 12);
gate('D2d', 'of D2b, registering a pair', paired.length, 20);
gate('D2e', 'UNMARKED and AT RISK — the bound', bare.length, 10);
gate('D2f', 'of D2a, unmarked AND no pair — the tight class', bothBare.length, 2);

console.log(`    D2a  both families        ${both.length}`);
console.log(`    D2b  at risk              ${atRisk.length}  of ${ALL.length}`);
console.log(`    D2c  regime NAMED         ${named.length}`);
console.log(`    D2d  PAIR                 ${paired.length}`);
console.log(`    D2e  UNMARKED at risk     ${bare.length}`);
console.log(`    D2f  both families, bare  ${bothBare.length}   <- the tight class`);
console.log(`    STOP CONDITION: D2b at or near ${ALL.length} means the key measures markdown.`
  + `  D2b/${ALL.length} = ${(atRisk.length / ALL.length).toFixed(3)}`);

console.log('');
console.log('  --- D2a members (both families), named in full ---');
for (const x of both) {
  console.log(`      ${pad(x.rel.replace('docs/research/', '').replace('/PRE-REGISTRATION.md', ''), 44)}`
    + ` corpus ${pad(x.k.corpusN, 3)} gate ${pad(x.k.gateN, 3)}`
    + ` named ${pad(x.k.named, 6)} pair ${pad(x.k.pair, 6)}`
    + ` gateVals [${x.k.values.gate.join(' ')}]`);
}

console.log('');
console.log('  --- D2f members: the tight class ---');
for (const x of bothBare) {
  console.log(`      ${x.rel.replace('docs/research/', '')}`
    + `   corpus [${x.k.values.corpus.join(' ')}]  gate [${x.k.values.gate.join(' ')}]`);
}

console.log('');
console.log('  --- REPORTED, NOT REGISTERED: regime words in use across D2c ---');
const tally = new Map();
for (const x of named) for (const w of x.k.words) tally.set(w, (tally.get(w) || 0) + 1);
console.log(`      ${[...tally.entries()].sort((a, b) => b[1] - a[1])
  .map(([w, n]) => `${w} ${n}`).join('   ') || 'none'}`);

console.log('');
console.log('  --- REPORTED, NOT REGISTERED: what the FIRST key saw, side by side ---');
console.log('      first key (label + ADJACENT digits): both 0 · atRisk 6 · named 1 · pair 5'
  + ' · bare 1');
console.log(`      this key (label + digits ON LINE)  : both ${both.length} · atRisk `
  + `${atRisk.length} · named ${named.length} · pair ${paired.length} · bare ${bare.length}`);

console.log('');
console.log('=== GATES ======================================================================');
let ok = 0;
let miss = 0;
for (const g of GATES) {
  if (g.ok) ok += 1; else miss += 1;
  console.log(`  ${g.ok ? ' ok ' : 'MISS'}  ${pad(g.id, 8)} ${pad(g.claim, 58)}`
    + ` got ${pad(g.got, 8)} want ${g.want}`);
}
console.log('');
console.log(`  gates ${GATES.length} · ok ${ok} · MISS ${miss}`);
console.log('  Every count above is an UPPER BOUND: a line-level label over-captures, which is');
console.log('  the declared price of seeing a table cell at all. 551 is the only member whose');
console.log('  membership is confirmed, and it is confirmed by its own §5 text, not by this key.');
