/**
 * unit-574 — the `P11` tail swap, graded against every matrix row on this tree
 * that names `P11`, at ASSERTION grain.
 *
 * Seven cells. Set A runs the SWAPPED arms file (the state of the tree as of
 * `233704d9`) against five substitutions and one control; set B rebuilds the
 * PRE-SWAP order by exchanging the two anchor lines back — derived from the
 * file's own bytes, never hand-typed — and reproduces the fusion Theseus
 * reported in `unit-573p11reproof-2026-12-05` §3.2 under this driver's own key.
 *
 * Registered red sets AND registered first-failure messages are in
 * `PREREG.md` §3 and in `REGISTERED` below; the PREREG was committed at
 * `fa729022`, before the swap and before this file existed.
 *
 * Read at two grains deliberately: an arm-grain red set is exactly what cannot
 * see the defect this unit cures, because both fused cripples redden the same
 * arm. The discriminating readings are `preSwapFused` and
 * `postSwapDiscriminates`, both computed here and written into the JSON.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const OUT = ROOT + 'docs/research/unit-574p11swap-2026-12-05/captures/';
mkdirSync(OUT, { recursive: true });

const ROUTE = 'packages/server/src/routes/messages.ts';
const CLIENT = 'packages/server/src/claude/client.ts';
const ARMSF = 'packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts';
const ARMS_REL = 'src/__tests__/unit570-delete-stops-the-turn.test.ts';

/** PREREG §1 — the two production files, unchanged by this unit. */
const REGISTERED_SHA = {
  [ROUTE]: 'e921d4a07a9751bbec67aaac4ff3ac262aae33cd178152ef8dc5b2c773564f74',
  [CLIENT]: '4e4db99d4335efe91aefbe7b939dc0dc05975ee8900d02b2c6d132ee7a84ef1e',
};

const ROUTE_ANCHOR = 'if (activeStreams.has(id)) {';
const CLIENT_CURE = '      if (!getMessage(assistantMessageId)) continue;\n';

/** PREREG §2 — the two lines whose order is the subject. */
const L_STATUS = "    expect(getMessage(ids[3])!.status).toBe('complete');";
const L_CALL =
  "    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBe(3);";

const sha = (b) => createHash('sha256').update(b).digest('hex');
const now = () =>
  new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });
const count = (hay, needle) => hay.split(needle).length - 1;

const pristine = {};
for (const f of [ROUTE, CLIENT, ARMSF]) pristine[f] = readFileSync(ROOT + f);

for (const [f, want] of Object.entries(REGISTERED_SHA)) {
  const got = sha(pristine[f]);
  if (got !== want) {
    console.error(`REFUSING: ${f} is ${got}, PREREG registered ${want}`);
    process.exit(2);
  }
}

const routeSrc = pristine[ROUTE].toString('utf8');
const clientSrc = pristine[CLIENT].toString('utf8');
const armsSwapped = pristine[ARMSF].toString('utf8');

/**
 * The arms file must be in the SWAPPED order, status read first. That is the
 * anchor check PREREG §1 named in place of a sha for this file, so that the
 * driver can be re-run after a later edit elsewhere in the file without
 * re-registering a hash.
 *
 * The two lines are NOT adjacent in the committed file — the `// Three stream
 * creations` comment sits between them — so the check and the reconstruction
 * are POSITIONAL: each line must occur exactly once as a whole line, the status
 * read must come first, and set B exchanges the two POSITIONS and nothing else.
 * Set B therefore differs from the committed file in exactly the order of these
 * two statements, which is what makes its reading attributable to the order
 * rather than to any comment text around it.
 */
const armsLines = armsSwapped.split('\n');
const occ = (needle) => armsLines.reduce((n, l) => (l === needle ? n + 1 : n), 0);
for (const [needle, label] of [
  [L_STATUS, 'status read'],
  [L_CALL, 'h.call read'],
]) {
  if (occ(needle) !== 1) {
    console.error(`REFUSING: the ${label} occurs ${occ(needle)} times as a whole line, not once`);
    process.exit(2);
  }
}
const iStatus = armsLines.indexOf(L_STATUS);
const iCall = armsLines.indexOf(L_CALL);
if (!(iStatus < iCall)) {
  console.error(`REFUSING: the arms file is not in the swapped order (status ${iStatus}, call ${iCall})`);
  process.exit(2);
}
/** Pre-swap bytes, DERIVED by exchanging the two positions. */
const preLines = armsLines.slice();
preLines[iStatus] = L_CALL;
preLines[iCall] = L_STATUS;
const armsPreSwap = preLines.join('\n');
if (armsPreSwap === armsSwapped) {
  console.error('REFUSING: the pre-swap reconstruction did not move the two lines');
  process.exit(2);
}

