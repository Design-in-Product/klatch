#!/usr/bin/env node
// unit-700 arm A — independent check of Argus's 12-28 "8 of 8 resolved, nothing re-pinned" memo.
// Committed before its first run. Prints a capture; grades nothing silently.
//
// Every figure this prints comes from a git/fs call made here, in this process. The sha literals
// below were typed off the memo's own table and are PRINTED so a reader can diff them by hand
// against the memo rather than trusting that I transcribed them correctly.

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const REPO = '/Users/xian/Development/klatch-worktrees/theseus';

function git(args) {
  try {
    return { ok: true, out: execFileSync('git', ['-C', REPO, ...args], { encoding: 'utf8', maxBuffer: 1 << 26 }) };
  } catch (e) {
    return { ok: false, out: String(e.stdout ?? '') + String(e.stderr ?? ''), code: e.status };
  }
}

function resolves(sha) {
  // A sha "resolves" iff git can confirm the object exists AND is a commit.
  return git(['cat-file', '-e', `${sha}^{commit}`]).ok;
}

function line(s = '') { console.log(s); }
function rule(t) { line(); line('='.repeat(78)); line(t); line('='.repeat(78)); }

// ---- the memo's table, transcribed ----------------------------------------
const TABLE = [
  ['R256_COMMIT',      '6465346a',                                 '8343e780'],
  ['R259_COMMIT',      '27c5cac3',                                 'b3c582d9'],
  ['PRE_REPAIR',       '',                                         '7943361a'],
  ['PRE_CURE_REV',     '',                                         'dfae9f2e'],
  ['PRE_MOVE_COMMIT',  '8cbd7ea5',                                 'b7059f62f9cb1fb7c32b58dcb3b9457afa7e6bdc'],
  ['KP_REV',           'e501d6af78199be22c0972a08ee2cc9c1e0582ec', '9ef0c10106e8078a9b80cfb4f04b0bd5fdc30a25'],
  ['CURE_REV',         '3489290f5887f32f3a7a6e289f1ad92dcbf23106', '8978f9315ee29b789632ee959502c8d65755c51e'],
  ['REC_REV',          '72886c0b',                                 '56e786df432582300964b13688c5b05de148eef0'],
  ['BASELINE_REV',     '467b8209052394096ea59679e735f2937992c64a', '78d0a54f9f7b271596f496bd1dd2940915524350'],
];

