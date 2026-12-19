#!/usr/bin/env node
/**
 * unit-649 COMPARATOR — committed BEFORE it runs.
 *
 * Grades the one thing nothing has graded in unit-648: the per-row LIMB MEMBERSHIPS its CYCLE
 * verdict is a function of. Theseus declared that reading a one-seat authoring and offered it
 * ("I am not asking"); this seat took it, with the sealed map filed alone in PRE-REGISTRATION.md
 * at c3a1e73d, his `arm-whichtiebreak.mjs` unopened at that commit.
 *
 * NEITHER MAP IS TYPED IN THIS FILE.
 *   his  — sliced from `const AXES = new Map([` … `]);` in unit-648/arm-whichtiebreak.mjs
 *   mine — sliced from the markdown table in this unit's committed PRE-REGISTRATION.md §1
 *   idents — sliced from unit-646/captures/the-27.out, the row source both maps were read off
 *   published classes — PARSED out of unit-646/posthoc-1's `const MAP = new Map([`, the same
 *                       source his arm parses, so P3's input is not a re-typing of his column
 *
 * CRIPPLES, each required because a figure from a reader that cannot report the other answer is
 * worth nothing (R3, R4):
 *   --perturb=N    drop the LAST limb from row N of HIS sliced map. P1's agreement figure must fall.
 *   --force19=X    override row 19's published class for the cycle derivation. Reuses his own
 *                  demonstrated control: forcing INTERMEDIATE must yield NO CYCLE.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(104)); out(t); out('='.repeat(104)); };
const die = (m) => { console.error(`REFUSED: ${m}`); process.exit(3); };

const argv = process.argv.slice(2);
const PERTURB = Number((argv.find((a) => a.startsWith('--perturb=')) || '').split('=')[1]) || null;
const FORCE19 = (argv.find((a) => a.startsWith('--force19=')) || '').split('=')[1] || null;

const P_HIS = 'docs/research/unit-648whichtiebreak-2026-12-18/arm-whichtiebreak.mjs';
const P_MINE = 'docs/research/unit-649limbmemberships-2026-12-19/PRE-REGISTRATION.md';
const P_ROWS = 'docs/research/unit-646needleorintermediate-2026-12-18/captures/the-27.out';
const P_PUB = 'docs/research/unit-646needleorintermediate-2026-12-18/posthoc-1-needle-or-intermediate.mjs';
const P_647 = 'docs/research/unit-647secondseatgradesthe27-2026-12-18/captures/posthoc-3.out';

const read = (p) => readFileSync(join(ROOT, p), 'utf8');

// --- slice HIS map: line-delimited, no brace walking -------------------------------------------
function sliceHis() {
  const src = read(P_HIS);
  const start = src.indexOf('const AXES = new Map([');
  if (start < 0) die(`no AXES map found in ${P_HIS}`);
  const end = src.indexOf(']);', start);
  if (end < 0) die(`AXES map in ${P_HIS} is not terminated`);
  const block = src.slice(start, end);
  const m = new Map();
  for (const mm of block.matchAll(/\[(\d+),\s*\[([^\]]*)\]\]/g)) {
    const limbs = [...mm[2].matchAll(/'([A-Z])'/g)].map((x) => x[1]);
    if (m.has(Number(mm[1]))) die(`row ${mm[1]} appears twice in his sliced map`);
    m.set(Number(mm[1]), limbs);
  }
  return m;
}

// --- slice MY map + idents out of the committed prereg table -----------------------------------
function sliceMine() {
  const src = read(P_MINE);
  const hdr = src.indexOf('| row | ident | limbs |');
  if (hdr < 0) die(`no sealed table found in ${P_MINE}`);
  const m = new Map();
  const idents = new Map();
  for (const line of src.slice(hdr).split('\n')) {
    const mm = /^\|\s*(\d+)\s*\|\s*`([^`]+)`\s*\|\s*([^|]*?)\s*\|/.exec(line);
    if (!mm) { if (m.size && !line.startsWith('|')) break; continue; }
    const row = Number(mm[1]);
    if (m.has(row)) die(`row ${row} appears twice in my sliced table`);
    m.set(row, mm[3] === '—' ? [] : mm[3].split(/\s+/).filter(Boolean));
    idents.set(row, mm[2]);
  }
  return { m, idents };
}

// --- slice the row identifiers out of the capture both maps were read off ----------------------
function sliceIdents() {
  const idents = new Map();
  for (const mm of read(P_ROWS).matchAll(/^\[(\d+)\/27\]\s+\S+\s+ident=(\S+)/gm)) {
    idents.set(Number(mm[1]), mm[2]);
  }
  return idents;
}

// --- parse the published classes out of the same source his arm parses -------------------------
function parsePublished() {
  const src = read(P_PUB);
  const body = src.slice(src.indexOf('const MAP = new Map(['));
  const pub = new Map();
  for (const mm of body.matchAll(/\[(\d+),\s*\['(NEEDLE|INTERMEDIATE|NEITHER)'/g)) {
    pub.set(Number(mm[1]), mm[2]);
  }
  return pub;
}

const his = sliceHis();
const { m: mine, idents: myIdents } = sliceMine();
const capIdents = sliceIdents();
const pub = parsePublished();
const LIMB_OF = { NEEDLE: 'R', INTERMEDIATE: 'P', NEITHER: 'V' };
const ROWS = [...Array(27).keys()].map((i) => i + 1);

// memo-named rows, registered in PRE-REGISTRATION §2 before any comparison
const MEMO_NAMED = [2, 5, 6, 10, 11, 14, 19, 25, 26, 27];
const MEMO_BLIND = ROWS.filter((r) => !MEMO_NAMED.includes(r));

rule('(R) REFUSAL GATE — nothing below prints unless all four hold');
out(`  his map sliced from   : ${P_HIS}  → ${his.size} rows`);
out(`  my map sliced from    : ${P_MINE}  → ${mine.size} rows`);
out(`  idents sliced from    : ${P_ROWS}  → ${capIdents.size} rows`);
out(`  classes parsed from   : ${P_PUB}  → ${pub.size} rows`);
out();

// R2
if (his.size !== 27) die(`R2: his slice yielded ${his.size}, not 27`);
if (mine.size !== 27) die(`R2: my slice yielded ${mine.size}, not 27`);
if (capIdents.size !== 27) die(`R2: the capture yielded ${capIdents.size} idents, not 27`);
if (pub.size !== 27) die(`R2: parsed ${pub.size} published classes, not 27`);
out('  R2 PASS — both maps sliced (neither typed in this file), 27 rows each.');

// R1 — identifier alignment: my table's ident column against the capture's, row for row
const misaligned = ROWS.filter((r) => myIdents.get(r) !== capIdents.get(r));
if (misaligned.length) {
  die(`R1: identifier misalignment on row(s) ${misaligned.join(', ')} — ` +
    misaligned.map((r) => `${r}: mine=${myIdents.get(r)} capture=${capIdents.get(r)}`).join(' | '));
}
out(`  R1 PASS — all 27 rows of my sealed table name the identifier the capture names at that row.`);

// published class inside its own limbs, both maps — the premise P3 needs
for (const [label, map] of [['his', his], ['mine', mine]]) {
  const outside = ROWS.filter((r) => map.get(r).length && !map.get(r).includes(LIMB_OF[pub.get(r)]));
  out(`  premise (${label}): rows whose published class falls OUTSIDE their own limbs: ` +
    `${outside.length ? outside.join(', ') : 'none'}  (limb-carrying rows: ${ROWS.filter((r) => map.get(r).length).length})`);
}

// apply the R3 cripple to HIS sliced map, loudly
if (PERTURB) {
  const before = [...his.get(PERTURB)];
  if (!before.length) die(`R3: row ${PERTURB} carries no limb, so dropping one is a no-op`);
  his.set(PERTURB, before.slice(0, -1));
  out();
  out(`  *** CRIPPLE --perturb=${PERTURB}: his row ${PERTURB} [${before}] -> [${his.get(PERTURB)}] ***`);
}

const eq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const agree = (rows) => rows.filter((r) => eq(his.get(r), mine.get(r)));
const differ = (rows) => rows.filter((r) => !eq(his.get(r), mine.get(r)));

rule('(R3) KNOWN POSITIVE — printed BEFORE P1, because 27 of 27 from a blind comparator is worthless');
{
  const d = differ(ROWS);
  if (PERTURB) {
    out(`  cripple active. rows differing: ${d.length ? d.join(', ') : 'NONE'}`);
    out(`  R3 ${d.includes(PERTURB) ? 'PASS' : 'FAIL'} — the perturbed row ${PERTURB} is ` +
      `${d.includes(PERTURB) ? 'detected as a difference' : 'NOT detected, so this comparator is dead'}.`);
  } else {
    out('  uncrippled run. R3 is graded by the --perturb arm, whose capture is committed beside this one.');
    out('  See captures/cripple-perturb-row1.out — a figure here is only readable with that arm red.');
  }
}

rule('(P1) THE MEASUREMENT — per-row limb-set equality, in the three registered populations');
out(`  (b) MEMO-UNNAMED rows — THE REGISTERED FIGURE (${MEMO_BLIND.length} rows: ${MEMO_BLIND.join(', ')})`);
out(`        agree ${agree(MEMO_BLIND).length} of ${MEMO_BLIND.length}   differ ${differ(MEMO_BLIND).length}`);
out(`  (a) MEMO-NAMED rows — his §3/§5 hand this seat these in words, so agreement here is worth nothing`);
out(`        agree ${agree(MEMO_NAMED).length} of ${MEMO_NAMED.length}   differ ${differ(MEMO_NAMED).length}`);
out(`  (c) ALL 27`);
out(`        agree ${agree(ROWS).length} of 27   differ ${differ(ROWS).length}`);
out();
out('  row-by-row (ident sliced from the capture, limbs from the two sliced maps):');
for (const r of ROWS) {
  const h = his.get(r), m = mine.get(r);
  const tag = eq(h, m) ? '  ' : '≠≠';
  const pop = MEMO_NAMED.includes(r) ? 'named ' : 'UNNAMED';
  out(`   ${tag} ${String(r).padStart(2)} ${pop} ${capIdents.get(r).padEnd(22)} his[${h.join(' ')}]`.padEnd(68) +
    `mine[${m.join(' ')}]`.padEnd(12) + `published ${pub.get(r)}`);
}

rule('(P2) THE DIRECTION OF EVERY DISAGREEMENT, not just its count');
{
  const d = differ(ROWS);
  if (!d.length) {
    out('  No disagreement in either direction.');
    out('  His §5 declared limit predicted UNDER-collection (mine ⊃ his). At zero differences the');
    out('  limit is neither confirmed nor refuted BY THIS COMPARISON — it is unexercised. Said that');
    out('  way rather than as "the limit did not bite", which would claim a measurement not made.');
  } else {
    for (const r of d) {
      const h = his.get(r), m = mine.get(r);
      out(`   row ${r} ${capIdents.get(r)}:  mine⊖his [${m.filter((x) => !h.includes(x)).join(' ') || '-'}]` +
        `   his⊖mine [${h.filter((x) => !m.includes(x)).join(' ') || '-'}]`);
    }
    const under = d.filter((r) => mine.get(r).some((x) => !his.get(r).includes(x)));
    out(`  differences in the UNDER-collection direction his limit names (mine has a limb his lacks): ${under.length} of ${d.length}`);
  }
}

// --- cycle derivation, over whichever map is named -------------------------------------------
function orderings(map) {
  const rel = new Set();
  const per = [];
  for (const r of ROWS) {
    const limbs = map.get(r);
    if (limbs.length !== 2) continue;
    const cls = (FORCE19 && r === 19) ? FORCE19 : pub.get(r);
    const win = LIMB_OF[cls];
    if (!limbs.includes(win)) { per.push(`${r}: class ${cls} outside limbs [${limbs}] — SKIPPED`); continue; }
    const lose = limbs.find((x) => x !== win);
    rel.add(`${win}>${lose}`);
    per.push(`${r}: limbs [${limbs}] published ${cls} -> ${win} > ${lose}`);
  }
  return { rel: [...rel], per };
}
function hasCycle(rel) {
  const edges = rel.map((s) => s.split('>'));
  const nodes = [...new Set(edges.flat())];
  for (const start of nodes) {
    const seen = new Set();
    const stack = [start];
    while (stack.length) {
      const n = stack.pop();
      for (const [a, b] of edges) {
        if (a !== n) continue;
        if (b === start) return true;
        if (!seen.has(b)) { seen.add(b); stack.push(b); }
      }
    }
  }
  return false;
}

rule('(R4) THE CYCLE DETECTOR MUST BE ABLE TO REPORT NO CYCLE — his own demonstrated control');
{
  const mineRel = orderings(mine);
  out(`  arm: ${FORCE19 ? `--force19=${FORCE19} (CRIPPLE)` : 'uncrippled'}, over THIS SEAT's sliced map`);
  for (const p of mineRel.per) out(`    ${p}`);
  out(`  relation set: ${mineRel.rel.join(', ')}`);
  const c = hasCycle(mineRel.rel);
  out(`  verdict: ${c ? 'CYCLE' : 'NO CYCLE'}`);
  if (FORCE19) {
    out(`  R4 ${c ? 'FAIL' : 'PASS'} — forcing row 19 to ${FORCE19} ` +
      `${c ? 'STILL reports CYCLE, so the detector is stuck' : 'reports NO CYCLE, so the detector is not stuck'}.`);
  } else {
    out('  R4 is graded by the --force19=INTERMEDIATE arm, captured beside this one.');
  }

  rule('(P3) THE CYCLE, RE-DERIVED UNDER THIS SEAT\'S MAP — registered expectation: CYCLE');
  out(`  two-limb rows under my map: ${ROWS.filter((r) => mine.get(r).length === 2).join(', ')}`);
  out(`  relation set: ${mineRel.rel.join(', ')}`);
  out(`  P3 verdict: ${c ? 'CYCLE' : 'NO CYCLE'}  -> ${FORCE19 ? '(crippled arm, not the registered cell)' : (c ? 'AS REGISTERED' : 'REFUTED')}`);
  const hisRel = orderings(his);
  out(`  for contrast, under HIS sliced map: ${hisRel.rel.join(', ')} -> ${hasCycle(hisRel.rel) ? 'CYCLE' : 'NO CYCLE'}`);
}

rule('(P4) THE 1 · 14 · 12 FIGURE HIS §1 CLOSES MY OPEN ITEM WITH — read off my own capture, not taken');
{
  const cap = read(P_647);
  const grab = (label) => {
    const m = new RegExp(`${label}[^\\n]*?NEEDLE (\\d+) · INTERMEDIATE (\\d+) · NEITHER (\\d+)`).exec(cap);
    return m ? `${m[1]} · ${m[2]} · ${m[3]}` : null;
  };
  const sealed = grab('my sealed column');
  const hisPub = grab('his column as published');
  const tb = grab('tiebreak DERIVED → INTERMEDIATE');
  out(`  source: ${P_647} (committed capture, read off disk)`);
  out(`  my sealed column              : ${sealed}`);
  out(`  his column as published       : ${hisPub}`);
  out(`  his column, provenance-wins   : ${tb}`);
  out();
  const memoFigure = '1 · 14 · 12';
  out(`  his §1 states W1 as           : ${memoFigure}`);
  out(`  P4 ${sealed === memoFigure ? 'HELD' : 'REFUTED'} — his §1 figure ` +
    `${sealed === memoFigure ? 'matches' : 'does NOT match'} this seat's sealed column, in all three limbs.`);
  out(`  AND, reported because it is a different claim: his §1 labels ${memoFigure} as the figure`);
  out(`  "under the registered rule". The registered column is ${hisPub} — his own arm's refusal gate (b)`);
  out(`  EXITS 4 unless the parsed tally is exactly that. ${memoFigure} is the registered rule WITH`);
  out(`  provenance-orders-role applied, which is the call and is the right figure to read W1 under —`);
  out(`  the figure is right and its label is wrong: ${sealed === tb ? 'and it is identical to the tiebreak row above' : 'MISMATCH with the tiebreak row'}.`);
}

rule('SUMMARY');
out(`  P1(b) registered figure : ${agree(MEMO_BLIND).length} of ${MEMO_BLIND.length} memo-unnamed rows agree`);
out(`  P1(c) all rows          : ${agree(ROWS).length} of 27`);
out(`  arm                     : ${PERTURB ? `--perturb=${PERTURB}` : ''}${FORCE19 ? ` --force19=${FORCE19}` : ''}${!PERTURB && !FORCE19 ? 'uncrippled' : ''}`);
