#!/usr/bin/env node
/**
 * unit-716 — arm for K-DIRECTION. PREREG: ./PREREG.md (pushed as 43a2d290 before this existed).
 *
 * Extends unit-715's K-SHINGLE with the direction filter:
 *     report sh  iff  earliest_session_stamp(sh) < first_commit_date(F)
 *
 * Unlike unit-715, two of the four scanned inputs are REAL TRACKED FILES, read-only. That is what
 * puts the `excluding F` clause and the real `git log` date provider under grade for the first time.
 *
 * Constraints carried from unit-715 and unchanged:
 *   - opens NOTHING under ~/.claude/projects; the session side is a JSONL this arm writes
 *   - mints its own novel sentences at run time, so committing this file commits no known positive
 *   - prints no fixture sentence and NO SPAN OF A TRACKED FILE (P6) — a direction instrument that
 *     prints the matching span has published the thing it was measuring
 *   - writes its first line from its own clock, so the drive is stamped inside the artefact
 *     (unit-715's capture carried no timestamp; that defect is fixed here, not re-explained)
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const W = 12; // arbitrary, as in unit-715. Still not a measured value.
const OUT = [];
const say = (s = '') => { OUT.push(s); console.log(s); };
const git = (args) => execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 });

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const REV = git(['rev-parse', 'HEAD']).trim();

const words = (t) => t.toLowerCase().replace(/[^a-z0-9\s]+/g, ' ').split(/\s+/).filter(Boolean);
function* shingles(text) {
  const w = words(text);
  for (let i = 0; i + W <= w.length; i++) yield w.slice(i, i + W).join(' ');
}

const LEX = ('lantern harbour gradient thimble orchard varnish pelican sandstone ribbon quarry meadow ' +
  'cobalt driftwood plinth marigold trellis anvil saffron juniper cedar lintel bramble kestrel alcove').split(' ');
function mint(nonce, n = 24) {
  let h = 2166136261 ^ nonce; const o = [];
  for (let i = 0; i < n; i++) { h = Math.imul(h ^ (i + 1), 16777619) >>> 0; o.push(LEX[h % LEX.length]); }
  return o.join(' ');
}
const NONCE = (Date.now() ^ process.pid) >>> 0;

// -------------------------------------------------------------- the real date provider, under grade
function firstCommitDate(rel) {
  const lines = git(['log', '--diff-filter=A', '--format=%aI', '--', rel]).trim().split('\n').filter(Boolean);
  return lines.length ? lines[lines.length - 1] : null; // oldest add; null means UNAVAILABLE, not "today"
}

// -------------------------------------------------------------- ephemeral corpus
const EPH = fs.mkdtempSync(path.join(os.tmpdir(), 'u716-'));
const SCAN = path.join(EPH, 'scanned'); const SESS = path.join(EPH, 'sessions');
fs.mkdirSync(SCAN); fs.mkdirSync(SESS);

const S_KP = mint(NONCE + 1);
const S_DIR = mint(NONCE + 2);
fs.writeFileSync(path.join(SCAN, 'f-kp.txt'), S_KP + '\n');
fs.writeFileSync(path.join(SCAN, 'f-direction.txt'), S_DIR + '\n');

// Spans taken from two real tracked files, read at run time. Never printed.
const TRACKED_A = 'CLAUDE.md', TRACKED_B = 'docs/PREMISE.md';
const spanOf = (rel) => words(fs.readFileSync(path.join(REPO, rel), 'utf8')).slice(300, 300 + 40).join(' ');
const S_TA = spanOf(TRACKED_A), S_TB = spanOf(TRACKED_B);

const EPOCH = Date.now();
const ISO = (ms) => new Date(ms).toISOString();
const DAY = 86400000;

const SCANNED = [
  { label: 'f-kp.txt',        abs: path.join(SCAN, 'f-kp.txt'),        rel: null,      date: ISO(EPOCH) },
  { label: 'f-direction.txt', abs: path.join(SCAN, 'f-direction.txt'), rel: null,      date: ISO(EPOCH) },
  { label: TRACKED_A,         abs: path.join(REPO, TRACKED_A),         rel: TRACKED_A, date: firstCommitDate(TRACKED_A) },
  { label: TRACKED_B,         abs: path.join(REPO, TRACKED_B),         rel: TRACKED_B, date: firstCommitDate(TRACKED_B) },
];

// Session side. Stamps chosen per row so the direction filter has something to decide.
const rec = (iso, text) => JSON.stringify({
  type: 'assistant', uuid: 'eph', timestamp: iso,
  message: { role: 'assistant', content: [{ type: 'text', text }] },
});
const dateA = SCANNED[2].date, dateB = SCANNED[3].date;
fs.writeFileSync(path.join(SESS, 'eph.jsonl'), [
  rec(ISO(EPOCH - DAY), S_KP),   // BEFORE f-kp.txt's injected date        -> must be reported
  rec(ISO(EPOCH + DAY), S_DIR),  // AFTER f-direction.txt's injected date  -> must be suppressed
  // CLAUDE.md's own text, read into a session LONG AFTER the file was committed. This is the shape
  // most of docs/ has, and it is what `excluding F` leaves unprotected.
  rec(ISO(Date.parse(dateA) + 90 * DAY), S_TA),
  // docs/PREMISE.md's text, in a session BEFORE the file was committed. The real-leak shape.
  rec(ISO(Date.parse(dateB) - 90 * DAY), S_TB),
].join('\n') + '\n');

// -------------------------------------------------------------- the key
const A = new Map(); // shingle -> Map(label -> count)
for (const s of SCANNED) {
  const body = fs.readFileSync(s.abs, 'utf8');
  for (const sh of shingles(body)) {
    if (!A.has(sh)) A.set(sh, new Map());
    const m = A.get(sh); m.set(s.label, (m.get(s.label) || 0) + 1);
  }
}
const B = new Set(); const stamps = new Map();
for (const line of fs.readFileSync(path.join(SESS, 'eph.jsonl'), 'utf8').split('\n')) {
  if (!line.trim()) continue;
  const o = JSON.parse(line);
  for (const b of o.message.content) for (const sh of shingles(b.text)) {
    B.add(sh);
    if (!stamps.has(sh) || o.timestamp < stamps.get(sh)) stamps.set(sh, o.timestamp);
  }
}
const cand = new Map();
for (const [sh, files] of A) if (B.has(sh)) cand.set(sh, files);

// One stream of the tracked tree; record WHICH tracked files derive each candidate, so the
// per-file `excluding F` exclusion is derivable without a second pass.
const TEXTISH = /\.(md|txt|ts|tsx|js|mjs|cjs|json|yml|yaml|html|css|sql|sh)$/i;
const derivers = new Map([...cand.keys()].map((sh) => [sh, new Set()]));
const trackedList = git(['ls-files', '-z']).split('\0').filter((p) => p && TEXTISH.test(p));
let readCount = 0, unreadable = 0;
for (const rel of trackedList) {
  let body; try { body = fs.readFileSync(path.join(REPO, rel), 'utf8'); } catch { unreadable++; continue; }
  readCount++;
  for (const sh of shingles(body)) { const d = derivers.get(sh); if (d) d.add(rel); }
}

/** @param excludeF honour the `excluding F` clause (true) or ignore it (false, P3's foil) */
function run({ excludeF, direction }) {
  const per = new Map();
  for (const s of SCANNED) {
    let n = 0;
    for (const [sh, files] of cand) {
      if (!files.has(s.label)) continue;
      const d = derivers.get(sh);
      const derivedByOthers = [...d].some((r) => r !== s.rel);
      if (excludeF ? derivedByOthers : d.size > 0) continue;              // subtraction
      if (direction) {
        if (!s.date) continue;                                            // no date -> cannot judge
        if (!(Date.parse(stamps.get(sh)) < Date.parse(s.date))) continue; // the filter
      }
      n += files.get(s.label);
    }
    per.set(s.label, n);
  }
  return per;
}
const raw = run({ excludeF: true, direction: false });
const dir = run({ excludeF: true, direction: true });
const noExcl = run({ excludeF: false, direction: false });