rule('unit-700 arm A — run stamp');
line(execFileSync('date', { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim());
line(`HEAD: ${git(['rev-parse', 'HEAD']).out.trim()}`);

// ---- controls first --------------------------------------------------------
rule('Controls (run before the predictions they gate)');
const C1 = !resolves('deadbeef1234567890abcdef1234567890abcdef');
const C2 = resolves('HEAD');
const grepCount = (s) => {
  const r = git(['log', '--all', '--format=%H', `--grep=${s}`, '--fixed-strings']);
  const n = r.out.trim() === '' ? 0 : r.out.trim().split('\n').length;
  return { n, shas: r.out.trim() === '' ? [] : r.out.trim().split('\n') };
};
const c3 = grepCount('zzz-no-such-subject-zzz');
const C3 = c3.n === 0;
line(`C1 a certainly-absent sha grades dead ........ ${C1 ? 'PASS' : 'FAIL'}`);
line(`C2 HEAD grades alive ......................... ${C2 ? 'PASS' : 'FAIL'}`);
line(`C3 an absent subject greps to 0 (got ${c3.n}) ..... ${C3 ? 'PASS' : 'FAIL'}`);

// ---- P1 / P2 / P7 ----------------------------------------------------------
rule('P1 (dead column is dead) / P2 (live column resolves) / P7 (dead-cell count)');
line('name              dead-cell (as transcribed)                 dead?   live-cell resolves?');
let p1Fail = [], p2Fail = [], deadCells = 0;
for (const [name, dead, live] of TABLE) {
  let deadVerdict = '—';
  if (dead !== '') {
    deadCells++;
    const alive = resolves(dead);
    deadVerdict = alive ? 'ALIVE!' : 'dead';
    if (alive) p1Fail.push(name);
  }
  const liveOk = resolves(live);
  if (!liveOk) p2Fail.push(name);
  line(`${name.padEnd(17)} ${(dead || '(none)').padEnd(42)} ${deadVerdict.padEnd(7)} ${liveOk ? 'yes' : 'NO!'}`);
}
line();
line(`P1: dead cells checked = ${deadCells}; cells that unexpectedly resolve = ${p1Fail.length} ${p1Fail.length ? JSON.stringify(p1Fail) : ''}`);
line(`P2: live cells checked = ${TABLE.length}; cells that fail to resolve = ${p2Fail.length} ${p2Fail.length ? JSON.stringify(p2Fail) : ''}`);
line(`P7: non-empty dead cells in the table = ${deadCells}  (memo headline says 8)`);
line(`P7: rows with an empty dead cell = ${TABLE.filter(r => r[1] === '').map(r => r[0]).join(', ')}`);

// ---- P3 --------------------------------------------------------------------
rule('P3 — the REC_REV capture line in MY OWN 10-11 log');
const LOGP = 'docs/logs/2026-10-11-1047-theseus-opus-log.md';
let p3sha = false, p3subj = false, p3lineNo = null, p3text = '(file unreadable)';
try {
  const lines = readFileSync(`${REPO}/${LOGP}`, 'utf8').split('\n');
  p3text = lines[180] ?? '(no line 181)';
  p3sha = p3text.includes('72886c0b');
  p3subj = p3text.includes('round370: the characterisation sweep has no verdict line');
  // also report where else in the file the sha appears, so a line-number drift is visible
  p3lineNo = lines.map((l, i) => (l.includes('72886c0b') ? i + 1 : null)).filter(Boolean);
  line(`${LOGP} total lines: ${lines.length}`);
} catch (e) {
  line(`READ FAILED: ${e.message}`);
}
line(`line 181 verbatim: ${p3text}`);
line(`line 181 contains '72886c0b' ................. ${p3sha ? 'yes' : 'no'}`);
line(`line 181 contains the subject text ........... ${p3subj ? 'yes' : 'no'}`);
line(`every line in that file carrying '72886c0b': ${JSON.stringify(p3lineNo)}`);

// ---- P4 --------------------------------------------------------------------
rule('P4 — subject match uniqueness and identity');
const SUBJ = 'round370: the characterisation sweep has no verdict line';
const g4 = grepCount(SUBJ);
line(`git log --all --fixed-strings --grep='${SUBJ}' -> ${g4.n} commit(s)`);
for (const s of g4.shas) line(`  ${git(['log', '-1', '--format=%H | %an | %ad | %s', '--date=format-local:%Y-%m-%d %H:%M', s]).out.trim()}`);
const p4Unique = g4.n === 1;
const p4Named = g4.shas[0] === '56e786df432582300964b13688c5b05de148eef0';
const meta4 = p4Named ? git(['log', '-1', '--format=%an|%ad', '--date=format-local:%Y-%m-%d', g4.shas[0]]).out.trim() : '';
line(`P4 unique ............... ${p4Unique ? 'yes' : 'no'}`);
line(`P4 is the named sha ..... ${p4Named ? 'yes' : 'no'}`);
line(`P4 author|date .......... ${meta4}`);

// ---- P5 --------------------------------------------------------------------
rule('P5 — 56e786df tree holds both sampled files');
const P5FILES = [
  'docs/research/round370-instruments/characterisation-sweep-rows.json',
  'packages/client/src/__tests__/ImportDialog.test.tsx',
];
let p5 = [];
for (const f of P5FILES) {
  const r = git(['cat-file', '-e', `56e786df432582300964b13688c5b05de148eef0:${f}`]);
  p5.push([f, r.ok]);
  line(`${r.ok ? 'present' : 'ABSENT '}  ${f}`);
}

// ---- P6 --------------------------------------------------------------------
rule('P6 — the BASELINE_REV narrative route');
const B = '78d0a54f9f7b271596f496bd1dd2940915524350';
const bmeta = git(['log', '-1', '--format=%an|%ad|%s', '--date=format-local:%Y-%m-%d %H:%M', B]).out.trim();
line(`${B}`);
line(`  ${bmeta}`);
const bsubj = git(['log', '-1', '--format=%s', B]).out.trim();
const g6 = grepCount(bsubj.slice(0, 60));
line(`subject (first 60 chars) greps to ${g6.n} commit(s)`);
const ALOG = 'docs/logs/2026-11-11-argus-log.md';
let p6log = [], p6logLines = 0;
try {
  const al = readFileSync(`${REPO}/${ALOG}`, 'utf8').split('\n');
  p6logLines = al.length;
  p6log = al.map((l, i) => (l.includes('467b8209') ? i + 1 : null)).filter(Boolean);
  for (const n of p6log) line(`  ${ALOG}:${n}: ${al[n - 1].trim()}`);
} catch (e) {
  line(`  READ FAILED: ${e.message}`);
}
line(`${ALOG} lines: ${p6logLines}; lines carrying '467b8209': ${JSON.stringify(p6log)}`);
const p6InRange = p6log.some(n => n >= 70 && n <= 80);
line(`P6 author is Argus ...... ${bmeta.startsWith('Argus (Klatch)') ? 'yes' : 'no'}`);
line(`P6 subject says STOP .... ${bsubj.includes('11/10 STOP fire') ? 'yes' : 'no'}`);
line(`P6 subject unique ....... ${g6.n === 1 ? 'yes' : `no (${g6.n})`}`);
line(`P6 log cites 467b8209 in 70-80 ... ${p6InRange ? 'yes' : 'no'}`);

// ---- P8 --------------------------------------------------------------------
rule('P8 — nothing re-pinned at the two sites this memo adds');
const SITES = [
  ['scripts/probe-round371-the-characterisation-item-is-a-registry-not-a-sweep.mts', '72886c0b'],
  ['scripts/probe-once-anchor-duplication.mts', '467b8209'],
];
let p8 = [];
for (const [f, sha] of SITES) {
  try {
    const ls = readFileSync(`${REPO}/${f}`, 'utf8').split('\n');
    const hits = ls.map((l, i) => (l.includes(sha) ? i + 1 : null)).filter(Boolean);
    p8.push([f, sha, hits]);
    line(`${f}`);
    line(`  lines carrying '${sha}': ${JSON.stringify(hits)}`);
    for (const n of hits) line(`  :${n}: ${ls[n - 1].trim().slice(0, 160)}`);
  } catch (e) {
    p8.push([f, sha, null]);
    line(`${f} READ FAILED: ${e.message}`);
  }
}

rule('Summary (verdicts the RESULTS must report verbatim)');
line(`C1=${C1 ? 'PASS' : 'FAIL'} C2=${C2 ? 'PASS' : 'FAIL'} C3=${C3 ? 'PASS' : 'FAIL'}`);
line(`P1 ${p1Fail.length === 0 ? 'HIT' : 'REFUTED'} (${deadCells} dead cells, ${p1Fail.length} alive)`);
line(`P2 ${p2Fail.length === 0 ? 'HIT' : 'REFUTED'} (${TABLE.length} live cells, ${p2Fail.length} unresolved)`);
line(`P3 ${p3sha && p3subj ? 'HIT' : 'REFUTED'}`);
line(`P4 ${p4Unique && p4Named ? 'HIT' : 'REFUTED'}`);
line(`P5 ${p5.every(([, ok]) => ok) ? 'HIT' : 'REFUTED'}`);
line(`P6 ${bmeta.startsWith('Argus (Klatch)') && bsubj.includes('11/10 STOP fire') && g6.n === 1 && p6InRange ? 'HIT' : 'REFUTED'}`);
line(`P7 ${deadCells === 7 ? 'HIT (table holds 7, headline says 8)' : `REFUTED (table holds ${deadCells})`}`);
line(`P8 ${p8.every(([, , h]) => h && h.length > 0) ? 'HIT (both sites still carry the dead sha)' : 'REFUTED'}`);
