/**
 * unit-694 arm B — the shape arm A got wrong.
 *
 * Arm A patched the declared uncompressed size in BOTH the local file header and the central
 * directory, and graded P2/P4 CONFIRMED on a throw under 0.6.1. P3 was REFUTED: 0.5.16 rejected the
 * same bytes too (`CRC32 checksum failed`), so the arm's own INDETERMINATE branch fired and refused
 * to call it a regression. That refusal was right, and reading the subject afterwards says why.
 *
 * `node_modules/adm-zip/zipEntry.js:124` feeds the cap from `_centralHeader.size` — the CENTRAL
 * DIRECTORY size, not the local header's — and `crc32OK` (same file, :41-57) deliberately trusts the
 * CENTRAL crc when general-purpose bit 3 is set. A streaming ZIP writer zeroes the LOCAL header and
 * writes the true crc/sizes into the central directory (and/or a data descriptor). Arm A corrupted
 * the central directory, which no streaming writer does, so arm A measured a corrupt archive rather
 * than a streamed one.
 *
 * This arm builds the shape a streaming writer actually emits:
 *   local header uncompressedSize = 0, compressedSize = 0, crc = 0, general-purpose bit 3 SET;
 *   central directory left TRUTHFUL.
 *
 * P6 (registered in PREREG.md before this drive): 0.6.1 reads such an entry without throwing and
 * returns the original bytes. If P6 CONFIRMS, batch 2b carries NO import regression by this route
 * and arm A's "hazard" was an artefact of a fixture that misrepresented the threat model.
 */

import { createRequire } from 'node:module';
import path from 'node:path';
import process from 'node:process';

const require = createRequire(import.meta.url);

const scratchPrefix = process.argv[2];
if (!scratchPrefix) {
  console.error('usage: node arm-b-the-realistic-streaming-shape.mjs <scratch-prefix-holding-adm-zip-0.5.16>');
  process.exit(2);
}

const AdmZipNew = require('adm-zip');
const oldPath = path.resolve(scratchPrefix, 'node_modules', 'adm-zip');
const AdmZipOld = require(oldPath);
const vNew = require(path.join(path.dirname(require.resolve('adm-zip')), 'package.json')).version;
const vOld = require(path.join(oldPath, 'package.json')).version;

console.log('unit-694 arm B — the realistic streaming-writer shape');
console.log('  NEW: adm-zip@' + vNew + '   OLD: adm-zip@' + vOld);
if (vNew !== '0.6.1' || vOld !== '0.5.16') {
  console.log('\nABORT — not the registered pair (0.6.1 / 0.5.16).');
  process.exit(3);
}

const ENTRY = 'conversations.json';
const CONTENT = Buffer.from(JSON.stringify(
  Array.from({ length: 400 }, (_, i) => ({ uuid: 'conv-' + i, name: 'A conversation', chat_messages: [] })),
), 'utf-8');

function buildFixture() {
  const zip = new AdmZipNew();
  zip.addFile(ENTRY, CONTENT);
  return zip.toBuffer();
}

/**
 * Zero the LOCAL header's crc/compressedSize/uncompressedSize and set general-purpose bit 3,
 * leaving the central directory untouched. Returns the patched buffer and what it changed, so a
 * silent no-op cannot be read as a passing cell.
 */
function streamingShape(buf) {
  const out = Buffer.from(buf);
  const LOCAL = Buffer.from([0x50, 0x4b, 0x03, 0x04]);
  let locals = 0;
  const before = {};
  for (let i = 0; i + 30 <= out.length; i++) {
    if (!out.subarray(i, i + 4).equals(LOCAL)) continue;
    locals++;
    before.flags = out.readUInt16LE(i + 6);
    before.crc = out.readUInt32LE(i + 14);
    before.csize = out.readUInt32LE(i + 18);
    before.usize = out.readUInt32LE(i + 22);
    out.writeUInt16LE(before.flags | 0x08, i + 6); // bit 3: sizes/crc deferred
    out.writeUInt32LE(0, i + 14);
    out.writeUInt32LE(0, i + 18);
    out.writeUInt32LE(0, i + 22);
  }
  return { out, locals, before };
}

function centralSizeOf(buf) {
  const CENTRAL = Buffer.from([0x50, 0x4b, 0x01, 0x02]);
  for (let i = 0; i + 46 <= buf.length; i++) {
    if (buf.subarray(i, i + 4).equals(CENTRAL)) {
      return { crc: buf.readUInt32LE(i + 16), csize: buf.readUInt32LE(i + 20), usize: buf.readUInt32LE(i + 24) };
    }
  }
  return null;
}

