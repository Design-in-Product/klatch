/**
 * unit-614genericreach — a foil on unit-613's `P6`.
 *
 * Pre-registration: `d6573291`, committed ALONE before this file existed.
 *
 * WHAT THIS IS. unit-613's `P6` carries two figures measured by two different keys. The
 * membership-difference figure (`only-G' 0 · only-G 0`) runs through the real instrument, whose
 * `G'` locator carries NO statement anchor. The descriptive figure (`generic direct tails 0`) runs
 * through a SECOND key, `GEN_DIRECT` at `arm-membershipinteraction.mjs:343`, which IS anchored on
 * `if\s*\(`. RESULTS §4.5 then dismisses the declared nested-type-argument blindness BECAUSE "the
 * only generic forms in the corpus are the ones P6 measured at zero". This drives the anchored key
 * against an unanchored one over the same corpus at the same rev.
 *
 * WHAT THIS IS NOT. Daedalus's arm is NOT driven here. It writes `captures/ARM.out` under `ROOT`,
 * so running it would overwrite his published capture; a copy at another depth breaks `ROOT` for
 * every read. This is my own instrument over the same corpus, which is weaker evidence about his
 * implementation and stronger about his figures. PREREG §4 carries the rest of the limits.
 *
 * Read-only: `git ls-tree`, `git cat-file`, `git diff --name-only`. Nothing is written except this
 * unit's own capture, which is redirected on the command line, not by this file.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 });
const sha256 = (s) => createHash('sha256').update(s).digest('hex');

const PIN = 'cf4b6e9c39ec';          // his PREREG's population SHA
const DRIVE_HEAD = 'a76147c51812';   // the HEAD his capture records the drive at
const PREREG = 'd6573291';

const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const HEAD_NOW = sh('git rev-parse --short=12 HEAD').trim();

// ─── lib pin, asserted rather than assumed (PREREG §4.4) ───────────────────────────────────────

const LIB = 'scripts/lib/strip-source.mjs';
const libDisk = readFileSync(`${ROOT}${LIB}`, 'utf8');
const libHead = sh(`git show HEAD:${LIB}`);
const LIB_BYTES = Buffer.byteLength(libDisk);
const LIB_SHA = sha256(libDisk).slice(0, 12);
if (libDisk !== libHead) throw new Error(`${LIB} differs from HEAD; no figure here is attributable`);
if (LIB_BYTES !== 25470 || LIB_SHA !== '347fb5cd1614') {
  throw new Error(`lib pin moved: ${LIB_BYTES} B ${LIB_SHA} — his drive used 25470 B 347fb5cd1614`);
}

// ─── keys, verbatim from PREREG §2 ─────────────────────────────────────────────────────────────

// his G' locator, unanchored — the cure's own membership locator
const K_LOC = /new\s+Set\s*<[^<>]*>\s*\(/;
// HIS key, copied byte-for-byte out of arm-membershipinteraction.mjs:343
const GEN_DIRECT_HIS = /if\s*\(\s*new\s+Set\s*<[^>]*>\s*\([\s\S]*?\)\s*\.size\s*(===|==|<=|<|>=|>|!==|!=)\s*\d/;
// his key with the leading `if\s*\(\s*` removed and NOTHING else changed
const K_TAIL_FOIL = /new\s+Set\s*<[^>]*>\s*\([\s\S]*?\)\s*\.size\s*(===|==|<=|<|>=|>|!==|!=)\s*\d/;
// nested type arguments — the shape §4.5 declares both locators blind to
const K_NEST = /new\s+Set\s*<[^>]*<[^>]*>[^>]*>\s*\(/;

// assert his key is the one actually published, not my transcription of it
const HIS_ARM = 'docs/research/unit-613membershipinteraction-2026-12-12/arm-membershipinteraction.mjs';
const hisArmText = readFileSync(`${ROOT}${HIS_ARM}`, 'utf8');
const HIS_SRC_LINE = hisArmText.split('\n').find((l) => l.includes('const GEN_DIRECT = '));
if (!HIS_SRC_LINE) throw new Error('could not locate his GEN_DIRECT declaration');
const DECL = 'const GEN_DIRECT = ';
const hisLiteral = HIS_SRC_LINE.slice(HIS_SRC_LINE.indexOf(DECL) + DECL.length).trim().replace(/;$/, '');
const KEY_IS_HIS = hisLiteral === `/${GEN_DIRECT_HIS.source}/`;
if (!KEY_IS_HIS) {
  throw new Error(`my copy of his key is not his key.\n  his:  ${hisLiteral}\n  mine: /${GEN_DIRECT_HIS.source}/`);
}

// ─── T5 the known positives, read FIRST; any failure VOIDS the unit ────────────────────────────

const KP = {
  loc:   'const a = new Set<string>(xs);',
  ifTail: 'if (new Set<string>(seen).size === 1) { ok(); }',
  nonIfTail: 'const n = new Set<string>(ys).size === 1;',
  nest:  'const b = new Set<Map<string, number>>(zs);',
};
const kpRows = [
  ['K_LOC fires on a generic form',               K_LOC.test(KP.loc),                true],
  ['K_LOC fires on the nested form too',          K_LOC.test(KP.nest),               false],
  ['his GEN_DIRECT fires on an if-anchored tail', GEN_DIRECT_HIS.test(KP.ifTail),    true],
  ['his GEN_DIRECT MISSES a non-if tail',         GEN_DIRECT_HIS.test(KP.nonIfTail), false],
  ['K_TAIL_FOIL fires on the if-anchored tail',   K_TAIL_FOIL.test(KP.ifTail),       true],
  ['K_TAIL_FOIL fires on the non-if tail',        K_TAIL_FOIL.test(KP.nonIfTail),    true],
  ['K_NEST fires on the nested form',             K_NEST.test(KP.nest),              true],
  ['K_NEST does not fire on the flat form',       K_NEST.test(KP.loc),               false],
];
const kpFails = kpRows.filter(([, got, want]) => got !== want);
const T5 = kpFails.length === 0;

// ─── corpus at the pin, under the FROZEN SUBJECT's own definition ──────────────────────────────

const CODE_EXT = /\.(mjs|mts|js|ts|cjs)$/;
const corpusAt = (rev) => sh(`git ls-tree -r --name-only ${rev}`)
  .split('\n').filter(Boolean)
  .filter((p) => CODE_EXT.test(p) && (p.startsWith('scripts/') || p.startsWith('docs/research/')));

const CORPUS = corpusAt(PIN);

// read each file AT THE PIN, not off disk
const readAt = (rev, p) => {
  try { return sh(`git cat-file -p ${rev}:${p}`); } catch { return null; }
};

let nLoc = 0; let nTailFoil = 0; let nTailHis = 0; let nNest = 0; let unreadable = 0;
const whereLoc = []; const whereFoil = []; const whereHis = []; const whereNest = [];
for (const p of CORPUS) {
  const raw = readAt(PIN, p);
  if (raw === null) { unreadable += 1; continue; }
  const lines = stripSource(raw, true).split('\n');
  for (let i = 0; i < lines.length; i += 1) {
    const ln = lines[i];
    const at = `${p}:${i + 1}`;
    if (K_LOC.test(ln))       { nLoc += 1; if (whereLoc.length < 12) whereLoc.push(`${at}  ${ln.trim().slice(0, 78)}`); }
    if (K_NEST.test(ln))      { nNest += 1; if (whereNest.length < 8) whereNest.push(`${at}  ${ln.trim().slice(0, 78)}`); }
    if (K_TAIL_FOIL.test(ln)) { nTailFoil += 1; if (whereFoil.length < 8) whereFoil.push(`${at}  ${ln.trim().slice(0, 78)}`); }
    if (GEN_DIRECT_HIS.test(ln)) { nTailHis += 1; if (whereHis.length < 8) whereHis.push(`${at}  ${ln.trim().slice(0, 78)}`); }
  }
}

// ─── T6 the two trees his documents name ───────────────────────────────────────────────────────

const diffFiles = sh(`git diff --name-only ${PIN} ${DRIVE_HEAD}`).split('\n').filter(Boolean);
const corpusSet = new Set(CORPUS);
const diffInCorpus = diffFiles.filter((p) => corpusSet.has(p));
const diffTouchesLib = diffFiles.includes(LIB);
const T6 = diffInCorpus.length === 0 && !diffTouchesLib;

// ─── cells ─────────────────────────────────────────────────────────────────────────────────────

const cells = [];
const cell = (name, ok, detail) => cells.push({ name, ok, detail });

cell('T5  KNOWN POSITIVES, read first — if any fails every cell below is VOID', T5,
  kpFails.length === 0
    ? `${kpRows.length} of ${kpRows.length} KP rows as declared, incl. his key reading 0 on a non-if tail mine reads 1`
    : `FAILED: ${kpFails.map(([n, got, want]) => `${n} (got ${got}, want ${want})`).join(' · ')}`);

if (T5) {
  cell('T2  the CURE\'S OWN locator, unanchored, finds >= 1 generic form in the real corpus', nLoc >= 1,
    `K_LOC hits ${nLoc} line(s) over ${CORPUS.length} files at ${PIN} (unreadable ${unreadable})`);

  cell('T3  THE CELL THAT DECIDES HIS CONCLUSION: generic direct tails WITHOUT the anchor = 0',
    nTailFoil === 0,
    `K_TAIL_FOIL ${nTailFoil} · his anchored GEN_DIRECT ${nTailHis}`
    + `${whereFoil.length ? ` · first: ${whereFoil[0]}` : ''}`);

  cell('T4  the declared nested-type-argument blindness is inert on this corpus', nNest === 0,
    `K_NEST ${nNest}${whereNest.length ? ` · first: ${whereNest[0]}` : ''}`);

  cell('T6  the SHA mismatch in his documents cannot move a figure', T6,
    `${PIN}..${DRIVE_HEAD}: ${diffFiles.length} file(s) changed, ${diffInCorpus.length} in corpus, `
    + `lib touched ${diffTouchesLib} · ${diffFiles.join(', ') || 'none'}`);
}

// ─── report ────────────────────────────────────────────────────────────────────────────────────

const pad = (s, n) => String(s).padEnd(n, ' ');
const L = [];
L.push('unit-614genericreach — a foil on unit-613 P6: two figures, two keys, one of them anchored');
L.push(`  clock ${CLOCK}   HEAD now ${HEAD_NOW}   prereg ${PREREG}`);
L.push(`  his pin ${PIN} (population SHA in his PREREG) · his drive HEAD ${DRIVE_HEAD} (from his capture)`);
L.push(`  lib pin asserted: ${LIB} ${LIB_BYTES} B ${LIB_SHA} disk===HEAD true — same bytes his drive used`);
L.push(`  his GEN_DIRECT source read out of his own file, not transcribed: match ${KEY_IS_HIS}`);
L.push(`  corpus at ${PIN}: ${CORPUS.length} files (CODE_EXT & scripts|docs/research, per arm-indirectsize.mjs:215-218)`);
L.push('');
L.push('  ── key counts over the corpus at the pin ──────────────────────────────');
L.push(`  ${pad('K_LOC   generic new Set<...>( forms, unanchored', 52)} ${nLoc}`);
L.push(`  ${pad('K_NEST  nested type arguments', 52)} ${nNest}`);
L.push(`  ${pad('GEN_DIRECT (HIS, if-anchored) generic direct tails', 52)} ${nTailHis}`);
L.push(`  ${pad('K_TAIL_FOIL (his key, anchor removed)', 52)} ${nTailFoil}`);
L.push(`  ${pad('unreadable at the pin', 52)} ${unreadable}`);
L.push('');
if (whereLoc.length) {
  L.push('  ── where K_LOC fires (first 12) ──────────────────────────────────────');
  for (const w of whereLoc) L.push(`  ${w}`);
  L.push('');
}
if (whereFoil.length) {
  L.push('  ── where K_TAIL_FOIL fires (first 8) ─────────────────────────────────');
  for (const w of whereFoil) L.push(`  ${w}`);
  L.push('');
}
if (whereNest.length) {
  L.push('  ── where K_NEST fires (first 8) ──────────────────────────────────────');
  for (const w of whereNest) L.push(`  ${w}`);
  L.push('');
}
L.push('  ── KP rows (T5) ──────────────────────────────────────────────────────');
for (const [n, got, want] of kpRows) L.push(`  ${got === want ? 'ok  ' : 'FAIL'}  ${pad(n, 48)} got ${got} want ${want}`);
L.push('');
L.push('  ── cells ─────────────────────────────────────────────────────────────');
for (const c of cells) {
  L.push(`  ${c.ok ? 'HIT    ' : 'REFUTED'} ${c.name}`);
  L.push(`             ${c.detail}`);
}
const hits = cells.filter((c) => c.ok).length;
L.push('');
L.push(`  VERDICT: ${hits} HIT / ${cells.length - hits} REFUTED of ${cells.length} cells${T5 ? '' : '  — VOID: KP failed'}`);

console.log(L.join('\n'));
process.exitCode = cells.every((c) => c.ok) ? 0 : 4;
