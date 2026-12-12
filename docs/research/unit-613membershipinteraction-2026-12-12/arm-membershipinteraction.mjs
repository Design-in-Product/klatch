/**
 * unit-613membershipinteraction — is a cure pair with an INTERACTION TERM IN MEMBERSHIP
 * constructible in this instrument family, or only in arithmetic?
 *
 * Pre-registration: `PRE-REGISTRATION.md`, clock `2026-12-12 13:20:55 PST`, population SHA
 * `cf4b6e9c39ec`, pushed as `a76147c5` before this file existed.
 *
 * Subject: `unit-523indirectsize-2026-11-26/arm-indirectsize.mjs`, sliced and instantiated through
 * `new Function`. METHOD CONSTRAINT, inherited from `unit-531` §5: **no frozen arm is driven as a
 * child process** — `node arm-*.mjs` re-runs that arm's own `writeFileSync` and overwrites its
 * published `captures/`. Everything here is text slicing plus `new Function`.
 *
 * Donors, both SLICED out of their own published arms rather than retyped:
 *   cure D  — `unit-529defaultparam-2026-11-27/arm-defaultparam.mjs`
 *   cure G  — `unit-527setgeneric-2026-11-27/arm-setgeneric.mjs`  (the ADDITIVE pair's G; control)
 *
 * Cure G′ is new and mine, registered verbatim in §2 of the pre-registration before it was written.
 */

import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const CAP = 'docs/research/unit-613membershipinteraction-2026-12-12/captures';
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const sha256 = (s) => createHash('sha256').update(s).digest('hex');

// ─── §0 attributability ─────────────────────────────────────────────────────────────────────────

const dirty = sh('git diff --stat HEAD -- packages/ scripts/').trim();
if (dirty !== '') {
  throw new Error(`§0: packages/ or scripts/ is dirty, so no figure here is attributable:\n${dirty}`);
}
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const PREREG_SHA = 'a76147c5';

const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const DONOR_D = 'docs/research/unit-529defaultparam-2026-11-27/arm-defaultparam.mjs';
const DONOR_G = 'docs/research/unit-527setgeneric-2026-11-27/arm-setgeneric.mjs';
for (const f of [FROZEN, DONOR_D, DONOR_G]) {
  const d = sh(`git diff --stat HEAD -- ${f}`).trim();
  if (d !== '') throw new Error(`§0: ${f} is modified in the worktree:\n${d}`);
}
const frozenText = readFileSync(`${ROOT}${FROZEN}`, 'utf8');
const donorDText = readFileSync(`${ROOT}${DONOR_D}`, 'utf8');
const donorGText = readFileSync(`${ROOT}${DONOR_G}`, 'utf8');

// libs are moving subjects unless pinned
const LIB_PINS = [];
for (const lib of ['scripts/lib/strip-source.mjs', 'scripts/lib/decl-body.mjs']) {
  const disk = readFileSync(`${ROOT}${lib}`, 'utf8');
  const head = sh(`git show HEAD:${lib}`);
  LIB_PINS.push({ lib, bytes: Buffer.byteLength(disk), sha: sha256(disk).slice(0, 12), same: disk === head });
  if (disk !== head) throw new Error(`§0: ${lib} differs from HEAD`);
}

const occ = (hay, needle) => hay.split(needle).length - 1;
const sliceBetween = (text, a, b, label) => {
  for (const [n, lit] of [[`${label}.start`, a], [`${label}.end`, b]]) {
    const c = occ(text, lit);
    if (c !== 1) throw new Error(`anchor ${n} occurs ${c} times, not once: ${JSON.stringify(lit)}`);
  }
  const i = text.indexOf(a);
  const j = text.indexOf(b);
  if (j <= i) throw new Error(`${label}: anchors out of order`);
  return text.slice(i, j);
};
const pad = (s, n) => String(s).padEnd(n, ' ');

// ─── the sliced region of the frozen reader ─────────────────────────────────────────────────────

