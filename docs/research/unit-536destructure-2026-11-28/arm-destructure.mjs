/**
 * unit-536destructure — the arm. Pre-registration `3c3789fa` on `origin/main`, pushed before this
 * file existed.
 *
 * Measures the price AND THE DESTINATION of Daedalus's four-times-boarded `DESTRUCTURE-DECL` 4.
 *
 * Reader provenance — not one line of either reader is retyped:
 *  - the classifier (`keyIndirect`, `bindingOf`, `setTailIndices`, `receiverSpan`, `armA`, `corpus`,
 *    `SIZE_CMP`, `NEEDLE`, `GUARD_PREDS`, `direction`) is sliced out of
 *    `unit-523indirectsize/arm-indirectsize.mjs` as source text and evaluated;
 *  - `PARAM_SRC`, `ORDER` and `detect` are sliced out of `unit-529defaultparam/arm-defaultparam.mjs`
 *    as source text and evaluated.
 *  - `H`'s inner hop calls **`PUB`'s own un-substituted `bindingOf`**, handed in as an argument, so
 *    the hop is one hop by construction (no recursion) and the plain-declaration regex is not
 *    retyped anywhere in this file.
 *
 * New text, declared as mine: `DESTR_SRC`, `splitTop`, the four substitution fragments, the cripple
 * applier, and the report.
 *
 * There is no `'{'`-or-`'}'`-against-a-character comparison in this file — `splitTop` counts `(` and
 * `[` only, the frozen reader's own `enclosingOpener` precedent — so it is out of
 * `verify-decl-body-slicers`' population by that gate's own key, by construction and not by
 * exemption. Verified by running the gate, not by asserting it.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

// ─── §0 attributability ─────────────────────────────────────────────────────────────────────────

const dirty = sh('git diff --stat HEAD -- packages/ scripts/').trim();
if (dirty !== '') {
  throw new Error(`§0: packages/ or scripts/ is dirty, so no figure here is attributable:\n${dirty}`);
}
const PREREG_SHA = '3c3789fa';
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const LS = sh('git ls-files');
const PORCELAIN = sh('git status --porcelain').split('\n').filter(Boolean);
const UNIT = 'docs/research/unit-536destructure-2026-11-28/';
const OUTSIDE = PORCELAIN.filter((l) => !l.includes(UNIT));

const sha12 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12);
const occ = (hay, needle) => hay.split(needle).length - 1;
const pad = (s, n) => String(s).padEnd(n, ' ');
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

const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const BUCKETER = 'docs/research/unit-529defaultparam-2026-11-27/arm-defaultparam.mjs';
for (const f of [FROZEN, BUCKETER]) {
  const d = sh(`git diff --stat HEAD -- ${f}`).trim();
  if (d !== '') throw new Error(`§0: ${f} is modified in the worktree:\n${d}`);
}
const frozenText = readFileSync(`${ROOT}${FROZEN}`, 'utf8');
const bucketText = readFileSync(`${ROOT}${BUCKETER}`, 'utf8');

const SLICED = sliceBetween(
  frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'SLICE',
);
const PARAM_REGION = sliceBetween(bucketText, 'const PARAM_SRC = ', '\nconst DSUB = {', 'PARAM');
const DETECT_REGION = sliceBetween(
  bucketText,
  "const ORDER = ['DEFAULT-PARAM'",
  '\nconst unresolved = [];',
  'DETECT',
);
// eslint-disable-next-line no-new-func
const { ORDER, detect } = new Function(
  `${PARAM_REGION}\n${DETECT_REGION}\nreturn { ORDER, detect };`,
)();

// ─── the substitution anchor and the four cures, registered verbatim in §2 ──────────────────────

const ANCHOR = `  const m = re.exec(code);
  if (!m) return null;
  return { rhs: m[1], line: lineOf(code, m.index) };`;
if (occ(SLICED, ANCHOR) !== 1) {
  throw new Error(`the bindingOf anchor occurs ${occ(SLICED, ANCHOR)} times in the slice, not once`);
}

const DESTR_SRC = '^[ \\t]*(?:export\\s+)?(?:const|let|var)\\s*\\[([^\\]\\n]*)\\]\\s*=\\s*(.*)$';

/**
 * Top-level comma split. Counts `(` and `[` depth; **braces are not counted and not compared
 * against** — `LD2`, the frozen reader's `enclosingOpener` precedent, priced by `KP5`.
 */
