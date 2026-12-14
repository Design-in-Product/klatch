/**
 * unit-623twomechanismcure — ARM. Committed BEFORE it ran.
 *
 * PRE-REGISTRATION.md (committed alone at 9d9ca228) is the contract. VOID on R1 mismatch, on any
 * substitution-gate failure, on any fixture-property failure, or on any battery cell — each of those
 * BEFORE a single corpus figure is read.
 *
 * Subject: the published `member()` in
 * census-capture-publishes-success-only-2026-12-13/posthoc3-comments-are-not-code-either.mjs.
 * Corpus figures come from `git show <pin>:<path>`. The working tree is read for exactly two things,
 * both labelled: slicing the published reader (the subject), and P5's deliberate live-tree reading.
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
say(`prereg ${sh('git rev-parse --short=12 9d9ca228').trim()}  measurement pin ${PIN_M}`);
say('');

// ─── §1 R1 — slice the subject, gate on the digests unit-621 published and unit-622 re-pinned ────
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
if (bodyOf(p3Src, 'outsideAll') !== null) throw new Error('VOID: outsideAll is no longer a concise body');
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
const SLICES = [['K_ACC', SRC_ACC], ['K_WRITE', SRC_WRITE], ['nonCodeSpans', D_NONCODE],
  ['writeCalls', D_WRITECALLS], ['member', D_MEMBER], ['outsideAll', D_OUTSIDE]];
say('§1 R1 — sliced subject vs the digests unit-621/captures/ARM.out:6-11 published:');
let r1fail = 0;
for (const [n, t] of SLICES) {
  const got = sha(t); const ok = got === WANT[n]; if (!ok) r1fail += 1;
  say(`     ${ok ? 'OK  ' : 'FAIL'}  ${String(t.length).padStart(5)} B  want ${WANT[n]} got ${got}  ${n}`);
}
if (r1fail > 0) throw new Error(`VOID: R1 — ${r1fail} slice digest(s) moved. This is not the reader either memo is about.`);
say('§1 R1 HIT — 6 of 6 byte-identical to the published run');
say('');

// ─── §2 SUBSTITUTION GATE — the three call sites, counted before and after ───────────────────────
const SITE_ACC = 'outsideAll(spans, a.index)';
const SITE_BIND = 'outsideAll(spans, b.index)';
const SITE_CALL = 'outsideAll(spans, call.index)';
const countOf = (hay, needle) => hay.split(needle).length - 1;

say('§2 SUBSTITUTION GATE — the three outsideAll call sites in the sliced member body:');
const baseCounts = { ACC: countOf(D_MEMBER, SITE_ACC), BIND: countOf(D_MEMBER, SITE_BIND), CALL: countOf(D_MEMBER, SITE_CALL) };
for (const [k, v] of Object.entries(baseCounts)) {
  say(`     ${v === 1 ? 'OK  ' : 'FAIL'}  ${k.padEnd(4)} site occurs ${v} time(s) in the sliced body (want 1)`);
}
if (Object.values(baseCounts).some((v) => v !== 1)) {
  throw new Error('VOID: the sliced member body does not carry exactly one of each call site; the substitution would be ambiguous');
}
const totalOutside = countOf(D_MEMBER, 'outsideAll');
say(`     ${totalOutside === 3 ? 'OK  ' : 'FAIL'}  total 'outsideAll' occurrences in the sliced body: ${totalOutside} (want 3 — no fourth site, and the definition is NOT inside this body)`);
if (totalOutside !== 3) throw new Error('VOID: unexpected outsideAll occurrence count in the sliced member body');

const variantBody = (blindAcc, blindWrite) => {
  let t = D_MEMBER;
  if (blindAcc) t = t.split(SITE_ACC).join('true');
  if (blindWrite) t = t.split(SITE_BIND).join('true').split(SITE_CALL).join('true');
  return t;
};
const VARIANTS = [
  ['BASE', false, false],
  ['ACC_BLIND', true, false],
  ['WRITE_BLIND', false, true],
  ['BOTH_BLIND', true, true],
];
const bodies = new Map(VARIANTS.map(([n, a, w]) => [n, variantBody(a, w)]));
say('     variant bodies, with the surviving site count and a digest each:');
for (const [n] of VARIANTS) {
  const b = bodies.get(n);
  say(`        ${n.padEnd(12)} outsideAll left: ${countOf(b, 'outsideAll')}  ${String(b.length).padStart(4)} B  ${sha(b)}`);
}
const expectLeft = { BASE: 3, ACC_BLIND: 2, WRITE_BLIND: 1, BOTH_BLIND: 0 };
let subFail = 0;
for (const [n] of VARIANTS) {
  const got = countOf(bodies.get(n), 'outsideAll');
  if (got !== expectLeft[n]) { subFail += 1; say(`        FAIL ${n}: ${got} sites left, want ${expectLeft[n]}`); }
}
const digests = VARIANTS.map(([n]) => sha(bodies.get(n)));
const distinct = new Set(digests).size === 4;
say(`     ${distinct ? 'OK  ' : 'FAIL'}  four DISTINCT variant digests: ${distinct}  (a variant byte-identical to BASE is a dead cripple)`);
if (subFail > 0 || !distinct) throw new Error('VOID: substitution gate failed');
say('§2 substitution gate HIT');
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
const K_ACC = new RegExp(SRC_ACC);
const K_WRITE = new RegExp(SRC_WRITE);

// span helpers, used for reporting the KIND of each occurrence rather than a boolean (L3)
const spansOf = (text) => R.get('BASE').nonCodeSpans(text, true);
function spanKindAt(text, pos) {
  const s = spansOf(text).find(([a, b]) => pos > a && pos < b);
  if (!s) return 'CODE';
  const head = text.slice(Math.max(0, s[0]), Math.max(0, s[0]) + 3);
  if (head.includes('//')) return 'line-comment';
  if (head.includes('/*')) return 'block-comment';
  return `quote ${text[s[0]]}`;
}
const lineOf = (text, pos) => text.slice(0, pos).split('\n').length;
const lineTextAt = (text, pos) => text.split('\n')[lineOf(text, pos) - 1].trim().slice(0, 96);
function accOutside(text) {
  const spans = spansOf(text);
  const ar = new RegExp(SRC_ACC, 'g'); let a;
  while ((a = ar.exec(text)) !== null) if (R.get('BASE').outsideAll(spans, a.index)) return true;
  return false;
}
const matchesWithKind = (text, srcKey) => {
  const re = new RegExp(srcKey, 'g'); let m; const out = [];
  while ((m = re.exec(text)) !== null) out.push({ i: m.index, kind: spanKindAt(text, m.index) });
  return out;
};

// ─── §3 FIXTURES, and a property gate on each one BEFORE it is used as a KP ──────────────────────
const F_REAL = "const CAP = join(HERE, 'captures');\nconst L = [];\nL.push('x');\nwriteFileSync(join(CAP, 'a.out'), L.join('\\n'));\n";
const F_ACC_SPAN = "const CAP = join(HERE, 'captures');\nconst q = \"L.push(\";\nwriteFileSync(join(CAP, 'a.out'), 'x');\n";
const F_WR_SPAN = "const L = [];\nL.push('x');\n// writeFileSync(captures/a.out) is the call we are discussing\n";
const F_BOTH_SPAN = "const q = \"L.push(\";\n/* and writeFileSync(captures/a.out) is the call we are discussing */\n";
const FIXTURES = [['F_REAL', F_REAL], ['F_ACC_SPAN', F_ACC_SPAN], ['F_WR_SPAN', F_WR_SPAN], ['F_BOTH_SPAN', F_BOTH_SPAN]];

