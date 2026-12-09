/**
 * unit-599mapgeneric — the driver.
 *
 * Pre-registration: `PRE-REGISTRATION.md`, clock `2026-12-09 13:20:20 PST`, population SHA
 * `5fd68c4e4cf3`, committed alone in this directory (`3930e14e`) before this file existed.
 *
 * ## What is under test
 *
 * `unit-523indirectsize-2026-11-26/arm-indirectsize.mjs` keys a `.size <op> <n>` site by its
 * receiver, and locates BOTH collection kinds with string literals: `'new Set('` (`:79`, consumed
 * at `:243`/`:255`) and `'new Map('` (`:246`/`:256`). `unit-527setgeneric-2026-11-27` cured the Set
 * half; its `L1` measured the Map half at 88 generic sites against the Set form's 71 and declared it
 * out of scope. This unit cures the Map half.
 *
 * ## Four arms, because the interaction term is the question
 *
 * The reader is SLICED out of the frozen file as text (anchors `const INVARIANCE = [` → the `Arm B`
 * banner, each asserted to occur exactly once) and instantiated FOUR times via `new Function`:
 * `PUB` (neither cure), `S` (unit-527's four substitutions verbatim), `M` (this unit's two), `SM`
 * (both). The frozen file is never written.
 *
 * ## The instrumentation that defeats the known undercount
 *
 * `unit-529defaultparam`'s post-hoc measured 126 sites against 122 distinct `path:line:receiver`
 * keys — 4 collisions hiding 4 members, 2 of them `MAP-BOUND`. So a keyed movement walk undercounts
 * THIS cure's own movers. `I1` adds `off: m.index` to the returned record, is applied to ALL FOUR
 * arms identically, and `C2` grades its neutrality rather than asserting it.
 *
 * ## The cripple is run as registered AND as it should have been written
 *
 * `PRE-REGISTRATION` §5 `C3` registered a never-matching Map pattern and called it a no-op. It is
 * not: a never-matching pattern is a DESTRUCTION cripple — plain `new Map(` members fall through to
 * `OTHER-BOUND`. Both are driven: `C3a` as registered, `C3b` as the literal-equivalent regex that
 * really is a no-op. `C3a` is expected to fail and is graded as registered, not relaxed.
 *
 * ## No display field, no interpolated identifier
 *
 * Every member line prints whole. No bound name is interpolated into any pattern.
 *
 * ## Out of the brace-slicer gate's population by construction
 *
 * There is no character comparison against either brace anywhere below: no `'{'` or `'}'`
 * character literal, no marker, no baseline entry. The way to check this sentence is to search this
 * file, and it is about THIS file.
 */

import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const HERE = 'docs/research/unit-599mapgeneric-2026-12-09';
let SPAWNS = 0;
let NODE_SPAWNS = 0;
const sh = (cmd) => {
  SPAWNS += 1;
  if (/(^|\s)node\s/.test(cmd)) NODE_SPAWNS += 1;
  return execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
};

// ─── §0 attributability ─────────────────────────────────────────────────────────────────────────

const dirty = sh('git diff --stat HEAD -- packages/ scripts/').trim();
if (dirty !== '') {
  throw new Error(`§0: packages/ or scripts/ is dirty, so no figure here is attributable:\n${dirty}`);
}
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();

const sha12 = (t) => createHash('sha256').update(t).digest('hex').slice(0, 12);
const occ = (hay, needle) => hay.split(needle).length - 1;
const pad = (s, n) => String(s).padEnd(n, ' ');
const tally = (rows, k) => {
  const out = {};
  for (const r of rows) out[r[k]] = (out[r[k]] || 0) + 1;
  return out;
};

// ─── C4: pins ───────────────────────────────────────────────────────────────────────────────────

const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const LIBS = ['scripts/lib/strip-source.mjs', 'scripts/lib/decl-body.mjs'];
const pins = [];
for (const p of [FROZEN, ...LIBS]) {
  const disk = readFileSync(`${ROOT}${p}`, 'utf8');
  const head = sh(`git show HEAD:${p}`);
  pins.push({ path: p, bytes: Buffer.byteLength(disk, 'utf8'), sha: sha12(disk), clean: disk === head });
}
const frozenText = readFileSync(`${ROOT}${FROZEN}`, 'utf8');

// ─── C5: hash every file of both prior units, before ────────────────────────────────────────────

const WATCHED_DIRS = [
  'docs/research/unit-523indirectsize-2026-11-26',
  'docs/research/unit-527setgeneric-2026-11-27',
];
const hashTree = () => {
  const out = {};
  const walk = (rel) => {
    for (const name of readdirSync(`${ROOT}${rel}`)) {
      const sub = `${rel}/${name}`;
      if (statSync(`${ROOT}${sub}`).isDirectory()) walk(sub);
      else out[sub] = sha12(readFileSync(`${ROOT}${sub}`));
    }
  };
  for (const d of WATCHED_DIRS) walk(d);
  return out;
};
const treeBefore = hashTree();

