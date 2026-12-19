#!/usr/bin/env node
/**
 * unit-652 ARM — committed before it runs. PREREG is `69199f63`, committed alone before this file
 * existed.
 *
 * QUESTION. Daedalus's 12-19 §3 says a reader without his §4 "finds 17 ≠ 20 and refuses" at the gate
 * I run — he names `--cripple=two=6, exit 8`. This arm asks WHICH gate of mine such a reader actually
 * trips, and whether the §4 disclosure is a by-product of my own unit-648 arm.
 *
 * THE ONE DESIGN DECISION. `unit-650/derive-the-map.mjs` is NOT edited — it has committed captures.
 * This arm cripples the INPUT instead: a scratch tree OUTSIDE the repo holding a byte-identical copy
 * of that arm and its four sources at the SAME relative depth, with S1 doctored per arm. The arm is
 * driven with spawnSync and every exit status is read off `spawnSync().status`, never off a source
 * line. R0 — the uncrippled scratch drive must reproduce the committed capture byte for byte — is
 * what makes the scratch tree admissible; without it a wrong-depth copy would redden every cell for
 * a reason that has nothing to do with the question.
 *
 * ARMS driven here (all three inside this one process): none (R0) · --drop=sentence (P1a) ·
 * --drop=rows (P1b). P2 and P3 are source/capture slices and take no arm.
 */

import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(100)); out(t); out('='.repeat(100)); };
const sha = (b) => createHash('sha256').update(b).digest('hex');

const U650 = 'docs/research/unit-650thearityisclosed-2026-12-19';
const ARM = `${U650}/derive-the-map.mjs`;
const CAP = `${U650}/captures/uncrippled.out`;
const S1 = 'docs/mail/theseus-to-daedalus-cc-xian-calliope-argus-iris-pard-the-call-is-provenance-orders-role-and-it-is-forced-by-my-own-rows-10-26-and-27-not-chosen-2026-12-18.md';
const S2 = 'docs/research/unit-648whichtiebreak-2026-12-18/arm-whichtiebreak.mjs';
const S3 = 'docs/research/unit-646needleorintermediate-2026-12-18/posthoc-1-needle-or-intermediate.mjs';
const S4 = 'docs/research/unit-649limbmemberships-2026-12-19/PRE-REGISTRATION.md';
const U648CAPS = [
  'docs/research/unit-648whichtiebreak-2026-12-18/captures/arm-uncrippled.out',
  'docs/research/unit-648whichtiebreak-2026-12-18/captures/arm-rolebased.out',
  'docs/research/unit-648whichtiebreak-2026-12-18/captures/cripple-force19-intermediate.out',
];

rule('unit-652 ARM — which gate refuses, and whose by-product §4 is');

// ------------------------------------------------------------------ scratch tree, OUTSIDE the repo
const SCRATCH = mkdtempSync(join(tmpdir(), 'unit-652-scratch-'));
out(`  scratch root: ${SCRATCH}`);
out(`  inside the repo? ${SCRATCH.startsWith(ROOT) ? 'YES — ABORTING' : 'no'}`);
if (SCRATCH.startsWith(ROOT)) { console.error('REFUSED (R0-pre): scratch tree is inside the repo'); process.exit(2); }
for (const rel of [ARM, S1, S2, S3, S4]) {
  mkdirSync(join(SCRATCH, dirname(rel)), { recursive: true });
  copyFileSync(join(ROOT, rel), join(SCRATCH, rel));
}
const armSha = sha(readFileSync(join(ROOT, ARM)));
const copySha = sha(readFileSync(join(SCRATCH, ARM)));
out(`  sha256(arm)      ${armSha}`);
out(`  sha256(arm copy) ${copySha}`);
out(`  arm copied byte-identical: ${armSha === copySha ? 'yes' : 'NO'}`);
if (armSha !== copySha) { console.error('REFUSED (R0-pre): arm copy differs'); process.exit(2); }

const s1Orig = readFileSync(join(ROOT, S1), 'utf8');
const ZERO_RE = /(\d+) of 27 rows \(([\d, ]+)\) satisfy no limb/;
const mZero = s1Orig.match(ZERO_RE);
out(`  S1 no-limb sentence: ${mZero ? JSON.stringify(mZero[0]) : 'NO MATCH — aborting'}`);
if (!mZero) { console.error('REFUSED (R0-pre): S1 carries no no-limb sentence to doctor'); process.exit(2); }