say('§3 FIXTURE PROPERTY GATE — each fixture checked against the SLICED keys for the shape it claims,');
say('     so a fixture is a carrier of the property and not an analogy to it:');
const PROPS = {
  // name: [accMatches>0, accAllSpanResident, writeMatches>0, writeAllSpanResident]
  // F_REAL and F_ACC_SPAN both reach `captures` through a one-hop binding, which is exactly the
  // form the as-published K_WRITE regex cannot see, so both carry ZERO K_WRITE matches BY
  // CONSTRUCTION. That is the registered shape ("write call real"), not a relaxed expectation.
  F_REAL: [true, false, false, null],
  F_ACC_SPAN: [true, true, false, null],
  F_WR_SPAN: [true, false, true, true],
  F_BOTH_SPAN: [true, true, true, true],
};
let fxFail = 0;
for (const [n, t] of FIXTURES) {
  const accs = matchesWithKind(t, SRC_ACC);
  const wrs = matchesWithKind(t, SRC_WRITE);
  const accAllSpan = accs.length > 0 && accs.every((h) => h.kind !== 'CODE');
  const wrAllSpan = wrs.length > 0 ? wrs.every((h) => h.kind !== 'CODE') : null;
  const [wAcc, wAccSpan, wWr, wWrSpan] = PROPS[n];
  const ok = (accs.length > 0) === wAcc && accAllSpan === wAccSpan && (wrs.length > 0) === wWr && wrAllSpan === wWrSpan;
  if (!ok) fxFail += 1;
  say(`     ${ok ? 'OK  ' : 'FAIL'}  ${n.padEnd(12)} K_ACC matches ${accs.length} [${accs.map((h) => h.kind).join(',') || '-'}]  K_WRITE matches ${wrs.length} [${wrs.map((h) => h.kind).join(',') || '-'}]`);
  say(`           want accAnyMatch=${wAcc} accAllSpanResident=${wAccSpan} wrAnyMatch=${wWr} wrAllSpanResident=${wWrSpan}; got ${accs.length > 0} ${accAllSpan} ${wrs.length > 0} ${wrAllSpan}`);
}
if (fxFail > 0) throw new Error(`VOID: ${fxFail} fixture(s) do not carry the property they are registered for`);
say('§3 fixture property gate HIT — 4 of 4');
say('');