// ─── the slice ──────────────────────────────────────────────────────────────────────────────────

const SLICE_START = "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];";
const SLICE_END = '// ─── Arm B ';
for (const [name, lit] of [['SLICE_START', SLICE_START], ['SLICE_END', SLICE_END]]) {
  const n = occ(frozenText, lit);
  if (n !== 1) throw new Error(`slice anchor ${name} occurs ${n} times, not once: ${JSON.stringify(lit)}`);
}
const sStart = frozenText.indexOf(SLICE_START);
const sEnd = frozenText.indexOf(SLICE_END);
if (sEnd <= sStart) throw new Error('slice anchors are out of order');
const SLICED = frozenText.slice(sStart, sEnd);

// ─── the substitution sets ──────────────────────────────────────────────────────────────────────

/** Generic-tolerant locators. The Set source is unit-527's, verbatim. */
const SET_GENERIC_SRC = 'new\\s+Set\\s*(?:<[^<>]*>)?\\s*\\(';
const MAP_GENERIC_SRC = 'new\\s+Map\\s*(?:<[^<>]*>)?\\s*\\(';
/** C3a, as registered in §5: cannot match anything. A DESTRUCTION cripple, not a no-op. */
const MAP_NEVER_SRC = 'new\\s+Map\\s*<\\s{99}>\\s*\\(';
/** C3b, the no-op it should have named: regex-equivalent to the published string literal. */
const MAP_LITERAL_SRC = 'new Map\\(';

/** I1 — the offset instrumentation. Applied to EVERY arm, so it cannot differentially move a figure. */
const I1 = {
  id: 'I1  keyIndirect record gains `off: m.index` (applied to all four arms)',
  from: '  return { path, line, cls, dir, op, n, guard, bindLine, receiver: t, whole };',
  to: '  return { path, line, cls, dir, op, n, guard, bindLine, receiver: t, whole, off: m.index };',
};

/** unit-527's four, verbatim from `unit-527setgeneric-2026-11-27/arm-setgeneric.mjs`. */
const SET_SUBS = [
  {
    id: 'S1  setTailIndices: needle loop -> generic-tolerant locator loop',
    from: `  let i = 0;
  while ((i = code.indexOf(NEEDLE, i)) !== -1) {
    const open = i + NEEDLE.length - 1;`,
    to: `  const LOC = new RegExp(${JSON.stringify(SET_GENERIC_SRC)}, 'g');
  let i = 0;
  let _m;
  while ((LOC.lastIndex = i), (_m = LOC.exec(code)) !== null) {
    i = _m.index;
    const open = _m.index + _m[0].length - 1;`,
  },
  {
    id: 'S2  keyIndirect: isDirectSetTail regex admits a type argument list',
    from: "const isDirectSetTail = /^new\\s+Set\\s*\\([\\s\\S]*\\)$/.test(t);",
    to: "const isDirectSetTail = /^new\\s+Set\\s*(?:<[^<>]*>)?\\s*\\([\\s\\S]*\\)$/.test(t);",
  },
  {
    id: 'S3  keyIndirect: SET-EXPR receiver test',
    from: 'rec.sawParen && t.includes(NEEDLE)',
    to: `rec.sawParen && new RegExp(${JSON.stringify(SET_GENERIC_SRC)}).test(t)`,
  },
  {
    id: 'S4  keyIndirect: SET-BOUND binding test',
    from: 'b.rhs.includes(NEEDLE)',
    to: `new RegExp(${JSON.stringify(SET_GENERIC_SRC)}).test(b.rhs)`,
  },
];

/** This unit's two. `src` is the locator pattern, so the cripples reuse the same anchors. */
const mapSubs = (src, tag) => [
  {
    id: `M1${tag}  keyIndirect: MAP-EXPR receiver test`,
    from: "rec.sawParen && t.includes('new Map(')",
    to: `rec.sawParen && new RegExp(${JSON.stringify(src)}).test(t)`,
  },
  {
    id: `M2${tag}  keyIndirect: MAP-BOUND binding test`,
    from: "b.rhs.includes('new Map(')",
    to: `new RegExp(${JSON.stringify(src)}).test(b.rhs)`,
  },
];
const MAP_SUBS = mapSubs(MAP_GENERIC_SRC, '');

const applySubs = (text, subs, label) => {
  let out = text;
  for (const s of subs) {
    const n = occ(out, s.from);
    if (n !== 1) throw new Error(`${label}/${s.id}: anchor occurs ${n} times, not once`);
    out = out.replace(s.from, s.to);
    const after = occ(out, s.to);
    if (after !== 1) throw new Error(`${label}/${s.id}: replacement occurs ${after} times after, not once`);
  }
  return out;
};

