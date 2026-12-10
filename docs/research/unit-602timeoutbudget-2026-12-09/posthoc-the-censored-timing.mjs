/**
 * unit-602timeoutbudget — POSTHOC. Committed WITH run 1's captures and BEFORE it runs.
 *
 * Run 1 came out 7 ok · 1 BAD · 1 NOT DRIVEN, and the BAD one is the leg every other figure
 * depends on: `P1` predicted the single child completes under 120 s and it **timed out at 120 s
 * itself**. So `t1 = 120.03 s` is the BUDGET, not a cost — a right-censored reading — and `P2`'s
 * green (`6·t1 = 720 s > 120 s`) is computed from it, as is `DERIVED_BUDGET`'s 1500 s.
 *
 * Three questions run 1 cannot answer about its own figures:
 *
 *   PH1  Is `t1` censored, by the run's own bytes rather than by my reading of them? And does the
 *        PREREG §4 decision rule, as written, condition on `P1` at all?
 *   PH2  Why does the Oct-25 capture show this same child exiting 0 under this same 120 s budget?
 *        Candidate: the subject's cost is proportional to a corpus that grows every fire.
 *   PH3  Does the round455 instrument's own timeout DETECTION survive what run 1 measured —
 *        `killed === false` on a child the timeout killed with SIGTERM?
 *
 * Reads committed bytes and git only. Drives no child. Same read-only git whitelist, exit 4.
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

const R449 = 'docs/research/round449-instruments';
const R455 = 'docs/research/round455-instruments';
const INSTRUMENT_REL = `${R455}/attribute-each-restamp-to-the-file-it-stamps.mjs`;
const CAPTURE_REL = `${R455}/drive1.attribution.out`;

const run1 = JSON.parse(readFileSync(join(HERE, 'captures', 'timeoutbudget.json'), 'utf8'));
const prereg = readFileSync(join(HERE, 'PREREG.md'), 'utf8');
const out = {};
const leg = (k, ok, detail) => { out[k] = { ok, detail }; console.log(`${k.padEnd(5)} ${ok ? 'ok ' : 'BAD'} ${JSON.stringify(detail)}`); };

// ── PH1 — the censoring, off run 1's own JSON, and whether §4 conditions on P1 ──────────────────
const t1ms = run1.P1.ms;
const budgetMs = 120_000;
const censored = run1.P1.timedOut === true && t1ms >= budgetMs && t1ms < budgetMs + 5_000;
// Does the registered decision rule mention P1 as a precondition? Slice §4 and look for it.
const s4 = prereg.slice(prereg.indexOf('## 4. The decision rule'), prereg.indexOf('## 5. What this unit'));
const s4MentionsP1 = /\bP1\b/.test(s4);
const s4Conditions = [...s4.matchAll(/\*\*IF ([^*]+)\*\*/g)].map((m) => m[1].trim());
leg('PH1', censored === true && s4MentionsP1 === false, {
  t1ms, budgetMs, overBudgetMs: +(t1ms - budgetMs).toFixed(2), signal: run1.P1.signal,
  censored,
  p2GreenComputedFromCensoredT1: run1.P2.ok === true,
  derivedBudgetFromCensoredT1: run1.DERIVED_BUDGET.seconds,
  s4Conditions, s4MentionsP1,
  verdict: censored && !s4MentionsP1
    ? 'RIGHT-CENSORED, and the registered rule keys only on 6*t1>120 with no clause about P1 being '
      + 'a valid timing -- so the rule as written would fire on a non-measurement. Edit REFUSED.'
    : 'see fields',
});

// ── PH2 — the corpus the subject walks, at the capture's rev and at HEAD ────────────────────────
const capRev = (git('show', `HEAD:${CAPTURE_REL}`).match(/^rev ([0-9a-f]+)/m) ?? [])[1] ?? null;
const countMjs = (rev) => git('ls-tree', '-r', '--name-only', '-z', rev, 'docs/')
  .split('\0').filter((f) => f.endsWith('.mjs')).length;