const splitTop = (s) => {
  const out = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '(' || c === '[') depth += 1;
    else if (c === ')' || c === ']') depth -= 1;
    else if (c === ',' && depth === 0) { out.push(s.slice(start, i)); start = i + 1; }
  }
  out.push(s.slice(start));
  return out.map((x) => x.trim());
};

const PLAIN_HIT = `  const m = re.exec(code);
  if (m) return { rhs: m[1], line: lineOf(code, m.index) };`;

const DESTR_HEAD = `  const _esc = name.replace(/[$]/g, '\\\\$');
  const _dre = new RegExp(${JSON.stringify(DESTR_SRC)}, 'gm');
  const _nw = new RegExp(\`\\\\b\${_esc}\\\\b\`);
  for (const _dm of code.matchAll(_dre)) {
    if (!_nw.test(_dm[1])) continue;
    const _line = lineOf(code, _dm.index);`;

const ENTIRE_TAIL = `    return { rhs: _dm[2], line: _line };
  }
  return null;`;

const SPLIT_TAIL = `    const _names = splitTop(_dm[1]);
    const _k = _names.findIndex((t) => _nw.test(t));
    const _rhs = _dm[2].trim().replace(/;$/, '');
    const _isLit = _rhs.startsWith('[') && _rhs.endsWith(']');
    if (_isLit && _k !== -1) {
      const _els = splitTop(_rhs.slice(1, -1));
      if (_els.length === _names.length) return { rhs: _els[_k], line: _line };
    }
    return { rhs: _dm[2], line: _line };
  }
  return null;`;

const HOP = `  const _hm = /^([A-Za-z_$][\\w$]*)\\s*\\(/.exec(_r0.trim());
  if (_hm) {
    const _inner = plainBindingOf(code, _hm[1]);
    if (_inner) return { rhs: _inner.rhs, line: _line0 };
  }
  return { rhs: _r0, line: _line0 };`;

const HOP_HEAD = `  const m = re.exec(code);
  if (!m) return null;
  const _r0 = m[1];
  const _line0 = lineOf(code, m.index);`;

// `C` is ONE merged substitution, not `applySubs(applySubs(...))`: `E`/`S` and `H` replace the SAME
// anchor, so a textual composition is impossible. The union is ASSERTED instead of claimed — every
// fragment below must occur exactly once in `C`'s text, checked after substitution.
const C_BODY = `  const m = re.exec(code);
  const _hopOf = (_r0, _line0) => {
${HOP.split('\n').map((l) => `  ${l}`).join('\n')}
  };
  if (m) return _hopOf(m[1], lineOf(code, m.index));
${DESTR_HEAD}
    const _names = splitTop(_dm[1]);
    const _k = _names.findIndex((t) => _nw.test(t));
    const _rhs = _dm[2].trim().replace(/;$/, '');
    const _isLit = _rhs.startsWith('[') && _rhs.endsWith(']');
    if (_isLit && _k !== -1) {
      const _els = splitTop(_rhs.slice(1, -1));
      if (_els.length === _names.length) return _hopOf(_els[_k], _line);
    }
    return _hopOf(_dm[2], _line);
  }
  return null;`;

const CURE = {
  E: `${PLAIN_HIT}\n${DESTR_HEAD}\n${ENTIRE_TAIL}`,
  S: `${PLAIN_HIT}\n${DESTR_HEAD}\n${SPLIT_TAIL}`,
  H: `${HOP_HEAD}\n${HOP}`,
  C: C_BODY,
};

const applyCure = (label) => {
  const out = SLICED.replace(ANCHOR, () => CURE[label]);
  const n = occ(out, CURE[label]);
  if (n !== 1) throw new Error(`${label}: replacement occurs ${n} times after substitution, not 1`);
  return out;
};

const TEXT = { PUB: SLICED, E: applyCure('E'), S: applyCure('S'), H: applyCure('H'), C: applyCure('C') };

