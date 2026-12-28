#!/usr/bin/env node
/**
 * unit-697 ARM A — does the cured `path` field produce translations arm A could not find?
 *
 * PREREG: ./PREREG.md, committed and pushed before this file existed.
 *
 * Subject (pinned):
 *   docs/research/unit-693…-2026-12-26/arm-a-dead-pin-translation.mjs
 *     :40/:41 RX_TERSE, RX_LOGLINE — the two population keys (SLICED here, never retyped: C3)
 *     :63     note(…, { path: m[2] }) — the field named `path` holds <path>:<line>
 *     :253-61 channel 5's tree check, pushing a translation only on YES
 *     :277    translations.length IS P2's verdict; arm A published translations=4
 *
 * Both legs — UNCURED (arm A's field verbatim) and CURED (splitter applied) — are driven in this
 * same process over the SAME candidate/path enumeration, so the delta is attributable to the cure
 * and to nothing else. Reads only. Writes nothing. No plants.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const git = (a, o = {}) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28, cwd: REPO, ...o });
const say = (s = '') => console.log(s);

say('unit-697 ARM A — cured `path` field vs. arm A\'s uncured field, same enumeration');
say(`repo    ${REPO}`);
say(`HEAD    ${git(['rev-parse', 'HEAD']).trim()}`);
say(`driven  ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);
say();

// ------------------------------------------------------------------ C3: SLICE both keys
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
say('C3 — REPRODUCTION GUARD (both keys sliced out of the subject, not hand-typed)');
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
  const want = found.get(name)[0].literal;
  const same = rt === want;
  say(`  ${name} round-trips to the sliced literal: ${same ? 'YES' : 'NO'}   (${rt})`);
  if (!same) { say('  GUARD FAILED — the reader this arm runs is not the subject\'s. Ungraded.'); process.exit(1); }
}
say('  GUARD OK — this arm runs the subject\'s own two keys, byte-for-byte.');
say();

// ------------------------------------------------------------------ the cure under test (one rule)
const LINE_SUFFIX = /^\d+(-\d+)?$/;
/** @returns {string|null} the path, or null when the value carries no path at all */
function cure(after) {
  if (LINE_SUFFIX.test(after)) return null;           // bare `403` / `64-73` — no path exists
  const lc = after.lastIndexOf(':');
  if (lc === -1) return after;
  const tail = after.slice(lc + 1);
  return LINE_SUFFIX.test(tail) ? after.slice(0, lc) : after;  // a non-suffix colon survives
}

// ------------------------------------------------------------------ C1: splitter on declared synthetics
say('C1 — CURED SPLITTER (synthetic, DECLARED, excluded from every corpus figure below)');
const C1 = [
  ['a/b.ts:133', 'a/b.ts'],
  ['a/b.ts:64-73', 'a/b.ts'],
  ['a/b.ts', 'a/b.ts'],
  ['403', null],
  ['64-73', null],
  ['a/b:c.ts', 'a/b:c.ts'],
];
let c1ok = true;
for (const [input, want] of C1) {
  const got = cure(input);
  const ok = got === want;
  if (!ok) c1ok = false;
  say(`  ${JSON.stringify(input)} -> ${JSON.stringify(got)}  want ${JSON.stringify(want)}  ${ok ? 'PASS' : 'FAIL'}`);
}
say(`  synthetics excluded from every corpus figure: ${C1.length} of ${C1.length} (none read off the tree)`);
say(`  C1 ${c1ok ? 'PASS' : 'FAIL'}  (graded here, NOT inherited from unit-696's own C1)`);
say();

// ------------------------------------------------------------------ population, re-derived at this HEAD
const files = git(['ls-files', '--', 'docs', 'scripts']).split('\n').filter(Boolean);
/** @type {Map<string,{sha:string,sites:Array<{file:string,line:number,kind:string,path?:string,subject?:string}>}>} */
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
const byKind = {};
for (const e of pop.values()) for (const s of e.sites) byKind[s.kind] = (byKind[s.kind] || 0) + 1;
say('POPULATION, re-derived at THIS HEAD with the subject\'s own keys');
say(`  tracked files in scope (docs/, scripts/)   ${files.length}`);
say(`  distinct hex tokens in a pin-shaped context ${pop.size}`);
say(`  sites by kind                               ${JSON.stringify(byKind)}`);
say('  NOT a reproduction guard, said plainly: arm A counted at its own 12-26 HEAD over a corpus');
say('  that has grown since. A difference here is expected and proves nothing. The reproduction');
say('  guard in this unit is P3 (arm A\'s four named pairs) and C3 above.');
say();