const TEXT = {
  PUB: applySubs(SLICED, [I1], 'PUB'),
  S: applySubs(SLICED, [I1, ...SET_SUBS], 'S'),
  M: applySubs(SLICED, [I1, ...MAP_SUBS], 'M'),
  SM: applySubs(SLICED, [I1, ...SET_SUBS, ...MAP_SUBS], 'SM'),
  PUB_NO_I1: SLICED,
  M_C3A: applySubs(SLICED, [I1, ...mapSubs(MAP_NEVER_SRC, 'a')], 'M_C3A'),
  M_C3B: applySubs(SLICED, [I1, ...mapSubs(MAP_LITERAL_SRC, 'b')], 'M_C3B'),
  SM_C3A: applySubs(SLICED, [I1, ...SET_SUBS, ...mapSubs(MAP_NEVER_SRC, 'a')], 'SM_C3A'),
  SM_C3B: applySubs(SLICED, [I1, ...SET_SUBS, ...mapSubs(MAP_LITERAL_SRC, 'b')], 'SM_C3B'),
};

// ─── instantiation ──────────────────────────────────────────────────────────────────────────────

const RETURN = `
  return { armA, keyIndirect, setTailIndices, bindingOf, receiverSpan, corpus, read,
           CODE_EXT, NEEDLE, SIZE_CMP, direction, lineOf, parenSpanEnd };
`;
const instantiate = (text, label) => {
  try {
    // eslint-disable-next-line no-new-func
    const f = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT', text + RETURN);
    return f(stripSource, parenSpanEnd, sh, readFileSync, ROOT);
  } catch (e) {
    throw new Error(`instantiating the ${label} slice failed: ${e.message}`);
  }
};
const INST = {};
for (const [k, v] of Object.entries(TEXT)) INST[k] = instantiate(v, k);

const CORPUS = INST.PUB.corpus;
for (const k of Object.keys(INST)) {
  if (INST[k].corpus.length !== CORPUS.length) {
    throw new Error(`arm ${k} disagrees on the file population: ${INST[k].corpus.length} vs ${CORPUS.length}`);
  }
}

// ─── Arm A: the four runs ───────────────────────────────────────────────────────────────────────

const RUN = {};
for (const k of Object.keys(INST)) RUN[k] = INST[k].armA(CORPUS);

const CLASSES = ['SET-BOUND', 'SET-EXPR', 'MAP-BOUND', 'MAP-EXPR', 'OTHER-BOUND', 'UNRESOLVED',
  'PROPERTY', 'CALL', 'RECEIVER-UNKEYED', 'SET-TAIL-DIRECT'];

// ─── C7: positional alignment ───────────────────────────────────────────────────────────────────

const ARMS = ['PUB', 'S', 'M', 'SM'];
const alignCells = [];
const posKey = (s) => `${s.path}@${s.off}`;
for (const k of ARMS) {
  const a = RUN.PUB.sites;
  const b = RUN[k].sites;
  let lenOk = a.length === b.length;
  let firstBad = null;
  if (lenOk) {
    for (let i = 0; i < a.length; i++) {
      if (posKey(a[i]) !== posKey(b[i])) { firstBad = `${i}: ${posKey(a[i])} vs ${posKey(b[i])}`; break; }
    }
  }
  alignCells.push({
    arm: k,
    ok: lenOk && firstBad === null,
    got: lenOk ? (firstBad || `${a.length} rows, every (path, off) equal`) : `length ${a.length} vs ${b.length}`,
  });
}
const ALIGNED = alignCells.every((c) => c.ok);

// ─── movement, walked POSITIONALLY and also by unit-523's own key ────────────────────────────────

const movedPositional = (from, to) => {
  const A = RUN[from].sites;
  const B = RUN[to].sites;
  const out = [];
  for (let i = 0; i < A.length; i++) {
    if (A[i].cls !== B[i].cls || A[i].guard !== B[i].guard || A[i].dir !== B[i].dir) {
      out.push({ i, pub: A[i], cur: B[i] });
    }
  }
  return out;
};
const keyedKey = (s) => `${s.path}:${s.line}:${s.receiver}`;
const movedKeyed = (from, to) => {
  const A = new Map(RUN[from].sites.map((s) => [keyedKey(s), s]));
  const B = new Map(RUN[to].sites.map((s) => [keyedKey(s), s]));
  const out = [];
  for (const [k, s] of A) {
    const c = B.get(k);
    if (c && (c.cls !== s.cls || c.guard !== s.guard || c.dir !== s.dir)) out.push({ pub: s, cur: c });
  }
  return out;
};

const MOVE = {
  'PUB->M': movedPositional('PUB', 'M'),
  'S->SM': movedPositional('S', 'SM'),
  'PUB->S': movedPositional('PUB', 'S'),
  'M->SM': movedPositional('M', 'SM'),
};
const MOVE_KEYED = { 'PUB->M': movedKeyed('PUB', 'M') };

// ─── Arm B: reach of the two string literals over today's corpus ────────────────────────────────