// ─── §4 BATTERY — the full 4 x 4 arm x variant grid, VOID on one cell ───────────────────────────
const EXPECT = {
  F_REAL: { BASE: true, ACC_BLIND: true, WRITE_BLIND: true, BOTH_BLIND: true },
  F_ACC_SPAN: { BASE: false, ACC_BLIND: true, WRITE_BLIND: false, BOTH_BLIND: true },
  F_WR_SPAN: { BASE: false, ACC_BLIND: false, WRITE_BLIND: true, BOTH_BLIND: true },
  F_BOTH_SPAN: { BASE: false, ACC_BLIND: false, WRITE_BLIND: false, BOTH_BLIND: true },
};
say('§4 BATTERY — 4 fixtures x 4 variants, every cell registered in PRE-REGISTRATION.md:');
say(`     ${'fixture'.padEnd(12)} ${VARIANTS.map(([n]) => n.padEnd(12)).join(' ')}`);
let cells = 0; let cellFail = 0;
for (const [n, t] of FIXTURES) {
  const row = [];
  for (const [v] of VARIANTS) {
    const got = R.get(v).member(t, true);
    const want = EXPECT[n][v];
    cells += 1; if (got !== want) cellFail += 1;
    row.push(`${got === want ? ' ' : '!'}${String(got).padEnd(11)}`);
  }
  say(`     ${n.padEnd(12)} ${row.join(' ')}`);
}
say(`§4 battery ${cells - cellFail} of ${cells}${cellFail ? ` — ${cellFail} FAILED` : ''}`);
if (cellFail > 0) throw new Error(`VOID: ${cellFail} of ${cells} battery cells failed`);
say('');

// ─── §5 R2 — reproduce the published population and drop set under this unit's own drive ────────
const treeAt = (pin) => sh(`git ls-tree -r --name-only ${pin} -- docs/research`).split('\n').filter(Boolean);
const driversAt = (pin) => treeAt(pin).filter((p) => /\.(mjs|mts)$/.test(p));
const textCache = new Map();
const textAt = (pin, p) => {
  const k = `${pin}:${p}`;
  if (!textCache.has(k)) {
    let v = null;
    try { v = sh(`git show ${pin}:${p}`); } catch { v = null; }
    textCache.set(k, v);
  }
  return textCache.get(k);
};
const minus = (a, b) => a.filter((x) => !b.includes(x));

const popM = driversAt(PIN_M);
const asPubM = popM.filter((p) => { const t = textAt(PIN_M, p); return t !== null && K_ACC.test(t) && K_WRITE.test(t); });
const memberAt = (variant, pin, paths) => paths.filter((p) => { const t = textAt(pin, p); return t !== null && R.get(variant).member(t, true); });
const baseM = memberAt('BASE', PIN_M, popM);
const dropped = minus(asPubM, baseM);

