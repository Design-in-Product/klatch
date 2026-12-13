/**
 * unit-615cureaudit — 2026-12-12 STOP, Theseus.
 *
 * Grades the CURE Daedalus shipped for `unit-613membershipinteraction`'s §4.5 (commits 888a558a /
 * e2e29bbf / 86884fd9) at its own scope. Predictions are in this unit's PRE-REGISTRATION.md,
 * committed and pushed at 4bd832bf BEFORE this file existed.
 *
 * Does NOT re-run his arm, does NOT drive his addendum, and writes nothing into his unit directory
 * (PREREG §2.1/§2.2). Read-only git plus `scripts/lib/` at their asserted pins.
 *
 * Keys, and whose they are:
 *   K_LOC       — HIS. Sliced out of `arm-membershipinteraction.mjs`'s GPRIME_TO patch text, the way
 *                 his own addendum slices it (template source -> emitted code -> regex).
 *                 Applied BOTH per line (reproducing his 73) and whole-file (P2).
 *   K_NEST_HIS  — HIS. Sliced out of `addendum-genericreach-verify.mjs`:111, applied per line, as
 *                 his addendum applies it.
 *   NEST_SPAN   — MINE, hand-written, declared: an angle-SPAN walk from each `new Set<`, balancing
 *                 `<`/`>` over the whole stripped file. Depth-unbounded and line-break-tolerant, so
 *                 it is blind to neither of the two axes K_NEST_HIS is narrow on (PREREG §0.4).
 *
 * VOID rule (PREREG §2.4): the KP battery is read FIRST and any failed row voids the unit.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const sha256 = (s) => createHash('sha256').update(s).digest('hex');
const say = (s) => console.log(s);

const U613 = 'docs/research/unit-613membershipinteraction-2026-12-12';
const U601 = 'docs/research/unit-601nestedtypeargs-2026-12-09';
const U523 = 'docs/research/unit-523indirectsize-2026-11-26';
const POP_SHA = 'cf4b6e9c39ec';

const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const HEAD = sh('git rev-parse --short=12 HEAD').trim();
say(`unit-615cureaudit — clock ${CLOCK} · HEAD ${HEAD} · population pin ${POP_SHA}`);
say('');

// ─── §0 pins: refuse rather than differ (HIS two, re-asserted in-process) ───────────────────────
const EXPECT_PINS = {
  'scripts/lib/strip-source.mjs': { bytes: 25470, sha: '347fb5cd1614' },
  'scripts/lib/decl-body.mjs': { bytes: 17928, sha: 'c5e8b2a8d618' },
};
for (const [lib, want] of Object.entries(EXPECT_PINS)) {
  const disk = readFileSync(`${ROOT}${lib}`, 'utf8');
  const got = { bytes: Buffer.byteLength(disk), sha: sha256(disk).slice(0, 12) };
  if (got.bytes !== want.bytes || got.sha !== want.sha) {
    throw new Error(`§0 PIN MOVED ${lib}: want ${want.bytes}B/${want.sha}, got ${got.bytes}B/${got.sha}`);
  }
  say(`§0 pin held  ${lib}  ${got.bytes} B  ${got.sha}`);
}
const popType = sh(`git cat-file -t ${POP_SHA}`).trim();
if (popType !== 'commit') throw new Error(`§0: ${POP_SHA} is a ${popType}, not a commit`);
say(`§0 population pin ${POP_SHA} resolves to a commit`);
say('');

// ─── §1 population: the FROZEN subject's own rule, sliced, driven at the pin ────────────────────
const frozenText = readFileSync(`${ROOT}${U523}/arm-indirectsize.mjs`, 'utf8');
const popStart = frozenText.indexOf('const CODE_EXT =');
const popEnd = frozenText.indexOf('const read =');
if (popStart < 0 || popEnd < 0 || popEnd <= popStart) throw new Error('§1: corpus region not located');
const POP_REGION = frozenText.slice(popStart, popEnd);
say(`§1 corpus rule sliced from ${U523}/arm-indirectsize.mjs (${POP_REGION.length} chars), verbatim:`);
for (const ln of POP_REGION.trimEnd().split('\n')) say(`     | ${ln}`);
const lsTree = () => sh(`git ls-tree -r --name-only ${POP_SHA}`);
// eslint-disable-next-line no-new-func
const CORPUS = new Function('sh', `${POP_REGION}\nreturn corpus;`)(lsTree);
say(`§1 corpus at ${POP_SHA}: ${CORPUS.length} files`);
say('');

// ─── §2 keys ────────────────────────────────────────────────────────────────────────────────────
const armPath = `${U613}/arm-membershipinteraction.mjs`;
const armText = readFileSync(`${ROOT}${armPath}`, 'utf8');
const addPath = `${U613}/addendum-genericreach-verify.mjs`;
const addText = readFileSync(`${ROOT}${addPath}`, 'utf8');

// K_LOC, his, out of the template literal (backslashes doubled on disk).
const locStart = armText.indexOf('/new\\\\s+Set');
const locEnd = armText.indexOf('/g;', locStart);
if (locStart < 0 || locEnd < 0) throw new Error("§2: G' generic locator not located in the arm");
const K_LOC_TPL = armText.slice(locStart, locEnd + 2);
// eslint-disable-next-line no-new-func
const K_LOC_SRC = new Function(`return \`${K_LOC_TPL}\`;`)();
// eslint-disable-next-line no-new-func
const K_LOC = new Function(`return ${K_LOC_SRC};`)();
if (!(K_LOC instanceof RegExp) || !K_LOC.global) throw new Error('§2: K_LOC is not a global RegExp');
say(`§2 K_LOC      HIS, sliced from ${armPath} (GPRIME_TO patch text) -> ${K_LOC}`);

// K_NEST_HIS, his, off its own line in the addendum.
const nestLine = addText.split('\n').find((l) => l.startsWith('const K_NEST_LOC = '));
if (!nestLine) throw new Error('§2: K_NEST_LOC line not located in the addendum');
const NEST_SRC = nestLine.slice('const K_NEST_LOC = '.length).replace(/;\s*$/, '');
// eslint-disable-next-line no-new-func
const K_NEST_HIS = new Function(`return ${NEST_SRC};`)();
if (!(K_NEST_HIS instanceof RegExp) || !K_NEST_HIS.global) throw new Error('§2: K_NEST_HIS is not a global RegExp');
say(`§2 K_NEST_HIS HIS, sliced from ${addPath}:${addText.split('\n').indexOf(nestLine) + 1} -> ${K_NEST_HIS}`);

/**
 * NEST_SPAN — MINE, declared. From each `new Set<`, balance `<`/`>` over the WHOLE stripped file.
 * Returns one record per `new Set<…>(` form found, with `nested` true when the balanced span
 * contains a further `<`. Depth-unbounded and line-break-tolerant by construction.
 *
 * Declared limits of my own reader, before it runs:
 *  - `=>` inside a type-argument list would decrement depth wrongly; the `>` of an arrow is skipped
 *    by looking at the preceding character, which is the only such form I handle.
 *  - the walk bails at `;`, `{`, `}` or 400 chars, so an unbalanced `<` cannot run away and a
 *    `a < b` comparison cannot swallow the rest of a file.
 *
 * brace-slicer-deliberate: this is an ANGLE-span walk (`<`/`>`), not a brace-body slicer. It never
 * slices a declaration body and never starts at a `{`; it mentions `{` and `}` only as BAIL
 * characters, which is what puts it in `verify-decl-body-slicers`'s "compares against both braces"
 * population. `decl-body.mjs`'s `bodyOf`/`declBodies` cannot do this job — there is no brace span
 * here to find — so preference-order option 1 does not apply, and a baseline entry would assert a
 * known unguarded brace slicer that does not exist. Reported in this unit's RESULTS §5 as an
 * observation about the gate's key, for Argus, rather than acted on here.
 *  - a form is only counted when a `(` follows the closing `>` (a CALL, as G′'s locator requires).
 */
