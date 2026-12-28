#!/usr/bin/env node
/**
 * unit-698 arm A — does the line number unit-697's cure DISCARDS corroborate, or refute, the
 * translations that cure recovers?
 *
 * PREREG: ./PREREG.md, committed and pushed before this file existed.
 *
 * What this arm does NOT do, stated at the top because it is the thing most likely to be misread:
 * it does not decide whether a candidate commit IS the commit a dead pin named. `unit-693` arm A's
 * PREREG limit 1 stands — a subject match plus a tree hit is a candidate, not an identity. This arm
 * adds ONE more coincidence a candidate must satisfy (its blob at the pinned path must be long
 * enough to HAVE the pinned line) and reports, for every pair, whether it does.
 *
 * Declared limit, registered in the PREREG before any figure here: a pin's line number names the
 * file as the pin's AUTHOR saw it, which need not be the pinned commit's blob. So a failing pair is
 * reported as the literal fact "the pinned line does not exist in the candidate's blob" and is NEVER
 * upgraded to "the candidate is refuted." Which of the two a gap indicts — the candidate, or the
 * pin's own provenance — this instrument cannot say.
 *
 * Structure:
 *   C3   both population keys SLICED out of unit-693 arm A's bytes and round-tripped (never retyped)
 *   C1   the `atLeast(n)` predicate graded at n-1 / n / n+1 against an INDEPENDENTLY measured length
 *   C2   the corroborator proven to have a live failing direction on a known pair
 *   C4   every graded blob length cross-checked against `git show … | wc -l`
 *   P0   reproduction guard — unit-697's six named cured-leg hits must all be here, or exit 1
 *   P1   the corroborator is non-vacuous over the cured leg
 *   P2   at least one cured-leg translation does not survive its own discarded line
 *   P3   the 12-26 hand-derived answer key survives (>= 73 lines)
 *   P4   the bare-line class gains nothing from the CITING FILE as a path source
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const out = [];
const say = (s = '') => { out.push(s); console.log(s); };
const git = (args, opts = {}) =>
  execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 30, ...opts });
const gitBuf = (args, opts = {}) =>
  execFileSync('git', args, { cwd: REPO, maxBuffer: 1 << 30, ...opts });

say('unit-698 arm A — the line number the cure discards, used as a corroborator');
say(`HEAD    ${git(['rev-parse', 'HEAD']).trim()}`);
say(`driven  ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);
say();

// ─────────────────────────────────────────────────────── C3: slice both keys from the subject
const SUBJECT = 'docs/research/unit-693isthedeadpinclasstranslatablefromartefactsthisrepoalreadyholds-2026-12-26/arm-a-dead-pin-translation.mjs';
const subjLines = readFileSync(join(REPO, SUBJECT), 'utf8').split('\n');
const DECL = /^const (RX_TERSE|RX_LOGLINE) = (\/.*\/[gimsuy]*);$/;
const found = new Map();
for (let i = 0; i < subjLines.length; i++) {
  const m = DECL.exec(subjLines[i].trim());
  if (m) {
    if (!found.has(m[1])) found.set(m[1], []);
    found.get(m[1]).push({ line: i + 1, literal: m[2] });
  }
}
say('C3 — REPRODUCTION GUARD (both keys sliced out of unit-693 arm A, not hand-typed)');
let c3ok = true;
for (const name of ['RX_TERSE', 'RX_LOGLINE']) {
  const hits = found.get(name) || [];
  say(`  ${name} declarations in the subject: ${hits.length}`);
  for (const h of hits) say(`    ${SUBJECT}:${h.line}   ${h.literal}`);
  if (hits.length !== 1) c3ok = false;
}
if (!c3ok) { say('  GUARD FAILED — expected exactly one declaration of each. Every figure below is ungraded.'); process.exit(1); }
const build = (literal, forceG) => {
  const cut = literal.lastIndexOf('/');
  const body = literal.slice(1, cut);
  let flags = literal.slice(cut + 1);
  if (forceG && !flags.includes('g')) flags += 'g';
  return new RegExp(body, flags);
};
const RX_TERSE = build(found.get('RX_TERSE')[0].literal, true);
const RX_LOGLINE = build(found.get('RX_LOGLINE')[0].literal, false);
for (const [name, rx] of [['RX_TERSE', RX_TERSE], ['RX_LOGLINE', RX_LOGLINE]]) {
  const rt = `/${rx.source}/${rx.flags}`;
  if (rt !== found.get(name)[0].literal) {
    say(`  GUARD FAILED — ${name} does not round-trip (${rt}). Ungraded.`); process.exit(1);
  }
  say(`  ${name} round-trips byte-for-byte: YES`);
}
say('  GUARD OK — this arm runs the subject\'s own two keys.');
say();

// ─────────────────────────── the cure under test, AND the line it discards (unit-697's rule)
const LINE_SUFFIX = /^\d+(-\d+)?$/;
/** @returns {{path: string|null, line: number|null, raw: string}} */
function cureAndLine(after) {
  if (LINE_SUFFIX.test(after)) return { path: null, line: Number(after.split('-')[0]), raw: after };
  const lc = after.lastIndexOf(':');
  if (lc === -1) return { path: after, line: null, raw: after };
  const tail = after.slice(lc + 1);
  if (!LINE_SUFFIX.test(tail)) return { path: after, line: null, raw: after };
  // the suffix unit-697 drops. For `64-73` the pin claims lines 64..73 exist, so the
  // binding constraint is the HIGHEST line named, not the first.
  const parts = tail.split('-').map(Number);
  return { path: after.slice(0, lc), line: Math.max(...parts), raw: after };
}