// -------------------------------------------------------------- report
say(`unit-716 — K-DIRECTION arm · ${new Date().toISOString()} · W=${W} (arbitrary) · rev ${REV.slice(0, 8)}`);
say(`  scanned root : ${SCAN}  (+ two TRACKED files read read-only, named below)`);
say(`  session root : ${SESS}   <-- NOT ~/.claude/projects, which this arm never opens`);
say(`  tracked stream: ${trackedList.length} matched · ${readCount} read · ${unreadable} unreadable`);
say(`  candidates before any subtraction: ${cand.size}`);
say('');
say(`  ${'scanned file'.padEnd(18)} ${'noExcl'.padStart(7)} ${'raw'.padStart(5)} ${'dir'.padStart(5)}  first_commit_date(F)        session stamp vs that date`);
for (const s of SCANNED) {
  const shs = [...cand.keys()].filter((sh) => cand.get(sh).has(s.label));
  const st = shs.map((sh) => stamps.get(sh)).sort()[0];
  const rel = st && s.date ? (Date.parse(st) < Date.parse(s.date) ? 'session EARLIER' : 'session LATER') : '—';
  say(`  ${s.label.padEnd(18)} ${String(noExcl.get(s.label)).padStart(7)} ${String(raw.get(s.label)).padStart(5)} ${String(dir.get(s.label)).padStart(5)}  ${(s.date || 'UNAVAILABLE').padEnd(27)} ${rel}`);
}
say('');
say(`  tracked files deriving each planted span (so a 0 row is interpretable):`);
for (const s of SCANNED) {
  const shs = [...cand.keys()].filter((sh) => cand.get(sh).has(s.label));
  const others = new Set(); for (const sh of shs) for (const r of derivers.get(sh)) if (r !== s.rel) others.add(r);
  say(`    ${s.label.padEnd(18)} derived by ${others.size} tracked file(s) OTHER than itself`);
}
say('');

