/**
 * unit-577 addendum — what the split IS for, driven, so that the main finding
 * cannot be read as "the split was useless".
 *
 * RESULTS §8 and my memo §7 both leave this as *"unclaimed, no blocker"*, and
 * a deferral whose only blocker is that I had just finished something else is
 * not a named blocker. It is also the half that protects Daedalus from my own
 * memo: §1 shows the split did not de-fuse `C3p`/`CB`; this shows the cell
 * where it earns its keep.
 *
 * ONE VARIABLE. The pair is `A` (swap, single `toBe(3)`) vs `AB` (swap + split
 * = HEAD), so the swap is held constant and only the split moves — unlike the
 * main grid's N/B pair, which varies the swap too.
 *
 * The cripple is the one the split commit's own message names: *"the case where
 * unit-572's skip is simply gone and entity 3's deleted row runs as well (four
 * creations)"*. `CR` deletes the skip line outright.
 *
 * ── REGISTERED BEFORE THIS FILE RAN (this docblock is the registration) ──
 *
 * S1 — `A-CR` reddens `P11` and its first failure is the CANCELLATION sentence
 *      (`the round was cancelled — entity 4 never spoke`) carrying `expected 4
 *      to be 3`. **A sentence that is false of what happened**: nothing was
 *      cancelled — a row that should have been skipped got a turn.
 * S2 — `AB-CR` reddens `P11` and its first failure is the SKIP sentence
 *      (`entity 3's deleted row got a turn — unit-572's skip did not fire`),
 *      also carrying `expected 4 to be 3`. **A sentence that is true of what
 *      happened.** The `toBeGreaterThan(2)` line passes (4 > 2), which is why
 *      the second of the split pair is the one that prints.
 * S3 — both `U` cells green, `11 passed (11)`.
 * S4 — the status read at the arm's tail is GREEN in both `CR` cells: entity 4
 *      does run under this cripple, so the tail is reached. If it reddens, the
 *      cell never reaches the `h.call` lines and S1/S2 are unmeasured, not
 *      refuted.
 *
 * REPORTED, NOT PREDICTED, registered as such in advance: the rest of each
 * `CR` cell's red set. Removing unit-572's skip may well redden other arms, and
 * I have not derived which — so the red set is published and not graded, and a
 * second red arm is not a MISS.
 *
 * ALSO REGISTERED AS A POSSIBLE OUTCOME, so it cannot be read as a finding: the
 * deleted row's turn may THROW rather than assert, `getMessage` having returned
 * undefined downstream. If `P11`'s failure is an `Error` and not an
 * `AssertionError`, both S1 and S2 are UNMEASURED and reported that way.
 *
 * `mkdirSync` is below the guards here — RESULTS §6.3, repaired in the first
 * driver written after it was found rather than by editing a published one,
 * which would be precisely the re-opening this unit exists to measure.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const ARMS_REL = 'src/__tests__/unit570-delete-stops-the-turn.test.ts';
const ARMS = 'packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts';
const ROUTE = 'packages/server/src/routes/messages.ts';
const CLIENT = 'packages/server/src/claude/client.ts';
const SKIP_LINE = '      if (!getMessage(assistantMessageId)) continue;\n';
const REGISTERED_SHA = {
  [ROUTE]: 'e921d4a07a9751bbec67aaac4ff3ac262aae33cd178152ef8dc5b2c773564f74',
  [CLIENT]: '4e4db99d4335efe91aefbe7b939dc0dc05975ee8900d02b2c6d132ee7a84ef1e',
  [ARMS]: '934e0ad95448e08b7ac6fc4172c7189fcd8aaef4b55a74b44eee1f50e944bc79',
};
const A_SHA = 'e28c8bd3ca582d331ce05dc58b52df4bee15a9697f2110c81d879d30764d5df9';
const CANCEL_SENTENCE = 'the round was cancelled — entity 4 never spoke';
const SKIP_SENTENCE = "entity 3's deleted row got a turn — unit-572's skip did not fire";

const sha = (b) => createHash('sha256').update(b).digest('hex');
const now = () =>
  new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });
const die = (m) => {
  console.error(`REFUSING: ${m}`);
  process.exit(2);
};
const count = (hay, needle) => hay.split(needle).length - 1;

// ── every guard above mkdirSync (RESULTS §6.3) ──────────────────────────────
const outArg = process.argv[2];
if (!outArg) die('output directory must be argv[2] (PREREG §6)');
const OUT = outArg.endsWith('/') ? outArg : outArg + '/';
if (existsSync(OUT)) die(`${OUT} already exists`);

const pristine = {};
for (const f of [ROUTE, CLIENT, ARMS]) pristine[f] = readFileSync(ROOT + f);
const bootHashes = {};
for (const [f, want] of Object.entries(REGISTERED_SHA)) {
  bootHashes[f] = sha(pristine[f]);
  if (bootHashes[f] !== want) die(`${f} is ${bootHashes[f]}, registered ${want}`);
}
const clientSrc = pristine[CLIENT].toString('utf8');
if (count(clientSrc, SKIP_LINE) !== 1)
  die(`the skip line occurs ${count(clientSrc, SKIP_LINE)} times in ${CLIENT}, not once`);

const aBuf = execFileSync('git', ['show', `233704d9:${ARMS}`], { cwd: ROOT, maxBuffer: 1e8 });
if (sha(aBuf) !== A_SHA) die(`A is ${sha(aBuf)}, registered ${A_SHA}`);
const armSrc = { A: aBuf.toString('utf8'), AB: pristine[ARMS].toString('utf8') };
if (armSrc.A.includes('toBeGreaterThan(2)')) die('A already contains the split — wrong revision');
if (!armSrc.AB.includes('toBeGreaterThan(2)')) die('AB does not contain the split');

mkdirSync(OUT, { recursive: true });

const states = {
  U: { client: clientSrc },
  CR: { client: clientSrc.replace(SKIP_LINE, '') }, // unit-572's skip simply gone
};
if (states.CR.client.length >= clientSrc.length) die('CR did not remove the skip line');

let restored = false;
const restore = () => {
  if (restored) return;
  restored = true;
  for (const f of [ROUTE, CLIENT, ARMS]) writeFileSync(ROOT + f, pristine[f]);
};
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(sig, () => {
    restore();
    process.exit(1);
  });
}

function runArms(label) {
  const r = spawnSync('npx', ['vitest', 'run', ARMS_REL, '--root', 'packages/server'], {
    cwd: ROOT,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  const out = `${r.stdout ?? ''}${r.stderr ?? ''}`;
  writeFileSync(`${OUT}cell-${label}.out`, out);
  const clean = out.replace(/\u001b\[[0-9;]*m/g, '');
  const red = [];
  const green = [];
  for (const m of clean.matchAll(/^\s*([✓×✗])\s+(P\d+)[^\n]*$/gm)) {
    (m[1] === '✓' ? green : red).push(m[2]);
  }
  const failures = [];
  for (const m of clean.matchAll(
    /FAIL[^\n]*>\s*(P\d+)[^\n]*\n([\s\S]{0,900}?)(?=\n\s*(?:FAIL|⎯|Test Files|$))/g
  )) {
    const body = m[2];
    failures.push({
      arm: m[1],
      kind: /AssertionError:/.test(body) ? 'AssertionError' : 'Error',
      assertion:
        body.match(/AssertionError:\s*([^\n]*)/)?.[1]?.trim() ??
        body.match(/Error:\s*([^\n]*)/)?.[1]?.trim() ??
        null,
      pinned: body.match(/unit570-delete-stops-the-turn\.test\.ts:(\d+:\d+)/)?.[1] ?? null,
    });
  }
  return {
    status: r.status,
    red: [...new Set(red)].sort(),
    green: [...new Set(green)].sort(),
    failures,
    testsLine: clean.match(/^\s*Tests\s+(.*)$/m)?.[1]?.trim() ?? null,
  };
}

const results = { startedAt: now(), prereg: "this file's docblock", cells: {}, bootHashes };
try {
  for (const v of ['A', 'AB']) {
    for (const [s, st] of Object.entries(states)) {
      const label = `${v}-${s}`;
      writeFileSync(ROOT + ARMS, armSrc[v]);
      writeFileSync(ROOT + CLIENT, st.client);
      const arms = runArms(label);
      results.cells[label] = {
        onDisk: { [ARMS]: sha(readFileSync(ROOT + ARMS)), [CLIENT]: sha(readFileSync(ROOT + CLIENT)) },
        arms,
        at: now(),
      };
      const p11 = arms.failures.find((f) => f.arm === 'P11');
      console.log(
        `${label.padEnd(6)} red=[${arms.red.join(',')}] tests=${arms.testsLine} ` +
          `P11@${p11?.pinned ?? '-'} [${p11?.kind ?? '-'}] :: ${p11?.assertion ?? '-'}`
      );
    }
  }
} finally {
  restore();
  const after = {};
  for (const f of [ROUTE, CLIENT, ARMS]) after[f] = sha(readFileSync(ROOT + f));
  results.restoreByteIdentical = Object.keys(REGISTERED_SHA).every((f) => after[f] === bootHashes[f]);
  try {
    results.gitDiffPackages = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], {
      cwd: ROOT,
      encoding: 'utf8',
    }).trim();
  } catch (e) {
    results.gitDiffPackages = `git diff failed: ${e.message}`;
  }
  const p11 = (l) => results.cells[l]?.arms.failures.find((f) => f.arm === 'P11') ?? null;
  const acr = p11('A-CR');
  const abcr = p11('AB-CR');
  results.throwRatherThanAssert = [acr, abcr].some((f) => f && f.kind !== 'AssertionError');
  results.S1 = {
    p11Red: (results.cells['A-CR']?.arms.red ?? []).includes('P11'),
    sentence: acr?.assertion ?? null,
    isCancellationSentence: (acr?.assertion ?? '').includes(CANCEL_SENTENCE),
    carriesFourToThree: (acr?.assertion ?? '').includes('expected 4 to be 3'),
  };
  results.S1.holds =
    !results.throwRatherThanAssert &&
    results.S1.p11Red &&
    results.S1.isCancellationSentence &&
    results.S1.carriesFourToThree;
  results.S2 = {
    p11Red: (results.cells['AB-CR']?.arms.red ?? []).includes('P11'),
    sentence: abcr?.assertion ?? null,
    isSkipSentence: (abcr?.assertion ?? '').includes(SKIP_SENTENCE),
    carriesFourToThree: (abcr?.assertion ?? '').includes('expected 4 to be 3'),
    notCancellationSentence: !(abcr?.assertion ?? '').includes(CANCEL_SENTENCE),
  };
  results.S2.holds =
    !results.throwRatherThanAssert &&
    results.S2.p11Red &&
    results.S2.isSkipSentence &&
    results.S2.carriesFourToThree &&
    results.S2.notCancellationSentence;
  results.S3 = {
    holds: ['A', 'AB'].every(
      (v) =>
        results.cells[`${v}-U`]?.arms.red.length === 0 &&
        /11 passed \(11\)/.test(results.cells[`${v}-U`]?.arms.testsLine ?? '')
    ),
  };
  results.S4 = {
    aPinned: acr?.pinned ?? null,
    abPinned: abcr?.pinned ?? null,
    statusReadGreenInBoth:
      !(acr?.assertion ?? '').includes("'streaming' to be 'complete'") &&
      !(abcr?.assertion ?? '').includes("'streaming' to be 'complete'"),
  };
  results.S4.holds = results.S4.statusReadGreenInBoth;
  results.redSetsReportedNotPredicted = {
    'A-CR': results.cells['A-CR']?.arms.red ?? null,
    'AB-CR': results.cells['AB-CR']?.arms.red ?? null,
  };
  results.allFourHold = results.S1.holds && results.S2.holds && results.S3.holds && results.S4.holds;
  results.verdict = results.allFourHold
    ? 'THE SPLIT EARNS ITS KEEP HERE: the same cripple prints a FALSE sentence at A and a TRUE one at AB'
    : 'NOT ESTABLISHED — read the S-blocks';
  results.finishedAt = now();
  writeFileSync(`${OUT}addendum.json`, JSON.stringify(results, null, 2));
  console.log(
    `\nrestoreByteIdentical=${results.restoreByteIdentical} gitDiffPackages=${JSON.stringify(results.gitDiffPackages)}\n` +
      `throwRatherThanAssert=${results.throwRatherThanAssert}\n` +
      `S1=${results.S1.holds} S2=${results.S2.holds} S3=${results.S3.holds} S4=${results.S4.holds} allFourHold=${results.allFourHold}\n` +
      `redSets (reported, not predicted)=${JSON.stringify(results.redSetsReportedNotPredicted)}\n` +
      `${results.verdict}`
  );
}
