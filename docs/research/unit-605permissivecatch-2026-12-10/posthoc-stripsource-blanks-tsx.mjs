#!/usr/bin/env node
/**
 * unit-605 POST-HOC 1 — how much of run 1's population did `stripSource` blank away?
 *
 * Written AFTER run 1's capture was committed (`62d81197`) and BEFORE this file ran. Run 1's
 * capture is not reopened; this is a separate measurement with its own output.
 *
 * WHY. Run 1 reported `grMember=false` for `ChannelSettings.tsx`'s `channelFiles`, yet
 * `channelFiles.length` is read at `:229` and `:231`. The regex is not wrong — line 229 is
 * ENTIRELY BLANK in the stripped reading. Mechanism, confirmed on fixtures below:
 *
 *   1. In a `.tsx` line, a JSX closing tag's `/` (`</span>`) follows `<`, which is in
 *      `REGEX_MAY_OPEN_AFTER`, so it is read as opening a REGEX LITERAL.
 *   2. A regex literal may not span a newline, so on most lines the walk refuses and the `/`
 *      falls back to division — which is why `<p>hi</p>;` survives untouched.
 *   3. But if the SAME LINE later holds another `/` — e.g. `{meta.cwd.split('/').pop()}` —
 *      the spurious regex CLOSES on it, consuming one of the two `'` quotes.
 *   4. The surviving `'` then opens a STRING, which runs to the next `'` in the file — blanking
 *      every line between. In `ChannelSettings.tsx` that is lines 172–187, then 189–222, and so on.
 *
 * So the question this probe answers is not "is the lib buggy" — it is **how many members of run
 * 1's population were invisible**, which decides whether run 1's figures may be published at all.
 *
 * Run from the repo root:
 *     node docs/research/unit-605permissivecatch-2026-12-10/posthoc-stripsource-blanks-tsx.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { walk } from '../../../scripts/lib/characterisation-markers.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const CORPUS = path.join(ROOT, 'packages/client/src');

// ---- L1: the mechanism, on fixtures, so the diagnosis above is measured and not asserted ----
const FIXTURES = [
  ['closing tag alone — survives, because a regex cannot cross a newline',
    'const a = <p>hi</p>;\nfoo().catch(() => setX([]));\n'],
  ['closing tag + a later slash on the SAME line — the defect',
    "const a = <p>{x.split('/').pop()}</p>;\nfoo().catch(() => setX([]));\nconst keep = 1;\n"],
  ['apostrophe in JSX prose — the same ending by a different route',
    "const a = <p>don't</p>;\nfoo().catch(() => setX([]));\n"],
];
const fixtures = FIXTURES.map(([name, src]) => {
  const out = stripSource(src, true);
  const catchSurvives = out.includes('.catch(');
  return { name, catchSurvives, stripped: out };
});

// ---- L2: the damage to run 1's own population ----
const files = walk(CORPUS)
  .filter((f) => /\.(ts|tsx)$/.test(f))
  .filter((f) => !/\.test\.(ts|tsx)$/.test(f))
  .filter((f) => !f.split('/').includes('__tests__'))
  .sort();

/**
 * Comment spans in the ORIGINAL, found without stripSource: a `.catch(` inside a comment is not a
 * member, and the only reader that could tell us so is the one under measurement. A line-level
 * `//` test plus a `/* … *\/` block walk is enough for the one question asked here — does a RAW
 * occurrence that the stripped reading lost sit in live code or in a comment?
 */
const commentMaskRaw = (src) => {
  const mask = new Uint8Array(src.length);
  let i = 0;
  while (i < src.length) {
    if (src[i] === '/' && src[i + 1] === '/') {
      while (i < src.length && src[i] !== '\n') mask[i++] = 1;
    } else if (src[i] === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      const stop = end === -1 ? src.length : end + 2;
      while (i < stop) mask[i++] = 1;
    } else i++;
  }
  return mask;
};

const occurrences = (s, needle) => {
  const out = [];
  for (let i = s.indexOf(needle); i !== -1; i = s.indexOf(needle, i + 1)) out.push(i);
  return out;
};

