/**
 * POST-HOC, labelled as one, committed BEFORE it ran. AGAINST MYSELF, twice.
 *
 * Two gaps in the arm, both found by READING ITS OUTPUT rather than by it failing:
 *
 * (1) The arm computed `added` (widened-not-as-published) but never `dropped`
 *     (as-published-not-widened). The widened key EXCLUDES quoted and commented occurrences, so it
 *     can drop an as-published member. Without the dropped list, "widened at pin M" is not an
 *     established member-grain figure, and 15 + 34 = 49 would be arithmetic, not a measurement.
 *
 * (2) The headline rests on SIX added members in THREE K_ART units, and the arm never read them.
 *     Post-hoc 2 of the parent unit learned exactly this lesson on exactly this key: reading the
 *     MEMBER LIST, not the count, is what exposed a false positive. A key returning NONZERO needs
 *     its members checked the way a key returning zero needs a known positive
 *     ([[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]], the
 *     other direction). This prints, for each of the six, the ACTUAL matched accumulate site and the
 *     ACTUAL matched writeFileSync call text with line numbers, read at the measurement pin, so a
 *     reader can see that each is real code rather than a comment or a string.
 *
 * The same sliced readers are reused, not re-typed. The unit's row-1 differential of 3 is computed
 * from the member SETS and does not depend on (1); what depends on (1) is only the member-grain
 * count, and what depends on (2) is whether the differential's members are real.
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
const PIN_M = 'd42b51ad7e48';

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);
say(`pin   measurement=${PIN_M}`);
say('');

// ─── identical slicing to the arm, with the SAME digests asserted ───────────────────────────────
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
  if (bodyOf(src, n) !== d.body) throw new Error(`VOID: ${n} body disagrees with bodyOf`);
  return src.slice(d.headStart, d.bodyEnd + 1);
};
const SRC_ACC = sliceRegex(censusSrc, 'K_ACC');
const SRC_WRITE = sliceRegex(censusSrc, 'K_WRITE');
const D_NONCODE = sliceDecl(p3Src, 'nonCodeSpans');
const D_WRITECALLS = sliceDecl(p3Src, 'writeCalls');
const D_MEMBER = sliceDecl(p3Src, 'member');
const D_OUTSIDE = p3Src.match(/^const outsideAll = .*;$/m)[0];

// Pin against the arm's OWN published digests (captures/ARM.out:6-11) rather than re-deriving trust.
const WANT = {
  K_ACC: '03e8e04f305b', K_WRITE: 'd98d13189340', nonCodeSpans: 'd404860dbea8',
  writeCalls: '21599996c11d', member: '0b17873a36de', outsideAll: 'da5353288123',
};
const GOT = {
  K_ACC: sha(SRC_ACC), K_WRITE: sha(SRC_WRITE), nonCodeSpans: sha(D_NONCODE),
  writeCalls: sha(D_WRITECALLS), member: sha(D_MEMBER), outsideAll: sha(D_OUTSIDE),
};
let dmis = 0;
for (const k of Object.keys(WANT)) {
  const ok = WANT[k] === GOT[k]; if (!ok) dmis += 1;
  say(`§0 ${ok ? 'OK  ' : 'FAIL'}  digest ${k}  want ${WANT[k]} got ${GOT[k]}`);
}
if (dmis > 0) throw new Error(`VOID: ${dmis} sliced reader digest(s) differ from the arm's published digests`);
say('§0 all six sliced readers byte-identical to the arm run');
say('');

const build = new Function('SRC_ACC', `
${D_NONCODE}
${D_OUTSIDE}
${D_WRITECALLS}
${D_MEMBER}
return { nonCodeSpans, outsideAll, writeCalls, member };
`);
const R = build(SRC_ACC);
const K_ACC = new RegExp(SRC_ACC);
const K_WRITE = new RegExp(SRC_WRITE);

const treeAt = (pin) => sh(`git ls-tree -r --name-only ${pin} -- docs/research`).split('\n').filter(Boolean);
const showAt = (pin, path) => { try { return sh(`git show ${pin}:${path}`); } catch { return null; } };
const drivers = treeAt(PIN_M).filter((p) => /\.(mjs|mts)$/.test(p));
const texts = new Map();
for (const p of drivers) { const t = showAt(PIN_M, p); if (t !== null) texts.set(p, t); }

// ─── §1 GAP 1: close the member-grain arithmetic, dropped list included ────────────────────────
const asPub = drivers.filter((p) => texts.has(p) && K_ACC.test(texts.get(p)) && K_WRITE.test(texts.get(p)));
const widened = drivers.filter((p) => texts.has(p) && R.member(texts.get(p), true));
const added = widened.filter((p) => !asPub.includes(p));
const dropped = asPub.filter((p) => !widened.includes(p));
say('§1 MEMBER-GRAIN ARITHMETIC AT ONE PIN, the arm printed only two of these four:');
say(`     population                      ${drivers.length}`);
say(`     as-published key                ${asPub.length}`);
say(`     widened key                     ${widened.length}`);
say(`     added   (widened, not as-pub)   ${added.length}`);
say(`     DROPPED (as-pub, not widened)   ${dropped.length}   <- the arm never computed this`);
for (const p of dropped) say(`        DROPPED ${p}`);
say(`     check: ${asPub.length} + ${added.length} - ${dropped.length} = ${asPub.length + added.length - dropped.length} (want ${widened.length}) ${asPub.length + added.length - dropped.length === widened.length ? 'OK' : 'FAIL'}`);
say('');

// ─── §2 GAP 2: READ the six members the headline rests on ──────────────────────────────────────
const isErrByName = (f) => f.endsWith('.err') || /-stderr\.out$/.test(f);
const byDir = new Map();
for (const p of treeAt(PIN_M)) {
  const m = p.match(/^(docs\/research\/[^/]+\/captures[^/]*)\/([^/]+)$/);
  if (!m) continue;
  if (!byDir.has(m[1])) byDir.set(m[1], []);
  byDir.get(m[1]).push(m[2]);
}
const artDirs = [...byDir.keys()].filter((d) => {
  const f = byDir.get(d);
  return f.some((x) => x.endsWith('.out') && !isErrByName(x)) && !f.some(isErrByName);
});
const unitOf = (p) => p.split('/').slice(0, 3).join('/');
const artUnits = new Set(artDirs.map(unitOf));
const six = added.filter((p) => artUnits.has(unitOf(p)));

const lineOf = (text, idx) => text.slice(0, idx).split('\n').length;
say(`§2 THE MEMBERS THE HEADLINE RESTS ON — added, and in a unit that publishes no stderr: ${six.length}`);
say('');
for (const p of six.sort()) {
  const text = texts.get(p);
  const spans = R.nonCodeSpans(text, true);
  // the accumulate site the key actually matched, outside every non-code span
  let accSite = null;
  const ar = new RegExp(SRC_ACC, 'g'); let a;
  while ((a = ar.exec(text)) !== null) if (R.outsideAll(spans, a.index)) { accSite = a; break; }
  // the write call the key actually matched
  const binds = []; const br = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*([^;\n]*)/g; let b;
  while ((b = br.exec(text)) !== null) if (/captures/.test(b[2]) && R.outsideAll(spans, b.index)) binds.push([b[1], b.index]);
  let writeSite = null, via = null;
  for (const call of R.writeCalls(text)) {
    if (!R.outsideAll(spans, call.index)) continue;
    if (/captures/.test(call.args)) { writeSite = call; via = 'captures literal in the call'; break; }
    for (const [id] of binds) {
      if (new RegExp(`\\b${id.replace(/\$/g, '\\$')}\\b`).test(call.args)) { writeSite = call; via = `one hop via \`${id}\``; break; }
    }
    if (writeSite) break;
  }
  say(`  ${p}`);
  say(`     unit ${unitOf(p)}  (K_ART: publishes a .out and no stderr artefact)`);
  if (accSite) say(`     ACC   line ${lineOf(text, accSite.index)}:  ${JSON.stringify(text.slice(accSite.index, accSite.index + 40).split('\n')[0])}`);
  else say('     ACC   NONE FOUND — this member would be a FALSE POSITIVE');
  if (writeSite) {
    say(`     WRITE line ${lineOf(text, writeSite.index)}:  writeFileSync(${JSON.stringify(writeSite.args.replace(/\s+/g, ' ').slice(0, 90))}`);
    say(`     via   ${via}`);
  } else say('     WRITE NONE FOUND — this member would be a FALSE POSITIVE');
  const bothReal = accSite !== null && writeSite !== null;
  say(`     ${bothReal ? 'REAL  ' : 'FALSE '} both conjuncts matched in code, outside every comment and string span`);
  say('');
}
const realSix = six.filter((p) => {
  const text = texts.get(p); const spans = R.nonCodeSpans(text, true);
  const ar = new RegExp(SRC_ACC, 'g'); let a, acc = false;
  while ((a = ar.exec(text)) !== null) if (R.outsideAll(spans, a.index)) { acc = true; break; }
  return acc && R.member(text, true);
});
say(`§2 VERDICT: ${realSix.length} of ${six.length} are real; ${six.length - realSix.length} false positive(s)`);
say(`§2 the row-1 differential of 3 survives iff the 3 units still each hold >= 1 real member:`);
const newUnits = [...new Set(six.map(unitOf))].filter((u) => !asPub.some((p) => unitOf(p) === u));
for (const u of newUnits.sort()) say(`     ${u}  real members ${realSix.filter((p) => unitOf(p) === u).length}`);
say('');
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
