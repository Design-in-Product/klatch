/**
 * POST-HOC 3, labelled as one, committed before it ran. AGAINST MYSELF.
 *
 * Post-hoc 2 reported `K_SRC` at **43** under a write key widened by one hop and cured for quoting.
 * Reading its member list — not its count — exposed a false positive, and it is this unit's own
 * `addendum-grain-reach-and-quoting.mjs`, which calls `writeFileSync` nowhere at all.
 *
 * The mechanism: post-hoc 2's `literalSpans` SKIPS comments without recording them as excluded
 * regions, so a `writeFileSync(` written inside a DOCBLOCK counts as code. Worse, the balanced-paren
 * argument scan then runs out of the unbalanced prose and swallows hundreds of characters of real
 * source below it — which is where the `captures` token it then matched came from. So the quoting
 * cure fixed one half of "text that is not code" and left the other half open: the file exempted
 * from quoting its own key is still convicted by DISCUSSING it
 * ([[feedback_a_declared_blindness_does_not_survive_a_change_of_form]] — same class, changed form).
 *
 * This re-reads the figure with comment spans excluded as well, and reports BOTH, because the
 * published 43 is now known to be an upper bound and saying so is cheaper than leaving it standing.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const say = (s) => { console.log(s); };
const UNIT = 'docs/research/census-capture-publishes-success-only-2026-12-13';

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);

const driverText = readFileSync(`${ROOT}${UNIT}/census-publish-success-only.mjs`, 'utf8');
const sliceKey = (n) => driverText.match(new RegExp(`const ${n} = /(.*)/;`))[1];
const SRC_ACC = sliceKey('K_ACC');
const SRC_WRITE = sliceKey('K_WRITE');
if (SRC_ACC !== String.raw`\b(?:L|OUT|LINES|lines|out|log)\s*\.push\(`
  || SRC_WRITE !== String.raw`writeFileSync\([^)]*captures`) throw new Error('VOID: published key text moved');
const K_ACC = new RegExp(SRC_ACC);
const K_WRITE = new RegExp(SRC_WRITE);

// `withComments` is the difference between post-hoc 2 and this one, and the ONLY difference.
function nonCodeSpans(text, withComments) {
  const spans = []; let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (c === '/' && text[i + 1] === '/') {
      const start = i; while (i < text.length && text[i] !== '\n') i += 1;
      if (withComments) spans.push([start - 1, i + 1]);
      continue;
    }
    if (c === '/' && text[i + 1] === '*') {
      const start = i; i += 2;
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i += 1;
      i += 2;
      if (withComments) spans.push([start - 1, i + 1]);
      continue;
    }
    if (c === "'" || c === '"' || c === '`') {
      const start = i; const q = c; i += 1;
      while (i < text.length) {
        if (text[i] === '\\') { i += 2; continue; }
        if (text[i] === q) { i += 1; break; }
        if (q !== '`' && text[i] === '\n') break;
        i += 1;
      }
      spans.push([start, i]); continue;
    }
    i += 1;
  }
  return spans;
}
const outsideAll = (spans, pos) => !spans.some(([a, b]) => pos > a && pos < b);
function writeCalls(text) {
  const out = []; const re = /writeFileSync\s*\(/g; let m;
  while ((m = re.exec(text)) !== null) {
    let depth = 1; let i = re.lastIndex;
    while (i < text.length && depth > 0) { if (text[i] === '(') depth += 1; else if (text[i] === ')') depth -= 1; i += 1; }
    out.push({ index: m.index, args: text.slice(re.lastIndex, i - 1) });
  }
  return out;
}
function member(text, withComments) {
  const spans = nonCodeSpans(text, withComments);
  let acc = false;
  const ar = new RegExp(SRC_ACC, 'g'); let a;
  while ((a = ar.exec(text)) !== null) if (outsideAll(spans, a.index)) { acc = true; break; }
  if (!acc) return false;
  const binds = []; const br = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*([^;\n]*)/g; let b;
  while ((b = br.exec(text)) !== null) if (/captures/.test(b[2]) && outsideAll(spans, b.index)) binds.push(b[1]);
  for (const call of writeCalls(text)) {
    if (!outsideAll(spans, call.index)) continue;
    if (/captures/.test(call.args)) return true;
    for (const id of binds) if (new RegExp(`\\b${id.replace(/\$/g, '\\$')}\\b`).test(call.args)) return true;
  }
  return false;
}

// KP/KN for the one thing that changed, read before the figure. VOID on failure.
const F_COMMENT = "/** a docblock saying writeFileSync( and talking about captures */\nconst L=[];\nL.push('x');\n";
const F_REAL = "const CAP = join(HERE, 'captures');\nconst L = [];\nL.push('x');\nwriteFileSync(join(CAP, 'a.out'), L.join('\\n'));\n";
const CELLS = [
  ['KP  a docblock mentioning the call IS a member with comments included (the defect)', member(F_COMMENT, false), true],
  ['KPc and is NOT a member once comments are excluded (the cure)', member(F_COMMENT, true), false],
  ['KN  a real one-hop instance is a member either way (comments-in)', member(F_REAL, false), true],
  ['KNc and still a member with comments excluded (the cure preserves it)', member(F_REAL, true), true],
];
let fails = 0;
for (const [label, got, want] of CELLS) {
  const ok = got === want; if (!ok) fails += 1;
  say(`KPKN ${ok ? 'OK  ' : 'FAIL'}  ${label}  (got ${got}, want ${want})`);
}
if (fails > 0) throw new Error(`VOID: ${fails} of ${CELLS.length} cells failed`);
say('');

const DRIVERS = sh('git ls-files docs/research').split('\n').filter((p) => /\.(mjs|mts)$/.test(p));
const texts = new Map(DRIVERS.map((p) => [p, readFileSync(`${ROOT}${p}`, 'utf8')]));
const withC = DRIVERS.filter((p) => member(texts.get(p), false));
const noC = DRIVERS.filter((p) => member(texts.get(p), true));
const dropped = withC.filter((p) => !noC.includes(p));
const added = noC.filter((p) => !withC.includes(p));

say(`population: ${DRIVERS.length}`);
say(`post-hoc 2's figure, comments counted as code: ${withC.length}`);
say(`comments excluded as well:                     ${noC.length}`);
say(`dropped (comment-only false positives): ${dropped.length}`);
for (const p of dropped) say(`   DROPPED ${p}`);
say(`added by excluding comments: ${added.length}`);
for (const p of added) say(`   ADDED ${p}`);
say('');
say('As-published K_SRC for contrast, so all three figures sit in one place:');
say(`   as published (direct write key, quoting counted): ${DRIVERS.filter((p) => K_ACC.test(texts.get(p)) && K_WRITE.test(texts.get(p))).length}`);
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
