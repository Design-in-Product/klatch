/**
 * unit-602timeoutbudget — is the published `TIMEOUT` row a BUDGET BELOW THE SUBJECT'S ARITHMETIC
 * COST, or a HANG?
 *
 * Committed BEFORE it runs. Predictions and the budget-edit decision rule are fixed in
 * `PREREG.md`, which was committed alone before this file existed.
 *
 * Driven here: one child of round449's `resolve-the-variable-write-targets.mjs`, timed; the
 * arithmetic floor `6·t1` for the no-argv `record-drives.mjs` loop; the tracked-ness of all six
 * `DRIVES` targets, SLICED out of `record-drives.mjs`'s own source rather than retyped; and whether
 * the one published capture of round455's attribution instrument grades the source as it stands.
 *
 * Refuses at exit 4 on a mutating git argv or on any working-tree entry appearing under either
 * instrument directory during the run. Creates no scratch tree. Does not run the round455
 * instrument, and does not run `record-drives.mjs` with argv.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const CAPS = join(HERE, 'captures');

const READ_ONLY_GIT = new Set(['rev-parse', 'ls-files', 'status', 'ls-tree', 'show', 'cat-file']);
const gitArgvs = [];
const git = (...a) => {
  gitArgvs.push(a);
  if (!READ_ONLY_GIT.has(a[0])) {
    console.error(`REFUSED: mutating git argv ${JSON.stringify(a)}`);
    process.exit(4);
  }
  return execFileSync('git', ['-C', REPO, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
};

const R449 = 'docs/research/round449-instruments';
const R455 = 'docs/research/round455-instruments';
const SUBJECT_REL = `${R449}/resolve-the-variable-write-targets.mjs`;
const RECORDER_REL = `${R449}/record-drives.mjs`;
const INSTRUMENT_REL = `${R455}/attribute-each-restamp-to-the-file-it-stamps.mjs`;
const CAPTURE_REL = `${R455}/drive1.attribution.out`;

const results = {};
const norm = (s) => s.replace(/\s+/g, ' ').trim();

// ── C4 half 1: the tree as it stands before any drive ───────────────────────────────────────────
const dirtyUnder = () => git('status', '--porcelain=v1').split('\n')
  .map((l) => l.slice(3)).filter((p) => p.startsWith(R449) || p.startsWith(R455));
const dirtyBefore = dirtyUnder();

// ── the timing harness. One function times every child in this unit, including the controls ─────
const timeChild = (args, env, budgetMs) => {
  const t0 = process.hrtime.bigint();
  let exit = 0, timedOut = false, signal = null, killed = false, out = '';
  try {
    out = execFileSync('node', args, {
      cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
      timeout: budgetMs, env: { ...process.env, ...env },
    });
  } catch (e) {
    exit = e.status ?? null;
    signal = e.signal ?? null;
    killed = e.killed === true;
    timedOut = killed || signal === 'SIGTERM';
    out = `${e.stdout ?? ''}`;
  }
  const ms = Number(process.hrtime.bigint() - t0) / 1e6;
  return { ms, exit, timedOut, signal, killed, bytes: out.length };
};

// ── C1 — the harness measures the child, not itself ─────────────────────────────────────────────
const c1 = timeChild(['-e', 'setTimeout(() => {}, 2000)'], {}, 30_000);
results.C1 = { ...c1, s: +(c1.ms / 1000).toFixed(2), ok: c1.exit === 0 && c1.ms >= 2000 && c1.ms <= 8000 };

// ── C2 — the timeout path is a real kill, not a return ──────────────────────────────────────────
const c2 = timeChild(['-e', 'setTimeout(() => {}, 30000)'], {}, 1_000);
results.C2 = { ...c2, s: +(c2.ms / 1000).toFixed(2), ok: c2.timedOut === true && c2.exit !== 0 && c2.ms < 10_000 };

// ── C3 — the tracked reader, with a known positive and a known negative ─────────────────────────
const isTracked = (rel) => {
  try { git('ls-files', '--error-unmatch', '--', rel); return true; } catch { return false; }
};
const KN_REL = `${R449}/this-path-is-not-in-the-index-${Date.now()}.out`;
results.C3 = {
  kpPath: RECORDER_REL, kp: isTracked(RECORDER_REL),
  knPath: KN_REL, kn: isTracked(KN_REL),
};
results.C3.ok = results.C3.kp === true && results.C3.kn === false;

// ── P3 — the six DRIVES targets, SLICED out of record-drives.mjs rather than retyped ────────────
const recSrc = git('show', `HEAD:${RECORDER_REL}`);
const dStart = recSrc.indexOf('const DRIVES =');
const dEnd = recSrc.indexOf('];', dStart);
const driveSlice = dStart >= 0 && dEnd > dStart ? recSrc.slice(dStart, dEnd + 2) : '';
const driveTargets = [...driveSlice.matchAll(/'([^']*\.out)'/g)].map((m) => m[1]);
const targetRows = driveTargets.map((f) => ({ file: f, tracked: isTracked(`${R449}/${f}`) }));
results.P3 = {
  sliceAnchorsFound: dStart >= 0 && dEnd > dStart,
  sliceBytes: driveSlice.length,
  members: driveTargets.length,
  tracked: targetRows.filter((r) => r.tracked).length,
  rows: targetRows,
  // the recorder's own timeout surface, re-read here rather than carried from the briefing grep
  timeoutTokensInRecorder: (recSrc.match(/timeout/g) ?? []).length,
};
results.P3.ok = results.P3.members === 6 && results.P3.tracked === 6
  && results.P3.timeoutTokensInRecorder === 0;

// ── P4 — does the one published capture grade the source as it stands? ──────────────────────────
const capSrc = git('show', `HEAD:${CAPTURE_REL}`);
const instSrc = git('show', `HEAD:${INSTRUMENT_REL}`);
const capA2Line = capSrc.split('\n').find((l) => l.startsWith('LEG A2 ')) ?? '';
const capA2Text = norm(capA2Line.replace(/^LEG A2 (RED|ok|REFUSED)\s*/, '')).slice(0, 120);
const iA2 = instSrc.indexOf("leg('A2',");
const instA2Window = iA2 >= 0 ? instSrc.slice(iA2, iA2 + 2500) : '';
const instA2Text = norm([...instA2Window.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1]).join(' ')).slice(0, 400);
const capturesPresent = readdirSync(join(REPO, R455)).filter((f) => f.endsWith('.out')).sort();
results.P4 = {
  capA2Found: capA2Line.length > 0,
  instA2Found: iA2 >= 0,
  capA2Text,
  instA2Head: instA2Text.slice(0, 160),
  instContainsCapA2: instA2Text.length > 0 && norm(instSrc).includes(capA2Text),
  capContainsInstA2Head: capA2Text.length > 0 && norm(capSrc).includes(instA2Text.slice(0, 120)),
  capturesPresent,
};
results.P4.ok = results.P4.capA2Found && results.P4.instA2Found
  && results.P4.instContainsCapA2 === false && results.P4.capContainsInstA2Head === false;