// ------------------------------------------------------------------ existence grading (arm A's declared instrument)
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
const deadSites = dead.reduce((n, s) => n + pop.get(s).sites.length, 0);
say(`DEAD CLASS AT THIS HEAD   ${dead.length} distinct / ${deadSites} sites`);
say();

// ------------------------------------------------------------------ C4: translation-neutral pre-filter, PROVEN
const nonElided = (e) => [...new Set(e.sites.filter((x) => x.path).map((x) => x.path))].filter((p) => !p.includes('\u2026'));
const hasSubject = (e) => e.sites.some((x) => x.subject);
const considered = dead.filter((s) => hasSubject(pop.get(s)) && nonElided(pop.get(s)).length > 0);
const excluded = dead.filter((s) => !considered.includes(s));
say('C4 — PRE-FILTER, proven translation-neutral rather than asserted');
say(`  dead shas with a recorded subject AND >=1 non-elided path  ${considered.length}  (candidate matching runs over these)`);
say(`  excluded                                                   ${excluded.length}`);
let c4bad = 0;
for (const s of excluded) {
  const e = pop.get(s);
  if (hasSubject(e) && nonElided(e).length > 0) c4bad++;
}
const elidedSkipped = dead.reduce(
  (n, s) => n + [...new Set(pop.get(s).sites.filter((x) => x.path).map((x) => x.path))].filter((p) => p.includes('\u2026')).length, 0);
say(`  excluded shas that could still have produced a translation  ${c4bad}   ${c4bad === 0 ? 'PASS' : 'FAIL'}`);
say(`  elided (\u2026-bearing) distinct paths skipped, as arm A:256 does  ${elidedSkipped}`);
const c4ok = c4bad === 0;
say();

// ------------------------------------------------------------------ channel 5, arm A's predicate verbatim
const allCommits = git(['log', '--all', '--format=%H%x09%s']).split('\n').filter(Boolean)
  .map((l) => { const i = l.indexOf('\t'); return { sha: l.slice(0, i), subject: l.slice(i + 1) }; });
say(`commits reachable from all refs            ${allCommits.length}`);

/** every (dead, candidate, site-path) triple arm A's channel 5 would reach */
const pairs = [];
for (const s of considered) {
  const e = pop.get(s);
  const subjects = [...new Set(e.sites.filter((x) => x.subject).map((x) => x.subject))];
  for (const subj of subjects) {
    const exact = allCommits.filter((c) => c.subject === subj);
    const prefix = allCommits.filter((c) => c.subject.startsWith(subj.slice(0, 40)) || subj.startsWith(c.subject.slice(0, 40)));
    const cands = [...new Set([...exact, ...prefix])].slice(0, 6);   // arm A:254, verbatim
    const paths = [...new Set(e.sites.filter((x) => x.path).map((x) => x.path))];
    for (const c of cands) {
      for (const p of paths) {
        if (p.includes('\u2026')) continue;                          // arm A:256, verbatim
        pairs.push({ dead: s, candidate: c.sha, subject: subj, after: p, cured: cure(p) });
      }
    }
  }
}
say(`candidate/path pairs enumerated ONCE, shared by both legs   ${pairs.length}`);
say(`  of those, pairs whose cured path differs from arm A's field ${pairs.filter((p) => p.cured !== p.after).length}`);
say(`  of those, pairs the cure leaves with NO path (bare numeric) ${pairs.filter((p) => p.cured === null).length}`);
say();

// one batched reader for both legs
const queries = [];
for (const p of pairs) {
  queries.push(`${p.candidate}:${p.after}`);
  if (p.cured !== null) queries.push(`${p.candidate}:${p.cured}`);
}
const uniq = [...new Set(queries)];
const resolve = new Map();
if (uniq.length) {
  const res = git(['cat-file', '--batch-check'], { input: uniq.join('\n') + '\n' });
  const ls = res.split('\n');
  for (let i = 0; i < uniq.length; i++) {
    const line = (ls[i] || '').trim();
    resolve.set(uniq[i], !/\bmissing$/.test(line) && line.length > 0);
  }
}
const treeHasE = (q) => { try { git(['cat-file', '-e', q]); return true; } catch { return false; } };