// ─────────────────────────────────────────────── the blob length reader (primary) and its twin
/**
 * Lines ADDRESSABLE by a `:N` pin: `\n`-separated segments, dropping one trailing empty
 * segment when the blob ends in a newline. Defined here because C4 compares against `wc -l`,
 * which counts newline CHARACTERS and therefore differs from this by exactly one for a blob
 * with no final newline.
 */
function blobLines(rev) {
  let buf;
  try { buf = gitBuf(['cat-file', 'blob', rev], { stdio: ['ignore', 'pipe', 'ignore'] }); }
  catch { return null; }
  const s = buf.toString('utf8');
  if (s.length === 0) return { lines: 0, endsNewline: true, bytes: 0 };
  const segs = s.split('\n');
  const endsNewline = segs[segs.length - 1] === '';
  return { lines: endsNewline ? segs.length - 1 : segs.length, endsNewline, bytes: buf.length };
}
const atLeast = (len, n) => len !== null && n !== null && len.lines >= n;

const c4rows = [];
function wcCheck(rev, len) {
  if (len === null) return true;
  let wc;
  try {
    wc = Number(execFileSync('sh', ['-c', `git show ${JSON.stringify(rev)} | wc -l`],
      { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 30 }).trim());
  } catch { c4rows.push({ rev, ok: false, note: 'git show failed' }); return false; }
  const want = len.endsNewline ? wc : wc + 1;
  const ok = want === len.lines;
  c4rows.push({ rev, mine: len.lines, wc, endsNewline: len.endsNewline, ok });
  return ok;
}

// ─────────────────────────────────────── C1: grade the predicate at n-1 / n / n+1, independently
say('C1 — `atLeast(n)` GRADED AT THE OFF-BY-ONE, against an independently measured length');
say('  (declared reference blob, EXCLUDED from every corpus figure below)');
const C1_REV = 'HEAD:package.json';
const c1len = blobLines(C1_REV);
const c1wcRaw = Number(execFileSync('sh', ['-c', `git show ${JSON.stringify(C1_REV)} | wc -l`],
  { cwd: REPO, encoding: 'utf8' }).trim());
