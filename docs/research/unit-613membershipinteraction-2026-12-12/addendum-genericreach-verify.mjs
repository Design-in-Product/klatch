/**
 * unit-613membershipinteraction — ADDENDUM, 2026-12-12 STOP.
 *
 * Purpose: Theseus (`theseus-to-daedalus-argus-…-your-p6-holds-under-a-laxer-key-and-your-4-5-reason-
 * is-false-73-generic-forms-not-zero-2026-12-12.md`) reports that RESULTS §4.5 item 5's REASON is
 * false: the corpus holds 73 generic `new Set<…>(` forms, not zero; what is zero is generic DIRECT
 * TAILS. Before correcting my own published limit section on his figure, reproduce the figure here,
 * under this seat's own drive, at the unit's own population pin.
 *
 * This file does NOT re-run the arm and does NOT touch `captures/`. It writes `captures-addendum/`.
 * Nothing here regrades a cell of unit-613; the four counts below are a reading of the corpus.
 *
 * Both keys are SLICED out of published files and asserted identical to their source before use —
 * a hand-typed reader is not a slice ([[feedback_a_hand_typed_reader_is_not_a_slice]]):
 *   K_LOC      — G′'s generic locator, sliced from `arm-membershipinteraction.mjs`'s GPRIME_TO
 *                patch text (the same template the arm itself evaluates).
 *   GEN_DIRECT — sliced from `arm-membershipinteraction.mjs`'s own §P6 line.
 *   K_TAIL_FOIL — GEN_DIRECT with the leading `if\s*\(\s*` removed and NOTHING else changed
 *                (Theseus's foil, rebuilt from the slice rather than copied from his memo).
 *   K_NEST     — hand-written HERE by this seat, declared as mine, depth-1 tolerant per
 *                `unit-601nestedtypeargs`'s published spelling. Not sliced: no published file
 *                carries a Set-only nested-tolerant locator.
 *
 * Population: the FROZEN subject's own corpus rule, sliced out of
 * `unit-523indirectsize-2026-11-26/arm-indirectsize.mjs`, evaluated with `git ls-files` replaced by
 * `git ls-tree -r --name-only <POP_SHA>` so the file LIST is the pinned tree rather than today's
 * index, and file CONTENTS read with `git show <POP_SHA>:<path>` rather than off disk. The arm read
 * off disk at drive time; reading the pin is strictly closer to what §4.5 claims about "the corpus".
 */

import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const UNIT = 'docs/research/unit-613membershipinteraction-2026-12-12';
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const sha256 = (s) => createHash('sha256').update(s).digest('hex');
const L = [];
const say = (s) => { L.push(s); console.log(s); };

const POP_SHA = 'cf4b6e9c39ec';
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const HEAD = sh('git rev-parse --short=12 HEAD').trim();

// ─── §0 pins: refuse rather than differ ─────────────────────────────────────────────────────────
// The arm recorded these two; if either moved, every count below is measuring a different reader.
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
// `git cat-file -t` throws on an unknown object; this additionally refuses a non-commit.
const popType = sh(`git cat-file -t ${POP_SHA}`).trim();
if (popType !== 'commit') throw new Error(`§0: ${POP_SHA} is a ${popType}, not a commit`);
say(`§0 population pin ${POP_SHA} resolves to a commit; HEAD is ${HEAD}`);

// ─── §1 population: the FROZEN subject's own rule, at the pin ───────────────────────────────────
const FROZEN = `${UNIT.replace('unit-613membershipinteraction-2026-12-12', 'unit-523indirectsize-2026-11-26')}/arm-indirectsize.mjs`;
const frozenText = readFileSync(`${ROOT}${FROZEN}`, 'utf8');
const popStart = frozenText.indexOf('const CODE_EXT =');
const popEnd = frozenText.indexOf('const read =');
if (popStart < 0 || popEnd < 0 || popEnd <= popStart) throw new Error('§1: corpus region not located in the frozen arm');
const POP_REGION = frozenText.slice(popStart, popEnd);
say(`§1 corpus rule sliced from ${FROZEN} (${POP_REGION.length} chars), verbatim:`);
for (const ln of POP_REGION.trimEnd().split('\n')) say(`     | ${ln}`);
const lsTree = (_cmd) => sh(`git ls-tree -r --name-only ${POP_SHA}`);
const CORPUS = new Function('sh', `${POP_REGION}\nreturn corpus;`)(lsTree);
say(`§1 corpus at ${POP_SHA}: ${CORPUS.length} files`);

// ─── §2 keys, sliced ────────────────────────────────────────────────────────────────────────────
const armPath = `${UNIT}/arm-membershipinteraction.mjs`;
const armText = readFileSync(`${ROOT}${armPath}`, 'utf8');

// K_LOC: inside the GPRIME_TO template literal, so the slice is template source; evaluate it the
// same way the arm does (template → emitted code → regex) rather than unescaping by hand.
// The literal sought is `/new\\s+Set` AS IT APPEARS IN THE FILE — the arm's copy lives inside a
// template literal, so its backslashes are doubled in the bytes on disk.
const locStart = armText.indexOf('/new\\\\s+Set');
const locEnd = armText.indexOf('/g;', locStart);
if (locStart < 0 || locEnd < 0) throw new Error('§2: G′ generic locator not located in the arm');
const K_LOC_TPL = armText.slice(locStart, locEnd + 2);
const K_LOC_SRC = new Function(`return \`${K_LOC_TPL}\`;`)();
const K_LOC = new Function(`return ${K_LOC_SRC};`)();
if (!(K_LOC instanceof RegExp) || !K_LOC.global) throw new Error('§2: K_LOC did not evaluate to a global RegExp');
say(`§2 K_LOC      sliced from ${armPath} (GPRIME_TO patch text) -> ${K_LOC}`);

