#!/usr/bin/env node
/**
 * unit-674 arm — grades the boundary arm added to `scripts/verify-harness-typecheck.mjs`.
 *
 * PREREG committed alone at 65f5770c, before this file existed and before the subject was touched.
 *
 * Usage:
 *   node arm.mjs A0            # pre-EDIT baseline. Must be driven BEFORE the gate is edited.
 *   node arm.mjs drive         # A1, B, C, D, E, A2 in order, each plant removed before the next
 *   node arm.mjs grade         # reads the captures and writes VERDICT.out
 *
 * Cells (each plants, drives the real gate as a child process, captures stdout+stderr+exit,
 * and REMOVES the plant in the same invocation):
 *
 *   A0  no plants, gate as published this morning      — the pre-edit reading
 *   A1  no plants, gate with the boundary arm          — the post-edit, pre-plant baseline
 *   B   KP-A  `nested/kp.test.ts`      depth 2, no `captures` segment   → expect REFUSE exit 2
 *   C   KN-C  `captures/kp.test.ts`    depth 2, `captures` segment      → expect exit 0, named out
 *   D   KP-B  `kp.spec.ts`             depth 1, suffix outside the two  → expect REFUSE exit 2
 *   E   KN-D  `kp.test.ts`             depth 1, suffix inside the two   → expect RED exit 1
 *   A2  no plants again                                — restoration, diffed against A1
 *
 * The KP module is deliberately IMPORT-FREE. A relative import is itself depth-sensitive
 * (`unit-671` §6: a copy one directory off its original gains a TS2307 that belongs to the copy's
 * location), so an importing KP would confound exactly the axis under test — Theseus's reason in
 * `unit-673` §2, adopted rather than re-derived.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const unitDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(unitDir, '..', '..', '..');
const capturesDir = path.join(unitDir, 'captures');
const gate = path.join(repoRoot, 'scripts', 'verify-harness-typecheck.mjs');

/** One unambiguous TS2322. No imports, on purpose — see the docblock. */
const KP_SOURCE = [
  '// unit-674 known positive. Planted by arm.mjs and removed in the same invocation; if you are',
  '// reading this in a committed tree, a cell did not clean up and that is itself the finding.',
  '// One unambiguous TS2322. Deliberately import-free: a relative import is depth-sensitive',
  '// (unit-671 §6) and would confound the very axis this unit measures.',
  'export const planted: number = \'not a number\';',
  '',
].join('\n');