const SLICED = sliceBetween(
  frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'SLICE',
);

// ─── cure D, sliced out of unit-529 ─────────────────────────────────────────────────────────────

const D_REGION = sliceBetween(
  donorDText,
  "const PARAM_SRC = '[(,]",
  'const applySubs = (text, subs, label) =>',
  'DONOR_D',
);
// eslint-disable-next-line no-new-func
const [PARAM_SRC, DSUB] = new Function(`${D_REGION}\nreturn [PARAM_SRC, DSUB];`)();
if (typeof PARAM_SRC !== 'string' || !DSUB || typeof DSUB.from !== 'string') {
  throw new Error('donor D region did not yield PARAM_SRC + DSUB');
}

// ─── cure G as published, sliced out of unit-527 ────────────────────────────────────────────────

const G_REGION = sliceBetween(
  donorGText,
  'const GENERIC_SRC = ',
  '\nlet CURED_TEXT = SLICED;',
  'DONOR_G',
);
// eslint-disable-next-line no-new-func
const [GENERIC_SRC, GSUBS] = new Function(`${G_REGION}\nreturn [GENERIC_SRC, SUBS];`)();
if (typeof GENERIC_SRC !== 'string' || !Array.isArray(GSUBS) || GSUBS.length !== 4) {
  throw new Error(`donor G region did not yield GENERIC_SRC + 4 SUBS: got ${typeof GENERIC_SRC}, ${GSUBS && GSUBS.length}`);
}

// ─── cure G′ — MINE, as registered in §2 of the pre-registration ────────────────────────────────

const GPRIME_FROM = `  return tails;
}`;
const GPRIME_TO = `  const _GEN613 = /new\\s+Set\\s*<[^<>]*>\\s*\\(/g;
  let _m613;
  while ((_m613 = _GEN613.exec(code)) !== null) {
    const _open = _m613.index + _m613[0].length - 1;
    const _end = parenSpanEnd(code, _open);
    if (_end === -1) continue;
    const _arg = code.slice(_open + 1, _end).trim();
    const _resolvable = /^[A-Za-z_$][\\w$]*$/.test(_arg) && bindingOf(code, _arg) !== null;
    if (!_resolvable) {
      const _after = code.slice(_end + 1);
      const _ws = _after.length - _after.trimStart().length;
      tails.add(_end + 1 + _ws);
    }
  }
  return tails;
}`;
const GPSUB = {
  id: "G'1 setTailIndices: exclude a GENERIC direct tail only when its argument does NOT resolve",
  from: GPRIME_FROM,
  to: GPRIME_TO,
};

const applySubs = (text, subs, label) => {
  let out = text;
  for (const s of subs) {
    const n = occ(out, s.from);
    if (n !== 1) throw new Error(`${label} / ${s.id}: anchor occurs ${n} times in the slice, not once`);
    out = out.replace(s.from, () => s.to);
    const after = occ(out, s.to);
    if (after !== 1) throw new Error(`${label} / ${s.id}: replacement occurs ${after} times after substitution, not once`);
  }
  return out;
};

// two VARIANTS of the 2x2: the pair under test (D + G′) and the published additive pair (D + G).
const LABELS = ['PUB', 'DEF', 'GEN', 'BOTH'];
const TEXT = {
  GPRIME: {
    PUB: SLICED,
    DEF: applySubs(SLICED, [DSUB], "G'.DEF"),
    GEN: applySubs(SLICED, [GPSUB], "G'.GEN"),
    BOTH: applySubs(applySubs(SLICED, [DSUB], "G'.BOTH.D"), [GPSUB], "G'.BOTH.G"),
  },
  PUBLISHED: {
    PUB: SLICED,
    DEF: applySubs(SLICED, [DSUB], 'G.DEF'),
    GEN: applySubs(SLICED, GSUBS, 'G.GEN'),
    BOTH: applySubs(applySubs(SLICED, [DSUB], 'G.BOTH.D'), GSUBS, 'G.BOTH.G'),
  },
};

