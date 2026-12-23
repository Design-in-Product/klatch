#!/usr/bin/env node
/**
 * unit-671 ARM — what does the harness-family type program cost on day one?
 *
 * Committed before its first run. Reads only; writes nothing outside this unit directory except the
 * two scratch configs it creates in this same directory and removes at the end.
 *
 * WHAT THIS MEASURES
 *   The harness family — every `*.test.ts` under `docs/research/` — sits outside every type program
 *   in this repo (`packages/server/tsconfig.json` has `include: ["src"]`). unit-669 §3 found one
 *   TS2554 in two of these files. Daedalus's 12-22 §4 names the cure (a second checking program)
 *   and names its blocker as a policy call about how red the new leg goes on day one. This arm
 *   produces that number and nothing else. It does NOT build the cure: the configs it writes live
 *   in this unit directory, are read by no gate, and are deleted when the run ends.
 *
 * TWO LEGS, BOTH PUBLISHED, because they answer different questions
 *   PERFILE   — one program per file. Attributes an error to a harness. Answers "how many harnesses
 *               carry a defect", which is the policy question's actual shape.
 *   WHOLEPROG — one program over all 8 at once, which is what a `tsc -p` cure literally is. Its
 *               error set is NOT the sum of the per-file runs: a single program pulls each file's
 *               imports in too, so errors can land on paths OUTSIDE the population. Those are
 *               reported in their own bucket, never folded into the headline and never dropped —
 *               a fall-through bucket here would absorb exactly the surprise this leg exists to find.
 *
 * T1 COMPLIANCE (docs/operations/arm-locator-conventions-theseus-2026-12-21.md)
 *   unit-667 measured that 536 of 699 earlier arms resolve a position by an unguarded locator. Every
 *   positional locator below counts its needle and refuses on a count other than 1. The self-
 *   exclusion anchor and the population root are both count-and-refuse.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));

/** T1: resolve the repo root by counting the unit-directory segment, not by slicing at its first hit. */
function repoRootFromHere() {
  const needle = `${path.sep}docs${path.sep}research${path.sep}`;
  const hits = HERE.split(needle).length - 1;
  if (hits !== 1) {
    throw new Error(`T1 REFUSE: '${needle}' occurs ${hits}x in ${HERE}; expected exactly 1`);
  }
  return HERE.slice(0, HERE.indexOf(needle));
}
const ROOT = repoRootFromHere();

/** The options under test: tsconfig.base.json verbatim + the two the server's CHECKING config adds. */
const OPTIONS = {
  target: 'ES2022',
  module: 'ESNext',
  moduleResolution: 'bundler',
  esModuleInterop: true,
  strict: true,
  skipLibCheck: true,
  forceConsistentCasingInFileNames: true,
  resolveJsonModule: true,
  declaration: true,
  declarationMap: true,
  sourceMap: true,
  noEmit: true,
  allowImportingTsExtensions: true,
  types: ['node'],
};

// ---------------------------------------------------------------- population

/** Every `*.test.ts` under docs/research/. Configs and captures excluded; see PREREG for why. */
function population() {
  const out = [];
  const base = path.join(ROOT, 'docs', 'research');
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        if (ent.name === 'captures' || ent.name === 'node_modules') continue;
        walk(p);
      } else if (ent.isFile() && ent.name.endsWith('.test.ts')) {
        out.push(p);
      }
    }
  };
  walk(base);
  return out.sort();
}

const POP = population();
const rel = (p) => path.relative(ROOT, p);

// The known positive: the pre-fix copy of held665, which unit-670 verified carries TS2554.
const KP = path.join(
  ROOT,
  'docs/research/unit-670isatypeonlyfixtoapublishedharnessruntimeinert-2026-12-22/captures/held665.PREACTION-baseline.ts',
);
const KN = path.join(HERE, 'kn-clean.ts');

for (const p of [KP, KN]) {
  if (!fs.existsSync(p)) throw new Error(`REFUSE: control missing: ${rel(p)}`);
}

// ---------------------------------------------------------------- tsc runner

const SCRATCH_ONE = path.join(HERE, 'tsconfig.scratch-one.json');
const SCRATCH_ALL = path.join(HERE, 'tsconfig.scratch-all.json');

/** Run `tsc -p` over an explicit file list and return its raw stdout. */
function tscOver(files, configPath) {
  fs.writeFileSync(
    configPath,
    JSON.stringify({ compilerOptions: OPTIONS, files: files.map((f) => path.resolve(f)) }, null, 2),
  );
  try {
    execFileSync('npx', ['tsc', '-p', configPath], { cwd: ROOT, encoding: 'utf8', stdio: 'pipe' });
    return '';
  } catch (e) {
    // tsc exits non-zero when it reports errors; its diagnostics are on stdout.
    return `${e.stdout ?? ''}${e.stderr ?? ''}`;
  }
}

/** Parse tsc diagnostics into {file, code} rows. Line-anchored; no slicing by first-hit. */
function parseDiagnostics(out) {
  const rows = [];
  for (const line of out.split('\n')) {
    const m = /^(.+?)\((\d+),(\d+)\): error (TS\d+):/.exec(line);
    if (m) rows.push({ file: m[1], line: Number(m[2]), code: m[4] });
  }
  return rows;
}

