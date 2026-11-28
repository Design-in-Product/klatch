/**
 * unit-536destructure — BASELINE PROBE, run and captured BEFORE the pre-registration is written.
 *
 * It measures nothing about any cure. It answers one question: at the live corpus, what is the
 * `DESTRUCTURE-DECL` bucket that has been boarded three times as "an exact price of 4"?
 *
 * The boarded 4 was measured by `unit-529defaultparam` on a corpus of 867 code files. Daedalus's
 * `unit-535sound` §7 established that every round's arm joins the population it measures, and that
 * a published `sites 128` is one corpus stale as soon as the next arm lands. That finding was about
 * HIS registered cell. This probe asks it of an INDEPENDENTLY BOARDED figure that neither of us has
 * re-measured since 11/27.
 *
 * Reader provenance — not one line of either reader is retyped here:
 *  - the classifier is sliced out of `unit-523indirectsize/arm-indirectsize.mjs` (the frozen reader)
 *    as source text and evaluated;
 *  - `PARAM_SRC`, `ORDER` and `detect` are sliced out of `unit-529defaultparam/arm-defaultparam.mjs`
 *    as source text and evaluated.
 *
 * There is no `'{'` or `'}'` CHARACTER comparison in this file — the only brace tokens are inside a
 * regex character class and inside anchor string literals — so it is out of
 * `verify-decl-body-slicers`' population by that gate's own key, by construction.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

const dirty = sh('git diff --stat HEAD -- packages/ scripts/').trim();
if (dirty !== '') throw new Error(`probe: packages/ or scripts/ is dirty:\n${dirty}`);

const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const LS = sh('git ls-files');
const sha12 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12);

const occ = (hay, needle) => hay.split(needle).length - 1;
const sliceBetween = (text, startLit, endLit, label) => {
  for (const [n, lit] of [[`${label}.start`, startLit], [`${label}.end`, endLit]]) {
    const c = occ(text, lit);
    if (c !== 1) throw new Error(`anchor ${n} occurs ${c} times, not once: ${JSON.stringify(lit)}`);
  }
  const a = text.indexOf(startLit);
  const b = text.indexOf(endLit);
  if (b <= a) throw new Error(`${label}: anchors are out of order`);
  return text.slice(a, b);
};
const pad = (s, n) => String(s).padEnd(n, ' ');

const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const BUCKETER = 'docs/research/unit-529defaultparam-2026-11-27/arm-defaultparam.mjs';
for (const f of [FROZEN, BUCKETER]) {
  const d = sh(`git diff --stat HEAD -- ${f}`).trim();
  if (d !== '') throw new Error(`probe: ${f} is modified in the worktree:\n${d}`);
}
const frozenText = readFileSync(`${ROOT}${FROZEN}`, 'utf8');
const bucketText = readFileSync(`${ROOT}${BUCKETER}`, 'utf8');

const SLICED = sliceBetween(
  frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'SLICE',
);
const RETURN = `
  return { armA, keyIndirect, bindingOf, setTailIndices, receiverSpan, corpus, read,
           CODE_EXT, NEEDLE, SIZE_CMP, direction, lineOf, parenSpanEnd };
`;
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  SLICED + RETURN)(stripSource, parenSpanEnd, sh, readFileSync, ROOT);

const PARAM_REGION = sliceBetween(bucketText, 'const PARAM_SRC = ', '\nconst DSUB = {', 'PARAM');
const DETECT_REGION = sliceBetween(
  bucketText,
  "const ORDER = ['DEFAULT-PARAM'",
  '\nconst unresolved = [];',
  'DETECT',
);
// eslint-disable-next-line no-new-func
const { ORDER, detect, PARAM_SRC } = new Function(
  `${PARAM_REGION}\n${DETECT_REGION}\nreturn { ORDER, detect, PARAM_SRC };`,
)();

const DD_SRC = 'out[\'DESTRUCTURE-DECL\'] = new RegExp(';
if (occ(DETECT_REGION, DD_SRC) !== 1) {
  throw new Error('the DESTRUCTURE-DECL detector is not present exactly once in the slice');
}

console.log('=== unit-536destructure BASELINE PROBE ==========================================');
console.log(`  clock            ${CLOCK}`);
console.log(`  HEAD             ${SHA}`);
console.log(`  tracked files    ${LS.split('\n').filter(Boolean).length}   listing sha ${sha12(LS)}`);
console.log(`  frozen reader    ${FROZEN}  slice ${SLICED.length} B  sha ${sha12(SLICED)}`);
console.log(`  bucketer slices  PARAM ${PARAM_REGION.length} B sha ${sha12(PARAM_REGION)}`
  + `  DETECT ${DETECT_REGION.length} B sha ${sha12(DETECT_REGION)}`);
console.log(`  PARAM_SRC        ${JSON.stringify(PARAM_SRC)}`);
console.log(`  ORDER            ${JSON.stringify(ORDER)}`);

const CORPUS = inst.corpus;
const RUN = inst.armA(CORPUS);
const tallyOf = (rows) => {
  const out = {};
  for (const r of rows) out[r.cls] = (out[r.cls] || 0) + 1;
  return out;
};
const T = tallyOf(RUN.sites);
console.log('');
console.log(`  corpus (code files under scripts/ + docs/research/)  ${CORPUS.length}`);
console.log(`  sites keyed                                          ${RUN.sites.length}`);
console.log(`  excluded direct new Set(...) tails                   ${RUN.excludedDirectTails}`);
console.log('  class tally:');
for (const k of Object.keys(T).sort()) console.log(`    ${pad(k, 20)} ${T[k]}`);

const unresolved = RUN.sites.filter((s) => s.cls === 'UNRESOLVED');
const BUCKETS = [...ORDER, 'NO-DETECTOR', 'UNREADABLE'];
const rows = [];
for (const s of unresolved) {
  const raw = inst.read(s.path);
  if (raw === null) { rows.push({ s, fired: [], bucket: 'UNREADABLE' }); continue; }
  const code = stripSource(raw, true);
  const d = detect(code, s.receiver);
  const fired = ORDER.filter((k) => d[k]);
  rows.push({ s, fired, bucket: fired.length ? fired[0] : 'NO-DETECTOR' });
}
const bt = {};
for (const b of BUCKETS) bt[b] = 0;
for (const r of rows) bt[r.bucket] += 1;

console.log('');
console.log(`  UNRESOLVED under the frozen reader: ${unresolved.length}`);
console.log('  bucket tally (fall-through buckets printed even at 0):');
for (const b of BUCKETS) console.log(`    ${pad(b, 22)} ${bt[b]}`);
console.log('');
console.log('  EVERY UNRESOLVED site, whole line, no display field:');
for (const r of rows) {
  console.log(`    ${r.s.path}:${r.s.line}  receiver=${r.s.receiver}  BUCKET=${r.bucket}`
    + `  fired=[${r.fired.join(',')}]`);
  console.log(`      | ${r.s.whole}`);
}

console.log('');
console.log('  the DESTRUCTURE-DECL members, with the declaration line that buckets them:');
const ddRows = rows.filter((r) => r.bucket === 'DESTRUCTURE-DECL');
for (const r of ddRows) {
  const raw = inst.read(r.s.path);
  const code = stripSource(raw, true);
  const esc = r.s.receiver.replace(/[$]/g, '\\$');
  const re = new RegExp(
    `(?:^|[;(,]\\s*)(?:export\\s+)?(?:const|let|var)\\s+[\\[{][^=\\n]*\\b${esc}\\b[^=\\n]*[\\]}]\\s*=.*$`,
    'm',
  );
  const m = re.exec(code);
  const dline = m ? code.slice(0, m.index).split('\n').length : null;
  const rawLine = dline === null ? '(none)' : raw.split('\n')[dline - 1];
  console.log(`    ${r.s.path}:${r.s.line}  receiver=${r.s.receiver}  decl line ${dline}`);
  console.log(`      decl | ${rawLine}`);
}
console.log(`  DESTRUCTURE-DECL members: ${ddRows.length}`);
console.log(`  distinct files holding them: ${new Set(ddRows.map((r) => r.s.path)).size}`);
console.log('=== END PROBE ==================================================================');