const RETURN = `
  return { armA, keyIndirect, setTailIndices, bindingOf, corpus, read, CODE_EXT, NEEDLE,
           SIZE_CMP, lineOf, CLASSES613: undefined };
`;
const FIRINGS = {};
const instantiate = (variant, label, shIn, readIn) => {
  const key = `${variant}.${label}`;
  FIRINGS[key] = FIRINGS[key] || [];
  try {
    // eslint-disable-next-line no-new-func
    const f = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT', '__firings',
      TEXT[variant][label] + RETURN);
    return f(stripSource, parenSpanEnd, shIn, readIn, ROOT, FIRINGS[key]);
  } catch (e) {
    throw new Error(`instantiating ${key} failed: ${e.message}`);
  }
};

// ─── §3 the synthetic corpus ────────────────────────────────────────────────────────────────────

const PLANTS = [
  ['scripts/_synth613/X1.mjs',
    'function f613(seen613 = new Set()) {\n  if (new Set<string>(seen613).size === 1) go613();\n}\n',
    { PUB: 'CALL', DEF: 'CALL', GEN: 'ABSENT', BOTH: 'CALL' },
    'THE INTERACTION SITE: generic direct tail over a default-parameter binding'],
  ['scripts/_synth613/N1.mjs',
    'const b613 = new Set(ys613);\nif (new Set<string>(b613).size === 1) go613();\n',
    { PUB: 'CALL', DEF: 'CALL', GEN: 'CALL', BOTH: 'CALL' },
    "matched negative: argument resolves under BOTH bindingOfs, so G' never excludes it"],
  ['scripts/_synth613/N2.mjs',
    'if (new Set<string>(mk613()).size === 1) go613();\n',
    { PUB: 'CALL', DEF: 'CALL', GEN: 'ABSENT', BOTH: 'ABSENT' },
    "matched negative: nothing resolves, so G' still excludes — the cure is not \"never exclude\""],
  ['scripts/_synth613/R1.mjs',
    'const s613 = new Set(xs613);\nif (s613.size === 1) go613();\n',
    { PUB: 'SET-BOUND', DEF: 'SET-BOUND', GEN: 'SET-BOUND', BOTH: 'SET-BOUND' },
    'regression plant, untouched by either cure'],
  ['scripts/_synth613/R2.mjs',
    'function g613(seen613b = new Set()) {\n  if (seen613b.size === 1) go613();\n}\n',
    { PUB: 'UNRESOLVED', DEF: 'SET-BOUND', GEN: 'UNRESOLVED', BOTH: 'SET-BOUND' },
    "cure D's own shape: a CLASSIFICATION-only move, membership unchanged"],
  ['scripts/_synth613/R3.mjs',
    'const m613 = new Map(xs613);\nif (m613.size === 1) go613();\n',
    { PUB: 'MAP-BOUND', DEF: 'MAP-BOUND', GEN: 'MAP-BOUND', BOTH: 'MAP-BOUND' },
    'a bound Map — untouched by either cure'],
  ['scripts/_synth613/R4.mjs',
    'if (new Set(xs613).size === 1) go613();\n',
    { PUB: 'ABSENT', DEF: 'ABSENT', GEN: 'ABSENT', BOTH: 'ABSENT' },
    'plain direct tail: excluded by the PUBLISHED needle at all four labels'],
];
const SYNTH = new Map(PLANTS.map(([p, src]) => [p, src]));
let shStubCalls = 0;
const shStub = (cmd) => {
  shStubCalls += 1;
  if (cmd.trim() !== 'git ls-files') {
    throw new Error(`the synthetic drive's sh stub was asked for something other than the corpus: ${cmd}`);
  }
  return `${[...SYNTH.keys()].join('\n')}\n`;
};
let readStubMisses = 0;
const readStub = (p) => {
  const s = String(p);
  const rel = s.startsWith(ROOT) ? s.slice(ROOT.length) : s;
  if (SYNTH.has(rel)) return SYNTH.get(rel);
  readStubMisses += 1;
  const e = new Error(`ENOENT (synthetic corpus): ${rel}`);
  e.code = 'ENOENT';
  throw e;
};

