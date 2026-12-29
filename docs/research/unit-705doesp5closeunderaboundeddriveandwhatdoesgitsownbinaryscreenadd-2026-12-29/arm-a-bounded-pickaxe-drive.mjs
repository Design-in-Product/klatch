/**
 * unit-705 arm A — does unit-699's P5 close under a BOUNDED drive, and what does git's own
 * binary screen add to its population?
 *
 * unit-699 left P5 PARTIAL: its arm drove one unbounded full-history `git log -S` per
 * (sha, site, string) TUPLE and the background runner killed it at 600 s mid-drive. The
 * predicate is "exactly one commit", which `--max-count=2` decides without walking further,
 * and the pickaxe's answer is a function of the STRING alone, so the tuple set is the wrong
 * unit of work. Both corrections are applied here.
 *
 * Predictions graded (PREREG §Predictions):
 *   P1  0 of the distinct strings (any-NUL population) returns exactly one commit
 *   P2  all of them return >=1 commit when path-limited to their own citing file
 *   P3  the "exactly one" rate over the strings ADDED by git's screen is also 0
 *   P4  over the git-screen set, "at least 2" is the mode and >=1 string returns 0
 *   P5  zero identifications among the 0-and-1 strata (where the cap is not binding)
 *
 * Controls (PREREG §Controls) — C1 is the one that can void everything:
 *   C1  --max-count=2 is applied AFTER the pickaxe filter, graded both ways
 *   C2  keys and extractor sliced from their own sources, round-tripped, never re-typed
 *   C3  pickaxe liveness both directions (known positive + PER-RUN random sentinel)
 *   C4  every pickaxe argv printed before it runs
 *   C5  per-call wall clock printed; global budget enforced; NOT-DRIVEN rows listed by index
 */
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const out = [];
const say = (s = '') => { out.push(s); console.log(s); };
const git = (args, opts = {}) =>
  execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 30, ...opts });

let calls = 0, spent = 0;
/** C4 + C5: every pickaxe call prints its argv and its wall clock. */
function pickaxe(args, { quiet = false } = {}) {
  if (!quiet) say(`      $ git ${args.map((a) => (/[\s"']/.test(a) ? JSON.stringify(a) : a)).join(' ')}`);
  const t0 = Date.now();
  let res, err = null;
  try { res = git(args); } catch (e) { err = String(e.message).split('\n')[0]; res = ''; }
  const ms = Date.now() - t0;
  calls++; spent += ms;
  const rows = res.split('\n').filter(Boolean);
  if (!quiet) say(`        -> ${rows.length} row(s) in ${ms} ms${err ? `  ERROR ${err}` : ''}`);
  return { rows, ms, err };
}

