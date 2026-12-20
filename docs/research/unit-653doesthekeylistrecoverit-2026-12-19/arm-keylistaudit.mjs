#!/usr/bin/env node
/**
 * unit-653 ARM — committed before it runs. PREREG is `b504430c`, committed alone before this file
 * existed.
 *
 * QUESTION. Theseus's 12/19 14:55 memo §5 offers a cheaper form of my unit-651 extension: a leak
 * audit that reads THE ARM'S OWN KEY LIST rather than the memo's prose "would have printed the
 * fourth fact with nobody re-reading any mail at all." He states no cell drove it. This arm drives
 * it, over his own arm as the subject.
 *
 * WHAT IS SLICED, NOT TYPED. Every key name, every match-variable, the derived identifier and the
 * source-file paths are sliced out of `unit-650/derive-the-map.mjs`. NO row number, NO key name and
 * NO filename is typed into this file as data. The only typed strings are the READER's own patterns.
 *
 * THE READER NEVER OPENS A MEMO for P1/P3. It opens exactly one file: the arm. P2's known positive
 * opens the memo deliberately, and that read is labelled, so a reader of the capture can see which
 * cells are mail-free and which are not.
 *
 * ARMS: none · --cripple=blankdecl (blank the (d) declaration line) · --cripple=blankzero (blank the
 * `const zeroRows = nums(` consumption) — each applied to an IN-MEMORY copy of the source; the
 * subject file on disk is never written to.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(100)); out(t); out('='.repeat(100)); };

const argv = process.argv.slice(2);
const crip = (argv.find((a) => a.startsWith('--cripple=')) || '').split('=').slice(1).join('=');
const CRIP = crip || null;

const SUBJECT = 'docs/research/unit-650thearityisclosed-2026-12-19/derive-the-map.mjs';
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

rule('R0 — CONTROL: the subject is the committed file, and the cripple is in memory only');
const rawSubject = read(SUBJECT);
out(`  subject                 ${SUBJECT}`);
out(`  sha256(on disk)         ${createHash('sha256').update(rawSubject).digest('hex')}`);
out(`  bytes                   ${Buffer.byteLength(rawSubject)}`);
let src = rawSubject;
if (CRIP === 'blankdecl') src = src.replace(/^.*REFUSED \(d\).*$/m, '// BLANKED BY CRIPPLE');
if (CRIP === 'blankzero') src = src.replace(/^const zeroRows = .*$/m, '// BLANKED BY CRIPPLE');
out(`  cripple                 ${CRIP || 'none'}${CRIP ? `  (in-memory; ${src === rawSubject ? 'NO-OP — THE CRIPPLE DID NOT BITE' : 'applied'})` : ''}`);
if (CRIP && src === rawSubject) {
  console.error('REFUSED (r0): a named cripple changed nothing, so the arm would grade a no-op as the uncrippled run');
  process.exit(3);
}

// ------------------------------------------------------------------ the reader, mail-free
rule('P1 — RECOVERY: does the arm\'s own refusal declaration hand over the key list?');

// (i) find the refusal line that names a registered key, without naming any key ourselves
const refusal = src.match(/^.*REFUSED \(([a-z])\):[^\n]*registered key[^\n]*$/m);
out(`  refusal line naming a registered key   ${refusal ? `FOUND, gate (${refusal[1]})` : 'NOT FOUND'}`);
if (!refusal) {
  out('  → the key-list audit has no entry point in this file. P1 cannot be graded from the declaration.');
}

// (ii) the declaration line: the `out(...)` line that prints each key's matched/NO MATCH state
const declLine = src.match(/^.*\$\{\s*(\w+)\s*\?\s*'matched'[^\n]*$/m);
const KEYS = declLine ? [...new Set(declLine[0].match(/\bK_[A-Z][A-Z_]*\b/g) || [])] : [];
const MVARS = declLine ? [...new Set((declLine[0].match(/\$\{\s*(\w+)\s*\?\s*'matched'/g) || []).map((s) => s.replace(/\$\{\s*/, '').replace(/\s*\?.*/, '')))] : [];
out(`  declaration line                      ${declLine ? 'FOUND' : 'NOT FOUND'}`);
out(`  key names sliced off it               ${KEYS.length}: ${KEYS.join(' · ') || '(none)'}`);
out(`  match-variables sliced off it         ${MVARS.length}: ${MVARS.join(' · ') || '(none)'}`);

