#!/usr/bin/env node
/**
 * unit-693 arm A — is the dead-pin class translatable from an artefact this repo already holds?
 *
 * PREREG: docs/research/unit-693isthedeadpinclasstranslatablefromartefactsthisrepoalreadyholds-2026-12-26/PREREG.md
 * Committed before its first run. `node --check` clean before that commit.
 *
 * Reads only. Writes nothing. No plants.
 *
 * DECLARED INSTRUMENT (PREREG limit 2): existence is asked with `git cat-file --batch-check`,
 * never `git rev-parse --verify`. On a full 40-hex sha `--verify` validates the NAME and not the
 * object — measured by Daedalus in unit-691 §5 this same day, inside his own cure.
 */

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const GITDIR = execFileSync('git', ['rev-parse', '--git-dir'], { encoding: 'utf8' }).trim();
const GITCOMMON = execFileSync('git', ['rev-parse', '--git-common-dir'], { encoding: 'utf8' }).trim();

const git = (args, opts = {}) =>
  execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 28, cwd: REPO, ...opts });

const out = [];
const say = (s = '') => { out.push(s); console.log(s); };

say('unit-693 arm A — dead-pin translation');
say(`repo         ${REPO}`);
say(`git-dir      ${GITDIR}`);
say(`git-common   ${GITCOMMON}`);
say(`HEAD         ${git(['rev-parse', 'HEAD']).trim()}`);
say(`driven       ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);
say();

// ---------------------------------------------------------------- population key (PREREG, wide)
// A: backticked terse pin   `<hex>:<path>`   — hex 7..40
// B: log-line shape         ^<hex> <subject> — hex 7..40 at the start of a line, text after it
const RX_TERSE = /`([0-9a-f]{7,40}):([^`\s]+)`/g;
const RX_LOGLINE = /^[-*\s>|]*`?([0-9a-f]{7,40})`?[ \t]+(\S.*)$/;

const files = git(['ls-files', '--', 'docs', 'scripts']).split('\n').filter(Boolean);
say(`tracked files in scope (docs/, scripts/)   ${files.length}`);

/** @type {Map<string, {sha:string, sites:Array<{file:string,line:number,kind:string,path?:string,subject?:string,raw:string}>}>} */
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
    while ((m = RX_TERSE.exec(L)) !== null) {
      note(m[1], { file: f, line: i + 1, kind: 'TERSE_PIN', path: m[2], raw: L.trim().slice(0, 200) });
    }
    const g = RX_LOGLINE.exec(L);
    if (g) note(g[1], { file: f, line: i + 1, kind: 'LOG_LINE', subject: g[2].trim(), raw: L.trim().slice(0, 200) });
  }
}

say(`distinct hex tokens in a pin-shaped context  ${pop.size}`);
const byKind = {};
for (const e of pop.values()) for (const s of e.sites) byKind[s.kind] = (byKind[s.kind] || 0) + 1;
say(`  sites by kind                              ${JSON.stringify(byKind)}`);
say();

// ---------------------------------------------------------------- KP / KN for the existence reader
const KP_SHA = git(['rev-parse', 'HEAD']).trim();
const KN_SHA = 'f'.repeat(40);

/** @param {string[]} shas */
function existence(shas) {
  if (shas.length === 0) return new Map();
  const res = git(['cat-file', '--batch-check'], { input: shas.join('\n') + '\n' });
  const map = new Map();
  const ls = res.split('\n').filter(Boolean);
  for (let i = 0; i < ls.length; i++) {
    const parts = ls[i].split(/\s+/);
    // "<sha> <type> <size>"  or  "<query> missing"  or  "<query> ambiguous"
    const verdict = parts[1] === 'missing' ? 'ABSENT' : parts[1] === 'ambiguous' ? 'AMBIGUOUS' : parts[1].toUpperCase();
    map.set(shas[i], verdict);
  }
  return map;
}

const control = existence([KP_SHA, KN_SHA]);
const kpOk = control.get(KP_SHA) === 'COMMIT';
const knOk = control.get(KN_SHA) === 'ABSENT';
say('EXISTENCE READER CONTROLS (git cat-file --batch-check)');
say(`  KP  HEAD ${KP_SHA.slice(0, 12)}…  -> ${control.get(KP_SHA)}   ${kpOk ? 'PASS' : 'FAIL'}`);
say(`  KN  ${KN_SHA.slice(0, 12)}…  -> ${control.get(KN_SHA)}   ${knOk ? 'PASS' : 'FAIL'}`);
say();

// ---------------------------------------------------------------- grade the population
const shas = [...pop.keys()];
const ex = existence(shas);
const dead = [];
const live = [];
const ambig = [];
for (const s of shas) {
  const v = ex.get(s);
  if (v === 'ABSENT') dead.push(s);
  else if (v === 'AMBIGUOUS') ambig.push(s);
  else live.push(s);
}
say('POPULATION GRADED');
say(`  present in this repo                       ${live.length}`);
say(`  AMBIGUOUS prefix                           ${ambig.length}`);
say(`  ABSENT (this repo does not have it)        ${dead.length}`);
const deadSites = dead.reduce((n, s) => n + pop.get(s).sites.length, 0);
say(`  … across sites                             ${deadSites}`);
say();

say('THE DEAD CLASS, every member, with token length and site count');
for (const s of dead.sort()) {
  const e = pop.get(s);
  const kinds = [...new Set(e.sites.map((x) => x.kind))].join('+');
  say(`  ${s}  len=${s.length}  sites=${String(e.sites.length).padStart(2)}  ${kinds}`);
  for (const st of e.sites) say(`      ${st.file}:${st.line}  [${st.kind}]`);
}
say();

// ---------------------------------------------------------------- channel 1: --disambiguate
say('CHANNEL 1 — git rev-parse --disambiguate=<prefix>  (is an object still here under the prefix?)');
const ch1 = new Map();
for (const s of dead) {
  const prefix = s.slice(0, Math.min(s.length, 12));
  let found = [];
  try {
    found = git(['rev-parse', `--disambiguate=${prefix}`]).split('\n').filter(Boolean);
  } catch { found = []; }
  ch1.set(s, found);
  say(`  ${s.slice(0, 12)}…  objects under prefix: ${found.length}${found.length ? '  ' + found.join(' ') : ''}`);
}
say();

// ---------------------------------------------------------------- channel 2: reflogs
say('CHANNEL 2 — reflogs (shared object store; which refs were actually walked is printed)');
let reflogRefs = [];
try {
  reflogRefs = git(['reflog', 'list']).split('\n').filter(Boolean);
} catch { /* older git: no `reflog list` */ }
if (reflogRefs.length === 0) {
  try { reflogRefs = git(['for-each-ref', '--format=%(refname)', 'refs/']).split('\n').filter(Boolean); } catch { /* ignore */ }
}
say(`  reflog/ref names enumerated                ${reflogRefs.length}`);
let reflogShas = new Set();
try {
  for (const line of git(['reflog', '--all', '--format=%H']).split('\n')) if (line.trim()) reflogShas.add(line.trim());
} catch { /* ignore */ }
say(`  distinct shas reachable via reflog --all   ${reflogShas.size}`);
const ch2 = new Map();
for (const s of dead) {
  const hit = [...reflogShas].filter((r) => r.startsWith(s));
  ch2.set(s, hit);
  say(`  ${s.slice(0, 12)}…  reflog hits: ${hit.length}${hit.length ? '  ' + hit.join(' ') : ''}`);
}
say();

// ---------------------------------------------------------------- channel 3: rewrite map artefacts
say('CHANNEL 3 — rewrite-map artefacts on disk (the "missing sha->sha translation" named in the blocker)');
const mapCandidates = [
  join(GITCOMMON, 'filter-repo', 'commit-map'),
  join(GITCOMMON, 'filter-repo', 'ref-map'),
  join(GITCOMMON, 'filter-branch'),
  join(GITCOMMON, 'info', 'grafts'),
  join(GITCOMMON, 'shallow'),
  join(GITCOMMON, 'packed-refs'),
];
const ch3 = new Map();
for (const p of mapCandidates) say(`  ${existsSync(p) ? 'PRESENT' : 'absent '}  ${p}`);
const cm = join(GITCOMMON, 'filter-repo', 'commit-map');
if (existsSync(cm)) {
  const body = readFileSync(cm, 'utf8');
  for (const s of dead) {
    const hit = body.split('\n').filter((l) => l.includes(s));
    ch3.set(s, hit);
    say(`  commit-map ${s.slice(0, 12)}…  lines: ${hit.length}${hit.length ? '  ' + hit[0] : ''}`);
  }
} else {
  say('  commit-map ABSENT — the specific artefact the standing blocker names is genuinely not here.');
}
say();

// ---------------------------------------------------------------- channel 4: dangling objects
say('CHANNEL 4 — dangling/unreachable objects (git fsck --no-progress --dangling)');
let fsckShas = new Set();
let fsckRan = false;
try {
  const t0 = Date.now();
  const res = execFileSync('git', ['fsck', '--no-progress', '--dangling', '--no-reflogs'], {
    encoding: 'utf8', cwd: REPO, maxBuffer: 1 << 28, timeout: 120000, stdio: ['ignore', 'pipe', 'pipe'],
  });
  fsckRan = true;
  for (const l of res.split('\n')) {
    const m = /^dangling \w+ ([0-9a-f]{40})/.exec(l.trim());
    if (m) fsckShas.add(m[1]);
  }
  say(`  fsck completed in ${((Date.now() - t0) / 1000).toFixed(1)}s; dangling objects: ${fsckShas.size}`);
} catch (e) {
  say(`  fsck NOT DRIVEN — ${String(e.message).split('\n')[0]}`);
}
const ch4 = new Map();
for (const s of dead) {
  const hit = [...fsckShas].filter((r) => r.startsWith(s));
  ch4.set(s, hit);
  say(`  ${s.slice(0, 12)}…  dangling hits: ${hit.length}${hit.length ? '  ' + hit.join(' ') : ''}`);
}
say();

// ---------------------------------------------------------------- channel 5: the subject channel
say('CHANNEL 5 — the SUBJECT channel: is a commit subject recorded beside the dead sha, and does it name a live commit?');

// KP/KN for the subject-search reader, registered in the PREREG.
const allCommits = git(['log', '--all', '--format=%H%x09%s']).split('\n').filter(Boolean)
  .map((l) => { const i = l.indexOf('\t'); return { sha: l.slice(0, i), subject: l.slice(i + 1) }; });
say(`  commits reachable from all refs            ${allCommits.length}`);
const kpSubject = git(['log', '-1', '--format=%s']).trim();
const kpSubjHits = allCommits.filter((c) => c.subject === kpSubject);
const knSubject = 'unit-693 sentinel subject that is not a commit';
const knSubjHits = allCommits.filter((c) => c.subject === knSubject);
const kpSubjOk = kpSubjHits.some((c) => c.sha === KP_SHA);
const knSubjOk = knSubjHits.length === 0;
say('  SUBJECT READER CONTROLS');
say(`    KP  HEAD's own subject -> ${kpSubjHits.length} hit(s), contains HEAD: ${kpSubjOk}   ${kpSubjOk ? 'PASS' : 'FAIL'}`);
say(`    KN  sentinel subject   -> ${knSubjHits.length} hit(s)   ${knSubjOk ? 'PASS' : 'FAIL'}`);
say();

const translations = [];
for (const s of dead) {
  const e = pop.get(s);
  const subjects = [...new Set(e.sites.filter((x) => x.subject).map((x) => x.subject))];
  say(`  ${s.slice(0, 12)}…  recorded subject-shaped text beside it: ${subjects.length}`);
  for (const subj of subjects) {
    say(`      recorded: ${JSON.stringify(subj.slice(0, 120))}`);
    const exact = allCommits.filter((c) => c.subject === subj);
    const prefix = allCommits.filter((c) => c.subject.startsWith(subj.slice(0, 40)) || subj.startsWith(c.subject.slice(0, 40)));
    say(`      exact-subject commits: ${exact.length}   40-char-prefix commits: ${prefix.length}`);
    for (const c of [...new Set([...exact, ...prefix])].slice(0, 6)) {
      say(`        candidate ${c.sha}  ${JSON.stringify(c.subject.slice(0, 100))}`);
    }
    // PREREG limit 1: a subject match is a candidate, not an identity. Report whether the
    // candidate's tree contains the path the pin cites.
    const paths = [...new Set(e.sites.filter((x) => x.path).map((x) => x.path))];
    for (const c of [...new Set([...exact, ...prefix])].slice(0, 6)) {
      for (const p of paths) {
        if (p.includes('…')) { say(`        tree check SKIPPED (elided path, cannot resolve): ${p}`); continue; }
        let has = 'no';
        try { git(['cat-file', '-e', `${c.sha}:${p}`]); has = 'YES'; } catch { has = 'no'; }
        say(`        tree ${c.sha.slice(0, 12)}… contains ${p}: ${has}`);
        if (has === 'YES') translations.push({ dead: s, candidate: c.sha, subject: subj, path: p });
      }
    }
    if (paths.length === 0) say('        (no non-elided cited path recorded beside this sha — tree check not applicable)');
  }
}
say();

// ---------------------------------------------------------------- verdict table
const ch1Any = dead.filter((s) => (ch1.get(s) || []).length > 0);
const ch2Any = dead.filter((s) => (ch2.get(s) || []).length > 0);
const ch3Any = dead.filter((s) => (ch3.get(s) || []).length > 0);
const ch4Any = dead.filter((s) => (ch4.get(s) || []).length > 0);
const subjectRecorded = dead.filter((s) => pop.get(s).sites.some((x) => x.subject));

say('VERDICTS');
say(`  P1  ≥1 dead sha has a subject recorded beside it      ${subjectRecorded.length} of ${dead.length}  -> ${subjectRecorded.length >= 1 ? 'HIT' : 'MISS'}`);
say(`  P2  ≥1 recorded subject names exactly one live commit  translations=${translations.length}  -> ${translations.length >= 1 ? 'HIT' : 'MISS'}`);
say(`  P3  dead class reproduces at 2 distinct shas / 8 sites measured ${dead.length} distinct / ${deadSites} sites  -> ${dead.length === 2 && deadSites === 8 ? 'HIT' : 'MISS'}`);
say(`  P4  object-store channels return 0 of the dead shas    ch1=${ch1Any.length} ch2=${ch2Any.length} ch3=${ch3Any.length} ch4=${ch4Any.length}  -> ${ch1Any.length + ch2Any.length + ch3Any.length + ch4Any.length === 0 ? 'HIT' : 'MISS'}`);
say(`  P5  ≥1 dead sha my 12-25 census missed                 see list above vs {e8262ef, 268457d1}  -> ${dead.some((s) => !s.startsWith('e8262ef') && !s.startsWith('268457d1')) ? 'HIT' : 'MISS'}`);
say();
say(`  CONTROLS  existence KP=${kpOk ? 'PASS' : 'FAIL'} KN=${knOk ? 'PASS' : 'FAIL'}  subject KP=${kpSubjOk ? 'PASS' : 'FAIL'} KN=${knSubjOk ? 'PASS' : 'FAIL'}`);
say(`  fsck driven: ${fsckRan}`);

if (translations.length) {
  say();
  say('TRANSLATIONS FOUND (candidate named by subject AND its tree carries the cited path)');
  for (const t of translations) say(`  ${t.dead} -> ${t.candidate}   path ${t.path}`);
}

const controlsOk = kpOk && knOk && kpSubjOk && knSubjOk;
say();
say(controlsOk ? 'CONTROLS OK' : 'CONTROLS FAILED — every figure above is ungraded');
process.exit(controlsOk ? 0 : 1);