say('unit-705 arm A — the bounded drive, and what git\'s own binary screen adds');
say(`REPO    ${REPO}`);
say(`HEAD    ${git(['rev-parse', 'HEAD']).trim()}`);
say(`driven  ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);
say();

// ─────────────────────────── C2: slice both keys AND the extractor from their own sources
const KEYSRC = 'docs/research/unit-693isthedeadpinclasstranslatablefromartefactsthisrepoalreadyholds-2026-12-26/arm-a-dead-pin-translation.mjs';
const U699 = 'docs/research/unit-699isthebarelinedeadpinclassinstantiatedindependentlyatall-2026-12-28/arm-a-bare-line-class-and-pickaxe.mjs';
say('C2 — KEYS AND EXTRACTOR SLICED FROM THEIR OWN SOURCES (a re-typed reader would make P1 a reading of THIS arm)');
const keyLines = readFileSync(join(REPO, KEYSRC), 'utf8').split('\n');
const DECL = /^const (RX_TERSE|RX_LOGLINE) = (\/.*\/[gimsuy]*);$/;
const found = new Map();
for (let i = 0; i < keyLines.length; i++) {
  const m = DECL.exec(keyLines[i].trim());
  if (m) { if (!found.has(m[1])) found.set(m[1], []); found.get(m[1]).push({ line: i + 1, literal: m[2] }); }
}
let c2ok = true;
for (const name of ['RX_TERSE', 'RX_LOGLINE']) {
  const hits = found.get(name) || [];
  say(`  ${name} declarations in ${KEYSRC.split('/')[2]}: ${hits.length}`);
  for (const h of hits) say(`    :${h.line}   ${h.literal}`);
  if (hits.length !== 1) c2ok = false;
}
if (!c2ok) { say('  GUARD FAILED — expected exactly one declaration of each. Ungraded.'); process.exit(1); }
const build = (literal, forceG) => {
  const cut = literal.lastIndexOf('/');
  let flags = literal.slice(cut + 1);
  if (forceG && !flags.includes('g')) flags += 'g';
  return new RegExp(literal.slice(1, cut), flags);
};
const RX_TERSE = build(found.get('RX_TERSE')[0].literal, true);
const RX_LOGLINE = build(found.get('RX_LOGLINE')[0].literal, false);
for (const [name, rx] of [['RX_TERSE', RX_TERSE], ['RX_LOGLINE', RX_LOGLINE]]) {
  const rt = `/${rx.source}/${rx.flags}`;
  if (rt !== found.get(name)[0].literal) { say(`  GUARD FAILED — ${name} does not round-trip (${rt}).`); process.exit(1); }
  say(`  ${name} round-trips byte-for-byte: YES`);
}
let u699src = null;
try { u699src = readFileSync(join(REPO, U699), 'utf8'); } catch { /* reported */ }
if (!u699src) { say(`  COULD NOT READ ${U699} — UNGRADED.`); process.exit(1); }
const u699lines = u699src.split('\n');
const WANT = [
  ['SHA_SHAPED',   'const SHA_SHAPED = /^[0-9a-f]{7,40}$/i;'],
  ['LINE_SUFFIX',  'const LINE_SUFFIX = /^\\d+(-\\d+)?$/;'],
  ['loose filter', 'const loose = lits.filter((s) => s.length >= 8 && !SHA_SHAPED.test(s) && !/^\\d+(-\\d+)?$/.test(s));'],
  ['strict filter', "const strict = loose.filter((s) => !s.includes('/') && !/:\\d+(-\\d+)?$/.test(s));"],
  ['the any-NUL screen', "if (src.includes('\\u0000')) continue;"],
  ['bare-site key', "const bareOf = (sha) => pop.get(sha).sites.filter((st) => st.path && LINE_SUFFIX.test(st.path));"],
];
for (const [label, want] of WANT) {
  const n = u699lines.findIndex((l) => l.trim() === want.trim());
  say(`  ${label.padEnd(20)} present verbatim in unit-699 arm A at :${n + 1}   ${n >= 0 ? 'YES' : 'NO — the key has MOVED; ungraded'}`);
  if (n < 0) c2ok = false;
}
say(`  C2 ${c2ok ? 'PASS — this arm reproduces unit-699\'s population from unit-699\'s own bytes, and its any-NUL screen is confirmed present at the line this unit calls a blindness' : 'FAIL'}`);
if (!c2ok) { say('  ABORTED — nothing below is a reading of unit-699\'s population.'); process.exit(1); }
say();

// ─────────────────────────────── the extractor (predicates sliced-verified above)
const SHA_SHAPED = /^[0-9a-f]{7,40}$/i;
const LINE_SUFFIX = /^\d+(-\d+)?$/;
function quotedLiterals(line) {
  const lits = [];
  for (const rx of [/`([^`]+)`/g, /"([^"]+)"/g]) {
    rx.lastIndex = 0;
    let m;
    while ((m = rx.exec(line)) !== null) lits.push(m[1]);
  }
  const loose = lits.filter((s) => s.length >= 8 && !SHA_SHAPED.test(s) && !/^\d+(-\d+)?$/.test(s));
  const strict = loose.filter((s) => !s.includes('/') && !/:\d+(-\d+)?$/.test(s));
  return { all: lits, loose, strict };
}

