#!/usr/bin/env node
/**
 * unit-718 — arm for K-STAMP. PREREG: ./PREREG.md (pushed as e9698f96 before this file existed).
 *
 * Question: does a real session record carry a usable timestamp on the record that holds the text —
 * and where it does not, what does unit-716's session-side reader actually DO?
 *
 * Licence: CLAUDE.md "Reading Other Agents' Sessions (R-2026-12-30-d)" — probes may read any agent's
 * session files as test material; ONLY counts, sizes, structure, record IDs and folder names may be
 * published. This arm publishes counts, bucket labels and top-level FIELD NAMES. No folder name, no
 * record id, no path and no value is emitted. P9 is the check on that rather than the promise of it.
 *
 * Carried from unit-715/716 and unchanged:
 *   - prints its own clock as line 1, so the drive is stamped INSIDE the artefact
 *   - every synthetic record is MINTED at run time, so committing this file commits no known positive
 *   - no synthetic record is copied from any real record
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(os.homedir(), '.claude', 'projects');
const BUDGET_MS = 900_000;                 // PREREG: exceed this and the census REFUSES to publish rates
const OUT = [];
const say = (s = '') => { OUT.push(s); console.log(s); };

// ---------------------------------------------------------------- verbatim from unit-716
const W = 12;
const words = (t) => t.toLowerCase().replace(/[^a-z0-9\s]+/g, ' ').split(/\s+/).filter(Boolean);
function* shingles(text) {
  const w = words(text);
  for (let i = 0; i + W <= w.length; i++) yield w.slice(i, i + W).join(' ');
}

// ---------------------------------------------------------------- the key
const SHAPES = ['NO_MESSAGE', 'NO_CONTENT', 'STRING', 'BLOCKS', 'BLOCKS_NO_TEXT', 'OTHER'];
/** ORDERED key, order exactly as registered. Only OTHER is order-invariant. */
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

const ISO_SHAPED = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/;
function stampClass(r) {
  const v = r && r.timestamp;
  if (typeof v !== 'string') return 'ABSENT';
  if (!Number.isFinite(Date.parse(v))) return 'UNPARSEABLE';
  return /Z$/.test(v) ? 'Z' : (/[+-]\d{2}:?\d{2}$/.test(v) ? 'OFFSET' : 'NEITHER');
}

/**
 * unit-716:109-112, executed verbatim except that the inner generator is drained to its FIRST value
 * rather than exhausted. Every throw in the registered family originates at or before the first
 * next(); that equivalence is MEASURED on the KP battery as control C-EQUIV, not argued here.
 */
function reader716(o, { fullDrain = false } = {}) {
  const B = new Set(); const stamps = new Map();
  try {
    for (const b of o.message.content) {
      const gen = shingles(b.text);
      if (fullDrain) {
        for (const sh of gen) { B.add(sh); if (!stamps.has(sh) || o.timestamp < stamps.get(sh)) stamps.set(sh, o.timestamp); }
      } else {
        const first = gen.next();
        if (!first.done) { const sh = first.value; B.add(sh); if (!stamps.has(sh) || o.timestamp < stamps.get(sh)) stamps.set(sh, o.timestamp); }
      }
    }
    return 'OK';
  } catch (e) { return `THREW:${e && e.constructor ? e.constructor.name : 'unknown'}`; }
}

// ---------------------------------------------------------------- minted synthetics (P1, P5, P9 KP)
const LEX = ('lantern harbour gradient thimble orchard varnish pelican sandstone ribbon quarry meadow ' +
  'cobalt driftwood plinth marigold trellis anvil saffron juniper cedar lintel bramble kestrel alcove').split(' ');
const NONCE = (Date.now() ^ process.pid) >>> 0;
function mint(n, k = 20) {
  let h = 2166136261 ^ n; const o = [];
  for (let i = 0; i < k; i++) { h = Math.imul(h ^ (i + 1), 16777619) >>> 0; o.push(LEX[h % LEX.length]); }
  return o.join(' ');
}
/** A token that is NOT in this arm's own source, which is what P9's detector keys on. */
function mintAlienToken(n) {
  let h = 0x9e3779b9 ^ n; let s = '';
  for (let i = 0; i < 14; i++) { h = Math.imul(h ^ (i + 7), 2654435761) >>> 0; s += String.fromCharCode(97 + (h % 26)); }
  return s;
}

