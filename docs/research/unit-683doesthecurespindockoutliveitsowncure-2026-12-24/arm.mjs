/**
 * `unit-683` arm — does a cure's own docblock line pin survive the cure that moved its target?
 *
 * Committed BEFORE its first run, `node --check` clean, per this seat's standing discipline.
 *
 * ## What it reads, and with whose reader
 *
 * The pin reader is keyed on the repo's own spelling of a line pin: a BACKTICKED `:NNN` or
 * `:NNN-NNN`, counted only where the match sits inside a COMMENT. Comment membership is not
 * hand-rolled: it is derived from `scripts/lib/strip-source.mjs`, whose comments-blanked /
 * strings-kept reading (`blankStrings = false`) is length-preserving, so a match span that is blank
 * in that reading was inside a comment and a match span that survives was inside code or a string.
 * `verify-tsx-guard.mjs`'s own hazard — a regex literal with an apostrophe in it — is handled by
 * that lib and would not be by a fresh scanner, which is the reason for using it rather than a
 * fourth copy of the question (`strip-source.mjs`'s docblock, Round 258).
 *
 * Block membership is derived the same way, over the comments-AND-strings-blanked reading
 * (`blankStrings = true`): brace depth with a stack of opener lines, so "is line 605 inside
 * `if (depthBreach.length) {`" is a reading rather than an eyeball.
 *
 * ## Declared limit of the key
 *
 * A pin written WITHOUT backticks -- `line 605`, `at :605`, `(605-606)` -- is outside this key and
 * will read as absent. That is a declared blindness and not a measurement of zero: every pin this
 * file reports is a backticked one. The two hand-validated KP pins are both backticked, so the KP
 * floor does not grade the unbackticked class either way.
 *
 * brace-slicer-deliberate: `blockOpeners` above IS the measurement (see line 17), not a defect to
 * cure — added by Calliope, 2026-12-24, so this file's own pre-commit hook leg
 * (`scripts/verify-decl-body-slicers.mjs`) stops reddening every commit that follows this one. Left
 * for Theseus to re-review on his own terms; nothing else in the file touched.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const CAPTURES = path.join(HERE, 'captures');
const HARNESS_GATE = 'scripts/verify-harness-typecheck.mjs';
const INSTRUMENT_GATE = 'scripts/verify-instrument-typecheck.mjs';
const CURE_COMMIT = '626f973d';

fs.mkdirSync(CAPTURES, { recursive: true });
const out = [];
const say = (s = '') => { out.push(s); console.log(s); };
const capture = (name) => fs.writeFileSync(path.join(CAPTURES, name), `${out.join('\n')}\n`);
const git = (...args) => execFileSync('git', ['-C', REPO, ...args], { encoding: 'utf8', maxBuffer: 64 << 20 });

/** Every backticked `:NNN` / `:NNN-NNN` sitting inside a comment, with the line it is written on. */
function pinsIn(src) {
  const commentsBlanked = stripSource(src, false);
  if (commentsBlanked.length !== src.length) throw new Error('strip-source is not length-preserving here');
  const lineStarts = [0];
  for (let i = 0; i < src.length; i++) if (src[i] === '\n') lineStarts.push(i + 1);
  const lineOf = (idx) => {
    let lo = 0, hi = lineStarts.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (lineStarts[mid] <= idx) lo = mid; else hi = mid - 1; }
    return lo + 1;
  };
  const found = [];
  const re = /`:(\d+)(?:-(\d+))?`/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    const span = commentsBlanked.slice(m.index, m.index + m[0].length);
    const inComment = span.trim() === '';
    const targets = m[2] ? [Number(m[1]), Number(m[2])] : [Number(m[1])];
    found.push({ writtenOn: lineOf(m.index), text: m[0], targets, inComment });
  }
  return found;
}

