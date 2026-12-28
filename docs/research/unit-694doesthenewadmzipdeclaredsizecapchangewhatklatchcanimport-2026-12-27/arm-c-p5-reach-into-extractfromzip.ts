/**
 * unit-694 arm C — P5, P7, P8: what Klatch's OWN import code does when an entry will not decompress.
 *
 * P5 was registered 2026-12-27 and deferred on two fires with NO blocker, recorded as mine both
 * times. It is taken here. The PREREG amendment of 2026-12-28 09:2x PT registers P7, P8 and the
 * three known positives below, and corrects P5's own function name (`parseClaudeAiZip` does not
 * exist; the export is `extractFromZip`).
 *
 * SCOPE, stated because it is narrower than the unit around it: this arm runs against the INSTALLED
 * adm-zip only (0.6.1). It is NOT a bump question. The `catch {}` at claude-ai-zip.ts:241 predates
 * batch 2b and swallows a `getData()` throw from any version, so this arm carries no 0.5.16 scratch
 * prefix and makes NO claim about what the bump changed.
 *
 * It is a TypeScript arm, driven with `npx tsx`, because the subject is a TS module in the server
 * package and a bare `.mjs` require cannot reach it — which is the reason P5 sat undriven for two
 * fires, and is a cost of the deferral rather than an excuse for it.
 *
 * Run:  npx tsx docs/research/unit-694.../arm-c-p5-reach-into-extractfromzip.ts
 */

import AdmZip from 'adm-zip';
import { createRequire } from 'node:module';
import path from 'node:path';
import process from 'node:process';
import { extractFromZip } from '../../../packages/server/src/import/claude-ai-zip.js';

const require = createRequire(import.meta.url);
const admZipVersion: string = require(
  path.join(path.dirname(require.resolve('adm-zip')), 'package.json'),
).version;

const out: string[] = [];
const say = (s = '') => {
  out.push(s);
  console.log(s);
};

say('unit-694 arm C — P5/P7/P8: extractFromZip on an entry that will not decompress');
say('  subject: packages/server/src/import/claude-ai-zip.ts  export extractFromZip');
say('  installed adm-zip@' + admZipVersion + '   node ' + process.version);
say('  NOT a bump question: the catch at :241 predates batch 2b. No 0.5.16 prefix here.');
say();

// ── fixture construction ───────────────────────────────────────────────────────

const CONV_COUNT = 400;

function conversationsJsonZip(): Buffer {
  const zip = new AdmZip();
  zip.addFile(
    'conversations.json',
    Buffer.from(
      JSON.stringify(
        Array.from({ length: CONV_COUNT }, (_, i) => ({
          uuid: 'conv-' + i,
          name: 'A conversation with enough text to be worth deflating, repeatedly, ' + i,
          chat_messages: [{ uuid: 'm-' + i, sender: 'human', text: 'hello '.repeat(20) }],
        })),
      ),
      'utf-8',
    ),
  );
  return zip.toBuffer();
}

function twoEntryZip(): Buffer {
  const zip = new AdmZip();
  for (const tag of ['a', 'b']) {
    zip.addFile(
      `conversations/${tag}.json`,
      Buffer.from(
        JSON.stringify({
          uuid: 'conv-' + tag,
          name: 'conversation ' + tag,
          chat_messages: [{ uuid: 'm-' + tag, sender: 'human', text: ('entry ' + tag + ' ').repeat(200) }],
        }),
        'utf-8',
      ),
    );
  }
  return zip.toBuffer();
}

const LOCAL = Buffer.from([0x50, 0x4b, 0x03, 0x04]);
const CENTRAL = Buffer.from([0x50, 0x4b, 0x01, 0x02]);

interface LocalRec {
  at: number;
  method: number;
  nameLen: number;
  extraLen: number;
  dataAt: number;
  csize: number;
  name: string;
}

