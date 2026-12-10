/**
 * unit-602timeoutbudget — POSTHOC 2. Committed WITH posthoc 1's captures and BEFORE it runs.
 *
 * Posthoc 1's `PH3` went BAD and the cause is MY OWN READER, not the subject: the finder took the
 * first line containing `timedOut =`, which is the DECLARATION `let timedOut = false;` at `:253`,
 * not the assignment at `:262`. The leg's `verdict` string then asserted, in prose I typed, a fact
 * about the instrument's timeout key that the leg had not read — the exact shape of *slicing the
 * inputs and re-typing the verdict*. Posthoc 1's captures are committed and are NOT reopened; this
 * file is the correction, graded separately.
 *
 *   PH5  The instrument's timeout key, read off the ASSIGNMENT and derived from its own operands
 *        rather than asserted, against the `killed === false` run 1 measured on both of its kills.
 *   PH6  The OTHER budget in the same array: `SUBJECT` rows get 200 s. Is 200 s above or below the
 *        lower bound this fire established for a single round449 child?
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const READ_ONLY_GIT = new Set(['rev-parse', 'ls-files', 'status', 'ls-tree', 'show', 'cat-file']);
const git = (...a) => {
  if (!READ_ONLY_GIT.has(a[0])) { console.error(`REFUSED: mutating git argv ${JSON.stringify(a)}`); process.exit(4); }
  return execFileSync('git', ['-C', REPO, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
};
const INSTRUMENT_REL = 'docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs';
const run1 = JSON.parse(readFileSync(join(HERE, 'captures', 'timeoutbudget.json'), 'utf8'));
const out = {};
const leg = (k, ok, d) => { out[k] = { ok, detail: d }; console.log(`${k.padEnd(5)} ${ok ? 'ok ' : 'BAD'} ${JSON.stringify(d)}`); };

const src = git('show', `HEAD:${INSTRUMENT_REL}`);
const lines = src.split('\n');

// ── PH5 — the ASSIGNMENT, not the declaration: `timedOut =` with something other than a literal ─
const assignIdx = lines.findIndex((l) => /timedOut\s*=/.test(l) && !/^\s*let\s/.test(l));
const assign = assignIdx >= 0 ? lines[assignIdx].trim() : null;
const declIdx = lines.findIndex((l) => /^\s*let\s+timedOut\s*=/.test(l));
// operands derived from the assignment's own right-hand side, not named by me
const rhs = assign ? assign.slice(assign.indexOf('=') + 1).replace(/;$/, '').trim() : '';
const operands = [...rhs.matchAll(/e\.([A-Za-z]+)/g)].map((m) => m[1]);
const obs = { c2: { killed: run1.C2.killed, signal: run1.C2.signal }, p1: { killed: run1.P1.killed, signal: run1.P1.signal } };
const killedOnlyBlind = obs.c2.killed === false && obs.p1.killed === false;
leg('PH5', assign !== null && operands.length > 0 && !operands.includes('killed') && killedOnlyBlind, {
  declarationAt: declIdx >= 0 ? declIdx + 1 : null,
  assignmentAt: assignIdx >= 0 ? assignIdx + 1 : null,
  assignment: assign, rhs, operandsReadOffRhs: [...new Set(operands)],
  observedOnBothKills: obs, killedOnlyWouldBeBlind: killedOnlyBlind,
  reading: 'DERIVED, not typed: the operands above are extracted from the assignment\'s own RHS. '
    + 'If `killed` is absent from them and run 1 measured killed===false on both kills, the '
    + 'instrument is sound on this axis and a `killed`-keyed reader would not be.',
});

// ── PH6 — the other budget in the same array, against this fire's lower bound ───────────────────
const budgetLines = lines.map((l, i) => ({ i: i + 1, l })).filter((r) => /budget:\s*\d/.test(r.l));
const budgets = budgetLines.map((r) => ({
  line: r.i,
  role: (r.l.match(/role:\s*'([^']+)'/) ?? [])[1] ?? null,
  seconds: Number((r.l.match(/budget:\s*([\d_]+)/) ?? [])[1].replace(/_/g, '')) / 1000,
}));
const lowerBoundS = run1.P1.ms / 1000;
leg('PH6', budgets.length >= 2 && budgets.every((b) => b.role !== null), {
  budgets, singleChildLowerBoundS: +lowerBoundS.toFixed(2),
  belowTheLowerBound: budgets.filter((b) => b.seconds < lowerBoundS).map((b) => `${b.role}@${b.seconds}s`),
  aboveButUnmeasured: budgets.filter((b) => b.seconds >= lowerBoundS).map((b) => `${b.role}@${b.seconds}s`),
  note: 'A budget ABOVE the lower bound is not thereby adequate — the lower bound is censored, so '
    + 'nothing here says 200 s is enough for a SUBJECT row. Both budgets are UNMEASURED against '
    + 'today\'s corpus; one of them is now provably too small and the other is simply unknown.',
});

const ks = Object.keys(out);
console.log(`SUMMARY ${ks.filter((k) => out[k].ok).length} ok · ${ks.filter((k) => !out[k].ok).length} BAD of ${ks.length}`);
writeFileSync(join(HERE, 'captures', 'posthoc2.json'), `${JSON.stringify(out, null, 2)}\n`);
