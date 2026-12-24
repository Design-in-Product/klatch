#!/usr/bin/env node
/**
 * unit-677 POST-HOC leg — what would the 63 `.mts` research instruments cost in a type program?
 *
 * **Labelled post-hoc.** This is NOT one of the eight registered predictions. It was written after
 * P4's figure was read and after the breakdown showed the class is `.mts` rather than `.mjs`, which
 * is the fact that makes a price worth measuring at all: `unit-676` §4.2 priced the JS family out of
 * reach (`tsconfig.harness.json` sets neither `allowJs` nor `checkJs`, so a `.mjs` member cannot
 * enter a program even if a key admitted it). `.mts` is TypeScript by extension. That pricing does
 * not apply to it, so "could this class be covered today" is an open question rather than a closed
 * one, and the thread's own standard — `unit-672`'s `.tsx` four, `tsconfig.lib-mjs.json`'s §3 — is
 * that a widening is priced before it is proposed, never after.
 *
 * **R3 is not breached.** No existing `tsconfig*.json` is edited or widened. This writes a throwaway
 * config INSIDE this unit's own directory, runs `tsc` against it once, and removes it in a `finally`.
 * Options are `tsconfig.harness.json`'s, copied from that file at run time rather than retyped, so
 * the figure this prints and the figure that config prints are figures about the same program shape
 * — which is the explicit reason that config's docblock gives for not relaxing flags to fit.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..', '..');
const capturesDir = path.join(here, 'captures');
const harnessCfgPath = path.join(repoRoot, 'docs', 'research', 'tsconfig.harness.json');
const tmpCfg = path.join(here, 'tsconfig.price-mts.json');

/** Strips `//` line comments so `JSON.parse` can read the harness config's jsonc. */
function readJsonc(p) {
  const text = fs.readFileSync(p, 'utf8');
  const stripped = text
    .split('\n')
    .map((l) => (/^\s*\/\//.test(l) ? '' : l))
    .join('\n');
  return JSON.parse(stripped);
}

const lines = [];
const say = (s) => {
  lines.push(s);
  console.log(s);
};

try {
  const harness = readJsonc(harnessCfgPath);
  say('=== unit-677 POST-HOC: pricing the .mts instrument class ===');
  say(`compilerOptions copied from docs/research/tsconfig.harness.json at run time (${
    Object.keys(harness.compilerOptions).length
  } keys), NOT retyped and NOT relaxed.`);
  say(`that config's own include, for contrast: ${JSON.stringify(harness.include)}`);
  say('');

  fs.writeFileSync(
    tmpCfg,
    JSON.stringify({ compilerOptions: harness.compilerOptions, include: ['../*/*.mts'] }, null, 2),
  );

  const cfgRel = path.relative(repoRoot, tmpCfg).split(path.sep).join('/');

  // File count FIRST. A config whose glob silently matched a fraction of the class would print a
  // small, clean error count for the same reason `tsconfig.harness.json`'s floor exists.
  let listed = [];
  try {
    listed = execFileSync('npx', ['tsc', '-p', cfgRel, '--listFilesOnly'], {
      cwd: repoRoot,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'],
    })
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
  } catch (e) {
    listed = String(e.stdout ?? '').split('\n').map((l) => l.trim()).filter(Boolean);
  }
  const mtsListed = listed.filter((l) => l.endsWith('.mts') && l.includes('/docs/research/'));
  say(`FLOOR — .mts files under docs/research/ admitted by the throwaway glob: ${mtsListed.length}`);
  say(`        (P4's outside-captures .mts count was 63; a glob matching fewer would price a different program)`);
  say('');

  let out = '';
  let exit = 0;
  try {
    out = execFileSync('npx', ['tsc', '-p', cfgRel], {
      cwd: repoRoot,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (e) {
    out = `${e.stdout ?? ''}${e.stderr ?? ''}`;
    exit = typeof e.status === 'number' ? e.status : -1;
  }

  const errs = out.split('\n').filter((l) => /error TS\d+/.test(l));
  const byCode = {};
  const byFile = {};
  for (const l of errs) {
    const code = /error (TS\d+)/.exec(l)?.[1] ?? 'TS?';
    byCode[code] = (byCode[code] ?? 0) + 1;
    const f = /^([^(]+)\(/.exec(l)?.[1] ?? '?';
    byFile[f] = (byFile[f] ?? 0) + 1;
  }

  say(`tsc exit ${exit} · total \`error TS\` lines: ${errs.length}`);
  say('');
  say('by code:');
  for (const [c, n] of Object.entries(byCode).sort((a, b) => b[1] - a[1])) say(`  ${n.toString().padStart(5)} × ${c}`);
  say('');
  say(`files carrying at least one error: ${Object.keys(byFile).length} of ${mtsListed.length}`);
  say('');
  say('top 15 files by error count:');
  for (const [f, n] of Object.entries(byFile).sort((a, b) => b[1] - a[1]).slice(0, 15)) {
    say(`  ${n.toString().padStart(5)} × ${f}`);
  }

  fs.writeFileSync(path.join(capturesDir, 'posthoc-price-mts.out'), `${out}`);
} finally {
  if (fs.existsSync(tmpCfg)) fs.rmSync(tmpCfg);
  say('');
  say(`throwaway config removed in finally: ${!fs.existsSync(tmpCfg)}`);
  fs.writeFileSync(path.join(capturesDir, 'posthoc-price-mts.md'), `${lines.join('\n')}\n`);
}
