#!/usr/bin/env node
/**
 * unit-706 arm A — can a content key separate a genuine `git blame` row from this
 * census's own diagnostic artefact?
 *
 * PREREG: docs/research/unit-706-.../PREREG.md, committed as 2b5ac2ab BEFORE this file existed.
 *
 * READ ORDER MATTERS AND IS THE FINDING (PREREG §5): the census reads the tracked tree
 * FIRST, then writes its capture. The capture it writes is itself a K2 candidate, which is
 * why the population grew between unit-704 and now.
 *
 * The repo root is pinned to `git rev-parse --show-toplevel`, NOT to cwd — unit-704 leg 1
 * censused exactly one file because `git ls-files` is cwd-relative and the arm ran from the
 * unit directory. That defect is repaired here by construction.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();

const out = [];
const say = (s = '') => { out.push(s); console.log(s); };

const stamp = execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], {
  encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' },
}).trim();

say(`unit-706 arm A — content keys vs. the census's own artefact`);
say(`run: ${stamp}`);
say(`REPO (pinned to toplevel, never cwd): ${REPO}`);
say('');

// ---------------------------------------------------------------- keys (PREREG §1, verbatim)

const K2        = /^\s*\^?[0-9a-f]{7,40}\s+\(/;                 // unit-704's loose shape
const K5_NAIVE  = /\(([^)]*)\)/;                                // paren field "as anyone would write it"
const ISO_DATE  = /\d{4}-\d{2}-\d{2}/;
const K6_LINENO = /\s\d+\)/;                                    // blame's line-number field

const k2       = (line) => K2.test(line);
const k5naive  = (line) => { const m = line.match(K5_NAIVE); return m ? ISO_DATE.test(m[1]) : false; };
const k5date   = (line) => ISO_DATE.test(line.replace(/^\s*\^?[0-9a-f]{7,40}/, ''));
const k6lineno = (line) => K6_LINENO.test(line.replace(/^\s*\^?[0-9a-f]{7,40}/, ''));
const k7path   = (path) => /^docs\/research\/unit-[^/]*\/captures\//.test(path);

// ---------------------------------------------------------------- C3: the KP is SLICED, never typed

say('## C3 — known positives sliced off their own bytes (never retyped)');
const KP_FILE = 'docs/research/round79-the-join-is-not-what-carries-it-2026-08-23.md';
const KP_LINE_NO = 64;                                          // 1-indexed, from §0.3 recon
const kpAll = readFileSync(join(REPO, KP_FILE), 'utf8').split('\n');
const KP = kpAll[KP_LINE_NO - 1];
say(`  ${KP_FILE}:${KP_LINE_NO}`);
say(`  bytes: ${JSON.stringify(KP)}`);
const kpNested = (KP.match(/\(/g) || []).length >= 2;
say(`  K2=${k2(KP)}  K5-naive=${k5naive(KP)}  K5-date=${k5date(KP)}  K6-lineno=${k6lineno(KP)}`);
say(`  nested '(' present: ${kpNested}  (first ')' at offset ${KP.indexOf(')')}, first date at ${KP.search(ISO_DATE)})`);
const k5naiveCapture = KP.match(K5_NAIVE);
say(`  K5-naive's extracted field: ${JSON.stringify(k5naiveCapture ? k5naiveCapture[1] : null)}`);
say('');

// ---------------------------------------------------------------- C1 / C2 / C4: planted fixtures
// Planted OUTSIDE the tracked population: held in memory only, never written to a tracked path.

say('## C1/C2/C4 — planted fixtures, in memory only (outside the censused population)');
const FRESH = execFileSync('git', ['blame', '-L', '1,1', 'HEAD', '--', 'CLAUDE.md'],
  { cwd: REPO, encoding: 'utf8' }).split('\n')[0];
say(`  C1 fresh blame row, generated now: ${JSON.stringify(FRESH)}`);
const c1 = { K2: k2(FRESH), k5date: k5date(FRESH), k6lineno: k6lineno(FRESH) };
say(`     K2=${c1.K2}  K5-date=${c1.k5date}  K6-lineno=${c1.k6lineno}`);
const C1_PASS = c1.K2 && c1.k5date && c1.k6lineno;
say(`     C1 ${C1_PASS ? 'PASS' : 'FAIL — a key that misses a live row is dead and its figures are unreadable'}`);

const ARTEFACT = '596dd9a2a2 (10)  27 site(s) in 1 file(s)';
say(`  C2 planted artefact row: ${JSON.stringify(ARTEFACT)}`);
const c2 = { K2: k2(ARTEFACT), k5date: k5date(ARTEFACT), k6lineno: k6lineno(ARTEFACT) };
say(`     K2=${c2.K2}  K5-date=${c2.k5date}  K6-lineno=${c2.k6lineno}`);
const C2_PASS = c2.K2 && !c2.k5date && !c2.k6lineno;
say(`     C2 ${C2_PASS ? 'PASS' : 'FAIL — a content key that admits the artefact does not separate the classes'}`);

// C4: K5-naive must accept a NON-nested author field, or P2 is unreadable.
const c4 = k5naive(FRESH);
const freshNested = (FRESH.match(/\(/g) || []).length >= 2;
say(`  C4 K5-naive on the fresh row (author field NOT nested: ${!freshNested}): ${c4}`);
say(`     C4 ${c4 ? 'PASS — K5-naive works when nothing nests, so P2 isolates nesting' : 'FAIL — P2 is unreadable, K5-naive is broken for some other reason'}`);
say('');

// ---------------------------------------------------------------- the census (reads tree BEFORE writing capture)

say('## Census — K2 over every tracked file (read BEFORE this arm writes its own capture)');
const tracked = execFileSync('git', ['ls-files'], { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 })
  .split('\n').filter(Boolean);
say(`  tracked files listed: ${tracked.length}`);

let readOk = 0, skippedNul = 0, unreadable = 0;
const hits = [];
for (const rel of tracked) {
  let src;
  try { src = readFileSync(join(REPO, rel), 'utf8'); } catch { unreadable++; continue; }
  if (src.includes('\u0000')) { skippedNul++; continue; }        // same screen as unit-704, for comparability
  readOk++;
  const lines = src.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!k2(line)) continue;
    hits.push({ path: rel, lineNo: i + 1, line });
  }
}
say(`  read as text: ${readOk}   skipped (NUL): ${skippedNul}   unreadable: ${unreadable}`);
say(`  K2 candidate lines: ${hits.length}   (unit-704 leg 2 recorded 14, over 10423 tracked files)`);
say('');

// ---------------------------------------------------------------- classify every candidate

say('## Every K2 candidate, with all four keys — no head-truncation');
const rows = hits.map((h) => ({
  ...h,
  k5naive: k5naive(h.line),
  k5date: k5date(h.line),
  k6lineno: k6lineno(h.line),
  k7path: k7path(h.path),
  genuine: null,   // filled below
}));

// GENUINE is defined by the KP's own token set, established by unit-704 and NOT re-derived here:
// the two rows of the 08-23 capture. A row is genuine iff it is a copy of one of those two rows.
const GENUINE_TOKENS = ['e8262efe', 'd17ef553'];
for (const r of rows) {
  const tok = (r.line.match(/^\s*\^?([0-9a-f]{7,40})/) || [])[1] || '';
  // A copy of the capture carries the token AND blame's own trailing line number.
  r.genuine = GENUINE_TOKENS.includes(tok) && /\s\d+\)/.test(r.line);
}

for (const r of rows) {
  say(`  ${r.path}:${r.lineNo}`);
  say(`     ${JSON.stringify(r.line.length > 120 ? r.line.slice(0, 120) + '…' : r.line)}`);
  say(`     genuine=${r.genuine}  K5-naive=${r.k5naive}  K5-date=${r.k5date}  K6-lineno=${r.k6lineno}  K7-path=${r.k7path}`);
}
say('');

// ---------------------------------------------------------------- scoring

const genuine = rows.filter((r) => r.genuine);
const artefact = rows.filter((r) => !r.genuine);

const score = (name, fn) => {
  const tp = genuine.filter(fn).length, fn_ = genuine.length - tp;
  const fp = artefact.filter(fn).length, tn = artefact.length - fp;
  const prec = tp + fp === 0 ? null : tp / (tp + fp);
  const rec = genuine.length === 0 ? null : tp / genuine.length;
  say(`  ${name.padEnd(10)} TP=${tp} FN=${fn_} FP=${fp} TN=${tn}  precision=${prec === null ? 'n/a' : prec.toFixed(3)}  recall=${rec === null ? 'n/a' : rec.toFixed(3)}`);
  return { tp, fn: fn_, fp, tn, prec, rec };
};

say('## Scoring, genuine vs. artefact');
say(`  genuine rows: ${genuine.length}   artefact/prose rows: ${artefact.length}`);
const sNaive = score('K5-naive', (r) => r.k5naive);
const sDate  = score('K5-date',  (r) => r.k5date);
const sLineno= score('K6-lineno',(r) => r.k6lineno);
const sPath  = score('K7-path',  (r) => !r.k7path);   // K7 used as "keep what is NOT under captures/"
say('');

// ---------------------------------------------------------------- P4: how many distinct paths are a census's own output

const artefactPaths = [...new Set(artefact.map((r) => r.path))].sort();
const ownOutputPaths = artefactPaths.filter((p) => /^docs\/research\/unit-/.test(p));
say('## P4 — distinct tracked paths contributing artefact candidates');
say(`  distinct artefact paths: ${artefactPaths.length}`);
for (const p of artefactPaths) say(`     ${/^docs\/research\/unit-/.test(p) ? 'OWN-UNIT ' : '         '}${p}`);
say(`  of those, under docs/research/unit-*: ${ownOutputPaths.length}`);
say('');

// ---------------------------------------------------------------- verdicts

say('## Verdicts (each printed with the figure it rests on, and NOT ANDed with completeness)');

const p1Delta = hits.length - 14;
const newGenuine = genuine.length - 7;
say(`  P1 (K2 > 14 and every added line is artefact/prose): candidates=${hits.length} (delta ${p1Delta >= 0 ? '+' : ''}${p1Delta}), genuine=${genuine.length}`);
say(`     ${p1Delta > 0 && newGenuine === 0 ? 'HIT' : p1Delta <= 0 ? 'REFUTED — the population did not grow' : 'REFUTED — a new genuine row appeared'}`);

say(`  P2 (K5-naive rejects the nested known positive): KP nested=${kpNested}, K5-naive(KP)=${k5naive(KP)}, C4=${c4}`);
say(`     ${!c4 ? 'NOT READABLE — C4 failed' : (kpNested && !k5naive(KP)) ? 'HIT' : 'REFUTED'}`);
say(`     K5-naive recall over genuine rows: ${sNaive.rec === null ? 'n/a' : sNaive.rec.toFixed(3)} (${sNaive.tp} of ${genuine.length})`);

const p3 = sDate.prec === 1 && sDate.rec === 1 && sLineno.prec === 1 && sLineno.rec === 1;
say(`  P3 (K5-date and K6-lineno both precision 1.0 and recall 1.0): date p=${sDate.prec} r=${sDate.rec}, lineno p=${sLineno.prec} r=${sLineno.rec}`);
say(`     ${!C1_PASS || !C2_PASS ? 'NOT READABLE — a control failed' : p3 ? 'HIT' : 'REFUTED'}`);

say(`  P4 (>=2 distinct paths are some unit's own census output): ${ownOutputPaths.length}`);
say(`     ${ownOutputPaths.length >= 2 ? 'HIT' : 'REFUTED'}`);

say(`  P5 (genuine still exactly 7): ${genuine.length}`);
say(`     ${genuine.length === 7 ? 'HIT' : 'REFUTED — drifted from unit-704'}`);
say('');

say('## Controls');
say(`  C1 planted fresh blame row matches all three keys: ${C1_PASS ? 'PASS' : 'FAIL'}`);
say(`  C2 planted artefact matches K2 only:               ${C2_PASS ? 'PASS' : 'FAIL'}`);
say(`  C3 KP sliced from ${KP_FILE}:${KP_LINE_NO}, not typed: PASS by construction`);
say(`  C4 K5-naive accepts a non-nested author field:     ${c4 ? 'PASS' : 'FAIL'}`);

// ---------------------------------------------------------------- write capture LAST (PREREG §5)
mkdirSync(join(HERE, 'captures'), { recursive: true });
writeFileSync(join(HERE, 'captures', 'arm-a.txt'), out.join('\n') + '\n');
say('');
say(`capture written AFTER the census read the tree: captures/arm-a.txt`);
say('  (this file is itself a future K2 candidate — that is the finding, not an accident)');