const countAll = (rev) => git('ls-tree', '-r', '--name-only', '-z', rev, 'docs/')
  .split('\0').filter((f) => f !== '').length;
let then = null, now = null, thenAll = null, nowAll = null, revResolved = false;
if (capRev) {
  try { git('cat-file', '-e', `${capRev}^{commit}`); revResolved = true; } catch { revResolved = false; }
}
if (revResolved) { then = countMjs(capRev); thenAll = countAll(capRev); }
now = countMjs('HEAD'); nowAll = countAll('HEAD');
// The subject's own population key, read off its source rather than assumed
const subjSrc = git('show', `HEAD:${R449}/resolve-the-variable-write-targets.mjs`);
const popKeyLine = subjSrc.split('\n').findIndex((l) => l.includes("ls-tree") && l.includes("docs/"));
leg('PH2', revResolved && then !== null && now > then, {
  captureStampedRev: capRev, revResolvedInThisTree: revResolved,
  mjsUnderDocs: { atCaptureRev: then, atHEAD: now, ratio: then ? +(now / then).toFixed(2) : null },
  allFilesUnderDocs: { atCaptureRev: thenAll, atHEAD: nowAll, ratio: thenAll ? +(nowAll / thenAll).toFixed(2) : null },
  subjectPopulationReadAt: popKeyLine >= 0 ? `line ${popKeyLine + 1}: ${subjSrc.split('\n')[popKeyLine].trim().slice(0, 110)}` : null,
  claim: 'the subject walks `docs/` at HEAD and issues per-file `git show`; a FIXED budget against a '
    + 'corpus that grows every fire is a budget that expires without anyone editing it',
});

// ── PH3 — the instrument's timeout detection, against what run 1 actually observed ──────────────
const instSrc = git('show', `HEAD:${INSTRUMENT_REL}`);
const detectLine = instSrc.split('\n').find((l) => l.includes('timedOut =') && l.includes('='));
const keysOnKilled = /\bkilled\b/.test(detectLine ?? '');
const keysOnSignal = /signal/.test(detectLine ?? '');
const keysOnEtimedout = /ETIMEDOUT/.test(detectLine ?? '');
// run 1 measured, on two separate timeout kills (C2 and P1): killed === false, signal === SIGTERM
const observed = { c2: { killed: run1.C2.killed, signal: run1.C2.signal }, p1: { killed: run1.P1.killed, signal: run1.P1.signal } };
const killedOnlyWouldBeBlind = observed.c2.killed === false && observed.p1.killed === false;
leg('PH3', (keysOnSignal || keysOnEtimedout) && killedOnlyWouldBeBlind, {
  detectLine: (detectLine ?? '').trim(),
  keysOnKilled, keysOnSignal, keysOnEtimedout,
  observed,
  verdict: 'the round455 instrument keys its TIMEOUT on `e.signal === SIGTERM || e.code === '
    + 'ETIMEDOUT`, NOT on `e.killed`, and run 1 measured `killed === false` on BOTH of its timeout '
    + 'kills -- so a reader keyed on `killed` alone would have reported both as completed runs. '
    + 'The instrument is sound on this axis and that is a check, not a repair.',
});

// ── PH4 — what the fire is entitled to say about record-drives.mjs itself ───────────────────────
leg('PH4', run1.P5.ok === null && run1.P1.ok === false, {
  p5: run1.P5,
  entitled: 'NOTHING new about record-drives.mjs\'s own cost. Its arithmetic floor is 6 * (a lower '
    + 'bound), i.e. itself only a lower bound, and the parent was never driven. The ONE thing this '
    + 'fire measured about it is P3: 6 of 6 DRIVES targets tracked at HEAD, so a completed run '
    + 'would write nothing anyway.',
  p3: { members: run1.P3.members, tracked: run1.P3.tracked },
});

const keys = Object.keys(out);
console.log(`SUMMARY ${keys.filter((k) => out[k].ok).length} ok · ${keys.filter((k) => !out[k].ok).length} BAD of ${keys.length}`);
writeFileSync(join(HERE, 'captures', 'posthoc.json'), `${JSON.stringify(out, null, 2)}\n`);