const SENT = mint(NONCE + 1);
const KP = [
  { want: 'NO_MESSAGE',     reader: 'THREW:TypeError', rec: { type: 'x', timestamp: '2026-01-01T00:00:00.000Z' } },
  { want: 'NO_CONTENT',     reader: 'THREW:TypeError', rec: { type: 'x', timestamp: '2026-01-01T00:00:00.000Z', message: { role: 'assistant' } } },
  { want: 'STRING',         reader: 'THREW:TypeError', rec: { type: 'x', timestamp: '2026-01-01T00:00:00.000Z', message: { role: 'assistant', content: SENT } } },
  { want: 'BLOCKS',         reader: 'OK',              rec: { type: 'x', timestamp: '2026-01-01T00:00:00.000Z', message: { role: 'assistant', content: [{ type: 'text', text: SENT }] } } },
  { want: 'BLOCKS_NO_TEXT', reader: 'THREW:TypeError', rec: { type: 'x', timestamp: '2026-01-01T00:00:00.000Z', message: { role: 'assistant', content: [{ type: 'tool_use', id: 'eph' }] } } },
  { want: 'OTHER',          reader: 'THREW:TypeError', rec: { type: 'x', timestamp: '2026-01-01T00:00:00.000Z', message: { role: 'assistant', content: 7 } } },
];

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
const readerN = new Map();
const stampN = { Z: 0, OFFSET: 0, NEITHER: 0, UNPARSEABLE: 0, ABSENT: 0 };
const blocksStamped = { usable: 0, total: 0 };
const nameN = new Map();        // top-level field name -> records where its string value Date.parses
const nameIsoN = new Map();     // same, but ALSO ISO-shaped (unregistered control on P6's loose test)
let recs = 0, blank = 0, unparseable = 0, unreadable = 0, bytes = 0;
let filesOrdered = 0, filesUnordered = 0, filesOrderable = 0;

const t0 = Date.now();
let PARTIAL = false;
for (const f of files) {
  if (Date.now() - t0 > BUDGET_MS) { PARTIAL = true; break; }
  let txt; try { txt = fs.readFileSync(f, 'utf8'); } catch { unreadable++; continue; }
  bytes += Buffer.byteLength(txt);
  const seq = [];
  for (const line of txt.split('\n')) {
    if (!line.trim()) { blank++; continue; }
    let r; try { r = JSON.parse(line); } catch { unparseable++; continue; }
    recs++;
    const sh = textShape(r);
    shapeN[sh]++;
    const rd = reader716(r);
    readerN.set(rd, (readerN.get(rd) || 0) + 1);
    const sc = stampClass(r);
    stampN[sc]++;
    if (sh === 'BLOCKS') { blocksStamped.total++; if (sc === 'Z' || sc === 'OFFSET' || sc === 'NEITHER') blocksStamped.usable++; }
    if (typeof r === 'object' && r !== null) {
      for (const k of Object.keys(r)) {
        const v = r[k];
        if (typeof v !== 'string') continue;
        if (!Number.isFinite(Date.parse(v))) continue;
        nameN.set(k, (nameN.get(k) || 0) + 1);
        if (ISO_SHAPED.test(v)) nameIsoN.set(k, (nameIsoN.get(k) || 0) + 1);
      }
      if (typeof r.timestamp === 'string') seq.push(r.timestamp);
    }
  }
  if (seq.length >= 2) {
    filesOrderable++;
    let ok = true;
    for (let i = 1; i < seq.length; i++) if (seq[i] < seq[i - 1]) { ok = false; break; }
    if (ok) filesOrdered++; else filesUnordered++;
  }
}
const elapsed = Date.now() - t0;