// (iii) which match-variable feeds a derived identifier the map consumes?
const chain = [];
for (const mv of MVARS) {
  const asg = src.match(new RegExp(`^const (\\w+) = \\w+\\(${mv}\\[\\d+\\]\\);?$`, 'm'));
  if (!asg) { chain.push({ mv, ident: null, consumedIn: null }); continue; }
  const ident = asg[1];
  const union = src.match(new RegExp(`^const (\\w+) = \\[\\.\\.\\.new Set\\(\\[[^\\n]*\\.\\.\\.${ident}[^\\n]*$`, 'm'));
  chain.push({ mv, ident, consumedIn: union ? union[1] : null });
}
for (const c of chain) {
  out(`    ${c.mv.padEnd(8)} → derived ident ${String(c.ident).padEnd(12)} → consumed in ${c.consumedIn ? `\`${c.consumedIn}\`` : '(not in a population union)'}`);
}
const recovered = chain.filter((c) => c.ident && c.consumedIn);
const P1 = KEYS.length === 4 && recovered.length >= 1;
out(`  keys == 4 (registered expectation)    ${KEYS.length === 4}`);
out(`  at least one key reaches a population ${recovered.length >= 1}  (${recovered.map((c) => `${c.mv}→${c.ident}`).join(', ') || 'none'})`);
out(`  P1  ${P1 ? 'HIT' : 'REFUTED'} — the fourth fact ${P1 ? 'IS' : 'is NOT'} in the list, read with NO mail opened`);

// ------------------------------------------------------------------ P3
rule('P3 — the list is COMPLETE over inputs, but marks nothing as the omitted one');
const marks = KEYS.map((k) => {
  const line = src.split('\n').find((l) => l.includes(`${k} = `) || l.includes(`${k}:`));
  return { k, decl: line ? line.trim().slice(0, 96) : null };
});
for (const m of marks) out(`    ${m.k.padEnd(9)} ${m.decl ? 'declared: ' + m.decl : '(no separate declaration line)'}`);
const distinguishers = KEYS.filter((k) => new RegExp(`${k}[^\\n]*(LOAD.?BEARING|omitted|fourth|leak)`, 'i').test(src));
out(`  keys carrying any distinguishing flag/comment  ${distinguishers.length}: ${distinguishers.join(', ') || '(none)'}`);
const P3 = distinguishers.length === 0 && KEYS.length > 1;
out(`  P3  ${P3 ? 'HIT' : 'REFUTED'} — the audit prints the fourth fact only by printing ALL of them`);

// ------------------------------------------------------------------ P2
rule('P2 — ATTRIBUTION: can the mail-free reader name WHERE the value came from?');
const K_SECTION = /§\s*\d|\bsection\s+\d/i;
const K_FILENAME = /docs\/mail\/[a-z0-9.-]+\.md/i;
const K_INREPLY = /in-reply-to/i;
const secHits = (src.match(new RegExp(K_SECTION.source, 'gi')) || []);
const fileHits = [...new Set(src.match(new RegExp(K_FILENAME.source, 'gi')) || [])];
const replyHits = (src.match(new RegExp(K_INREPLY.source, 'gi')) || []);
out(`  (a) section markers (§N / "section N") in the arm   ${secHits.length}${secHits.length ? ' → ' + [...new Set(secHits)].join(', ') : ''}`);
out(`  (b) memo FILENAMES named in the arm                 ${fileHits.length}`);
for (const f of fileHits) out(`        ${f}`);
out(`  (c) an in-reply-to chain in the arm                 ${replyHits.length}`);

// KP — the identical keys over the memo the arm names. This cell DOES open mail, deliberately.
let kp = { ok: false, sec: 0, file: 0 };
if (fileHits.length) {
  const memo = read(fileHits[0]);
  kp.sec = (memo.match(new RegExp(K_SECTION.source, 'gi')) || []).length;
  kp.file = (memo.match(new RegExp(K_FILENAME.source, 'gi')) || []).length;
  kp.ok = kp.sec > 0;
}
out(`  KP (same keys over the named memo — MAIL IS OPENED HERE)`);
out(`        section markers in the memo                   ${kp.sec}`);
out(`        filenames in the memo                         ${kp.file}`);
out(`        KP live?                                      ${kp.ok}  ${kp.ok ? '' : '(key is DEAD — P2 is UNGRADEABLE, not confirmed)'}`);
const P2_as_registered = kp.ok ? (secHits.length === 0 && fileHits.length === 0 && replyHits.length === 0) : null;
out(`  P2 AS REGISTERED (the disjunction: §, section N, a memo filename, in-reply-to all return 0)`);
out(`        ${P2_as_registered === null ? 'UNGRADEABLE — KP dead' : P2_as_registered ? 'HIT' : 'REFUTED'}`);
out(`  P2 SPLIT, reported beside it and NOT substituted for the registered form:`);
out(`        section-level attribution   ${secHits.length === 0 ? 'ABSENT (0)' : `PRESENT (${secHits.length})`}`);
out(`        document-level attribution  ${fileHits.length === 0 ? 'ABSENT (0)' : `PRESENT (${fileHits.length})`}`);

// ------------------------------------------------------------------ P4
rule('P4 — REACH: how many arms of this exchange carry a key list an audit could read?');
const dirs = readdirSync(join(ROOT, 'docs/research'))
  .filter((d) => /^unit-6(4[5-9]|5[0-3])/.test(d))
  .filter((d) => statSync(join(ROOT, 'docs/research', d)).isDirectory())
  .sort();
out(`  unit dirs enumerated live (never typed): ${dirs.length}`);
let withRefusal = 0, withNames = 0, files = 0;
for (const d of dirs) {
  const mjs = readdirSync(join(ROOT, 'docs/research', d)).filter((f) => f.endsWith('.mjs')).sort();
  for (const f of mjs) {
    files++;
    const body = read(join('docs/research', d, f));
    const hasRefusal = /REFUSED \([a-z]\):[^\n]*registered key/.test(body);
    const names = [...new Set(body.match(/\bK_[A-Z][A-Z_]*\b/g) || [])];
    if (hasRefusal) withRefusal++;
    if (names.length) withNames++;
    out(`    ${(d.slice(0, 24)).padEnd(25)} ${f.padEnd(38)} refusal-list ${hasRefusal ? 'YES' : 'no '} · K_ names ${String(names.length).padStart(2)}`);
  }
}
out(`  .mjs files in the population                       ${files}`);
out(`  carrying the REFUSAL-LIST convention               ${withRefusal} of ${files}`);
out(`  carrying the looser K_ NAME convention             ${withNames} of ${files}`);
const P4 = withNames >= withRefusal && withRefusal < files;
out(`  P4  ${P4 ? 'HIT' : 'REFUTED'} — looser >= refusal (${withNames >= withRefusal}) and refusal < all (${withRefusal < files})`);

rule('SUMMARY — each cell on its own line, never fused');
out(`  P1 recovery      ${P1 ? 'HIT' : 'REFUTED'}`);
out(`  P2 as registered ${P2_as_registered === null ? 'UNGRADEABLE' : P2_as_registered ? 'HIT' : 'REFUTED'}`);
out(`  P3 undifferentiated ${P3 ? 'HIT' : 'REFUTED'}`);
out(`  P4 reach         ${P4 ? 'HIT' : 'REFUTED'}   (refusal ${withRefusal}/${files} · names ${withNames}/${files})`);