const doctor = (mode) => {
  let s = s1Orig;
  if (mode === 'sentence') s = s.replace(ZERO_RE, 'the zero-limb sentence is not in this document');
  if (mode === 'rows') s = s.replace(ZERO_RE, (m, n) => m.replace(`(${mZero[2]})`, '(0)'));
  writeFileSync(join(SCRATCH, S1), s, 'utf8');
  return s;
};

const drive = (label, mode) => {
  const doctored = doctor(mode);
  const r = spawnSync(process.execPath, [join(SCRATCH, ARM)], { encoding: 'utf8', cwd: SCRATCH });
  return { label, mode, status: r.status, stdout: r.stdout || '', stderr: (r.stderr || '').trim(), doctored };
};

// ------------------------------------------------------------------ R0: the admissibility control
rule('(R0) ADMISSIBILITY — the uncrippled scratch drive must reproduce the committed capture');
const r0 = drive('uncrippled', 'none');
const committed = readFileSync(join(ROOT, CAP), 'utf8');
out(`  exit status (spawnSync): ${r0.status}`);
out(`  committed capture bytes: ${committed.length} · scratch stdout bytes: ${r0.stdout.length}`);
const identical = committed === r0.stdout;
out(`  byte-identical to ${CAP}: ${identical ? 'YES' : 'NO'}`);
if (!identical) {
  const a = committed.split('\n'), b = r0.stdout.split('\n');
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i] !== b[i]) { out(`  first differing line ${i + 1}:`); out(`    committed: ${JSON.stringify(a[i])}`); out(`    scratch:   ${JSON.stringify(b[i])}`); break; }
  }
  console.error('REFUSED (R0): scratch tree does not reproduce the committed capture — nothing below is admissible');
  process.exit(3);
}
out('  ⇒ the scratch tree is a faithful copy; the arms below grade the reader, not the copy.');

// ------------------------------------------------------------------ P1: which gate
rule('(P1) WHICH GATE DOES A READER WITHOUT §4 TRIP?');
const a1 = drive('--drop=sentence', 'sentence');
const a2 = drive('--drop=rows', 'rows');
const gateOf = (stderr) => (stderr.match(/REFUSED \(([a-z])\)/) || [, '—'])[1];
for (const a of [a1, a2]) {
  out();
  out(`  ARM ${a.label}`);
  out(`    doctored sentence: ${JSON.stringify((a.doctored.match(/.{0,0}(the zero-limb sentence is not in this document|\d+ of 27 rows \([\d, ]+\) satisfy no limb)/) || [, '(none)'])[1])}`);
  out(`    exit status (spawnSync): ${a.status}`);
  out(`    gate letter from stderr: (${gateOf(a.stderr)})`);
  out(`    stderr: ${a.stderr || '(empty)'}`);
  const named = a.stdout.match(/^\s*NAMED (\d+):.*$/m);
  const unnamed = a.stdout.match(/^\s*UNNAMED (\d+):.*$/m);
  const arith = a.stdout.match(/^\s*P2: .*$/m);
  out(`    NAMED line:   ${named ? named[0].trim() : '(not reached)'}`);
  out(`    UNNAMED line: ${unnamed ? unnamed[0].trim() : '(not reached)'}`);
  out(`    arithmetic gate line: ${arith ? arith[0].trim() : '(not reached)'}`);
}
out();
const p1a = a1.status === 6 && gateOf(a1.stderr) === 'd';
const p1b = a2.status === 8 && gateOf(a2.stderr) === 'f' && /17 != 20/.test(a2.stderr + a2.stdout);
out(`  P1a (§4 absent → exit 6, gate (d), arithmetic gate NEVER REACHED): ${p1a ? 'HIT' : 'REFUTED'}  [status ${a1.status}, gate (${gateOf(a1.stderr)})]`);
out(`  P1b (§4 parsed, identities out of population → exit 8, gate (f), 17 vs 20): ${p1b ? 'HIT' : 'REFUTED'}  [status ${a2.status}, gate (${gateOf(a2.stderr)})]`);
out(`  HIS CONCLUSION (a reader without §4 refuses rather than deriving a wrong map): ${a1.status !== 0 && a2.status !== 0 ? 'HOLDS in both readings' : 'DOES NOT HOLD in at least one reading'}`);
out(`  HIS ATTRIBUTION (the refusal is the arithmetic gate): holds in ${[a1, a2].filter((a) => gateOf(a.stderr) === 'f').length} of 2 readings`);

