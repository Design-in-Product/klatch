#!/usr/bin/env node
/**
 * unit-676 arm — drives the SAME cells against the committed gate and the edited gate.
 *
 *   node arm.mjs --phase pre     (run before scripts/verify-harness-typecheck.mjs is edited)
 *   node arm.mjs --phase post    (run after)
 *
 * The two phases plant byte-identical files and drive byte-identical commands, so the only
 * difference between a `pre` capture and a `post` capture is the subject. That is what makes P5
 * and P6 measurements rather than two separate assertions: the plant is held constant and the
 * instrument is the variable, which is the opposite of the usual direction and is the only way a
 * "the edit is what changed this" claim is graded rather than narrated.
 *
 * R6: every plant is removed in a `finally`, including on a throw.
 * R3: nothing outside this directory and the subject is written. The `captures/` plant lands in
 * THIS unit's own captures directory, not in another unit's.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const unitDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(unitDir, '..', '..', '..');
const researchDir = path.join(repoRoot, 'docs', 'research');
const capturesDir = path.join(unitDir, 'captures');
const gate = path.join(repoRoot, 'scripts', 'verify-harness-typecheck.mjs');
const harnessConfig = path.join(researchDir, 'tsconfig.harness.json');

const phase = process.argv.includes('--phase') ? process.argv[process.argv.indexOf('--phase') + 1] : null;
if (phase !== 'pre' && phase !== 'post') {
  console.error('usage: node arm.mjs --phase pre|post');
  process.exit(64);
}

fs.mkdirSync(capturesDir, { recursive: true });
const lines = [];
const say = (s) => {
  lines.push(s);
  console.log(s);
};

/** Drive the gate, capture everything, never throw on a non-zero exit. */
function driveGate(label) {
  let out = '';
  let code = 0;
  try {
    out = execFileSync('node', [gate], { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (err) {
    code = err.status ?? -1;
    out = `${err.stdout ?? ''}${err.stderr ?? ''}`;
  }
  fs.writeFileSync(path.join(capturesDir, `${phase}-${label}.out`), out);
  return { out, code };
}

/** The two boundary counters the gate prints, read off its own stdout rather than recomputed. */
function counters(out) {
  const m = out.match(/boundary: depth-2\+ outside captures (\d+) · depth-2\+ under captures (\d+) · depth-1 outside the suffix set (\d+)/);
  return m ? { depth: +m[1], captures: +m[2], ext: +m[3] } : null;
}
const verdictOf = (out) => (out.match(/^HARNESS TYPECHECK (?:OK|RED|REFUSED)[^\n]*/m) ?? ['(none)'])[0];

// ── Readings taken by this arm, independent of the gate (P1, P3, P7, P8) ──────────────────────

const MOD_EXT = /\.(c|m)?(j|t)sx?$/;
const SIXTEEN = /\.(test|spec)\.(c|m)?(j|t)sx?$/;
const VITEST_IMPORT = /^import[^\n]*from\s+['"]vitest['"];?\s*$/m;
const SUITE_MARKER = /^(describe|it|test)\s*\(/m;

function walkAll(pred) {
  const hits = [];
  const stack = [researchDir];
  while (stack.length) {
    const dir = stack.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== 'node_modules' && entry.name !== '.git') stack.push(abs);
      } else if (entry.isFile() && pred(entry.name)) {
        hits.push(path.relative(repoRoot, abs));
      }
    }
  }
  return hits.sort();
}
const classify = (rel) => {
  const segs = path.relative(researchDir, path.join(repoRoot, rel)).split(path.sep);
  return { deep: segs.length > 2, captures: segs.slice(0, -1).includes('captures') };
};
const contentPositive = (rel) => {
  const src = fs.readFileSync(path.join(repoRoot, rel), 'utf8');
  return VITEST_IMPORT.test(src) || SUITE_MARKER.test(src);
};

say(`=== unit-676 arm · phase ${phase} · ${new Date().toISOString()} ===`);
say('');

// P1
const SPEC_MJS = 'docs/research/unit-581suffix-2026-12-06/fixture-matchers.spec.mjs';
const FROZEN = 'docs/research/unit-670isatypeonlyfixtoapublishedharnessruntimeinert-2026-12-22/captures/held665.PREACTION-baseline.ts';
for (const [name, rel, marker] of [
  ['4(a) .spec.mjs', SPEC_MJS, SUITE_MARKER],
  ['4(b) frozen .ts', FROZEN, SUITE_MARKER],
]) {
  const exists = fs.existsSync(path.join(repoRoot, rel));
  const c = exists ? classify(rel) : null;
  const src = exists ? fs.readFileSync(path.join(repoRoot, rel), 'utf8') : '';
  say(
    `P1 ${name}: exists=${exists} deep=${c?.deep} captures=${c?.captures} vitestImport=${VITEST_IMPORT.test(src)} suiteMarker=${marker.test(src)}`
  );
}
say('');

// P3 — the figure that says no name key can reach 4(b)
const nameHits = walkAll((n) => SIXTEEN.test(n));
const nameUnderCaptures = nameHits.filter((h) => classify(h).captures);
const allMods = walkAll((n) => MOD_EXT.test(n));
const contentHits = allMods.filter(contentPositive);
const contentDeep = contentHits.filter((h) => classify(h).deep);
const contentUnderCaptures = contentHits.filter((h) => classify(h).captures);
say(`P3 name key (16 spellings): ${nameHits.length} hits · under a captures/ segment: ${nameUnderCaptures.length}`);
say(`P3 content key over ${allMods.length} module-extension files: ${contentHits.length} positive · under captures/: ${contentUnderCaptures.length}`);
for (const h of contentUnderCaptures) say(`   content-positive under captures/: ${h}`);
say(`P3 content-positive at depth >=2 (the census population): ${contentDeep.length}`);
say('');

// P7 — the known negative, measured off the tree
const capturesTs = allMods.filter((h) => classify(h).captures);
say(`P7 module-extension files under captures/ dirs: ${capturesTs.length} · content-positive: ${contentUnderCaptures.length}`);
say('');

// P8 — the js-family bucket's premise
const cfgSrc = fs.readFileSync(harnessConfig, 'utf8');
say(`P8 tsconfig.harness.json allowJs=${/"allowJs"/.test(cfgSrc)} checkJs=${/"checkJs"/.test(cfgSrc)}`);
let listed = '';
try {
  listed = execFileSync('npx', ['tsc', '-p', harnessConfig, '--listFilesOnly'], {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
} catch (err) {
  listed = `${err.stdout ?? ''}${err.stderr ?? ''}`;
}
say(`P8 tsc --listFilesOnly mentions fixture-matchers: ${listed.includes('fixture-matchers')}`);
say('');

// ── Cells ─────────────────────────────────────────────────────────────────────────────────────

const KP_SPEC_MTS = path.join(unitDir, 'kp.spec.mts');
const KP_FROZEN = path.join(capturesDir, 'kp-frozen.ts');

// A real TS2322, and a `.spec.mts` suffix: in the sixteen, outside the nine, TypeScript-family so
// it is the REFUSING side of the split.
const KP_SPEC_MTS_SRC = [
  "// unit-676 cell plant. Removed in a `finally`. A real type error, not a syntactic one.",
  'const n: number = "not a number";',
  'export default n;',
  '',
].join('\n');

// Name-negative on purpose: no `test`/`spec` infix anywhere in the filename, so NO name key of any
// width reaches it. A real vitest harness by content.
const KP_FROZEN_SRC = [
  '// unit-676 cell plant under captures/. Removed in a `finally`.',
  "import { describe, it, expect } from 'vitest';",
  '',
  "describe('kp-frozen', () => {",
  "  it('is a real vitest harness with a name no test-like suffix key can reach', () => {",
  '    expect(1).toBe(1);',
  '  });',
  '});',
  '',
].join('\n');

try {
  // Cell A — the tree as committed.
  const A = driveGate('cell-A');
  say(`cell A  (committed tree)                  exit ${A.code} · ${verdictOf(A.out)} · ${JSON.stringify(counters(A.out))}`);

  // Cell B — P5's plant: depth 1, `.spec.mts`.
  fs.writeFileSync(KP_SPEC_MTS, KP_SPEC_MTS_SRC);
  const B = driveGate('cell-B');
  say(`cell B  (kp.spec.mts, depth 1, TS2322)    exit ${B.code} · ${verdictOf(B.out)} · ${JSON.stringify(counters(B.out))}`);
  fs.rmSync(KP_SPEC_MTS, { force: true });

  // Cell C — P6's plant: name-negative vitest harness under captures/.
  fs.writeFileSync(KP_FROZEN, KP_FROZEN_SRC);
  const C = driveGate('cell-C');
  const censusLines = C.out.split('\n').filter((l) => /kp-frozen|held665\.PREACTION/.test(l));
  say(`cell C  (kp-frozen.ts under captures/)    exit ${C.code} · ${verdictOf(C.out)} · ${JSON.stringify(counters(C.out))}`);
  say(`cell C  printed lines naming either frozen harness: ${censusLines.length}`);
  for (const l of censusLines) say(`   ${l.trim()}`);
  fs.rmSync(KP_FROZEN, { force: true });

  // Cell A2 — restored. Compared to A, which is the pre-action baseline for this run.
  const A2 = driveGate('cell-A2');
  say(`cell A2 (restored)                        exit ${A2.code} · ${verdictOf(A2.out)} · ${JSON.stringify(counters(A2.out))}`);
  say(`cell A2 byte-identical to cell A: ${A.out === A2.out} (${Buffer.byteLength(A.out)} B / ${Buffer.byteLength(A2.out)} B)`);
} finally {
  fs.rmSync(KP_SPEC_MTS, { force: true });
  fs.rmSync(KP_FROZEN, { force: true });
  say('');
  say(`plants removed: kp.spec.mts exists=${fs.existsSync(KP_SPEC_MTS)} kp-frozen.ts exists=${fs.existsSync(KP_FROZEN)}`);
  fs.writeFileSync(path.join(capturesDir, `${phase}-VERDICT.out`), `${lines.join('\n')}\n`);
}
