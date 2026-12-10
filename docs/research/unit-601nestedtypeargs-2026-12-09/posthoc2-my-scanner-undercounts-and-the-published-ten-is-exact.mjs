/**
 * unit-601nestedtypeargs — post-hoc 2. Committed BEFORE it runs; post-hoc 1's captures are
 * already committed and are not reopened.
 *
 * ## Why there is a second post-hoc
 *
 * Post-hoc 1 ran 19 legs, 16 ok, and **two of the three BADs invert its own §PH1 conclusion.**
 *
 * `PH1.3` concluded *"unit-599's published 10 is an UPPER BOUND and the class is 9"*. That is
 * **wrong, and the error is mine, not unit-599's.** `PH1.1` went BAD because the key's matched text
 * at the disputed offset is `new Map<string, Array<` — 22 characters, **no `>` in it at all**. The
 * key did not over-reach. It matched a genuinely nested construction:
 *
 *     const byHost = new Map<string, Array<{ file: string; line: number; text: string }>>();
 *
 * **My own scanner is the one that cannot read it.** `typeArgSpan` aborts on `;` at depth, and an
 * object type literal inside a type argument is full of `;`. `PH2.2` went BAD for the same reason
 * and names the whole class: **all 5 aborted spans open a type-argument list**, and every one of
 * them is an object type literal.
 *
 * So the direction of `P3`'s refutation was right (the two keys are not the same selector) and the
 * SIGN was wrong: the disagreement is my scanner's **under**-count, not unit-599's over-count.
 *
 * ## What this post-hoc does
 *
 * `PH6` — cure `typeArgSpan` with `braceSpanEnd` from `scripts/lib/decl-body.mjs` (the shared lib,
 *   checked before hand-rolling, which is why no brace character literal appears in this file) so a
 *   braced region is skipped whole and its `;` cannot terminate the span. Re-derive the class.
 *   **Registered expectation, before the run:** aborted spans **0**, Map class **10**,
 *   `regex \ balanced` **0**, `balanced \ regex` **0** — i.e. unit-599's 10 is **EXACT**.
 * `PH7` — of the newly admitted members, how many are a declaration RHS with a `.size` read in the
 *   same file. **Registered expectation: 0, so the reachable count stays 1.**
 * `PH8` — mechanism label for each of the five previously-aborted spans, so the four that are not
 *   class members are shown not to be, rather than assumed away.
 * `PH9` — the self-reference `PH0` caught: the corpus grew 1029 -> 1030 between run 1 and post-hoc
 *   1 because **this unit's own post-hoc is a `.mjs` under `docs/research/`**. Name the delta file
 *   and show what it contributes.
 *
 * Every graded leg states one direction. No brace character literal and no interpolated identifier.
 */