function readEntry(Zip, buf) {
  try {
    const entry = new Zip(buf).getEntries().find((x) => x.entryName === ENTRY);
    if (!entry) return { ok: false, err: 'entry absent from central directory' };
    return { ok: true, bytes: entry.getData() };
  } catch (e) {
    return { ok: false, err: (e && e.message) || String(e) };
  }
}

const fixture = buildFixture();
const streamed = streamingShape(fixture);
const central = centralSizeOf(streamed.out);

console.log('\nInstrument self-checks');
console.log('  local file headers patched: ' + streamed.locals + ' (expect 1)');
console.log('  local header BEFORE: flags=0x' + streamed.before.flags.toString(16) +
  ' crc=' + streamed.before.crc + ' csize=' + streamed.before.csize + ' usize=' + streamed.before.usize);
console.log('  local header AFTER : flags=0x' + (streamed.before.flags | 0x08).toString(16) +
  ' crc=0 csize=0 usize=0   (bit 3 set, sizes deferred)');
console.log('  CENTRAL directory (left truthful): crc=' + (central && central.crc) +
  ' csize=' + (central && central.csize) + ' usize=' + (central && central.usize));
console.log('  content length (truth): ' + CONTENT.length + ' bytes');

if (streamed.locals !== 1) {
  console.log('\nABORT — expected exactly one local file header to patch.');
  process.exit(4);
}
if (!central || central.usize !== CONTENT.length) {
  console.log('\nABORT — the central directory is NOT truthful, so this is arm A\'s corrupt-archive');
  console.log('fixture again, not the streaming shape this arm exists to measure.');
  process.exit(5);
}
if ((streamed.before.flags & 0x08) !== 0) {
  console.log('\nNOTE — bit 3 was ALREADY set before patching, so setting it changed nothing and the');
  console.log('cell cannot distinguish the flag\'s effect. Reported, not hidden.');
}

const n = readEntry(AdmZipNew, streamed.out);
const o = readEntry(AdmZipOld, streamed.out);
const nIdent = n.ok && Buffer.compare(n.bytes, CONTENT) === 0;
const oIdent = o.ok && Buffer.compare(o.bytes, CONTENT) === 0;

console.log('\nCells');
console.log('  0.6.1 , streaming shape  ' + (n.ok ? (nIdent ? 'READ, content identical  ' + n.bytes.length + ' bytes' : 'READ, content DIFFERS') : 'THREW  ' + n.err));
console.log('  0.5.16, streaming shape  ' + (o.ok ? (oIdent ? 'READ, content identical  ' + o.bytes.length + ' bytes' : 'READ, content DIFFERS') : 'THREW  ' + o.err));

console.log('\nGrading');
console.log('  P6: ' + (nIdent ? 'CONFIRMED' : 'REFUTED') +
  ' — 0.6.1 reads a streamed entry (local header zeroed, bit 3 set, central truthful) and returns the original bytes');

console.log('\nConclusion');
if (nIdent) {
  console.log('  NO IMPORT REGRESSION BY THIS ROUTE, and arm A\'s hazard is WITHDRAWN as an artefact.');
  console.log('  The cap is fed from `_centralHeader.size` (zipEntry.js:124), so a writer that zeroes');
  console.log('  the LOCAL header and keeps the central directory truthful never trips it. That is');
  console.log('  what streaming ZIP writers do. Arm A corrupted the central directory, which they do');
  console.log('  not, and 0.5.16 rejected those bytes too — the tell that the fixture, not the bump,');
  console.log('  was the problem.');
  if (!oIdent) {
    console.log('  Sharper, and in 0.6.1\'s FAVOUR: 0.5.16 ' + (o.ok ? 'returned different content' : 'THREW (' + o.err + ')') +
      ' on this same streamed');
    console.log('  shape. 0.6.1 is MORE permissive here, not less — its zipEntry.js:41-57 comment names');
    console.log('  issues #533/#548/#554, archives that set bit 3 without a recognised descriptor and');
    console.log('  that earlier versions wrongly rejected. So the bump may FIX an import path rather');
    console.log('  than risk one.');
  } else {
    console.log('  Both versions read this shape identically, so the bump is behaviour-neutral here.');
  }
} else {
  console.log('  P6 REFUTED — 0.6.1 does NOT read the realistic streaming shape: ' + (n.ok ? 'content differs' : n.err));
  console.log('  This WOULD be a real import regression. Compare 0.5.16 on the same bytes above');
  console.log('  before concluding: if 0.5.16 also fails, the fixture is still wrong, not the bump.');
}
