/**
 * unit-694 arm D — does `skippedEntries` carry the ENTRY, or only its own name?
 *
 * WHY THIS IS A SEPARATE FILE. Arm C's P7 cell tests for a RETURNED KEY that is not one of the four
 * original fields. The cure flipped it CONFIRMED -> REFUTED, which reads like a result and is not
 * one: **a field named `skippedEntries` that was always `[]` would flip that cell identically.** The
 * cure would then pass its own gate while telling the caller nothing. I found this reading arm C's
 * own pre/post diff, not by care. [[topic_vacuous_gates_and_guards]]
 *
 * Arm C and both its captures are left FROZEN rather than amended — a published capture should keep
 * corresponding to the file beside it, and this is the same call Theseus routed to Argus and me on
 * `unit-693` this week. Superseding instead of amending is the answer, applied to my own instrument
 * in the same fire I give it. The cost is stated: arm C and arm D are not cell-for-cell comparable.
 *
 * P9 (registered in this docblock before the first run; the arm is committed before it is driven):
 * on the PARTIAL fixture — one corrupt entry, one intact — `extractFromZip` returns
 * `skippedEntries` of length exactly 1, whose `filename` is the corrupted entry's name and whose
 * `reason` is `'decompression'`. An empty array, a wrong filename, or reason `'parse'` all REFUTE.
 *
 * P10 (the discrimination that is the whole point of the reason field): on a zip whose entry holds
 * GOOD bytes and INVALID JSON, the same field reports reason `'parse'` for that entry — i.e. the
 * two causes are now DISTINGUISHABLE at the call site, which arm C measured as indistinguishable
 * before the cure (`INDISTINGUISHABLE FROM P5 AT THE CALL SITE: YES`).
 *
 * KN_CLEAN (the known negative, because a field that is always populated is as useless as one that
 * never is): on a clean export the array is EMPTY. If it is non-empty on a good zip, the cure
 * reports phantom losses and P9 means nothing.
 *
 * Run:  npx tsx docs/research/unit-694.../arm-d-the-field-carries-the-entry-not-just-the-name.ts
 */

import AdmZip from 'adm-zip';
import process from 'node:process';
import { extractFromZip } from '../../../packages/server/src/import/claude-ai-zip.js';

const say = (s = '') => console.log(s);
const verdicts: string[] = [];

say('unit-694 arm D — P9/P10: does `skippedEntries` carry the entry, or only its own name?');
say('  subject: packages/server/src/import/claude-ai-zip.ts  export extractFromZip');
say('  supersedes nothing; arm C stays frozen. Not cell-for-cell comparable with it.');
say();

// ── fixtures ───────────────────────────────────────────────────────────────────

const LOCAL = Buffer.from([0x50, 0x4b, 0x03, 0x04]);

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

/** Flip one byte in the first entry's DEFLATE stream. Returns null if it could not be done. */
function corruptFirstEntry(buf: Buffer): { out: Buffer; name: string } | null {
  for (let i = 0; i + 30 <= buf.length; i++) {
    if (!buf.subarray(i, i + 4).equals(LOCAL)) continue;
    const method = buf.readUInt16LE(i + 8);
    const csize = buf.readUInt32LE(i + 18);
    const nameLen = buf.readUInt16LE(i + 26);
    const extraLen = buf.readUInt16LE(i + 28);
    if (method !== 8 || csize < 8) return null; // STORED never reaches the inflater
    const copy = Buffer.from(buf);
    const target = i + 30 + nameLen + extraLen + Math.floor(csize / 2);
    copy[target] = copy[target] ^ 0xff;
    return { out: copy, name: buf.subarray(i + 30, i + 30 + nameLen).toString('utf-8') };
  }
  return null;
}

// ── KN_CLEAN ───────────────────────────────────────────────────────────────────

say('## KN_CLEAN — a clean export reports NO losses');
const clean = extractFromZip(twoEntryZip());
say(`  conversations = ${clean.conversations.length}  skippedEntries = ${JSON.stringify(clean.skippedEntries)}`);
const knClean = clean.conversations.length === 2 && clean.skippedEntries.length === 0;
say(`  KN_CLEAN ${knClean ? 'PASS' : 'FAIL'}`);
verdicts.push(`KN_CLEAN ${knClean ? 'PASS' : 'FAIL'}`);
if (!knClean) {
  say();
  say('NO GRADE — a field that is populated on a good zip cannot make a populated field mean loss.');
  process.exit(3);
}
say();

// ── P9 ─────────────────────────────────────────────────────────────────────────

say('## P9 — the PARTIAL fixture: the field names the entry and the cause');
const made = corruptFirstEntry(twoEntryZip());
if (!made) {
  say('  NO FIXTURE — could not corrupt the first entry. Grading nothing.');
  process.exit(3);
}
// The fixture must carry the property, asserted rather than assumed.
let directThrew = false;
let directMessage = '';
try {
  new AdmZip(made.out).getEntries()[0].getData();
} catch (e) {
  directThrew = true;
  directMessage = e instanceof Error ? e.message : String(e);
}
say(`  corrupted "${made.name}"; direct getData() -> ${directThrew ? 'THREW: ' + directMessage : 'DID NOT THROW'}`);
if (!directThrew) {
  say('  NO FIXTURE — the corruption did not take. Grading nothing.');
  process.exit(3);
}

const partial = extractFromZip(made.out);
say(`  conversations = ${partial.conversations.length} (clean baseline 2)`);
say(`  skippedEntries = ${JSON.stringify(partial.skippedEntries)}`);
const one = partial.skippedEntries.length === 1 ? partial.skippedEntries[0] : null;
const p9 = !!one && one.filename === made.name && one.reason === 'decompression' && one.message.length > 0;
say(
  `  length 1: ${partial.skippedEntries.length === 1}  filename matches: ${one?.filename === made.name}` +
    `  reason: ${one?.reason ?? '(none)'}  message non-empty: ${(one?.message?.length ?? 0) > 0}`,
);
say(`  P9 ${p9 ? 'CONFIRMED' : 'REFUTED'}`);
verdicts.push(`P9 ${p9 ? 'CONFIRMED' : 'REFUTED'} (len=${partial.skippedEntries.length}, reason=${one?.reason ?? 'none'})`);
say('  NOTE: an always-empty array of the same NAME satisfies arm C\'s P7 cell and fails this one.');
say();

// ── P10 ────────────────────────────────────────────────────────────────────────

say('## P10 — the two causes are now distinguishable at the call site');
const badJson = new AdmZip();
badJson.addFile('conversations/a.json', Buffer.from('{ this is not json', 'utf-8'));
const parseCase = extractFromZip(badJson.toBuffer());
say(`  invalid JSON: conversations = ${parseCase.conversations.length}  skippedEntries = ${JSON.stringify(parseCase.skippedEntries)}`);
const parseReason = parseCase.skippedEntries.length === 1 ? parseCase.skippedEntries[0].reason : null;
const p10 = parseReason === 'parse' && one?.reason === 'decompression';
say(`  invalid-JSON reason = ${parseReason ?? '(none)'} · corrupt-bytes reason = ${one?.reason ?? '(none)'}`);
say(`  P10 ${p10 ? 'CONFIRMED' : 'REFUTED'} — the two causes carry DIFFERENT reasons`);
verdicts.push(`P10 ${p10 ? 'CONFIRMED' : 'REFUTED'} (parse=${parseReason}, decompression=${one?.reason})`);
say();

say('## Verdicts');
for (const v of verdicts) say('  ' + v);
say();
say('ARM D DONE — ' + verdicts.length + ' recorded outcome(s).');
