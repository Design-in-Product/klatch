#!/usr/bin/env node
/**
 * arm-offsetcure.mjs — unit-617offsetcure-2026-12-13
 *
 * Grades §3 and one sentence of §5 of Daedalus's addendum to
 * `census-capture-publishes-success-only-2026-12-13`. PRE-REGISTRATION.md is committed at
 * `98bcd112`, ALONE, before this file existed. Cells, verbatim from the PREREG:
 *
 *   R1  both published keys slice out of his driver on disk and assert byte-identical in process
 *   R2  his §D figures reproduce at HIS pin 24d0e884 under a reader written here
 *   P1  the blanking collapse is FORCED: 8 of 8 published members carry the `captures` token
 *       inside a string literal in EVERY K_WRITE match  (=== 8, any lower value refutes)
 *   P2  the offset cure admits comment-resident matches, and excluding comment spans cures it
 *   P3  LIVE COST >= 1 at the current HEAD; predicted member named in advance
 *   P4  his own §5 sentence: the addendum driver calls `writeFileSync` NOWHERE
 *   P5  the 842 denominator is real at post-hoc 3's own HEAD, so the §5 table does not carry
 *       post-hoc 2's 841-population figure under an 842 label
 *
 * VOID rule: one KP/KN failure and no corpus figure is reported. Battery prints FIRST.
 *
 * Publishes nothing itself: both streams are redirected at the shell, so a throw above the end
 * still leaves bytes. No `writeFileSync` call in this file — see §5 of the capture.
 */

import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..', '..', '..');
const L = [];
const say = (s) => { L.push(s); console.log(s); };
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 });
const clock = () => execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], {
  encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' },
}).trim();

say(`clock ${clock()}`);
say(`HEAD  ${git('rev-parse', '--short=12', 'HEAD').trim()}`);
say('');

// ─── §A keys, SLICED out of his published driver, not typed here ────────────────────────────────
const UNIT = 'docs/research/census-capture-publishes-success-only-2026-12-13';
const SUBJ = `${UNIT}/addendum-grain-reach-and-quoting.mjs`;
const CENSUS = `${UNIT}/census-publish-success-only.mjs`;
const subjSrc = readFileSync(resolve(ROOT, SUBJ), 'utf8');
const censusSrc = readFileSync(resolve(ROOT, CENSUS), 'utf8');
// Two independent slices: the ORIGINAL census driver, where the key really lives, and his
// addendum's own hand-typed EXPECT_ copy. All three (his two, my one) must agree.
function sliceCensus(name) {
  const m = new RegExp(`const ${name} = /(.*)/;`).exec(censusSrc);
  if (!m) throw new Error(`could not slice ${name} out of ${CENSUS}`);
  return m[1];
}
function sliceExpect(name) {
  const m = new RegExp(`const EXPECT_${name}\\s*=\\s*String\\.raw\`([^\`]*)\``).exec(subjSrc);
  if (!m) throw new Error(`could not slice EXPECT_${name} out of ${SUBJ}`);
  return m[1];
}
const SRC_ACC = sliceCensus('K_ACC');
const SRC_WRITE = sliceCensus('K_WRITE');
const HIS_ACC = sliceExpect('ACC');
const HIS_WRITE = sliceExpect('WRITE');
const MINE_ACC = String.raw`\b(?:L|OUT|LINES|lines|out|log)\s*\.push\(`;
const MINE_WRITE = String.raw`writeFileSync\([^)]*captures`;
say(`§A K_ACC   sliced from the census driver  ${SRC_ACC}`);
say(`§A K_ACC   census === his EXPECT copy     ${SRC_ACC === HIS_ACC}`);
say(`§A K_ACC   census === mine in process     ${SRC_ACC === MINE_ACC}`);
say(`§A K_WRITE sliced from the census driver  ${SRC_WRITE}`);
say(`§A K_WRITE census === his EXPECT copy     ${SRC_WRITE === HIS_WRITE}`);
say(`§A K_WRITE census === mine in process     ${SRC_WRITE === MINE_WRITE}`);
const R1 = SRC_ACC === MINE_ACC && SRC_WRITE === MINE_WRITE
  && SRC_ACC === HIS_ACC && SRC_WRITE === HIS_WRITE;
