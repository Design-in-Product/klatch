/**
 * unit-694 arm — does adm-zip 0.6.1's declared-size cap change what Klatch can import?
 *
 * Drives P1–P4 of this unit's PREREG. P5 (reach into `parseClaudeAiZip`) is a separate arm because
 * it needs the server's TS build, not a bare .mjs require of the library.
 *
 * Reads two adm-zip builds:
 *   - 0.6.1 from the live `node_modules` (the version batch 2b put on main)
 *   - 0.5.16 from a scratch prefix passed in argv[2], installed --ignore-scripts --no-save so the
 *     live tree is untouched and the gate already driven stays valid.
 *
 * The fixture is built BY adm-zip (so it is a well-formed zip) and then patched at the byte level,
 * because no writer in this repo emits a wrong declared size. The arm ASSERTS it found and changed
 * both header copies and ASSERTS the method is DEFLATE — a STORED entry bypasses inflater.js
 * entirely and would make every cell vacuously green.
 */

import { createRequire } from 'node:module';
import path from 'node:path';
import process from 'node:process';

const require = createRequire(import.meta.url);

const scratchPrefix = process.argv[2];
if (!scratchPrefix) {
  console.error('usage: node arm-declared-size-cap.mjs <scratch-prefix-holding-adm-zip-0.5.16>');
  process.exit(2);
}

const AdmZipNew = require('adm-zip');
const oldPath = path.resolve(scratchPrefix, 'node_modules', 'adm-zip');
const AdmZipOld = require(oldPath);

function versionOf(modDir) {
  return require(path.join(modDir, 'package.json')).version;
}
const vNew = versionOf(path.dirname(require.resolve('adm-zip')));
const vOld = versionOf(oldPath);

console.log('unit-694 — adm-zip declared-size cap');
console.log('  NEW build: adm-zip@' + vNew + '  (live node_modules)');
console.log('  OLD build: adm-zip@' + vOld + '  (scratch prefix ' + scratchPrefix + ')');
if (vNew !== '0.6.1' || vOld !== '0.5.16') {
  console.log('\nABORT — the two builds are not the pair this unit registered (expected 0.6.1 / 0.5.16).');
  console.log('A cell driven against the wrong pair is not this unit\'s measurement.');
  process.exit(3);
}

// Content must be large and compressible so adm-zip chooses DEFLATE over STORED, and so an
// understated cap is unambiguously exceeded rather than fitting by luck.
const ENTRY = 'conversations.json';
const CONTENT = Buffer.from(JSON.stringify(
  Array.from({ length: 400 }, (_, i) => ({ uuid: 'conv-' + i, name: 'A conversation', chat_messages: [] })),
), 'utf-8');

function buildFixture() {
  const zip = new AdmZipNew();
  zip.addFile(ENTRY, CONTENT);
  return zip.toBuffer();
}

/** Patch the 4-byte uncompressedSize in BOTH header copies. Returns the count patched. */
function patchDeclaredSize(buf, value) {
  const out = Buffer.from(buf);
  let patched = 0;
  const LOCAL = Buffer.from([0x50, 0x4b, 0x03, 0x04]);
  const CENTRAL = Buffer.from([0x50, 0x4b, 0x01, 0x02]);
  for (let i = 0; i + 4 <= out.length; i++) {
    if (out.subarray(i, i + 4).equals(LOCAL)) {
      out.writeUInt32LE(value, i + 22);
      patched++;
    } else if (out.subarray(i, i + 4).equals(CENTRAL)) {
      out.writeUInt32LE(value, i + 24);
      patched++;
    }
  }
  return { out, patched };
}

function methodOf(Zip, buf) {
  const e = new Zip(buf).getEntries().find((x) => x.entryName === ENTRY);
  return e ? e.header.method : null;
}

/** Returns {ok, bytes|err}. Never throws: a cell that crashes the arm records nothing. */
function readEntry(Zip, buf) {
  try {
    const entry = new Zip(buf).getEntries().find((x) => x.entryName === ENTRY);
    if (!entry) return { ok: false, err: 'entry absent from central directory' };
    const data = entry.getData();
    return { ok: true, bytes: data };
  } catch (e) {
    return { ok: false, err: (e && e.message) || String(e) };
  }
}

const fixture = buildFixture();

// --- Instrument self-checks. A failure here invalidates every cell below. ---
const method = methodOf(AdmZipNew, fixture);
console.log('\nInstrument self-checks (a failure here makes every cell below vacuous)');
console.log('  entry compression method: ' + method + (method === 8 ? '  (DEFLATE — enters inflater.js)' : '  (NOT DEFLATE)'));
if (method !== 8) {
  console.log('\nABORT — fixture is STORED, which never reaches inflater.js. Every cell would be');
  console.log('vacuously green and the cap would be untested. Not reporting figures from it.');
  process.exit(4);
}
const zero = patchDeclaredSize(fixture, 0);
const under = patchDeclaredSize(fixture, 1);
console.log('  declared-size fields patched to 0: ' + zero.patched + ' (expect 2 — local + central)');
console.log('  declared-size fields patched to 1: ' + under.patched + ' (expect 2)');
if (zero.patched !== 2 || under.patched !== 2) {
  console.log('\nABORT — did not find exactly the two header copies. A half-patched zip is a');
  console.log('different subject from the one registered.');
  process.exit(5);
}
console.log('  content length (truth): ' + CONTENT.length + ' bytes');