const SET_LOC = new RegExp('new\\s+Set\\s*(<[^<>]*>)?\\s*\\(', 'g');
const MAP_LOC = new RegExp('new\\s+Map\\s*(<[^<>]*>)?\\s*\\(', 'g');
const MAP_NESTED = new RegExp('new\\s+Map\\s*<[^(]*<', 'g');
const reach = { SET_PLAIN: 0, SET_GENERIC: 0, MAP_PLAIN: 0, MAP_GENERIC: 0, MAP_NESTED_GENERIC: 0 };
const mapGenericSites = [];
const TAIL_SIZE = /^\s*\.size\b/;
const TAIL_CMP = /^\s*\.size\s*(===|==|!==|!=|>=|<=|>|<)\s*(\d+)/;

for (const p of CORPUS) {
  const raw = INST.PUB.read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  const lines = raw.split('\n');
  for (const [loc, kind] of [[SET_LOC, 'SET'], [MAP_LOC, 'MAP']]) {
    loc.lastIndex = 0;
    let m;
    while ((m = loc.exec(code)) !== null) {
      const generic = Boolean(m[1]);
      reach[`${kind}_${generic ? 'GENERIC' : 'PLAIN'}`] += 1;
      if (kind !== 'MAP' || !generic) continue;
      const open = m.index + m[0].length - 1;
      const end = parenSpanEnd(code, open);
      const after = end === -1 ? '' : code.slice(end + 1);
      const line = INST.PUB.lineOf(code, m.index);
      mapGenericSites.push({
        path: p, line, typeArgs: m[1], balanced: end !== -1,
        tailIsSize: end !== -1 && TAIL_SIZE.test(after),
        directCmp: end !== -1 && TAIL_CMP.test(after),
        whole: lines[line - 1],
      });
    }
  }
  MAP_NESTED.lastIndex = 0;
  reach.MAP_NESTED_GENERIC += [...code.matchAll(MAP_NESTED)].length;
}

// ─── KP / KN cells, each through all four arms ──────────────────────────────────────────────────

const keyFixture = (inst, code) => {
  const tails = inst.setTailIndices(code);
  const ms = [...code.matchAll(inst.SIZE_CMP)];
  if (ms.length !== 1) return `NO-SITE(${ms.length} matches)`;
  const m = ms[0];
  if (tails.has(m.index)) return 'EXCLUDED';
  return inst.keyIndirect(code, code, '<fixture>', m);
};
const shape = (r) => (typeof r === 'string' ? r : `${r.cls}/${r.dir}${r.guard ? `/${r.guard}` : ''}`);
const KP = [];
const cell = (name, code, want) => {
  const got = {};
  for (const k of ARMS) got[k] = shape(keyFixture(INST[k], code));
  const ok = ARMS.every((k) => got[k] === want[k]);
  KP.push({ name, ok, want: ARMS.map((k) => `${k}=${want[k]}`).join(' '), got: ARMS.map((k) => `${k}=${got[k]}`).join(' ') });
};
const all4 = (v) => ({ PUB: v, S: v, M: v, SM: v });

cell('K1  plain bound Map — MAP-BOUND under all four (regression)',
  'const kpMap = new Map(kpArr);\nif (kpMap.size === 1) {\n}\n',
  all4('MAP-BOUND/INVARIANCE'));

cell("K2  THE CURE'S KNOWN POSITIVE: generic bound Map",
  'const kpMapG = new Map<string, number>();\nif (kpMapG.size === 1) {\n}\n',
  { PUB: 'OTHER-BOUND/INVARIANCE', S: 'OTHER-BOUND/INVARIANCE', M: 'MAP-BOUND/INVARIANCE', SM: 'MAP-BOUND/INVARIANCE' });

cell('K3  KN, declared blindness: a NESTED generic Map is missed by [^<>]*',
  'const kpN = new Map<string, Set<number>>();\nif (kpN.size === 1) {\n}\n',
  all4('OTHER-BOUND/INVARIANCE'));

cell('K4  cross-cure independence: generic bound SET is moved by S, not by M',
  'const kpSetG = new Set<string>(kpArr);\nif (kpSetG.size === 1) {\n}\n',
  { PUB: 'OTHER-BOUND/INVARIANCE', S: 'SET-BOUND/INVARIANCE/BLIND', M: 'OTHER-BOUND/INVARIANCE', SM: 'SET-BOUND/INVARIANCE/BLIND' });

cell('K5  parenthesised generic Map expression receiver — CALL -> MAP-EXPR',
  'if ((new Map<string, number>(kpArr)).size === 1) {\n}\n',
  { PUB: 'CALL/INVARIANCE', S: 'CALL/INVARIANCE', M: 'MAP-EXPR/INVARIANCE', SM: 'MAP-EXPR/INVARIANCE' });

cell('K6  parenthesised PLAIN Map expression — MAP-EXPR under all four (regression guard)',
  'if ((new Map(kpArr)).size === 1) {\n}\n',
  all4('MAP-EXPR/INVARIANCE'));

cell('K7  a DIRECT generic Map tail is IN the population under all four (exclusion is Set-only)',
  'if (new Map<string, number>(kpArr).size === 1) {\n}\n',
  { PUB: 'CALL/INVARIANCE', S: 'CALL/INVARIANCE', M: 'MAP-EXPR/INVARIANCE', SM: 'MAP-EXPR/INVARIANCE' });

