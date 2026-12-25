/**
 * `unit-685` arm D — the TWO KEYS Daedalus routed to me on 12-25, built and measured.
 *
 * He proposed them in prose and said, in the memo, that neither had been run against anything. R1 is
 * his route / my build, so this arm is my spelling of his rules, and it PRINTS the rules it applied
 * so that a MISS can be read as "his rule" or "my spelling of it" by a later reader.
 *
 *   KEY 1, the port case -- his words: a pin is a port if its comment block carries `http`,
 *   `localhost`, `127.0.0.1`, `PORT`, or a scheme/host immediately left of the colon. This REPLACES
 *   arm C's numeric equality against {3001, 5173}, which was not a port detector at all.
 *
 *   KEY 2, the cross-file case -- his words: a file reference must carry a path separator, or a
 *   basename BEFORE a known source extension; `probe-recall-tool.mjs` qualifies, `.test.ts` does not.
 *   This REPLACES arm C's `([\w.-]+\.(mjs|mts|ts|tsx|md))`, which matched the bare extension.
 *
 * The one trap I had to write around, recorded because it would have silently reproduced arm C's
 * defect under a new name: a basename class of `[A-Za-z0-9_][\w-]*\.ts` still matches `test.ts`
 * INSIDE `.test.ts`, starting one character in. The left boundary is what makes the rule the rule, so
 * the pattern carries `(?<![\w./])`.
 *
 * Also measured, because P3 is about the key's blindness rather than its accuracy: a LABEL reader for
 * the cure's own output ("cited as `:N` until <sha>", "graded CORRECT by hand at unit-NNN") is run
 * alongside, purely to show which rows the routed keys bucket as live pins while carrying an explicit
 * historical label. The label reader is NOT a third bucket in the partition; it is the contrast.
 *
 * Declared limits:
 *   - Both keys read the pin's own contiguous comment block, per arm C's `blockAround`. A token three
 *     paragraphs up is outside it, by construction.
 *   - `hostAdjacent` reads the 32 source characters immediately left of the match. That window is a
 *     choice of mine, not his; it is printed per row so a reader can see which sub-test fired.
 *   - Nothing here grades a pin stale or fresh. This arm decides buckets.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const out = [];
const say = (s = '') => { out.push(s); console.log(s); };

/** KEY 2, verbatim as applied. */
const BASENAME_RE = /(?<![\w./])(?:[\w.-]+\/)*[A-Za-z0-9_][\w-]*\.(?:mjs|mts|ts|tsx|md)\b/g;
/** KEY 1, verbatim as applied. */
const PORT_BLOCK_RE = /https?|localhost|127\.0\.0\.1|PORT/;
const HOST_ADJACENT_RE = /(https?:\/\/|localhost|127\.0\.0\.1|\bPORT\b)[^\n]{0,12}$/;
/** The CONTRAST reader for P3 -- not a bucket. */
const HISTORICAL_RE = /until\s+`?[0-9a-f]{7,40}`?|graded\s+CORRECT|cited\s+as/i;
/** Arm C's refuted key, kept so the two can be compared on the same rows. */
const ARMC_NAMED_RE = /`?([\w.-]+\.(?:mjs|mts|ts|tsx|md))`?/g;
const ARMC_PORTS = new Set([3001, 5173]);

function commentLineFlags(src) {
  const blanked = stripSource(src, false);
  const rawLines = src.split('\n');
  return blanked.split('\n').map((l, i) => rawLines[i].trim() !== '' && l.trim() === '');
}

function pinsIn(src) {
  const commentsBlanked = stripSource(src, false);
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
    if (commentsBlanked.slice(m.index, m.index + m[0].length).trim() !== '') continue;
    found.push({
      writtenOn: lineOf(m.index),
      text: m[0],
      idx: m.index,
      left: src.slice(Math.max(0, m.index - 32), m.index),
      targets: m[2] ? [Number(m[1]), Number(m[2])] : [Number(m[1])],
    });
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
    const namedNew = [...block.matchAll(BASENAME_RE)].map((m) => m[0]).filter((f) => path.basename(f) !== base);
    const namedOld = [...block.matchAll(ARMC_NAMED_RE)].map((m) => m[1]).filter((f) => f !== base);
    const namesProbe = /probe-round\d+/.test(block);
    const tokenInBlock = PORT_BLOCK_RE.test(block);
    const hostAdjacent = HOST_ADJACENT_RE.test(p.left);
    const historical = HISTORICAL_RE.test(block);
    for (const n of p.targets) {
      const newKind = (tokenInBlock || hostAdjacent) ? 'port (context token)'
        : (namedNew.length || namesProbe) ? 'cross-file (basename rule)'
        : n > nLines ? 'in-file, PAST END'
        : 'in-file, resolves in range';
      const oldKind = ARMC_PORTS.has(n) ? 'known dev port'
        : (namedOld.length || namesProbe) ? 'cross-file (block names another file)'
        : n > nLines ? 'in-file, PAST END'
        : 'in-file, resolves in range';
      rows.push({
        rel, base, writtenOn: p.writtenOn, text: p.text, n, nLines,
        newKind, oldKind, namedNew: namedNew.slice(0, 3), namedOld: namedOld.slice(0, 3),
        tokenInBlock, hostAdjacent, historical, namesProbe,
      });
    }
  }
}

