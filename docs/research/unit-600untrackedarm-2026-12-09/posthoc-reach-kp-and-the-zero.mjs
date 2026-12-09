/**
 * unit-600untrackedarm — POST-HOC, committed before it runs.
 *
 * Run 1 came back 10 of 10 HIT, which is the state in which a vacuous row is least likely to be
 * looked at. These legs are aimed at the weakest one. `P7` is a key that RETURNED 0, and a key
 * returning 0 needs a known positive before the 0 is a finding — run 1 has none. And the one
 * UNRESOLVED site in the census is the only site in the population that could ever produce an
 * untracked path, so "reach 0" rests on exactly the row whose target the resolver could not read.
 *
 * Run 1's captures are NOT reopened. Nothing here re-grades a prediction; the legs name causes and
 * bound what the 0 can carry.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = dirname(fileURLToPath(new URL(import.meta.url)));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const OUT = join(HERE, 'captures');
const run1 = JSON.parse(readFileSync(join(OUT, 'untrackedarm.json'), 'utf8'));

const legs = [];
const leg = (id, what, detail, ok) => { legs.push({ id, ok, what, detail }); return ok; };
const git = (args) => execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 });
const tracked = (p) => { try { git(['ls-files', '--error-unmatch', p]); return true; } catch { return false; } };

const OWN_DIR = 'docs/research/round455-instruments/';
// ── PH1 — the KNOWN POSITIVE run 1 did not have for the reach filter ─────────────────────────────
// The filter is re-stated here as the same predicate run 1 used, applied to planted rows. If it
// cannot select a planted reachable site, run 1's `reach 0` graded nothing at all.
const reachFilter = (s) => s.resolved && s.inBound && !s.inOwnDir && s.tracked === false;
const planted = [
  { name: 'KP-reachable', row: { resolved: true, inBound: true, inOwnDir: false, tracked: false }, want: true },
  { name: 'KN-tracked', row: { resolved: true, inBound: true, inOwnDir: false, tracked: true }, want: false },
  { name: 'KN-own-dir', row: { resolved: true, inBound: true, inOwnDir: true, tracked: false }, want: false },
  { name: 'KN-out-of-bound', row: { resolved: true, inBound: false, inOwnDir: false, tracked: false }, want: false },
  { name: 'KN-unresolved', row: { resolved: false, inBound: false, inOwnDir: false, tracked: null }, want: false },
];
const plantedGot = planted.map((p) => ({ name: p.name, want: p.want, got: reachFilter(p.row) }));
leg('PH1', 'the reach filter is a KNOWN POSITIVE for selecting a reachable site and a known negative '
  + 'for each of the four ways a site is excluded. Without this row run 1\'s `reach 0` is '
  + 'indistinguishable from a filter that can select nothing',
  JSON.stringify(plantedGot), plantedGot.every((p) => p.got === p.want));

// ── PH2 — the UNRESOLVED site, and what actually holds the zero up ───────────────────────────────
// `record-drives.mjs:61` writes `writeRecording(join(HERE, file))` where `file` comes from its own
// `DRIVES` list. The target is argv/list-dependent, which is why run 1 reported it UNRESOLVED and
// did NOT fold it into the 0. Resolved here by slicing the DRIVES list literal.
const RD = 'docs/research/round449-instruments/record-drives.mjs';
const rdText = readFileSync(join(REPO, RD), 'utf8');
const dStart = rdText.indexOf('const DRIVES = process.argv.slice(2).length > 0 ? null : [');
const dBlock = dStart < 0 ? '' : rdText.slice(dStart, rdText.indexOf('\n];', dStart));
const driveNames = [...dBlock.matchAll(/\['([^']+)'/g)].map((x) => x[1]);
const driveTargets = driveNames.map((n) => ({ target: `${dirname(RD)}/${n}`, tracked: tracked(`${dirname(RD)}/${n}`) }));
const allTracked = driveTargets.length > 0 && driveTargets.every((d) => d.tracked);
leg('PH2', 'the one UNRESOLVED site resolves, when its own DRIVES list is sliced, to targets that '
  + 'are ALL TRACKED at HEAD — and `writeRecording` REFUSES a tracked target, so this site writes '
  + 'nothing. That is what holds `reach 0` up, and it is a PROPERTY OF TODAY\'S TREE, not a guard: '
  + 'a drive name added to that list before its recording is committed makes the site produce an '
  + 'untracked path and the arm reachable',
  `DRIVES members ${driveNames.length} · tracked ${driveTargets.filter((d) => d.tracked).length} of `
  + `${driveTargets.length} · ${JSON.stringify(driveTargets)}`, allTracked);

// `writeRecording`'s refusal read off its own source rather than asserted from memory.
const vText = readFileSync(join(REPO, 'docs/research/lib/verdict.mjs'), 'utf8');
const refusesTracked = /if \(!allowTracked && isTracked\(abs, repo\)\) \{\s*throw new TrackedTargetError/.test(vText);
leg('PH2b', 'the refusal PH2 rests on is read off `verdict.mjs`\'s own source, not recalled: '
  + '`writeRecording` throws `TrackedTargetError` when the target is tracked and `allowTracked` is '
  + 'false, so every target it SUCCEEDS on is untracked by construction',
  `guard present in source: ${refusesTracked}`, refusesTracked);

// ── PH3 — why the arm stayed unreached HISTORICALLY, read off round455's own recording ───────────
const r455rec = readFileSync(join(REPO, `${OWN_DIR}drive1.attribution.out`), 'utf8');
const rowOf = (needle) => r455rec.split('\n').find((l) => l.includes(needle) && /^(SUBJECT|CONTROL-his)/.test(l)) ?? null;
const rdRow = rowOf('record-drives.mjs');
const pcRow = rowOf('postcommit-rediff.mjs');
const rdTimedOut = rdRow !== null && /TIMEOUT/.test(rdRow);
leg('PH3', 'the historical zero has TWO causes and neither is "no subject can produce an untracked '
  + 'path": the one site that could is `record-drives.mjs`, whose published row TIMED OUT at its '
  + '120s budget and stamped 0, and the other `writeRecording` site writes a target that is '
  + 'tracked, so it lands in the TRACKED arm. A BUDGET IS NOT A GUARD',
  `record-drives row: ${JSON.stringify(rdRow)} · postcommit-rediff row: ${JSON.stringify(pcRow)}`,
  rdTimedOut && pcRow !== null);

// ── PH4 — the token census's blindness, as a number rather than a caveat ─────────────────────────
const gaps = [];
for (const f of run1.population) {
  const raw = readFileSync(join(REPO, f), 'utf8');
  const blind = stripSource(raw, true);
  let rawN = 0;
  let blindN = 0;
  for (const t of run1.tokens) {
    rawN += raw.split(t).length - 1;
    blindN += blind.split(t).length - 1;
  }
  gaps.push({ file: f.split('/').slice(-1)[0], raw: rawN, live: blindN, hidden: rawN - blindN });
}
const totalRaw = gaps.reduce((n, g) => n + g.raw, 0);
const totalLive = gaps.reduce((n, g) => n + g.live, 0);
leg('PH4', 'the census\'s own blinding is NON-VACUOUS and its size is published: raw token hits vs '
  + 'hits surviving `stripSource`. A population in which blinding removed nothing would mean the '
  + 'census had no comment/string exposure to remove, and the 4 live sites would be unexplained',
  `raw ${totalRaw} · live ${totalLive} · hidden by blinding ${totalRaw - totalLive} · ${JSON.stringify(gaps)}`,
  totalLive === run1.sites.length && totalRaw > totalLive);

// ── PH5 — the spellings the census cannot see at all, named rather than implied ──────────────────
const SHELL_WRITE = /execFileSync\(\s*'(sh|bash|zsh)'|>\s*['"`]?\$\{/;
const shellWriters = run1.population.filter((f) => SHELL_WRITE.test(stripSource(readFileSync(join(REPO, f), 'utf8'), true)));
leg('PH5', 'DECLARED BLINDNESS, measured rather than asserted: a write performed by a child process '
  + '(a shell redirect, or a subject that itself writes) carries none of the census tokens in the '
  + 'parent\'s source. This leg counts population members that spawn a shell at all, which bounds '
  + 'that exposure from above for this population',
  `members spawning a shell: ${shellWriters.length} ${JSON.stringify(shellWriters.map((f) => f.split('/').slice(-1)[0]))}`,
  true);

const out = {
  unit: 'unit-600untrackedarm-2026-12-09', kind: 'posthoc', ranAt: new Date().toISOString(),
  planted: plantedGot, driveNames, driveTargets, allTracked, refusesTracked,
  rdRow, pcRow, gaps, totalRaw, totalLive, shellWriters, legs,
};
writeFileSync(join(OUT, 'posthoc.json'), `${JSON.stringify(out, null, 2)}\n`);
const lines = [];
const say = (s) => { lines.push(s); console.log(s); };
for (const l of legs) say(`${l.ok ? 'ok ' : 'RED'} ${l.id}  ${l.detail}`);
say(`SUMMARY ${legs.filter((l) => l.ok).length} of ${legs.length} ok`);
writeFileSync(join(OUT, 'posthoc.out'), `${lines.join('\n')}\n`);
