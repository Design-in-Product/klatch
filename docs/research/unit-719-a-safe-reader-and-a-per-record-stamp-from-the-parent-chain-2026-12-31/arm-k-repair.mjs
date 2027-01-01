#!/usr/bin/env node
/**
 * unit-719 — arm for K-REPAIR. PREREG: ./PREREG.md (pushed as d009d871 before this file existed).
 *
 * Question: (a) does a SAFE reader — try/catch plus a textShape filter — actually read text off the
 * real corpus rather than dying on record one, and (b) can a stamp-less text-bearing record be given a
 * PER-RECORD stamp by resolving its own parentUuid chain, inside its own file, to the nearest stamped
 * ancestor — and does that carry information the unsound file-earliest proxy does not?
 *
 * Licence: CLAUDE.md "Reading Other Agents' Sessions (R-2026-12-30-d)" — probes may read any agent's
 * session files as test material; ONLY counts, sizes, structure, record IDs and folder names may be
 * published. This arm publishes counts and bucket labels ONLY. No field name discovered at run time,
 * no folder name, no record id, no path and no value is emitted. parentUuid/uuid VALUES are used as
 * in-memory join keys and never printed, though the ruling would permit printing them. P8 is the
 * mechanical check on all of that rather than the promise of it.
 *
 * unit-716 is a FROZEN instrument. Its reader is quoted here for comparison; nothing edits it.
 *
 * Carried from unit-715/716/718 and unchanged:
 *   - prints its own clock as line 1, so the drive is stamped INSIDE the artefact
 *   - every synthetic record is MINTED at run time, so committing this file commits no known positive
 *   - no synthetic record is copied from any real record
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(os.homedir(), '.claude', 'projects');
const BUDGET_MS = 900_000;                 // PREREG: exceed this and every rate is PARTIAL and refused
const OUT = [];
const say = (s = '') => { OUT.push(s); console.log(s); };

// ---------------------------------------------------------------- verbatim from unit-716
const W = 12;
const words = (t) => t.toLowerCase().replace(/[^a-z0-9\s]+/g, ' ').split(/\s+/).filter(Boolean);
function* shingles(text) {
  const w = words(text);
  for (let i = 0; i + W <= w.length; i++) yield w.slice(i, i + W).join(' ');
}

// ---------------------------------------------------------------- the ORDERED key, verbatim from 718
const SHAPES = ['NO_MESSAGE', 'NO_CONTENT', 'STRING', 'BLOCKS', 'BLOCKS_NO_TEXT', 'OTHER'];
function textShape(r) {
  if (!r || typeof r.message !== 'object' || r.message === null) return 'NO_MESSAGE';
  const c = r.message.content;
  if (c === undefined || c === null) return 'NO_CONTENT';
  if (typeof c === 'string') return 'STRING';
  if (Array.isArray(c)) {
    for (const b of c) if (b && typeof b.text === 'string') return 'BLOCKS';
    return 'BLOCKS_NO_TEXT';
  }
  return 'OTHER';
}

/** Usable == Date.parse finite, exactly as unit-718 P3 defined it. Declared weak: no plausibility bound. */
const usableStamp = (r) => (r && typeof r.timestamp === 'string' && Number.isFinite(Date.parse(r.timestamp)))
  ? r.timestamp : null;

// ---------------------------------------------------------------- the repair, as specified in PREREG
/** @returns {{status:'OK'|'SKIPPED'|'CAUGHT', shingles:string[]}} — never throws. */
function safeRead(r) {
  if (textShape(r) !== 'BLOCKS') return { status: 'SKIPPED', shingles: [] };
  const got = [];
  try {
    for (const b of r.message.content) {
      if (!b || typeof b.text !== 'string') continue;
      for (const sh of shingles(b.text)) { got.push(sh); break; }   // one pull, as unit-718's C-EQUIV licensed
    }
    return { status: 'OK', shingles: got };
  } catch { return { status: 'CAUGHT', shingles: got }; }
}

/**
 * Per-record stamp from the record's OWN parentUuid chain, inside its own file.
 * Cycle-safe by a visited set; returns depth so P4 can be graded. Depth 1 == the immediate parent.
 */