function localRecords(buf: Buffer): LocalRec[] {
  const recs: LocalRec[] = [];
  for (let i = 0; i + 30 <= buf.length; i++) {
    if (!buf.subarray(i, i + 4).equals(LOCAL)) continue;
    const nameLen = buf.readUInt16LE(i + 26);
    const extraLen = buf.readUInt16LE(i + 28);
    recs.push({
      at: i,
      method: buf.readUInt16LE(i + 8),
      csize: buf.readUInt32LE(i + 18),
      nameLen,
      extraLen,
      dataAt: i + 30 + nameLen + extraLen,
      name: buf.subarray(i + 30, i + 30 + nameLen).toString('utf-8'),
    });
  }
  return recs;
}

function centralOffsets(buf: Buffer): number[] {
  const offs: number[] = [];
  for (let i = 0; i + 46 <= buf.length; i++) {
    if (buf.subarray(i, i + 4).equals(CENTRAL)) offs.push(i);
  }
  return offs;
}

/** Flip one bit in the Nth entry's DEFLATE stream. Returns null if it could not be done. */
function corruptData(buf: Buffer, which: number): { out: Buffer; note: string } | null {
  const recs = localRecords(buf);
  if (!recs[which]) return null;
  const r = recs[which];
  if (r.method !== 8) return null; // STORED would never reach inflater.js
  if (r.csize < 8) return null;
  const copy = Buffer.from(buf);
  const target = r.dataAt + Math.floor(r.csize / 2);
  const was = copy[target];
  copy[target] = was ^ 0xff;
  return {
    out: copy,
    note: `entry ${which} (${r.name}) method=DEFLATE csize=${r.csize} byte@${target} 0x${was
      .toString(16)
      .padStart(2, '0')} -> 0x${copy[target].toString(16).padStart(2, '0')}`,
  };
}

/** Patch the Nth central header's CRC to a value that cannot be right. */
function corruptCentralCrc(buf: Buffer, which: number): { out: Buffer; note: string } | null {
  const offs = centralOffsets(buf);
  if (offs[which] === undefined) return null;
  const copy = Buffer.from(buf);
  const was = copy.readUInt32LE(offs[which] + 16);
  copy.writeUInt32LE((was ^ 0xdeadbeef) >>> 0, offs[which] + 16);
  return { out: copy, note: `central[${which}] crc 0x${was.toString(16)} -> 0x${copy.readUInt32LE(offs[which] + 16).toString(16)}` };
}

// ── cell helpers ───────────────────────────────────────────────────────────────

function callExtract(buf: Buffer): { threw: true; message: string } | { threw: false; conversations: number; keys: string[] } {
  try {
    const res = extractFromZip(buf);
    return { threw: false, conversations: res.conversations.length, keys: Object.keys(res) };
  } catch (e) {
    return { threw: true, message: e instanceof Error ? e.message : String(e) };
  }
}

function callGetDataDirect(buf: Buffer, which: number): { threw: boolean; message?: string; bytes?: number } {
  try {
    const entries = new AdmZip(buf).getEntries();
    const data = entries[which].getData();
    return { threw: false, bytes: data.length };
  } catch (e) {
    return { threw: true, message: e instanceof Error ? e.message : String(e) };
  }
}

let aborted = false;
const verdicts: string[] = [];

// ── KP_READER ──────────────────────────────────────────────────────────────────

say('## KP_READER — the reader is alive on a GOOD zip');
const good = conversationsJsonZip();
const goodRead = callExtract(good);
if (goodRead.threw) {
  say(`  ABORT — extractFromZip threw on an UNPATCHED fixture: ${goodRead.message}`);
  aborted = true;
} else {
  say(`  unpatched conversations.json -> conversations.length = ${goodRead.conversations} (expected ${CONV_COUNT})`);
  if (goodRead.conversations !== CONV_COUNT) {
    say('  ABORT — a reader that does not return the planted count cannot make a 0 mean anything.');
    aborted = true;
  } else {
    say('  KP_READER PASS');
  }
}
say();

if (aborted) {
  say('NO GRADE — known positive failed. Nothing below is reported.');
  process.exit(3);
}

// ── KP_FIXTURE: find a corruption that actually carries the property ────────────

