/**
 * unit-577 post-hoc — the grid attributes the cure to a COMMIT; this attributes
 * it to an EDIT.
 *
 * `grid.mjs` measured `defusedBy: swap (233704d9)`. But `233704d9` contains two
 * things: the two statements reordered, AND a 25-line comment block explaining
 * why. A comment cannot change a verdict — and I asserted that rather than
 * drove it. unit-573's `CC` control drove comment-inertness on the ROUTE file;
 * nothing in either unit has driven it on the ARMS file, which is the file this
 * unit's whole finding is about.
 *
 * Two synthesized variants, both by substitution from real bytes:
 *   AC  = N's bytes with ONLY the two adjacent statement lines swapped.
 *         No comment. (`233704d9` minus its comment.)
 *   CMT = N's bytes with ONLY the comment block inserted, sliced out of A.
 *         No reorder. (`233704d9` minus its reorder.)
 * Both NEVER EXISTED on any branch — same limit as the grid's `B`.
 *
 * ── REGISTERED BEFORE THIS FILE RAN (this docblock is the registration) ──
 *
 * R1 — `AC` is DE-FUSED: `AC-C3p` and `AC-CB` print different first-failure
 *      texts, `AC-CB`'s containing `'streaming' to be 'complete'`. If it holds,
 *      the cure is **the reorder**, and the attribution tightens from a commit
 *      to one edit inside it.
 * R2 — `CMT` is FUSED, with a first-failure text BYTE-IDENTICAL to the grid's
 *      `N` cells, and a pinned line number that has moved DOWN by exactly the
 *      comment block's line count. A comment-only arms-file change moves the
 *      pin and nothing else.
 * R3 — both `U` cells green, `11 passed (11)`.
 * R4 — all four cripple cells red exactly `["P11"]`.
 *
 * If R1 fails the grid's Q8 is attributed to the commit and no further, and I
 * will say so rather than keep the tighter claim.
 *
 * Output directory is `argv[2]` and this driver REFUSES TO BOOT if it exists
 * (PREREG §6) — run 1 of the grid must stay readable from here.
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
  console.error(`REFUSING: ${OUT} already exists`);
  process.exit(2);
}
mkdirSync(OUT, { recursive: true });

const ARMS_REL = 'src/__tests__/unit570-delete-stops-the-turn.test.ts';
const ARMS = 'packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts';
const ROUTE = 'packages/server/src/routes/messages.ts';
const CLIENT = 'packages/server/src/claude/client.ts';
const ROUTE_ANCHOR = 'if (activeStreams.has(id)) {';
const CLIENT_ANCHOR = '      if (!getMessage(assistantMessageId)) continue;';
const REGISTERED_SHA = {
  [ROUTE]: 'e921d4a07a9751bbec67aaac4ff3ac262aae33cd178152ef8dc5b2c773564f74',
  [CLIENT]: '4e4db99d4335efe91aefbe7b939dc0dc05975ee8900d02b2c6d132ee7a84ef1e',
  [ARMS]: '934e0ad95448e08b7ac6fc4172c7189fcd8aaef4b55a74b44eee1f50e944bc79',
};
const N_SHA = '640f32efa19d87b3acae72f967dbfd92eef9d118c0aaf530086b411491aca432';
const A_SHA = 'e28c8bd3ca582d331ce05dc58b52df4bee15a9697f2110c81d879d30764d5df9';
/** The grid's own N-cell readings, from `captures-grid/grid.json`, for R2. */
const GRID_N_MESSAGE =
  'the round was cancelled — entity 4 never spoke: expected 2 to be 3 // Object.is equality';
const GRID_N_PIN = '448:70';

const sha = (b) => createHash('sha256').update(b).digest('hex');
const now = () =>
  new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });
const die = (m) => {
  console.error(`REFUSING: ${m}`);
  process.exit(2);
};
const count = (hay, needle) => hay.split(needle).length - 1;

const pristine = {};
for (const f of [ROUTE, CLIENT, ARMS]) pristine[f] = readFileSync(ROOT + f);
const bootHashes = {};
for (const [f, want] of Object.entries(REGISTERED_SHA)) {
  bootHashes[f] = sha(pristine[f]);
  if (bootHashes[f] !== want) die(`${f} is ${bootHashes[f]}, registered ${want}`);
}
const routeSrc = pristine[ROUTE].toString('utf8');
const clientSrc = pristine[CLIENT].toString('utf8');
for (const [src, a, n] of [
  [routeSrc, ROUTE_ANCHOR, ROUTE],
  [clientSrc, CLIENT_ANCHOR, CLIENT],
]) {
  if (count(src, a) !== 1) die(`anchor in ${n} occurs ${count(src, a)} times, not once`);
}