// the union assertion for C
const UNION = [
  ['DESTR_HEAD', DESTR_HEAD],
  ['HOP body', HOP.split('\n').map((l) => `  ${l}`).join('\n')],
];
const unionRows = UNION.map(([n, frag]) => ({ n, inC: occ(TEXT.C, frag), inS: occ(TEXT.S, frag), inH: occ(TEXT.H, frag) }));

// ─── instantiation ──────────────────────────────────────────────────────────────────────────────

const RETURN = `
  return { armA, keyIndirect, bindingOf, setTailIndices, receiverSpan, corpus, read,
           CODE_EXT, NEEDLE, SIZE_CMP, direction, lineOf, parenSpanEnd };
`;
const instantiate = (label, plainBindingOf) => {
  try {
    // eslint-disable-next-line no-new-func
    const f = new Function('stripSource', 'parenSpanEnd', 'splitTop', 'plainBindingOf', 'sh',
      'readFileSync', 'ROOT', TEXT[label] + RETURN);
    return f(stripSource, parenSpanEnd, splitTop, plainBindingOf, sh, readFileSync, ROOT);
  } catch (e) {
    throw new Error(`instantiating the ${label} slice failed: ${e.message}`);
  }
};
const LABELS = ['PUB', 'E', 'S', 'H', 'C'];
const INST = { PUB: instantiate('PUB', null) };
for (const l of LABELS.slice(1)) INST[l] = instantiate(l, INST.PUB.bindingOf);

const popSizes = LABELS.map((l) => INST[l].corpus.length);
if (new Set(popSizes).size !== 1) {
  throw new Error(`the five instantiations disagree on the population: ${popSizes.join(' / ')}`);
}
const CORPUS = INST.PUB.corpus;

// ─── KP / KN cells, all five instantiations ─────────────────────────────────────────────────────

const keyFixture = (inst, code, which = 0) => {
  const tails = inst.setTailIndices(code);
  const ms = [...code.matchAll(inst.SIZE_CMP)];
  if (ms.length <= which) return `NO-SITE(${ms.length} matches)`;
  const m = ms[which];
  if (tails.has(m.index)) return 'EXCLUDED';
  return inst.keyIndirect(code, code, '<fixture>', m);
};
const shape = (r) => (typeof r === 'string' ? r : `${r.cls}/${r.dir}${r.guard ? `/${r.guard}` : ''}`);
const KP = [];
const cell = (name, code, want, which = 0) => {
  const got = {};
  for (const l of LABELS) got[l] = shape(keyFixture(INST[l], code, which));
  KP.push({
    name,
    ok: LABELS.every((l) => got[l] === want[l]),
    want: LABELS.map((l) => `${l}=${want[l]}`).join('  '),
    got: LABELS.map((l) => `${l}=${got[l]}`).join('  '),
  });
};
const all5 = (v) => ({ PUB: v, E: v, S: v, H: v, C: v });
const SB = 'SET-BOUND/INVARIANCE/BLIND';
const OB = 'OTHER-BOUND/INVARIANCE';
const UR = 'UNRESOLVED/INVARIANCE';

cell('K0  regression: a plain bound Set is SET-BOUND under all five', 'const kpSet = new Set(kpArr);\nif (kpSet.size === 1) kpGo();\n', all5(SB));

const DESTR_FIX = 'const [kpA, kpB] = [kpOther, new Set(kpArr)];\nif (kpA.size === 1) kpGo();\n';
cell('KP1 P5: positional — kpA is kpOther. E is WRONG (whole-RHS grain), S and C are right',
  DESTR_FIX, { PUB: UR, E: SB, S: OB, H: UR, C: OB });
cell('KP2 P5: same declaration, kpB — SET-BOUND under E, S and C',
  'const [kpA, kpB] = [kpOther, new Set(kpArr)];\nif (kpB.size === 1) kpGo();\n',
  { PUB: UR, E: SB, S: SB, H: UR, C: SB });
cell('KN3 P13: OBJECT destructuring is out of scope under all five',
  'const { kpX } = kpSrc;\nif (kpX.size === 1) kpGo();\n', all5(UR));