cell('K8  direction untouched: generic bound Map compared for CHANGE',
  'const kpC = new Map<string, number>(kpArr);\nif (kpC.size > 1) {\n}\n',
  { PUB: 'OTHER-BOUND/CHANGE', S: 'OTHER-BOUND/CHANGE', M: 'MAP-BOUND/CHANGE', SM: 'MAP-BOUND/CHANGE' });

cell('K9  THE GUARD QUESTION IS NEVER ASKED OF MAP: a guarded generic Map lands MAP-BOUND, guard null',
  'const kpG = new Map<string, number>(kpXs !== null ? kpXs : []);\nif (kpG.size === 1) {\n}\n',
  { PUB: 'OTHER-BOUND/INVARIANCE', S: 'OTHER-BOUND/INVARIANCE', M: 'MAP-BOUND/INVARIANCE', SM: 'MAP-BOUND/INVARIANCE' });

// ─── C1: the frozen arm, driven unchanged ───────────────────────────────────────────────────────

const CTRL_OUT = `${ROOT}${HERE}/captures/CONTROL-523.out`;
let ctrlText = '';
let ctrlErr = null;
try {
  ctrlText = sh(`node ${FROZEN} 2>${HERE}/captures/CONTROL-523.err`);
  writeFileSync(CTRL_OUT, ctrlText);
} catch (e) {
  ctrlErr = e.message;
}
const ctrlPop = /INDIRECT population \(re-derived here;[^)]*\): (\d+)/.exec(ctrlText);
const ctrlExcl = /excluded as direct `new Set\(\.\.\.\)` tails: (\d+)/.exec(ctrlText);
const ctrlNarrow = /NARROWED HAZARD — \(SET-BOUND or SET-EXPR\) and INVARIANCE: (\d+)/.exec(ctrlText);
const ctrlCls = {};
for (const k of CLASSES) {
  const m = new RegExp(`^ {4}${k.replace(/-/g, '\\-')} +(\\d+)$`, 'm').exec(ctrlText);
  if (m) ctrlCls[k] = Number(m[1]);
}
const clsOf = (k) => tally(RUN[k].sites, 'cls');
const CLS = {};
for (const k of Object.keys(RUN)) CLS[k] = clsOf(k);

const narrowedOf = (k) => RUN[k].sites
  .filter((s) => (s.cls === 'SET-BOUND' || s.cls === 'SET-EXPR') && s.dir === 'INVARIANCE')
  .map(posKey).sort();
const mapInvOf = (k) => RUN[k].sites
  .filter((s) => s.cls === 'MAP-BOUND' && s.dir === 'INVARIANCE')
  .map(posKey).sort();

const CTL = [];
const ctl = (name, ok, got) => CTL.push({ name, ok, got });

ctl('C1.0  frozen arm drove without error', ctrlErr === null, ctrlErr || 'rc 0');
ctl('C1.1  population equal', ctrlPop !== null && Number(ctrlPop[1]) === RUN.PUB.sites.length,
  `frozen=${ctrlPop ? ctrlPop[1] : 'n/a'} slice=${RUN.PUB.sites.length}`);
ctl('C1.2  excludedDirectTails equal', ctrlExcl !== null && Number(ctrlExcl[1]) === RUN.PUB.excludedDirectTails,
  `frozen=${ctrlExcl ? ctrlExcl[1] : 'n/a'} slice=${RUN.PUB.excludedDirectTails}`);
for (const k of CLASSES) {
  ctl(`C1.3 ${k}`, (ctrlCls[k] ?? 0) === (CLS.PUB[k] || 0), `frozen=${ctrlCls[k] ?? 'n/a'} slice=${CLS.PUB[k] || 0}`);
}
ctl('C1.4  narrowed hazard equal', ctrlNarrow !== null && Number(ctrlNarrow[1]) === narrowedOf('PUB').length,
  `frozen=${ctrlNarrow ? ctrlNarrow[1] : 'n/a'} slice=${narrowedOf('PUB').length}`);

// C2 — I1 neutrality
const c2cls = JSON.stringify(CLS.PUB_NO_I1) === JSON.stringify(CLS.PUB);
ctl('C2.1  I1 neutral on the class tally', c2cls, c2cls ? 'identical' : `${JSON.stringify(CLS.PUB_NO_I1)} vs ${JSON.stringify(CLS.PUB)}`);
ctl('C2.2  I1 neutral on the population', RUN.PUB_NO_I1.sites.length === RUN.PUB.sites.length,
  `${RUN.PUB_NO_I1.sites.length} vs ${RUN.PUB.sites.length}`);
ctl('C2.3  I1 neutral on excludedDirectTails', RUN.PUB_NO_I1.excludedDirectTails === RUN.PUB.excludedDirectTails,
  `${RUN.PUB_NO_I1.excludedDirectTails} vs ${RUN.PUB.excludedDirectTails}`);