function chainStamp(r, byUuid) {
  const seen = new Set();
  let cur = r, depth = 0;
  while (cur && typeof cur.parentUuid === 'string') {
    if (seen.has(cur.parentUuid)) return { stamp: null, depth, terminated: 'CYCLE' };
    seen.add(cur.parentUuid);
    const parent = byUuid.get(cur.parentUuid);
    depth++;
    if (!parent) return { stamp: null, depth, terminated: 'MISSING_PARENT' };
    const s = usableStamp(parent);
    if (s) return { stamp: s, depth, terminated: 'RESOLVED' };
    cur = parent;
  }
  return { stamp: null, depth, terminated: 'NO_PARENT_FIELD' };
}

// ---------------------------------------------------------------- minted synthetics (P1, P7, P8 KP)
const LEX = ('lantern harbour gradient thimble orchard varnish pelican sandstone ribbon quarry meadow ' +
  'cobalt driftwood plinth marigold trellis anvil saffron juniper cedar lintel bramble kestrel alcove').split(' ');
const NONCE = (Date.now() ^ process.pid) >>> 0;
function mint(n, k = 20) {
  let h = 2166136261 ^ n; const o = [];
  for (let i = 0; i < k; i++) { h = Math.imul(h ^ (i + 1), 16777619) >>> 0; o.push(LEX[h % LEX.length]); }
  return o.join(' ');
}
/** A token that is NOT in this arm's own source, which is what P8's detector keys on. */
function mintAlienToken(n) {
  let h = 0x9e3779b9 ^ n; let s = '';
  for (let i = 0; i < 14; i++) { h = Math.imul(h ^ (i + 7), 2654435761) >>> 0; s += String.fromCharCode(97 + (h % 26)); }
  return s;
}

const T = mint(NONCE + 1);
const STAMP = '2026-01-01T00:00:00.000Z';
const blocks = (t) => ({ role: 'assistant', content: [{ type: 'text', text: t }] });

// Eight KPs, exactly the eight registered in PREREG P1.
const KP = [
  { id: 'kp-no-message',  wantShape: 'NO_MESSAGE',     wantSafe: 'SKIPPED', wantChain: null,
    rec: { uuid: 'a1', timestamp: STAMP } },
  { id: 'kp-string',      wantShape: 'STRING',         wantSafe: 'SKIPPED', wantChain: null,
    rec: { uuid: 'a2', timestamp: STAMP, message: { role: 'assistant', content: T } } },
  { id: 'kp-blocks',      wantShape: 'BLOCKS',         wantSafe: 'OK',      wantChain: null,
    rec: { uuid: 'a3', timestamp: STAMP, message: blocks(T) } },
  { id: 'kp-no-text',     wantShape: 'BLOCKS_NO_TEXT', wantSafe: 'SKIPPED', wantChain: null,
    rec: { uuid: 'a4', timestamp: STAMP, message: { role: 'assistant', content: [{ type: 'tool_use', id: 'eph' }] } } },
  { id: 'kp-no-content',  wantShape: 'NO_CONTENT',     wantSafe: 'SKIPPED', wantChain: null,
    rec: { uuid: 'a5', timestamp: STAMP, message: { role: 'assistant' } } },
  { id: 'kp-parent-ok',   wantShape: 'BLOCKS',         wantSafe: 'OK',      wantChain: 'RESOLVED',
    rec: { uuid: 'b1', parentUuid: 'a3', message: blocks(T) } },
  { id: 'kp-parent-gone', wantShape: 'BLOCKS',         wantSafe: 'OK',      wantChain: 'MISSING_PARENT',
    rec: { uuid: 'b2', parentUuid: 'zz-absent', message: blocks(T) } },
  { id: 'kp-no-parent',   wantShape: 'BLOCKS',         wantSafe: 'OK',      wantChain: 'NO_PARENT_FIELD',
    rec: { uuid: 'b3', message: blocks(T) } },
];
// The two-record cycle, registered as the eighth case: c1 -> c2 -> c1, neither stamped.
const CYC_A = { uuid: 'c1', parentUuid: 'c2', message: blocks(T) };
const CYC_B = { uuid: 'c2', parentUuid: 'c1', message: blocks(T) };

// ---------------------------------------------------------------- census
const files = [];
(function walk(dir) {
  let ents; try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of ents) {
    const q = path.join(dir, e.name);
    if (e.isDirectory()) walk(q);
    else if (e.name.endsWith('.jsonl')) files.push(q);
  }
})(ROOT);
files.sort();