const CLASSES = ['SET-BOUND', 'SET-EXPR', 'MAP-BOUND', 'MAP-EXPR', 'OTHER-BOUND', 'UNRESOLVED',
  'PROPERTY', 'CALL', 'RECEIVER-UNKEYED', 'SET-TAIL-DIRECT'];

const runSynth = (variant) => {
  const out = { RUN: {}, CLS: {}, MEM: {} };
  for (const l of LABELS) {
    const inst = instantiate(variant, l, shStub, readStub);
    const r = inst.armA(inst.corpus);
    out.RUN[l] = r;
    out.MEM[l] = new Set(r.sites.map((s) => s.path));
    const c = {};
    for (const k of CLASSES) c[k] = 0;
    for (const s of r.sites) c[s.cls] = (c[s.cls] || 0) + 1;
    out.CLS[l] = c;
  }
  return out;
};

const GP = runSynth('GPRIME');
const PB = runSynth('PUBLISHED');

// ─── grading ────────────────────────────────────────────────────────────────────────────────────

const CELLS = [];
const cell = (id, ok, note) => { CELLS.push({ id, ok, note }); };

const interactionOf = (V) => V.MEM.BOTH.size - V.MEM.DEF.size - V.MEM.GEN.size + V.MEM.PUB.size;
const offByOf = (V) => {
  const o = {};
  for (const k of CLASSES) {
    const g = (l) => V.CLS[l][k] || 0;
    o[k] = g('BOTH') - (g('DEF') + g('GEN') - g('PUB'));
  }
  return o;
};
const gpOff = offByOf(GP);
const pbOff = offByOf(PB);
const gpFails = CLASSES.filter((k) => gpOff[k] !== 0);
const pbFails = CLASSES.filter((k) => pbOff[k] !== 0);
const gpSum = CLASSES.reduce((a, k) => a + gpOff[k], 0);
const pbSum = CLASSES.reduce((a, k) => a + pbOff[k], 0);
const gpInt = interactionOf(GP);
const pbInt = interactionOf(PB);

// ── P4 first: the harness is graded before any figure is read off it.
const classAt = (V, l, path) => {
  const s = V.RUN[l].sites.find((x) => x.path === path);
  return s ? s.cls : 'ABSENT';
};
let p4ok = 0;
const p4bad = [];
for (const [p, , want] of PLANTS) {
  for (const l of LABELS) {
    const got = classAt(GP, l, p);
    if (got === want[l]) p4ok += 1;
    else p4bad.push(`${p.split('/').pop()} ${l}: want ${want[l]} got ${got}`);
  }
}
cell("P4  the harness is graded before it is used (G′ variant, 7 plants x 4 labels)",
  p4ok === 28, `${p4ok} of 28${p4bad.length ? ` · ${p4bad.join(' · ')}` : ''}`);

// ── P1 the headline.
cell('P1  HEADLINE: with G′ the MEMBERSHIP INTERACTION TERM is +1, not 0', gpInt === 1,
  `|M_BOTH| ${GP.MEM.BOTH.size} − |M_DEF| ${GP.MEM.DEF.size} − |M_GEN| ${GP.MEM.GEN.size} `
  + `+ |M_PUB| ${GP.MEM.PUB.size} = ${gpInt}`);

// ── P2 / P2b.
cell('P2  with G′, Σ offby = +1 and FAILS = 1 — the +1 sits at exactly one class',
  gpSum === 1 && gpFails.length === 1,
  `Σ = ${gpSum} · FAILS = ${gpFails.length} (${gpFails.join(', ') || 'none'})`);