const PUB_DROPPED = [
  `${UNIT}/addendum-grain-reach-and-quoting.mjs`,
  `${UNIT}/posthoc3-comments-are-not-code-either.mjs`,
  'docs/research/unit-616censusgrain-2026-12-13/arm-censusgrain.mjs',
  'docs/research/unit-617offsetcure-2026-12-13/arm-offsetcure.mjs',
  'docs/research/unit-618phantomspan-2026-12-13/arm-phantomspan.mjs',
  'docs/research/unit-618phantomspan-2026-12-13/posthoc-is-the-zero-forced.mjs',
  'docs/research/unit-620parityreachgrade-2026-12-14/arm-parityreachgrade.mjs',
];
say(`§5 R2 — population at ${PIN_M}: ${popM.length} tracked drivers under docs/research`);
const r2 = [
  ['as-published @measurement', asPubM.length, 15],
  ['BASE re-keyed @measurement', baseM.length, 42],
  ['dropped (as-published \\ BASE)', dropped.length, 7],
];
let r2fail = 0;
for (const [label, got, want] of r2) {
  const ok = got === want; if (!ok) r2fail += 1;
  say(`     ${ok ? 'OK  ' : 'FAIL'}  ${label}: got ${got}, want ${want}`);
}
const dropListSame = JSON.stringify([...dropped].sort()) === JSON.stringify([...PUB_DROPPED].sort());
say(`     ${dropListSame ? 'OK  ' : 'FAIL'}  dropped member LIST identical to the published one: ${dropListSame}`);
if (!dropListSame) {
  for (const p of minus(dropped, PUB_DROPPED)) say(`        MINE-ONLY ${p}`);
  for (const p of minus(PUB_DROPPED, dropped)) say(`        PUB-ONLY  ${p}`);
}
const r2hit = r2fail === 0 && dropListSame;
say(`§5 R2 ${r2hit ? 'HIT' : 'REFUTED'} — ${r2.length - r2fail} of ${r2.length} counts plus the list`);
say('');

// ─── §6 the ACC/WRITE partition, re-derived here (Theseus's construction, L5) ────────────────────
const conjunctOf = (t) => (accOutside(t) ? 'WRITE' : 'ACC');
const partition = { ACC: [], WRITE: [] };
for (const p of [...dropped].sort()) partition[conjunctOf(textAt(PIN_M, p))].push(p);
say(`§6 failing-conjunct partition, re-derived by this unit's own code: ACC ${partition.ACC.length}, WRITE ${partition.WRITE.length}`);
say(`     ${partition.ACC.length === 4 && partition.WRITE.length === 3 ? 'OK  ' : 'FAIL'}  matches unit-622's ACC 4 / WRITE 3: ${partition.ACC.length === 4 && partition.WRITE.length === 3}`);
for (const k of ['ACC', 'WRITE']) for (const p of partition[k]) say(`        ${k.padEnd(5)} ${p}`);
say('');

