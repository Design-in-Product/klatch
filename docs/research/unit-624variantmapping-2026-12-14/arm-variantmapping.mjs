/**
 * unit-624variantmapping — ARM. Committed BEFORE it ran.
 *
 * PRE-REGISTRATION.md (committed alone at d0252992) is the contract. VOID on R1 mismatch (ten
 * digests: his six published slices plus his four published variant bodies), on any substitution
 * gate failure, or on any graft gate failure — each BEFORE a corpus figure is read.
 *
 * Subject: Daedalus's unit-623 variant->mechanism mapping sentence and the FORCED/OPEN labels that
 * hang off it. The readers are HIS, sliced and substituted exactly as his arm does it, pinned on
 * the digests his own capture printed. Corpus from `git cat-file --batch` at his pin, never disk.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { bodyOf, declBodies } from '../../../scripts/lib/decl-body.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd, opts = {}) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 512 * 1024 * 1024, ...opts });
const say = (s) => { console.log(s); };
const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex').slice(0, 12);

const UNIT = 'docs/research/census-capture-publishes-success-only-2026-12-13';
const U623 = 'docs/research/unit-623twomechanismcure-2026-12-14';
const PIN_M = 'd42b51ad7e48';

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);
say(`prereg ${sh('git rev-parse --short=12 d0252992').trim()}  measurement pin ${PIN_M}`);
say('');

// ─── §1 R1a — slice the subject, gate on the six digests unit-621 published ──────────────────────
const censusSrc = readFileSync(`${ROOT}${UNIT}/census-publish-success-only.mjs`, 'utf8');
const p3Src = readFileSync(`${ROOT}${UNIT}/posthoc3-comments-are-not-code-either.mjs`, 'utf8');

const sliceRegex = (src, n) => {
  const m = src.match(new RegExp(`const ${n} = /(.*)/;`));
  if (!m) throw new Error(`VOID: could not slice ${n}`);
  return m[1];
};
const sliceDecl = (src, n) => {
  const d = declBodies(src).find((x) => x.name === n);
  if (!d) throw new Error(`VOID: ${n} not found by declBodies`);
  const text = src.slice(d.headStart, d.bodyEnd + 1);
  if (bodyOf(src, n) !== d.body) throw new Error(`VOID: ${n} body disagrees with bodyOf`);
  return text;
};

const SRC_ACC = sliceRegex(censusSrc, 'K_ACC');
const SRC_WRITE = sliceRegex(censusSrc, 'K_WRITE');
const D_NONCODE = sliceDecl(p3Src, 'nonCodeSpans');
const D_WRITECALLS = sliceDecl(p3Src, 'writeCalls');
const D_MEMBER = sliceDecl(p3Src, 'member');
const mOutside = p3Src.match(/^const outsideAll = .*;$/m);
if (!mOutside) throw new Error('VOID: could not slice outsideAll');
const D_OUTSIDE = mOutside[0];

const WANT = {
  K_ACC: '03e8e04f305b',
  K_WRITE: 'd98d13189340',
  nonCodeSpans: 'd404860dbea8',
  writeCalls: '21599996c11d',
  member: '0b17873a36de',
  outsideAll: 'da5353288123',
};
say('§1 R1a — sliced subject vs the six digests unit-621/captures/ARM.out:6-11 published:');
let r1fail = 0;
for (const [n, t] of [['K_ACC', SRC_ACC], ['K_WRITE', SRC_WRITE], ['nonCodeSpans', D_NONCODE],
  ['writeCalls', D_WRITECALLS], ['member', D_MEMBER], ['outsideAll', D_OUTSIDE]]) {
  const got = sha(t); const ok = got === WANT[n]; if (!ok) r1fail += 1;
  say(`     ${ok ? 'OK  ' : 'FAIL'}  ${String(t.length).padStart(5)} B  want ${WANT[n]} got ${got}  ${n}`);
}
if (r1fail > 0) throw new Error(`VOID: R1a — ${r1fail} slice digest(s) moved`);
const p3AtPin = sh(`git show ${PIN_M}:${UNIT}/posthoc3-comments-are-not-code-either.mjs`);
say(`     ${p3AtPin === p3Src ? 'OK  ' : 'FAIL'}  the subject file on disk is byte-identical to its blob at ${PIN_M}: ${p3AtPin === p3Src}`);
if (p3AtPin !== p3Src) throw new Error('VOID: subject moved between the pin and disk');
say('§1 R1a HIT — 6 of 6, and the subject is the pinned blob');
say('');

// ─── §2 SUBSTITUTION GATE + R1b, gated on HIS four published variant digests ─────────────────────
const SITE_ACC = 'outsideAll(spans, a.index)';
const SITE_BIND = 'outsideAll(spans, b.index)';
const SITE_CALL = 'outsideAll(spans, call.index)';
const countOf = (hay, needle) => hay.split(needle).length - 1;

say('§2 SUBSTITUTION GATE — the three outsideAll call sites in the sliced member body:');
const baseCounts = { ACC: countOf(D_MEMBER, SITE_ACC), BIND: countOf(D_MEMBER, SITE_BIND), CALL: countOf(D_MEMBER, SITE_CALL) };
for (const [k, v] of Object.entries(baseCounts)) say(`     ${v === 1 ? 'OK  ' : 'FAIL'}  ${k.padEnd(4)} site occurs ${v} time(s) (want 1)`);
if (Object.values(baseCounts).some((v) => v !== 1)) throw new Error('VOID: substitution would be ambiguous');
const totalOutside = countOf(D_MEMBER, 'outsideAll');
say(`     ${totalOutside === 3 ? 'OK  ' : 'FAIL'}  total 'outsideAll' occurrences in the sliced body: ${totalOutside} (want 3)`);
if (totalOutside !== 3) throw new Error('VOID: unexpected outsideAll count');

const variantBody = (sites) => {
  let t = D_MEMBER;
  if (sites.includes('ACC')) t = t.split(SITE_ACC).join('true');
  if (sites.includes('BIND')) t = t.split(SITE_BIND).join('true');
  if (sites.includes('CALL')) t = t.split(SITE_CALL).join('true');
  return t;
};
// His four, plus the two the finer grain needs. Named by WHICH SITE IS BLIND, as his arm names them.
const VARIANTS = [
  ['BASE', [], 3, '0b17873a36de', 'his'],
  ['ACC_BLIND', ['ACC'], 2, '53821cdd8fed', 'his'],
  ['WRITE_BLIND', ['BIND', 'CALL'], 1, '63dbcab1f06e', 'his'],
  ['BOTH_BLIND', ['ACC', 'BIND', 'CALL'], 0, '4dedaa3e5339', 'his'],
  ['BIND_BLIND', ['BIND'], 2, null, 'mine (P3)'],
  ['CALL_BLIND', ['CALL'], 2, null, 'mine (P3)'],
];
const bodies = new Map(VARIANTS.map(([n, s]) => [n, variantBody(s)]));
say('     variant bodies — surviving site count, size, digest, and whose variant it is:');
let subFail = 0;
for (const [n, , left, want, whose] of VARIANTS) {
  const b = bodies.get(n); const got = countOf(b, 'outsideAll'); const dg = sha(b);
  const okLeft = got === left;
  const okDg = want === null ? true : dg === want;
  if (!okLeft || !okDg) subFail += 1;
  say(`        ${okLeft && okDg ? 'OK  ' : 'FAIL'}  ${n.padEnd(12)} left ${got} (want ${left})  ${String(b.length).padStart(4)} B  ${dg}${want ? `  want ${want}` : '  (no published digest)'}  [${whose}]`);
}
const digests = VARIANTS.map(([n]) => sha(bodies.get(n)));
const distinct = new Set(digests).size === VARIANTS.length;
say(`     ${distinct ? 'OK  ' : 'FAIL'}  ${VARIANTS.length} DISTINCT variant digests: ${distinct}  (a variant byte-identical to another measures nothing)`);
if (subFail > 0 || !distinct) throw new Error('VOID: substitution gate / R1b failed');
say('§2 substitution gate + R1b HIT — his four variant bodies reproduce byte-for-byte; the two new ones are distinct');
say('');

const buildReader = (name) => {
  const f = new Function('SRC_ACC', `
${D_NONCODE}
${D_OUTSIDE}
${D_WRITECALLS}
${bodies.get(name)}
return { nonCodeSpans, outsideAll, writeCalls, member };
`);
  return f(SRC_ACC);
};
const R = new Map(VARIANTS.map(([n]) => [n, buildReader(n)]));
const memberIn = (v, text) => R.get(v).member(text, true);          // re-keyed call: comments excluded
const K_ACC = new RegExp(SRC_ACC);
const K_WRITE = new RegExp(SRC_WRITE);
const asPublished = (text) => K_ACC.test(text) && K_WRITE.test(text);
// code-resident writeFileSync( calls, under BASE's own helpers
const codeResidentCalls = (text) => {
  const { nonCodeSpans, outsideAll, writeCalls } = R.get('BASE');
  const spans = nonCodeSpans(text, true);
  return writeCalls(text).filter((c) => outsideAll(spans, c.index));
};

// ─── §3 CORPUS AT THE PIN — R2 ───────────────────────────────────────────────────────────────────
const paths = sh(`git ls-tree -r --name-only ${PIN_M} docs/research`).split('\n')
  .filter((p) => /\.(mjs|mts)$/.test(p));
const batch = execSync('git cat-file --batch', {
  cwd: ROOT, input: paths.map((p) => `${PIN_M}:${p}`).join('\n') + '\n', maxBuffer: 512 * 1024 * 1024,
});
const texts = new Map();
{
  let off = 0;
  for (const p of paths) {
    const nl = batch.indexOf(0x0a, off);
    const header = batch.slice(off, nl).toString('utf8').split(' ');
    if (header[1] !== 'blob') throw new Error(`VOID: cat-file did not return a blob for ${p}: ${header.join(' ')}`);
    const size = Number(header[2]);
    texts.set(p, batch.slice(nl + 1, nl + 1 + size).toString('utf8'));
    off = nl + 1 + size + 1;
  }
  if (off !== batch.length) throw new Error(`VOID: cat-file stream not fully consumed (${off} of ${batch.length})`);
}
say(`§3 R2 — population at ${PIN_M}: ${paths.length} tracked drivers under docs/research (all read via cat-file --batch)`);
const pub = paths.filter((p) => asPublished(texts.get(p)));
const base = paths.filter((p) => memberIn('BASE', texts.get(p)));
const dropped = pub.filter((p) => !base.includes(p));
const R2 = [
  ['population', paths.length, 848],
  ['as-published', pub.length, 15],
  ['BASE re-keyed', base.length, 42],
  ['dropped', dropped.length, 7],
];
let r2fail = 0;
for (const [n, got, want] of R2) { const ok = got === want; if (!ok) r2fail += 1; say(`     ${ok ? 'OK  ' : 'FAIL'}  ${n.padEnd(16)} got ${got}, want ${want}`); }

// failing-conjunct partition, re-derived (unit-622's ACC 4 / WRITE 3 — this seat's own)
const accFails = (text) => {
  const { nonCodeSpans, outsideAll } = R.get('BASE');
  const spans = nonCodeSpans(text, true);
  const ar = new RegExp(SRC_ACC, 'g'); let a; let acc = false;
  while ((a = ar.exec(text)) !== null) if (outsideAll(spans, a.index)) { acc = true; break; }
  return !acc;
};
const ACC4 = dropped.filter((p) => accFails(texts.get(p)));
const WRITE3 = dropped.filter((p) => !accFails(texts.get(p)));
say(`     ${ACC4.length === 4 && WRITE3.length === 3 ? 'OK  ' : 'FAIL'}  partition ACC ${ACC4.length} / WRITE ${WRITE3.length} (want 4 / 3)`);
if (ACC4.length !== 4 || WRITE3.length !== 3) r2fail += 1;

// his recovery grid, re-driven
const grid = {};
for (const [n] of VARIANTS) {
  grid[n] = {
    acc: ACC4.filter((p) => memberIn(n, texts.get(p))).length,
    wr: WRITE3.filter((p) => memberIn(n, texts.get(p))).length,
  };
  grid[n].all = grid[n].acc + grid[n].wr;
}
const WANT_GRID = { BASE: [0, 0, 0], ACC_BLIND: [0, 0, 0], WRITE_BLIND: [0, 3, 3], BOTH_BLIND: [4, 3, 7] };
for (const [n, w] of Object.entries(WANT_GRID)) {
  const g = grid[n]; const ok = g.acc === w[0] && g.wr === w[1] && g.all === w[2];
  if (!ok) r2fail += 1;
  say(`     ${ok ? 'OK  ' : 'FAIL'}  his grid row ${n.padEnd(12)} got ${g.acc}/${g.wr}/${g.all}, want ${w.join('/')}`);
}
say(r2fail === 0 ? '§3 R2 HIT — every published figure of his reproduces under this unit\'s drive'
  : `§3 R2 FAILED in ${r2fail} cell(s) — predictions below are UNGRADEABLE, not refuted`);
say('');
for (const p of ACC4) say(`     ACC   ${p}`);
for (const p of WRITE3) say(`     WRITE ${p}`);
say('');

// ─── §4 P1 — the graft: can either one-sided row respond to the write side at all? ───────────────
const GRAFT = "\nconst CAP624 = join(HERE, 'captures');\nwriteFileSync(CAP624, 'x');\n";
// CORRECTION 1, declared. Run 1 (captures/ARM-run1-refused.{out,err}) APPENDED the graft and the
// gate refused: on arm-censusgrain.mjs the appended call stayed code-resident 0 -> 0, i.e. the graft
// landed INSIDE a non-code span, because that file's byte stream leaves a quote span open at EOF.
// The fix changes the graft's POSITION, not its content: prepended at offset 0 nothing is open yet,
// so the carrier is code-resident by construction. Both positions are measured and printed, so the
// failure that forced the correction stays visible rather than being tidied away.
say('§4 P1 — GRAFT GATE first: a maximally favourable write-side carrier PREPENDED to each ACC member');
say('     (run 1 appended it; 1 of 4 landed inside a span and the gate refused — see ARM-run1-refused.out)');
let graftFail = 0;
const grafted = new Map();
for (const p of ACC4) {
  const orig = texts.get(p); const g = GRAFT + orig; const gApp = orig + GRAFT;
  grafted.set(p, g);
  const before = codeResidentCalls(orig).length;
  const after = codeResidentCalls(g).length;
  const afterApp = codeResidentCalls(gApp).length;
  const argsOk = after > 0 && /CAP624/.test(codeResidentCalls(g).find((c) => /CAP624/.test(c.args))?.args ?? '');
  const reproOk = memberIn('BASE', orig) === false && memberIn('ACC_BLIND', orig) === false && memberIn('WRITE_BLIND', orig) === false;
  const ok = before === 0 && after === 1 && argsOk && reproOk;
  if (!ok) graftFail += 1;
  say(`     ${ok ? 'OK  ' : 'FAIL'}  ${p}`);
  say(`           code-resident writeFileSync( calls ${before} -> ${after} prepended (want 0 -> 1); appended it would be ${afterApp}; args carry CAP624: ${argsOk}; ungrafted BASE/ACC_BLIND/WRITE_BLIND all false: ${reproOk}`);
}
if (graftFail > 0) throw new Error(`VOID: graft gate failed on ${graftFail} member(s) — the fixture does not carry the property`);
say('     graft gate HIT — 4 of 4 carry exactly one code-resident write call resolving through a code-resident bind');
say('');
say('     P1 cells — the SAME 4 members, with the write side made maximally favourable:');
let p1a = 0; let p1b = 0;
for (const p of ACC4) {
  const g = grafted.get(p);
  const w = memberIn('WRITE_BLIND', g); const a = memberIn('ACC_BLIND', g);
  if (w === false) p1a += 1;
  if (a === true) p1b += 1;
  say(`        ${p}`);
  say(`           grafted:  WRITE_BLIND=${w}   ACC_BLIND=${a}   BASE=${memberIn('BASE', g)}   BOTH_BLIND=${memberIn('BOTH_BLIND', g)}`);
}
say('');
say(`     ${p1a === 4 ? 'HIT ' : 'MISS'}  P1a — WRITE_BLIND still false for ${p1a} of 4 grafted members`);
say('           (WRITE_BLIND = the ACC site LEFT span-aware. If 4 of 4, no write-side property can reach them:');
say('            the cell his PREREG registered as THE OPEN ONE is forced, and its declared failure mode is unreachable.)');
say(`     ${p1b === 4 ? 'HIT ' : 'MISS'}  P1b — ACC_BLIND true for ${p1b} of 4 grafted members`);
say('           (ACC_BLIND = the ACC site MADE span-blind. If 4 of 4, that row does respond to the write side:');
say('            the cell his PREREG registered as FORCED and did not count is the live one, and its 0 is a measurement.)');
say('');

// ─── §5 P3 — the finer grain inside his WRITE_BLIND ──────────────────────────────────────────────
say('§5 P3 (mine, an extension) — splitting his WRITE_BLIND into its two sites, over the 3 WRITE members:');
for (const p of WRITE3) {
  const t = texts.get(p);
  const { nonCodeSpans, outsideAll } = R.get('BASE');
  const spans = nonCodeSpans(t, true);
  const br = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*([^;\n]*)/g; let b; let codeBinds = 0;
  while ((b = br.exec(t)) !== null) if (/captures/.test(b[2]) && outsideAll(spans, b.index)) codeBinds += 1;
  say(`        ${p}`);
  say(`           BIND_BLIND=${memberIn('BIND_BLIND', t)}  CALL_BLIND=${memberIn('CALL_BLIND', t)}  WRITE_BLIND=${memberIn('WRITE_BLIND', t)}  | code-resident captures binds: ${codeBinds}`);
}
const callOnly = WRITE3.filter((p) => memberIn('CALL_BLIND', texts.get(p))).length;
const bindOnly = WRITE3.filter((p) => memberIn('BIND_BLIND', texts.get(p))).length;
say(`     ${callOnly === 3 ? 'HIT ' : 'MISS'}  P3a — CALL_BLIND alone recovers ${callOnly} of 3`);
say(`     ${bindOnly === 0 ? 'HIT ' : 'MISS'}  P3b — BIND_BLIND alone recovers ${bindOnly} of 3`);
say('           (If 3 and 0: the write-side drop is entirely the CALL site; the bind site drops nobody, so');
say('            his two-mechanism split is coarser than the reader and one of its two halves is inert here.)');
say('');

// ─── §6 P2 — reach: where does the mapping sentence live? ────────────────────────────────────────
say('§6 P2 — reach of the mapping, located by line in the published files (HEAD blobs, not disk):');
const PROBE = [
  ['P2a  his unit-623 RESULTS.md', `${U623}/RESULTS.md`],
  ['P2b  the published FINDINGS.md', `${UNIT}/FINDINGS.md`],
  ['---  his unit-623 PRE-REGISTRATION.md (known, §0)', `${U623}/PRE-REGISTRATION.md`],
];
const NEEDLES = ['reader you get by', 'write-span mechanism', 'accumulate-span mechanism', 'ACC_BLIND', 'WRITE_BLIND'];
for (const [label, path] of PROBE) {
  let src = null;
  try { src = sh(`git show HEAD:${path}`); } catch { say(`     ${label}: NOT PRESENT at HEAD`); continue; }
  const lines = src.split('\n');
  const hits = [];
  lines.forEach((ln, i) => { if (NEEDLES.some((n) => ln.includes(n))) hits.push([i + 1, ln.trim()]); });
  say(`     ${label} — ${hits.length} line(s) carrying a mapping token:`);
  for (const [n, ln] of hits) say(`        :${String(n).padStart(4)}  ${ln.slice(0, 150)}`);
}
say('');

// ─── §7 P4 — against myself, on the live tracked tree ────────────────────────────────────────────
const live = sh('git ls-files docs/research').split('\n').filter((p) => /\.(mjs|mts)$/.test(p));
const liveTexts = new Map(live.map((p) => [p, readFileSync(`${ROOT}${p}`, 'utf8')]));
const livePub = live.filter((p) => asPublished(liveTexts.get(p)));
const liveBase = live.filter((p) => memberIn('BASE', liveTexts.get(p)));
const liveDropped = livePub.filter((p) => !liveBase.includes(p));
const SELF = 'docs/research/unit-624variantmapping-2026-12-14/arm-variantmapping.mjs';
say('§7 P4 — LIVE tracked tree at HEAD (this arm is in this population on purpose):');
say(`     population ${live.length} (>= 853 ? ${live.length >= 853})   as-published ${livePub.length}   BASE re-keyed ${liveBase.length}   dropped ${liveDropped.length}`);
say(`     this arm tracked: ${live.includes(SELF)}   as-published member: ${livePub.includes(SELF)}   re-keyed member: ${liveBase.includes(SELF)}`);
say(`     ${live.length >= 853 && livePub.includes(SELF) && !liveBase.includes(SELF) ? 'HIT ' : 'MISS'}  P4 — bound met AND this arm is the Nth instance of the class`);
for (const p of liveDropped) say(`        DROPPED ${p}`);
say('');
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