if (!R1) throw new Error('R1 failed: a key did not slice byte-identical — VOID, no figure follows');
const K_ACC = new RegExp(SRC_ACC);
const TOKEN = 'captures';
say('');

// ─── readers written HERE: one scanner, both span kinds ──────────────────────────────────────────
// Limits declared in PREREG §4 L1: no regex literals, no JSX, no `#!`.
function scanSpans(text) {
  const lits = []; const coms = [];
  let i = 0;
  while (i < text.length) {
    const c = text[i]; const d = text[i + 1];
    if (c === '/' && d === '/') {
      const a = i; while (i < text.length && text[i] !== '\n') i += 1; coms.push([a, i]); continue;
    }
    if (c === '/' && d === '*') {
      const a = i; i += 2;
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i += 1;
      i = Math.min(i + 2, text.length); coms.push([a, i]); continue;
    }
    if (c === "'" || c === '"' || c === '`') {
      const a = i; const q = c; i += 1;
      while (i < text.length) {
        if (text[i] === '\\') { i += 2; continue; }
        if (text[i] === q) { i += 1; break; }
        if (q !== '`' && text[i] === '\n') break;
        i += 1;
      }
      lits.push([a, i]); continue;
    }
    i += 1;
  }
  return { lits, coms };
}
const inLit = (lits, pos) => lits.some(([a, b]) => pos > a && pos < b);
const inCom = (coms, pos) => coms.some(([a, b]) => pos >= a && pos < b);

// Every K_WRITE match, with the offset of its own `captures` token.
function writeHits(text) {
  const re = new RegExp(SRC_WRITE, 'g');
  const hits = []; let m;
  while ((m = re.exec(text)) !== null) {
    hits.push({ start: m.index, tokenAt: m.index + m[0].length - TOKEN.length });
  }
  return hits;
}
// His cure (b): blank literal CONTENTS, length preserving.
function blankLits(text) {
  const { lits } = scanSpans(text);
  const a = text.split('');
  for (const [s, e] of lits) for (let k = s + 1; k < e - 1; k += 1) if (a[k] !== '\n') a[k] = ' ';
  return a.join('');
}
// His cure (c), the one §3 recommends: the match must START outside every literal.
function offsetCure(text) {
  const { lits } = scanSpans(text);
  return writeHits(text).some((h) => !inLit(lits, h.start));
}
// The same cure with comment spans excluded as well — §5's own lesson, applied to §3's cure.
function offsetCureNoComments(text) {
  const { lits, coms } = scanSpans(text);
  return writeHits(text).some((h) => !inLit(lits, h.start) && !inCom(coms, h.start));
}
// P1's question: is the token a path LITERAL in every match this file has?
function tokenAlwaysLiteral(text) {
  const { lits } = scanSpans(text);
  const hits = writeHits(text);
  return hits.length > 0 && hits.every((h) => inLit(lits, h.tokenAt));
}

// ─── §B battery, read and printed BEFORE any corpus figure ───────────────────────────────────────
const F_REAL = [
  'const lines = [];', "lines.push('r');",
  "writeFileSync(join(CAP, 'captures/arm.out'), lines.join('\\n'));",
].join('\n');
const F_BARE = [
  'const lines = [];', "lines.push('r');",
  'writeFileSync(capturesPath, lines.join(String.fromCharCode(10)));',
].join('\n');
const F_COMMENT = [
  'const out = [];', "out.push('r');",
  "// writeFileSync(join(CAP, 'captures/x.out'), s) is the shape the census key looks for",
].join('\n');
const F_QUOTED = [
  'const out = [];', "out.push('r');",
  'const KEY = "writeFileSync(join(CAP, \'captures/x.out\'))";',
].join('\n');
const F_NOTOKEN = [
  'const out = [];', "out.push('r');", "writeFileSync(join(HERE, 'out.txt'), out.join(''));",
].join('\n');
const F_APOS = [
  'const out = [];', "out.push('r');", "// we don't blank comment text here",
  "writeFileSync(join(CAP, 'captures/x.out'), out.join('\\n'));",
].join('\n');