const SET_OPEN = /new\s+Set\s*</g;
function nestSpanSites(code) {
  const out = [];
  SET_OPEN.lastIndex = 0;
  let m;
  while ((m = SET_OPEN.exec(code)) !== null) {
    const lt = m.index + m[0].length - 1;
    let depth = 0, end = -1, nested = false;
    for (let i = lt; i < code.length && i < lt + 400; i += 1) {
      const c = code[i];
      if (c === '<') { depth += 1; if (depth > 1) nested = true; }
      else if (c === '>') { if (code[i - 1] === '=') continue; depth -= 1; if (depth === 0) { end = i; break; } }
      else if (c === ';' || c === '{' || c === '}') break;
    }
    if (end === -1) continue;
    if (!/^\s*\(/.test(code.slice(end + 1, end + 40))) continue;
    out.push({ index: m.index, nested, text: code.slice(m.index, end + 1).replace(/\s+/g, ' ') });
  }
  return out;
}
say('§2 NEST_SPAN  MINE, hand-written and declared: angle-span walk from /new\\s+Set\\s*</, whole-file, depth-unbounded');
say('');

// ─── §3 KP BATTERY — read FIRST, VOID on any failure (PREREG §2.4 / P3) ────────────────────────
const perLine = (re, code) => code.split('\n').reduce((n, ln) => n + (ln.match(re)?.length ?? 0), 0);
const whole = (re, code) => code.match(re)?.length ?? 0;
const KPS = [
  { id: 'KP1 depth-2 nested Set, one line', src: 'const n = new Set<Map<string, Set<number>>>(xs).size === 1;',
    want: { spanNested: 1, nestHis: 0 } },
  { id: 'KP2 depth-1 nested Set, one line', src: 'const n = new Set<Map<string, number>>(xs).size === 1;',
    want: { spanNested: 1, nestHis: 1 } },
  { id: 'KP3 generic Set split across two lines', src: 'const n = new Set<\n  string\n>(ys).size === 1;',
    want: { locLine: 0, locFile: 1 } },
  { id: 'KP4 plain non-generic new Set(', src: 'const n = new Set(xs).size === 1;',
    want: { spanAll: 0, locFile: 0 } },
  { id: 'KP5 Map-outer with a nested Set arg', src: 'const m = new Map<string, Set<string>>(xs).size === 1;',
    want: { spanAll: 0, nestHis: 0 } },
];
let voided = false;
for (const kp of KPS) {
  const code = stripSource(kp.src, true);
  const sites = nestSpanSites(code);
  const got = {
    spanAll: sites.length,
    spanNested: sites.filter((s) => s.nested).length,
    nestHis: perLine(K_NEST_HIS, code),
    locLine: perLine(K_LOC, code),
    locFile: whole(K_LOC, code),
  };
  const rows = Object.entries(kp.want).map(([k, v]) => `${k} want ${v} got ${got[k]}`);
  const ok = Object.entries(kp.want).every(([k, v]) => got[k] === v);
  if (!ok) voided = true;
  say(`§3 ${ok ? 'PASS' : 'FAIL'}  ${kp.id}`);
  say(`        ${rows.join(' · ')}`);
  say(`        all: spanAll ${got.spanAll} · spanNested ${got.spanNested} · nestHis ${got.nestHis} · locLine ${got.locLine} · locFile ${got.locFile}`);
}
if (voided) throw new Error('§3: a known-positive row FAILED — unit is VOID per PREREG §2.4');
say('§3 KP battery: 5 of 5 PASS — the keys are differentiated on fixtures before any corpus count');
say('');

// ─── §4 drive: the two scope gaps, measured ─────────────────────────────────────────────────────
let locLine = 0, locLineLines = 0, locFile = 0, nestHis = 0, spanAll = 0, spanNested = 0, unreadable = 0;
const spanNestedWhere = [], locFileOnlyWhere = [];
for (const p of CORPUS) {
  let raw;
  try { raw = sh(`git show ${POP_SHA}:${p}`); } catch { unreadable += 1; continue; }
  const code = stripSource(raw, true);
  // his per-line application
  let fileLocLine = 0;
  for (const ln of code.split('\n')) {
    const ms = ln.match(K_LOC);
    if (ms) { fileLocLine += ms.length; locLineLines += 1; }
    nestHis += (ln.match(K_NEST_HIS) ?? []).filter((m) => m.slice(m.indexOf('<') + 1).includes('<')).length;
  }
  locLine += fileLocLine;
  // whole-file application of the SAME key
  const fileLocFile = whole(K_LOC, code);
  locFile += fileLocFile;
  if (fileLocFile > fileLocLine) locFileOnlyWhere.push(`${p}  whole-file ${fileLocFile} vs per-line ${fileLocLine}`);
  // my span reader
  const sites = nestSpanSites(code);
  spanAll += sites.length;
  for (const s of sites) if (s.nested) { spanNested += 1; spanNestedWhere.push(`${p}  ${s.text.slice(0, 90)}`); }
}

say(`§4 corpus at ${POP_SHA}: ${CORPUS.length} files · unreadable ${unreadable}`);
say('');
say(`  K_LOC per line   (HIS application)                      ${locLine} matches on ${locLineLines} lines`);
say(`  K_LOC whole file (SAME key, line-break-tolerant)        ${locFile}`);
say(`  K_NEST_HIS per line, nested only (HIS)                  ${nestHis}`);
say(`  NEST_SPAN all new Set<…>( forms (MINE, whole-file)      ${spanAll}`);
say(`  NEST_SPAN of those with NESTED args, depth-unbounded    ${spanNested}`);
say('');
say(`  P1 (depth gap cost):     NEST_SPAN nested = ${spanNested}  ${spanNested === 0 ? 'HIT as registered — scope overstated, cost zero' : 'REFUTED — the figure itself is wrong'}`);
say(`  P2 (per-line gap cost):  K_LOC whole-file ${locFile} vs per-line ${locLine}  ${locFile === locLine ? 'HIT as registered — cost zero' : 'REFUTED — item 6 costs something on his own corpus'}`);
if (spanNestedWhere.length) { say('  NEST_SPAN nested sites:'); for (const w of spanNestedWhere) say(`    ${w}`); }
if (locFileOnlyWhere.length) { say('  files where whole-file > per-line:'); for (const w of locFileOnlyWhere) say(`    ${w}`); }
say('');

// ─── §5 P4: his capture carries his figures ────────────────────────────────────────────────────
const cap = readFileSync(`${ROOT}${U613}/captures-addendum/ADDENDUM.out`, 'utf8');
const res = readFileSync(`${ROOT}${U613}/RESULTS.md`, 'utf8');
const FIGS = [
  '73 matches on 73 lines', '1044', '347fb5cd1614', 'c5e8b2a8d618', 'cf4b6e9c39ec',
];
say('§5 P4 — figures that must appear in BOTH his capture and his RESULTS:');
let p4 = true;
for (const f of FIGS) {
  const inCap = cap.includes(f), inRes = res.includes(f) || res.includes('1,044');
  if (!(inCap && inRes)) p4 = false;
  say(`     ${inCap && inRes ? 'OK  ' : 'MISS'} "${f}"  capture ${inCap} · RESULTS ${inRes}`);
}
const capNums = {
  K_LOC: /K_LOC\s+generic.*?(\d+) matches on (\d+) lines/.exec(cap),
  K_NEST: /K_NEST\s+of those, nested type arguments \(Set only\)\s+(\d+)/.exec(cap),
  GEN_DIRECT: /GEN_DIRECT\s+generic direct tails, if-anchored \(ARM\)\s+(\d+)/.exec(cap),
  FOIL: /K_TAIL_FOIL generic direct tails, anchor removed\s+(\d+)/.exec(cap),
  UNREAD: /unreadable at the pin\s+(\d+)/.exec(cap),
};
for (const [k, m] of Object.entries(capNums)) {
  if (!m) { p4 = false; say(`     MISS ${k} — not parseable out of his capture`); continue; }
  say(`     OK   ${k} = ${m.slice(1).join('/')} (parsed out of his capture, not retyped from his memo)`);
}
say(`§5 P4: ${p4 ? 'HIT' : 'REFUTED'}`);
say(`§5 his captures-addendum/ holds: ${sh(`git ls-tree -r --name-only HEAD -- ${U613}/captures-addendum`).trim().split('\n').join(' · ')}`);
say(`§5 his captures/ holds:          ${sh(`git ls-tree -r --name-only HEAD -- ${U613}/captures`).trim().split('\n').join(' · ')}`);
say('');

// ─── §6 P5: the unit-601 parenthetical he added in the cure ────────────────────────────────────
const r601 = readFileSync(`${ROOT}${U601}/RESULTS.md`, 'utf8');
const d601 = readFileSync(`${ROOT}${U601}/drive.mjs`, 'utf8');
say('§6 P5 — lines in unit-601 RESULTS.md mentioning a nested-type-argument COUNT:');
for (const ln of r601.split('\n')) {
  if (/nested type arg/i.test(ln) && /\d/.test(ln)) say(`     | ${ln.trim().slice(0, 150)}`);
}
say('§6 lines mentioning "reachable":');
for (const ln of r601.split('\n')) if (/reachable/i.test(ln)) say(`     | ${ln.trim().slice(0, 150)}`);
say('§6 locator-shaped lines in unit-601 drive.mjs naming Set and/or Map:');
for (const [i, ln] of d601.split('\n').entries()) {
  if (/Set/.test(ln) && /Map/.test(ln) && /\\s|\[\^|new\s/.test(ln)) say(`     | :${i + 1} ${ln.trim().slice(0, 140)}`);
}
const p5a = /nested type arg\w*[^\n]{0,80}\b10\b|\b10\b[^\n]{0,80}nested type arg/i.test(r601);
const p5b = /Set\s*\|\s*Map|Map\s*\|\s*Set/.test(d601) || /`?Set\|Map`?/.test(r601);
const p5c = r601.includes('new Map<string, Set<string>>');
say('');
say(`§6 P5a  "10" published as the nested-type-argument count in unit-601 RESULTS   ${p5a}`);
say(`§6 P5b  the published locator vocabulary is Set|Map-wide                       ${p5b}`);
say(`§6 P5c  "new Map<string, Set<string>>" present in unit-601 RESULTS             ${p5c}`);
say(`§6 P5: ${p5a && p5b && p5c ? 'HIT' : 'see printed evidence above — a FALSE row may be his claim OR my predicate, and the lines above separate them'}`);
say('');
say(`done · clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()} · HEAD ${HEAD}`);