say('## KP_FIXTURE — a fixture that does not carry the property cannot test for it');
const strategies: Array<{ name: string; make: (b: Buffer) => { out: Buffer; note: string } | null }> = [
  { name: 'flip-one-byte-in-deflate-stream', make: (b) => corruptData(b, 0) },
  { name: 'wrong-central-crc', make: (b) => corruptCentralCrc(b, 0) },
];

let chosen: { name: string; buf: Buffer; note: string; message: string } | null = null;
for (const s of strategies) {
  const made = s.make(good);
  if (!made) {
    say(`  ${s.name}: NOT APPLICABLE (could not construct)`);
    continue;
  }
  const direct = callGetDataDirect(made.out, 0);
  say(`  ${s.name}: ${made.note}`);
  say(`    direct getData() -> ${direct.threw ? 'THREW: ' + direct.message : 'returned ' + direct.bytes + ' bytes'}`);
  if (direct.threw && !chosen) {
    chosen = { name: s.name, buf: made.out, note: made.note, message: direct.message! };
  }
}

if (!chosen) {
  say('  NO FIXTURE — no corruption strategy made getData() throw. Grading nothing.');
  say();
  say('NO GRADE — KP_FIXTURE failed. P5/P7 are not measured by this drive.');
  process.exit(3);
}
say(`  KP_FIXTURE PASS — using "${chosen.name}"`);
say();

// ── P5 ─────────────────────────────────────────────────────────────────────────

say('## P5 — extractFromZip on a zip whose only entry will not decompress');
const p5 = callExtract(chosen.buf);
if (p5.threw) {
  say(`  OUTCOME (a) LOUD — extractFromZip THREW: ${p5.message}`);
  verdicts.push('P5 OUTCOME=LOUD (propagates)');
} else {
  say(`  OUTCOME (b) SILENT — no throw; conversations.length = ${p5.conversations}`);
  say(`  returned keys: ${p5.keys.join(', ')}`);
  verdicts.push(`P5 OUTCOME=SILENT (returns ${p5.conversations} conversations, no throw)`);
}
say(`  for contrast, direct getData() on the same bytes: THREW: ${chosen.message}`);
say();

// ── KN_JSON ────────────────────────────────────────────────────────────────────

say('## KN_JSON — the catch\'s DESIGNED population: good bytes, invalid JSON');
const badJson = new AdmZip();
badJson.addFile('conversations.json', Buffer.from('{ this is not json', 'utf-8'));
const knRead = callExtract(badJson.toBuffer());
if (knRead.threw) {
  say(`  THREW: ${knRead.message}  — unexpected; the docblock says these are skipped`);
  verdicts.push('KN_JSON UNEXPECTED (threw)');
} else {
  say(`  no throw; conversations.length = ${knRead.conversations}`);
  const indistinguishable = !p5.threw && knRead.conversations === (p5 as { conversations: number }).conversations;
  say(
    `  INDISTINGUISHABLE FROM P5 AT THE CALL SITE: ${indistinguishable ? 'YES' : 'NO'}` +
      ` (invalid-JSON ${knRead.conversations} vs corrupt-bytes ${p5.threw ? 'THREW' : (p5 as { conversations: number }).conversations})`,
  );
  verdicts.push(`KN_JSON indistinguishable=${indistinguishable ? 'YES' : 'NO'}`);
}
say();

// ── P7 — the partial case ──────────────────────────────────────────────────────