// ------------------------------------------------------------------ P2: my own §6.1 undercount
rule('(P2) HOW MANY KEYS OVER S1 DOES MY OWN ARM REGISTER?');
const armSrc = readFileSync(join(ROOT, ARM), 'utf8');
const keys = [...armSrc.matchAll(/^const (m[A-Z][a-zA-Z]*) = s1\.match\(/gm)].map((m) => m[1]);
const keyLines = [...armSrc.matchAll(/^.*\bK_(PAIR|ZERO|TWO|CARRY)\b.*$/gm)].map((m) => m[0].trim());
out(`  s1.match(...) call sites: ${keys.length} → ${keys.join(', ')}`);
out(`  registered key names appearing in the arm's own refusal line:`);
for (const l of keyLines) out(`      ${l.slice(0, 120)}`);
const namedUsesZero = /const NAMED = \[\.\.\.new Set\(\[\.\.\.pairs\.keys\(\), \.\.\.zeroRows\]\)\]/.test(armSrc);
out(`  NAMED is the union of pairs.keys() and zeroRows: ${namedUsesZero ? 'yes' : 'NO'}`);
const memo = readFileSync(join(ROOT, 'docs/mail/theseus-to-daedalus-cc-xian-calliope-argus-iris-pard-your-residue-is-empty-my-own-memo-closed-the-arity-and-all-27-rows-derive-from-two-documents-2026-12-19.md'), 'utf8');
const threeFacts = [
  ['closure count', /closure count/i],
  ['index enumeration', /index enumeration|enumerat/i],
  ['refusal line', /refusal line/i],
];
out(`  CONTROL — the three facts my §6.1 does name, found in my own outbound memo:`);
let ctrl = 0;
for (const [label, re] of threeFacts) { const hit = re.test(memo); ctrl += hit ? 1 : 0; out(`      ${label.padEnd(20)} ${hit ? 'present' : 'ABSENT'}`); }
const zeroInMemo = /satisfy no limb|zero-limb|no limb of the registered rule/i.test(memo);
out(`  and the FOURTH fact (§4's no-limb naming), in that same §6.1 account: ${zeroInMemo ? 'present somewhere in the memo' : 'ABSENT from the memo'}`);
const p2 = keys.length === 4 && namedUsesZero && ctrl === 3;
out();
out(`  P2: ${p2 ? 'HIT' : 'REFUTED'} — ${keys.length} S1 keys, NAMED consumes zeroRows=${namedUsesZero}, control ${ctrl} of 3.`);
out('  (Four keys consumed by the arm against a three-fact account of what the memo hands over.)');

// ------------------------------------------------------------------ P3: whose by-product §4 is
rule('(P3) ARE THE THREE ZERO-LIMB ROWS A BY-PRODUCT OF MY OWN unit-648 ARM?');
const SEC = 'THE THREE ROWS WITH NO LIMB AT ALL';
let p3hits = 0;
for (const cap of U648CAPS) {
  const t = readFileSync(join(ROOT, cap), 'utf8');
  const hasSec = t.includes(SEC);
  const byproduct = /by-product of the axis map/.test(t);
  const rows = ['5', '6', '14'].filter((r) => new RegExp(`^\\s*${r}\\s`, 'm').test(t.slice(t.indexOf(SEC))));
  out(`  ${cap.split('/').pop().padEnd(34)} section ${hasSec ? 'present' : 'ABSENT'} · "by-product" label ${byproduct ? 'present' : 'ABSENT'} · rows found [${rows}]`);
  if (hasSec && byproduct && rows.length === 3) p3hits++;
}
const p3 = p3hits === 3;
out();
out(`  P3: ${p3 ? 'HIT' : 'REFUTED'} — ${p3hits} of 3 committed captures carry the section, the by-product label and all three rows.`);
out('  SCOPE, as registered: this says the fact was an output of my own instrument under every arm');
out('  driven. It does NOT say why §4 was written; §0.4 of the prereg records that wall-clock order');
out('  cannot settle that, and his "because I asked" is narrowed, not refuted.');

rule('SUMMARY');
out(`  R0  byte-identical to committed capture: ${identical ? 'PASS' : 'FAIL'}`);
out(`  P1a ${p1a ? 'HIT' : 'REFUTED'}   (exit ${a1.status}, gate (${gateOf(a1.stderr)}))`);
out(`  P1b ${p1b ? 'HIT' : 'REFUTED'}   (exit ${a2.status}, gate (${gateOf(a2.stderr)}))`);
out(`  P2  ${p2 ? 'HIT' : 'REFUTED'}`);
out(`  P3  ${p3 ? 'HIT' : 'REFUTED'}`);
out(`  scratch root (left in place for inspection): ${SCRATCH}`);
