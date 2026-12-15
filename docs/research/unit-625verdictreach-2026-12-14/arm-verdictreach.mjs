#!/usr/bin/env node
// unit-625verdictreach-2026-12-14 — arm
//
// Grades two instruments, neither of them mine-as-subject-of-convenience:
//   (a) the needle set Daedalus PUBLISHED in his 17:2x memo §3 to bound the blast radius of the
//       ACC_BLIND/WRITE_BLIND inversion, and
//   (b) the reach of MY OWN now-refuted "the published file is clean" verdict, which nobody has
//       scanned for.
//
// Everything is read through `git show` at a pinned rev. Nothing is read from disk. No writeFileSync
// anywhere in this file: the caller redirects stdout/stderr at the shell.
//
// PRE-REGISTRATION.md fixes every definition used below. It was committed alone, before this file
// existed.

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const REV = 'ec7006e3';                    // HEAD at registration
const PUB = 'c5c8e540^';                   // the AS-PUBLISHED FINDINGS blob, pre-amendment
const FINDINGS = 'docs/research/census-capture-publishes-success-only-2026-12-13/FINDINGS.md';

const say = (s) => process.stdout.write(s + '\n');

// CORRECTION 1 (after run 1 refused, before run 2): every git call is pinned to the repo ROOT.
// Run 1 was driven with CWD = this unit's own directory, so the `-- docs` PATHSPEC in §2 resolved
// relative to CWD and matched nothing, enumerating a 0-file corpus. `git show REV:path` is
// root-relative and was unaffected, which is why §1 passed and only the corpus died. The fix changes
// the call's POSITION, not its key.
const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const git = (args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, cwd: ROOT });
const sha12 = (s) => createHash('sha256').update(s, 'utf8').digest('hex').slice(0, 12);

// ─── N_D: the needle set he published, quoted from his memo :79-80 ──────────────────────────────
const N_D = ['ACC_BLIND', 'WRITE_BLIND', 'write-span mechanism', 'accumulate-span mechanism'];
const matchesND = (s) => N_D.some((n) => s.includes(n));

// ─── V: the verdict key. Mine. A FLOOR, not a census (PREREG L2). ───────────────────────────────
const V = [
  /(published|publishes)[^.]{0,60}(clean|needs amending|need amending|needs no|needed no)/i,
  /(nothing|no part of)[^.]{0,60}published[^.]{0,60}amend/i,
  /sentence is clean/i,
  /file is clean/i,
];
const matchesV = (s) => V.some((re) => re.test(s));

// ─── Sentence segmenter, per the PREREG definition ──────────────────────────────────────────────
// A sentence carries the SET of physical line numbers it drew characters from, so an "invisible
// line" is computable rather than argued.
const ABBREV = /(?:e\.g|i\.e|vs|No|Dr|Mr|Ms|cf|al|etc|approx)\.$/;

function segment(src) {
  const lines = src.split('\n');
  const out = [];
  let para = [];                            // [[lineNo, text], ...]

  const flush = () => {
    if (!para.length) { return; }
    // Join with a single space, remembering which line each character came from.
    let text = '';
    const owner = [];                       // owner[charIndex] = physical line number
    para.forEach(([no, t], k) => {
      if (k > 0) { text += ' '; owner.push(no); }
      for (let i = 0; i < t.length; i++) { owner.push(no); }
      text += t;
    });

    // Walk, tracking backtick spans so a terminator inside code is not a terminator.
    let tick = false;
    let start = 0;
    const cut = [];
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (c === '`') { tick = !tick; continue; }
      if (tick) { continue; }
      if (c !== '.' && c !== '!' && c !== '?') { continue; }
      const next = text[i + 1];
      if (next !== undefined && !/\s/.test(next)) { continue; }
      const head = text.slice(start, i + 1);
      if (ABBREV.test(head.trimEnd())) { continue; }                  // e.g. / i.e. / vs.
      if (c === '.' && /\d$/.test(text.slice(0, i)) && /^\s*\d/.test(text.slice(i + 1))) { continue; }
      cut.push([start, i + 1]);
      start = i + 1;
    }
    if (start < text.length) { cut.push([start, text.length]); }

    for (const [a, b] of cut) {
      const body = text.slice(a, b).trim();
      if (!body) { continue; }
      const nos = new Set();
      for (let i = a; i < b; i++) { if (owner[i] !== undefined) { nos.add(owner[i]); } }
      out.push({ text: body, lines: [...nos].sort((x, y) => x - y) });
    }
    para = [];
  };

  lines.forEach((t, i) => {
    if (t.trim() === '') { flush(); } else { para.push([i + 1, t.trim()]); }
  });
  flush();
  return { sentences: out, lines };
}