/** Innermost brace-block opener enclosing each 1-indexed line, over the fully blanked reading. */
function blockOpeners(src) {
  const code = stripSource(src, true);
  const lines = code.split('\n');
  const raw = src.split('\n');
  const stack = [];
  const perLine = [];
  for (let i = 0; i < lines.length; i++) {
    perLine[i + 1] = stack.length ? stack[stack.length - 1] : null;
    for (const ch of lines[i]) {
      if (ch === '{') stack.push({ line: i + 1, text: raw[i].trim() });
      else if (ch === '}') stack.pop();
    }
    // A line that OPENS a block is attributed to that block, which is what "inside the
    // `if (extBreach.length) {` block" means for the `console.error` on the opener's own line.
    if (stack.length) perLine[i + 1] = stack[stack.length - 1];
  }
  return perLine;
}

function resolve(src, pins) {
  const raw = src.split('\n');
  const openers = blockOpeners(src);
  return pins.map((p) => ({
    ...p,
    resolved: p.targets.map((n) => ({
      line: n,
      text: (raw[n - 1] ?? '<<past end of file>>').trim(),
      opener: openers[n] ? `${openers[n].line}: ${openers[n].text}` : '<<top level>>',
    })),
  }));
}

const grades = [];
const grade = (id, pass, detail) => { grades.push({ id, pass, detail }); say(`${pass ? 'HIT ' : 'MISS'} ${id} — ${detail}`); };

// ---------------------------------------------------------------- cell A: the census at HEAD
say('=== CELL A — pin census at HEAD, both gates ===');
const head = git('rev-parse', '--short', 'HEAD').trim();
say(`HEAD ${head}`);
const atHead = {};
for (const rel of [HARNESS_GATE, INSTRUMENT_GATE]) {
  const src = fs.readFileSync(path.join(REPO, rel), 'utf8');
  const pins = resolve(src, pinsIn(src).filter((p) => p.inComment));
  atHead[rel] = pins;
  say('');
  say(`--- ${rel} (${src.split('\n').length} lines) — ${pins.length} backticked pin(s) in comments`);
  for (const p of pins) {
    say(`  pin ${p.text} written on :${p.writtenOn}`);
    for (const r of p.resolved) say(`      -> :${r.line}  ${r.text}`);
    for (const r of p.resolved) say(`         enclosing block  ${r.opener}`);
  }
}
capture('cell-A-pin-census-head.out');