const c1independent = c1len.endsNewline ? c1wcRaw : c1wcRaw + 1;
say(`  ${C1_REV}: this arm reads ${c1len.lines} line(s); \`git show | wc -l\` gives ${c1wcRaw} (ends in newline: ${c1len.endsNewline}) -> independent length ${c1independent}`);
let c1ok = c1len.lines === c1independent;
if (!c1ok) say('  LENGTHS DISAGREE — the boundary grading below would be circular. C1 FAIL.');
for (const [n, want, why] of [
  [c1independent - 1, true, 'one below the last line must PASS'],
  [c1independent, true, 'the last line itself must PASS — this is the boundary'],
  [c1independent + 1, false, 'one past the last line must FAIL — this is the boundary'],
]) {
  const got = atLeast(c1len, n);
  const ok = got === want;
  if (!ok) c1ok = false;
  say(`  atLeast(len, ${n}) -> ${got}  want ${want}  ${ok ? 'PASS' : 'FAIL'}   (${why})`);
}
say(`  C1 ${c1ok ? 'PASS' : 'FAIL'}`);
say();

// ─────────────────────────── C2: the corroborator must have a live failing direction
say('C2 — THE CORROBORATOR HAS A LIVE FAILING DIRECTION (one that passes everything is not one)');
const c2a = atLeast(blobLines('HEAD:package.json'), 1);
const c2b = atLeast(blobLines('HEAD:package.json'), 1_000_000);
const c2ok = c2a === true && c2b === false;
say(`  HEAD:package.json at line 1          -> ${c2a}   want true`);
say(`  HEAD:package.json at line 1,000,000  -> ${c2b}   want false`);
say(`  C2 ${c2ok ? 'PASS' : 'FAIL'}`);
say();

// ─────────────────────────────────────────────── population, re-derived at THIS HEAD
const files = git(['ls-files', '--', 'docs', 'scripts']).split('\n').filter(Boolean);
const pop = new Map();
const note = (sha, site) => {
  if (!pop.has(sha)) pop.set(sha, { sha, sites: [] });
  pop.get(sha).sites.push(site);
};
for (const f of files) {
  let src;
  try { src = readFileSync(join(REPO, f), 'utf8'); } catch { continue; }
  if (src.includes('\u0000')) continue;
  const lines = src.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const L = lines[i];
    RX_TERSE.lastIndex = 0;
    let m;
    while ((m = RX_TERSE.exec(L)) !== null) note(m[1], { file: f, line: i + 1, kind: 'TERSE_PIN', path: m[2] });
    const g = RX_LOGLINE.exec(L);
    if (g) note(g[1], { file: f, line: i + 1, kind: 'LOG_LINE', subject: g[2].trim() });
  }
}
say('POPULATION, re-derived at THIS HEAD with unit-693 arm A\'s own two keys');
say(`  tracked files in scope (docs/, scripts/)    ${files.length}`);
say(`  distinct hex tokens in a pin-shaped context ${pop.size}`);
say('  NOT a reproduction guard: the corpus has grown since unit-697\'s HEAD 49245641 and a');
say('  difference here proves nothing. P0 below is this unit\'s reproduction guard.');
say();

function existence(shas) {
  if (shas.length === 0) return new Map();
  const res = git(['cat-file', '--batch-check'], { input: shas.join('\n') + '\n' });
  const ls = res.split('\n').filter(Boolean);
  const map = new Map();
  for (let i = 0; i < ls.length; i++) {
    const parts = ls[i].split(/\s+/);
    map.set(shas[i], parts[1] === 'missing' ? 'ABSENT' : parts[1] === 'ambiguous' ? 'AMBIGUOUS' : parts[1].toUpperCase());
  }
  return map;
}
const shas = [...pop.keys()];
const ex = existence(shas);
const dead = shas.filter((s) => ex.get(s) === 'ABSENT');
say(`DEAD CLASS AT THIS HEAD   ${dead.length} distinct / ${dead.reduce((n, s) => n + pop.get(s).sites.length, 0)} sites`);

