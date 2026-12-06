/**
 * unit-577 — which of the two later edits de-fused unit-573's `C3p`/`CB` pair?
 *
 * Daedalus's 17:3x memo §2 attributes the de-fusing to `33c9c35e` (the split).
 * Two commits landed in the arms file after my grading, and neither crippled
 * production file has moved since, so the arms file is the only variable:
 *
 *   4 arm variants  ×  3 code states  =  12 cells
 *     N  = 328b465d  neither swap nor split  (the bytes unit-573 was graded on)
 *     A  = 233704d9  swap only
 *     B  = synthesized  split only — NEVER EXISTED, see PREREG §1/§5.1
 *     AB = 33c9c35e = HEAD  swap + split
 *   states: U (pristine) · C3p (route over-abort) · CB (client break)
 *
 * Registered predictions are PREREG §4 (commit `11ecfa10`), reproduced in
 * `REGISTERED` below, which was written before this file ran.
 *
 * Grain: each arm's own verdict line AND the FULL first-failure text per arm
 * (label plus vitest's numbers — PREREG §5.4: stripping at `": expected "`
 * would hide exactly what the split does). The pinned source location is
 * captured too, so PREREG §5.3's `h.aborts` check is read and not assumed.
 *
 * PREREG §6, taken from the memo this unit answers: the output directory is
 * `argv[2]` and this driver REFUSES TO BOOT if it already exists. unit-573's
 * `matrix.json` is the artefact this unit supersedes; it must not be writable
 * from here.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;

const outArg = process.argv[2];
if (!outArg) {
  console.error('REFUSING: output directory must be argv[2] (PREREG §6)');
  process.exit(2);
}
const OUT = outArg.endsWith('/') ? outArg : outArg + '/';
if (existsSync(OUT)) {
  console.error(`REFUSING: ${OUT} already exists — a re-run must not overwrite a published capture`);
  process.exit(2);
}
mkdirSync(OUT, { recursive: true });

const ARMS_REL = 'src/__tests__/unit570-delete-stops-the-turn.test.ts';
const ARMS = 'packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts';
const ROUTE = 'packages/server/src/routes/messages.ts';
const CLIENT = 'packages/server/src/claude/client.ts';

const ROUTE_ANCHOR = 'if (activeStreams.has(id)) {';
const CLIENT_ANCHOR = '      if (!getMessage(assistantMessageId)) continue;';

/** PREREG §1 — hashes read 19:49/19:50 PST and written into the PREREG. */
const REGISTERED_SHA = {
  [ROUTE]: 'e921d4a07a9751bbec67aaac4ff3ac262aae33cd178152ef8dc5b2c773564f74',
  [CLIENT]: '4e4db99d4335efe91aefbe7b939dc0dc05975ee8900d02b2c6d132ee7a84ef1e',
  [ARMS]: '934e0ad95448e08b7ac6fc4172c7189fcd8aaef4b55a74b44eee1f50e944bc79',
};
const VARIANT_REV = { N: '328b465d', A: '233704d9', AB: '33c9c35e' };
const VARIANT_SHA = {
  N: '640f32efa19d87b3acae72f967dbfd92eef9d118c0aaf530086b411491aca432',
  A: 'e28c8bd3ca582d331ce05dc58b52df4bee15a9697f2110c81d879d30764d5df9',
  AB: '934e0ad95448e08b7ac6fc4172c7189fcd8aaef4b55a74b44eee1f50e944bc79',
};

const sha = (b) => createHash('sha256').update(b).digest('hex');
const now = () =>
  new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });
const die = (m) => {
  console.error(`REFUSING: ${m}`);
  process.exit(2);
};

const pristine = {};
for (const f of [ROUTE, CLIENT, ARMS]) pristine[f] = readFileSync(ROOT + f);

const bootHashes = {};
for (const f of Object.keys(REGISTERED_SHA)) bootHashes[f] = sha(pristine[f]);
for (const [f, want] of Object.entries(REGISTERED_SHA)) {
  if (bootHashes[f] !== want) die(`${f} is ${bootHashes[f]}, PREREG §1 registered ${want}`);
}

const count = (hay, needle) => hay.split(needle).length - 1;
const routeSrc = pristine[ROUTE].toString('utf8');
const clientSrc = pristine[CLIENT].toString('utf8');
for (const [src, anchor, name] of [
  [routeSrc, ROUTE_ANCHOR, ROUTE],
  [clientSrc, CLIENT_ANCHOR, CLIENT],
]) {
  if (count(src, anchor) !== 1) die(`anchor in ${name} occurs ${count(src, anchor)} times, not once`);
}

/** Arm variants: the three real ones straight out of git, hashes re-checked. */
const armSrc = {};
for (const [v, rev] of Object.entries(VARIANT_REV)) {
  const b = execFileSync('git', ['show', `${rev}:${ARMS}`], { cwd: ROOT, maxBuffer: 1e8 });
  if (sha(b) !== VARIANT_SHA[v]) die(`variant ${v} (${rev}) is ${sha(b)}, PREREG §1 registered ${VARIANT_SHA[v]}`);
  armSrc[v] = b.toString('utf8');
}