const show = (rev) => execFileSync('git', ['show', `${rev}:${ARMS}`], { cwd: ROOT, maxBuffer: 1e8 });
const nBuf = show('328b465d');
const aBuf = show('233704d9');
if (sha(nBuf) !== N_SHA) die(`N is ${sha(nBuf)}, registered ${N_SHA}`);
if (sha(aBuf) !== A_SHA) die(`A is ${sha(aBuf)}, registered ${A_SHA}`);
const nSrc = nBuf.toString('utf8');
const aSrc = aBuf.toString('utf8');

const HCALL = "    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBe(3);\n";
const STATUS = "    expect(getMessage(ids[3])!.status).toBe('complete');\n";
// CORRECTION, run 1 → run 2 (see CORRECTION.md, committed before run 2):
// `    await unwind(run);\n` alone occurs **8 times** in N — eight arms unwind
// their round — so the comment-insertion anchor had to be the two-line span
// that is unique to `P11`'s tail. The uniqueness guard caught it and the driver
// refused to boot; nothing ran against a wrong insertion.
const UNWIND = '    await unwind(run);\n';
const THREE = '    // Three stream creations: entity 1, entity 2 (hung, unwound), entity 4.\n';
const CMT_ANCHOR = UNWIND + THREE;
const CMT_HEAD = '    // ── THE ORDER OF THESE TWO LINES IS LOAD-BEARING. DO NOT RESTORE IT. ──\n';

/** AC — reorder only. The two statements are adjacent in N; swap them. */
if (count(nSrc, HCALL + STATUS) !== 1)
  die(`N does not hold h.call immediately followed by the status read exactly once (${count(nSrc, HCALL + STATUS)})`);
const acSrc = nSrc.replace(HCALL + STATUS, STATUS + HCALL);
if (acSrc === nSrc) die('AC is byte-identical to N');
if (acSrc.length !== nSrc.length) die('AC changed the byte LENGTH — a reorder must not');
if (acSrc.includes('LOAD-BEARING')) die('AC contains the comment — wrong base');

/** CMT — comment only, sliced out of A between its head line and the status read. */
if (count(aSrc, CMT_HEAD) !== 1) die(`A's comment head occurs ${count(aSrc, CMT_HEAD)} times, not once`);
const cFrom = aSrc.indexOf(CMT_HEAD);
const cTo = aSrc.indexOf(STATUS, cFrom);
if (cTo < 0) die("A's comment block has no status read after it");
const COMMENT = aSrc.slice(cFrom, cTo);
const commentLines = COMMENT.split('\n').length - 1;
if (commentLines < 10) die(`sliced comment is only ${commentLines} lines — anchor drifted`);
if (COMMENT.includes('expect(')) die('sliced comment contains an assertion — slice is too long');
if (count(nSrc, CMT_ANCHOR) !== 1)
  die(`N's unwind+three-stream span occurs ${count(nSrc, CMT_ANCHOR)} times, not once`);
const cmtSrc = nSrc.replace(CMT_ANCHOR, UNWIND + COMMENT + THREE);
if (cmtSrc === nSrc) die('CMT is byte-identical to N');
if (cmtSrc.indexOf(HCALL + STATUS) < 0) die('CMT lost N statement order — it must keep it');

