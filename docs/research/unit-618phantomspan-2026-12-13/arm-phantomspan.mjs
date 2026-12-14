/**
 * unit-618phantomspan — the phantom-span hole neither memo covers.
 *
 * PRE-REGISTRATION.md was committed ALONE, before this file existed. This file was committed
 * before it ran. Read that file first; the expectations are not restated here.
 *
 * Both scanners under test are SLICED OUT OF THEIR PUBLISHED FILES AS SOURCE TEXT and evaluated in
 * process, never re-typed: mine out of the census addendum, Theseus's out of his unit-617 arm
 * ([[feedback_slicing_the_inputs_but_retyping_the_verdict]]). The published keys are sliced out of
 * the published census driver and asserted byte-identical before any RegExp is built.
 *
 * NOTE ON THIS FILE'S OWN MEMBERSHIP (PREREG P5): the shape under study appears below ONLY inside
 * string literals, in fixtures. It is deliberately never written bare in a comment.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { declBodies } from '../../../scripts/lib/decl-body.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const say = (s) => { console.log(s); };
const CENSUS = 'docs/research/census-capture-publishes-success-only-2026-12-13';
const U617 = 'docs/research/unit-617offsetcure-2026-12-13';
const HIS_HEAD = 'e4af7359';     // the HEAD his ARM.out:2 prints
const CENSUS_PIN = 'db38d53d';   // the pin the published 8 were measured at

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);
say('');

// ─── §A slice the published keys, assert, then build ────────────────────────────────────────────
const censusText = readFileSync(`${ROOT}${CENSUS}/census-publish-success-only.mjs`, 'utf8');
const sliceKey = (name) => {
  const m = censusText.match(new RegExp(`const ${name} = /(.*)/;`));
  if (!m) throw new Error(`§A VOID: could not slice ${name} out of the published census driver`);
  return m[1];
};
const SRC_ACC = sliceKey('K_ACC');
const SRC_WRITE = sliceKey('K_WRITE');
const EXPECT_ACC = String.raw`\b(?:L|OUT|LINES|lines|out|log)\s*\.push\(`;
const EXPECT_WRITE = String.raw`writeFileSync\([^)]*captures`;
say(`§A K_ACC   sliced  ${SRC_ACC}`);
say(`§A K_WRITE sliced  ${SRC_WRITE}`);
say(`§A both match the text this arm was written against: ${SRC_ACC === EXPECT_ACC && SRC_WRITE === EXPECT_WRITE}`);
if (SRC_ACC !== EXPECT_ACC || SRC_WRITE !== EXPECT_WRITE) {
  throw new Error('§A VOID: the published key text has moved under this arm');
}
const K_ACC = new RegExp(SRC_ACC);
const K_WRITE = new RegExp(SRC_WRITE);

// ─── §B slice BOTH scanners out of their published files, as source text ────────────────────────
// CORRECTION 3, after `scripts/verify-decl-body-slicers.mjs` flagged this file. This was a
// hand-rolled brace scan starting at the first `{` after the header — exactly the defect that gate
// exists to catch, and exactly the lesson already filed as "check scripts/lib before hand-rolling a
// detector". A first-`{` scan is wrong on four live mechanisms in this tree (a TS type literal or
// object default in the parameter list, a JSDoc `@type` brace, a brace-bearing return type). Using
// the library reader instead, which refuses rather than mis-slicing. Cleared by preference order 1,
// not by a baseline entry — baselining it would be relaxing a gate to fit.
function sliceFn(text, name, where) {
  const d = declBodies(text).find((x) => x.name === name);
  if (!d) throw new Error(`§B VOID: no declaration ${name} in ${where}`);
  if (d.kind !== 'block' || d.bodyEnd === null) {
    throw new Error(`§B VOID: ${name} in ${where} came back ${d.kind} (${d.reason})`);
  }
  return text.slice(d.headStart, d.bodyEnd + 1);
}
const addendumText = readFileSync(`${ROOT}${CENSUS}/addendum-grain-reach-and-quoting.mjs`, 'utf8');
const hisArmText = readFileSync(`${ROOT}${U617}/arm-offsetcure.mjs`, 'utf8');

const MINE_SPANS = sliceFn(addendumText, 'literalSpans', 'the census addendum');
const MINE_WRITE_OUT = sliceFn(addendumText, 'writeOutsideLiteral', 'the census addendum');
const HIS_SPANS = sliceFn(hisArmText, 'scanSpans', "Theseus's unit-617 arm");

// CORRECTION 1, after run 1 (`ARM-run1-refused.err`). This was `sh('printf %s ' + JSON.stringify(s)
// + ' | shasum -a 256')`. A JSON-quoted function body is NOT shell-safe: /bin/sh split it and
// printed "command not found" twice, and the digest printed anyway because the pipeline's exit
// status came from `shasum`, not from `printf`. The three digests in run 1's capture are therefore
// FALSE — they digest whatever survived the split. Computed in process now, off no shell at all.
const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex').slice(0, 12);
say('');
say(`§B mine  literalSpans        ${MINE_SPANS.length} chars  ${sha(MINE_SPANS)}`);
say(`§B mine  writeOutsideLiteral ${MINE_WRITE_OUT.length} chars  ${sha(MINE_WRITE_OUT)}`);
say(`§B his   scanSpans           ${HIS_SPANS.length} chars  ${sha(HIS_SPANS)}`);

// Neither scanner may contain any notion of a regex literal. Asserted, not assumed — PREREG §0.
const regexAware = (s) => /regex|RegExp literal|isRegex|prevSignificant/i.test(s);
say(`§B mine  mentions a regex literal at all: ${regexAware(MINE_SPANS)}  (PREREG §0 says false)`);
say(`§B his   mentions a regex literal at all: ${regexAware(HIS_SPANS)}  (PREREG §0 says false)`);
if (regexAware(MINE_SPANS) || regexAware(HIS_SPANS)) {
  throw new Error('§B VOID: PREREG §0 claimed neither scanner knows about regex literals, and one does');
}

// Evaluate the sliced source. This is the subject; nothing below re-implements it.
const mineSpans = eval(`(${MINE_SPANS})`);                            // eslint-disable-line no-eval
const inSpan = (spans, pos) => spans.some(([a, b]) => pos > a && pos < b);
// A sliced body needs its free names (`literalSpans`, `inSpan`, `SRC_WRITE`) bound. Bind them with
// a real closure rather than re-typing the body around them.
const makeWriteOutside = new Function('literalSpans', 'inSpan', 'SRC_WRITE',
  `${MINE_WRITE_OUT}; return writeOutsideLiteral;`);
const writeOut = makeWriteOutside(mineSpans, inSpan, SRC_WRITE);

const hisScan = eval(`(${HIS_SPANS})`);                                // eslint-disable-line no-eval
const hisInLit = (lits, pos) => lits.some(([a, b]) => pos > a && pos < b);

// ─── §B2 the regex-aware variant — the ONLY thing written here rather than sliced ───────────────
// Previous-significant-token test: a `/` starts a regex literal if the last non-space, non-comment
// character before it cannot end an expression. Declared in PREREG §2 as a heuristic, so every
// figure it produces is a LOWER bound.
function literalSpansRegexAware(text) {
  const spans = [];
  let i = 0;
  let prev = '';
  while (i < text.length) {
    const c = text[i];
    if (c === '/' && text[i + 1] === '/') { while (i < text.length && text[i] !== '\n') i += 1; continue; }
    if (c === '/' && text[i + 1] === '*') {
      i += 2;
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i += 1;
      i += 2; continue;
    }
    if (c === '/' && !/[\w$)\]]/.test(prev)) {
      // regex literal: consume to the unescaped closing slash, honouring character classes
      i += 1; let cls = false;
      while (i < text.length) {
        if (text[i] === '\\') { i += 2; continue; }
        if (text[i] === '[') cls = true;
        else if (text[i] === ']') cls = false;
        else if (text[i] === '/' && !cls) { i += 1; break; }
        else if (text[i] === '\n') break;
        i += 1;
      }
      prev = '/';
      continue;
    }
    if (c === "'" || c === '"' || c === '`') {
      const start = i; const q = c; i += 1;
      while (i < text.length) {
        if (text[i] === '\\') { i += 2; continue; }
        if (text[i] === q) { i += 1; break; }
        if (q !== '`' && text[i] === '\n') break;
        i += 1;
      }
      spans.push([start, i]);
      prev = q;
      continue;
    }
    if (!/\s/.test(c)) prev = c;
    i += 1;
  }
  return spans;
}
// Comment spans, recorded rather than skipped — the comment-hole cure §3 now declares.
function commentSpans(text) {
  const coms = []; let i = 0;
  while (i < text.length) {
    if (text[i] === '/' && text[i + 1] === '/') { const a = i; while (i < text.length && text[i] !== '\n') i += 1; coms.push([a, i]); continue; }
    if (text[i] === '/' && text[i + 1] === '*') {
      const a = i; i += 2;
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i += 1;
      i = Math.min(i + 2, text.length); coms.push([a, i]); continue;
    }
    if (text[i] === "'" || text[i] === '"' || text[i] === '`') {
      const q = text[i]; i += 1;
      while (i < text.length) {
        if (text[i] === '\\') { i += 2; continue; }
        if (text[i] === q) { i += 1; break; }
        if (q !== '`' && text[i] === '\n') break;
        i += 1;
      }
      continue;
    }
    i += 1;
  }
  return coms;
}
const inCom = (coms, pos) => coms.some(([a, b]) => pos >= a && pos < b);
const writeOutRegexAware = (text) => {
  const spans = literalSpansRegexAware(text);
  const re = new RegExp(SRC_WRITE, 'g');
  let m;
  while ((m = re.exec(text)) !== null) if (!inSpan(spans, m.index)) return true;
  return false;
};
// Mine, with comment spans excluded as well — Theseus's §3 cure, for R1.
const writeOutNoComments = (text) => {
  const spans = mineSpans(text); const coms = commentSpans(text);
  const re = new RegExp(SRC_WRITE, 'g');
  let m;
  while ((m = re.exec(text)) !== null) if (!inSpan(spans, m.index) && !inCom(coms, m.index)) return true;
  return false;
};
// His scanner, as the offset cure — literals only, which is what his `offsetCure` does.
const hisWriteOut = (text) => {
  const { lits } = hisScan(text);
  const re = new RegExp(SRC_WRITE, 'g');
  let m;
  while ((m = re.exec(text)) !== null) if (!hisInLit(lits, m.index)) return true;
  return false;
};

// ─── §C fixtures ────────────────────────────────────────────────────────────────────────────────
// P1 direction A: a BACKTICK inside a regex character class, then a real capture write lines later.
const BT = String.fromCharCode(96);
const F_REGEX_BT = [
  'const L = [];',
  'L.push("x");',
  `const fence = /[${BT}]/g;`,
  'const body = s.replace(fence, "");',
  '',
  'writeFileSync(captures + "/ARM.out", L.join("\\n"));',
].join('\n');
// P2 direction B, AS REGISTERED: a regex-resident apostrophe ahead of a QUOTED test of the shape.
// Run 1 REFUTED this fixture (KP4/KP6 below, kept and reported rather than retro-fitted). The
// reason is mechanical and is the fixture's, not the prediction's: a `'` phantom span is bounded by
// the LINE (`q !== backtick && text[i] === '\n'` breaks it), so it cannot reach the opening quote of
// a literal on a later line. The registered fixture could not have produced the effect.
const F_REGEX_APOS = [
  'const L = [];',
  'L.push("x");',
  "const tick = /[']/g;",
  'const SHAPE = "writeFileSync(captures";',
  'if (new RegExp(SHAPE).test(src)) L.push("found");',
].join('\n');
// CORRECTION 2, POST-HOC, committed before the second drive. Direction B needs a QUOTE-PARITY shift
// across two quote characters, not just a phantom span: the regex apostrophe pairs with an
// apostrophe living inside a double-quoted string, which consumes that string's opening `"`, so the
// NEXT `"` opens a span and the quoted shape's own text lands in the gap between spans. Labelled
// post-hoc everywhere it is reported; it is not the registered fixture and does not rescue it.
const F_PARITY = [
  'const L = [];',
  'L.push("x");',
  'const re = /[\']/; const msg = "don\'t"; const SHAPE = "writeFileSync(captures";',
  'if (new RegExp(SHAPE).test(src)) L.push("found");',
].join('\n');
// Controls.
const F_REAL = [
  'const L = [];', 'L.push("x");', 'writeFileSync(root + "/captures/ARM.out", L.join("\\n"));',
].join('\n');
const F_QUOTED = [
  'const L = [];', 'L.push("x");', 'const SHAPE = "writeFileSync(captures";', 'test(SHAPE);',
].join('\n');
const F_COMMENT = [
  'const L = [];', 'L.push("x");', '// the shape is writeFileSync(captures and that is the point', 'done(L);',
].join('\n');

// ─── §D battery, read BEFORE any corpus figure. VOID on one failure ─────────────────────────────
const CASES = [
  // controls that pin the readers to the published behaviour
  ['KP1  the real instance is a K_WRITE member', K_WRITE.test(F_REAL), true],
  ['KP2  [D] the real instance: offset cure ADMITS it', writeOut(F_REAL), true],
  ['KN1  [D] the quoted shape: offset cure REJECTS it', writeOut(F_QUOTED), false],
  ['KN2  the comment shape: offset cure ADMITS it (his §3, conceded)', writeOut(F_COMMENT), true],
  ['KN2c       …and with comment spans excluded it REJECTS it', writeOutNoComments(F_COMMENT), false],
  // P1 direction A — the backtick phantom span drops a TRUE member
  ['KP3  [D] P1-A: backtick-in-regex fixture, MINE drops the real write', writeOut(F_REGEX_BT), false],
  ['KP3b [D]   …and the regex-aware variant KEEPS it', writeOutRegexAware(F_REGEX_BT), true],
  ['KP3c       …the fixture really does carry a K_WRITE match', K_WRITE.test(F_REGEX_BT), true],
  // P3 — his reader is wrong in the same way on direction A
  ['KP5  [D] P3: HIS scanner drops the real write on the backtick fixture', hisWriteOut(F_REGEX_BT), false],
  ['KN3       …and HIS scanner is right on the plain controls', hisWriteOut(F_REAL) && !hisWriteOut(F_QUOTED), true],
  // P2 direction B, POST-HOC fixture (CORRECTION 2) — the quote-parity shift
  ['KP7  [D] [POST-HOC] parity fixture: MINE admits the quoted shape', writeOut(F_PARITY), true],
  ['KP7b [D] [POST-HOC]   …and the regex-aware variant REJECTS it', writeOutRegexAware(F_PARITY), false],
  ['KP8  [D] [POST-HOC] HIS scanner admits it too', hisWriteOut(F_PARITY), true],
];
// Kept exactly as registered, REPORTED not enforced: run 1 refuted the fixture, and retro-fitting a
// registered cell to the measurement is the thing not to do. These two do not VOID the run.
const REFUTED_AS_REGISTERED = [
  ['KP4  P1-B as registered: apostrophe fixture, MINE admits the quoted shape', writeOut(F_REGEX_APOS), true],
  ['KP6  P1-B as registered: HIS scanner admits it', hisWriteOut(F_REGEX_APOS), true],
];
say('');
let bad = 0;
const diff = CASES.filter(([n]) => n.includes('[D]')).length;
for (const [name, got, want] of CASES) {
  const ok = got === want;
  if (!ok) bad += 1;
  say(`§D ${ok ? 'OK   ' : 'FAIL '} ${name}  (got ${got}, want ${want})`);
}
say(`§D battery ${CASES.length - bad} of ${CASES.length}, ${diff} of them differential`);
for (const [name, got, want] of REFUTED_AS_REGISTERED) {
  say(`§D ${got === want ? 'HELD ' : 'REFUTED-AS-REGISTERED'} ${name}  (got ${got}, want ${want}) — reported, does not VOID`);
}
if (bad > 0) throw new Error(`§D VOID: ${bad} battery cell(s) failed — no corpus figure is reported`);

// ─── §E population helpers ──────────────────────────────────────────────────────────────────────
const listPop = (ref) => sh(`git ls-files --with-tree=${ref} docs/research`).split('\n').filter((p) => /\.(mjs|mts)$/.test(p));
const readBlob = (ref, p) => { try { return sh(`git show ${ref}:${JSON.stringify(p)}`); } catch { return null; } };
const readAll = (ref, paths) => {
  const out = new Map();
  for (const p of paths) { const t = readBlob(ref, p); if (t !== null) out.set(p, t); }
  return out;
};
const kSrc = (texts, pred) => [...texts.entries()].filter(([, t]) => K_ACC.test(t) && pred(t)).map(([p]) => p);

// ─── §F R1 — his §3 headline, under this seat's own read, at the pin his capture names ──────────
say('');
const popHis = listPop(HIS_HEAD);
const textsHis = readAll(HIS_HEAD, popHis);
say(`§F population at his pin ${HIS_HEAD}: ${textsHis.size}   (his ARM.out:44 says 843)`);
const offHis = kSrc(textsHis, writeOut);
const offHisNoCom = kSrc(textsHis, writeOutNoComments);
say(`§F offset-cured K_SRC:                      ${offHis.length}   (his §E says 9)`);
say(`§F   …with comment spans excluded as well:  ${offHisNoCom.length}   (his §E says 8)`);
const commentOnly = offHis.filter((p) => !offHisNoCom.includes(p));
say(`§F admitted ONLY by a comment-resident match: ${commentOnly.length}   (his §E P3 says 1)`);
for (const p of commentOnly) say(`§F   MEMBER ${p}`);
const R1_MEMBER = `${CENSUS}/posthoc3-comments-are-not-code-either.mjs`;
say(`§F the member the PREREG names is in that list: ${commentOnly.includes(R1_MEMBER)}`);
const R1 = textsHis.size === 843 && offHis.length === 9 && offHisNoCom.length === 8
  && commentOnly.length === 1 && commentOnly.includes(R1_MEMBER);
say(`§F R1 ${R1 ? 'REPRODUCES on every figure' : 'DOES NOT reproduce — figures above are mine against his'}`);

// ─── §G R2 — his §2, the collapse is forced 8 of 8 ──────────────────────────────────────────────
say('');
const popCensus = listPop(CENSUS_PIN);
const textsCensus = readAll(CENSUS_PIN, popCensus);
const published8 = kSrc(textsCensus, (t) => K_WRITE.test(t));
say(`§G published K_SRC at the census pin ${CENSUS_PIN}: ${published8.length}   (the published 8)`);
const TOKEN = 'captures';
const tokenAlwaysLiteral = (text) => {
  const spans = mineSpans(text);
  const re = new RegExp(SRC_WRITE, 'g');
  let m; let n = 0;
  while ((m = re.exec(text)) !== null) {
    const at = m.index + m[0].length - TOKEN.length;
    if (!inSpan(spans, at)) return { every: false, n };
    n += 1;
  }
  return { every: n > 0, n };
};
let forced = 0;
for (const p of published8) {
  const r = tokenAlwaysLiteral(textsCensus.get(p));
  if (r.every) forced += 1;
  say(`§G ${r.every ? 'forced  ' : 'NOT     '} ${r.n} match(es)  ${p}`);
}
say(`§G members whose token is literal-resident in EVERY match: ${forced} of ${published8.length}   (his §2 says 8 of 8)`);
const R2 = forced === published8.length && published8.length === 8;
say(`§G R2 ${R2 ? 'REPRODUCES — the collapse is FORCED, my published "at least as often as" is weaker than the truth' : 'DOES NOT reproduce'}`);

// ─── §H P4 — live reach of the phantom span, no figure predicted ────────────────────────────────
say('');
const popNow = listPop('HEAD');
const textsNow = readAll('HEAD', popNow);
say(`§H population at THIS HEAD: ${textsNow.size}`);
const differ = [];
const quoteInRegex = [];
for (const [p, t] of textsNow) {
  const a = writeOut(t);
  const b = writeOutRegexAware(t);
  if (a !== b) differ.push([p, a, b]);
  // a quote character anywhere inside a span the regex-aware scanner does NOT treat as a literal
  const mineS = mineSpans(t); const awareS = literalSpansRegexAware(t);
  if (mineS.length !== awareS.length) quoteInRegex.push([p, mineS.length, awareS.length]);
}
say(`§H P4  files whose offset-cure VERDICT differs between the two scanners: ${differ.length}   (no figure was predicted)`);
for (const [p, a, b] of differ) say(`§H   DIFFER mine=${a} aware=${b}  ${p}`);
say(`§H     files where the two scanners disagree about the SPAN SET at all: ${quoteInRegex.length}`);
for (const [p, a, b] of quoteInRegex.slice(0, 12)) say(`§H   SPANS  mine=${a} aware=${b}  ${p}`);
if (quoteInRegex.length > 12) say(`§H   …and ${quoteInRegex.length - 12} more`);

// ─── §I P5 — this arm's own membership, predicted in advance ────────────────────────────────────
say('');
const SELF = 'docs/research/unit-618phantomspan-2026-12-13/arm-phantomspan.mjs';
const selfText = readFileSync(`${ROOT}${SELF}`, 'utf8');
const selfAcc = K_ACC.test(selfText);
const selfWrite = K_WRITE.test(selfText);
const selfOffset = writeOut(selfText);
const selfNoCom = writeOutNoComments(selfText);
say(`§I P5  this arm is a K_SRC member by the published key: ${selfAcc && selfWrite}`);
say(`§I P5  §3's offset cure drops it (PREREG says it must): ${!selfOffset}`);
say(`§I P5  comment-resident admission of its own: ${selfOffset && !selfNoCom}   (PREREG says false)`);

say('');
say(`§Z R1 ${R1} · R2 ${R2} · P1/P2/P3 in the battery above · P4 ${differ.length} differing verdict(s)`);