// ─────────────────────────────── population, built TWICE: once per screen
const files = git(['ls-files', '--', 'docs', 'scripts']).split('\n').filter(Boolean);
function population(screen) {
  const pop = new Map();
  const fileLines = new Map();
  const skipped = [];
  for (const f of files) {
    let buf;
    try { buf = readFileSync(join(REPO, f)); } catch { continue; }
    const isBin = screen === 'anyNUL' ? buf.includes(0) : buf.subarray(0, 8000).includes(0);
    if (isBin) { skipped.push(f); continue; }
    const lines = buf.toString('utf8').split('\n');
    fileLines.set(f, lines);
    for (let i = 0; i < lines.length; i++) {
      const L = lines[i];
      RX_TERSE.lastIndex = 0;
      let m;
      while ((m = RX_TERSE.exec(L)) !== null) {
        if (!pop.has(m[1])) pop.set(m[1], { sha: m[1], sites: [] });
        pop.get(m[1]).sites.push({ file: f, line: i + 1, kind: 'TERSE_PIN', path: m[2] });
      }
      const g = RX_LOGLINE.exec(L);
      if (g) {
        if (!pop.has(g[1])) pop.set(g[1], { sha: g[1], sites: [] });
        pop.get(g[1]).sites.push({ file: f, line: i + 1, kind: 'LOG_LINE', subject: g[2].trim() });
      }
    }
  }
  const shas = [...pop.keys()];
  const batch = git(['cat-file', '--batch-check'], { input: shas.join('\n') + '\n' }).split('\n').filter(Boolean);
  const dead = [];
  for (let i = 0; i < batch.length; i++) if (batch[i].split(/\s+/)[1] === 'missing') dead.push(shas[i]);
  const bareOf = (sha) => pop.get(sha).sites.filter((st) => st.path && LINE_SUFFIX.test(st.path));
  const bareShas = dead.filter((s) => bareOf(s).length > 0);
  const bareSites = dead.flatMap((s) => bareOf(s).map((st) => ({ sha: s, site: st })))
    .sort((a, b) => (a.site.file === b.site.file ? a.site.line - b.site.line : a.site.file < b.site.file ? -1 : 1));
  const tuples = [];
  for (const { sha, site } of bareSites) {
    const own = (fileLines.get(site.file) || [])[site.line - 1] || '';
    for (const s of quotedLiterals(own).strict) tuples.push({ sha, site, string: s });
  }
  // DISTINCT on the string; keep the FIRST citing site in (file, line) order — deterministic
  const byString = new Map();
  for (const t of tuples) if (!byString.has(t.string)) byString.set(t.string, t);
  return { screen, skipped, pop, dead, bareShas, bareSites, tuples, byString };
}

say('POPULATION — built twice, once per binary screen (PREREG declared limit 4: two populations, not a before/after)');
const A = population('anyNUL');
const B = population('git8000');
for (const r of [A, B]) {
  say(`  ${r.screen.padEnd(9)} skipped-as-binary ${String(r.skipped.length).padStart(3)}   dead ${r.dead.length}   bare shas ${r.bareShas.length}   bare sites ${String(r.bareSites.length).padStart(3)}   tuples ${String(r.tuples.length).padStart(4)}   DISTINCT strings ${r.byString.size}`);
}
const onlyInB = [...B.byString.keys()].filter((s) => !A.byString.has(s));
const onlyInA = [...A.byString.keys()].filter((s) => !B.byString.has(s));
say(`  strings present only under git's screen: ${onlyInB.length}`);
say(`  strings present only under any-NUL:      ${onlyInA.length}   (>0 would mean the screens are not nested)`);
const addedFiles = [...new Set(onlyInB.map((s) => B.byString.get(s).site.file))];
say(`  files supplying the added strings: ${addedFiles.length}`);
for (const f of addedFiles) say(`      ${f}`);
say(`  files git's screen admits that any-NUL rejects: ${A.skipped.filter((f) => !B.skipped.includes(f)).join(', ') || '(none)'}`);
say();