cell('KN4 P14: non-literal destructured RHS — whole RHS under E/S, hopped under C',
  'const kpMake = () => new Set(kpArr);\nconst [kpM, kpN] = kpMake();\nif (kpM.size === 1) kpGo();\n',
  { PUB: UR, E: OB, S: OB, H: UR, C: SB });
cell('KP5 P15: LD2 PRICED — brace-blind splitter mis-assigns kpQ, and S is WRONG',
  'const [kpP, kpQ] = [{ a: 1, b: new Set(kpArr) }, kpZ];\nif (kpQ.size === 1) kpGo();\n',
  { PUB: UR, E: SB, S: SB, H: UR, C: SB });
cell('KP6 H alone: a name bound to a call whose callee returns a Set — only H and C reach it',
  'const kpMk = () => new Set(kpArr);\nconst kpV = kpMk();\nif (kpV.size === 1) kpGo();\n',
  { PUB: OB, E: OB, S: OB, H: SB, C: SB });

// ─── the real corpus ────────────────────────────────────────────────────────────────────────────

const RUN = {};
for (const l of LABELS) RUN[l] = INST[l].armA(CORPUS);
const tallyOf = (rows) => {
  const out = {};
  for (const r of rows) out[r.cls] = (out[r.cls] || 0) + 1;
  return out;
};
const CLASSES = ['SET-BOUND', 'SET-EXPR', 'MAP-BOUND', 'MAP-EXPR', 'OTHER-BOUND', 'UNRESOLVED',
  'CALL', 'PROPERTY', 'RECEIVER-UNKEYED', 'SET-TAIL-DIRECT'];
const T = {};
for (const l of LABELS) T[l] = tallyOf(RUN[l].sites);
const hazOf = (rows) => rows.filter(
  (r) => (r.cls === 'SET-BOUND' || r.cls === 'SET-EXPR') && r.dir === 'INVARIANCE',
).length;
const HAZ = {};
for (const l of LABELS) HAZ[l] = hazOf(RUN[l].sites);
const guardTally = (rows) => {
  const out = {};
  for (const r of rows) {
    if ((r.cls === 'SET-BOUND' || r.cls === 'SET-EXPR') && r.dir === 'INVARIANCE') {
      out[r.guard] = (out[r.guard] || 0) + 1;
    }
  }
  return out;
};

const key = (s) => `${s.path}:${s.line}:${s.receiver}`;
const diffSites = (a, b) => {
  const rows = [];
  for (let i = 0; i < a.length; i += 1) {
    if (a[i].cls !== b[i].cls || a[i].dir !== b[i].dir || a[i].guard !== b[i].guard
        || a[i].bindLine !== b[i].bindLine) {
      rows.push({ k: key(a[i]), from: shape(a[i]), to: shape(b[i]), bl: `${a[i].bindLine}→${b[i].bindLine}` });
    }
  }
  return rows;
};

// the four boarded members, by identity
const unresolvedPUB = RUN.PUB.sites.filter((s) => s.cls === 'UNRESOLVED');
const bucketRows = [];
for (const s of unresolvedPUB) {
  const raw = INST.PUB.read(s.path);
  const code = stripSource(raw, true);
  const d = detect(code, s.receiver);
  const fired = ORDER.filter((k2) => d[k2]);
  bucketRows.push({ s, fired, bucket: fired.length ? fired[0] : 'NO-DETECTOR' });
}
const BUCKETS = [...ORDER, 'NO-DETECTOR', 'UNREADABLE'];
const bt = {};
for (const b of BUCKETS) bt[b] = 0;
for (const r of bucketRows) bt[r.bucket] += 1;
const DD = bucketRows.filter((r) => r.bucket === 'DESTRUCTURE-DECL').map((r) => key(r.s));
const atKeys = (label, keys) => RUN[label].sites.filter((s) => keys.includes(key(s)));

// ─── cripple table: uncrippled baseline + `ran` flag + token-preserving by construction ─────────