/**
 * B — synthesized, PREREG §1/§5.1. N's bytes with its single `h.call`
 * assertion replaced by the two-assertion block SLICED OUT OF HEAD's bytes.
 * Nothing re-typed: both sides of the substitution come from a real tree.
 */
const SINGLE = "    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBe(3);\n";
const SPLIT_HEAD_START = "    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBeGreaterThan(2);";
const SPLIT_END = ').toBe(3);\n';
if (count(armSrc.N, SINGLE) !== 1) die(`N's single h.call assertion occurs ${count(armSrc.N, SINGLE)} times, not once`);
if (count(armSrc.AB, SPLIT_HEAD_START) !== 1) die(`HEAD's split head occurs ${count(armSrc.AB, SPLIT_HEAD_START)} times, not once`);
const sliceFrom = armSrc.AB.indexOf(SPLIT_HEAD_START);
const sliceTo = armSrc.AB.indexOf(SPLIT_END, sliceFrom);
if (sliceTo < 0) die('HEAD split block has no `).toBe(3);` terminator after its head');
const SPLIT_PAIR = armSrc.AB.slice(sliceFrom, sliceTo + SPLIT_END.length);
armSrc.B = armSrc.N.replace(SINGLE, SPLIT_PAIR);
if (armSrc.B === armSrc.N) die('synthesized B is byte-identical to N — the substitution did nothing');
if (!armSrc.B.includes('toBeGreaterThan(2)')) die('synthesized B does not contain the split');
if (armSrc.B.includes('LOAD-BEARING')) die('synthesized B contains the swap comment — wrong base tree');

const states = {
  U: { why: 'UNCRIPPLED — pristine HEAD route+client', route: routeSrc, client: clientSrc },
  C3p: {
    why: "unit-570 C3: the route's condition -> a status read (over-abort cancels the round)",
    route: routeSrc.replace(ROUTE_ANCHOR, "if (getMessage(id)?.status === 'streaming') {"),
    client: clientSrc,
  },
  CB: {
    why: "unit-572 C2: the roundtable loop's continue -> break",
    route: routeSrc,
    client: clientSrc.replace(CLIENT_ANCHOR, '      if (!getMessage(assistantMessageId)) break;'),
  },
};

/** PREREG §4, reproduced. */
const REGISTERED = {
  red: { U: [], C3p: ['P11'], CB: ['P11'] },          // Q2, Q3 — same in every variant
  fused: { N: true, A: false, B: true, AB: false },    // Q4-Q7
  defusedBy: 'swap (233704d9)',                        // Q8
};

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
  // First failure per arm: the FULL assertion text (label + vitest's numbers)
  // and the source location vitest pinned it at.
  const failures = [];
  for (const m of clean.matchAll(
    /FAIL[^\n]*>\s*(P\d+)[^\n]*\n([\s\S]{0,900}?)(?=\n\s*(?:FAIL|⎯|Test Files|$))/g
  )) {
    const body = m[2];
    const assertion =
      body.match(/AssertionError:\s*([^\n]*)/)?.[1]?.trim() ??
      body.match(/Error:\s*([^\n]*)/)?.[1]?.trim() ??
      null;
    const pinned = body.match(/unit570-delete-stops-the-turn\.test\.ts:(\d+:\d+)/)?.[1] ?? null;
    failures.push({ arm: m[1], assertion, pinned });
  }
  return {
    status: r.status,
    red: [...new Set(red)].sort(),
    green: [...new Set(green)].sort(),
    failures,
    filesLine: clean.match(/Test Files\s+(.*)/)?.[1]?.trim() ?? null,
    testsLine: clean.match(/^\s*Tests\s+(.*)$/m)?.[1]?.trim() ?? null,
  };
}

const results = {
  startedAt: now(),
  prereg: '11ecfa10',
  outDir: OUT,
  bootHashes,
  variantSha: Object.fromEntries(Object.entries(armSrc).map(([v, s]) => [v, sha(Buffer.from(s, 'utf8'))])),
  variantRev: { ...VARIANT_REV, B: 'SYNTHESIZED from N + HEAD slice — never existed (PREREG §5.1)' },
  registered: REGISTERED,
  cells: {},
};