// C3a — AS REGISTERED. Expected to fail: a never-matching pattern is a destruction cripple.
const c3aM = movedPositional('PUB', 'M_C3A');
const c3aSM = movedPositional('S', 'SM_C3A');
ctl('C3a.1  AS REGISTERED: never-matching Map locator moves 0 rows vs PUB', c3aM.length === 0, `${c3aM.length} movers`);
ctl('C3a.2  AS REGISTERED: never-matching Map locator moves 0 rows vs S', c3aSM.length === 0, `${c3aSM.length} movers`);
// C3b — the no-op it should have named.
const c3bM = movedPositional('PUB', 'M_C3B');
const c3bSM = movedPositional('S', 'SM_C3B');
ctl('C3b.1  NO-OP cripple (literal-equivalent regex) moves 0 rows vs PUB', c3bM.length === 0, `${c3bM.length} movers`);
ctl('C3b.2  NO-OP cripple moves 0 rows vs S', c3bSM.length === 0, `${c3bSM.length} movers`);

// C4 — pins
for (const p of pins) ctl(`C4  pin ${p.path}`, p.clean, `${p.bytes} B · sha256[0:12] ${p.sha} · disk===HEAD ${p.clean}`);

// C7 — alignment
for (const c of alignCells) ctl(`C7  alignment PUB vs ${c.arm}`, c.ok, c.got);

// ─── C5/C6, after everything ────────────────────────────────────────────────────────────────────

const treeAfter = hashTree();
const changed = Object.keys(treeBefore).filter((k) => treeAfter[k] && treeAfter[k] !== treeBefore[k]);
const removed = Object.keys(treeBefore).filter((k) => !treeAfter[k]);
const added = Object.keys(treeAfter).filter((k) => !treeBefore[k]);
ctl('C5  no write to either prior unit', changed.length === 0 && added.length === 0 && removed.length === 0,
  `changed ${changed.length} · added ${added.length} · removed ${removed.length}`);
const mutating = sh('git status --porcelain').split('\n').filter((l) => l.trim() && !l.includes(HERE));
ctl('C6  nothing outside this unit is dirty', mutating.length === 0, mutating.join(' | ') || 'clean');

const KP_PASS = KP.filter((c) => c.ok).length;
const CTL_PASS = CTL.filter((c) => c.ok).length;

// ─── P11: the collision census ──────────────────────────────────────────────────────────────────

const keyed = new Set(RUN.PUB.sites.map(keyedKey));
const NAMED_COLLIDERS = [
  ['docs/research/unit-466xjoin-2026-11-15/arm-xjoin-a.mjs', 272],
  ['docs/research/unit-466xjoin-2026-11-15/arm-xjoin-b.mjs', 247],
];
const namedRows = RUN.PUB.sites.filter((s) => NAMED_COLLIDERS.some(([p, l]) => s.path === p && s.line === l));

// ─── report ─────────────────────────────────────────────────────────────────────────────────────

console.log('unit-599mapgeneric — drive');
console.log(`SHA ${SHA} · clock ${CLOCK}`);
console.log(`frozen subject: ${FROZEN}`);
console.log(`instrument corpus: ${CORPUS.length} files`);
console.log(`sliced region: ${SLICED.length} B`);
for (const [k, v] of Object.entries(TEXT)) console.log(`  arm ${pad(k, 10)} ${v.length} B  sha256[0:12] ${sha12(v)}`);
console.log('');

console.log('─── pins ───────────────────────────────────────────────────────────────────────');
for (const p of pins) console.log(`  ${pad(p.path, 60)} ${p.bytes} B  ${p.sha}  clean=${p.clean}`);
console.log('');

console.log('─── every substitution, printed whole ──────────────────────────────────────────');
for (const s of [I1, ...SET_SUBS, ...MAP_SUBS]) {
  console.log(`  ${s.id}`);
  console.log(`    FROM: ${JSON.stringify(s.from)}`);
  console.log(`    TO:   ${JSON.stringify(s.to)}`);
}
console.log('  cripple locators:');
console.log(`    C3a MAP_NEVER_SRC   ${JSON.stringify(MAP_NEVER_SRC)}`);
console.log(`    C3b MAP_LITERAL_SRC ${JSON.stringify(MAP_LITERAL_SRC)}`);
console.log('');

console.log('─── KP / KN cells, each evaluated through all four arms ────────────────────────');
for (const c of KP) {
  console.log(`  ${c.ok ? 'PASS' : 'FAIL'}  ${c.name}`);
  console.log(`        want ${c.want}`);
  console.log(`        got  ${c.got}`);
}
console.log(`  KP ${KP_PASS} of ${KP.length}`);
console.log('');

console.log('─── controls ───────────────────────────────────────────────────────────────────');
for (const c of CTL) console.log(`  ${c.ok ? 'PASS' : 'FAIL'}  ${pad(c.name, 54)} ${c.got}`);
console.log(`  CONTROL ${CTL_PASS} of ${CTL.length}`);
console.log('');