import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { braceSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const HERE = 'docs/research/unit-601nestedtypeargs-2026-12-09';
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();

const LEGS = [];
const leg = (id, ok, detail) => { LEGS.push({ id, ok, detail }); console.log(`  ${ok ? 'ok  ' : 'BAD '} ${id}  ${detail}`); };

const RUN1 = JSON.parse(readFileSync(`${ROOT}${HERE}/captures/run.json`, 'utf8'));
const PH1 = JSON.parse(readFileSync(`${ROOT}${HERE}/captures/posthoc.json`, 'utf8'));

const CODE_EXT = /\.(mjs|mts|js|ts|cjs)$/;
const tracked = sh('git ls-files').split('\n').filter(Boolean);
const CORPUS = tracked.filter((p) => CODE_EXT.test(p) && (p.startsWith('scripts/') || p.startsWith('docs/research/')));
const read = (p) => { try { return readFileSync(`${ROOT}${p}`, 'utf8'); } catch { return null; } };

// ─── PH6: the cured scanner ─────────────────────────────────────────────────────────────────────

/**
 * The cure is one clause: when the walk meets the opener of a braced region, jump to its closer
 * using the shared lib rather than reading the characters between. A `;` inside an object type
 * literal is then unreachable, which is the whole defect. The 400-character bound and the `=>`
 * skip are unchanged from the published scanner.
 */
const OPENER = String.fromCharCode(123);
function typeArgSpanCured(code, newIdx) {
  const head = /^new\s+(?:Set|Map)\s*/.exec(code.slice(newIdx, newIdx + 24));
  if (head === null) return { ok: false, why: 'no head' };
  const open = newIdx + head[0].length;
  if (code[open] !== '<') return { ok: true, ta: null };
  let depth = 0;
  for (let i = open; i < Math.min(code.length, open + 400); i += 1) {
    const c = code[i];
    if (c === OPENER) {
      const close = braceSpanEnd(code, i);
      if (close === -1) return { ok: false, why: 'braced region never closes' };
      i = close;
      continue;
    }
    if (c === '<') depth += 1;
    else if (c === '>') {
      if (code[i - 1] === '=') continue;
      depth -= 1;
      if (depth === 0) return { ok: true, ta: code.slice(open + 1, i) };
    } else if (c === ';' && depth > 0) return { ok: false, why: 'semicolon at depth' };
  }
  return { ok: false, why: 'unbalanced within 400 chars' };
}
function mechanismOf(ta) {
  if (ta === null) return 'NO-TYPE-ARGS';
  if (ta.includes('<')) return 'NESTED';
  if (ta.includes('>')) return ta.includes('=>') ? 'FNTYPE' : 'OTHER';
  return 'REACHED-BY-G';
}

/** The cured scanner is graded on the published fixtures first, so the cure cannot have broken it. */
const FIXTURES = [
  ['const a = new Map();', null, 'NO-TYPE-ARGS'],
  ['const a = new Map<string, number>();', 'string, number', 'REACHED-BY-G'],
  ['const a = new Map<string, Set<number>>();', 'string, Set<number>', 'NESTED'],
  ['const a = new Map<string, () => void>();', 'string, () => void', 'FNTYPE'],
  ['const a = new Map<string, Map<string, Set<number>>>();', 'string, Map<string, Set<number>>', 'NESTED'],
];
let fixOk = 0;
for (const [src, wantTa, wantMech] of FIXTURES) {
  const m = /new\s+(?:Set|Map)\s*(?=<|\()/g.exec(src);
  const r = typeArgSpanCured(src, m.index);
  if (r.ok && r.ta === wantTa && mechanismOf(r.ta) === wantMech) fixOk += 1;
}
leg('PH6.0  the cured scanner still passes the published fixtures', fixOk === FIXTURES.length,
  `${fixOk} of ${FIXTURES.length}`);

const LITERAL_CMP = /^\s*(===|==|!==|!=|>=|<=|>|<)\s*(\d+)/;
const DECL_NAME = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)[^;]*$/;
const members = [];
const p1Hits = [];
let aborted = 0;
const abortedRows = [];
const mechTally = { Map: {}, Set: {} };

for (const p of CORPUS) {
  const raw = read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  for (const m of code.matchAll(/new\s+Map\s*<[^(]*</g)) p1Hits.push(`${p}:${m.index}`);
  for (const m of code.matchAll(/new\s+(?:Set|Map)\s*(?=<|\()/g)) {
    const kind = /Set/.test(m[0]) ? 'Set' : 'Map';
    const r = typeArgSpanCured(code, m.index);
    if (!r.ok) {
      aborted += 1;
      abortedRows.push({ path: p, off: m.index, why: r.why, text: code.slice(m.index, m.index + 90) });
      continue;
    }
    const mech = mechanismOf(r.ta);
    mechTally[kind][mech] = (mechTally[kind][mech] || 0) + 1;
    if (mech !== 'NESTED' && mech !== 'FNTYPE' && mech !== 'OTHER') continue;
    const back = code.slice(Math.max(0, m.index - 200), m.index);
    const stmt = back.slice(Math.max(back.lastIndexOf(';'), back.lastIndexOf('\n')) + 1);
    const d = DECL_NAME.exec(stmt);
    const name = d ? d[1] : null;
    let sizeReads = 0;
    const litCmps = [];
    if (name !== null) {
      const probe = `${name}.size`;
      let i = 0;
      while ((i = code.indexOf(probe, i)) !== -1) {
        sizeReads += 1;
        const lc = LITERAL_CMP.exec(code.slice(i + probe.length, i + probe.length + 20));
        if (lc) litCmps.push(`${lc[1]} ${lc[2]}`);
        i += probe.length;
      }
    }
    members.push({ path: p, off: m.index, kind, mech, ta: r.ta, name, sizeReads, litCmps,
      line: code.slice(0, m.index).split('\n').length });
  }
}

const mapClass = members.filter((c) => c.kind === 'Map');
const setClass = members.filter((c) => c.kind === 'Set');
const mapKeys = new Set(mapClass.map((c) => `${c.path}:${c.off}`));
const p1Set = new Set(p1Hits);
const balancedNotRegex = mapClass.filter((c) => !p1Set.has(`${c.path}:${c.off}`));
const regexNotBalanced = p1Hits.filter((k) => !mapKeys.has(k));

console.log('\n─── PH6  the class, re-derived with the cured scanner ───');
console.log(`  corpus ${CORPUS.length} files`);
for (const kind of ['Map', 'Set']) {
  const t = mechTally[kind];
  console.log(`  ${kind}:  NESTED ${t.NESTED || 0} · FNTYPE ${t.FNTYPE || 0} · OTHER ${t.OTHER || 0}` +
    `   (REACHED-BY-G ${t['REACHED-BY-G'] || 0} · NO-TYPE-ARGS ${t['NO-TYPE-ARGS'] || 0})`);
}
console.log(`  aborted spans: ${aborted}`);
for (const a of abortedRows) console.log(`      ${a.path}  why=${a.why}  ${JSON.stringify(a.text)}`);
console.log(`  unit-599's key ${p1Hits.length} · balanced\\regex ${balancedNotRegex.length} · regex\\balanced ${regexNotBalanced.length}`);

leg('PH6.1  the cure removes every aborted span', aborted === 0, `${aborted} aborted (was ${PH1.aborted.length})`);
leg('PH6.2  the Map class is 10, not the 9 post-hoc 1 reported', mapClass.length === 10,
  `${mapClass.length} (run 1 reported ${RUN1.mechTally.Map.NESTED} nested)`);
leg("PH6.3  unit-599's published 10 is EXACT, and PH1.3 was wrong",
  p1Hits.length === 10 && regexNotBalanced.length === 0 && balancedNotRegex.length === 0,
  `key ${p1Hits.length} · regex\\balanced ${regexNotBalanced.length} · balanced\\regex ${balancedNotRegex.length}`);
leg('PH6.4  the Set class is still empty', setClass.length === 0, `${setClass.length}`);

// ─── PH7: does the newly admitted member reach the population? ──────────────────────────────────

console.log('\n─── PH7  the newly admitted member, and whether it is `.size`-compared ───');
const run1Keys = new Set(RUN1.classMembers.map((c) => `${c.path}:${c.off}`));
const admitted = mapClass.filter((c) => !run1Keys.has(`${c.path}:${c.off}`));
for (const a of admitted) {
  console.log(`  NEW  ${a.path}:${a.line}  name=${a.name}  sizeReads=${a.sizeReads}  litCmps=${JSON.stringify(a.litCmps)}`);
  console.log(`       ta=${JSON.stringify(a.ta)}`);
}
const withSize = members.filter((c) => c.name !== null && c.sizeReads > 0);
const withLit = withSize.filter((c) => c.litCmps.length > 0);
leg('PH7.1  exactly one member was admitted by the cure', admitted.length === 1, `${admitted.length}`);
leg('PH7.2  the admitted member is NOT `.size`-compared, so the reachable count is unchanged',
  admitted.every((a) => a.sizeReads === 0), admitted.map((a) => `${a.name} sizeReads=${a.sizeReads}`).join(' · '));
leg('PH7.3  reachable members over the cured class: still exactly 1',
  withLit.length === 1, `${withSize.length} with any \`.size\` read · ${withLit.length} compared against a literal`);
leg("PH7.4  and it is the same member run 1 drove",
  withLit.length === 1 && withLit[0].name === 'importTargets', withLit.map((c) => `${c.name} ${c.path}:${c.line}`).join(''));

// ─── PH8: the four that were aborted and are NOT class members ──────────────────────────────────

console.log('\n─── PH8  each previously-aborted span, labelled ───');
const relabelled = [];
for (const a of PH1.aborted) {
  const raw = read(a.path);
  const code = stripSource(raw, true);
  const r = typeArgSpanCured(code, a.off);
  const mech = r.ok ? mechanismOf(r.ta) : `ABORTED:${r.why}`;
  relabelled.push({ path: a.path, line: a.line, mech, ta: r.ok ? r.ta : null });
  console.log(`  ${a.path}:${a.line}  ->  ${mech}`);
  console.log(`       ta=${JSON.stringify(r.ok ? r.ta : null)}`);
}
const nowNested = relabelled.filter((r) => r.mech === 'NESTED');
const nowReached = relabelled.filter((r) => r.mech === 'REACHED-BY-G');
leg('PH8.1  of the five aborted spans, exactly one is a class member', nowNested.length === 1,
  `NESTED ${nowNested.length} · REACHED-BY-G ${nowReached.length} · still aborted ${relabelled.length - nowNested.length - nowReached.length}`);
leg('PH8.2  the other four have no angle in their type arguments at all, so `[^<>]*` reaches them',
  nowReached.length === 4 && nowReached.every((r) => !r.ta.includes('<') && !r.ta.includes('>')),
  nowReached.map((r) => `${r.path.split('/').pop()}`).join(' · '));

// ─── PH9: the instrument is a member of its own population ──────────────────────────────────────

console.log('\n─── PH9  the self-reference post-hoc 1 caught ───');
const inCorpus = CORPUS.filter((p) => p.startsWith(HERE));
console.log(`  this unit's own files inside the corpus: ${inCorpus.length}`);
for (const p of inCorpus) console.log(`      ${p}`);
leg('PH9.1  the corpus delta between run 1 and post-hoc 1 is this unit\'s own post-hoc file',
  PH1.legs.find((l) => l.id.includes('corpus re-derived')).ok === false
  && inCorpus.some((p) => p.includes('posthoc-the-spurious-tenth')),
  `run 1 walked ${RUN1.corpus}, post-hoc 1 walked ${RUN1.corpus + 1}, delta 1`);
let ownSites = 0;
for (const p of inCorpus) {
  const code = stripSource(read(p), true);
  ownSites += [...code.matchAll(/\.size\s*(?:===|==|!==|!=|>=|<=|>|<)\s*\d+/g)].length;
}
leg('PH9.2  and this unit\'s own files contribute 0 sites to the population, so no figure moved',
  ownSites === 0, `${ownSites} `.concat('`.size` comparison sites across this unit\'s files'));
const ownClass = members.filter((c) => c.path.startsWith(HERE));
leg('PH9.3  and 0 class members, so the class figure is not self-measuring either',
  ownClass.length === 0, `${ownClass.length}`);

// ─── report ─────────────────────────────────────────────────────────────────────────────────────

const okCount = LEGS.filter((l) => l.ok).length;
console.log(`\nsha ${SHA}  clock ${CLOCK}`);
console.log(`POSTHOC2 ${okCount}/${LEGS.length} legs ok`);
writeFileSync(`${ROOT}${HERE}/captures/posthoc2.json`, `${JSON.stringify({
  sha: SHA, clock: CLOCK, legs: LEGS, corpus: CORPUS.length,
  mechTally, aborted, abortedRows, p1Hits: p1Hits.length,
  balancedNotRegex, regexNotBalanced,
  mapClass: mapClass.length, setClass: setClass.length,
  admitted, withSize: withSize.length, withLit, relabelled,
  ownFilesInCorpus: inCorpus, ownSites, ownClass: ownClass.length,
}, null, 2)}\n`);