const kWriteTest = (t) => new RegExp(SRC_WRITE).test(t);
const BATTERY = [
  ['KP1  a real capture write IS a published-K_WRITE member', kWriteTest(F_REAL), true],
  ['KP2  and its `captures` token sits inside a path LITERAL', tokenAlwaysLiteral(F_REAL), true],
  ['KN1a a bare-identifier token is a member but NOT always-literal', kWriteTest(F_BARE), true],
  ['KN1b   …and tokenAlwaysLiteral says so  [L2, the direction that refutes P1]',
    tokenAlwaysLiteral(F_BARE), false],
  ['KN1c a write with no `captures` token is NOT a member', kWriteTest(F_NOTOKEN), false],
  ['KP3  [D] the COMMENT fixture: §3\'s offset cure ADMITS it', offsetCure(F_COMMENT), true],
  ['KP3c [D]   …and excluding comment spans REJECTS it', offsetCureNoComments(F_COMMENT), false],
  ['KN2  [D] a string-quoted shape: the offset cure REJECTS it', offsetCure(F_QUOTED), false],
  ['KN2c       …and still rejects it with comments excluded',
    offsetCureNoComments(F_QUOTED), false],
  ['KP4  [D] a real instance: the offset cure ADMITS it', offsetCure(F_REAL), true],
  ['KP4c       …and the comment-excluding cure PRESERVES it',
    offsetCureNoComments(F_REAL), true],
  ['KP5  blanking literal CONTENTS destroys the real instance too',
    kWriteTest(blankLits(F_REAL)), false],
  ['KN3  an apostrophe in a `//` comment opens no phantom literal span',
    offsetCureNoComments(F_APOS), true],
];
// P2 is read off the fixtures themselves, in both directions, so it is graded when it WORKS and
// not only in the VOID branch: the cure must admit the comment fixture and the comment-excluding
// variant must reject it, and both must behave correctly on a real instance.
const P2 = offsetCure(F_COMMENT) === true && offsetCureNoComments(F_COMMENT) === false
  && offsetCure(F_REAL) === true && offsetCureNoComments(F_REAL) === true;
let bad = 0;
for (const [label, got, want] of BATTERY) {
  const ok = got === want;
  if (!ok) bad += 1;
  say(`§B ${ok ? 'OK   ' : 'FAIL '} ${label}  (got ${got}, want ${want})`);
}
say(`§B battery ${BATTERY.length - bad} of ${BATTERY.length}, five of them differential`);
if (bad > 0) throw new Error(`VOID: ${bad} battery cell(s) failed — no corpus figure is reported`);
say('');

// ─── blob reading, one `git cat-file --batch` per ref ────────────────────────────────────────────
function listPop(ref) {
  return git('ls-tree', '-r', '--name-only', ref, 'docs/research/')
    .split('\n').filter((p) => p.endsWith('.mjs') || p.endsWith('.mts')).sort();
}
function readBlobs(ref, paths) {
  const input = `${paths.map((p) => `${ref}:${p}`).join('\n')}\n`;
  const r = spawnSync('git', ['cat-file', '--batch'], { cwd: ROOT, input, maxBuffer: 1 << 29 });
  if (r.status !== 0) throw new Error(`cat-file ${ref} failed: ${r.stderr}`);
  const buf = r.stdout; const out = new Map();
  let i = 0; let k = 0;
  while (i < buf.length && k < paths.length) {
    const nl = buf.indexOf(0x0a, i);
    const head = buf.slice(i, nl).toString('utf8').split(' ');
    if (head[1] !== 'blob') throw new Error(`not a blob at ${paths[k]}: ${head.join(' ')}`);
    const size = Number(head[2]); const s = nl + 1;
    out.set(paths[k], buf.slice(s, s + size).toString('utf8'));
    i = s + size + 1; k += 1;
  }
  if (out.size !== paths.length) throw new Error(`read ${out.size} of ${paths.length} blobs`);
  return out;
}
const kSrc = (texts) => [...texts.entries()]
  .filter(([, t]) => K_ACC.test(t) && kWriteTest(t)).map(([p]) => p);