try {
  for (const v of ['N', 'A', 'B', 'AB']) {
    for (const [s, st] of Object.entries(states)) {
      const label = `${v}-${s}`;
      writeFileSync(ROOT + ARMS, armSrc[v]);
      writeFileSync(ROOT + ROUTE, st.route);
      writeFileSync(ROOT + CLIENT, st.client);
      const onDisk = {
        [ARMS]: sha(readFileSync(ROOT + ARMS)),
        [ROUTE]: sha(readFileSync(ROOT + ROUTE)),
        [CLIENT]: sha(readFileSync(ROOT + CLIENT)),
      };
      const arms = runArms(label);
      const redAsRegistered =
        JSON.stringify(arms.red) === JSON.stringify([...REGISTERED.red[s]].sort());
      results.cells[label] = { variant: v, state: s, why: st.why, onDisk, arms, redAsRegistered, at: now() };
      const p11 = arms.failures.find((f) => f.arm === 'P11');
      console.log(
        `${label.padEnd(6)} red=[${arms.red.join(',')}] redAsReg=${redAsRegistered} ` +
          `tests=${arms.testsLine} P11@${p11?.pinned ?? '-'} :: ${p11?.assertion ?? '-'}`
      );
    }
  }
} finally {
  restore();
  const after = {};
  for (const f of [ROUTE, CLIENT, ARMS]) after[f] = sha(readFileSync(ROOT + f));
  results.restoredSha = after;
  results.restoreByteIdentical = Object.keys(REGISTERED_SHA).every((f) => after[f] === bootHashes[f]);
  try {
    results.gitDiffPackages = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], {
      cwd: ROOT,
      encoding: 'utf8',
    }).trim();
  } catch (e) {
    results.gitDiffPackages = `git diff failed: ${e.message}`;
  }

  // ── The graded quantities, computed and not eyeballed ──────────────────────
  const p11 = (label) => results.cells[label]?.arms.failures.find((f) => f.arm === 'P11') ?? null;
  const msg = (label) => p11(label)?.assertion ?? null;
  const fusedAt = {};
  for (const v of ['N', 'A', 'B', 'AB']) {
    const a = msg(`${v}-C3p`);
    const b = msg(`${v}-CB`);
    fusedAt[v] = {
      c3pMessage: a,
      cbMessage: b,
      fusedByMessage: a !== null && b !== null && a === b,
      redSetsEqual:
        JSON.stringify(results.cells[`${v}-C3p`]?.arms.red) ===
        JSON.stringify(results.cells[`${v}-CB`]?.arms.red),
      c3pPinned: p11(`${v}-C3p`)?.pinned ?? null,
      cbPinned: p11(`${v}-CB`)?.pinned ?? null,
    };
  }
  results.fusionByVariant = fusedAt;
  results.q2AllUGreen = ['N', 'A', 'B', 'AB'].every(
    (v) => results.cells[`${v}-U`]?.arms.red.length === 0 && /11 passed \(11\)/.test(results.cells[`${v}-U`]?.arms.testsLine ?? '')
  );
  results.q3RedSetNeverSeparates = ['N', 'A', 'B', 'AB'].every((v) => fusedAt[v].redSetsEqual);
  results.q3AllCrippleCellsP11Only = ['N', 'A', 'B', 'AB'].every((v) =>
    ['C3p', 'CB'].every((s) => JSON.stringify(results.cells[`${v}-${s}`]?.arms.red) === '["P11"]')
  );
  results.fusedAsRegistered = Object.fromEntries(
    ['N', 'A', 'B', 'AB'].map((v) => [v, fusedAt[v].fusedByMessage === REGISTERED.fused[v]])
  );
  // Q8 — the attribution.
  results.q8 = {
    conjunction:
      fusedAt.N.fusedByMessage &&
      !fusedAt.A.fusedByMessage &&
      fusedAt.B.fusedByMessage &&
      !fusedAt.AB.fusedByMessage,
  };
  results.q8.defusedBy = results.q8.conjunction
    ? 'swap (233704d9)'
    : 'NOT ATTRIBUTED BY THIS GRID — see the fusionByVariant block';
  results.q8AsRegistered = results.q8.defusedBy === REGISTERED.defusedBy;
  // Direction check: the fusion key must return BOTH values in this grid.
  results.fusionKeyNotConstant =
    new Set(['N', 'A', 'B', 'AB'].map((v) => fusedAt[v].fusedByMessage)).size === 2;
  // PREREG §5.3 — h.aborts is at :442 in N/A and moves with the variant; if any
  // cell pins its first failure there, §3's mechanism read is wrong.
  results.noCellPinsAtHAborts = ['N', 'A', 'B', 'AB'].every(
    (v) => ![`${v}-C3p`, `${v}-CB`].some((l) => (p11(l)?.pinned ?? '').startsWith('442:'))
  );
  results.variantHashesDistinct = new Set(Object.values(results.variantSha)).size === 4;
  results.finishedAt = now();
  writeFileSync(`${OUT}grid.json`, JSON.stringify(results, null, 2));
  console.log(
    `\nrestoreByteIdentical=${results.restoreByteIdentical} gitDiffPackages=${JSON.stringify(results.gitDiffPackages)}\n` +
      `q2AllUGreen=${results.q2AllUGreen} q3AllCrippleCellsP11Only=${results.q3AllCrippleCellsP11Only} q3RedSetNeverSeparates=${results.q3RedSetNeverSeparates}\n` +
      `fusedByMessage=${JSON.stringify(Object.fromEntries(['N', 'A', 'B', 'AB'].map((v) => [v, fusedAt[v].fusedByMessage])))}\n` +
      `fusedAsRegistered=${JSON.stringify(results.fusedAsRegistered)}\n` +
      `Q8 defusedBy=${results.q8.defusedBy} asRegistered=${results.q8AsRegistered} keyNotConstant=${results.fusionKeyNotConstant}\n` +
      `noCellPinsAtHAborts=${results.noCellPinsAtHAborts} variantHashesDistinct=${results.variantHashesDistinct}`
  );
}