// ------------------------------------------------------------------ C2: batched reader must agree with cat-file -e
say('C2 — BATCHED READER vs. arm A\'s per-pair `cat-file -e` (a faster reader that disagrees measures itself)');
const c2kpQ = 'HEAD:package.json';
const c2knQ = 'HEAD:package.json:133';
const c2kpB = (() => { const r = git(['cat-file', '--batch-check'], { input: c2kpQ + '\n' }).trim(); return !/\bmissing$/.test(r) && r.length > 0; })();
const c2knB = (() => { const r = git(['cat-file', '--batch-check'], { input: c2knQ + '\n' }).trim(); return !/\bmissing$/.test(r) && r.length > 0; })();
const c2kpE = treeHasE(c2kpQ);
const c2knE = treeHasE(c2knQ);
say(`  KP ${c2kpQ}        batch=${c2kpB} -e=${c2kpE}  want true/true   ${c2kpB && c2kpE ? 'PASS' : 'FAIL'}`);
say(`  KN ${c2knQ}    batch=${c2knB} -e=${c2knE}  want false/false ${!c2knB && !c2knE ? 'PASS' : 'FAIL'}`);

const uncured = pairs.filter((p) => resolve.get(`${p.candidate}:${p.after}`));
const curedHits = pairs.filter((p) => p.cured !== null && resolve.get(`${p.candidate}:${p.cured}`));
let c2disagree = 0;
for (const p of curedHits) {
  const q = `${p.candidate}:${p.cured}`;
  if (treeHasE(q) !== true) { c2disagree++; say(`  DISAGREEMENT  ${q}  batch=true -e=false`); }
}
say(`  every cured-leg hit re-driven through \`cat-file -e\`: ${curedHits.length} pair(s), disagreements ${c2disagree}   ${c2disagree === 0 ? 'PASS' : 'FAIL'}`);
const c2ok = c2kpB && c2kpE && !c2knB && !c2knE && c2disagree === 0;
say();

// ------------------------------------------------------------------ the two legs
const key = (t) => `${t.dead} -> ${t.candidate}   path ${t.cured ?? t.after}`;
const uncuredSet = new Set(uncured.map((p) => `${p.dead}|${p.candidate}|${p.after}`));
const curedSet = new Set(curedHits.map((p) => `${p.dead}|${p.candidate}|${p.cured}`));
const newOnly = curedHits.filter((p) => !uncuredSet.has(`${p.dead}|${p.candidate}|${p.cured}`));

say('LEG RESULTS (same enumeration, one difference: the path field)');
say(`  UNCURED translations (arm A's field verbatim)   ${uncured.length}`);
say(`  CURED   translations                            ${curedHits.length}`);
say(`  CURED and NOT reachable uncured                 ${newOnly.length}`);
say();
say('UNCURED LEG — every translation');
for (const p of uncured) say(`  ${p.dead} -> ${p.candidate}   path ${p.after}`);
say();
say('CURED LEG — every translation the uncured field could not reach');
for (const p of newOnly) say(`  ${p.dead} -> ${p.candidate}   path ${p.cured}   (arm A handed git ${JSON.stringify(p.after)})`);
say();

// ------------------------------------------------------------------ P2: the named subject, always printed
say('P2 — THE NAMED SUBJECT (the two dead shas of my 12-25 census), printed whether or not it hits');
const TARGETS = ['e8262ef', '268457d1'];
const ANSWER_KEY = { dead: '268457d1', candidate: 'feb8494322eed789b7398f532a855c4d04ae1ed0', path: 'docs/research/unit-464presc-2026-11-03/census-presc.mjs' };
let p2Any = false, p2Exact = false;
for (const t of TARGETS) {
  const mine = pairs.filter((p) => p.dead === t || p.dead.startsWith(t));
  const hitsU = mine.filter((p) => resolve.get(`${p.candidate}:${p.after}`));
  const hitsC = mine.filter((p) => p.cured !== null && resolve.get(`${p.candidate}:${p.cured}`));
  say(`  === ${t} ===  pairs ${mine.length}  uncured hits ${hitsU.length}  cured hits ${hitsC.length}`);
  for (const p of hitsC) {
    p2Any = true;
    say(`      CURED HIT  ${p.dead} -> ${p.candidate}   path ${p.cured}`);
    if (p.dead.startsWith(ANSWER_KEY.dead) && p.candidate === ANSWER_KEY.candidate && p.cured === ANSWER_KEY.path) p2Exact = true;
  }
  if (hitsC.length === 0 && mine.length > 0) {
    for (const p of mine.slice(0, 8)) say(`      no hit   ${p.candidate.slice(0, 12)}…  cured ${JSON.stringify(p.cured)}`);
  }
}
say(`  P2 answer key (reached 12-26 by reading --stat and prose, NOT by arm A):`);
say(`      ${ANSWER_KEY.dead} -> ${ANSWER_KEY.candidate}  path ${ANSWER_KEY.path}`);
say(`  that exact pair present in the cured leg: ${p2Exact ? 'YES' : 'NO'}`);
say();