// ---------------------------------------------------------------- report
say(`unit-718 — K-STAMP arm · ${new Date().toISOString()} · full census of ~/.claude/projects`);
say(`  files enumerated: ${files.length} · read: ${files.length - unreadable} · unreadable: ${unreadable}`);
say(`  bytes read: ${bytes} · elapsed ms: ${elapsed} · budget ms: ${BUDGET_MS} · PARTIAL: ${PARTIAL}`);
say(`  records: ${recs} · blank lines: ${blank} · unparseable lines: ${unparseable}`);
say('');
say('  textShape (ORDERED key, first match wins; only OTHER is order-invariant):');
for (const s of SHAPES) say(`    ${s.padEnd(16)} ${String(shapeN[s]).padStart(10)}`);
say('');
say('  reader716 on every real record (verbatim unit-716:109-112, generator drained to first value):');
for (const [k, v] of [...readerN.entries()].sort((a, b) => b[1] - a[1])) say(`    ${k.padEnd(16)} ${String(v).padStart(10)}`);
say('');
say('  top-level `timestamp` lexical form:');
for (const k of Object.keys(stampN)) say(`    ${k.padEnd(16)} ${String(stampN[k]).padStart(10)}`);
say('');
say('  top-level field NAMES whose string value Date.parse resolves finite (names are structure):');
for (const [k, v] of [...nameN.entries()].sort((a, b) => b[1] - a[1])) {
  say(`    ${k.padEnd(20)} ${String(v).padStart(10)}   ISO-shaped: ${String(nameIsoN.get(k) || 0).padStart(10)}`);
}
say('');
say(`  files with >=2 stamped records: ${filesOrderable} · non-decreasing: ${filesOrdered} · inverted: ${filesUnordered}`);
say('');

// ---------------------------------------------------------------- predictions
const rows = [];
const g = (id, ok, note) => rows.push({ id, v: ok ? 'HIT' : 'REFUTED', note });

// P1 — KP battery, and C-EQUIV alongside it
const kpBad = [];
for (const k of KP) {
  const gotShape = textShape(k.rec);
  const gotReader = reader716(k.rec);
  const gotDrain = reader716(k.rec, { fullDrain: true });
  if (gotShape !== k.want || gotReader !== k.reader) kpBad.push(`${k.want}->${gotShape}/${gotReader}`);
  k.drainAgrees = gotDrain === gotReader;
}
const p9kpToken = mintAlienToken(NONCE + 9);
const p9kpLeaks = leakTokens([`  probe ${p9kpToken}`]);
g('P1', kpBad.length === 0 && p9kpLeaks.length === 1,
  `7 of 7: six shape/reader KPs ${kpBad.length === 0 ? 'all as declared' : `MISCLASSIFIED ${kpBad.join(', ')}`}; P9's own KP ${p9kpLeaks.length === 1 ? 'FIRES on a source-alien token' : `did NOT fire (${p9kpLeaks.length} tokens)`}`);
g('P2', unparseable === 0 && !PARTIAL, `unparseable lines: ${unparseable} over ${recs} records / ${bytes} bytes${PARTIAL ? ' — PARTIAL, refused' : ''}`);
const p3rate = blocksStamped.total ? blocksStamped.usable / blocksStamped.total : NaN;
g('P3', !PARTIAL && blocksStamped.total > 0 && p3rate >= 0.99,
  `BLOCKS records carrying a Date.parse-finite top-level timestamp: ${blocksStamped.usable} of ${blocksStamped.total} = ${(p3rate * 100).toFixed(4)}% (>=99% required)`);
const threw = [...readerN.entries()].filter(([k]) => k.startsWith('THREW:')).reduce((a, [, v]) => a + v, 0);
g('P4', threw > 0, `real records that make unit-716's session loop THROW: ${threw} of ${recs}${threw ? ` = ${(threw / recs * 100).toFixed(2)}%` : ' — reader vindicated, which refutes P4'}`);

// P5 — the silent-suppression defect, on minted input only
const sameText = mint(NONCE + 5);
const recNoStamp = { type: 'x', message: { role: 'assistant', content: [{ type: 'text', text: sameText }] } };     // no timestamp
const recStamped = { type: 'x', timestamp: '2026-01-01T00:00:00.000Z', message: { role: 'assistant', content: [{ type: 'text', text: sameText }] } };
const stamps = new Map(); const B = new Set();
for (const o of [recNoStamp, recStamped]) {                   // stamp-less FIRST, as registered
  for (const b of o.message.content) for (const sh of shingles(b.text)) {
    B.add(sh);
    if (!stamps.has(sh) || o.timestamp < stamps.get(sh)) stamps.set(sh, o.timestamp);
  }
}
const probeSh = [...B][0];
const recorded = stamps.get(probeSh);
const filterKeeps = Date.parse(recorded) < Date.parse('2027-06-01T00:00:00.000Z');
g('P5', recorded === undefined && filterKeeps === false,
  `recorded earliest stamp after a stamp-less record came first: ${recorded === undefined ? 'undefined' : 'a value'}; the valid stamp ${recorded === undefined ? 'never replaced it' : 'replaced it'}; direction filter keeps it: ${filterKeeps} (false = dropped SILENTLY, no throw)`);