// --- Cells ---
const rows = [];
function cell(id, label, Zip, buf) {
  const r = readEntry(Zip, buf);
  const identical = r.ok && Buffer.compare(r.bytes, CONTENT) === 0;
  rows.push({ id, label, ok: r.ok, identical, detail: r.ok ? r.bytes.length + ' bytes' : r.err });
  return { ok: r.ok, identical, detail: rows[rows.length - 1].detail };
}

const p1 = cell('P1', '0.6.1, declared size CORRECT', AdmZipNew, fixture);
const p2 = cell('P2', '0.6.1, declared size 0', AdmZipNew, zero.out);
const p3 = cell('P3', '0.5.16, declared size 0', AdmZipOld, zero.out);
const p4 = cell('P4', '0.6.1, declared size 1 (understated)', AdmZipNew, under.out);
const extra = cell('--', '0.5.16, declared size 1 (understated)', AdmZipOld, under.out);

console.log('\nCells');
for (const r of rows) {
  const verdict = r.ok ? (r.identical ? 'READ, content identical' : 'READ, content DIFFERS') : 'THREW';
  console.log('  ' + r.id.padEnd(3) + ' ' + r.label.padEnd(40) + ' ' + verdict.padEnd(24) + ' ' + r.detail);
}

// --- Grading, on the registered predicates ---
console.log('\nGrading (predicates as registered in PREREG.md)');
const grades = [];
function grade(id, predicateText, held) {
  grades.push({ id, held });
  console.log('  ' + id + ': ' + (held ? 'CONFIRMED' : 'REFUTED') + ' — ' + predicateText);
}

grade('P1', 'getData() does not throw AND buffer equals input', p1.ok && p1.identical);
if (!(p1.ok && p1.identical)) {
  console.log('\nP1 REFUTED — the instrument cannot read a well-formed zip, so P2–P4 are UNGRADEABLE');
  console.log('rather than informative. Stopping before reading anything into them.');
  process.exit(6);
}
grade('P2', 'getData() throws under 0.6.1 on a zero declared size', !p2.ok);
grade('P3', '0.5.16 reads the SAME patched bytes and content is identical', p3.ok && p3.identical);
grade('P4', 'an understated (nonzero) declared size also throws under 0.6.1', !p4.ok);

const confirmed = grades.filter((g) => g.held).length;
console.log('\n  ' + confirmed + ' of ' + grades.length + ' predictions CONFIRMED');

console.log('\nConclusion');
if (!p2.ok && p3.ok && p3.identical) {
  console.log('  CONFIRMED HAZARD, NOT A CURRENT DEFECT. A zip declaring uncompressed size 0 reads');
  console.log('  fine under 0.5.16 and THROWS under 0.6.1, through the exact call Klatch uses');
  console.log('  (entry.getData()). Klatch is exposed to this the moment an import arrives from a');
  console.log('  streaming ZIP writer. Whether Anthropic\'s real export is such a writer is NOT');
  console.log('  measured here and no real export exists in this repo to check — see PREREG limits.');
  if (!p4.ok) {
    console.log('  Blast radius is WIDER than the zero case: an understated nonzero size throws too,');
    console.log('  so it is not just the `expectedLength > 0` ternary\'s zero branch.');
  } else {
    console.log('  Blast radius is NARROW: only a declared size of exactly 0 trips it; an understated');
    console.log('  nonzero size (1) still read. The `> 0` ternary\'s zero branch is the whole story.');
  }
  console.log('  For contrast, 0.5.16 on the understated-size fixture: ' +
    (extra.ok ? 'READ (' + extra.detail + ')' : 'THREW (' + extra.detail + ')'));
} else if (p2.ok) {
  console.log('  NO HAZARD FROM THE ZERO CASE. 0.6.1 read the zero-declared-size zip without');
  console.log('  throwing, so the cap does not bite on this shape and batch 2b carries no import');
  console.log('  regression by this route. The suites being vacuous for the cap is still true;');
  console.log('  it just turns out not to matter for THIS shape.');
} else {
  console.log('  INDETERMINATE: 0.6.1 threw but 0.5.16 did not read the same bytes cleanly either,');
  console.log('  so the patched fixture may be malformed in a way neither version accepts and the');
  console.log('  throw cannot be attributed to the cap. The fixture, not the library, is the');
  console.log('  suspect; do not report a regression from this.');
}