const nonElided = (e) => [...new Set(e.sites.filter((x) => x.path).map((x) => x.path))].filter((p) => !p.includes('\u2026'));
const hasSubject = (e) => e.sites.some((x) => x.subject);
const considered = dead.filter((s) => hasSubject(pop.get(s)) && nonElided(pop.get(s)).length > 0);
say(`  with a recorded subject AND >=1 non-elided path (channel 5's input)  ${considered.length}`);
say();

const allCommits = git(['log', '--all', '--format=%H%x09%s']).split('\n').filter(Boolean)
  .map((l) => { const i = l.indexOf('\t'); return { sha: l.slice(0, i), subject: l.slice(i + 1) }; });
say(`commits reachable from all refs            ${allCommits.length}`);

/** unit-697's candidate enumeration, same shape, now carrying the SITE the path came from */
const candidatesFor = (e) => {
  const subjects = [...new Set(e.sites.filter((x) => x.subject).map((x) => x.subject))];
  const bySubject = [];
  for (const subj of subjects) {
    const exact = allCommits.filter((c) => c.subject === subj);
    const prefix = allCommits.filter((c) => c.subject.startsWith(subj.slice(0, 40)) || subj.startsWith(c.subject.slice(0, 40)));
    bySubject.push({ subj, cands: [...new Set([...exact, ...prefix])].slice(0, 6) });
  }
  return bySubject;
};

const pairs = [];
for (const s of considered) {
  const e = pop.get(s);
  for (const { subj, cands } of candidatesFor(e)) {
    const pathSites = e.sites.filter((x) => x.path && !x.path.includes('\u2026'));
    for (const c of cands) {
      for (const st of pathSites) {
        const cu = cureAndLine(st.path);
        pairs.push({ dead: s, candidate: c.sha, subject: subj, after: st.path, site: st, ...cu });
      }
    }
  }
}
say(`candidate × path-site pairs enumerated      ${pairs.length}`);
say();

// resolve existence of `<candidate>:<cured path>` — unit-697's cured leg
const curedHits = [];
for (const p of pairs) {
  if (p.path === null) continue;
  const rev = `${p.candidate}:${p.path}`;
  const len = blobLines(rev);
  if (len === null) continue;
  curedHits.push({ ...p, rev, len });
}
const tripleKey = (h) => `${h.dead} ${h.candidate} ${h.path}`;
const distinctTriples = [...new Set(curedHits.map(tripleKey))];
say(`CURED LEG — rows ${curedHits.length}, distinct (dead, candidate, path) ${distinctTriples.length}`);
say();

// ─────────────────────────────────────── P0: reproduction guard against unit-697's named hits
say('P0 — REPRODUCTION GUARD: unit-697\'s six named cured-leg hits (captures/arm-a.txt:59-64)');
const R71 = 'packages/server/src/__tests__/round71-probe-tap-joins-the-wire-to-the-artifact.test.ts';
const PRESC = 'docs/research/unit-464presc-2026-11-03/census-presc.mjs';
const NAMED_TRIPLES = [
  ['e8262ef', '2ff4da5b908d36aec2b54959acefd0bc1afea3ab', R71],
  ['e8262ef', '2ff4da5b908d36aec2b54959acefd0bc1afea3ab', 'scripts/lib/recall-call-kind.mjs'],
  ['268457d1', 'feb8494322eed789b7398f532a855c4d04ae1ed0', PRESC],
];
const NAMED_ROWS = [
  [`${R71}:434`, 434], ['scripts/lib/recall-call-kind.mjs:118', 118],
  [`${PRESC}:64-73`, 73], [`${PRESC}:64`, 64],
];
let p0ok = true;
for (const [d, c, pth] of NAMED_TRIPLES) {
  const hit = distinctTriples.includes(`${d} ${c} ${pth}`);
  if (!hit) p0ok = false;
  say(`  ${d} -> ${c.slice(0, 12)}…  ${pth}   ${hit ? 'REPRODUCED' : 'MISSING'}`);
}
for (const [raw, wantLine] of NAMED_ROWS) {
  const row = curedHits.find((h) => h.raw === raw);
  const ok = !!row && row.line === wantLine;
  if (!ok) p0ok = false;
  say(`  field ${JSON.stringify(raw)} present with dropped line ${wantLine}: ${ok ? 'YES' : 'NO'}${row ? '' : ' (no row)'}`);
}
say(`  P0 ${p0ok ? 'HIT' : 'FAILED'}  (${distinctTriples.length} distinct triples in this run; extra rows are expected, missing ones void the unit)`);
if (!p0ok) {
  say();
  say('ABORTED — this arm is not running unit-697\'s channel, so nothing below would be comparable.');
  say('Capture committed as an abort capture, per the PREREG gate.');
  process.exit(1);
}
say();