const shapeN = Object.fromEntries(SHAPES.map((s) => [s, 0]));
const safeN = { OK: 0, SKIPPED: 0, CAUGHT: 0 };
const chainN = { RESOLVED: 0, MISSING_PARENT: 0, NO_PARENT_FIELD: 0, CYCLE: 0 };
const depthN = new Map();                 // resolution depth -> count
let recs = 0, blank = 0, unparseable = 0, unreadable = 0, bytes = 0, escaped = 0;
let filesWithBlocks = 0, filesYielding = 0;
let blocksTotal = 0, blocksTopStamped = 0, blocksNoStamp = 0;
let agreeProxy = 0, disagreeProxy = 0, noProxy = 0;

const t0 = Date.now();
let PARTIAL = false;
for (const f of files) {
  if (Date.now() - t0 > BUDGET_MS) { PARTIAL = true; break; }
  let txt; try { txt = fs.readFileSync(f, 'utf8'); } catch { unreadable++; continue; }
  bytes += Buffer.byteLength(txt);

  // Pass 1 over the file: parse once, index by uuid, find the file's own earliest usable stamp.
  const recsInFile = [];
  const byUuid = new Map();
  let fileEarliest = null;
  for (const line of txt.split('\n')) {
    if (!line.trim()) { blank++; continue; }
    let r; try { r = JSON.parse(line); } catch { unparseable++; continue; }
    recs++;
    recsInFile.push(r);
    if (r && typeof r.uuid === 'string' && !byUuid.has(r.uuid)) byUuid.set(r.uuid, r);
    const s = usableStamp(r);
    if (s && (fileEarliest === null || s < fileEarliest)) fileEarliest = s;
  }

  // Pass 2: shape, safe read, and the per-record chain derivation.
  let sawBlocks = false, yielded = false;
  for (const r of recsInFile) {
    const sh = textShape(r);
    shapeN[sh]++;
    let res;
    try { res = safeRead(r); } catch { escaped++; res = { status: 'CAUGHT', shingles: [] }; }
    safeN[res.status]++;
    if (res.shingles.length) yielded = true;
    if (sh !== 'BLOCKS') continue;
    sawBlocks = true;
    blocksTotal++;
    if (usableStamp(r)) { blocksTopStamped++; continue; }
    blocksNoStamp++;
    const c = chainStamp(r, byUuid);
    chainN[c.terminated]++;
    if (c.terminated === 'RESOLVED') {
      depthN.set(c.depth, (depthN.get(c.depth) || 0) + 1);
      if (fileEarliest === null) noProxy++;
      else if (c.stamp === fileEarliest) agreeProxy++;
      else disagreeProxy++;
    }
  }
  if (sawBlocks) filesWithBlocks++;
  if (yielded) filesYielding++;
}
const elapsed = Date.now() - t0;

// ---------------------------------------------------------------- report
say(`unit-719 — K-REPAIR arm · ${new Date().toISOString()} · full census of ~/.claude/projects`);
say(`  files enumerated: ${files.length} · read: ${files.length - unreadable} · unreadable: ${unreadable}`);
say(`  bytes read: ${bytes} · elapsed ms: ${elapsed} · budget ms: ${BUDGET_MS} · PARTIAL: ${PARTIAL}`);
say(`  records: ${recs} · blank lines: ${blank} · unparseable lines: ${unparseable}`);
say('');
say('  textShape (ORDERED key carried verbatim from unit-718; only OTHER is order-invariant):');
for (const s of SHAPES) say(`    ${s.padEnd(16)} ${String(shapeN[s]).padStart(10)}`);
say('');
say('  safeRead status over every real record (SKIPPED == filtered by shape, not an error):');
for (const k of Object.keys(safeN)) say(`    ${k.padEnd(16)} ${String(safeN[k]).padStart(10)}`);
say(`    exceptions that ESCAPED safeRead: ${escaped}`);
say('');
say('  files: holding >=1 BLOCKS record vs yielding >=1 shingle:');
say(`    with BLOCKS     ${String(filesWithBlocks).padStart(10)}`);
say(`    yielding        ${String(filesYielding).padStart(10)}`);
say('');
say('  BLOCKS records and the top-level stamp (unit-718 P3 re-driven as this run\'s own baseline):');
say(`    BLOCKS total    ${String(blocksTotal).padStart(10)}`);
say(`    top-level stamp ${String(blocksTopStamped).padStart(10)}`);
say(`    no top stamp    ${String(blocksNoStamp).padStart(10)}`);
say('');
say('  parentUuid chain termination for BLOCKS records with NO usable top-level stamp:');
for (const k of Object.keys(chainN)) say(`    ${k.padEnd(18)} ${String(chainN[k]).padStart(10)}`);
say('');
say('  resolution DEPTH for the RESOLVED cell (1 == the immediate parent):');
for (const [d, n] of [...depthN.entries()].sort((a, b) => a[0] - b[0]).slice(0, 12)) {
  say(`    depth ${String(d).padStart(4)}     ${String(n).padStart(10)}`);
}
say(`    distinct depths observed: ${depthN.size}`);
say('');
say('  chain stamp vs the file-earliest proxy, on the RESOLVED cell:');
say(`    disagree        ${String(disagreeProxy).padStart(10)}`);
say(`    agree           ${String(agreeProxy).padStart(10)}`);
say(`    no proxy exists ${String(noProxy).padStart(10)}`);
say('');