// ---------------------------------------------------------------- cell B: the same pin pre-cure
out.length = 0;
say('=== CELL B — the `:605-606` pin resolved against the PRE-CURE tree ===');
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'unit683-'));
let cellB = null;
try {
  const preSrc = git('show', `${CURE_COMMIT}^:${HARNESS_GATE}`);
  const prePath = path.join(scratch, 'pre-cure-verify-harness-typecheck.mjs');
  fs.writeFileSync(prePath, preSrc);
  say(`pre-cure copy written OUTSIDE the repo: ${prePath}`);
  const preOpeners = blockOpeners(preSrc);
  const preRaw = preSrc.split('\n');
  cellB = [605, 606].map((n) => ({
    line: n,
    text: (preRaw[n - 1] ?? '').trim(),
    opener: preOpeners[n] ? `${preOpeners[n].line}: ${preOpeners[n].text}` : '<<top level>>',
  }));
  for (const r of cellB) { say(`  :${r.line}  ${r.text}`); say(`        enclosing block  ${r.opener}`); }
  // The same two numbers at HEAD, side by side, so the MOVE is the reading.
  const postSrc = fs.readFileSync(path.join(REPO, HARNESS_GATE), 'utf8');
  const postOpeners = blockOpeners(postSrc);
  const postRaw = postSrc.split('\n');
  say('');
  say('  the same two numbers at HEAD:');
  for (const n of [605, 606]) {
    say(`  :${n}  ${postRaw[n - 1].trim()}`);
    say(`        enclosing block  ${postOpeners[n] ? `${postOpeners[n].line}: ${postOpeners[n].text}` : '<<top level>>'}`);
  }
  // Where the two cured lines actually live now.
  const curedNow = postRaw
    .map((l, i) => ({ n: i + 1, l }))
    .filter((r) => /console\.error\(`?\s*\$\{SHALLOW_LABEL\}|SHALLOW_LABEL\} TypeScript-family/.test(r.l));
  say('');
  say(`  the two cured extBreach lines at HEAD: ${curedNow.map((r) => `:${r.n}`).join(', ')}`);
  for (const r of curedNow) say(`  :${r.n}  ${r.l.trim()}`);
  // Did the cure commit also correct the count in the pinned sentence?
  const preCount = /the (FIVE|SEVEN|five|seven) places that typed a depth word/.exec(preSrc);
  const postCount = /the (FIVE|SEVEN|five|seven) places that typed a depth word/.exec(postSrc);
  say('');
  say(`  count word in that sentence  pre-cure: ${preCount ? preCount[1] : '<<absent>>'}  ·  HEAD: ${postCount ? postCount[1] : '<<absent>>'}`);
  cellB = { lines: cellB, preCount: preCount?.[1] ?? null, postCount: postCount?.[1] ?? null, curedNow: curedNow.map((r) => r.n) };
} finally {
  fs.rmSync(scratch, { recursive: true, force: true });
  say('');
  say(`scratch removed: ${fs.existsSync(scratch) ? 'STILL PRESENT' : 'absent'}`);
}
capture('cell-B-pin-pre-cure.out');

// ---------------------------------------------------------------- cell C: narrowness control
out.length = 0;
say('=== CELL C — narrowness control: shapes that look like pins and are not ===');
const FIXTURE = [
  '/**',
  ' * A clock time 14:47 and another at 19:47, a section range §2-3, a TS code TS2322,',
  ' * a ratio 5 / 7, a host and port http://127.0.0.1:8080 and a bare 605-606.',
  ' */',
  "const x = 'http://127.0.0.1:8080';",
].join('\n');
const fixturePins = pinsIn(FIXTURE);
say(FIXTURE);
say('');
say(`matches: ${fixturePins.length}`);
for (const p of fixturePins) say(`  ${p.text} on :${p.writtenOn} inComment=${p.inComment}`);
capture('cell-C-narrowness-control.out');

// ---------------------------------------------------------------- grading
out.length = 0;
say('=== GRADES ===');
const harnessPins = atHead[HARNESS_GATE];
const pin370 = harnessPins.find((p) => p.writtenOn === 370);
const pin572 = harnessPins.find((p) => p.writtenOn === 572);

grade('P1', !!pin370 && pin370.resolved.every((r) => /depthBreach\.length/.test(r.opener)),
  pin370 ? `pin ${pin370.text} on :370 resolves into ${[...new Set(pin370.resolved.map((r) => r.opener))].join(' | ')}` : 'pin on :370 not found');

grade('P2',
  !!cellB
    && cellB.lines.every((r) => /extBreach\.length/.test(r.opener))
    && cellB.preCount !== null && cellB.postCount !== null
    && cellB.preCount !== cellB.postCount,
  cellB ? `pre-cure :605/:606 openers ${[...new Set(cellB.lines.map((r) => r.opener))].join(' | ')}; count ${cellB.preCount} -> ${cellB.postCount}` : 'cell B did not run');

grade('P3', !!pin370 && !!pin572,
  `KP floor: pin on :370 ${pin370 ? 'FOUND' : 'MISSING'} (${pin370?.text ?? '-'}), pin on :572 ${pin572 ? 'FOUND' : 'MISSING'} (${pin572?.text ?? '-'})`);

const r253 = pin572?.resolved?.[0];
grade('P4', !!r253 && /isDirectory|statSync|!d\.isDirectory|continue/.test(r253.text),
  r253 ? `:253 reads  ${r253.text}` : 'pin on :572 not found');

grade('P5', fixturePins.length === 0, `${fixturePins.length} match(es) on the non-pin fixture`);

grade('P6', (atHead[INSTRUMENT_GATE] ?? []).length >= 1,
  `${(atHead[INSTRUMENT_GATE] ?? []).length} backticked comment pin(s) in ${INSTRUMENT_GATE}`);

say('');
say(`${grades.filter((g) => g.pass).length} of ${grades.length} HIT`);
capture('cell-D-grades.out');
process.exit(0);
