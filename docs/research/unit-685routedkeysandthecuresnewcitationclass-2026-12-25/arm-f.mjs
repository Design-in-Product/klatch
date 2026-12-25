/**
 * `unit-685` arm F — POST-HOC, and it exists to decide whether arm D's port figures indict HIS RULE
 * or MY SPELLING OF IT.
 *
 * Arm D's block-level port test was `/https?|localhost|127\.0\.0\.1|PORT/` -- the four tokens he
 * named, unanchored. It bucketed the historical `:605-606` citation in the harness gate as a PORT.
 * The reason, found by hand after the run: the pin's contiguous comment block reaches
 * `scripts/verify-harness-typecheck.mjs:401`, which contains the English word **"REPORTS"**, and
 * `/PORT/` matches the letters P-O-R-T inside it.
 *
 * He wrote `PORT` as a TOKEN. An implementer who anchors it gets a different key. So this arm runs
 * exactly one variable: `/PORT/` becomes `/\bPORT\b/`, everything else held. Whatever moves is mine
 * to own; whatever stays is his rule's.
 *
 * Declared limit: this still does not make the key right. It measures attribution, not accuracy.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const out = [];
const say = (s = '') => { out.push(s); console.log(s); };

const LOOSE = /https?|localhost|127\.0\.0\.1|PORT/;          // arm D, as driven
const ANCHORED = /\bhttps?\b|\blocalhost\b|127\.0\.0\.1|\bPORT\b/; // one variable changed
const BASENAME_RE = /(?<![\w./])(?:[\w.-]+\/)*[A-Za-z0-9_][\w-]*\.(?:mjs|mts|ts|tsx|md)\b/g;
const HOST_ADJACENT_RE = /(https?:\/\/|localhost|127\.0\.0\.1|\bPORT\b)[^\n]{0,12}$/;
const KNOWN_PORTS = new Set([3001, 5173]);

function commentLineFlags(src) {
  const blanked = stripSource(src, false);
  const rawLines = src.split('\n');
  return blanked.split('\n').map((l, i) => rawLines[i].trim() !== '' && l.trim() === '');
}
function pinsIn(src) {
  const commentsBlanked = stripSource(src, false);
  const lineStarts = [0];
  for (let i = 0; i < src.length; i++) if (src[i] === '\n') lineStarts.push(i + 1);
  const lineOf = (idx) => { let lo = 0, hi = lineStarts.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (lineStarts[mid] <= idx) lo = mid; else hi = mid - 1; }
    return lo + 1; };
  const found = []; const re = /`:(\d+)(?:-(\d+))?`/g; let m;
  while ((m = re.exec(src)) !== null) {
    if (commentsBlanked.slice(m.index, m.index + m[0].length).trim() !== '') continue;
    found.push({ writtenOn: lineOf(m.index), text: m[0], left: src.slice(Math.max(0, m.index - 32), m.index),
      targets: m[2] ? [Number(m[1]), Number(m[2])] : [Number(m[1])] });
  }
  return found;
}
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
    const named = [...block.matchAll(BASENAME_RE)].map((m) => m[0]).filter((f) => path.basename(f) !== base);
    const namesProbe = /probe-round\d+/.test(block);
    const hostAdj = HOST_ADJACENT_RE.test(p.left);
    const kindUnder = (portTest) => (portTest || hostAdj) ? 'port (context token)'
      : (named.length || namesProbe) ? 'cross-file (basename rule)' : null;
    const loose = LOOSE.test(block); const anch = ANCHORED.test(block);
    for (const n of p.targets) {
      const resolve = (k) => k ?? (n > nLines ? 'in-file, PAST END' : 'in-file, resolves in range');
      rows.push({ rel, base, writtenOn: p.writtenOn, text: p.text, n,
        loose, anch,
        kindLoose: resolve(kindUnder(loose)), kindAnch: resolve(kindUnder(anch)),
        looseWhy: loose ? (block.match(LOOSE) || [''])[0] : '', anchWhy: anch ? (block.match(ANCHORED) || [''])[0] : '' });
    }
  }
}

say('=== ARM F (post-hoc) — is arm D\'s port figure his rule, or my unanchored spelling of it? ===');
say('');
say(`LOOSE    (arm D, as driven): ${LOOSE}`);
say(`ANCHORED (one variable):     ${ANCHORED}`);
say(`population: ${rows.length} pin target lines`);
say('');
const portLoose = rows.filter((r) => r.kindLoose.startsWith('port'));
const portAnch = rows.filter((r) => r.kindAnch.startsWith('port'));
say(`rows bucketed PORT under LOOSE:    ${portLoose.length}`);
say(`rows bucketed PORT under ANCHORED: ${portAnch.length}`);
say('');
say('--- every row the anchoring MOVES, with the substring that fired');
const movedF = rows.filter((r) => r.kindLoose !== r.kindAnch);
for (const r of movedF) say(`    ${r.rel} ${r.text} on :${r.writtenOn} -> :${r.n}   LOOSE fired on "${r.looseWhy}"  [${r.kindLoose}] ==> [${r.kindAnch}]`);
say(`    rows moved: ${movedF.length}`);
say('');
say('--- precision/recall of the ANCHORED token key against the two documented dev ports');
const truePorts = rows.filter((r) => KNOWN_PORTS.has(r.n));
const tp = portAnch.filter((r) => KNOWN_PORTS.has(r.n)).length;
say(`    rows whose target IS a documented dev port number (3001/5173): ${truePorts.length}`);
say(`    of those, bucketed port by the ANCHORED key: ${tp}`);
say(`    rows bucketed port by the ANCHORED key whose target is NOT one: ${portAnch.length - tp}`);
say('');
say('--- the harness-gate rows under both spellings (P2\'s attribution)');
for (const r of rows.filter((r) => r.base === 'verify-harness-typecheck.mjs')) {
  say(`    ${r.text} on :${r.writtenOn} -> :${r.n}   LOOSE "${r.looseWhy || '-'}" [${r.kindLoose}]   ANCHORED "${r.anchWhy || '-'}" [${r.kindAnch}]`);
}

fs.writeFileSync(path.join(HERE, 'captures', 'arm-f-attribution.out'), `${out.join('\n')}\n`);
