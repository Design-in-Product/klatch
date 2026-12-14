/**
 * unit-618 POST-HOC, labelled post-hoc, committed before it ran. NOT in the PRE-REGISTRATION.
 *
 * WHY. Run 2 reported P4 = 0 files whose offset-cure verdict differs between the two scanners, over
 * 844 files, with 301 of those 844 disagreeing about the SPAN SET. Reporting that 0 as reassurance
 * would be wrong until its CAPACITY is read: `writeOutsideLiteral`'s verdict can only differ in a
 * file that has a `K_WRITE` match at all, because with no match both scanners return `false`
 * trivially. So the sub-population P4's 0 was actually measured over is
 *
 *     (span-set disagreement) ∩ (has a K_WRITE match)
 *
 * and if THAT is empty, the 0 is FORCED by the construction and is not evidence of anything
 * ([[feedback_an_empty_crosstab_cell_in_a_small_margin_column_is_forced]] — read capacity at the
 * pair's grain, not the artefact's; [[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]]).
 *
 * This file answers only that. It re-uses the same sliced subject and the same regex-aware variant
 * by SLICING THEM OUT OF THE ARM, not by re-typing them.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { declBodies } from '../../../scripts/lib/decl-body.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const say = (s) => { console.log(s); };
const CENSUS = 'docs/research/census-capture-publishes-success-only-2026-12-13';
const U618 = 'docs/research/unit-618phantomspan-2026-12-13';

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);

const censusText = readFileSync(`${ROOT}${CENSUS}/census-publish-success-only.mjs`, 'utf8');
const sliceKey = (name) => {
  const m = censusText.match(new RegExp(`const ${name} = /(.*)/;`));
  if (!m) throw new Error(`VOID: could not slice ${name}`);
  return m[1];
};
const SRC_WRITE = sliceKey('K_WRITE');
const SRC_ACC = sliceKey('K_ACC');
if (SRC_WRITE !== String.raw`writeFileSync\([^)]*captures`) throw new Error('VOID: key moved');
const K_WRITE = new RegExp(SRC_WRITE);
const K_ACC = new RegExp(SRC_ACC);

// CORRECTION 3 (see the arm): the library reader, not a hand-rolled first-`{` brace scan.
function sliceFn(text, name, where) {
  const d = declBodies(text).find((x) => x.name === name);
  if (!d) throw new Error(`VOID: no declaration ${name} in ${where}`);
  if (d.kind !== 'block' || d.bodyEnd === null) throw new Error(`VOID: ${name} in ${where} came back ${d.kind} (${d.reason})`);
  return text.slice(d.headStart, d.bodyEnd + 1);
}
const addendumText = readFileSync(`${ROOT}${CENSUS}/addendum-grain-reach-and-quoting.mjs`, 'utf8');
const armText = readFileSync(`${ROOT}${U618}/arm-phantomspan.mjs`, 'utf8');
const mineSpans = eval(`(${sliceFn(addendumText, 'literalSpans', 'the census addendum')})`);        // eslint-disable-line no-eval
const awareSpans = eval(`(${sliceFn(armText, 'literalSpansRegexAware', "unit-618's arm")})`);        // eslint-disable-line no-eval
const inSpan = (spans, pos) => spans.some(([a, b]) => pos > a && pos < b);
const outside = (spans, text) => {
  const re = new RegExp(SRC_WRITE, 'g');
  let m;
  while ((m = re.exec(text)) !== null) if (!inSpan(spans, m.index)) return true;
  return false;
};

// Known positive before any figure: the arm's own backtick fixture must land in the cross-tab cell
// this post-hoc is asking about — a span-set disagreement AND a K_WRITE match.
const BT = String.fromCharCode(96);
const KP = ['const L = [];', 'L.push("x");', `const fence = /[${BT}]/g;`, '',
  'writeFileSync(captures + "/ARM.out", L.join("\\n"));'].join('\n');
const kpDisagree = mineSpans(KP).length !== awareSpans(KP).length;
const kpHasWrite = K_WRITE.test(KP);
const kpVerdictDiffers = outside(mineSpans(KP), KP) !== outside(awareSpans(KP), KP);
say('');
say(`KP  the backtick fixture disagrees on span set: ${kpDisagree}  (want true)`);
say(`KP  …and carries a K_WRITE match:               ${kpHasWrite}  (want true)`);
say(`KP  …and its VERDICT differs:                   ${kpVerdictDiffers}  (want true)`);
if (!(kpDisagree && kpHasWrite && kpVerdictDiffers)) {
  throw new Error('VOID: the cell this post-hoc counts is not reachable by its own known positive');
}

const pop = sh('git ls-files docs/research').split('\n').filter((p) => /\.(mjs|mts)$/.test(p));
const rows = [];
for (const p of pop) {
  let t;
  try { t = readFileSync(`${ROOT}${p}`, 'utf8'); } catch { continue; }
  const ms = mineSpans(t); const as = awareSpans(t);
  const disagree = ms.length !== as.length;
  const hasWrite = K_WRITE.test(t);
  rows.push({ p, disagree, hasWrite, differs: outside(ms, t) !== outside(as, t), acc: K_ACC.test(t) });
}
say('');
say(`population                                           ${rows.length}`);
say(`span-set disagreement                                ${rows.filter((r) => r.disagree).length}`);
say(`has a K_WRITE match at all                           ${rows.filter((r) => r.hasWrite).length}`);
say(`THE CELL: disagreement AND a K_WRITE match           ${rows.filter((r) => r.disagree && r.hasWrite).length}`);
say(`  …of those, verdict actually differs                ${rows.filter((r) => r.disagree && r.hasWrite && r.differs).length}`);
say(`  …and that are K_SRC members (acc AND write)        ${rows.filter((r) => r.disagree && r.hasWrite && r.acc).length}`);
say('');
for (const r of rows.filter((x) => x.disagree && x.hasWrite)) {
  say(`  CELL MEMBER  verdictDiffers=${r.differs} K_SRC=${r.acc}  ${r.p}`);
}
const cell = rows.filter((r) => r.disagree && r.hasWrite).length;
say('');
say(cell === 0
  ? 'VERDICT: P4\u2019s 0 is FORCED — the cross-tab cell it was measured over is EMPTY, so it is not evidence of safety.'
  : `VERDICT: P4\u2019s 0 is a real measurement over ${cell} file(s) that could have shown a difference and did not.`);