say('## P7 — the PARTIAL zip: one corrupt entry, one intact');
const two = twoEntryZip();
const twoBaseline = callExtract(two);
say(
  `  baseline (both intact): ${twoBaseline.threw ? 'THREW ' + twoBaseline.message : 'conversations.length = ' + twoBaseline.conversations}`,
);
if (twoBaseline.threw || twoBaseline.conversations !== 2) {
  say('  P7 NOT GRADED — the two-entry baseline does not read 2, so a 1 below would not be attributable.');
  verdicts.push('P7 NOT GRADED (baseline != 2)');
} else {
  // corrupt entry 0 by whichever strategy carried the property above
  const made =
    chosen.name === 'flip-one-byte-in-deflate-stream' ? corruptData(two, 0) : corruptCentralCrc(two, 0);
  if (!made) {
    say('  P7 NOT GRADED — could not apply the chosen corruption to the two-entry fixture.');
    verdicts.push('P7 NOT GRADED (corruption not applicable)');
  } else {
    const directTwo = callGetDataDirect(made.out, 0);
    say(`  ${made.note}`);
    say(`  direct getData() on entry 0 -> ${directTwo.threw ? 'THREW: ' + directTwo.message : 'returned ' + directTwo.bytes + ' bytes'}`);
    const directTwo1 = callGetDataDirect(made.out, 1);
    say(`  direct getData() on entry 1 -> ${directTwo1.threw ? 'THREW: ' + directTwo1.message : 'returned ' + directTwo1.bytes + ' bytes'}`);
    if (!directTwo.threw) {
      say('  P7 NOT GRADED — the corruption did not take on this fixture.');
      verdicts.push('P7 NOT GRADED (fixture did not carry it)');
    } else {
      const partial = callExtract(made.out);
      if (partial.threw) {
        say(`  P7 REFUTED — extractFromZip THREW: ${partial.message}`);
        verdicts.push('P7 REFUTED (partial zip throws)');
      } else {
        const signals = partial.keys.filter(
          (k) => !['conversations', 'projects', 'memories', 'projectMemories'].includes(k),
        );
        say(`  no throw; conversations.length = ${partial.conversations} (baseline 2)`);
        say(`  returned keys: ${partial.keys.join(', ')}`);
        say(`  fields naming a skipped/failed entry: ${signals.length === 0 ? 'NONE' : signals.join(', ')}`);
        const hit = partial.conversations === 1 && signals.length === 0;
        say(`  P7 ${hit ? 'CONFIRMED' : 'REFUTED'} — count 1 AND no throw AND no diagnostic field`);
        verdicts.push(
          `P7 ${hit ? 'CONFIRMED' : 'REFUTED'} (count=${partial.conversations}, signals=${signals.length})`,
        );
      }
    }
  }
}
say();

// ── P8 — the propagation contrast from the same loop ───────────────────────────

say('## P8 — the SAME function propagates the size cap from the same loop');
const capped = Buffer.from(good);
const centrals = centralOffsets(capped);
if (centrals.length === 0) {
  say('  P8 NOT GRADED — no central directory header found.');
  verdicts.push('P8 NOT GRADED (no central header)');
} else {
  const wasSize = capped.readUInt32LE(centrals[0] + 24);
  const over = 201 * 1024 * 1024; // > MAX_DECOMPRESSED_ENTRY_SIZE (200MB)
  capped.writeUInt32LE(over, centrals[0] + 24);
  say(`  central[0] uncompressedSize ${wasSize} -> ${over} (cap is 200MB, claude-ai-zip.ts:10)`);
  const capRead = callExtract(capped);
  if (capRead.threw) {
    const namesEntry = capRead.message.includes('conversations.json');
    say(`  THREW: ${capRead.message}`);
    say(`  message names the entry: ${namesEntry ? 'YES' : 'NO'}`);
    say(`  P8 ${namesEntry ? 'CONFIRMED' : 'PARTIAL'} — the cap is LOUD while the corrupt entry is SILENT`);
    verdicts.push(`P8 ${namesEntry ? 'CONFIRMED' : 'PARTIAL'} (throws, names entry=${namesEntry})`);
  } else {
    say(`  no throw; conversations.length = ${capRead.conversations}`);
    say('  P8 REFUTED — the cap did not propagate either, so P7 is a consistent design, not an inconsistency.');
    verdicts.push('P8 REFUTED (cap did not throw)');
  }
}
say();

// ── summary ────────────────────────────────────────────────────────────────────

say('## Verdicts');
for (const v of verdicts) say('  ' + v);
say();
say('ARM C DONE — ' + verdicts.length + ' recorded outcome(s).');
