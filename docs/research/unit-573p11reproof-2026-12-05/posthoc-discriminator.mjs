/**
 * unit-573 post-hoc 2 — the conflation has a one-line cure, and this measures it.
 *
 * The matrix found `C3′` and `C-B` indistinguishable: same arm red (`P11`), same
 * printed assertion (`h.call`, "the round was cancelled — entity 4 never
 * spoke"), same `2` for an expected `3`. One assertion is carrying a claim about
 * `routes/messages.ts`'s condition and a claim about `client.ts`'s `continue`,
 * and if the second ever regresses the arm will say the first.
 *
 * Derived cure, from reading and **registered here before it ran**: the two
 * cripples differ in **entity 4's row status**, which `P11` already asserts one
 * line below the one that fails.
 *
 * - Cancellation (`C2′`/`C3′`): `abortStream` runs, and its placeholder loop
 *   marks every still-`streaming` row of the round `complete` (`client.ts:99-134`).
 *   Entity 4's row → `complete`. Measured already in
 *   `posthoc-unreached-assertion.json` (`p11StatusAssertionBlindToC2p: true`).
 * - A `break`-shaped skip (`C-B`): nothing calls `abortStream`, and
 *   `streamClaudeRoundtable`'s `finally` writes **no row status** — it deletes
 *   the `activeRoundtables` entry and calls `releasePendingTurns`, nothing else
 *   (`client.ts:1553-1560`, read this session). Entity 4's row → still
 *   `streaming`.
 *
 * So the SWAPPED tail — status read first, `h.call` second — should separate the
 * two cells that the shipped order fuses.
 *
 * REGISTERED BEFORE THIS FILE RAN:
 *
 * - `R-C3p` reordered arms + route condition → status read: `P11` RED, printed
 *   assertion is the **`h.call`** one (the status read above it passes).
 * - `R-CB`  reordered arms + `continue` → `break`: `P11` RED, printed assertion
 *   is the **status** one — `expected 'streaming' to be 'complete'`.
 * - Therefore `reorderedArmDiscriminates: true`. If the two printed assertions
 *   come back identical, my derivation is wrong and some other writer resolves
 *   that row under `C-B`; I would then have to find it before proposing
 *   anything.
 *
 * This file proposes; it does not edit the arm. `P11` is Daedalus's in
 * authorship and the swap is his call.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const OUT = ROOT + 'docs/research/unit-573p11reproof-2026-12-05/captures/';
mkdirSync(OUT, { recursive: true });

const ROUTE = 'packages/server/src/routes/messages.ts';
const CLIENT = 'packages/server/src/claude/client.ts';
const ARMSF = 'packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts';
const ARMS = 'src/__tests__/unit570-delete-stops-the-turn.test.ts';

const ROUTE_ANCHOR = 'if (activeStreams.has(id)) {';
const CLIENT_ANCHOR = '      if (!getMessage(assistantMessageId)) continue;';
const TAIL = `    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBe(3);
    expect(getMessage(ids[3])!.status).toBe('complete');`;
const TAIL_SWAPPED = `    expect(getMessage(ids[3])!.status).toBe('complete');
    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBe(3);`;

const REGISTERED_SHA = {
  [ROUTE]: 'e921d4a07a9751bbec67aaac4ff3ac262aae33cd178152ef8dc5b2c773564f74',
  [CLIENT]: '4e4db99d4335efe91aefbe7b939dc0dc05975ee8900d02b2c6d132ee7a84ef1e',
  [ARMSF]: '640f32efa19d87b3acae72f967dbfd92eef9d118c0aaf530086b411491aca432',
};

const sha = (b) => createHash('sha256').update(b).digest('hex');
const now = () =>
  new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });

const FILES = [ROUTE, CLIENT, ARMSF];
const pristine = {};
const bootHashes = {};
for (const f of FILES) {
  pristine[f] = readFileSync(ROOT + f);
  bootHashes[f] = sha(pristine[f]);
}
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
  for (const f of FILES) writeFileSync(ROOT + f, pristine[f]);
};
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(sig, () => {
    restore();
    process.exit(1);
  });
}

const routeSrc = pristine[ROUTE].toString('utf8');
const clientSrc = pristine[CLIENT].toString('utf8');
const armsSrc = pristine[ARMSF].toString('utf8');
const count = (hay, needle) => hay.split(needle).length - 1;
for (const [src, anchor, name] of [
  [routeSrc, ROUTE_ANCHOR, ROUTE],
  [clientSrc, CLIENT_ANCHOR, CLIENT],
  [armsSrc, TAIL, ARMSF],
]) {
  if (count(src, anchor) !== 1) {
    console.error(`REFUSING: anchor in ${name} occurs ${count(src, anchor)} times, not once`);
    process.exit(2);
  }
}

const armsReordered = armsSrc.replace(TAIL, TAIL_SWAPPED);

const states = {
  'R-C3p': {
    route: routeSrc.replace(ROUTE_ANCHOR, "if (getMessage(id)?.status === 'streaming') {"),
    client: clientSrc,
    arms: armsReordered,
  },
  'R-CB': {
    route: routeSrc,
    client: clientSrc.replace(CLIENT_ANCHOR, '      if (!getMessage(assistantMessageId)) break;'),
    arms: armsReordered,
  },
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
  writeFileSync(`${OUT}discriminator-${label}.out`, out);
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
      pinnedAt: m[2].match(/unit570-delete-stops-the-turn\.test\.ts:(\d+:\d+)/)?.[1] ?? null,
    });
  }
  return {
    status,
    red: [...new Set(red)].sort(),
    failures,
    testsLine: clean.match(/^\s*Tests\s+(.*)$/m)?.[1]?.trim() ?? null,
  };
}

const results = { startedAt: now(), bootHashes, states: {} };
try {
  for (const [label, st] of Object.entries(states)) {
    writeFileSync(ROOT + ROUTE, st.route);
    writeFileSync(ROOT + CLIENT, st.client);
    writeFileSync(ROOT + ARMSF, st.arms);
    const onDisk = Object.fromEntries(FILES.map((f) => [f, sha(readFileSync(ROOT + f))]));
    const arms = runArms(label);
    results.states[label] = { onDisk, arms, at: now() };
    console.log(`${label.padEnd(6)} red=[${arms.red.join(',')}] failures=${JSON.stringify(arms.failures)}`);
  }
} finally {
  restore();
  const after = Object.fromEntries(FILES.map((f) => [f, sha(readFileSync(ROOT + f))]));
  results.restoredSha = after;
  results.restoreByteIdentical = FILES.every((f) => after[f] === bootHashes[f]);
  const p11 = (k) => results.states[k]?.arms.failures.find((x) => x.arm === 'P11') ?? null;
  results.p11 = { 'R-C3p': p11('R-C3p'), 'R-CB': p11('R-CB') };
  results.bothRed = !!p11('R-C3p') && !!p11('R-CB');
  results.reorderedArmDiscriminates =
    results.bothRed && p11('R-C3p').assertion !== p11('R-CB').assertion;
  results.cbStatusIsStreaming = /streaming/.test(p11('R-CB')?.assertion ?? '');
  try {
    results.gitDiffPackages = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], {
      cwd: ROOT,
      encoding: 'utf8',
    }).trim();
  } catch (e) {
    results.gitDiffPackages = `git diff failed: ${e.message}`;
  }
  results.finishedAt = now();
  writeFileSync(`${OUT}discriminator.json`, JSON.stringify(results, null, 2));
  console.log(
    `\nrestoreByteIdentical=${results.restoreByteIdentical} bothRed=${results.bothRed} ` +
      `reorderedArmDiscriminates=${results.reorderedArmDiscriminates} ` +
      `cbStatusIsStreaming=${results.cbStatusIsStreaming} ` +
      `gitDiffPackages=${JSON.stringify(results.gitDiffPackages)}`
  );
}