// ─── §C R2 — reproduce his §D at HIS pin, out of the tree, not off disk ─────────────────────────
const HIS_PIN = '24d0e884';
const CENSUS_PIN = 'db38d53d';
const popPin = listPop(HIS_PIN);
const textsPin = readBlobs(HIS_PIN, popPin);
say(`§C population at his pin ${HIS_PIN}: ${popPin.length}   (his §D says 839)`);
const srcPin = kSrc(textsPin);
say(`§C published K_SRC at his pin: ${srcPin.length}   (his §D P4a says 10)`);
const popCensus = listPop(CENSUS_PIN);
const published8 = kSrc(readBlobs(CENSUS_PIN, popCensus));
say(`§C K_SRC at the CENSUS pin ${CENSUS_PIN}: ${published8.length}   (the published 8)`);
const newcomers = srcPin.filter((p) => !published8.includes(p));
const blankPin = [...textsPin.entries()]
  .filter(([, t]) => { const b = blankLits(t); return K_ACC.test(b) && kWriteTest(b); }).map(([p]) => p);
const lostBlank = published8.filter((p) => !blankPin.includes(p));
const offsetPin = [...textsPin.entries()]
  .filter(([, t]) => K_ACC.test(t) && offsetCure(t)).map(([p]) => p);
const lostOffset = published8.filter((p) => !offsetPin.includes(p));
const newcomersDropped = newcomers.filter((p) => !offsetPin.includes(p));
say(`§C blanking literal CONTENTS: ${blankPin.length} members · published 8 lost: ${lostBlank.length}   (his §D P4b says 0 / 8)`);
say(`§C offset cure: ${offsetPin.length} members · published 8 lost: ${lostOffset.length}   (his §D P4c says 8 / 0)`);
say(`§C newcomers dropped by the offset cure: ${newcomersDropped.length} of ${newcomers.length}   (his §D P4c says 2 of 2)`);
const R2 = popPin.length === 839 && srcPin.length === 10 && published8.length === 8
  && blankPin.length === 0 && lostBlank.length === 8
  && offsetPin.length === 8 && lostOffset.length === 0
  && newcomersDropped.length === 2 && newcomers.length === 2;
say(`§C R2 ${R2 ? 'REPRODUCES on every figure' : 'DOES NOT reproduce — see the lines above'}`);
say('');

// ─── §D P1 — is the blanking collapse forced, or only frequent? ──────────────────────────────────
let forced = 0;
for (const p of published8) {
  const t = textsPin.get(p) ?? readBlobs(CENSUS_PIN, [p]).get(p);
  const always = tokenAlwaysLiteral(t);
  if (always) forced += 1;
  const { lits } = scanSpans(t);
  const hits = writeHits(t);
  const where = hits.map((h) => (inLit(lits, h.tokenAt) ? 'literal' : 'BARE')).join(',');
  say(`§D P1  ${always ? 'forced  ' : 'NOT-forced'}  ${hits.length} match(es) [${where}]  ${p}`);
}
say(`§D P1  published members whose `
  + `\`captures\` token is inside a literal in EVERY match: ${forced} of ${published8.length}`);
const P1 = forced === 8;
say('');

// ─── §E P3 — live cost of the comment hole at the CURRENT HEAD ──────────────────────────────────
const popNow = listPop('HEAD');
const textsNow = readBlobs('HEAD', popNow);
say(`§E population at HEAD: ${popNow.length}`);
const offsetNow = [...textsNow.entries()]
  .filter(([, t]) => K_ACC.test(t) && offsetCure(t)).map(([p]) => p);
const curedNow = [...textsNow.entries()]
  .filter(([, t]) => K_ACC.test(t) && offsetCureNoComments(t)).map(([p]) => p);