const CRIPPLES = [
  { id: 'K1 destructure loop never returns (guarded true)', token: '!_nw.test(_dm[1])',
    from: '    if (!_nw.test(_dm[1])) continue;', to: '    if (true || !_nw.test(_dm[1])) continue;' },
  { id: 'K2 positional length check made unsatisfiable', token: '_els.length === _names.length',
    from: 'if (_els.length === _names.length) return _hopOf(_els[_k], _line);',
    to: 'if (_els.length === _names.length + 99) return _hopOf(_els[_k], _line);' },
  { id: 'K3 hop looks up a name that cannot exist', token: 'plainBindingOf(code, _hm[1])',
    from: '    const _inner = plainBindingOf(code, _hm[1]);',
    to: "    const _inner = plainBindingOf(code, _hm[1] + 'ZZZZZZ');" },
];
const ARG_CRIPPLE = { id: 'K4 splitTop replaced by a never-splitting splitter (argument-level)' };

const crippleRows = [];
const fourAllSetBound = (inst) => {
  const run = inst.armA(CORPUS);
  const got = run.sites.filter((s) => DD.includes(key(s)));
  return { n: got.length, allSB: got.length === DD.length && got.every((s) => s.cls === 'SET-BOUND'), got };
};
// B0 — the UNCRIPPLED baseline (Argus's rule): if this is not GREEN the detector is dead and every
// red row below is uninformative.
{
  const r = fourAllSetBound(INST.C);
  crippleRows.push({ id: 'B0 UNCRIPPLED baseline (C itself)', ran: true, token: 'n/a',
    verdict: r.allSB ? 'GREEN' : 'RED', note: `${r.got.filter((s) => s.cls === 'SET-BOUND').length}/${DD.length} SET-BOUND` });
}
for (const c of CRIPPLES) {
  let ran = false;
  let verdict = 'UNRUN';
  let note = '';
  let kept = 'n/a';
  try {
    const n = occ(TEXT.C, c.from);
    if (n !== 1) throw new Error(`cripple anchor occurs ${n} times, not once`);
    const text = TEXT.C.replace(c.from, () => c.to);
    kept = occ(text, c.token) >= 1 ? 'kept' : 'LOST';
    if (kept === 'LOST') throw new Error('the cripple removed the token its detector keys on');
    // eslint-disable-next-line no-new-func
    const f = new Function('stripSource', 'parenSpanEnd', 'splitTop', 'plainBindingOf', 'sh',
      'readFileSync', 'ROOT', text + RETURN);
    const inst = f(stripSource, parenSpanEnd, splitTop, INST.PUB.bindingOf, sh, readFileSync, ROOT);
    const r = fourAllSetBound(inst);
    ran = true;
    verdict = r.allSB ? 'GREEN' : 'RED';
    note = `${r.got.filter((s) => s.cls === 'SET-BOUND').length}/${DD.length} SET-BOUND`
      + `; classes ${JSON.stringify(tallyOf(r.got))}`;
  } catch (e) {
    note = `THREW: ${e.message}`;
  }
  crippleRows.push({ id: c.id, ran, token: kept, verdict, note });
}
{
  let ran = false;
  let verdict = 'UNRUN';
  let note = '';
  try {
    // eslint-disable-next-line no-new-func
    const f = new Function('stripSource', 'parenSpanEnd', 'splitTop', 'plainBindingOf', 'sh',
      'readFileSync', 'ROOT', TEXT.C + RETURN);
    const inst = f(stripSource, parenSpanEnd, (s) => [s.trim()], INST.PUB.bindingOf, sh, readFileSync, ROOT);
    const r = fourAllSetBound(inst);
    ran = true;
    verdict = r.allSB ? 'GREEN' : 'RED';
    note = `${r.got.filter((s) => s.cls === 'SET-BOUND').length}/${DD.length} SET-BOUND`;
  } catch (e) {
    note = `THREW: ${e.message}`;
  }
  crippleRows.push({ id: ARG_CRIPPLE.id, ran, token: 'n/a (argument)', verdict, note });
}

// ─── P11 / P12: drift attribution, registered, not post-hoc ─────────────────────────────────────

const PROBE = `${UNIT}probe-destructure-baseline.mjs`;
const D535 = ['docs/research/unit-535sound-2026-11-28/arm-sound.mjs',
  'docs/research/unit-535sound-2026-11-28/posthoc-attribute-drift.mjs'];