cell('P2b that one class is CALL (registered reasoning: keyIndirect falls through to rec.sawParen)',
  gpFails.length === 1 && gpFails[0] === 'CALL',
  `offby CALL = ${gpOff.CALL} · nonzero classes: ${gpFails.map((k) => `${k} ${gpOff[k]}`).join(', ') || 'none'}`);

// ── P3 the uncrippled row.
cell('P3  UNCRIPPLED ROW: the same plants with G AS PUBLISHED give interaction 0 and Σ offby 0',
  pbInt === 0 && pbSum === 0 && pbFails.length === 0,
  `interaction = ${pbInt} (|M| ${LABELS.map((l) => `${l} ${PB.MEM[l].size}`).join(' · ')}) · `
  + `Σ = ${pbSum} · FAILS = ${pbFails.length}`);

// ── P5 the named site, so the aggregate cannot stand alone.
const x1 = LABELS.map((l) => classAt(GP, l, 'scripts/_synth613/X1.mjs'));
const n1 = LABELS.map((l) => classAt(GP, l, 'scripts/_synth613/N1.mjs'));
const n2 = LABELS.map((l) => classAt(GP, l, 'scripts/_synth613/N2.mjs'));
const memStr = (a) => a.map((c) => (c === 'ABSENT' ? 'out' : 'in')).join('/');
cell('P5  WHICH SITE carries it: X1 in/in/out/in, N1 in x4, N2 in/in/out/out',
  memStr(x1) === 'in/in/out/in' && memStr(n1) === 'in/in/in/in' && memStr(n2) === 'in/in/out/out',
  `X1 ${memStr(x1)} [${x1.join(' ')}] · N1 ${memStr(n1)} · N2 ${memStr(n2)}`);

// ── P7 D alone moves no membership under G′.
cell('P7  AGAINST MY FRAMING: D alone still moves NO membership under G′ (|M_DEF| = |M_PUB|)',
  GP.MEM.DEF.size === GP.MEM.PUB.size,
  `|M_PUB| ${GP.MEM.PUB.size} · |M_DEF| ${GP.MEM.DEF.size} · diff `
  + `${[...GP.MEM.DEF].filter((p) => !GP.MEM.PUB.has(p)).join(', ') || 'none'}`);

// ── P6 the corpus reach, MEASURED.
const realGP = instantiate('GPRIME', 'GEN', sh, readFileSync);
const realPB = instantiate('PUBLISHED', 'GEN', sh, readFileSync);
const CORPUS = realGP.corpus;
const rGP = realGP.armA(CORPUS);
const rPB = realPB.armA(CORPUS);
const keyOf = (s) => `${s.path}:${s.line}`;
const setGP = new Set(rGP.sites.map(keyOf));
const setPB = new Set(rPB.sites.map(keyOf));
const onlyGP = [...setGP].filter((k) => !setPB.has(k));
const onlyPB = [...setPB].filter((k) => !setGP.has(k));