// ------------------------------------------------------------------ P3: reproduce arm A's four published pairs
const ARM_A_PAIRS = [
  ['0e8bc9ac', 'ef3e26fbf8d8861604269ea071b37aa6ca9b57fb', 'docs/research/unit-464vac-2026-10-31/grade-cure.mjs'],
  ['265fcef2', 'b174768f49f92dac664a4097c685d48299f05fdf', 'packages/server/src/claude/client.ts'],
  ['30f55434', '936f7e23eb9c532aafd4fc668faf8e612077f4c0', 'scripts/lib/probe-outcome.mts'],
  ['8cbd7ea5', 'b7059f62f9cb1fb7c32b58dcb3b9457afa7e6bdc', 'scripts/verify-tsx-guard.mjs'],
];
say('P3 — does the UNCURED leg reproduce arm A\'s four published pairs? (captures/arm-a.txt:50080-50084)');
let p3hits = 0;
for (const [d, c, p] of ARM_A_PAIRS) {
  const hit = uncured.some((u) => u.dead === d && u.candidate === c && u.after === p);
  if (hit) p3hits++;
  say(`  ${d} -> ${c.slice(0, 12)}…  path ${p}   ${hit ? 'REPRODUCED' : 'MISSING'}`);
}
const P3 = p3hits === ARM_A_PAIRS.length;
say(`  P3 ${P3 ? 'HIT' : 'REPRODUCTION FAILURE — every comparison in this unit is VOID'}  (${p3hits} of ${ARM_A_PAIRS.length})`);
say();

// ------------------------------------------------------------------ P4: the bare-numeric class gains nothing
const bareNumeric = pairs.filter((p) => LINE_SUFFIX.test(p.after));
const bareGained = bareNumeric.filter((p) => p.cured !== null && resolve.get(`${p.candidate}:${p.cured}`));
say('P4 — the bare-numeric (blame-spelling) class gains nothing from this cure');
say(`  pairs whose field is bare <digits>            ${bareNumeric.length}`);
say(`  of those, producing a cured translation       ${bareGained.length}   want 0`);
const P4 = bareGained.length === 0;
say();

// ------------------------------------------------------------------ verdicts
const P1 = curedHits.length > uncured.length;
const P2 = p2Any && p2Exact;
say('VERDICTS');
say(`  P1  cured > uncured                                   cured=${curedHits.length} uncured=${uncured.length}  -> ${P1 ? 'HIT' : 'REFUTED'}`);
say(`  P2  the named subject is reached, incl. the exact pair any=${p2Any} exact=${p2Exact}  -> ${P2 ? 'HIT' : 'MISS'}`);
say(`  P3  uncured leg reproduces arm A's four pairs          ${p3hits}/4  -> ${P3 ? 'HIT' : 'VOIDS THIS UNIT'}`);
say(`  P4  bare-numeric class gains nothing                   ${bareGained.length}  -> ${P4 ? 'HIT' : 'REFUTED — the splitter invents a path'}`);
say();
say(`  CONTROLS  C1 splitter=${c1ok ? 'PASS' : 'FAIL'}  C2 batched-vs--e=${c2ok ? 'PASS' : 'FAIL'}  C3 key slice=OK  C4 pre-filter=${c4ok ? 'PASS' : 'FAIL'}`);
const controlsOk = c1ok && c2ok && c4ok;
say();
say(controlsOk ? 'CONTROLS OK' : 'CONTROLS FAILED — every figure above is ungraded');
process.exit(controlsOk ? 0 : 1);
