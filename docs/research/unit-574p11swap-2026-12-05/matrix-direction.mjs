/**
 * unit-574 ADDENDUM — does splitting `P11`'s `h.call` into its two directions
 * make every red cell's printed failure true of the file that moved?
 *
 * Six cells of set A, same substitutions and same boot checks as `matrix.mjs`.
 * Registered red sets, registered first-failure classes and the three computed
 * booleans are in `PREREG-ADDENDUM.md` §1, committed before the arm was edited
 * and before this file existed.
 *
 * Set B is deliberately absent — PREREG-ADDENDUM §2 says why, and it is the
 * honest reason rather than a saving: with three tail statements, "the pre-swap
 * order" is no longer a positional exchange of the file that exists.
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

/** The three tail statements, in the order the arm must now carry them. */
const L_STATUS = "    expect(getMessage(ids[3])!.status).toBe('complete');";
const L_LOW =
  "    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBeGreaterThan(2);";
const L_HIGH = "      \"entity 3's deleted row got a turn — unit-572's skip did not fire\",";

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
const armsLines = pristine[ARMSF].toString('utf8').split('\n');
const occ = (needle) => armsLines.reduce((n, l) => (l === needle ? n + 1 : n), 0);

/** Positional check: all three present once, in the registered order. */
for (const [needle, label] of [
  [L_STATUS, 'status read'],
  [L_LOW, 'low-direction read'],
  [L_HIGH, 'high-direction message'],
]) {
  if (occ(needle) !== 1) {
    console.error(`REFUSING: the ${label} occurs ${occ(needle)} times as a whole line, not once`);
    process.exit(2);
  }
}
if (!(armsLines.indexOf(L_STATUS) < armsLines.indexOf(L_LOW) &&
      armsLines.indexOf(L_LOW) < armsLines.indexOf(L_HIGH))) {
  console.error('REFUSING: the three tail statements are not in the registered order');
  process.exit(2);
}