const blockRe = () => /\bcatch\s*(\([^)]*\))?\s*\{/g;

const rows = [];
let lostMethod = 0;
let lostBlock = 0;
let lostMethodInComment = 0;
let lostBlockInComment = 0;
let blankedLines = 0;
let totalLines = 0;

for (const rel of files) {
  const src = fs.readFileSync(path.join(CORPUS, rel), 'utf8');
  const code = stripSource(src, true);
  const mask = commentMaskRaw(src);

  const rawMethod = occurrences(src, '.catch(');
  const strMethod = new Set(occurrences(code, '.catch('));
  const missMethod = rawMethod.filter((i) => !strMethod.has(i));

  const rawBlock = [];
  let m;
  const rb = blockRe();
  while ((m = rb.exec(src)) !== null) rawBlock.push(m.index);
  const strBlock = new Set();
  const sb = blockRe();
  while ((m = sb.exec(code)) !== null) strBlock.add(m.index);
  const missBlock = rawBlock.filter((i) => !strBlock.has(i));

  const so = src.split('\n');
  const co = code.split('\n');
  let blanked = 0;
  for (let i = 0; i < so.length; i++) {
    if (so[i].trim().length > 0 && co[i].trim().length === 0) blanked++;
  }
  blankedLines += blanked;
  totalLines += so.length;

  const lineOf = (i) => src.slice(0, i).split('\n').length;
  const mm = missMethod.map((i) => ({ line: lineOf(i), inComment: mask[i] === 1 }));
  const bm = missBlock.map((i) => ({ line: lineOf(i), inComment: mask[i] === 1 }));
  lostMethod += mm.filter((x) => !x.inComment).length;
  lostBlock += bm.filter((x) => !x.inComment).length;
  lostMethodInComment += mm.filter((x) => x.inComment).length;
  lostBlockInComment += bm.filter((x) => x.inComment).length;

  if (mm.length || bm.length || blanked) {
    rows.push({
      file: rel,
      lines: so.length,
      blankedLines: blanked,
      rawMethod: rawMethod.length,
      strippedMethod: strMethod.size,
      lostMethod: mm.filter((x) => !x.inComment).map((x) => x.line),
      rawBlock: rawBlock.length,
      strippedBlock: strBlock.size,
      lostBlock: bm.filter((x) => !x.inComment).map((x) => x.line),
    });
  }
}

// ---- L3: who else reads `.tsx` through this lib ----
const repoFiles = walk(ROOT).filter((f) => /\.(mjs|mts|ts|js)$/.test(f) && !f.startsWith('node_modules'));
const importers = [];
for (const rel of repoFiles) {
  let src;
  try { src = fs.readFileSync(path.join(ROOT, rel), 'utf8'); } catch { continue; }
  if (!/strip-source\.mjs|\bstripSource\b/.test(src)) continue;
  const mentionsTsx = /\.tsx\b/.test(src) || /packages\/client/.test(src);
  importers.push({ file: rel, mentionsTsx });
}

const out = {
  unit: 'unit-605permissivecatch-2026-12-10',
  posthoc: 1,
  reads: 'run 1 capture 62d81197, not reopened',
  fixtures,
  corpus: { files: files.length, totalLines, blankedLines },
  lost: {
    method_in_live_code: lostMethod,
    block_in_live_code: lostBlock,
    method_in_comments: lostMethodInComment,
    block_in_comments: lostBlockInComment,
  },
  run1_population: { kMethod: 30, kBlock: 38, handlers: 68 },
  rows,
  stripSourceReaders: importers,
};
fs.writeFileSync(path.join(HERE, 'POSTHOC-1.json'), `${JSON.stringify(out, null, 2)}\n`);

const L = [];
L.push('unit-605 POST-HOC 1 — stripSource over .tsx: what run 1 could not see');
L.push('');
L.push('mechanism, on fixtures:');
for (const f of fixtures) L.push(`  ${f.catchSurvives ? 'SURVIVES' : 'LOST    '}  ${f.name}`);
L.push('');
L.push(`corpus: ${files.length} files, ${totalLines} lines, ${blankedLines} non-empty lines blank in the stripped reading`);
L.push('');
L.push(`LOST FROM RUN 1's POPULATION (live code, not comments):`);
L.push(`  .catch(  raw-but-not-stripped: ${lostMethod}   (run 1 K-METHOD was 30)`);
L.push(`  catch{   raw-but-not-stripped: ${lostBlock}   (run 1 K-BLOCK  was 38)`);
L.push(`  (in comments, correctly dropped: ${lostMethodInComment} method · ${lostBlockInComment} block)`);
L.push('');
L.push('per file (only files with blanked lines or lost occurrences):');
for (const r of rows) {
  L.push(`  ${r.file}  lines ${r.lines} · blanked ${r.blankedLines} · .catch ${r.strippedMethod}/${r.rawMethod} · catch{ ${r.strippedBlock}/${r.rawBlock}`
    + (r.lostMethod.length ? ` · lost .catch at ${r.lostMethod.join(',')}` : '')
    + (r.lostBlock.length ? ` · lost catch{ at ${r.lostBlock.join(',')}` : ''));
}
L.push('');
L.push(`other readers of this lib in the tree: ${importers.length} (${importers.filter((i) => i.mentionsTsx).length} mention .tsx or packages/client)`);
for (const i of importers.filter((x) => x.mentionsTsx)) L.push(`  ${i.file}`);

const summary = `${L.join('\n')}\n`;
fs.writeFileSync(path.join(HERE, 'POSTHOC-1.txt'), summary);
process.stdout.write(summary);