function driveGate(label) {
  let stdout = '';
  let code = 0;
  try {
    stdout = execFileSync('node', [gate], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (err) {
    code = typeof err.status === 'number' ? err.status : -1;
    stdout = `${err.stdout ?? ''}${err.stderr ?? ''}`;
  }
  const body = `${stdout.trimEnd()}\n--- exit: ${code} ---\n`;
  const file = path.join(capturesDir, `cell-${label}.out`);
  fs.writeFileSync(file, `=== unit-674 cell ${label} ===\n${body}`);
  console.log(`cell ${label}: exit ${code} → ${path.relative(repoRoot, file)}`);
  return { code, body };
}

/** Plant → drive → remove. The removal is in a `finally` so a throw cannot leave the tree dirty. */
function cell(label, relPath) {
  const abs = path.join(unitDir, relPath);
  if (fs.existsSync(abs)) {
    throw new Error(`refusing to overwrite an existing file at ${relPath}`);
  }
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  const createdDir = path.dirname(abs) !== capturesDir && path.dirname(abs) !== unitDir
    ? path.dirname(abs)
    : null;
  try {
    fs.writeFileSync(abs, KP_SOURCE);
    return driveGate(label);
  } finally {
    fs.rmSync(abs, { force: true });
    if (createdDir && fs.readdirSync(createdDir).length === 0) fs.rmdirSync(createdDir);
  }
}

const mode = process.argv[2];

if (mode === 'A0' || mode === 'A1' || mode === 'A2') {
  driveGate(mode);
} else if (mode === 'drive') {
  driveGate('A1');
  cell('B', path.join('nested', 'kp.test.ts'));
  cell('C', path.join('captures', 'kp.test.ts'));
  cell('D', 'kp.spec.ts');
  cell('E', 'kp.test.ts');
  driveGate('A2');
} else if (mode === 'grade') {
  grade();
} else {
  console.error('usage: node arm.mjs A0|A1|A2|drive|grade');
  process.exit(64);
}

// ── grading ───────────────────────────────────────────────────────────────────

function read(label) {
  return fs.readFileSync(path.join(capturesDir, `cell-${label}.out`), 'utf8');
}

/**
 * Strips ONLY the `=== unit-674 cell X ===` header — a field this arm writes differently in every
 * cell, so leaving it in makes every cross-cell comparison false by construction. That is exactly
 * the defect Theseus published against himself in `unit-673` §7, read before this function was
 * written. The exit line is deliberately KEPT: for the A↔A comparisons both are exit 0, so it is a
 * real part of the compared body rather than a guaranteed difference.
 */
function bodyOf(label) {
  return read(label).replace(/^=== unit-674 cell [^\n]* ===\n/, '');
}

function exitOf(label) {
  const m = read(label).match(/^--- exit: (-?\d+) ---$/m);
  return m ? Number(m[1]) : null;
}

function boundaryCounters(label) {
  const m = read(label).match(
    /HARNESS TYPECHECK boundary: depth-2\+ outside captures (\d+) · depth-2\+ under captures (\d+) · depth-1 outside the suffix set (\d+)/
  );
  return m ? { depth: Number(m[1]), captures: Number(m[2]), ext: Number(m[3]) } : null;
}

function grade() {
  const lines = [];
  const rows = [];
  const say = (s) => { lines.push(s); console.log(s); };

  // Known negative for the comparison predicate itself. An over-stripping bodyOf() would return
  // true for P1 for a second, wrong reason; this must read true or P1 and P6 are unreadable.
  const predicateKN = bodyOf('A1') !== bodyOf('B');
  say(`PREDICATE-KN  bodyOf(A1) !== bodyOf(B) : ${predicateKN}`);

  const a0 = bodyOf('A0');
  const a1 = bodyOf('A1');
  const a0Lines = a0.split('\n');
  const a1Lines = a1.split('\n');
  const added = a1Lines.filter((l) => !a0Lines.includes(l));
  const removed = a0Lines.filter((l) => !a1Lines.includes(l));
  const p1 =
    exitOf('A0') === 0 &&
    exitOf('A1') === 0 &&
    removed.length === 0 &&
    added.length >= 1 &&
    added.every((l) => l.startsWith('HARNESS TYPECHECK boundary:') || l.startsWith('  boundary ')) &&
    a1.includes('family 12 · declared out 4 · expected in program 8 · in program 8') &&
    a1.includes('HARNESS TYPECHECK OK — 8 harnesses, 0 errors.');
  rows.push(['P1', 'baseline unmoved; only boundary line(s) added', p1,
    `added=${added.length} removed=${removed.length} ${JSON.stringify(added)}`]);

  const bc = boundaryCounters('B');
  const p2 =
    exitOf('B') === 2 &&
    bc !== null && bc.depth === 1 && bc.captures === 0 && bc.ext === 0 &&
    read('B').includes('nested/kp.test.ts') &&
    !read('B').includes('HARNESS TYPECHECK OK');
  rows.push(['P2', 'KP-A depth breach REFUSES, exit 2, names it', p2,
    `exit=${exitOf('B')} counters=${JSON.stringify(bc)}`]);

  const cc = boundaryCounters('C');
  const p3 =
    exitOf('C') === 0 &&
    cc !== null && cc.captures === 1 && cc.depth === 0 && cc.ext === 0 &&
    read('C').includes('captures/kp.test.ts') &&
    read('C').includes('HARNESS TYPECHECK OK — 8 harnesses, 0 errors.');
  rows.push(['P3', 'KN-C captures/ excluded BY NAME, exit 0, printed', p3,
    `exit=${exitOf('C')} counters=${JSON.stringify(cc)}`]);

  const dc = boundaryCounters('D');
  const p4 =
    exitOf('D') === 2 &&
    dc !== null && dc.ext === 1 && dc.depth === 0 && dc.captures === 0 &&
    read('D').includes('kp.spec.ts') &&
    !read('D').includes('HARNESS TYPECHECK OK');
  rows.push(['P4', 'KP-B extension breach REFUSES, exit 2, names it', p4,
    `exit=${exitOf('D')} counters=${JSON.stringify(dc)}`]);

  const ec = boundaryCounters('E');
  const p5 =
    exitOf('E') === 1 &&
    ec !== null && ec.depth === 0 && ec.captures === 0 && ec.ext === 0 &&
    read('E').includes('family 13 · declared out 4 · expected in program 9 · in program 9') &&
    /error TS2322/.test(read('E'));
  rows.push(['P5', 'KN-D depth-1 plant: counters 0, reds the OLD way, exit 1', p5,
    `exit=${exitOf('E')} counters=${JSON.stringify(ec)}`]);

  const p6 = bodyOf('A1') === bodyOf('A2');
  rows.push(['P6', 'restoration: A2 byte-identical to pre-plant A1', p6,
    `A1len=${bodyOf('A1').length} A2len=${bodyOf('A2').length}`]);

  say('');
  for (const [id, claim, ok, detail] of rows) {
    say(`${id}  ${ok ? 'HIT ' : 'MISS'}  ${claim}`);
    say(`      ${detail}`);
  }
  const hits = rows.filter((r) => r[2]).length;
  say('');
  say(`unit-674 VERDICT: ${hits} of ${rows.length} HIT · predicate-KN ${predicateKN}`);
  fs.writeFileSync(path.join(capturesDir, 'VERDICT.out'), `${lines.join('\n')}\n`);
}