const C3A_IS_THE_ONLY_FAILURE = CTL.filter((c) => !c.ok).every((c) => c.name.startsWith('C3a'));
const UNGRADED = KP_PASS !== KP.length || !ALIGNED || !C3A_IS_THE_ONLY_FAILURE;
if (UNGRADED) {
  console.log('*** UNGRADED: a KP cell, the alignment control, or a control other than C3a failed.');
  console.log('*** Figures below are printed for diagnosis and must not be published as a census.');
  console.log('');
}

console.log('─── P1/P2: reach of the two string literals over today\'s corpus ───────────────');
console.log(`  P1  new Map, GENERIC   ${reach.MAP_GENERIC}     registered [85, 100]`);
console.log(`  P2  new Map, PLAIN     ${reach.MAP_PLAIN}     registered [395, 425]`);
console.log(`      new Set, GENERIC   ${reach.SET_GENERIC}     (unit-527 measured 71)`);
console.log(`      new Set, PLAIN     ${reach.SET_PLAIN}`);
console.log(`      new Map with a NESTED type argument (K3's blindness, in the corpus): ${reach.MAP_NESTED_GENERIC}`);
console.log(`      files carrying a generic Map: ${new Set(mapGenericSites.map((s) => s.path)).size}`);
console.log(`      generic Map sites whose tail is \`.size\`: ${mapGenericSites.filter((s) => s.tailIsSize).length}`);
console.log(`      generic Map sites that are DIRECT \`.size <op> <n>\` tails: ${mapGenericSites.filter((s) => s.directCmp).length}`);
console.log('');
console.log('  every generic Map site whose tail is `.size` (whole line):');
for (const s of mapGenericSites.filter((x) => x.tailIsSize)) {
  console.log(`    ${s.path}:${s.line}  typeArgs=${s.typeArgs} directCmp=${s.directCmp}`);
  console.log(`      ${s.whole}`);
}
console.log('');
console.log('  type-argument forms seen on generic Map sites:');
for (const [k, v] of Object.entries(tally(mapGenericSites, 'typeArgs')).sort((a, b) => b[1] - a[1])) {
  console.log(`    ${pad(v, 5)} ${k}`);
}
console.log('');

console.log('─── P3/P4: the 2x2 class table ─────────────────────────────────────────────────');
console.log(`  P3  population under PUB: ${RUN.PUB.sites.length}   registered [124, 135]`);
console.log(`      excludedDirectTails:  PUB ${RUN.PUB.excludedDirectTails} · S ${RUN.S.excludedDirectTails} · M ${RUN.M.excludedDirectTails} · SM ${RUN.SM.excludedDirectTails}`);
console.log('');
console.log(`  ${pad('class', 20)} ${ARMS.map((k) => pad(k, 6)).join('')}`);
for (const k of CLASSES) {
  console.log(`  ${pad(k, 20)} ${ARMS.map((a) => pad(CLS[a][k] || 0, 6)).join('')}`);
}
console.log(`  ${pad('TOTAL', 20)} ${ARMS.map((a) => pad(RUN[a].sites.length, 6)).join('')}`);
console.log(`  P4  MAP-BOUND under PUB: ${CLS.PUB['MAP-BOUND'] || 0}   registered exactly 10`);
console.log('');

console.log('─── P5/P6: what the Map cure moves, walked POSITIONALLY ────────────────────────');
console.log(`  P5  movers PUB -> M: ${MOVE['PUB->M'].length}   registered [3, 20]`);
const pairTally = tally(MOVE['PUB->M'].map((m) => ({ p: `${m.pub.cls} -> ${m.cur.cls}` })), 'p');
for (const [k, v] of Object.entries(pairTally).sort((a, b) => b[1] - a[1])) console.log(`      ${pad(v, 5)} ${k}`);
const offPair = Object.keys(pairTally).filter((k) => k !== 'OTHER-BOUND -> MAP-BOUND');
console.log(`  P6  movers with any (from, to) OTHER than OTHER-BOUND -> MAP-BOUND: ${offPair.length === 0 ? 0 : offPair.join(', ')}   registered 0`);
console.log('');
console.log('  every mover, whole line:');
for (const m of MOVE['PUB->M']) {
  console.log(`    ${m.pub.path}@${m.pub.off} (line ${m.pub.line})  ${m.pub.cls}/${m.pub.dir} -> ${m.cur.cls}/${m.cur.dir}  guard ${m.pub.guard} -> ${m.cur.guard}`);
  console.log(`      ${m.pub.whole}`);
  console.log(`      binding line: ${m.pub.bindLine} -> ${m.cur.bindLine}`);
}
console.log('');