// ---------------------------------------------------------------- predictions
const rows = [];
const g = (id, ok, note) => rows.push({ id, v: ok ? 'HIT' : 'REFUTED', note });

// P1 — KP battery, the gate.
const kpBad = [];
for (const k of KP) {
  const gotShape = textShape(k.rec);
  let gotSafe; let threw = false;
  try { gotSafe = safeRead(k.rec).status; } catch { threw = true; gotSafe = 'THREW'; }
  if (gotShape !== k.wantShape || gotSafe !== k.wantSafe || threw) kpBad.push(`${k.id}:${gotShape}/${gotSafe}`);
  if (k.wantChain) {
    const byUuid = new Map(KP.map((x) => [x.rec.uuid, x.rec]));
    const got = chainStamp(k.rec, byUuid);
    if (got.terminated !== k.wantChain) kpBad.push(`${k.id}:chain=${got.terminated}`);
    if (k.wantChain === 'RESOLVED' && (got.stamp !== STAMP || got.depth !== 1)) kpBad.push(`${k.id}:depth=${got.depth}`);
  }
}
// The cycle case: the resolver must TERMINATE rather than loop.
const cycMap = new Map([[CYC_A.uuid, CYC_A], [CYC_B.uuid, CYC_B]]);
const cyc = chainStamp(CYC_A, cycMap);
if (cyc.terminated !== 'CYCLE') kpBad.push(`kp-cycle:${cyc.terminated}`);
const p8kpToken = mintAlienToken(NONCE + 8);
const p8kpLeaks = leakTokens([`  probe ${p8kpToken}`]);
g('P1', kpBad.length === 0 && p8kpLeaks.length === 1,
  `8 of 8 registered cases: ${kpBad.length === 0 ? 'every shape, safeRead status and chain termination as declared, and the cycle TERMINATES' : `MISCLASSIFIED ${kpBad.join(', ')}`}; P8's own KP ${p8kpLeaks.length === 1 ? 'FIRES on a source-alien token' : `did NOT fire (${p8kpLeaks.length} tokens)`}`);

// P2 — the repair reads.
const p2rate = filesWithBlocks ? filesYielding / filesWithBlocks : NaN;
g('P2', !PARTIAL && escaped === 0 && filesWithBlocks > 0 && p2rate >= 0.99,
  `escaped exceptions: ${escaped}; files yielding >=1 shingle: ${filesYielding} of ${filesWithBlocks} with BLOCKS = ${(p2rate * 100).toFixed(4)}% (>=99% required)${PARTIAL ? ' — PARTIAL, refused' : ''}`);

// P3 — parent-chain coverage.
const p3rate = blocksNoStamp ? chainN.RESOLVED / blocksNoStamp : NaN;
g('P3', !PARTIAL && blocksNoStamp > 0 && p3rate >= 0.90,
  `stamp-less BLOCKS records resolving to a stamped ancestor: ${chainN.RESOLVED} of ${blocksNoStamp} = ${(p3rate * 100).toFixed(4)}% (>=90% required)`);

// P4 — the chain is short.
const d1 = depthN.get(1) || 0;
const p4rate = chainN.RESOLVED ? d1 / chainN.RESOLVED : NaN;
g('P4', !PARTIAL && chainN.RESOLVED > 0 && p4rate >= 0.95,
  `resolved at depth 1: ${d1} of ${chainN.RESOLVED} = ${(p4rate * 100).toFixed(4)}% (>=95% required)`);

