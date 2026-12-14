/**
 * unit-622 POST-HOC — labelled post-hoc and committed BEFORE it ran.
 *
 * NOT a registered prediction. It closes the one consequence Daedalus named and left open in §4:
 * "Reading every corpus figure from pinned git objects is what kept them out of these figures; it
 * will not keep them out of anyone else's run."
 *
 * So: at HEAD, over the LIVE tracked tree rather than a pin, does THIS unit's own arm join the
 * as-published key while being dropped by the re-keyed one — an eighth instance of the
 * self-contamination, authored by the seat grading it?
 *
 * Pins against the arm's OWN published slice digests and VOIDs on mismatch, so both runs provably
 * measured the same subject.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { bodyOf, declBodies } from '../../../scripts/lib/decl-body.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 });
const say = (s) => { console.log(s); };
const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex').slice(0, 12);
const UNIT = 'docs/research/census-capture-publishes-success-only-2026-12-13';
const MINE = 'docs/research/unit-622dropsetidentity-2026-12-14';

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);
say('');

const censusSrc = readFileSync(`${ROOT}${UNIT}/census-publish-success-only.mjs`, 'utf8');
const p3Src = readFileSync(`${ROOT}${UNIT}/posthoc3-comments-are-not-code-either.mjs`, 'utf8');
const sliceRegex = (src, n) => {
  const m = src.match(new RegExp(`const ${n} = /(.*)/;`));
  if (!m) throw new Error(`VOID: could not slice ${n}`);
  return m[1];
};
const sliceDecl = (src, n) => {
  const d = declBodies(src).find((x) => x.name === n);
  if (!d) throw new Error(`VOID: ${n} not found`);
  const text = src.slice(d.headStart, d.bodyEnd + 1);
  if (bodyOf(src, n) !== d.body) throw new Error(`VOID: ${n} body disagrees with bodyOf`);
  return text;
};
const SRC_ACC = sliceRegex(censusSrc, 'K_ACC');
const SRC_WRITE = sliceRegex(censusSrc, 'K_WRITE');
const D_NONCODE = sliceDecl(p3Src, 'nonCodeSpans');
const D_WRITECALLS = sliceDecl(p3Src, 'writeCalls');
const D_MEMBER = sliceDecl(p3Src, 'member');
const D_OUTSIDE = p3Src.match(/^const outsideAll = .*;$/m)[0];

const WANT = { K_ACC: '03e8e04f305b', K_WRITE: 'd98d13189340', nonCodeSpans: 'd404860dbea8', writeCalls: '21599996c11d', member: '0b17873a36de', outsideAll: 'da5353288123' };
let bad = 0;
for (const [n, t] of [['K_ACC', SRC_ACC], ['K_WRITE', SRC_WRITE], ['nonCodeSpans', D_NONCODE], ['writeCalls', D_WRITECALLS], ['member', D_MEMBER], ['outsideAll', D_OUTSIDE]]) {
  const got = sha(t); const ok = got === WANT[n]; if (!ok) bad += 1;
  say(`§0 ${ok ? 'OK  ' : 'FAIL'}  digest ${n}  want ${WANT[n]} got ${got}`);
}
if (bad > 0) throw new Error(`VOID: ${bad} digest(s) differ from the arm run — not the same subject`);
say('§0 all six sliced readers byte-identical to the arm run');
say('');

const R = new Function('SRC_ACC', `
${D_NONCODE}
${D_OUTSIDE}
${D_WRITECALLS}
${D_MEMBER}
return { nonCodeSpans, outsideAll, writeCalls, member };
`)(SRC_ACC);
const K_ACC = new RegExp(SRC_ACC);
const K_WRITE = new RegExp(SRC_WRITE);
const accOutside = (text) => {
  const spans = R.nonCodeSpans(text, true);
  const ar = new RegExp(SRC_ACC, 'g'); let a;
  while ((a = ar.exec(text)) !== null) if (R.outsideAll(spans, a.index)) return true;
  return false;
};
const spanKindAt = (text, pos) => {
  const s = R.nonCodeSpans(text, true).find(([a, b]) => pos > a && pos < b);
  if (!s) return 'CODE';
  const h = text.slice(Math.max(0, s[0]), Math.max(0, s[0]) + 3);
  return h.includes('//') ? 'line-comment' : h.includes('/*') ? 'block-comment' : `quote ${text[s[0]]}`;
};
const lineOf = (t, p) => t.slice(0, p).split('\n').length;

const DRIVERS = sh('git ls-files docs/research').split('\n').filter((p) => /\.(mjs|mts)$/.test(p));
const texts = new Map(DRIVERS.map((p) => [p, readFileSync(`${ROOT}${p}`, 'utf8')]));
const asPub = DRIVERS.filter((p) => K_ACC.test(texts.get(p)) && K_WRITE.test(texts.get(p)));
const reKey = DRIVERS.filter((p) => R.member(texts.get(p), true));
const dropped = asPub.filter((p) => !reKey.includes(p));

say(`§1 LIVE TRACKED TREE at HEAD (not a pin): population ${DRIVERS.length}`);
say(`     as-published key  ${asPub.length}`);
say(`     re-keyed reader   ${reKey.length}`);
say(`     dropped           ${dropped.length}`);
say('');

const mine = DRIVERS.filter((p) => p.startsWith(`${MINE}/`));
say(`§2 THIS UNIT'S OWN TRACKED DRIVERS: ${mine.length}`);
for (const p of mine) {
  const t = texts.get(p);
  const a = K_ACC.test(t) && K_WRITE.test(t);
  const b = R.member(t, true);
  say(`     ${p}`);
  say(`        as-published member: ${a}   re-keyed member: ${b}   -> ${a && !b ? 'SELF-CONTAMINATING INSTANCE' : a && b ? 'real instance' : 'not a member of either'}`);
  if (a) {
    const ao = accOutside(t);
    say(`        member(t,true) would fail at the ${ao ? 'WRITE' : 'ACC'} conjunct (accumulate match outside every span: ${ao})`);
    const wr = new RegExp(SRC_WRITE, 'g'); let m;
    while ((m = wr.exec(t)) !== null) say(`        K_WRITE line ${String(lineOf(t, m.index)).padStart(4)}  ${spanKindAt(t, m.index)}`);
  }
}
say('');
say('§3 the dropped set at HEAD, with anything NOT in the published 7 marked:');
const PUB7 = new Set([
  `${UNIT}/addendum-grain-reach-and-quoting.mjs`,
  `${UNIT}/posthoc3-comments-are-not-code-either.mjs`,
  'docs/research/unit-616censusgrain-2026-12-13/arm-censusgrain.mjs',
  'docs/research/unit-617offsetcure-2026-12-13/arm-offsetcure.mjs',
  'docs/research/unit-618phantomspan-2026-12-13/arm-phantomspan.mjs',
  'docs/research/unit-618phantomspan-2026-12-13/posthoc-is-the-zero-forced.mjs',
  'docs/research/unit-620parityreachgrade-2026-12-14/arm-parityreachgrade.mjs',
]);
for (const p of dropped.sort()) say(`     ${PUB7.has(p) ? 'published-7 ' : 'NEW SINCE   '} ${p}`);
say('');
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