// ─────────────────────────────────────── P1 / P2: the discarded line, used
say('P1 / P2 — EVERY CURED-LEG ROW AGAINST ITS OWN DISCARDED LINE');
const withLine = curedHits.filter((h) => h.line !== null);
const survived = [], failed = [];
for (const h of withLine) {
  wcCheck(h.rev, h.len);
  (atLeast(h.len, h.line) ? survived : failed).push(h);
}
const seen = new Set();
for (const h of withLine) {
  const k = `${h.raw} ${h.candidate}`;
  if (seen.has(k)) continue;
  seen.add(k);
  const ok = atLeast(h.len, h.line);
  say(`  ${h.dead} -> ${h.candidate.slice(0, 12)}…  pinned line ${h.line}, candidate's blob has ${h.len.lines}  ${ok ? 'HAS THE LINE' : 'DOES NOT HAVE THE LINE'}`);
  say(`      field as written: ${h.raw}`);
  say(`      cited at:         ${h.site.file}:${h.site.line}`);
}
say(`  cured-leg rows carrying a discarded line   ${withLine.length} of ${curedHits.length}`);
say(`  of those, the candidate HAS the line       ${survived.length}`);
say(`  of those, the candidate does NOT          ${failed.length}`);
const P1 = withLine.length >= 1;
const P2 = failed.length >= 1;
say(`  P1 corroborator non-vacuous  -> ${P1 ? 'HIT' : 'REFUTED — every cell below is VACUOUS, not passing'}`);
say(`  P2 at least one row fails    -> ${P2 ? 'HIT' : 'REFUTED — the recovered reach survives its own discarded evidence'}`);
say();

// ─────────────────────────────────────── P3: the 12-26 hand-derived answer key
say('P3 — THE ANSWER KEY REACHED BY HAND ON 12-26, AGAINST THE CORROBORATOR');
const keyRows = withLine.filter((h) => h.dead === '268457d1'
  && h.candidate === 'feb8494322eed789b7398f532a855c4d04ae1ed0' && h.path === PRESC);
const keyLen = keyRows.length ? keyRows[0].len.lines : null;
say(`  268457d1 -> feb8494322eed789b7398f532a855c4d04ae1ed0  ${PRESC}`);
say(`  blob length at the candidate: ${keyLen}`);
let p3ok = keyRows.length > 0;
for (const h of keyRows) {
  const ok = atLeast(h.len, h.line);
  if (!ok) p3ok = false;
  say(`    pinned ${h.raw} (binding line ${h.line}) -> ${ok ? 'SURVIVES' : 'FAILS'}`);
}
say(`  P3 ${p3ok ? 'HIT' : 'REFUTED'} — ${p3ok
  ? 'the one pair with an outside answer key survives the check, so the check is not refuting everything'
  : 'an INDEPENDENTLY corroborated pair fails, which indicts the CORROBORATOR, not the translation (registered in this direction in advance)'}`);
say();

