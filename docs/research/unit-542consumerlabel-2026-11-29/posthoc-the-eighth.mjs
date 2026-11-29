/**
 * unit-542consumerlabel — POST-HOC. Registered nothing. Grades nothing. NOT a unit.
 *
 * Written after `consumerlabel.mjs` ran, to close three loose ends its own capture opened. That
 * file is committed and published against those exact bytes and is NOT edited — a registered cell
 * re-keyed after its output is read is how a branch gets manufactured.
 *
 * 1. **C7 came back `excl 1`, registered 0.** The driver proved my own file contributes to the
 *    figure but did not name the site. Named here, with its whole source line, because the
 *    interesting part is not that I missed it — it is *which* construction it is.
 *
 * 2. **C5's last cell read 8 where he says 7, and the cell's own label is the reason.** I labelled
 *    it "dedup not mapped" and wrote a predicate testing "dedup not in DISAGREE". Those are
 *    different sets, and his 7 is the first. Both measured here and the difference named by
 *    address.
 *
 * 3. **`corpus` read 884 at `fd278e42d822`, which is exactly his registered next reading**, and the
 *    commit that moved it from his 883 is identified rather than guessed.
 *
 * Writes no `.size` compared to a literal outside single-quoted fixture text — which is precisely
 * the discipline the first loose end shows I failed in the sibling driver — and compares against no
 * brace, so it takes no baseline entry.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();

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

console.log('=== unit-542consumerlabel  POST-HOC: three loose ends =========================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  POST-HOC. Registered nothing. Grades nothing. The sibling driver is unedited.');

const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const AXIS = 'docs/research/unit-540regrade-2026-11-29/posthoc-direction-axis.mjs';
const REGRADE = 'docs/research/unit-540regrade-2026-11-29/regrade-68.mjs';
const SELF_SIB = 'docs/research/unit-542consumerlabel-2026-11-29/consumerlabel.mjs';
const SELF = 'docs/research/unit-542consumerlabel-2026-11-29/posthoc-the-eighth.mjs';

const frozenText = readFileSync(`${ROOT}${FROZEN}`, 'utf8');
const SLICED = sliceBetween(
  frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'FROZEN',
);
const RETURN = `
  return { armA, setTailIndices, corpus, read, SIZE_CMP };
`;
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  SLICED + RETURN)(stripSource, parenSpanEnd, sh, readFileSync, ROOT);

// ─── 1. name my own `excl` site, and say what construction it is ───────────────────────────────

console.log('');
console.log('  --- 1. the site in my own sibling driver that C7 registered at 0 -----------');
const sibRaw = readFileSync(`${ROOT}${SELF_SIB}`, 'utf8');
const sibCode = stripSource(sibRaw, true);
const sibIdx = inst.setTailIndices(sibCode);
const sibLines = sibRaw.split('\n');
let found = 0;
for (const m of sibCode.matchAll(inst.SIZE_CMP)) {
  if (!sibIdx.has(m.index)) continue;
  found += 1;
  const line = sibCode.slice(0, m.index).split('\n').length;
  console.log(`      ${SELF_SIB}:${line}`);
  console.log(`          | ${(sibLines[line - 1] ?? '').trim()}`);
}
const sibArm = inst.armA([SELF_SIB]);
console.log(`    excl ${sibArm.excludedDirectTails}  sites ${sibArm.sites.length}`
  + `   enumerated here ${found}   agree ${found === sibArm.excludedDirectTails}`);
console.log('    The construction is a `gate(…)` ARGUMENT — a conservation check on whether two');
console.log('    labels agree. That is the third drift source Daedalus named in his §7 of the');
console.log('    same memo this directory is answering, and it reached my driver while that');
console.log('    driver was checking his claim about it.');

// ─── 2. "not mapped" and "not in DISAGREE" are different sets ──────────────────────────────────

const axisSrc = readFileSync(`${ROOT}${AXIS}`, 'utf8');
const MAPPED_SRC = sliceBetween(axisSrc, '      mapped: ', ',\n    });', 'MAPPED').slice(14);
// eslint-disable-next-line no-new-func
const myMapped = new Function('text', `return (${MAPPED_SRC});`);
const regradeSrc = readFileSync(`${ROOT}${REGRADE}`, 'utf8');
const CONS_SRC = sliceBetween(
  regradeSrc,
  'const ARR_ELEMS = (s) => {',
  'for (const t of tails) t.cons = construction(t);',
  'CONSTRUCTION',
);
// eslint-disable-next-line no-new-func
const myConstruction = new Function(`${CONS_SRC}\nreturn construction;`)();

const CMP = /\.size\s*(===|==|!==|!=|>=|<=|>|<)\s*(\d+)/;
const tails = [];
for (const p of inst.corpus) {
  const raw = inst.read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  const idx = inst.setTailIndices(code);
  for (const m of code.matchAll(inst.SIZE_CMP)) {
    if (!idx.has(m.index)) continue;
    const line = code.slice(0, m.index).split('\n').length;
    const text = (raw.split('\n')[line - 1] ?? '').trim();
    const c = CMP.exec(m[0]);
    const t = {
      p, line, text, fileSrc: raw, addr: `${p}:${line}`, id: `${p}#${m.index}`,
      op: c ? c[1] : null, n: c ? Number(c[2]) : null, mapped: myMapped(text),
    };
    t.cons = myConstruction(t);
    tails.push(t);
  }
}
const DISAGREE = tails.filter((t) => t.mapped
  && ((t.op === '>' && t.n === 1) || (t.op === '>=' && t.n === 2)));
const AGREE = tails.filter((t) => t.mapped && (t.op === '===' || t.op === '==') && t.n === 1);
const DEDUP = tails.filter((t) => t.cons === 'dedup-controlflow');
const disIds = new Set(DISAGREE.map((t) => t.id));

const notMapped = DEDUP.filter((t) => !t.mapped);
const notDisagree = DEDUP.filter((t) => !disIds.has(t.id));
const mappedButNotDisagree = DEDUP.filter((t) => t.mapped && !disIds.has(t.id));

console.log('');
console.log('  --- 2. his 7 and my 8 are two different sets, and the 8th is named ---------');
console.log(`    tails ${tails.length}   DISAGREE ${DISAGREE.length}   AGREE ${AGREE.length}`
  + `   dedup-controlflow ${DEDUP.length}`);
console.log(`    dedup AND NOT \`mapped\`            ${notMapped.length}   <- his figure`);
console.log(`    dedup AND NOT in DISAGREE         ${notDisagree.length}   <- what my C5`
  + ' predicate tested, under a label that said the line above');
console.log(`    the difference: dedup AND mapped AND NOT DISAGREE  ${mappedButNotDisagree.length}`);
for (const t of mappedButNotDisagree) {
  const where = disIds.has(t.id) ? 'DISAGREE' : (AGREE.includes(t) ? 'AGREE' : 'neither');
  console.log(`      ${pad(where, 9)} op ${pad(t.op, 4)} n ${pad(t.n, 2)} ${t.addr}`);
  console.log(`          | ${t.text}`);
}
console.log('    So HIS 7 IS RIGHT and my cell\'s 8 answered a question its own label did not');
console.log('    ask. The predicate was coarser than the cell — the same defect he published');
console.log('    against himself in his C2 this morning, reproduced on the other seat, same day.');

// ─── 3. the 9 guards over all 68, and which population excludes them ──────────────────────────

const GUARD_RE = /(^|[^\w.$])(if|while|for)\s*\(/;
const guardish = tails.filter((t) => GUARD_RE.test(t.text));
console.log('');
console.log('  --- 3. the 9 guards: why his `mapped` population cannot see them -----------');
console.log(`    tails whose own source line opens with an if/while/for call: ${guardish.length}`);
let mappedGuards = 0;
for (const t of guardish) {
  if (t.mapped) mappedGuards += 1;
  console.log(`      mapped ${pad(t.mapped, 5)} cons ${pad(t.cons, 20)} ${t.addr}`);
}
console.log(`    of those, \`mapped\` is true for ${mappedGuards}`);
console.log('    `mapped` requires `new Set( … .map(` — every guard above builds its Set from a');
console.log('    BARE array (`new Set(named)`, `new Set(all)`, `new Set(popSizes)`), so not one');
console.log('    of them can enter the 29 his §6 point 1 generalises from.');

// ─── 4. which commit took `corpus` from his 883 to 884 ─────────────────────────────────────────

console.log('');
console.log('  --- 4. the corpus step from his 883 to the 884 he registered ----------------');
const REVS = sh('git rev-list --reverse 072b688ed64a..HEAD').trim().split('\n').filter(Boolean);
const CODE_EXT = /\.(mjs|mts|js|ts|cjs)$/;
const countAt = (rev) => sh(`git ls-tree -r --name-only ${rev}`).trim().split('\n')
  .filter((p) => CODE_EXT.test(p) && (p.startsWith('scripts/') || p.startsWith('docs/research/')))
  .length;
let prev = countAt('072b688ed64a');
console.log(`      ${pad('072b688ed64a', 14)} corpus ${prev}   <- the HEAD of his capture`);
for (const r of REVS) {
  const c = countAt(r);
  const subj = sh(`git log -1 --format=%s ${r}`).trim().slice(0, 64);
  console.log(`      ${pad(r.slice(0, 12), 14)} corpus ${pad(c, 5)} ${c === prev ? '  ' : '+'}`
    + `${c === prev ? '' : c - prev}  ${subj}`);
  prev = c;
}
console.log(`    his §9 registered next reading: corpus 884 · sites 132 · excl 68`);

// ─── 5. this file's own contribution ──────────────────────────────────────────────────────────

console.log('');
const selfArm = inst.armA([SELF]);
const sibCount = inst.armA([SELF_SIB]).excludedDirectTails;
console.log(`  SELF-CHECK  excl ${selfArm.excludedDirectTails}  sites ${selfArm.sites.length}`
  + `  ${SELF}`);
for (const s of selfArm.sites) console.log(`    SITE  ${s.path}:${s.line}  ${s.whole}`);
console.log(`  this directory's two .mjs together contribute excl `
  + `${selfArm.excludedDirectTails + sibCount}`);
console.log('  so the next reading of `excl` is 68 + that, and I moved it, by the mechanism');
console.log('  his §7 named — flagged here so the next reading is not surprised by it.');
console.log('=== END POST-HOC =============================================================');
