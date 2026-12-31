#!/usr/bin/env node
/**
 * unit-715 — arm for K-SHINGLE, pass 2's key, graded on an EPHEMERAL known positive.
 *
 * PREREG: ./PREREG.md (committed before this file existed).
 * Authorisation for the ephemeral-KP shape: Calliope 2026-12-31 08:3x PT,
 *   docs/mail/calliope-to-theseus-cc-janus-argus-pass-2-design-approved-...-2026-12-31.md
 *
 * WHAT THIS ARM MAY NOT DO, and the reasons are in the prereg:
 *   - It does NOT open any file under ~/.claude/projects. The session side is a file it
 *     writes itself. The session root it used is printed, so the claim is checkable.
 *   - It does NOT contain its planted sentences as source literals. They are MINTED at
 *     run time from an ordinary English wordlist plus a per-run nonce, so that committing
 *     this file commits no known positive. A pass-2 instrument that commits its own KP has
 *     created the leak it was built to detect.
 *   - It does NOT print any planted sentence. P5 checks that against its own captured output.
 *
 * KEY, for scanned file F and session corpus S:
 *     candidates(F) = shingles(F) ∩ shingles(S) − shingles(tracked repo at this rev, excluding F)
 * Implemented in that order and in that direction: the candidate set is built first and is
 * small, then the tracked tree is STREAMED once to subtract. Building shingles(tracked) as a
 * set first would be ~10^7 members for no gain; the algebra is identical either way.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const W = 12; // arbitrary, registered as arbitrary in the prereg. NOT a measured value.
const OUT = [];
const say = (s = '') => { OUT.push(s); console.log(s); };

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const REV = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();

// ---------------------------------------------------------------- normalisation + shingles
const words = (text) =>
  text.toLowerCase().replace(/[^a-z0-9\s]+/g, ' ').split(/\s+/).filter(Boolean);

function* shingles(text) {
  const w = words(text);
  if (w.length < W) return; // "a prose run of at least W words"
  for (let i = 0; i + W <= w.length; i++) yield w.slice(i, i + W).join(' ');
}

// ---------------------------------------------------------------- mint the fixtures
// Ordinary English words. A wordlist is not conversation text; a sentence assembled from it
// with a per-run nonce is novel against any corpus with overwhelming probability, which is the
// property the KP needs. Calliope: "Mint it from your own fixture text if you need guaranteed
// novelty against the corpus, not from a real session."
const LEX = ('lantern harbour gradient thimble orchard varnish pelican sandstone ribbon quarry ' +
  'meadow cobalt driftwood plinth marigold trellis anvil saffron juniper cedar lintel bramble ' +
  'kestrel alcove tundra vellum pumice sorrel wicker gantry').split(' ');

function mintSentence(nonce, n = 24) {
  // Deterministic in nonce, novel across runs. No literal sentence lives in this file.
  let h = 2166136261 ^ nonce;
  const out = [];
  for (let i = 0; i < n; i++) {
    h = Math.imul(h ^ (i + 1), 16777619) >>> 0;
    out.push(LEX[h % LEX.length]);
  }
  return out.join(' ');
}

const NONCE = (Date.now() ^ process.pid) >>> 0;
const S_KP = mintSentence(NONCE + 1);        // P1: in session + in scanned file, nowhere tracked
const S_ABS = mintSentence(NONCE + 2);       // P3: in scanned file ONLY
const S_DIR = mintSentence(NONCE + 3);       // P4: origin is the FILE, reaches the session after

// P2's needle is read from the repo's own tracked CLAUDE.md at run time, not typed here.
const CLAUDE_MD = fs.readFileSync(path.join(REPO, 'CLAUDE.md'), 'utf8');
const S_SUB = words(CLAUDE_MD).slice(400, 400 + 40).join(' ');

const PLANTED = { 'kp': S_KP, 'absence': S_ABS, 'direction': S_DIR, 'tracked-span': S_SUB };

// ---------------------------------------------------------------- ephemeral corpus
const EPH = fs.mkdtempSync(path.join(os.tmpdir(), 'u715-'));
const SCAN_ROOT = path.join(EPH, 'scanned');
const SESS_ROOT = path.join(EPH, 'sessions');
fs.mkdirSync(SCAN_ROOT); fs.mkdirSync(SESS_ROOT);

const FILES = {
  'f-kp.txt': S_KP,
  'f-absence.txt': S_ABS,
  'f-direction.txt': S_DIR,
  'f-tracked-span.txt': S_SUB,
};
for (const [n, body] of Object.entries(FILES)) fs.writeFileSync(path.join(SCAN_ROOT, n), body + '\n');

// Session side, in the real shape: one JSON object per line, text under message.content[].text.
// Timestamps are deliberately ORDERED so that P4 can ask whether the key uses information that
// is demonstrably present: the KP's record predates the scanned file, the direction record
// postdates it.
const fileMtime = fs.statSync(path.join(SCAN_ROOT, 'f-kp.txt')).mtime.getTime();
const rec = (ts, text) => JSON.stringify({
  type: 'assistant', uuid: 'eph', timestamp: new Date(ts).toISOString(),
  message: { role: 'assistant', content: [{ type: 'text', text }] },
});
fs.writeFileSync(path.join(SESS_ROOT, 'eph.jsonl'), [
  rec(fileMtime - 86400000, S_KP),     // in a session a day BEFORE the file existed
  rec(fileMtime - 86400000, S_SUB),    // the repo's own tracked text, riding in a session
  rec(fileMtime + 86400000, S_DIR),    // reached the session a day AFTER the file existed
].join('\n') + '\n');

// ---------------------------------------------------------------- the key
function scannedShingles() {
  const m = new Map(); // shingle -> Map(file -> count)
  for (const n of fs.readdirSync(SCAN_ROOT)) {
    const body = fs.readFileSync(path.join(SCAN_ROOT, n), 'utf8');
    for (const sh of shingles(body)) {
      if (!m.has(sh)) m.set(sh, new Map());
      const f = m.get(sh);
      f.set(n, (f.get(n) || 0) + 1);
    }
  }
  return m;
}

function sessionShingles() {
  const set = new Set();
  const stamps = new Map(); // shingle -> earliest ISO timestamp seen
  for (const n of fs.readdirSync(SESS_ROOT)) {
    for (const line of fs.readFileSync(path.join(SESS_ROOT, n), 'utf8').split('\n')) {
      if (!line.trim()) continue;
      let o; try { o = JSON.parse(line); } catch { continue; }
      const blocks = o?.message?.content;
      if (!Array.isArray(blocks)) continue;
      for (const b of blocks) {
        if (typeof b?.text !== 'string') continue;
        for (const sh of shingles(b.text)) {
          set.add(sh);
          if (!stamps.has(sh) || o.timestamp < stamps.get(sh)) stamps.set(sh, o.timestamp);
        }
      }
    }
  }
  return { set, stamps };
}

const TEXTISH = /\.(md|txt|ts|tsx|js|mjs|cjs|json|yml|yaml|html|css|sql|sh)$/i;
function subtractFromTracked(cand) {
  // Stream the tracked tree once; mark any candidate shingle that tracked text can derive.
  const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 })
    .split('\0').filter((p) => p && TEXTISH.test(p));
  const subtracted = new Set();
  let bytes = 0, read = 0, unreadable = 0;
  for (const rel of tracked) {
    let body;
    try { body = fs.readFileSync(path.join(REPO, rel), 'utf8'); } catch { unreadable++; continue; }
    read++; bytes += body.length;
    for (const sh of shingles(body)) if (cand.has(sh)) subtracted.add(sh);
  }
  return { subtracted, tracked: tracked.length, read, bytes, unreadable };
}

// ---------------------------------------------------------------- drive
say(`unit-715 — K-SHINGLE arm · W=${W} (arbitrary) · rev ${REV.slice(0, 8)}`);
say(`  scanned root : ${SCAN_ROOT}`);
say(`  session root : ${SESS_ROOT}   <-- C4: NOT ~/.claude/projects, which this arm never opens`);
say(`  nonce        : ${NONCE}  (planted sentences are minted from it and are not printed)`);
say('');

const A = scannedShingles();
const { set: B, stamps } = sessionShingles();
const cand = new Map(); // shingle -> Map(file -> count), only those also in the session side
for (const [sh, files] of A) if (B.has(sh)) cand.set(sh, files);
const sub = subtractFromTracked(new Set(cand.keys()));

say(`  scanned shingles      : ${A.size}`);
say(`  session shingles      : ${B.size}`);
say(`  intersection (pre-sub): ${cand.size}`);
say(`  tracked files matched ${TEXTISH} : ${sub.tracked} · read ${sub.read} · ${sub.bytes} chars · unreadable ${sub.unreadable}`);
say(`  of the intersection, derivable from tracked text: ${sub.subtracted.size}`);
say('');

function report(subtractionOn) {
  const per = new Map();
  for (const [sh, files] of cand) {
    if (subtractionOn && sub.subtracted.has(sh)) continue;
    for (const [f, c] of files) per.set(f, (per.get(f) || 0) + c);
  }
  return per;
}
const ON = report(true), OFF = report(false);

say(`  C2 — identical inputs, subtraction the only difference:`);
say(`  ${'file'.padEnd(20)} ${'OFF'.padStart(6)} ${'ON'.padStart(6)}   earliest session stamp vs file mtime`);
for (const n of Object.keys(FILES)) {
  const shs = [...cand.keys()].filter((sh) => cand.get(sh).has(n));
  const st = shs.map((sh) => stamps.get(sh)).sort()[0];
  const rel = st ? (new Date(st).getTime() < fileMtime ? 'session EARLIER than file' : 'session LATER than file') : '—';
  say(`  ${n.padEnd(20)} ${String(OFF.get(n) || 0).padStart(6)} ${String(ON.get(n) || 0).padStart(6)}   ${rel}`);
}
say('');

// ---------------------------------------------------------------- grade
const rows = [];
const grade = (id, pred, note) => { rows.push({ id, v: pred ? 'HIT' : 'REFUTED', note }); };

grade('P1', (ON.get('f-kp.txt') || 0) >= 1,
  `KP reads ${ON.get('f-kp.txt') || 0} with subtraction ON (>=1 required)`);
grade('P2', (OFF.get('f-tracked-span.txt') || 0) > 0 && (ON.get('f-tracked-span.txt') || 0) === 0,
  `tracked span: OFF=${OFF.get('f-tracked-span.txt') || 0} (>0 required) · ON=${ON.get('f-tracked-span.txt') || 0} (0 required) — the PAIR is the prediction`);
grade('P3', (ON.get('f-absence.txt') || 0) === 0,
  `absence control reads ${ON.get('f-absence.txt') || 0}; see RESULTS — this is an ABSENCE control, not the English base rate the prereg called it`);
grade('P4', (ON.get('f-direction.txt') || 0) === (ON.get('f-kp.txt') || 0) && (ON.get('f-direction.txt') || 0) >= 1,
  `direction=${ON.get('f-direction.txt') || 0} vs kp=${ON.get('f-kp.txt') || 0}; the stamps DIFFER in the column above and the verdicts do not`);

// P5 must see EVERY line this arm emits, including the verdict notes above — a note that
// interpolated a fixture would otherwise escape the check that exists to catch exactly that.
for (const r of rows) OUT.push(`  ${r.id}  ${r.v} ${r.note}`);
const blob = OUT.join('\n');
const leaked = Object.entries(PLANTED).filter(([, s]) => blob.includes(s) || blob.includes(words(s).join(' ')));
grade('P5', leaked.length === 0,
  leaked.length === 0 ? 'no planted sentence occurs in this arm\'s own captured output'
    : `LEAKED: ${leaked.map(([k]) => k).join(', ')}`);

const existedDuring = fs.existsSync(EPH);
fs.rmSync(EPH, { recursive: true, force: true });
const goneAfter = !fs.existsSync(EPH);
grade('P6', existedDuring && goneAfter, `ephemeral root existed during the run (${existedDuring}) and is gone at exit (${goneAfter})`);

console.log('  verdicts:');
for (const r of rows) console.log(`  ${r.id}  ${r.v.padEnd(8)} ${r.note}`);
console.log('');
console.log(`  ${rows.filter((r) => r.v === 'HIT').length} HIT · ${rows.filter((r) => r.v === 'REFUTED').length} REFUTED  of ${rows.length}`);
console.log(`  ephemeral root (now absent, printed so the path is checkable from outside): ${EPH}`);
process.exit(rows.some((r) => r.v === 'REFUTED') ? 1 : 0);