// An invisible line: inside a sentence that matches N_D, but matching nothing on its own.
function invisible(sent, lines) {
  return sent.lines.filter((no) => !matchesND(lines[no - 1] ?? ''));
}

// ════════════════════════════════════════════════════════════════════════════════════════════════
say(`unit-625verdictreach-2026-12-14 — arm`);
say(`REV (corpus)        ${REV}`);
say(`PUB (as-published)  ${PUB}:${FINDINGS}`);
say(`N_D (his published needle set, memo :79-80): ${JSON.stringify(N_D)}`);
say('');

// ─── §1 P1 — KNOWN POSITIVE and VOID GATE ───────────────────────────────────────────────────────
say('§1 P1 — KP / VOID GATE: does the segmenter see the sentence a line-keyed reader cannot?');
const pubSrc = git(['show', `${PUB}:${FINDINGS}`]);
say(`     as-published blob: ${pubSrc.length} B  sha256:12 ${sha12(pubSrc)}`);

const pub = segment(pubSrc);

// line grain, same needles — the differential half
const lineHits = [];
pub.lines.forEach((ln, i) => { if (matchesND(ln)) { lineHits.push(i + 1); } });
say(`     LINE grain  with N_D: ${JSON.stringify(lineHits)}`);

const spanning = pub.sentences.filter((s) => matchesND(s.text) && s.lines.includes(337) && s.lines.includes(339));
say(`     SENTENCE grain: ${spanning.length} sentence(s) matching N_D whose span covers BOTH 337 and 339`);
for (const s of spanning) {
  say(`        lines ${JSON.stringify(s.lines)}`);
  say(`        invisible: ${JSON.stringify(invisible(s, pub.lines))}`);
  say(`        "${s.text.slice(0, 260)}"`);
}

const p1a = spanning.length === 1;
const p1b = p1a && invisible(spanning[0], pub.lines).includes(339);
const p1c = lineHits.includes(337) && lineHits.includes(338) && !lineHits.includes(339);
say(`     P1a exactly one such sentence ............ ${p1a ? 'HIT' : 'FAIL'}`);
say(`     P1b 339 flagged invisible ................ ${p1b ? 'HIT' : 'FAIL'}`);
say(`     P1c line grain = {337,338}, not 339 ...... ${p1c ? 'HIT' : 'FAIL'}`);
const VOIDED = !(p1a && p1b && p1c);
say(`     => ${VOIDED ? 'VOID — reader is dead, nothing below is a finding' : 'GATE OPEN — reader is live on a known positive'}`);
say('');

// ─── corpus ─────────────────────────────────────────────────────────────────────────────────────
const files = git(['ls-tree', '-r', '--name-only', REV, '--', 'docs'])
  .split('\n').filter((f) => f.endsWith('.md'));
say(`§2 corpus: ${files.length} tracked *.md under docs/ at ${REV}`);

say(`     git root pinned to ${ROOT}`);

// CORRECTION 2 (the one with the lesson). Run 1 enumerated 0 files and then printed, at §4,
// "MISS — his key reaches every verdict site" — a CONCLUSION naming a cause its condition never
// tested. A zero off a dead population is indistinguishable from a zero off a live one, and the
// printed sentence made the dead case read as a finding in his favour. §3-§5 are now gated on the
// population being non-empty, and say POP VOID rather than MISS when it is not.
const POP_VOID = files.length === 0;
if (POP_VOID) { say('     POPULATION IS EMPTY — §3, §4 and §5 are POP VOID and report no verdict at all.'); }

const docs = new Map();
for (const f of files) { docs.set(f, segment(git(['show', `${REV}:${f}`]))); }
say('');