const armSrc = { AC: acSrc, CMT: cmtSrc };
const states = {
  U: { route: routeSrc, client: clientSrc },
  C3p: {
    route: routeSrc.replace(ROUTE_ANCHOR, "if (getMessage(id)?.status === 'streaming') {"),
    client: clientSrc,
  },
  CB: {
    route: routeSrc,
    client: clientSrc.replace(CLIENT_ANCHOR, '      if (!getMessage(assistantMessageId)) break;'),
  },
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
  const failures = [];
  for (const m of clean.matchAll(
    /FAIL[^\n]*>\s*(P\d+)[^\n]*\n([\s\S]{0,900}?)(?=\n\s*(?:FAIL|⎯|Test Files|$))/g
  )) {
    const body = m[2];
    failures.push({
      arm: m[1],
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
    failures,
    testsLine: clean.match(/^\s*Tests\s+(.*)$/m)?.[1]?.trim() ?? null,
  };
}

const results = {
  startedAt: now(),
  prereg: 'this file\'s docblock, committed before it ran',
  grid: '00b652f6 / captures-grid',
  bootHashes,
  synthesized: {
    AC: { sha: sha(Buffer.from(acSrc, 'utf8')), basis: '328b465d bytes, two statement lines swapped, no comment' },
    CMT: { sha: sha(Buffer.from(cmtSrc, 'utf8')), basis: `328b465d bytes + ${commentLines}-line comment sliced from 233704d9, no reorder` },
  },
  commentLines,
  cells: {},
};

try {
  for (const v of ['AC', 'CMT']) {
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
      results.cells[label] = { variant: v, state: s, onDisk, arms, at: now() };
      const p11 = arms.failures.find((f) => f.arm === 'P11');
      console.log(
        `${label.padEnd(7)} red=[${arms.red.join(',')}] tests=${arms.testsLine} ` +
          `P11@${p11?.pinned ?? '-'} :: ${p11?.assertion ?? '-'}`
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
  const msg = (l) => p11(l)?.assertion ?? null;
  const pin = (l) => p11(l)?.pinned ?? null;

  results.R1 = {
    c3p: msg('AC-C3p'),
    cb: msg('AC-CB'),
    defused: msg('AC-C3p') !== null && msg('AC-CB') !== null && msg('AC-C3p') !== msg('AC-CB'),
    cbIsStatusSentinel: (msg('AC-CB') ?? '').includes("'streaming' to be 'complete'"),
  };
  results.R1.holds = results.R1.defused && results.R1.cbIsStatusSentinel;

  const nPinLine = Number(GRID_N_PIN.split(':')[0]);
  const cmtPinLine = Number((pin('CMT-C3p') ?? '0:0').split(':')[0]);
  results.R2 = {
    fused: msg('CMT-C3p') !== null && msg('CMT-C3p') === msg('CMT-CB'),
    messageByteIdenticalToGridN: msg('CMT-C3p') === GRID_N_MESSAGE && msg('CMT-CB') === GRID_N_MESSAGE,
    gridNPin: GRID_N_PIN,
    cmtPin: pin('CMT-C3p'),
    pinShift: cmtPinLine - nPinLine,
    pinShiftEqualsCommentLines: cmtPinLine - nPinLine === commentLines,
  };
  results.R2.holds =
    results.R2.fused && results.R2.messageByteIdenticalToGridN && results.R2.pinShiftEqualsCommentLines;

  results.R3 = {
    holds: ['AC', 'CMT'].every(
      (v) =>
        results.cells[`${v}-U`]?.arms.red.length === 0 &&
        /11 passed \(11\)/.test(results.cells[`${v}-U`]?.arms.testsLine ?? '')
    ),
  };
  results.R4 = {
    holds: ['AC', 'CMT'].every((v) =>
      ['C3p', 'CB'].every((s) => JSON.stringify(results.cells[`${v}-${s}`]?.arms.red) === '["P11"]')
    ),
  };
  results.attribution = results.R1.holds
    ? 'THE REORDER — 233704d9 minus its comment still de-fuses the pair'
    : 'THE COMMIT AND NO FURTHER — the reorder alone did not de-fuse it';
  results.allFourHold = results.R1.holds && results.R2.holds && results.R3.holds && results.R4.holds;
  results.finishedAt = now();
  writeFileSync(`${OUT}posthoc.json`, JSON.stringify(results, null, 2));
  console.log(
    `\nrestoreByteIdentical=${results.restoreByteIdentical} gitDiffPackages=${JSON.stringify(results.gitDiffPackages)}\n` +
      `R1 defused=${results.R1.defused} cbIsStatusSentinel=${results.R1.cbIsStatusSentinel} holds=${results.R1.holds}\n` +
      `R2 fused=${results.R2.fused} byteIdenticalToGridN=${results.R2.messageByteIdenticalToGridN} ` +
      `pin ${results.R2.gridNPin}->${results.R2.cmtPin} shift=${results.R2.pinShift} commentLines=${commentLines} holds=${results.R2.holds}\n` +
      `R3=${results.R3.holds} R4=${results.R4.holds} allFourHold=${results.allFourHold}\n` +
      `ATTRIBUTION: ${results.attribution}`
  );
}