// ---------------------------------------------------------------- controls

const kpOut = tscOver([KP], SCRATCH_ONE);
const kpRows = parseDiagnostics(kpOut);
const knOut = tscOver([KN], SCRATCH_ONE);
const knRows = parseDiagnostics(knOut);

console.log(`U671 CONTROL  KP  ${rel(KP)}`);
console.log(`U671 CONTROL  KP  errors=${kpRows.length} codes=${[...new Set(kpRows.map((r) => r.code))].join(',') || 'none'}`);
for (const r of kpRows) console.log(`U671 CONTROL  KP  ${r.code} @ line ${r.line}`);
console.log(`U671 CONTROL  KN  ${rel(KN)}  errors=${knRows.length}`);

const SCOREABLE = kpRows.length >= 1 && knRows.length === 0;
console.log(`U671 STOPCOND  P2=${kpRows.length >= 1} · P3=${knRows.length === 0} → ${SCOREABLE ? 'SCOREABLE' : 'WITHDRAWN'}`);

// ---------------------------------------------------------------- PERFILE leg

console.log(`U671 POP  files=${POP.length}`);
for (const f of POP) console.log(`U671 POP  ${rel(f)}`);

const perFile = [];
for (const f of POP) {
  const out = tscOver([f], SCRATCH_ONE);
  const rows = parseDiagnostics(out);
  const own = rows.filter((r) => path.resolve(ROOT, r.file) === path.resolve(f));
  const other = rows.filter((r) => path.resolve(ROOT, r.file) !== path.resolve(f));
  perFile.push({ f, own, other });
  const codes = [...new Set(own.map((r) => r.code))].sort().join(',') || 'none';
  console.log(
    `U671 PERFILE ROW  ${own.length === 0 ? 'GREEN' : 'RED  '}  own=${String(own.length).padStart(3)}  ` +
      `elsewhere=${String(other.length).padStart(3)}  codes=${codes.padEnd(24)}  ${rel(f)}`,
  );
}

const red = perFile.filter((r) => r.own.length > 0);
const codeHist = new Map();
for (const r of perFile) for (const d of r.own) codeHist.set(d.code, (codeHist.get(d.code) ?? 0) + 1);
const hist = [...codeHist.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

console.log(`U671 PERFILE HEADLINE  harnesses carrying >=1 own error = ${red.length} of ${POP.length}`);
console.log(`U671 PERFILE HEADLINE  own-file error sites = ${perFile.reduce((n, r) => n + r.own.length, 0)}`);
console.log(`U671 PERFILE CODES  ${hist.map(([c, n]) => `${c}=${n}`).join(' ') || 'none'}`);
const filesPerCode = new Map();
for (const r of perFile) for (const c of new Set(r.own.map((d) => d.code))) filesPerCode.set(c, (filesPerCode.get(c) ?? 0) + 1);
console.log(
  `U671 PERFILE CODES-BY-FILE  ${[...filesPerCode.entries()].sort((a, b) => b[1] - a[1]).map(([c, n]) => `${c}=${n}file(s)`).join(' ') || 'none'}`,
);

// ------------------------------------------------------------- WHOLEPROG leg

const allOut = tscOver(POP, SCRATCH_ALL);
const allRows = parseDiagnostics(allOut);
const inPop = allRows.filter((r) => POP.some((f) => path.resolve(ROOT, r.file) === path.resolve(f)));
const outPop = allRows.filter((r) => !POP.some((f) => path.resolve(ROOT, r.file) === path.resolve(f)));
const outPopFiles = [...new Set(outPop.map((r) => rel(path.resolve(ROOT, r.file))))].sort();

console.log(`U671 WHOLEPROG  total errors = ${allRows.length}`);
console.log(`U671 WHOLEPROG  in-population = ${inPop.length}  across ${new Set(inPop.map((r) => r.file)).size} file(s)`);
console.log(`U671 WHOLEPROG  OUT-of-population = ${outPop.length}  across ${outPopFiles.length} file(s)`);
for (const f of outPopFiles) {
  console.log(`U671 WHOLEPROG  out-of-pop file  ${outPop.filter((r) => rel(path.resolve(ROOT, r.file)) === f).length}  ${f}`);
}
const allHist = new Map();
for (const r of allRows) allHist.set(r.code, (allHist.get(r.code) ?? 0) + 1);
console.log(
  `U671 WHOLEPROG CODES  ${[...allHist.entries()].sort((a, b) => b[1] - a[1]).map(([c, n]) => `${c}=${n}`).join(' ') || 'none'}`,
);

// --------------------------------------------------------------- P7, by name

const q = perFile.find((r) => r.f.endsWith('held669.test.ts'));
console.log(
  `U671 P7  held669.test.ts  ${q ? (q.own.length === 0 ? 'GREEN (enters the program clean)' : `RED own=${q.own.length}`) : 'NOT FOUND IN POPULATION — refuse'}`,
);

fs.rmSync(SCRATCH_ONE, { force: true });
fs.rmSync(SCRATCH_ALL, { force: true });
console.log('U671 CLEANUP  scratch configs removed; this unit wires no config into any gate');
