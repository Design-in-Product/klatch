/**
 * `unit-683` arm C — POST-HOC, and it exists to REFUTE arm B's own figure rather than to extend it.
 *
 * Arm B printed `SELF-EVIDENTLY DEAD TARGETS: 25` and called it a floor on stale pins. Reading the
 * contexts showed the figure fuses three mechanisms that have nothing to do with each other:
 *
 *   1. **A port, not a pin.** `sweep-probes.mjs` carries a backticked `:3001` seven times. It is
 *      Klatch's dev server port (CLAUDE.md: server `:3001`, client `:5173`). Arm B's key -- a
 *      backticked colon-number inside a comment -- admits it, and arm A's narrowness control did not
 *      catch it because that control tested `http://127.0.0.1:8080`, UNBACKTICKED. The control
 *      covered the shapes its author thought of; the population carried the one he did not.
 *   2. **A cross-file pin.** `geometry-distance-arm.mjs` pins `:1226-1241` into
 *      `probe-recall-tool.mjs`; `verify-expand-reachability.mjs` pins `:622` and `:772` into another
 *      probe's docblock. Past the END of the host file is the correct and expected reading for those
 *      -- they were never claims about the host at all.
 *   3. **An actually stale in-file pin**, which is what the unit is about and what arm A graded by
 *      reading the sentence.
 *
 * So this arm partitions the 45 target lines on two keys that ARE mechanisable -- is the number one
 * of the two known dev ports, and does the pin's own comment block name a file other than its host
 * -- and leaves the residue, which is the only class arm A's sentence-reading method applies to.
 *
 * Declared limits, both of them real:
 *   - The port key is numeric equality against {3001, 5173}, the two ports this repo documents. It
 *     is not a port detector; a backticked `:8080` would read as a pin here.
 *   - The cross-file key reads the pin's own comment BLOCK for another filename. A cross-file pin
 *     whose block names no file (a bare "arm F's docblock, `:622`" with the file named three
 *     paragraphs up) reads as in-file and lands in the residue. Direction: the residue OVER-states.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const out = [];
const say = (s = '') => { out.push(s); console.log(s); };
const KNOWN_PORTS = new Set([3001, 5173]);

function commentLineFlags(src) {
  const blanked = stripSource(src, false);
  return blanked.split('\n').map((l, i) => {
    const raw = src.split('\n')[i];
    return raw.trim() !== '' && l.trim() === '';
  });
}

function pinsIn(src) {
  const commentsBlanked = stripSource(src, false);
  const lineStarts = [0];
  for (let i = 0; i < src.length; i++) if (src[i] === '\n') lineStarts.push(i + 1);
  const lineOf = (idx) => { let lo = 0, hi = lineStarts.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (lineStarts[mid] <= idx) lo = mid; else hi = mid - 1; }
    return lo + 1; };
  const found = [];
  const re = /`:(\d+)(?:-(\d+))?`/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    if (commentsBlanked.slice(m.index, m.index + m[0].length).trim() !== '') continue;
    found.push({ writtenOn: lineOf(m.index), text: m[0], targets: m[2] ? [Number(m[1]), Number(m[2])] : [Number(m[1])] });
  }
  return found;
}

/** The contiguous run of comment lines containing `n`. */
function blockAround(src, n) {
  const isComment = commentLineFlags(src);
  const lines = src.split('\n');
  let a = n - 1, b = n - 1;
  while (a > 0 && isComment[a - 1]) a--;
  while (b < lines.length - 1 && isComment[b + 1]) b++;
  return lines.slice(a, b + 1).join('\n');
}

const dirs = [path.join(REPO, 'scripts'), path.join(REPO, 'scripts/lib')];
const files = [];
for (const d of dirs) for (const f of fs.readdirSync(d)) if (f.endsWith('.mjs')) files.push(path.join(d, f));
files.sort();

const rows = [];
for (const abs of files) {
  const rel = path.relative(REPO, abs);
  const base = path.basename(abs);
  const src = fs.readFileSync(abs, 'utf8');
  const nLines = src.split('\n').length;
  for (const p of pinsIn(src)) {
    const block = blockAround(src, p.writtenOn);
    const named = [...block.matchAll(/`?([\w.-]+\.(?:mjs|mts|ts|tsx|md))`?/g)].map((m) => m[1]).filter((f) => f !== base);
    const namesProbe = /probe-round\d+/.test(block);
    for (const n of p.targets) {
      const kind = KNOWN_PORTS.has(n) ? 'known dev port'
        : (named.length || namesProbe) ? 'cross-file (block names another file)'
        : n > nLines ? 'in-file, PAST END'
        : 'in-file, resolves in range';
      rows.push({ rel, writtenOn: p.writtenOn, text: p.text, n, nLines, kind, named: named.slice(0, 2) });
    }
  }
}

say('=== ARM C (post-hoc) — arm B\'s 25 decomposed; the key is three mechanisms, not one ===');
say('');
const byKind = {};
for (const r of rows) (byKind[r.kind] ??= []).push(r);
for (const [kind, rs] of Object.entries(byKind).sort((a, b) => b[1].length - a[1].length)) {
  say(`${String(rs.length).padStart(3)}  ${kind}`);
}
say('');
say(`total target lines: ${rows.length}`);
say('');
for (const [kind, rs] of Object.entries(byKind)) {
  say(`--- ${kind}`);
  for (const r of rs) say(`    ${r.rel}  ${r.text} on :${r.writtenOn} -> :${r.n} (host has ${r.nLines} lines)${r.named.length ? `  names: ${r.named.join(', ')}` : ''}`);
  say('');
}
say('The residue -- "in-file, PAST END" plus "in-file, resolves in range" -- is the only class arm A\'s');
say('method applies to, and arm A graded two of them by reading their sentences: the `:605-606` pin is');
say('STALE and lands in another refusal, the `:253` pin is CORRECT. Every other member of the residue');
say('is UNGRADED here, not graded clean.');

fs.writeFileSync(path.join(HERE, 'captures', 'arm-c-decomposition.out'), `${out.join('\n')}\n`);
