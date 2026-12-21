#!/usr/bin/env node
/**
 * unit-663 post-hoc — P6 re-keyed, because P6 as registered measured the documentation.
 *
 * ## What went wrong, stated before the re-key runs
 *
 * P6 asked whether the gate's scope (`packages/server/src`) covers the hazard's population. The
 * arm's key was `git grep -nE 'streamClaude\(|streamClaudeRoundtable\('` over the whole tree, minus
 * anything under `packages/server/src/` and minus `__tests__`. It reported **93** matches outside
 * scope and graded P6 **MISS**.
 *
 * That 93 is not a population of call sites. It is `docs/`: mail, session logs, COORDINATION.md,
 * PREREG and RESULTS prose, captured `.out` files — including **four lines of this unit's own
 * PREREG and arm**, which is to say the key counted itself. It is the same defect `strip-source` is
 * load-bearing against inside the gate (a naive grep returns 8 because `launch-turn.ts`'s docblock
 * quotes the grep), reproduced one layer out by the seat auditing the gate for it. The registered
 * MISS is therefore a reading of my own key, not a finding about the scope, and the grade stands as
 * a MISS against me rather than being quietly re-scored.
 *
 * ## The re-key, and its prediction, written here before this file is first run
 *
 * The population is **production code only**: tracked `.ts`/`.tsx`/`.mjs`/`.mts`/`.js` under
 * `packages/<pkg>/src` and `scripts/`, excluding `__tests__`, excluding `docs/` entirely (research
 * artefacts and fixtures are not production), and excluding `scripts/verify-launch-turn-reach.mjs`
 * itself, which quotes both names in its own docblock and key. Comment and string bodies are blanked
 * with the same `stripSource` the gate uses, so prose inside a code file cannot be counted either.
 *
 * **Predicted: 0 production call sites outside `packages/server/src`.** The hazard is server-route
 * only; the gate's scope is sufficient today and the limit is on future movement, not on the tree.
 *
 * **Admissible alternative: ≥ 1**, which would be a live reach gap in a gate that landed today —
 * and the stronger result, so it is written down here rather than left to be reported as a surprise.
 *
 * Separately reported, not predicted: how many of the 93 are inside the gate's own files and inside
 * this unit's own files, because "the key counted itself" is a claim that should carry its number.
 */

import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const NAMES = ['streamClaude', 'streamClaudeRoundtable'];
const CODE = /\.(ts|tsx|mts|mjs|js|jsx)$/;
const GATE_SELF = 'scripts/verify-launch-turn-reach.mjs';
const SCOPE = 'packages/server/src/';

const OUT = [];
const log = (s = '') => {
  OUT.push(s);
  console.log(s);
};

const tracked = execFileSync('git', ['ls-files'], { encoding: 'utf8', cwd: ROOT })
  .split('\n')
  .filter(Boolean);

// Production code: a `src` directory of any package, or scripts/, with a code extension, not a
// test, not the gate itself.
const production = tracked.filter(
  (f) =>
    CODE.test(f) &&
    !f.includes('__tests__') &&
    !f.startsWith('docs/') &&
    f !== GATE_SELF &&
    (/^packages\/[^/]+\/src\//.test(f) || f.startsWith('scripts/'))
);

const sites = [];
for (const rel of production) {
  let raw;
  try {
    raw = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  } catch {
    log(`  UNREADABLE (counted, not skipped): ${rel}`);
    continue;
  }
  const src = stripSource(raw, true);
  for (const name of NAMES) {
    const needle = `${name}(`;
    let from = 0;
    for (;;) {
      const at = src.indexOf(needle, from);
      if (at === -1) break;
      from = at + needle.length;
      const before = at === 0 ? '' : src[at - 1];
      if (/[A-Za-z0-9_$]/.test(before)) continue;
      const lead = src.slice(Math.max(0, at - 120), at);
      if (/\b(function|class)\s+$/.test(lead)) continue;
      sites.push({ file: rel, line: src.slice(0, at).split('\n').length, name });
    }
  }
}

const inScope = sites.filter((s) => s.file.startsWith(SCOPE));
const outScope = sites.filter((s) => !s.file.startsWith(SCOPE));

log(`unit-663 posthoc — P6 re-keyed to production code only`);
log(`  tracked files:            ${tracked.length}`);
log(`  production code in key:   ${production.length}  (packages/*/src + scripts/, no __tests__, no docs/, gate's own file excluded)`);
log(`  call sites found:         ${sites.length}`);
log(`      inside  ${SCOPE}  ${inScope.length}`);
log(`      outside ${SCOPE}  ${outScope.length}`);
for (const s of outScope) log(`        OUTSIDE: ${s.file}:${s.line}  ${s.name}`);
log('');
log(`  P6-rekey (0 production sites outside scope): ${outScope.length === 0 ? 'HIT' : 'MISS'}`);

// ── The self-count, reported because the claim "my key counted itself" needs a figure ──────────
const rawAll = execFileSync(
  'git',
  ['grep', '-n', '-E', 'streamClaude\\(|streamClaudeRoundtable\\(', '--', '.'],
  { encoding: 'utf8', cwd: ROOT }
)
  .split('\n')
  .filter(Boolean);
const outsideOld = rawAll.filter(
  (l) => !l.startsWith('packages/server/src/') && !l.includes('__tests__')
);
const selfUnit = outsideOld.filter((l) => l.includes('unit-663doesawrappedverdict'));
const gateOwn = outsideOld.filter((l) => l.startsWith(GATE_SELF));
const docsOnly = outsideOld.filter((l) => l.startsWith('docs/'));
log('');
log(`  The registered P6 key, for the record:`);
log(`      matches outside scope, outside __tests__: ${outsideOld.length}  (the 93 it graded MISS on)`);
log(`      …of which under docs/:                    ${docsOnly.length}`);
log(`      …of which in THIS UNIT's own files:       ${selfUnit.length}`);
log(`      …of which in the gate's own source:       ${gateOwn.length}`);

log('');
log(
  `U663 POSTHOC VERDICT LINE  P6-as-registered=MISS (my key) · P6-rekeyed=${outScope.length === 0 ? 'HIT' : 'MISS'}` +
    ` · outside=${outScope.length} · old-key-outside=${outsideOld.length} · self=${selfUnit.length} · gate-own=${gateOwn.length}`
);

fs.writeFileSync(
  path.join(import.meta.dirname, 'captures', 'POSTHOC-P6-rekey.out'),
  OUT.join('\n') + '\n'
);
