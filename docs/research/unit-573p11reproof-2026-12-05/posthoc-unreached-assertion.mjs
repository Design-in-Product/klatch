/**
 * unit-573 post-hoc — the assertion the matrix could not reach.
 *
 * PREREG §3 registered, for `C2′`, that **two** of `P11`'s three post-delete
 * assertions are blind to the cripple: `expect(h.aborts).toBe(0)` and
 * `expect(getMessage(ids[3])!.status).toBe('complete')`. The matrix measured the
 * first — it runs before `h.call` and passed in every red cell — and **cannot
 * measure the second**, because vitest ends a test at its first failed `expect`
 * and the `h.call` assertion sits above it (capture: `matrix-C3p.out`, the
 * failure is pinned at `…test.ts:448:70`, and line 449 is the assertion in
 * question). An assertion-grain red set over sequential `expect`s is therefore a
 * singleton by construction, and the assertions after it are **unreached, not
 * green** — which is a defect in my registered prediction's form, not in the
 * subject.
 *
 * This file closes it by the same means as everything else here: a pure
 * substitution of bytes, no hand-typed copy of the harness. The ARMS file is
 * crippled by **swapping P11's two tail assertions**, so the status read runs
 * first.
 *
 * REGISTERED BEFORE THIS FILE RAN (commit of this file precedes its run):
 *
 * - `R-U`   reordered arms, pristine route → `P11` GREEN. Reordering two
 *           assertions that are both true cannot redden an arm, and if it does,
 *           this probe is measuring itself.
 * - `R-C2p` reordered arms + the route condition forced `true` → `P11` RED, and
 *           **the printed assertion is the `h.call` one**, which is only
 *           possible if the status read above it was reached AND passed. If the
 *           printed assertion is instead about `'complete'`, my PREREG was wrong
 *           and that assertion is NOT blind to the cripple.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const OUT = ROOT + 'docs/research/unit-573p11reproof-2026-12-05/captures/';
mkdirSync(OUT, { recursive: true });

const ROUTE = 'packages/server/src/routes/messages.ts';
const ARMSF = 'packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts';
const ARMS = 'src/__tests__/unit570-delete-stops-the-turn.test.ts';

const ROUTE_ANCHOR = 'if (activeStreams.has(id)) {';
const TAIL = `    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBe(3);
    expect(getMessage(ids[3])!.status).toBe('complete');`;
const TAIL_SWAPPED = `    expect(getMessage(ids[3])!.status).toBe('complete');
    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBe(3);`;

const REGISTERED_SHA = {
  [ROUTE]: 'e921d4a07a9751bbec67aaac4ff3ac262aae33cd178152ef8dc5b2c773564f74',
  [ARMSF]: '640f32efa19d87b3acae72f967dbfd92eef9d118c0aaf530086b411491aca432',
};

const sha = (b) => createHash('sha256').update(b).digest('hex');
const now = () =>
  new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });

const pristine = {};
for (const f of [ROUTE, ARMSF]) pristine[f] = readFileSync(ROOT + f);
const bootHashes = {};
for (const f of [ROUTE, ARMSF]) bootHashes[f] = sha(pristine[f]);
for (const [f, want] of Object.entries(REGISTERED_SHA)) {
  if (bootHashes[f] !== want) {
    console.error(`REFUSING: ${f} is ${bootHashes[f]}, PREREG registered ${want}`);
    process.exit(2);
  }
}

let restored = false;
const restore = () => {
  if (restored) return;
  restored = true;
  for (const f of [ROUTE, ARMSF]) writeFileSync(ROOT + f, pristine[f]);
};
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(sig, () => {
    restore();
    process.exit(1);
  });
}

const routeSrc = pristine[ROUTE].toString('utf8');
const armsSrc = pristine[ARMSF].toString('utf8');
const count = (hay, needle) => hay.split(needle).length - 1;
for (const [src, anchor, name] of [
  [routeSrc, ROUTE_ANCHOR, ROUTE],
  [armsSrc, TAIL, ARMSF],
]) {
  if (count(src, anchor) !== 1) {
    console.error(`REFUSING: anchor in ${name} occurs ${count(src, anchor)} times, not once`);
    process.exit(2);
  }
}

const armsReordered = armsSrc.replace(TAIL, TAIL_SWAPPED);
const routeForced = routeSrc.replace(ROUTE_ANCHOR, 'if (true) {');

const states = {
  'R-U': { route: routeSrc, arms: armsReordered, registeredRed: [] },
  'R-C2p': { route: routeForced, arms: armsReordered, registeredRed: ['P10', 'P11'] },
};

function runArms(label) {
  let out;
  let status = 0;
  try {
    out = execFileSync('npx', ['vitest', 'run', ARMS, '--root', 'packages/server'], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch (e) {
    status = e.status ?? -1;
    out = `${e.stdout ?? ''}${e.stderr ?? ''}`;
  }
  writeFileSync(`${OUT}posthoc-${label}.out`, out);
  const clean = out.replace(/\u001b\[[0-9;]*m/g, '');
  const red = [];
  for (const m of clean.matchAll(/^\s*([✓×✗])\s+(P\d+)[^\n]*$/gm)) {
    if (m[1] !== '✓') red.push(m[2]);
  }
  const failures = [];
  for (const m of clean.matchAll(
    /FAIL[^\n]*>\s*(P\d+)[^\n]*\n([\s\S]{0,600}?)(?=\n\s*(?:FAIL|⎯|Test Files|$))/g
  )) {
    failures.push({
      arm: m[1],
      assertion: m[2].match(/(?:AssertionError|Error):\s*([^\n]*)/)?.[1]?.trim() ?? null,
      // The source line vitest pins the failure to — the finest grain available
      // without re-deriving it, and it is what names WHICH assertion failed.
      pinnedAt: m[2].match(/unit570-delete-stops-the-turn\.test\.ts:(\d+:\d+)/)?.[1] ?? null,
    });
  }
  return { status, red: [...new Set(red)].sort(), failures, testsLine: clean.match(/^\s*Tests\s+(.*)$/m)?.[1]?.trim() ?? null };
}

const results = { startedAt: now(), bootHashes, states: {} };
try {
  for (const [label, st] of Object.entries(states)) {
    writeFileSync(ROOT + ROUTE, st.route);
    writeFileSync(ROOT + ARMSF, st.arms);
    const onDisk = { [ROUTE]: sha(readFileSync(ROOT + ROUTE)), [ARMSF]: sha(readFileSync(ROOT + ARMSF)) };
    const arms = runArms(label);
    results.states[label] = {
      onDisk,
      arms,
      asRegistered: JSON.stringify(arms.red) === JSON.stringify([...st.registeredRed].sort()),
      at: now(),
    };
    console.log(
      `${label.padEnd(6)} red=[${arms.red.join(',')}] ` +
        `asRegistered=${results.states[label].asRegistered} ` +
        `failures=${JSON.stringify(arms.failures)}`
    );
  }
} finally {
  restore();
  const after = {};
  for (const f of [ROUTE, ARMSF]) after[f] = sha(readFileSync(ROOT + f));
  results.restoredSha = after;
  results.restoreByteIdentical =
    after[ROUTE] === bootHashes[ROUTE] && after[ARMSF] === bootHashes[ARMSF];
  // The claim, computed: P11's status assertion was REACHED and PASSED under the
  // cripple iff the printed failure is still the h.call one.
  const f = results.states['R-C2p']?.arms.failures.find((x) => x.arm === 'P11');
  results.p11StatusAssertionBlindToC2p =
    !!f && /entity 4 never spoke/.test(f.assertion ?? '');
  // `?.red` and not `?.arms.red` on the first run — the state object's red set
  // is one level deeper, and reading it wrong threw INSIDE the `finally` AFTER
  // the restore and BEFORE the capture was written. Both cells had already run
  // (their `.out` files were on disk); the JSON was not. Fixed and re-run; named
  // in RESULTS §4 rather than quietly corrected, because a computed check that
  // crashes records nothing, which is the one failure mode that looks like no
  // measurement at all rather than a wrong one.
  results.armsReorderIsInert = results.states['R-U']?.arms.red.length === 0;
  try {
    results.gitDiffPackages = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], {
      cwd: ROOT,
      encoding: 'utf8',
    }).trim();
  } catch (e) {
    results.gitDiffPackages = `git diff failed: ${e.message}`;
  }
  results.finishedAt = now();
  writeFileSync(`${OUT}posthoc-unreached-assertion.json`, JSON.stringify(results, null, 2));
  console.log(
    `\nrestoreByteIdentical=${results.restoreByteIdentical} ` +
      `armsReorderIsInert=${results.armsReorderIsInert} ` +
      `p11StatusAssertionBlindToC2p=${results.p11StatusAssertionBlindToC2p} ` +
      `gitDiffPackages=${JSON.stringify(results.gitDiffPackages)}`
  );
}