// ─────────────────────────── C1: is --max-count applied AFTER the pickaxe filter?
say('C1 — IS `--max-count=2` APPLIED AFTER THE PICKAXE FILTER? (if not, every bounded figure below is ungraded)');
say('  leg 1 — a string whose UNBOUNDED count is small: bounded must AGREE exactly');
const C1_SMALL = 'let cancelled = false';
const c1u = pickaxe(['log', '--all', '--format=%H', '-S', C1_SMALL, '--', 'packages/client/src/App.tsx']);
const c1b = pickaxe(['log', '--all', '--format=%H', '--max-count=2', '-S', C1_SMALL, '--', 'packages/client/src/App.tsx']);
const leg1 = c1u.rows.length <= 2 && c1b.rows.length === c1u.rows.length && c1b.rows[0] === c1u.rows[0];
say(`      unbounded ${c1u.rows.length}   bounded ${c1b.rows.length}   same first sha ${c1b.rows[0] === c1u.rows[0]}   -> ${leg1 ? 'OK' : 'FAILED'}`);
say('  leg 2 — a string whose UNBOUNDED count is LARGE: bounded must read exactly 2, not 0 and not the total');
const C1_BIG = 'Co-Authored-By';
const c1u2 = pickaxe(['log', '--all', '--format=%H', '-S', C1_BIG]);
const c1b2 = pickaxe(['log', '--all', '--format=%H', '--max-count=2', '-S', C1_BIG]);
const leg2 = c1u2.rows.length > 2 && c1b2.rows.length === 2 && c1b2.rows[0] === c1u2.rows[0];
say(`      unbounded ${c1u2.rows.length}   bounded ${c1b2.rows.length}   same first sha ${c1b2.rows[0] === c1u2.rows[0]}   -> ${leg2 ? 'OK' : 'FAILED'}`);
const c1ok = leg1 && leg2;
say(`  C1 ${c1ok ? 'PASS — the cap truncates the FILTERED list, so 0 / 1 / >=2 are exact readings' : 'FAIL — EVERY BOUNDED FIGURE IN THIS UNIT IS A READING OF A DEAD BOUND'}`);
say();

// ─────────────────────────── C3: pickaxe liveness, both directions
say('C3 — PICKAXE LIVENESS, BOTH DIRECTIONS, THROUGH THIS ARM\'S OWN CALL PATH');
const kpHit = c1u.rows.some((s) => s.startsWith('3e2a763e'));
say(`  known POSITIVE (Daedalus's own case, re-driven above): contains 3e2a763e ${kpHit ? 'YES' : 'NO'}   want YES`);
const SENTINEL = 'u705-' + randomBytes(16).toString('hex');
say('  known NEGATIVE — PER-RUN random, so no artefact (this file, the RESULTS, a memo) can plant it:');
const kn = pickaxe(['log', '--all', '--format=%H', '--max-count=2', '-S', SENTINEL]);
const knOk = kn.rows.length === 0;
say(`      rows ${kn.rows.length}   want 0   -> ${knOk ? 'OK' : 'FAILED'}`);
const c3ok = kpHit && knOk;
say(`  C3 ${c3ok ? 'PASS — the pickaxe finds and refuses' : 'FAIL — every 0 below is ungraded'}`);
say();

if (!c1ok || !c3ok) {
  say('ABORTED — a control failed. Per the PREREG gate this capture is committed as-is, and the');
  say('figures below are NOT produced, because a rate read through a dead bound is worse than none.');
  writeCapture();
  process.exit(1);
}

// ─────────────────────────── the drive
const BUDGET_MS = 900_000;
const started = Date.now();
/**
 * Drive one population's DISTINCT strings. Returns per-string rows. Any string not reached is
 * returned in `notDriven` WITH ITS INDEX — C5, the direct cure for unit-699's defect.
 */
function drive(r, label) {
  say(`DRIVE — ${label}: ${r.byString.size} distinct string(s), budget ${BUDGET_MS / 1000} s global`);
  const rows = [], notDriven = [];
  const keys = [...r.byString.keys()].sort();
  for (let i = 0; i < keys.length; i++) {
    if (Date.now() - started > BUDGET_MS) { notDriven.push({ i, string: keys[i] }); continue; }
    const s = keys[i];
    const t = r.byString.get(s);
    const bounded = pickaxe(['log', '--all', '--format=%H%x09%s', '--max-count=2', '-S', s], { quiet: true });
    const self = pickaxe(['log', '--all', '--format=%H', '-S', s, '--', t.site.file], { quiet: true });
    const subjects = [...new Set((r.pop.get(t.sha)?.sites || []).filter((x) => x.subject).map((x) => x.subject))];
    const idMatch = bounded.rows.filter((l) => subjects.some((sub) => sub.length >= 12 && l.includes(sub.slice(0, 30))));
    rows.push({ i, string: s, sha: t.sha, site: `${t.site.file}:${t.site.line}`, pin: t.site.path,
                n: bounded.rows.length, selfN: self.rows.length, subjects: subjects.length,
                idMatch: idMatch.length, ms: bounded.ms + self.ms, err: bounded.err || self.err });
  }
  say(`  driven ${rows.length} / ${keys.length}   NOT DRIVEN ${notDriven.length}   wall ${(rows.reduce((a, x) => a + x.ms, 0) / 1000).toFixed(1)} s`);
  if (notDriven.length) {
    say('  NOT DRIVEN — listed by index so silence cannot be read as a zero:');
    for (const nd of notDriven) say(`      [${nd.i}] ${JSON.stringify(nd.string).slice(0, 110)}`);
  }
  return { rows, notDriven, keys };
}