// P5 — the derivation is not the unsound proxy in disguise.
const p5den = agreeProxy + disagreeProxy;
const p5rate = p5den ? disagreeProxy / p5den : NaN;
g('P5', !PARTIAL && p5den > 0 && p5rate >= 0.50,
  `chain stamp differs from the file-earliest proxy: ${disagreeProxy} of ${p5den} = ${(p5rate * 100).toFixed(4)}% (>=50% required)`);

// P6 — coverage after the repair.
const p6rate = blocksTotal ? (blocksTopStamped + chainN.RESOLVED) / blocksTotal : NaN;
g('P6', !PARTIAL && blocksTotal > 0 && p6rate >= 0.95,
  `BLOCKS records with a usable stamp after the repair: ${blocksTopStamped + chainN.RESOLVED} of ${blocksTotal} = ${(p6rate * 100).toFixed(4)}% (>=95% required; top-level alone is ${blocksTotal ? (blocksTopStamped / blocksTotal * 100).toFixed(4) : 'n/a'}%)`);

// P7 — the poisoning, before and after, on minted records only.
const shared = mint(NONCE + 7);
const pair = [
  { uuid: 'p1', message: blocks(shared) },                      // stamp-less, FIRST, as registered
  { uuid: 'p2', timestamp: STAMP, message: blocks(shared) },
];
const before = new Map();
for (const o of pair) for (const b of o.message.content) for (const sh of shingles(b.text)) {
  if (!before.has(sh) || o.timestamp < before.get(sh)) before.set(sh, o.timestamp);   // unit-716:111, first-wins
}
const after = new Map();
for (const o of pair) for (const b of o.message.content) for (const sh of shingles(b.text)) {
  const s = usableStamp(o);
  if (s && (!after.has(sh) || s < after.get(sh))) after.set(sh, s);                   // min over USABLE only
}
const probeSh = [...before.keys()][0];
const beforeVal = before.get(probeSh), afterVal = after.get(probeSh);
const CUTOFF = '2027-06-01T00:00:00.000Z';
const keepsBefore = Number.isFinite(Date.parse(beforeVal)) && Date.parse(beforeVal) < Date.parse(CUTOFF);
const keepsAfter = Number.isFinite(Date.parse(afterVal)) && Date.parse(afterVal) < Date.parse(CUTOFF);
g('P7', beforeVal === undefined && keepsBefore === false && afterVal === STAMP && keepsAfter === true,
  `first-wins map records ${beforeVal === undefined ? 'undefined' : 'a value'} and the filter keeps it: ${keepsBefore}; min-over-usable records ${afterVal === STAMP ? 'the valid stamp' : 'something else'} and the filter keeps it: ${keepsAfter}`);

// P8 — no record-derived value reached the output.
function leakTokens(lines) {
  const src = fs.readFileSync(fileURLToPath(import.meta.url), 'utf8');
  const srcTokens = new Set(src.toLowerCase().match(/[a-z0-9_]+/g) || []);
  const bad = [];
  for (const line of lines) {
    // Carried from unit-718 unchanged, with its declared price: ISO stamps this arm prints itself
    // tokenise into source-alien fragments, so they are stripped FIRST — and therefore a leaked value
    // that is ITSELF ISO-shaped is not seen by this detector.
    const scrubbed = line.replace(/\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:?\d{2})?/g, ' ');
    for (const tok of (scrubbed.toLowerCase().match(/[a-z0-9_]+/g) || [])) {
      if (/^[0-9]+$/.test(tok)) continue;
      if (srcTokens.has(tok)) continue;
      bad.push(tok);
    }
  }
  return bad;
}
// Over the report body AND every P1-P7 verdict note — a note interpolating a record value would
// otherwise escape the check built to catch exactly that. P8's own note is excluded: it does not exist yet.
const leaks = leakTokens([...OUT, ...rows.map((r) => `${r.id} ${r.v} ${r.note}`)]);
g('P8', leaks.length === 0, leaks.length === 0
  ? 'every token of this arm\'s output is in its own source, a number, or a bucket label it declares'
  : `LEAKED ${leaks.length} source-alien token(s)`);

console.log('  verdicts:');
for (const r of rows) console.log(`  ${r.id}  ${r.v.padEnd(8)} ${r.note}`);
console.log('');
console.log(`  ${rows.filter((r) => r.v === 'HIT').length} HIT · ${rows.filter((r) => r.v === 'REFUTED').length} REFUTED  of ${rows.length}`);
process.exit(rows.some((r) => r.v === 'REFUTED') ? 1 : 0);