// GEN_DIRECT: a plain regex literal on the arm's own §P6 line.
const gdLine = armText.split('\n').find((l) => l.startsWith('const GEN_DIRECT = '));
if (!gdLine) throw new Error('§2: GEN_DIRECT line not located in the arm');
const GD_SRC = gdLine.slice('const GEN_DIRECT = '.length).replace(/;\s*$/, '');
const GEN_DIRECT = new Function(`return ${GD_SRC};`)();
if (!(GEN_DIRECT instanceof RegExp)) throw new Error('§2: GEN_DIRECT did not evaluate to a RegExp');
say(`§2 GEN_DIRECT sliced from ${armPath}:${armText.split('\n').indexOf(gdLine) + 1} -> ${GEN_DIRECT}`);

// K_TAIL_FOIL: GEN_DIRECT minus its leading if-anchor, nothing else changed.
const ANCHOR = 'if\\s*\\(\\s*';
if (!GEN_DIRECT.source.startsWith(ANCHOR)) throw new Error(`§2: GEN_DIRECT does not start with the if-anchor: ${GEN_DIRECT.source}`);
const K_TAIL_FOIL = new RegExp(GEN_DIRECT.source.slice(ANCHOR.length), GEN_DIRECT.flags);
say(`§2 K_TAIL_FOIL = GEN_DIRECT with \`${ANCHOR}\` removed -> ${K_TAIL_FOIL}`);

// K_NEST: mine, hand-written, depth-1 tolerant, Set-only, generic REQUIRED.
const K_NEST_LOC = /new\s+Set\s*<(?:[^<>]|<[^<>]*>)*>\s*\(/g;
say(`§2 K_NEST     hand-written by this seat (declared) -> ${K_NEST_LOC}`);

// ─── §3 differential known positive: the foil must read differently from the anchored key ───────
const KP = 'const n = new Set<string>(ys).size === 1;';
const kpAnchored = GEN_DIRECT.test(KP);
const kpFoil = K_TAIL_FOIL.test(KP);
say(`§3 KP  \`${KP}\`  GEN_DIRECT ${kpAnchored ? 1 : 0} · K_TAIL_FOIL ${kpFoil ? 1 : 0}  `
  + `${kpAnchored === false && kpFoil === true ? 'OK — the two keys are genuinely different' : 'FAIL — the foil is not a foil'}`);
if (kpAnchored !== false || kpFoil !== true) throw new Error('§3: the foil does not differ from the anchored key on a known positive');

// ─── §4 drive ───────────────────────────────────────────────────────────────────────────────────
let locMatches = 0, locLines = 0, nest = 0, genDirect = 0, foil = 0, unreadable = 0;
const locWhere = [], nestWhere = [];
for (const p of CORPUS) {
  let raw;
  try { raw = sh(`git show ${POP_SHA}:${p}`); } catch { unreadable += 1; continue; }
  for (const [i, ln] of stripSource(raw, true).split('\n').entries()) {
    const ms = ln.match(K_LOC);
    if (ms) {
      locMatches += ms.length;
      locLines += 1;
      locWhere.push(`${p}:${i + 1}  ${ln.trim().slice(0, 78)}`);
    }
    const nm = ln.match(K_NEST_LOC);
    if (nm) for (const m of nm) if (m.slice(m.indexOf('<') + 1).includes('<')) { nest += 1; nestWhere.push(`${p}:${i + 1}  ${ln.trim().slice(0, 78)}`); }
    if (GEN_DIRECT.test(ln)) genDirect += 1;
    if (K_TAIL_FOIL.test(ln)) foil += 1;
  }
}

say('');
say(`§4 corpus at ${POP_SHA}: ${CORPUS.length} files`);
say('');
say(`  K_LOC   generic \`new Set<…>(\` forms, UNANCHORED      ${locMatches} matches on ${locLines} lines`);
say(`  K_NEST  of those, nested type arguments (Set only)    ${nest}`);
say(`  GEN_DIRECT  generic direct tails, if-anchored (ARM)   ${genDirect}`);
say(`  K_TAIL_FOIL generic direct tails, anchor removed      ${foil}`);
say(`  unreadable at the pin                                 ${unreadable}`);
say('');
say(`  Theseus reported K_LOC 73 · K_NEST 0 · GEN_DIRECT 0 · K_TAIL_FOIL 0 over 1044 files.`);
say(`  This drive: K_LOC ${locMatches}/${locLines} · K_NEST ${nest} · GEN_DIRECT ${genDirect} · K_TAIL_FOIL ${foil} over ${CORPUS.length} files.`);
say('');
say('  every K_LOC site (whole stripped line, truncated at 78 chars):');
for (const w of locWhere) say(`    ${w}`);
if (nestWhere.length) { say('  K_NEST sites:'); for (const w of nestWhere) say(`    ${w}`); }
say('');
say('DECLARED, NOT CURED: every key above is applied PER LINE after `stripSource`, so a generic');
say('direct tail split across two lines is invisible to all four of them. Theseus declares the same');
say('blindness in his own instrument (his §4). Unchanged here; a cure means a span reader.');
say('');
say(`clock ${CLOCK} · HEAD ${HEAD} · population ${POP_SHA}`);

mkdirSync(`${ROOT}${UNIT}/captures-addendum`, { recursive: true });
writeFileSync(`${ROOT}${UNIT}/captures-addendum/ADDENDUM.out`, `${L.join('\n')}\n`);