const totalNamed = [...nameN.values()].reduce((a, b) => a + b, 0);
const top = [...nameN.entries()].sort((a, b) => b[1] - a[1])[0];
g('P6', !PARTIAL && !!top && top[1] / totalNamed >= 0.99,
  `top field name accounts for ${top ? top[1] : 0} of ${totalNamed} = ${top ? (top[1] / totalNamed * 100).toFixed(4) : 'n/a'}% (>=99% required); distinct names: ${nameN.size}`);
g('P7', !PARTIAL && filesOrderable > 0 && filesOrdered / filesOrderable >= 0.95,
  `files non-decreasing in string order: ${filesOrdered} of ${filesOrderable} = ${filesOrderable ? (filesOrdered / filesOrderable * 100).toFixed(4) : 'n/a'}% (>=95% required)`);
const formTotal = stampN.Z + stampN.OFFSET + stampN.NEITHER;
const formTop = Math.max(stampN.Z, stampN.OFFSET, stampN.NEITHER);
g('P8', !PARTIAL && formTotal > 0 && formTop / formTotal >= 0.999,
  `single lexical form share: ${formTop} of ${formTotal} = ${formTotal ? (formTop / formTotal * 100).toFixed(4) : 'n/a'}% (>=99.9% required); Z=${stampN.Z} OFFSET=${stampN.OFFSET} NEITHER=${stampN.NEITHER}`);

// P9 — no record-derived value reached the output
function leakTokens(lines) {
  const src = fs.readFileSync(fileURLToPath(import.meta.url), 'utf8');
  const srcTokens = new Set(src.toLowerCase().match(/[a-z0-9_]+/g) || []);
  const allowedNames = new Set([...nameN.keys(), ...SHAPES, ...Object.keys(stampN)].map((s) => s.toLowerCase()));
  const bad = [];
  for (const line of lines) {
    // ISO-8601 stamps this arm prints itself tokenise into alien fragments (`31t22`, `123z`) and would
    // read as leaks. Stripped FIRST, and declared: a leaked value that is itself ISO-shaped is not seen.
    const scrubbed = line.replace(/\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:?\d{2})?/g, ' ');
    for (const tok of (scrubbed.toLowerCase().match(/[a-z0-9_]+/g) || [])) {
      if (/^[0-9]+$/.test(tok)) continue;
      if (srcTokens.has(tok) || allowedNames.has(tok)) continue;
      bad.push(tok);
    }
  }
  return bad;
}
// Checked over the report body AND every P1-P8 verdict note, as unit-715's P5 did — a note that
// interpolated a record value would otherwise escape the check built to catch exactly that. P9's own
// note is the only line excluded, because it does not exist yet when this runs.
const leaks = leakTokens([...OUT, ...rows.map((r) => `${r.id} ${r.v} ${r.note}`)]);
g('P9', leaks.length === 0, leaks.length === 0
  ? `every token of this arm's output is in its own source, a number, or a field name it deliberately emits (${nameN.size} names)`
  : `LEAKED ${leaks.length} source-alien token(s)`);

console.log('  verdicts:');
for (const r of rows) console.log(`  ${r.id}  ${r.v.padEnd(8)} ${r.note}`);
console.log('');
console.log(`  C-EQUIV (UNREGISTERED control, added during build): one-pull and full-drain forms of the reader agree on ${KP.filter((k) => k.drainAgrees).length} of ${KP.length} KP records`);
console.log(`  ${rows.filter((r) => r.v === 'HIT').length} HIT · ${rows.filter((r) => r.v === 'REFUTED').length} REFUTED  of ${rows.length}`);
process.exit(rows.some((r) => r.v === 'REFUTED') ? 1 : 0);