const rows = [];
const g = (id, ok, note) => rows.push({ id, v: ok ? 'HIT' : 'REFUTED', note });
g('P1', dir.get('f-kp.txt') >= 1, `ephemeral leak reported: ${dir.get('f-kp.txt')} (>=1)`);
g('P2', dir.get('f-direction.txt') === 0 && raw.get('f-direction.txt') === raw.get('f-kp.txt'),
  `file-origin suppressed: dir=${dir.get('f-direction.txt')} (0 required) with pre-filter ${raw.get('f-direction.txt')} = kp's ${raw.get('f-kp.txt')}`);
g('P3', noExcl.get(TRACKED_A) === 0 && raw.get(TRACKED_A) > 0,
  `excluding F is live on a tracked F: without it ${noExcl.get(TRACKED_A)} (0 = self-annihilation), with it ${raw.get(TRACKED_A)} (>0)`);
g('P4', SCANNED.slice(2).every((s) => s.date && !Number.isNaN(Date.parse(s.date))),
  `real date provider: ${SCANNED.slice(2).map((s) => `${s.label}=${s.date}`).join(' · ')}`);
g('P5', dir.get(TRACKED_A) === 0 && dir.get(TRACKED_B) > 0,
  `direction saves excluding F: authored-then-read ${TRACKED_A} -> ${dir.get(TRACKED_A)} (0 required); leak-shaped ${TRACKED_B} -> ${dir.get(TRACKED_B)} (>0 required)`);
for (const r of rows) OUT.push(`  ${r.id} ${r.v} ${r.note}`);
const blob = OUT.join('\n');
const leaks = Object.entries({ kp: S_KP, dir: S_DIR, trackedA: S_TA, trackedB: S_TB })
  .filter(([, s]) => blob.includes(s) || blob.includes(words(s).join(' ')));
g('P6', leaks.length === 0, leaks.length === 0
  ? 'no minted sentence and no tracked span occurs in this arm\'s own output'
  : `LEAKED: ${leaks.map(([k]) => k).join(', ')}`);
const during = fs.existsSync(EPH); fs.rmSync(EPH, { recursive: true, force: true });
g('P7', during && !fs.existsSync(EPH), `ephemeral root present during (${during}), absent at exit (${!fs.existsSync(EPH)})`);

console.log('  verdicts:');
for (const r of rows) console.log(`  ${r.id}  ${r.v.padEnd(8)} ${r.note}`);
console.log('');
console.log(`  ${rows.filter((r) => r.v === 'HIT').length} HIT · ${rows.filter((r) => r.v === 'REFUTED').length} REFUTED  of ${rows.length}`);
console.log(`  ephemeral root (now absent, path printed so it is checkable from outside): ${EPH}`);
process.exit(rows.some((r) => r.v === 'REFUTED') ? 1 : 0);
