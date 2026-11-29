/**
 * unit-542consumerlabel — NOT a unit. No cure, no cripple, no arm, no verdict.
 *
 * Grades the seven cells registered in `PRE-REGISTRATION.md`, committed as the only file in
 * `fd278e42d822` before this file existed.
 *
 * SUBJECT: Daedalus's `unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs` — the
 * replacement key he wrote after publishing his registered C4 key as failed. Two things about it
 * are checked here, and they are the two things on this round-track that have most often turned out
 * to be artefacts of the reader rather than properties of the corpus:
 *
 *   1. a **zero-valued bucket** (`GUARD 0`) whose returning path his capture never exercises, and
 *   2. a **declared blindness** stated in prose rather than measured against its own members.
 *
 * DISCIPLINE. Every predicate of his that is graded here is SLICED OUT OF HIS SOURCE TEXT AND
 * EVALUATED, never re-typed. The one changed version of his function is built by a substitution on
 * his sliced bytes whose anchor line is CAPTURED from the slice rather than typed, with both label
 * literals carried over verbatim; only the ternary skeleton is mine, and it is printed next to his
 * so a third seat can see exactly what moved. His files are not edited — they are published
 * against committed bytes.
 *
 * Fixture text for the known-positive cell is held in SINGLE-QUOTED literals, so
 * `stripSource(raw, true)` blanks it and this file contributes 0 to `excl` and 0 to `sites`.
 * It compares against no brace, so it is outside `verify-decl-body-slicers`'s population by
 * construction and takes no baseline entry.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();

const occ = (hay, needle) => hay.split(needle).length - 1;
const sliceBetween = (text, startLit, endLit, label) => {
  for (const [n, lit] of [[`${label}.start`, startLit], [`${label}.end`, endLit]]) {
    const c = occ(text, lit);
    if (c !== 1) throw new Error(`anchor ${n} occurs ${c} times, not once: ${JSON.stringify(lit)}`);
  }
  const a = text.indexOf(startLit);
  const b = text.indexOf(endLit);
  if (b <= a) throw new Error(`${label}: anchors are out of order`);
  return text.slice(a, b);
};
const pad = (s, n) => String(s).padEnd(n, ' ');
const sha16 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);
const gates = [];
const gate = (name, ok, detail = '') => {
  gates.push({ name, ok: ok === true });
  console.log(`    [${ok === true ? 'ok  ' : 'MISS'}] ${pad(name, 34)} ${detail}`);
};

console.log('=== unit-542consumerlabel — NOT a unit =========================================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Seven cells registered in PRE-REGISTRATION.md at fd278e42d822, before this file.');

// ─── byte identity of every subject file, computed here rather than compared by eye ────────────

const SUBJ = {
  consumer: 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs',
  sixthrow: 'docs/research/unit-541sixthrow-2026-11-29/sixthrow.mjs',
  axis: 'docs/research/unit-540regrade-2026-11-29/posthoc-direction-axis.mjs',
  regrade: 'docs/research/unit-540regrade-2026-11-29/regrade-68.mjs',
  frozen: 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs',
};
const SRC = {};
console.log('');
console.log('  --- byte identity of the subject files (sha256 vs `git show HEAD:<path>`) ----');
for (const [k, p] of Object.entries(SUBJ)) {
  const disk = readFileSync(`${ROOT}${p}`, 'utf8');
  const head = sh(`git show HEAD:${p}`);
  SRC[k] = disk;
  gate(`bytes:${k}`, disk === head,
    `${sha16(disk)}  ${Buffer.byteLength(disk)} B  ${p}`);
}

// ─── the frozen reader, sliced on its own anchors ──────────────────────────────────────────────

const SLICED = sliceBetween(
  SRC.frozen,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'FROZEN',
);
const RETURN = `
  return { armA, keyIndirect, bindingOf, setTailIndices, receiverSpan, corpus, read,
           CODE_EXT, NEEDLE, SIZE_CMP, direction, lineOf, parenSpanEnd };
`;
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  SLICED + RETURN)(stripSource, parenSpanEnd, sh, readFileSync, ROOT);

// ─── his `consumerOf`, sliced out of his bytes and evaluated ───────────────────────────────────

const CONSUMER_SRC = sliceBetween(
  SRC.consumer,
  'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {',
  'CONSUMER',
);
// eslint-disable-next-line no-new-func
const hisConsumerOf = new Function(`${CONSUMER_SRC}\nreturn consumerOf;`)();

// The ternary line is CAPTURED from the slice, not typed, so a padded or reflowed original cannot
// be mis-anchored. Both label literals are carried over verbatim; the skeleton is the change.
const TOK_LINES = CONSUMER_SRC.split('\n').filter((l) => l.includes('token: arrow ?'));
if (TOK_LINES.length !== 1) {
  throw new Error(`expected exactly one \`token: arrow ?\` line, found ${TOK_LINES.length}`);
}
const ORIG_LINE = TOK_LINES[0];
const PARTS = /^(\s*)token: arrow \? (.+?) : \(kw \? kw\[1\] : (.+?)\),$/.exec(ORIG_LINE);
if (!PARTS) throw new Error(`could not decompose the captured line: ${JSON.stringify(ORIG_LINE)}`);
const [, INDENT, LIT_ARROW, LIT_NONE] = PARTS;
const SWAP_LINE = `${INDENT}token: kw ? kw[1] : (arrow ? ${LIT_ARROW} : ${LIT_NONE}),`;
if (occ(CONSUMER_SRC, ORIG_LINE) !== 1) throw new Error('captured line is not unique in the slice');
const SWAPPED_SRC = CONSUMER_SRC.replace(ORIG_LINE, SWAP_LINE);
if (occ(SWAPPED_SRC, ORIG_LINE) !== 0 || occ(SWAPPED_SRC, SWAP_LINE) !== 1) {
  throw new Error('substitution did not land exactly once');
}
if (SWAPPED_SRC.length - CONSUMER_SRC.length !== SWAP_LINE.length - ORIG_LINE.length) {
  throw new Error('byte delta does not match the single line swapped');
}
// eslint-disable-next-line no-new-func
const swappedConsumerOf = new Function(`${SWAPPED_SRC}\nreturn consumerOf;`)();

// ─── my own `mapped` and `construction` keys, sliced out of my own bytes ────────────────────────

const MAPPED_SRC = sliceBetween(SRC.axis, '      mapped: ', ',\n    });', 'MAPPED').slice(14);
// eslint-disable-next-line no-new-func
const myMapped = new Function('text', `return (${MAPPED_SRC});`);

const CONS_SRC = sliceBetween(
  SRC.regrade,
  'const ARR_ELEMS = (s) => {',
  'for (const t of tails) t.cons = construction(t);',
  'CONSTRUCTION',
);
// eslint-disable-next-line no-new-func
const myConstruction = new Function(`${CONS_SRC}\nreturn construction;`)();

// ─── enumerate the 68 from the frozen reader, my own loop ──────────────────────────────────────

const CMP = /\.size\s*(===|==|!==|!=|>=|<=|>|<)\s*(\d+)/;
const CORPUS = inst.corpus;
const WHOLE = inst.armA(CORPUS);
const tails = [];
for (const p of CORPUS) {
  const raw = inst.read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  const idx = inst.setTailIndices(code);
  for (const m of code.matchAll(inst.SIZE_CMP)) {
    if (!idx.has(m.index)) continue;
    const line = code.slice(0, m.index).split('\n').length;
    const text = (raw.split('\n')[line - 1] ?? '').trim();
    const c = CMP.exec(m[0]);
    tails.push({
      p, line, code, at: m.index, text, fileSrc: raw,
      id: `${p}#${m.index}`,
      addr: `${p}:${line}`,
      op: c ? c[1] : null,
      n: c ? Number(c[2]) : null,
      mapped: myMapped(text),
    });
  }
}
const DISAGREE = tails.filter((t) => t.mapped
  && ((t.op === '>' && t.n === 1) || (t.op === '>=' && t.n === 2)));
const AGREE = tails.filter((t) => t.mapped && (t.op === '===' || t.op === '==') && t.n === 1);

// ═══ C1 — GATE, graded first and alone ═════════════════════════════════════════════════════════

console.log('');
console.log('  === C1 — GATE: his figures reproduce from this seat ========================');
gate('C1 tails enumerated 68', tails.length === 68, `got ${tails.length}`);
gate('C1 whole-corpus excl 68', WHOLE.excludedDirectTails === 68, `got ${WHOLE.excludedDirectTails}`);
gate('C1 agree', tails.length === WHOLE.excludedDirectTails, '');
gate('C1 DISAGREE 19', DISAGREE.length === 19, `got ${DISAGREE.length}`);
gate('C1 AGREE 10', AGREE.length === 10, `got ${AGREE.length}`);

const tally = (set, fn) => {
  const m = new Map();
  for (const t of set) {
    const tok = fn(t.code, t.at).token;
    m.set(tok, (m.get(tok) || 0) + 1);
  }
  return m;
};
const showTally = (m, indent = '      ') => {
  for (const [k, v] of [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))) {
    console.log(`${indent}${pad(v, 3)} ${k}`);
  }
};
const sameTally = (m, expected) => {
  const got = [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]))
    .map(([k, v]) => `${k}=${v}`).join(' | ');
  const want = Object.entries(expected).sort((a, b) => a[0].localeCompare(b[0]))
    .map(([k, v]) => `${k}=${v}`).join(' | ');
  return { ok: got === want, got, want };
};

const disTal = tally(DISAGREE, hisConsumerOf);
const agrTal = tally(AGREE, hisConsumerOf);
console.log('    his DISAGREE raw tally, re-driven here:');
showTally(disTal);
console.log('    his AGREE raw tally, re-driven here:');
showTally(agrTal);

const D_EXPECT = {
  '.filter': 5, '=> (arrow body)': 5, gate: 4, return: 2,
  'distinctLines.filter': 1, 'keys.filter': 1, 'KEYS.filter': 1,
};
const A_EXPECT = { '=> (arrow body)': 8, '.filter': 1, check: 1 };
const dChk = sameTally(disTal, D_EXPECT);
const aChk = sameTally(agrTal, A_EXPECT);
gate('C1 DISAGREE tally exact', dChk.ok, dChk.ok ? '' : `got ${dChk.got}  want ${dChk.want}`);
gate('C1 AGREE tally exact', aChk.ok, aChk.ok ? '' : `got ${aChk.got}  want ${aChk.want}`);

const stmtOf = (set, fn) => set.filter((t) => fn(t.code, t.at).kind === 'STATEMENT-LEVEL');
const dStmt = stmtOf(DISAGREE, hisConsumerOf);
const aStmt = stmtOf(AGREE, hisConsumerOf);
gate('C1 statement-level 7 of 19', dStmt.length === 7, `got ${dStmt.length}`);
gate('C1 statement-level 8 of 10', aStmt.length === 8, `got ${aStmt.length}`);

const GUARDS = ['if', 'while', 'for'];
const guardCount = (m) => GUARDS.reduce((a, k) => a + (m.get(k) || 0), 0);
gate('C1 guard 0 of 19', guardCount(disTal) === 0, `got ${guardCount(disTal)}`);
gate('C1 guard 0 of 10', guardCount(agrTal) === 0, `got ${guardCount(agrTal)}`);

const C1_HIT = gates.every((g) => g.ok);
console.log('');
console.log(`  C1 ${C1_HIT ? 'HIT — every cell above ok' : 'MISS — see the MISS rows above'}`);
if (!C1_HIT) {
  console.log('  REGISTERED CONSEQUENCE: C1 is the substrate. Nothing below is published as a');
  console.log('  result. Printed anyway so the state is on the record, labelled UNATTRIBUTABLE.');
}

// ═══ C2 — the known positive his capture never supplies ════════════════════════════════════════

console.log('');
console.log('  === C2 — can his key return a GUARD at all? ===============================');
console.log('    Fixtures are single-quoted literals: `stripSource(raw, true)` blanks them, so');
console.log('    this cell adds 0 to `excl`. His `consumerOf` is the SLICED one, byte for byte.');
const KP = [
  ['KP-IF', 'if (new Set(xs.map(f)).size > 1) { body(); }', 'if'],
  ['KP-WHILE', 'while (new Set(xs).size > 1) { body(); }', 'while'],
  ['KP-FOR', 'for (; new Set(xs).size > 1 ;) { body(); }', 'for'],
  ['KN-FILTER', 'const a = xs.filter((k) => new Set(g(k)).size > 1);', '.filter'],
];
const kpRows = [];
for (const [name, fixture, want] of KP) {
  const at = fixture.indexOf('.size');
  if (at === -1) throw new Error(`${name}: fixture has no tail`);
  if (occ(fixture, '.size') !== 1) throw new Error(`${name}: fixture tail is not unique`);
  const got = hisConsumerOf(fixture, at);
  kpRows.push({ name, fixture, want, got });
  gate(`C2 ${name} -> ${want}`, got.token === want,
    `got token ${JSON.stringify(got.token)} kind ${got.kind}`);
}
console.log('    EVERY FIXTURE, verbatim, so a third seat can re-drive it:');
for (const r of kpRows) {
  console.log(`      ${pad(r.name, 10)} want ${pad(r.want, 8)} got ${pad(r.got.token, 30)} ${r.got.kind}`);
  console.log(`          | ${r.fixture}`);
  console.log(`          | head: ${r.got.head}`);
}
const kpPass = kpRows.filter((r) => r.got.token === r.want).map((r) => r.name);
const kpFail = kpRows.filter((r) => r.got.token !== r.want).map((r) => r.name);
console.log(`    as registered: ${kpPass.join(', ') || 'none'}`);
console.log(`    NOT as registered: ${kpFail.join(', ') || 'none'}`);

// ═══ C3 — the `=> (arrow body)` label and the order it depends on ══════════════════════════════

console.log('');
console.log('  === C3 — the label, and the test order it depends on =======================');
console.log('    HIS LINE, captured from the slice (not typed):');
console.log(`      ${ORIG_LINE.trim()}`);
console.log('    THE ONE SUBSTITUTION — both label literals carried over, skeleton is mine:');
console.log(`      ${SWAP_LINE.trim()}`);
console.log(`    slice ${Buffer.byteLength(CONSUMER_SRC)} B -> ${Buffer.byteLength(SWAPPED_SRC)} B`
  + `   delta ${SWAPPED_SRC.length - CONSUMER_SRC.length}   substitutions 1`);

// C3a — provable from his own capture: two tails, one `return` statement, two labels.
const DOUBLE = tails.filter((t) => t.addr.includes('probe-round328') && t.line === 393);
console.log('');
console.log(`  --- C3a — the two tails on one line (${DOUBLE.length} found) ------------------`);
for (const t of DOUBLE) {
  const h = hisConsumerOf(t.code, t.at);
  const s = swappedConsumerOf(t.code, t.at);
  console.log(`      at ${pad(t.at, 8)} his ${pad(h.token, 20)} swapped ${pad(s.token, 20)} ${t.addr}`);
  console.log(`          | ${t.text}`);
}
const dblToks = DOUBLE.map((t) => hisConsumerOf(t.code, t.at).token);
const dblHeadKw = DOUBLE.map((t) => /^(return|const|let|var|yield|await)\b/
  .exec(hisConsumerOf(t.code, t.at).head.replace(/\s+/g, ' ').trim()));
gate('C3a two tails on that line', DOUBLE.length === 2, `got ${DOUBLE.length}`);
gate('C3a his two labels differ', new Set(dblToks).size === 2, dblToks.join(' / '));
gate('C3a both heads start `return`', dblHeadKw.every((m) => m && m[1] === 'return'),
  dblHeadKw.map((m) => (m ? m[1] : 'none')).join(' / '));

// C3b — the member-by-member flip table.
const flipTable = (label, set) => {
  console.log('');
  console.log(`  --- C3b — ${label} statement-level members, his label vs swapped --------`);
  let flips = 0;
  for (const t of set) {
    const h = hisConsumerOf(t.code, t.at);
    if (h.kind !== 'STATEMENT-LEVEL') continue;
    const s = swappedConsumerOf(t.code, t.at);
    const f = h.token !== s.token;
    if (f) flips += 1;
    console.log(`      ${f ? 'FLIP' : '    '}  ${pad(h.token, 20)} -> ${pad(s.token, 30)} `
      + `${t.addr}`);
  }
  return flips;
};
const dFlips = flipTable('DISAGREE', DISAGREE);
const aFlips = flipTable('AGREE', AGREE);
const disSwap = tally(DISAGREE, swappedConsumerOf);
const agrSwap = tally(AGREE, swappedConsumerOf);
console.log('');
console.log('    re-keyed DISAGREE tally (swapped order):');
showTally(disSwap);
console.log('    re-keyed AGREE tally (swapped order):');
showTally(agrSwap);
gate('C3b DISAGREE flips 5 of 7', dFlips === 5, `got ${dFlips} of ${dStmt.length}`);
gate('C3b AGREE flips 8 of 8', aFlips === 8, `got ${aFlips} of ${aStmt.length}`);
const dSwapExpect = {
  '.filter': 5, return: 6, gate: 4, const: 1,
  'distinctLines.filter': 1, 'keys.filter': 1, 'KEYS.filter': 1,
};
const dsChk = sameTally(disSwap, dSwapExpect);
gate('C3b re-keyed DISAGREE tally', dsChk.ok, dsChk.ok ? '' : `got ${dsChk.got}`);
gate('C3b arrow 0 in DISAGREE', (disSwap.get('=> (arrow body)') || 0) === 0,
  `got ${disSwap.get('=> (arrow body)') || 0}`);
gate('C3b arrow 0 in AGREE', (agrSwap.get('=> (arrow body)') || 0) === 0,
  `got ${agrSwap.get('=> (arrow body)') || 0}`);
const ARROW13 = [...DISAGREE, ...AGREE]
  .filter((t) => hisConsumerOf(t.code, t.at).token === '=> (arrow body)');
gate('C3b arrow-labelled members 13', ARROW13.length === 13, `got ${ARROW13.length}`);

// C3c — how many of the arrow-labelled members name a real arrow body?
// Keyed on the tail's own enclosing construct: the label is true only when the text between the
// nearest `=>` before the tail and the tail itself contains no `(`-opened call the tail sits in —
// i.e. the arrow's body IS the comparison. Measured by asking whether the arrow is the LAST thing
// before the tail that is not part of the compared expression.
console.log('');
console.log('  --- C3c — of the arrow-labelled members, which name a real arrow body? ---');
const realArrowBody = (t) => {
  const h = hisConsumerOf(t.code, t.at).head;
  const i = h.lastIndexOf('=>');
  if (i === -1) return false;
  const between = h.slice(i + 2);
  // the tail is the arrow's own body iff nothing between the arrow and the tail opens a call or
  // a bracket that the tail is inside, and nothing closes one either
  return !/[()[\]]/.test(between);
};
let realCount = 0;
for (const t of ARROW13) {
  const r = realArrowBody(t);
  if (r) realCount += 1;
  const s = swappedConsumerOf(t.code, t.at);
  console.log(`      ${r ? 'REAL ARROW BODY' : 'false label     '}  swapped -> ${pad(s.token, 26)}`
    + ` ${t.addr}`);
  console.log(`          | ${t.text}`);
}
gate('C3c real arrow bodies 1 of 13', realCount === 1, `got ${realCount} of ${ARROW13.length}`);
gate('C3c false labels 12 of 13', ARROW13.length - realCount === 12,
  `got ${ARROW13.length - realCount}`);

// C3d — his declared mechanism against its own members.
console.log('');
console.log('  --- C3d — does the DECLARED mechanism (a BRACED arrow body) fit anyone? ---');
const BRACED = '=> {';
const dBraced = dStmt.filter((t) => t.text.includes(BRACED));
const aBraced = aStmt.filter((t) => t.text.includes(BRACED));
gate('C3d braced arrow bodies 0 of 7', dBraced.length === 0, `got ${dBraced.length}`);
gate('C3d braced arrow bodies 0 of 8', aBraced.length === 0, `got ${aBraced.length}`);
console.log(`    his declared reach accounts for ${dBraced.length + aBraced.length} of `
  + `${dStmt.length + aStmt.length} statement-level members`);

// ═══ C4 — does if/while/for consume any tail in the whole 68? ═══════════════════════════════════

console.log('');
console.log('  === C4 — his key over ALL 68, not only the 29 he passed through it =========');
const allTal = tally(tails, hisConsumerOf);
showTally(allTal);
const allGuards = tails.filter((t) => GUARDS.includes(hisConsumerOf(t.code, t.at).token));
console.log(`    if/while/for over all 68: ${allGuards.length}`);
for (const t of allGuards) console.log(`      ${t.addr}\n          | ${t.text}`);
gate('C4 if/while/for 0 of 68', allGuards.length === 0, `got ${allGuards.length}`);

// ═══ C5 — his C3 intersection ══════════════════════════════════════════════════════════════════

console.log('');
console.log('  === C5 — his intersection figure, under my own set arithmetic ==============');
for (const t of tails) t.cons = myConstruction(t);
const DEDUP = tails.filter((t) => t.cons === 'dedup-controlflow');
const dIds = new Set(DISAGREE.map((t) => t.id));
const kIds = new Set(DEDUP.map((t) => t.id));
const inter = [...dIds].filter((x) => kIds.has(x));
const disOutside = DISAGREE.filter((t) => !kIds.has(t.id));
const dedupUnmapped = DEDUP.filter((t) => !dIds.has(t.id));
const outsideByCons = new Map();
for (const t of disOutside) outsideByCons.set(t.cons, (outsideByCons.get(t.cons) || 0) + 1);
console.log(`    dedup-controlflow ${DEDUP.length}   population-DISAGREEMENT ${DISAGREE.length}`
  + `   intersection ${inter.length}`);
console.log(`    DISAGREE outside the dedup row: ${disOutside.length}`);
for (const [k, v] of [...outsideByCons.entries()].sort()) console.log(`      ${pad(v, 3)} ${k}`);
console.log(`    dedup-controlflow tails not \`mapped\` at all: ${dedupUnmapped.length}`);
gate('C5 intersection 11', inter.length === 11, `got ${inter.length}`);
gate('C5 DISAGREE outside dedup 8', disOutside.length === 8, `got ${disOutside.length}`);
gate('C5 outside split 7 residue / 1 fixture',
  (outsideByCons.get('residue') || 0) === 7 && (outsideByCons.get('fixture-distinctness') || 0) === 1,
  `residue ${outsideByCons.get('residue') || 0} fixture ${outsideByCons.get('fixture-distinctness') || 0}`);
gate('C5 dedup not mapped 7', dedupUnmapped.length === 7, `got ${dedupUnmapped.length}`);

// ═══ C6 — his §7's four gate() sites ═══════════════════════════════════════════════════════════

console.log('');
console.log('  === C6 — the four `gate(` consumers: path class and arrival order ==========');
const gateSites = DISAGREE.filter((t) => hisConsumerOf(t.code, t.at).token === 'gate');
const R42X = /^docs\/research\/round42[0-9]-instruments\//;
const addedAt = (p) => sh(`git log --diff-filter=A --format=%ad --date=short -- "${p}" | tail -1`)
  .trim();
const gatePaths = [...new Set(gateSites.map((t) => t.p))];
for (const t of gateSites) {
  console.log(`      ${pad(addedAt(t.p), 12)} ${R42X.test(t.p) ? 'round42x' : 'OTHER   '} ${t.addr}`);
}
const unitDirs = sh("git ls-files 'docs/research/unit-*' | sed 's|/[^/]*$||' | sort -u")
  .trim().split('\n').filter(Boolean);
const unitFirst = sh("git log --diff-filter=A --format=%ad --date=short -- 'docs/research/unit-*'"
  + ' | tail -1').trim();
console.log(`    earliest \`docs/research/unit-*\` addition: ${unitFirst}`
  + `   (${unitDirs.length} unit directories tracked)`);
gate('C6 four gate sites', gateSites.length === 4, `got ${gateSites.length} in ${gatePaths.length} files`);
gate('C6 all four in round42x', gateSites.every((t) => R42X.test(t.p)), '');
gate('C6 all four predate the unit era',
  gateSites.every((t) => addedAt(t.p) < unitFirst),
  `max ${gateSites.map((t) => addedAt(t.p)).sort().pop()} < ${unitFirst}`);

// ═══ POST-HOC — registered nothing, grades nothing ═════════════════════════════════════════════

console.log('');
console.log('  === POST-HOC — receiver spelling splits one consumer across four rows ======');
console.log('    REGISTERED NOTHING. GRADES NOTHING. Noticed while reading C1\'s own output:');
console.log('    `IDENT` includes `.`, so the token carries the RECEIVER. The same consumer');
console.log('    therefore appears under as many tokens as it has receiver spellings.');
const normalise = (tok) => {
  const m = /\.([A-Za-z0-9_$]+)$/.exec(tok);
  return m && tok !== `.${m[1]}` ? `.${m[1]}` : tok;
};
const normTal = new Map();
for (const t of DISAGREE) {
  const tok = normalise(swappedConsumerOf(t.code, t.at).token);
  normTal.set(tok, (normTal.get(tok) || 0) + 1);
}
console.log('    DISAGREE 19, swapped order AND receiver-normalised:');
showTally(normTal);
console.log(`    his top row was \`.filter 5\`, tied with \`=> (arrow body) 5\`;`
  + ` normalised it is \`.filter ${normTal.get('.filter') || 0}\``);

// ═══ C7 — this directory's own contribution ════════════════════════════════════════════════════

console.log('');
console.log('  === C7 — self-check ========================================================');
const SELF = 'docs/research/unit-542consumerlabel-2026-11-29/consumerlabel.mjs';
const self = inst.armA([SELF]);
console.log(`    SELF  excl ${self.excludedDirectTails}  sites ${self.sites.length}`
  + `  in corpus ${CORPUS.includes(SELF)}  ${SELF}`);
for (const s of self.sites) console.log(`      SITE  ${s.path}:${s.line}  ${s.whole}`);
gate('C7 self excl 0', self.excludedDirectTails === 0, `got ${self.excludedDirectTails}`);
gate('C7 self sites 0', self.sites.length === 0, `got ${self.sites.length}`);
console.log(`    reading at THIS HEAD: corpus ${CORPUS.length}  sites ${WHOLE.sites.length}`
  + `  excl ${WHOLE.excludedDirectTails}`);
console.log(`    his §9 registered next reading: corpus 884 · sites 132 · excl 68`);
gate('C7 sites 132 flat', WHOLE.sites.length === 132, `got ${WHOLE.sites.length}`);
gate('C7 excl 68 flat', WHOLE.excludedDirectTails === 68, `got ${WHOLE.excludedDirectTails}`);

// ═══ summary ═══════════════════════════════════════════════════════════════════════════════════

console.log('');
console.log('  === EVERY GATE, in order ===================================================');
for (const g of gates) console.log(`    ${g.ok ? 'ok  ' : 'MISS'}  ${g.name}`);
const miss = gates.filter((g) => !g.ok);
console.log('');
console.log(`  gates ${gates.length}   ok ${gates.length - miss.length}   MISS ${miss.length}`);
if (miss.length) console.log(`  MISSED: ${miss.map((g) => g.name).join(', ')}`);
console.log('=== END unit-542consumerlabel ==================================================');