console.log('─── P7: additivity, as a SET and not a count ───────────────────────────────────');
const setA = MOVE['PUB->M'].map((m) => posKey(m.pub)).sort();
const setB = MOVE['S->SM'].map((m) => posKey(m.pub)).sort();
const p7 = JSON.stringify(setA) === JSON.stringify(setB);
console.log(`  |moved(PUB->M)| = ${setA.length} · |moved(S->SM)| = ${setB.length}`);
console.log(`  P7  the two positional key SETS are identical: ${p7}`);
if (!p7) {
  console.log(`      only in PUB->M: ${setA.filter((x) => !setB.includes(x)).join(', ') || '(none)'}`);
  console.log(`      only in S->SM: ${setB.filter((x) => !setA.includes(x)).join(', ') || '(none)'}`);
}
console.log(`  for reference: |moved(PUB->S)| = ${MOVE['PUB->S'].length} · |moved(M->SM)| = ${MOVE['M->SM'].length}`);
console.log('');

console.log('─── P8: the Set-side narrowed hazard is untouched by the Map cure ──────────────');
const nPUB = narrowedOf('PUB');
const nM = narrowedOf('M');
const nS = narrowedOf('S');
const nSM = narrowedOf('SM');
const p8a = JSON.stringify(nPUB) === JSON.stringify(nM);
const p8b = JSON.stringify(nS) === JSON.stringify(nSM);
console.log(`  (SET-BOUND or SET-EXPR) and INVARIANCE:  PUB ${nPUB.length} · M ${nM.length} · S ${nS.length} · SM ${nSM.length}`);
console.log(`  P8  PUB == M as sorted key lists: ${p8a}   S == SM: ${p8b}`);
console.log('');

console.log('─── P9: what the cure actually buys — MAP-BOUND and INVARIANCE ─────────────────');
const mPUB = mapInvOf('PUB');
const mSM = mapInvOf('SM');
console.log(`  MAP-BOUND and INVARIANCE:  PUB ${mPUB.length} · M ${mapInvOf('M').length} · S ${mapInvOf('S').length} · SM ${mSM.length}`);
console.log(`  P9  under SM: ${mSM.length}   registered [1, 12]`);
console.log('  the members the cure ADDS to that cell, whole line:');
for (const s of RUN.SM.sites.filter((x) => x.cls === 'MAP-BOUND' && x.dir === 'INVARIANCE' && !mPUB.includes(posKey(x)))) {
  console.log(`    ${s.path}@${s.off} (line ${s.line})  receiver ${s.receiver}  binding line ${s.bindLine}  guard ${s.guard}`);
  console.log(`      ${s.whole}`);
}
console.log('');

console.log('─── P10: the positional walk against unit-523\'s own keyed walk ────────────────');
console.log(`  positional movers PUB -> M: ${MOVE['PUB->M'].length}`);
console.log(`  keyed movers      PUB -> M: ${MOVE_KEYED['PUB->M'].length}`);
console.log(`  P10 difference: ${MOVE['PUB->M'].length - MOVE_KEYED['PUB->M'].length}   registered [0, 2]`);
console.log('');

console.log('─── P11: the collision census, reproduced ──────────────────────────────────────');
console.log(`  population ${RUN.PUB.sites.length} · distinct path:line:receiver keys ${keyed.size} · collisions hiding ${RUN.PUB.sites.length - keyed.size} member(s)`);
console.log(`  P11 collisions still exist: ${keyed.size < RUN.PUB.sites.length}`);
console.log(`      the two named unit-466xjoin members present today: ${namedRows.length} of 2`);
for (const s of namedRows) {
  console.log(`    ${s.path}@${s.off} (line ${s.line})  ${s.cls}/${s.dir}  receiver ${s.receiver}`);
  console.log(`      ${s.whole}`);
}
console.log('');

console.log('─── what ran ───────────────────────────────────────────────────────────────────');
console.log(`  child spawns ${SPAWNS} · of which node ${NODE_SPAWNS} · mutating git 0`);
console.log(`  writes: ${HERE}/captures/ only`);
console.log('');
console.log(`VERDICT: KP ${KP_PASS}/${KP.length} · CONTROL ${CTL_PASS}/${CTL.length} · ${UNGRADED ? 'UNGRADED' : 'GRADED'}`);

writeFileSync(`${ROOT}${HERE}/captures/run.json`, `${JSON.stringify({
  sha: SHA, clock: CLOCK, corpus: CORPUS.length,
  reach, classTable: CLS, population: Object.fromEntries(ARMS.map((k) => [k, RUN[k].sites.length])),
  excluded: Object.fromEntries(ARMS.map((k) => [k, RUN[k].excludedDirectTails])),
  movers: Object.fromEntries(Object.entries(MOVE).map(([k, v]) => [k, v.length])),
  moversKeyed: MOVE_KEYED['PUB->M'].length,
  moverRows: MOVE['PUB->M'].map((m) => ({ key: posKey(m.pub), from: m.pub.cls, to: m.cur.cls, line: m.pub.whole })),
  p7: p7, p8: { a: p8a, b: p8b }, mapInv: { PUB: mPUB.length, SM: mSM.length },
  collisions: { population: RUN.PUB.sites.length, distinctKeys: keyed.size, namedPresent: namedRows.length },
  kp: KP, control: CTL, ungraded: UNGRADED, spawns: SPAWNS, nodeSpawns: NODE_SPAWNS,
}, null, 2)}\n`);