const without = (drop) => INST.PUB.armA(CORPUS.filter((p) => !drop.includes(p)));
const MINUS_PROBE = without([PROBE]);
const MINUS_535 = without(D535);
const MINUS_BOTH = without([PROBE, ...D535]);
const probeInCorpus = CORPUS.includes(PROBE);
const d535InCorpus = D535.filter((p) => CORPUS.includes(p));

// ─── report ─────────────────────────────────────────────────────────────────────────────────────

console.log('=== unit-536destructure ARM ======================================================');
console.log(`  pre-registration   ${PREREG_SHA} (on origin/main before this file existed)`);
console.log(`  clock              ${CLOCK}`);
console.log(`  HEAD               ${SHA}`);
console.log(`  tracked files      ${LS.split('\n').filter(Boolean).length}   listing sha ${sha12(LS)}`);
console.log(`  git status outside this unit   ${OUTSIDE.length} lines`);
console.log(`  packages/ + scripts/ diff     ${JSON.stringify(dirty)}`);
console.log(`  frozen slice       ${SLICED.length} B  sha ${sha12(SLICED)}`);
console.log(`  bucketer slices    PARAM ${PARAM_REGION.length} B  DETECT ${DETECT_REGION.length} B sha ${sha12(DETECT_REGION)}`);
console.log(`  DESTR_SRC          ${JSON.stringify(DESTR_SRC)}`);
for (const l of LABELS) console.log(`  text ${pad(l, 4)} ${pad(TEXT[l].length, 6)} B  sha ${sha12(TEXT[l])}`);
console.log('  C is one MERGED substitution; the union with S and H is asserted, not claimed:');
for (const u of unionRows) console.log(`    fragment ${pad(u.n, 12)} in C ${u.inC}  in S ${u.inS}  in H ${u.inH}`);
console.log(`  population agreement  ${popSizes.join(' / ')}`);

console.log('');
console.log('─── KP / KN cells, all five labels ──────────────────────────────────────────────');
let kpFail = 0;
for (const k of KP) {
  if (!k.ok) kpFail += 1;
  console.log(`  ${k.ok ? 'OK  ' : 'FAIL'} ${k.name}`);
  console.log(`         want ${k.want}`);
  console.log(`         got  ${k.got}`);
}
console.log(`  KP/KN failures: ${kpFail}`);

console.log('');
console.log('─── the real corpus ─────────────────────────────────────────────────────────────');
console.log(`  corpus ${CORPUS.length} code files`);
console.log(`  ${pad('label', 6)} ${pad('sites', 7)} ${pad('excl', 6)} ${pad('haz', 5)} guard`);
for (const l of LABELS) {
  console.log(`  ${pad(l, 6)} ${pad(RUN[l].sites.length, 7)} ${pad(RUN[l].excludedDirectTails, 6)} `
    + `${pad(HAZ[l], 5)} ${JSON.stringify(guardTally(RUN[l].sites))}`);
}
console.log('');
console.log(`  ${pad('class', 20)}${LABELS.map((l) => pad(l, 7)).join('')}`);
for (const c of CLASSES) {
  console.log(`  ${pad(c, 20)}${LABELS.map((l) => pad(T[l][c] || 0, 7)).join('')}`);
}

console.log('');
console.log(`  UNRESOLVED under PUB: ${unresolvedPUB.length}   bucket tally:`);
for (const b of BUCKETS) console.log(`    ${pad(b, 22)} ${bt[b]}`);
console.log(`  the ${DD.length} DESTRUCTURE-DECL members, keyed under every label:`);
for (const k of DD) {
  const row = LABELS.map((l) => `${l}=${shape(atKeys(l, [k])[0])}`).join('  ');
  console.log(`    ${k}`);
  console.log(`      ${row}`);
  console.log(`      bindLine ${LABELS.map((l) => `${l}=${atKeys(l, [k])[0].bindLine}`).join(' ')}`);
}