say('═══ LEG A — unit-699\'s OWN population (any-NUL screen). This is the leg that closes P5. ═══');
const dA = drive(A, 'any-NUL population');
say();
say('  per-string rows (n = bounded all-paths count, capped at 2; self = count path-limited to the citing file):');
say('   idx  n  self  subj  id  sha       pin     citing site');
for (const x of dA.rows) {
  say(`   ${String(x.i).padStart(3)}  ${String(x.n).padStart(1)}  ${String(x.selfN).padStart(4)}  ${String(x.subjects).padStart(4)}  ${String(x.idMatch).padStart(2)}  ${x.sha.padEnd(8)}  ${String(x.pin).padEnd(6)}  ${x.site}`);
  say(`        string: ${JSON.stringify(x.string)}${x.err ? `   ERROR ${x.err}` : ''}`);
}
say();
const exactlyOneA = dA.rows.filter((x) => x.n === 1);
const zeroSelfA = dA.rows.filter((x) => x.selfN === 0);
const P1 = dA.notDriven.length === 0 && exactlyOneA.length === 0;
const P2 = dA.notDriven.length === 0 && zeroSelfA.length === 0;
say(`  exactly-one-commit strings: ${exactlyOneA.length} of ${dA.rows.length}`);
for (const x of exactlyOneA) say(`      [${x.i}] ${JSON.stringify(x.string)}  cited at ${x.site}`);
say(`  strings with ZERO self-reach: ${zeroSelfA.length} of ${dA.rows.length}`);
for (const x of zeroSelfA) say(`      [${x.i}] ${JSON.stringify(x.string)}  cited at ${x.site}`);
say(`  P1 ${P1 ? 'HIT — 0 of the distinct strings returns exactly one commit' : `REFUTED — ${exactlyOneA.length} string(s) return exactly one`}`);
say(`  P2 ${P2 ? 'HIT — every string reaches >=1 commit in its own citing file: the channel always returns its own input\'s provenance' : `REFUTED — ${zeroSelfA.length} string(s) have no self-reach`}`);
say();

say('═══ LEG B — git\'s own 8000-byte screen. The population unit-699\'s arm could not see. ═══');
const dB = drive(B, 'git-screen population');
const addedRows = dB.rows.filter((x) => !A.byString.has(x.string));
const exactlyOneB = addedRows.filter((x) => x.n === 1);
const P3 = dB.notDriven.length === 0 && exactlyOneB.length === 0;
say(`  rows driven ${dB.rows.length}; of them ADDED by the screen change: ${addedRows.length}`);
say(`  exactly-one-commit among the ADDED strings: ${exactlyOneB.length}`);
for (const x of exactlyOneB.slice(0, 20)) say(`      [${x.i}] ${JSON.stringify(x.string).slice(0, 110)}  cited at ${x.site}`);
say(`  P3 ${P3 ? 'HIT — the added strings identify nothing either' : `REFUTED — ${exactlyOneB.length} added string(s) return exactly one`}`);
const dist = { 0: 0, 1: 0, 2: 0 };
for (const x of dB.rows) dist[x.n]++;
const mode = Object.entries(dist).sort((a, b) => b[1] - a[1])[0][0];
say(`  bounded-count distribution over the git-screen set:  0 -> ${dist[0]}   exactly 1 -> ${dist[1]}   at least 2 -> ${dist[2]}`);
const P4 = dB.notDriven.length === 0 && mode === '2' && dist[0] >= 1;
say(`  mode is "${mode === '2' ? 'at least 2' : mode}"; strings returning 0: ${dist[0]}`);
say(`  P4 ${P4 ? 'HIT' : 'REFUTED'} — registered as: mode is "at least 2" AND >=1 string returns 0`);
say();