for (const [src, anchor, name, n] of [
  [routeSrc, ROUTE_ANCHOR, ROUTE, 1],
  [clientSrc, CLIENT_CURE, CLIENT, 1],
]) {
  if (count(src, anchor) !== n) {
    console.error(`REFUSING: anchor in ${name} occurs ${count(src, anchor)} times, not ${n}`);
    process.exit(2);
  }
}

let restored = false;
const restore = () => {
  if (restored) return;
  restored = true;
  for (const f of [ROUTE, CLIENT, ARMSF]) writeFileSync(ROOT + f, pristine[f]);
};
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(sig, () => {
    restore();
    process.exit(1);
  });
}
process.on('uncaughtException', (e) => {
  restore();
  console.error(e);
  process.exit(1);
});

/**
 * Each cell: which bytes each of the three files gets. `arms: 'pre'` is set B.
 * The route substitutions keep the surrounding block shape, so only the
 * condition moves.
 */
const CELLS = {
  U: { arms: 'post' },
  C2p: { arms: 'post', route: (s) => s.replace(ROUTE_ANCHOR, 'if (true) {') },
  C3p: {
    arms: 'post',
    route: (s) =>
      s.replace(ROUTE_ANCHOR, "if (getMessage(id)?.status === 'streaming') {"),
  },
  'C-B': {
    arms: 'post',
    client: (s) =>
      s.replace(CLIENT_CURE, '      if (!getMessage(assistantMessageId)) break;\n'),
  },
  C1: { arms: 'post', client: (s) => s.replace(CLIENT_CURE, '') },
  'C-C': {
    arms: 'post',
    route: (s) =>
      s.replace(ROUTE_ANCHOR, `// unit-574 C-C: comment-only control.\n  ${ROUTE_ANCHOR}`),
  },
  'F-C3p': {
    arms: 'pre',
    route: (s) =>
      s.replace(ROUTE_ANCHOR, "if (getMessage(id)?.status === 'streaming') {"),
  },
  'F-CB': {
    arms: 'pre',
    client: (s) =>
      s.replace(CLIENT_CURE, '      if (!getMessage(assistantMessageId)) break;\n'),
  },
};

const REGISTERED = {
  U: { red: [], first: null },
  C2p: { red: ['P10', 'P11'], first: 'call' },
  C3p: { red: ['P11'], first: 'call' },
  'C-B': { red: ['P11'], first: 'status' },
  C1: { red: ['P11'], first: 'call' },
  'C-C': { red: [], first: null },
  'F-C3p': { red: ['P11'], first: 'call' },
  'F-CB': { red: ['P11'], first: 'call' },
};

const results = {
  startedAt: now(),
  pristineSha: Object.fromEntries([ROUTE, CLIENT, ARMSF].map((f) => [f, sha(pristine[f])])),
  preSwapSha: sha(Buffer.from(armsPreSwap, 'utf8')),
  registered: REGISTERED,
  states: {},
};

/** Arm ids vitest reports as failing, read off the FAIL lines. */
const redArms = (out) => {
  const ids = new Set();
  for (const m of out.matchAll(/✕\s*(P\d+)/g)) ids.add(m[1]);
  for (const m of out.matchAll(/FAIL[^\n]*>\s*(P\d+)/g)) ids.add(m[1]);
  return [...ids].sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
};

/**
 * `P11`'s first printed failure, and which of the two tail lines it is. The
 * classification is keyed on the assertion's own text, not on the cell, so a
 * cell cannot be scored by what it was expected to do.
 */