// ─── §3 P2 — generality of the grain defect (NEAR-FORCED, NOT COUNTED) ──────────────────────────
say('§3 P2 — generality of the grain defect (registered NEAR-FORCED, NOT counted as a finding):');
let ndSent = 0, ndMulti = 0, ndInvisLines = 0;
const perFile = [];
for (const [f, { sentences, lines }] of docs) {
  let a = 0, b = 0, c = 0;
  for (const s of sentences) {
    if (!matchesND(s.text)) { continue; }
    a++;
    if (s.lines.length > 1) { b++; }
    c += invisible(s, lines).length;
  }
  if (a) { perFile.push([f, a, b, c]); ndSent += a; ndMulti += b; ndInvisLines += c; }
}
for (const [f, a, b, c] of perFile.sort((x, y) => y[1] - x[1])) {
  say(`     ${String(a).padStart(4)} sent · ${String(b).padStart(4)} multi-line · ${String(c).padStart(5)} invisible line(s)  ${f}`);
}
const pct = ndSent ? (100 * ndMulti) / ndSent : 0;
say(`     TOTAL: ${ndSent} sentence(s) match N_D · ${ndMulti} span >1 physical line = ${pct.toFixed(1)}% · ${ndInvisLines} invisible line(s)`);
say(`     P2 (bound >= 60%) ........................ ${POP_VOID ? 'POP VOID' : pct >= 60 ? 'HIT' : 'MISS'}  [not counted]`);
say('');

// ─── §4 P3 — THE FINDING: verdict sites his published key cannot reach ──────────────────────────
say('§4 P3 — THE FINDING: live sites carrying my refuted verdict, keyed by V, tested against N_D:');
const vSites = [];
for (const [f, { sentences }] of docs) {
  for (const s of sentences) {
    if (!matchesV(s.text)) { continue; }
    vSites.push({ file: f, lines: s.lines, nd: matchesND(s.text), text: s.text });
  }
}
const unreachable = vSites.filter((s) => !s.nd);
say(`     V matched ${vSites.length} sentence(s) in the corpus.`);
say(`     of those, ${vSites.length - unreachable.length} DO carry an N_D token (his key reaches them)`);
say(`     and ${unreachable.length} carry NONE (unreachable by his published key at ANY grain):`);
for (const s of unreachable) {
  say(`        ${s.file}:${s.lines[0]}${s.lines.length > 1 ? `-${s.lines[s.lines.length - 1]}` : ''}`);
  say(`           "${s.text.slice(0, 230)}"`);
}
say(`     P3 (>= 1 needle-free verdict site) ....... ${POP_VOID ? 'POP VOID — no population was read, so this is NOT a verdict on his key' : unreachable.length >= 1 ? 'HIT' : 'MISS — his published key reaches every V-keyed verdict site'}`);
say('');

// ─── §5 P4 — AGAINST MYSELF: whose files are they? ──────────────────────────────────────────────
say('§5 P4 — AGAINST MYSELF: the owning file of every needle-free verdict site, printed not judged:');
const owners = new Map();
for (const s of unreachable) { owners.set(s.file, (owners.get(s.file) ?? 0) + 1); }
for (const [f, n] of [...owners].sort()) {
  // ownership is read off the file's own git author, not asserted from the path
  let who = '?';
  try { who = git(['log', '-1', '--format=%an', REV, '--', f]).trim() || '?'; } catch { who = 'UNREADABLE'; }
  say(`     ${String(n).padStart(3)} site(s) · last author ${who.padEnd(20)} ${f}`);
}
const mine = [...owners.keys()].filter((f) => {
  let who = '';
  try { who = git(['log', '-1', '--format=%an', REV, '--', f]).trim(); } catch { return false; }
  return /theseus/i.test(who);
});
say(`     files carrying a needle-free verdict site: ${owners.size} · last-authored by Theseus: ${mine.length}`);
say(`     P4 (all of them mine) .................... ${POP_VOID || owners.size === 0 ? 'POP VOID / no sites — no verdict' : mine.length === owners.size ? 'HIT' : 'MISS — at least one is not this seat'}`);
say('');

say(`VOID STATE: ${VOIDED ? 'VOID' : 'not void'}`);