console.log('');
console.log('─── per-site diffs against PUB ──────────────────────────────────────────────────');
for (const l of LABELS.slice(1)) {
  const d = diffSites(RUN.PUB.sites, RUN[l].sites);
  console.log(`  PUB → ${pad(l, 3)} ${d.length} site(s) differ`);
  for (const r of d) console.log(`      ${pad(r.k, 92)} ${r.from} → ${r.to}  bindLine ${r.bl}`);
}
const dES = diffSites(RUN.E.sites, RUN.S.sites);
console.log(`  E   → S   ${dES.length} site(s) differ  (P4: 0 expected)`);
for (const r of dES) console.log(`      ${pad(r.k, 92)} ${r.from} → ${r.to}`);

console.log('');
console.log('─── P8: additivity of S and H against the measured C ────────────────────────────');
console.log(`  ${pad('class', 20)}${pad('PUB', 6)}${pad('ΔS', 6)}${pad('ΔH', 6)}${pad('additive', 10)}${pad('C', 6)}agree`);
const nonAdd = [];
for (const c of CLASSES) {
  const p = T.PUB[c] || 0;
  const ds = (T.S[c] || 0) - p;
  const dh = (T.H[c] || 0) - p;
  const add = p + ds + dh;
  const got = T.C[c] || 0;
  if (add !== got) nonAdd.push(c);
  console.log(`  ${pad(c, 20)}${pad(p, 6)}${pad(ds >= 0 ? `+${ds}` : ds, 6)}${pad(dh >= 0 ? `+${dh}` : dh, 6)}`
    + `${pad(add, 10)}${pad(got, 6)}${add === got ? 'yes' : 'NO'}`);
}
console.log(`  classes where addition fails: ${nonAdd.length} — ${JSON.stringify(nonAdd)}`);

console.log('');
console.log('─── cripple table (uncrippled baseline + ran flag + token kept) ─────────────────');
console.log(`  ${pad('verdict', 8)}${pad('ran', 5)}${pad('token', 16)}id / note`);
for (const r of crippleRows) {
  console.log(`  ${pad(r.verdict, 8)}${pad(r.ran ? 'yes' : 'NO', 5)}${pad(r.token, 16)}${r.id}`);
  if (r.note) console.log(`            ${r.note}`);
}

console.log('');
console.log('─── P11 / P12: drift attribution ────────────────────────────────────────────────');
console.log(`  this unit's probe in the corpus it measured: ${probeInCorpus}`);
console.log(`  unit-535's two files in the corpus:          ${JSON.stringify(d535InCorpus)}`);
console.log(`  ${pad('corpus', 34)}${pad('files', 7)}${pad('sites', 7)}excl`);
console.log(`  ${pad('full', 34)}${pad(CORPUS.length, 7)}${pad(RUN.PUB.sites.length, 7)}${RUN.PUB.excludedDirectTails}`);
console.log(`  ${pad('minus my probe', 34)}${pad(CORPUS.length - 1, 7)}${pad(MINUS_PROBE.sites.length, 7)}${MINUS_PROBE.excludedDirectTails}`);
console.log(`  ${pad("minus unit-535's two", 34)}${pad(CORPUS.length - d535InCorpus.length, 7)}${pad(MINUS_535.sites.length, 7)}${MINUS_535.excludedDirectTails}`);
console.log(`  ${pad('minus both', 34)}${pad(CORPUS.length - 1 - d535InCorpus.length, 7)}${pad(MINUS_BOTH.sites.length, 7)}${MINUS_BOTH.excludedDirectTails}`);
console.log(`  my probe's own contribution:      sites ${RUN.PUB.sites.length - MINUS_PROBE.sites.length}`
  + `  excl ${RUN.PUB.excludedDirectTails - MINUS_PROBE.excludedDirectTails}`);
console.log(`  unit-535's own contribution:      sites ${RUN.PUB.sites.length - MINUS_535.sites.length}`
  + `  excl ${RUN.PUB.excludedDirectTails - MINUS_535.excludedDirectTails}`);

console.log('');
console.log('=== END ARM ====================================================================');
if (kpFail > 0 || OUTSIDE.length > 0) {
  console.log('*** UNGRADED — a §3 control failed (KP/KN failure or a dirty worktree outside this unit)');
}