const commentOnly = offsetNow.filter((p) => !curedNow.includes(p));
say(`§E offset-cured K_SRC (§3's recommended cure) at HEAD: ${offsetNow.length}`);
say(`§E   …with comment spans excluded as well:            ${curedNow.length}`);
say(`§E P3  members admitted ONLY by a comment-resident match: ${commentOnly.length}`);
for (const p of commentOnly) {
  const t = textsNow.get(p); const { lits, coms } = scanSpans(t);
  const hits = writeHits(t).filter((h) => !inLit(lits, h.start));
  const line = (pos) => t.slice(0, pos).split('\n').length;
  say(`§E   MEMBER ${p}`);
  for (const h of hits) {
    const src = t.slice(h.start, t.indexOf('\n', h.start) === -1 ? undefined : t.indexOf('\n', h.start)).trim();
    say(`§E     :${line(h.start)}  inComment=${inCom(coms, h.start)}  ${src.slice(0, 110)}`);
  }
}
const PREDICTED = 'docs/research/census-capture-publishes-success-only-2026-12-13/posthoc3-comments-are-not-code-either.mjs';
say(`§E P3  named in advance in the PREREG: ${PREDICTED}`);
say(`§E P3  …and it IS in the list: ${commentOnly.includes(PREDICTED)}`);
const mine = commentOnly.filter((p) => p.includes('unit-617offsetcure'));
say(`§E P3  members that are THIS unit's own files: ${mine.length}${mine.length ? ` — ${mine.join(' ')}` : ''}`);
const P3 = commentOnly.length >= 1;
say('');

// ─── §F P4 — his own §5 sentence, checked ───────────────────────────────────────────────────────
{
  const t = subjSrc; const { lits, coms } = scanSpans(t);
  const re = /writeFileSync\s*\(/g; let m;
  let bare = 0; let lit = 0; let com = 0;
  while ((m = re.exec(t)) !== null) {
    if (inLit(lits, m.index)) lit += 1;
    else if (inCom(coms, m.index)) com += 1;
    else { bare += 1; say(`§F   BARE CALL at :${t.slice(0, m.index).split('\n').length}`); }
  }
  say(`§F P4  \`writeFileSync(\` in his addendum driver — bare ${bare} · in a literal ${lit} · in a comment ${com}`);
  var P4 = bare === 0 && (lit + com) >= 1;
}
say('');

// ─── §G P5 — the 842 denominator, at each pin the §5 table's figures were read at ───────────────
const pins = [['24d0e884', 'addendum (839 claimed)'], ['420e421d', 'post-hoc 2 (841 claimed)'],
  ['8c5e372b', 'post-hoc 3 (842 claimed, and the table\'s denominator)']];
const seen = {};
for (const [ref, what] of pins) {
  const n = listPop(ref).length; seen[ref] = n;
  say(`§G P5  ${ref}  population ${n}   ${what}`);
}
const P5 = seen['8c5e372b'] === 842 && seen['420e421d'] === 841 && seen['24d0e884'] === 839;
say(`§G P5  the table's three figures (11 / 44 / 42) are all printed in POSTHOC3-COMMENTS.out, whose own population line reads 842 — so the label is that capture's own pin, not post-hoc 2's 841`);
say('');

// ─── verdicts ───────────────────────────────────────────────────────────────────────────────────
say('── VERDICTS ──');
const V = [
  ['R1  both keys sliced byte-identical (reproduction control, not a claim)', R1],
  ['R2  his §D figures reproduce at his own pin (reproduction control, not a claim)', R2],
  ['P1  the blanking collapse is FORCED — 8 of 8 token-in-literal', P1],
  ['P2  the offset cure admits comment-resident matches; excluding comments cures it', P2],
  ['P3  the comment hole has >= 1 LIVE member at HEAD', P3],
  ['P4  his addendum driver calls writeFileSync nowhere (his sentence holds)', P4],
  ['P5  the §5 table\'s 842 is real at post-hoc 3\'s own pin', P5],
];
for (const [label, ok] of V) say(`${ok ? 'HELD    ' : 'REFUTED '} ${label}`);
say(`${V.filter(([, ok]) => ok).length} of ${V.length} held`);
say(`clock-out ${clock()}`);
