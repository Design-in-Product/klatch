/**
 * unit-573 — does the re-pointed `P11` still grade unit-570's `C2`/`C3`?
 *
 * Five states, one substitution each, applied to a pristine-HEAD tree; the whole
 * unit-570 arms file (11 arms) run at every state; both subject files restored
 * byte-identical and checked against the sha256s registered in PREREG §1.
 *
 * Registered red sets are in PREREG §3 and in `REGISTERED` below, which was
 * written before this file ran (commit of the PREREG: `3bea2317`).
 *
 * Read at TWO grains, because the predictions differ per assertion inside one
 * arm: each arm's own verdict line, AND the assertion messages vitest prints for
 * the failures. `P11` is predicted to redden on exactly one of its three
 * post-delete assertions, and an arm-grain red set cannot say that.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const OUT = ROOT + 'docs/research/unit-573p11reproof-2026-12-05/captures/';
mkdirSync(OUT, { recursive: true });

const ARMS = 'src/__tests__/unit570-delete-stops-the-turn.test.ts';

const ROUTE = 'packages/server/src/routes/messages.ts';
const CLIENT = 'packages/server/src/claude/client.ts';

const ROUTE_ANCHOR = 'if (activeStreams.has(id)) {';
const CLIENT_ANCHOR = '      if (!getMessage(assistantMessageId)) continue;';

/** PREREG §1 — refuse to run if the tree is not the one that was registered. */
const REGISTERED_SHA = {
  [ROUTE]: 'e921d4a07a9751bbec67aaac4ff3ac262aae33cd178152ef8dc5b2c773564f74',
  [CLIENT]: '4e4db99d4335efe91aefbe7b939dc0dc05975ee8900d02b2c6d132ee7a84ef1e',
  'packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts':
    '640f32efa19d87b3acae72f967dbfd92eef9d118c0aaf530086b411491aca432',
};

const sha = (b) => createHash('sha256').update(b).digest('hex');
const now = () =>
  new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });

const pristine = {};
for (const f of [ROUTE, CLIENT]) pristine[f] = readFileSync(ROOT + f);

const bootHashes = {};
for (const f of Object.keys(REGISTERED_SHA)) bootHashes[f] = sha(readFileSync(ROOT + f));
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
  for (const f of [ROUTE, CLIENT]) writeFileSync(ROOT + f, pristine[f]);
};
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(sig, () => {
    restore();
    process.exit(1);
  });
}

const routeSrc = pristine[ROUTE].toString('utf8');
const clientSrc = pristine[CLIENT].toString('utf8');

const count = (hay, needle) => hay.split(needle).length - 1;
for (const [src, anchor, name] of [
  [routeSrc, ROUTE_ANCHOR, ROUTE],
  [clientSrc, CLIENT_ANCHOR, CLIENT],
]) {
  if (count(src, anchor) !== 1) {
    console.error(`REFUSING: anchor in ${name} occurs ${count(src, anchor)} times, not once`);
    process.exit(2);
  }
}

/** Each state names the bytes for BOTH files, so no state inherits another's. */
const states = {
  U: { why: 'UNCRIPPLED — pristine HEAD', route: routeSrc, client: clientSrc },
  'C2p': {
    why: "unit-570 C2 re-applied: the route's condition forced true",
    route: routeSrc.replace(ROUTE_ANCHOR, 'if (true) {'),
    client: clientSrc,
  },
  'C3p': {
    why: "unit-570 C3 re-applied: the route's condition -> a status read",
    route: routeSrc.replace(ROUTE_ANCHOR, "if (getMessage(id)?.status === 'streaming') {"),
    client: clientSrc,
  },
  'CB': {
    why: "unit-572 C2: the roundtable loop's continue -> break",
    route: routeSrc,
    client: clientSrc.replace(
      CLIENT_ANCHOR,
      '      if (!getMessage(assistantMessageId)) break;'
    ),
  },
  'CC': {
    why: 'CONTROL — a comment-only line above the route condition, no predicate changed',
    route: routeSrc.replace(
      ROUTE_ANCHOR,
      `// unit-573 control: this line changes the file's bytes and nothing else.\n  ${ROUTE_ANCHOR}`
    ),
    client: clientSrc,
  },
};