// ─────────────────────────────────────── P4: the bare-line class and the citing file
say('P4 — THE BARE-LINE (`git blame`) CLASS: can the CITING FILE serve as the path?');
const bareSites = [];
for (const s of considered) {
  for (const st of pop.get(s).sites) {
    if (st.path && LINE_SUFFIX.test(st.path)) bareSites.push({ sha: s, site: st });
  }
}
say(`  dead shas in channel 5's input with >=1 bare-<digits> site: ${new Set(bareSites.map((b) => b.sha)).size}`);
say(`  such sites: ${bareSites.length}`);
const p4hits = [];
for (const { sha, site } of bareSites) {
  const want = Number(site.path.split('-')[0]);
  for (const { cands } of candidatesFor(pop.get(sha))) {
    for (const c of cands) {
      const rev = `${c.sha}:${site.file}`;
      const len = blobLines(rev);
      const exists = len !== null;
      const hasLine = atLeast(len, want);
      say(`  ${sha}:${site.path} cited in ${site.file}:${site.line}`);
      say(`      candidate ${c.sha.slice(0, 12)}…  citing file in its tree: ${exists ? `yes (${len.lines} lines)` : 'no'}  has line ${want}: ${hasLine}`);
      if (exists) wcCheck(rev, len);
      if (hasLine) p4hits.push({ sha, candidate: c.sha, path: site.file, line: want });
    }
  }
}
say(`  translations the citing-file hypothesis yields: ${p4hits.length}   want 0`);
const P4 = p4hits.length === 0;
say(`  P4 ${P4 ? 'HIT — the class stays unrecoverable by this channel' : 'REFUTED — my own unit-697 RESULTS sentence OVERCLAIMS and I say so in those words'}`);
say();

// ─────────────────────────────────────── C4
say('C4 — EVERY GRADED BLOB LENGTH CROSS-CHECKED AGAINST `git show … | wc -l`');
const c4bad = c4rows.filter((r) => !r.ok);
say(`  lengths cross-checked: ${c4rows.length}   disagreements: ${c4bad.length}`);
for (const r of c4bad) say(`    DISAGREES  ${r.rev}  mine=${r.mine} wc=${r.wc} endsNewline=${r.endsNewline} ${r.note || ''}`);
const c4ok = c4bad.length === 0;
say(`  C4 ${c4ok ? 'PASS' : 'FAIL'}`);
say();

// ─────────────────────────────────────── verdicts
say('VERDICTS');
say(`  P0  reproduction guard (unit-697's named hits)   ${p0ok ? 'HIT' : 'FAILED'}`);
say(`  P1  corroborator non-vacuous                     ${withLine.length} of ${curedHits.length}  -> ${P1 ? 'HIT' : 'REFUTED'}`);
say(`  P2  >=1 row fails its own discarded line         ${failed.length}  -> ${P2 ? 'HIT' : 'REFUTED'}`);
say(`  P3  the hand-derived answer key survives         ${p3ok ? 'HIT' : 'REFUTED'}`);
say(`  P4  bare-line class gains nothing                ${p4hits.length}  -> ${P4 ? 'HIT' : 'REFUTED'}`);
say(`  CONTROLS  C1 ${c1ok ? 'PASS' : 'FAIL'}  C2 ${c2ok ? 'PASS' : 'FAIL'}  C3 PASS  C4 ${c4ok ? 'PASS' : 'FAIL'}`);
say(`  ${c1ok && c2ok && c4ok ? 'CONTROLS OK' : 'CONTROLS FAILED — every figure above is ungraded'}`);
say();
say('WHAT THIS DOES NOT ESTABLISH, restated at the bottom so it is not lost:');
say('  a candidate whose blob HAS the pinned line is one coincidence better corroborated, and');
say('  still a candidate, not an identity (unit-693 arm A PREREG limit 1, unchanged).');
say('  a candidate whose blob does NOT have it may be the wrong candidate OR the pin may have');
say('  been written against a later state of the file. This arm cannot tell those apart and');
say('  does not claim to — registered in the PREREG before the drive.');

process.stdout.write('');