// ─── §7 THE GRID — every dropped member under every variant, per member, not as a count ──────────
say('§7 P1 / P2 / P3 / P4 — the 7 dropped members under each variant. Recovery = member() true again.');
say('');
const grid = [];
for (const p of [...dropped].sort()) {
  const t = textAt(PIN_M, p);
  const conj = conjunctOf(t);
  const per = {};
  for (const [v] of VARIANTS) per[v] = R.get(v).member(t, true);
  grid.push({ p, conj, per });
  const calls = R.get('BOTH_BLIND').writeCalls(t);
  const spans = spansOf(t);
  const codeCalls = calls.filter((c) => R.get('BASE').outsideAll(spans, c.index));
  const binds = []; const br = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*([^;\n]*)/g; let b;
  while ((b = br.exec(t)) !== null) if (/captures/.test(b[2]) && R.get('BASE').outsideAll(spans, b.index)) binds.push(b[1]);
  say(`  ${p}`);
  say(`     fails at the ${conj} conjunct   BASE=${per.BASE} ACC_BLIND=${per.ACC_BLIND} WRITE_BLIND=${per.WRITE_BLIND} BOTH_BLIND=${per.BOTH_BLIND}`);
  say(`     writeFileSync( calls: ${calls.length} total, ${codeCalls.length} code-resident; code-resident captures binds: ${binds.length}${binds.length ? ` [${binds.join(', ')}]` : ''}`);
  for (const c of codeCalls) say(`        CODE-RESIDENT CALL  line ${String(lineOf(t, c.index)).padStart(4)}  args contain 'captures': ${/captures/.test(c.args)}  ${lineTextAt(t, c.index)}`);
  for (const h of matchesWithKind(t, SRC_WRITE)) say(`        K_WRITE match       line ${String(lineOf(t, h.i)).padStart(4)}  ${h.kind.padEnd(13)}  ${lineTextAt(t, h.i)}`);
  if (conj === 'ACC') for (const h of matchesWithKind(t, SRC_ACC)) say(`        K_ACC match         line ${String(lineOf(t, h.i)).padStart(4)}  ${h.kind.padEnd(13)}  ${lineTextAt(t, h.i)}`);
  say('');
}
const recovered = (v, set) => set.filter((g) => g.per[v] === true).length;
const accSet = grid.filter((g) => g.conj === 'ACC');
const wrSet = grid.filter((g) => g.conj === 'WRITE');
say('§7 SUMMARY — recovered (member() true again) out of each sub-population:');
say(`     ${'variant'.padEnd(12)} ACC-conjunct (${accSet.length})   WRITE-conjunct (${wrSet.length})   all 7`);
for (const [v] of VARIANTS) {
  say(`     ${v.padEnd(12)} ${String(recovered(v, accSet)).padStart(12)}   ${String(recovered(v, wrSet)).padStart(14)}   ${String(recovered(v, grid)).padStart(5)}`);
}
say('');
const p1 = recovered('ACC_BLIND', accSet) === 0;
const p2 = recovered('WRITE_BLIND', accSet) === 0;
const p3 = recovered('WRITE_BLIND', wrSet) === wrSet.length && wrSet.length === 3;
const p4a = recovered('ACC_BLIND', grid) < 7 && recovered('WRITE_BLIND', grid) < 7;
const p4b = recovered('BOTH_BLIND', grid) === 7;
say(`     ${p1 ? 'HIT    ' : 'REFUTED'}  P1 (FORCED, NOT COUNTED) — ACC_BLIND recovers 0 of the ${accSet.length} ACC-conjunct members`);
say(`     ${p2 ? 'HIT    ' : 'REFUTED'}  P2 (THE OPEN ONE) — WRITE_BLIND recovers 0 of the ${accSet.length} ACC-conjunct members`);
say(`     ${p3 ? 'HIT    ' : 'REFUTED'}  P3 — WRITE_BLIND recovers exactly the ${wrSet.length} WRITE-conjunct members`);
say(`     ${p4a ? 'HIT    ' : 'REFUTED'}  P4a — no single-mechanism cure recovers all 7`);
say(`     ${p4b ? 'HIT    ' : 'REFUTED'}  P4b (near-forced) — BOTH_BLIND recovers 7 of 7`);
say('');

// ─── §8 P5 — the deliberate LIVE-TREE reading, labelled, never mixed into a pinned figure ────────
say('§8 P5 — LIVE TRACKED TREE at HEAD (not a pinned figure; this arm is in this population on purpose):');
const liveAll = sh('git ls-files docs/research').split('\n').filter((p) => /\.(mjs|mts)$/.test(p));
const liveText = new Map(liveAll.map((p) => [p, readFileSync(`${ROOT}${p}`, 'utf8')]));
const liveAsPub = liveAll.filter((p) => K_ACC.test(liveText.get(p)) && K_WRITE.test(liveText.get(p)));
const liveBase = liveAll.filter((p) => R.get('BASE').member(liveText.get(p), true));
const liveDropped = minus(liveAsPub, liveBase);
const SELF = 'docs/research/unit-623twomechanismcure-2026-12-14/arm-twomechanismcure.mjs';
say(`     population: ${liveAll.length}  (>= 852 ? ${liveAll.length >= 852})`);
say(`     as-published: ${liveAsPub.length}   BASE re-keyed: ${liveBase.length}   dropped: ${liveDropped.length}`);
say(`     this arm tracked at HEAD: ${liveAll.includes(SELF)}`);
const selfAsPub = liveAsPub.includes(SELF);
const selfBase = liveBase.includes(SELF);
say(`     this arm — as-published member: ${selfAsPub}   BASE re-keyed member: ${selfBase}`);
const p5 = liveAll.length >= 852 && selfAsPub && !selfBase;
say(`     ${p5 ? 'HIT    ' : 'REFUTED'}  P5 — population >= 852 AND this arm joins the as-published key and not the re-keyed one`);
say('     the dropped set on the live tree, in full:');
for (const p of [...liveDropped].sort()) say(`        DROPPED ${p}`);
say('');
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