const REGISTERED = {
  U: [],
  C2p: ['P10', 'P11'],
  C3p: ['P11'],
  CB: ['P11'],
  CC: [],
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
  writeFileSync(`${OUT}matrix-${label}.out`, out);
  const clean = out.replace(/\u001b\[[0-9;]*m/g, '');
  const red = [];
  const green = [];
  for (const m of clean.matchAll(/^\s*([✓×✗])\s+(P\d+)[^\n]*$/gm)) {
    (m[1] === '✓' ? green : red).push(m[2]);
  }
  // Assertion grain: every assertion message vitest printed, in order, with the
  // arm it was printed under. A red arm with three assertions is not graded by
  // its name.
  const failures = [];
  for (const m of clean.matchAll(
    /FAIL[^\n]*>\s*(P\d+)[^\n]*\n([\s\S]{0,600}?)(?=\n\s*(?:FAIL|⎯|Test Files|$))/g
  )) {
    const body = m[2];
    const assertion =
      body.match(/AssertionError:\s*([^\n]*)/)?.[1]?.trim() ??
      body.match(/Error:\s*([^\n]*)/)?.[1]?.trim() ??
      null;
    failures.push({ arm: m[1], assertion });
  }
  return {
    status,
    red: [...new Set(red)].sort(),
    green: [...new Set(green)].sort(),
    failures,
    filesLine: clean.match(/Test Files\s+(.*)/)?.[1]?.trim() ?? null,
    testsLine: clean.match(/^\s*Tests\s+(.*)$/m)?.[1]?.trim() ?? null,
  };
}

const results = {
  startedAt: now(),
  prereg: '3bea2317',
  bootHashes,
  registered: REGISTERED,
  states: {},
};

try {
  for (const [label, st] of Object.entries(states)) {
    writeFileSync(ROOT + ROUTE, st.route);
    writeFileSync(ROOT + CLIENT, st.client);
    const onDisk = { [ROUTE]: sha(readFileSync(ROOT + ROUTE)), [CLIENT]: sha(readFileSync(ROOT + CLIENT)) };
    const arms = runArms(label);
    const asRegistered =
      JSON.stringify(arms.red) === JSON.stringify([...REGISTERED[label]].sort());
    results.states[label] = { why: st.why, onDisk, arms, asRegistered, at: now() };
    console.log(
      `${label.padEnd(4)} red=[${arms.red.join(',')}] asRegistered=${asRegistered} ` +
        `tests=${arms.testsLine} assertions=${JSON.stringify(arms.failures)}`
    );
  }
} finally {
  restore();
  const after = {};
  for (const f of [ROUTE, CLIENT]) after[f] = sha(readFileSync(ROOT + f));
  results.restoredSha = after;
  results.restoreByteIdentical =
    after[ROUTE] === bootHashes[ROUTE] && after[CLIENT] === bootHashes[CLIENT];
  try {
    results.gitDiffPackages = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], {
      cwd: ROOT,
      encoding: 'utf8',
    }).trim();
  } catch (e) {
    results.gitDiffPackages = `git diff failed: ${e.message}`;
  }
  // Every crippled state must differ from pristine in the file it crippled, and
  // the control must differ from pristine too — a green control with pristine
  // bytes would prove nothing about the write-and-restore protocol.
  const routeHashes = Object.fromEntries(
    Object.entries(results.states).map(([k, v]) => [k, v.onDisk?.[ROUTE]])
  );
  const clientHashes = Object.fromEntries(
    Object.entries(results.states).map(([k, v]) => [k, v.onDisk?.[CLIENT]])
  );
  results.hashChecks = {
    uIsPristine:
      routeHashes.U === bootHashes[ROUTE] && clientHashes.U === bootHashes[CLIENT],
    c2pRouteMoved: routeHashes.C2p !== bootHashes[ROUTE],
    c3pRouteMoved: routeHashes.C3p !== bootHashes[ROUTE],
    cbClientMoved: clientHashes.CB !== bootHashes[CLIENT],
    ccRouteMoved: routeHashes.CC !== bootHashes[ROUTE],
    crippledRouteHashesDistinct:
      new Set([routeHashes.C2p, routeHashes.C3p, routeHashes.CC]).size === 3,
    cbRouteIsPristine: routeHashes.CB === bootHashes[ROUTE],
  };
  // The conflation check registered in PREREG §3, computed and not eyeballed.
  const red = (k) => JSON.stringify(results.states[k]?.arms.red);
  const assn = (k) => JSON.stringify(results.states[k]?.arms.failures);
  results.c3pAndCbIndistinguishable = red('C3p') === red('CB') && assn('C3p') === assn('CB');
  // The direction check: does P11's key ever read something other than its green
  // value in this matrix?
  results.p11EverRed = Object.values(results.states).some((s) => s.arms.red.includes('P11'));
  results.finishedAt = now();
  writeFileSync(`${OUT}matrix.json`, JSON.stringify(results, null, 2));
  console.log(
    `\nrestoreByteIdentical=${results.restoreByteIdentical} ` +
      `gitDiffPackages=${JSON.stringify(results.gitDiffPackages)}\n` +
      `hashChecks=${JSON.stringify(results.hashChecks)}\n` +
      `c3pAndCbIndistinguishable=${results.c3pAndCbIndistinguishable} p11EverRed=${results.p11EverRed}`
  );
}