// ── P1 — one child, timed, under the published 120 s budget ─────────────────────────────────────
const p1 = timeChild([join(REPO, SUBJECT_REL)], {}, 120_000);
const t1s = p1.ms / 1000;
results.P1 = { ...p1, s: +t1s.toFixed(2), ok: p1.exit === 0 && p1.timedOut === false && t1s < 120 };

// ── P2 — the arithmetic floor for the no-argv parent loop ───────────────────────────────────────
const floorS = 6 * t1s;
results.P2 = {
  t1s: +t1s.toFixed(2), children: results.P3.members, floorS: +floorS.toFixed(2),
  publishedBudgetS: 120,
  ok: floorS > 120,
};

// ── P5 — driven only if the arithmetic fits inside what this fire can afford ────────────────────
const p5BudgetS = Math.min(600, Math.ceil(2 * floorS));
if (2 * floorS > 600) {
  results.P5 = { driven: false, reason: `2·6·t1 = ${(2 * floorS).toFixed(0)} s > 600 s cap registered in PREREG §2`, ok: null };
} else {
  const p5 = timeChild([join(REPO, RECORDER_REL)], {}, p5BudgetS * 1000);
  results.P5 = {
    driven: true, budgetS: p5BudgetS, ...p5, s: +(p5.ms / 1000).toFixed(2),
    ok: p5.exit === 0 && p5.timedOut === false,
  };
}

// ── C4 half 2: the tree after every drive ───────────────────────────────────────────────────────
const dirtyAfter = dirtyUnder();
results.C4 = { dirtyBefore, dirtyAfter, ok: dirtyAfter.length === 0 && dirtyBefore.length === 0 };

// ── the derived budget, printed but NOT applied by this program ─────────────────────────────────
results.DERIVED_BUDGET = results.P2.ok
  ? { rule: 'ceil(2·6·t1 / 60) · 60, floored at 180', seconds: Math.max(180, Math.ceil(2 * floorS / 60) * 60) }
  : { rule: 'PREREG §4: P2 refuted ⇒ NO EDIT', seconds: null };

results.GIT_ARGVS = { count: gitArgvs.length, subcommands: [...new Set(gitArgvs.map((a) => a[0]))].sort() };

const line = (k) => {
  const r = results[k];
  const v = r?.ok;
  return `${k.padEnd(4)} ${v === null ? 'NOT DRIVEN' : v ? 'ok  ' : 'BAD '} ${JSON.stringify({ ...r, rows: undefined, dirtyBefore: undefined, dirtyAfter: undefined })}`;
};
for (const k of ['C1', 'C2', 'C3', 'C4', 'P1', 'P2', 'P3', 'P4', 'P5']) console.log(line(k));
console.log(`DERIVED_BUDGET ${JSON.stringify(results.DERIVED_BUDGET)}`);
console.log(`GIT ${JSON.stringify(results.GIT_ARGVS)}`);
const keys = ['C1', 'C2', 'C3', 'C4', 'P1', 'P2', 'P3', 'P4', 'P5'];
const okN = keys.filter((k) => results[k].ok === true).length;
const badN = keys.filter((k) => results[k].ok === false).length;
const nd = keys.filter((k) => results[k].ok === null).length;
console.log(`SUMMARY ${okN} ok · ${badN} BAD · ${nd} NOT DRIVEN of ${keys.length}`);
try {
  const { writeFileSync } = await import('node:fs');
  writeFileSync(join(CAPS, 'timeoutbudget.json'), `${JSON.stringify(results, null, 2)}\n`);
} catch (e) { console.log(`capture write failed: ${e.message}`); }
if (!results.C4.ok) { console.error('REFUSED: working-tree entry under an instrument directory'); process.exit(4); }