const p11Failure = (out) => {
  const lines = out.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (!/P11/.test(lines[i])) continue;
    const win = lines.slice(i, i + 24).join('\n');
    const m =
      win.match(/the round was cancelled[^\n]*/) ||
      win.match(/expected '[^']*' to be '[^']*'[^\n]*/) ||
      win.match(/AssertionError:[^\n]*/);
    if (m) {
      const text = m[0].trim();
      const which = /the round was cancelled/.test(text)
        ? 'call'
        : /to be 'complete'/.test(text)
          ? 'status'
          : 'other';
      return { text, which };
    }
  }
  return null;
};

try {
  for (const [name, cell] of Object.entries(CELLS)) {
    writeFileSync(ROOT + ARMSF, cell.arms === 'pre' ? armsPreSwap : pristine[ARMSF]);
    writeFileSync(ROOT + ROUTE, cell.route ? cell.route(routeSrc) : pristine[ROUTE]);
    writeFileSync(ROOT + CLIENT, cell.client ? cell.client(clientSrc) : pristine[CLIENT]);

    const applied = {
      [ROUTE]: sha(readFileSync(ROOT + ROUTE)),
      [CLIENT]: sha(readFileSync(ROOT + CLIENT)),
      [ARMSF]: sha(readFileSync(ROOT + ARMSF)),
    };
    for (const [f, h] of Object.entries(applied)) {
      const moved = h !== sha(pristine[f]);
      const shouldMove =
        (f === ROUTE && !!cell.route) ||
        (f === CLIENT && !!cell.client) ||
        (f === ARMSF && cell.arms === 'pre');
      if (moved !== shouldMove) {
        throw new Error(`cell ${name}: ${f} moved=${moved} but shouldMove=${shouldMove}`);
      }
    }

    let out = '';
    let status = 0;
    try {
      out = execFileSync(
        'npx',
        ['vitest', 'run', ARMS_REL, '--reporter=verbose', '--no-color'],
        { cwd: ROOT + 'packages/server', encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
      );
    } catch (e) {
      out = `${e.stdout || ''}${e.stderr || ''}`;
      status = e.status ?? 1;
    }
    writeFileSync(`${OUT}matrix-${name}.out`, out);

    const red = redArms(out);
    const first = p11Failure(out);
    const reg = REGISTERED[name];
    results.states[name] = {
      appliedSha: applied,
      exit: status,
      red,
      p11First: first,
      redAsRegistered: JSON.stringify(red) === JSON.stringify(reg.red),
      firstAsRegistered: (first?.which ?? null) === reg.first,
    };
    console.log(
      `${name.padEnd(6)} exit=${status} red=[${red.join(',')}] ` +
        `p11=${first ? first.which : '-'} ` +
        `redOK=${results.states[name].redAsRegistered} ` +
        `firstOK=${results.states[name].firstAsRegistered}`,
    );
  }
} finally {
  restore();
  const after = Object.fromEntries([ROUTE, CLIENT, ARMSF].map((f) => [f, sha(readFileSync(ROOT + f))]));
  results.restoredSha = after;
  results.restoredIdentical = [ROUTE, CLIENT, ARMSF].every((f) => after[f] === sha(pristine[f]));
  results.gitDiffStat = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], {
    cwd: ROOT,
    encoding: 'utf8',
  });

  const s = results.states;
  const txt = (k) => s[k]?.p11First?.text ?? null;
  results.preSwapFused = txt('F-C3p') !== null && txt('F-C3p') === txt('F-CB');
  results.postSwapDiscriminates =
    txt('C3p') !== null && txt('C-B') !== null && txt('C3p') !== txt('C-B');
  results.allAsRegistered = Object.values(s).every((v) => v.redAsRegistered && v.firstAsRegistered);
  results.cellsAsRegistered = `${Object.values(s).filter((v) => v.redAsRegistered && v.firstAsRegistered).length}/${Object.keys(s).length}`;
  results.finishedAt = now();
  writeFileSync(`${OUT}matrix.json`, JSON.stringify(results, null, 2));
  console.log(
    `\npreSwapFused=${results.preSwapFused} postSwapDiscriminates=${results.postSwapDiscriminates} ` +
      `cells=${results.cellsAsRegistered} restored=${results.restoredIdentical}`,
  );
  console.log(`F-C3p: ${txt('F-C3p')}\nF-CB : ${txt('F-CB')}`);
  console.log(`C3p  : ${txt('C3p')}\nC-B  : ${txt('C-B')}`);
}