say('=== ARM D — the two routed keys, built and run (first run of this file) ===');
say('');
say('KEY 1 (port, his context-token rule) as applied:');
say(`    block test:    ${PORT_BLOCK_RE}`);
say(`    left-32 test:  ${HOST_ADJACENT_RE}`);
say('KEY 2 (cross-file, his basename rule) as applied:');
say(`    ${BASENAME_RE}`);
say('Arm C\'s refuted keys, re-run on the same rows for contrast:');
say(`    ports by numeric equality against {${[...ARMC_PORTS].join(', ')}}`);
say(`    files by ${ARMC_NAMED_RE}`);
say('');
say(`files walked: ${files.length}`);
say(`pin target lines (population): ${rows.length}`);
say('');

const tally = (field) => {
  const by = {};
  for (const r of rows) (by[r[field]] ??= []).push(r);
  return by;
};
const byNew = tally('newKind');
const byOld = tally('oldKind');

say('--- partition under the ROUTED keys (arm D)');
for (const [k, rs] of Object.entries(byNew).sort((a, b) => b[1].length - a[1].length)) say(`${String(rs.length).padStart(3)}  ${k}`);
say('');
say('--- partition under arm C\'s REFUTED keys, same population');
for (const [k, rs] of Object.entries(byOld).sort((a, b) => b[1].length - a[1].length)) say(`${String(rs.length).padStart(3)}  ${k}`);
say('');

const moved = rows.filter((r) => r.newKind.split(' ')[0] !== r.oldKind.split(' ')[0] && !(r.newKind.startsWith('cross-file') && r.oldKind.startsWith('cross-file')));
say(`--- rows whose BUCKET CLASS changed between the two key sets: ${moved.length}`);
for (const r of moved) say(`    ${r.rel} ${r.text} on :${r.writtenOn} -> :${r.n}   [C] ${r.oldKind}   ==>   [D] ${r.newKind}`);
say('');

say('--- P1/P2/P3: every row in the harness gate, the file the cure touched');
const gate = rows.filter((r) => r.base === 'verify-harness-typecheck.mjs');
for (const r of gate) {
  say(`    ${r.text} written on :${r.writtenOn} -> :${r.n} (host ${r.nLines} lines)`);
  say(`        [C] ${r.oldKind}   namedOld: ${r.namedOld.join(', ') || '-'}`);
  say(`        [D] ${r.newKind}   namedNew: ${r.namedNew.join(', ') || '-'}  tokenInBlock=${r.tokenInBlock} hostAdjacent=${r.hostAdjacent} namesProbe=${r.namesProbe}`);
  say(`        historical label present in block (CONTRAST reader, not a bucket): ${r.historical}`);
}
say('');
say(`    gate rows total: ${gate.length}`);
say(`    gate rows the routed keys place in a LIVE bucket while a historical label is present: ${gate.filter((r) => r.historical && !r.newKind.startsWith('historical')).length}`);
say('');

say('--- P4: every `:3001`/`:5173` row, and whether the context-token key admits it');
const portish = rows.filter((r) => ARMC_PORTS.has(r.n));
for (const r of portish) {
  say(`    ${r.rel} ${r.text} on :${r.writtenOn}  tokenInBlock=${r.tokenInBlock} hostAdjacent=${r.hostAdjacent}  => [D] ${r.newKind}`);
}
const sweepPort = portish.filter((r) => r.base === 'sweep-probes.mjs');
say('');
say(`    port-number rows in sweep-probes.mjs: ${sweepPort.length}`);
say(`    of those, admitted as a port by the CONTEXT-TOKEN key: ${sweepPort.filter((r) => r.newKind.startsWith('port')).length}`);
say(`    port-number rows repo-wide: ${portish.length}; admitted by the token key: ${portish.filter((r) => r.newKind.startsWith('port')).length}`);
say(`    rows the token key calls a port that are NOT a known dev port number: ${rows.filter((r) => r.newKind.startsWith('port') && !ARMC_PORTS.has(r.n)).length}`);
say('');

say('--- P5: the verify-expand-reachability.mjs rows he named as a declared blindness');
for (const r of rows.filter((r) => r.base === 'verify-expand-reachability.mjs')) {
  say(`    ${r.text} on :${r.writtenOn} -> :${r.n} (host ${r.nLines})   [C] ${r.oldKind}   [D] ${r.newKind}`);
}
say('');

say('--- full partition under the ROUTED keys, every row named');
for (const [k, rs] of Object.entries(byNew)) {
  say(`  ${k}  (${rs.length})`);
  for (const r of rs) say(`    ${r.rel}  ${r.text} on :${r.writtenOn} -> :${r.n} (host ${r.nLines})${r.namedNew.length ? `  names: ${r.namedNew.join(', ')}` : ''}`);
  say('');
}

fs.writeFileSync(path.join(HERE, 'captures', 'arm-d-routed-keys.out'), `${out.join('\n')}\n`);