const GEN_DIRECT = /if\s*\(\s*new\s+Set\s*<[^>]*>\s*\([\s\S]*?\)\s*\.size\s*(===|==|<=|<|>=|>|!==|!=)\s*\d/;
let genDirect = 0;
const genWhere = [];
for (const p of CORPUS) {
  const raw = realGP.read(p);
  if (raw === null) continue;
  for (const ln of stripSource(raw, true).split('\n')) {
    if (GEN_DIRECT.test(ln)) { genDirect += 1; genWhere.push(`${p}: ${ln.trim().slice(0, 70)}`); }
  }
}
cell("P6  CORPUS REACH, measured: G′ moves ZERO real sites, and there are ZERO generic direct tails",
  onlyGP.length === 0 && onlyPB.length === 0 && genDirect === 0,
  `corpus ${CORPUS.length} files · |M| G′ ${setGP.size} vs published G ${setPB.size} · `
  + `only-G′ ${onlyGP.length} · only-G ${onlyPB.length} · generic direct tails ${genDirect}`
  + `${genWhere.length ? ` · ${genWhere.slice(0, 3).join(' · ')}` : ''}`);

// ─── report ─────────────────────────────────────────────────────────────────────────────────────

const L = [];
L.push('unit-613membershipinteraction — a cure pair with an INTERACTION TERM IN MEMBERSHIP');
L.push(`  clock ${CLOCK}   HEAD ${SHA}   prereg ${PREREG_SHA}`);
L.push(`  frozen subject: ${FROZEN}`);
L.push(`  donors sliced: D ← unit-529 (PARAM_SRC ${JSON.stringify(PARAM_SRC)})  G ← unit-527 (${GSUBS.length} subs)`);
L.push(`  lib pins: ${LIB_PINS.map((p) => `${p.lib.split('/').pop()} ${p.bytes} B ${p.sha} disk===HEAD ${p.same}`).join(' · ')}`);
L.push(`  synthetic corpus: ${PLANTS.length} plants · sh stub calls ${shStubCalls} · read stub misses ${readStubMisses}`);
L.push('');
L.push("  ── membership, G′ variant ─────────────────────────────────────────────");
L.push(`  ${pad('', 22)}${LABELS.map((l) => pad(l, 8)).join('')}`);
L.push(`  ${pad('|M_l| (members)', 22)}${LABELS.map((l) => pad(GP.MEM[l].size, 8)).join('')}`);
L.push(`  ${pad('excludedDirectTails', 22)}${LABELS.map((l) => pad(GP.RUN[l].excludedDirectTails, 8)).join('')}`);
L.push(`  interaction term  |M_BOTH| − |M_DEF| − |M_GEN| + |M_PUB| = ${gpInt}`);
L.push('');
L.push("  ── classes and the off-by column, G′ variant ──────────────────────────");
L.push(`  ${pad('', 22)}${LABELS.map((l) => pad(l, 8)).join('')}${pad('offby', 8)}`);
for (const k of CLASSES) {
  if (LABELS.every((l) => (GP.CLS[l][k] || 0) === 0) && gpOff[k] === 0) continue;
  L.push(`  ${pad(k, 22)}${LABELS.map((l) => pad(GP.CLS[l][k] || 0, 8)).join('')}${pad(gpOff[k], 8)}`);
}
L.push(`  Σ offby = ${gpSum}   FAILS = ${gpFails.length}   at: ${gpFails.join(', ') || 'none'}`);
L.push('');
L.push('  ── the SAME plants under G AS PUBLISHED (the uncrippled row) ──────────');
L.push(`  ${pad('|M_l| (members)', 22)}${LABELS.map((l) => pad(PB.MEM[l].size, 8)).join('')}`);
L.push(`  interaction term = ${pbInt}   Σ offby = ${pbSum}   FAILS = ${pbFails.length}`);
L.push('');
L.push('  ── per-plant, per-label class (G′) ───────────────────────────────────');
L.push(`  ${pad('plant', 10)}${LABELS.map((l) => pad(l, 13)).join('')}note`);
for (const [p, , , why] of PLANTS) {
  L.push(`  ${pad(p.split('/').pop().replace('.mjs', ''), 10)}`
    + `${LABELS.map((l) => pad(classAt(GP, l, p), 13)).join('')}${why}`);
}
L.push('');
L.push('  ── cells ─────────────────────────────────────────────────────────────');
for (const c of CELLS) L.push(`  ${c.ok ? 'HIT    ' : 'REFUTED'} ${c.id}\n             ${c.note}`);
const hits = CELLS.filter((c) => c.ok).length;
L.push('');
L.push(`  VERDICT: ${hits} HIT / ${CELLS.length - hits} REFUTED of ${CELLS.length} cells.`);
const out = `${L.join('\n')}\n`;
process.stdout.write(out);
writeFileSync(`${ROOT}${CAP}/ARM.out`, out);