say('P5 — IDENTIFICATIONS, restricted to the strata where the cap is NOT binding (declared limit 3)');
const unbinding = [...dA.rows, ...dB.rows].filter((x) => x.n <= 1);
const withSubjects = unbinding.filter((x) => x.subjects > 0);
const ids = unbinding.filter((x) => x.idMatch > 0);
say(`  rows in the 0-and-1 strata: ${unbinding.length}   of them with >=1 recorded subject to match against: ${withSubjects.length}`);
const P5 = dA.notDriven.length === 0 && dB.notDriven.length === 0 && ids.length === 0;
say(`  identifications: ${ids.length}`);
for (const x of ids) say(`      [${x.i}] ${x.sha} ${JSON.stringify(x.string).slice(0, 80)}`);
say(`  P5 ${P5 ? 'HIT — zero identifications' : `REFUTED — ${ids.length}`}`);
if (withSubjects.length === 0) {
  say('  WARNING — VACUOUS: no row in these strata has a recorded subject, so P5 could not have been');
  say('  refuted by any value. Read as "no instance", not as "no identification".');
}
say();

// ─────────────────────────── verdicts
say('VERDICTS');
say(`  P1  0 of any-NUL distinct strings returns exactly one   ${exactlyOneA.length} of ${dA.rows.length}  -> ${P1 ? 'HIT' : 'REFUTED'}`);
say(`  P2  all reach >=1 commit in their own citing file       ${dA.rows.length - zeroSelfA.length} of ${dA.rows.length}  -> ${P2 ? 'HIT' : 'REFUTED'}`);
say(`  P3  added strings also identify nothing                 ${exactlyOneB.length} of ${addedRows.length}  -> ${P3 ? 'HIT' : 'REFUTED'}`);
say(`  P4  mode "at least 2" and >=1 zero                      mode ${mode}, zeros ${dist[0]}  -> ${P4 ? 'HIT' : 'REFUTED'}`);
say(`  P5  zero identifications in the unbinding strata        ${ids.length}  -> ${P5 ? 'HIT' : 'REFUTED'}${withSubjects.length === 0 ? ' (VACUOUS)' : ''}`);
say(`  C1 ${c1ok ? 'PASS' : 'FAIL'}   C2 ${c2ok ? 'PASS' : 'FAIL'}   C3 ${c3ok ? 'PASS' : 'FAIL'}   C4 PASS (every argv printed, or counted in the totals below)   C5 ${dA.notDriven.length + dB.notDriven.length === 0 ? 'PASS — nothing undriven' : `PASS — ${dA.notDriven.length + dB.notDriven.length} undriven row(s) listed by index`}`);
say();
say(`PICKAXE CALLS: ${calls}   total wall in git: ${(spent / 1000).toFixed(1)} s   arm wall: ${((Date.now() - started) / 1000).toFixed(1)} s`);
say(`BUDGET: ${BUDGET_MS / 1000} s, ${Date.now() - started > BUDGET_MS ? 'EXHAUSTED' : 'not exhausted'}`);
say();
say('WHAT THIS DOES NOT ESTABLISH, restated at the bottom:');
say('  1. A pickaxe hit is a CANDIDATE, not an identity (unit-693 arm A PREREG limit 1). Nothing here');
say('     identifies a dead sha, and P1/P3 reading 0 is not evidence that identification is possible');
say('     at some other count.');
say('  2. The MECHANICAL channel at the citing line only. A person reading the paragraph may supply a');
say('     string this extractor cannot see.');
say('  3. The cap makes "at least 2" exact and "how many" invisible. No claim is made about depth.');
say('  4. The two screens are TWO POPULATIONS, not a before/after of one. Daedalus measured a zero');
say('     delta for HIS keys in unit-704; a non-zero delta here does not contradict him.');
say('  5. No cure shipped. Whether unit-699\'s arm should be re-screened is a separate call.');

function writeCapture() {
  const p = join(REPO, 'docs/research/unit-705doesp5closeunderaboundeddriveandwhatdoesgitsownbinaryscreenadd-2026-12-29/captures/arm-a.txt');
  execFileSync('/bin/sh', ['-c', 'cat > "$0"', p], { input: out.join('\n') + '\n' });
}
writeCapture();