for (const [src, anchor, name] of [
  [routeSrc, ROUTE_ANCHOR, ROUTE],
  [clientSrc, CLIENT_CURE, CLIENT],
]) {
  if (count(src, anchor) !== 1) {
    console.error(`REFUSING: anchor in ${name} occurs ${count(src, anchor)} times, not once`);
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
process.on('uncaughtException', (e) => {
  restore();
  console.error(e);
  process.exit(1);
});

const CELLS = {
  U: {},
  C2p: { route: (s) => s.replace(ROUTE_ANCHOR, 'if (true) {') },
  C3p: {
    route: (s) => s.replace(ROUTE_ANCHOR, "if (getMessage(id)?.status === 'streaming') {"),
  },
  'C-B': {
    client: (s) => s.replace(CLIENT_CURE, '      if (!getMessage(assistantMessageId)) break;\n'),
  },
  C1: { client: (s) => s.replace(CLIENT_CURE, '') },
  'C-C': {
    route: (s) =>
      s.replace(ROUTE_ANCHOR, `// unit-574 C-C: comment-only control.\n  ${ROUTE_ANCHOR}`),
  },
};

/** PREREG-ADDENDUM §1. */
const REGISTERED = {
  U: { red: [], first: null },
  C2p: { red: ['P10', 'P11'], first: 'callLow' },
  C3p: { red: ['P11'], first: 'callLow' },
  'C-B': { red: ['P11'], first: 'status' },
  C1: { red: ['P11'], first: 'callHigh' },
  'C-C': { red: [], first: null },
};
/** `matrix.json`'s measured red sets, for the `redSetsUnmoved` check. */
const PRIOR_RED = JSON.parse(readFileSync(`${OUT}matrix.json`, 'utf8'));

const redArms = (out) => {
  const ids = new Set();
  for (const m of out.matchAll(/✕\s*(P\d+)/g)) ids.add(m[1]);
  for (const m of out.matchAll(/FAIL[^\n]*>\s*(P\d+)/g)) ids.add(m[1]);
  return [...ids].sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
};

/** Classified off the assertion's own text, never off the cell. */
const p11Failure = (out) => {
  const lines = out.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (!/P11/.test(lines[i])) continue;
    const win = lines.slice(i, i + 24).join('\n');
    const m =
      win.match(/the round was cancelled[^\n]*/) ||
      win.match(/entity 3's deleted row got a turn[^\n]*/) ||
      win.match(/expected '[^']*' to be '[^']*'[^\n]*/) ||
      win.match(/AssertionError:[^\n]*/);
    if (m) {
      const text = m[0].trim();
      const which = /the round was cancelled/.test(text)
        ? 'callLow'
        : /deleted row got a turn/.test(text)
          ? 'callHigh'
          : /to be 'complete'/.test(text)
            ? 'status'
            : 'other';
      return { text, which };
    }
  }
  return null;
};

const results = {
  startedAt: now(),
  pristineSha: Object.fromEntries([ROUTE, CLIENT, ARMSF].map((f) => [f, sha(pristine[f])])),
  registered: REGISTERED,
  states: {},
};

try {
  for (const [name, cell] of Object.entries(CELLS)) {
    writeFileSync(ROOT + ROUTE, cell.route ? cell.route(routeSrc) : pristine[ROUTE]);
    writeFileSync(ROOT + CLIENT, cell.client ? cell.client(clientSrc) : pristine[CLIENT]);
    for (const [f, should] of [[ROUTE, !!cell.route], [CLIENT, !!cell.client]]) {
      const moved = sha(readFileSync(ROOT + f)) !== sha(pristine[f]);
      if (moved !== should) throw new Error(`cell ${name}: ${f} moved=${moved} should=${should}`);
    }
    if (sha(readFileSync(ROOT + ARMSF)) !== sha(pristine[ARMSF])) {
      throw new Error(`cell ${name}: the arms file moved, and no cell here substitutes it`);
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
    writeFileSync(`${OUT}matrix-direction-${name}.out`, out);

    const red = redArms(out);
    const first = p11Failure(out);
    const reg = REGISTERED[name];
    const priorRed = PRIOR_RED.states[name]?.red ?? null;
    results.states[name] = {
      exit: status,
      red,
      p11First: first,
      priorRed,
      redAsRegistered: JSON.stringify(red) === JSON.stringify(reg.red),
      redUnmovedFromMatrixJson: JSON.stringify(red) === JSON.stringify(priorRed),
      firstAsRegistered: (first?.which ?? null) === reg.first,
    };
    const r = results.states[name];
    console.log(
      `${name.padEnd(5)} exit=${status} red=[${red.join(',')}] p11=${first ? first.which : '-'} ` +
        `redOK=${r.redAsRegistered} firstOK=${r.firstAsRegistered} unmoved=${r.redUnmovedFromMatrixJson}`,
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
  /** Each red cell's printed line must be true of the substitution that made it. */
  results.everyRedCellNamesItsOwnFile =
    /the round was cancelled/.test(txt('C2p') ?? '') &&
    /the round was cancelled/.test(txt('C3p') ?? '') &&
    /to be 'complete'/.test(txt('C-B') ?? '') &&
    /deleted row got a turn/.test(txt('C1') ?? '');
  const three = [txt('C3p'), txt('C-B'), txt('C1')];
  results.threeMechanismsDistinct =
    three.every((t) => t !== null) && new Set(three).size === 3;
  results.redSetsUnmoved = Object.values(s).every((v) => v.redUnmovedFromMatrixJson);
  results.allAsRegistered = Object.values(s).every((v) => v.redAsRegistered && v.firstAsRegistered);
  results.cellsAsRegistered = `${Object.values(s).filter((v) => v.redAsRegistered && v.firstAsRegistered).length}/${Object.keys(s).length}`;
  results.finishedAt = now();
  writeFileSync(`${OUT}matrix-direction.json`, JSON.stringify(results, null, 2));
  console.log(
    `\neveryRedCellNamesItsOwnFile=${results.everyRedCellNamesItsOwnFile} ` +
      `threeMechanismsDistinct=${results.threeMechanismsDistinct} ` +
      `redSetsUnmoved=${results.redSetsUnmoved} cells=${results.cellsAsRegistered} ` +
      `restored=${results.restoredIdentical}`,
  );
  for (const k of ['C3p', 'C-B', 'C1']) console.log(`${k.padEnd(5)}: ${txt(k)}`);
}
