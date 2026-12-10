/**
 * unit-601nestedtypeargs — the driver.
 *
 * Pre-registration: `PRE-REGISTRATION.md`, clock `2026-12-09 17:20:25 PST`, registration-time
 * population SHA `6b8e9151206d`, committed ALONE in this directory (`22252d11` on `main`) before
 * this file existed.
 *
 * ## What is under test
 *
 * Both generic-tolerant locators this seat has produced spell the type-argument list `[^<>]*`:
 * `unit-527setgeneric-2026-11-27/arm-setgeneric.mjs:91` (Set, shipped) and
 * `unit-599mapgeneric-2026-12-09/drive.mjs:130` (Map, specified). The class they miss is therefore
 * "the type-argument list contains `<` or `>`", which is strictly larger than "nested". `unit-599`
 * priced the nested part at 10 using `new\s+Map\s*<[^(]*<` — a key that needs a `<` before any `(`,
 * so it cannot see a function-type argument at all.
 *
 * ## Three arms, off one slice, with the baseline being the CURED reader
 *
 * `PUB` (published + `I1`), `G` (the two prior units' six substitutions), `N` (the same six with a
 * depth-1 nest-tolerant list). `G` is the baseline the cure must beat, because `G` is what is
 * shipped-or-specified today. The frozen file is never written.
 *
 * ## The locator sources are EXTRACTED, not retyped
 *
 * `C9` slices `GENERIC_SRC` out of unit-527's own bytes and `MAP_GENERIC_SRC` out of unit-599's own
 * bytes, each anchor asserted to occur exactly once, and the `G` arm is built from the extracted
 * strings. Retyping a prior unit's input is the same error as retyping its verdict.
 *
 * ## The new reader is graded before it is used
 *
 * `typeArgSpan` balances `<`/`>` and skips `=>`. `C8` asserts its extracted list and mechanism label
 * character-equal to hand-written expected values on eleven fixtures. The `P4` partition is only as
 * good as that cell.
 *
 * ## No interpolated identifier anywhere
 *
 * Every pattern below is a literal regex or a literal string; bound names are searched with
 * `String.prototype.includes` and graded with a literal regex applied to a slice. My own run-0 crash
 * on 12-09 START was a raw-interpolated `$`, and §7.6 of the pre-registration forbids it here.
 *
 * ## Out of the brace-slicer gate's population by construction
 *
 * There is no character comparison against either brace anywhere below: no such character literal,
 * no marker, no baseline entry. The scanner balances `<` and `>` only. The way to check this
 * sentence is to search this file, and it is about THIS file.
 */

import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const HERE = 'docs/research/unit-601nestedtypeargs-2026-12-09';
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
const tally = (rows, k) => {
  const out = {};
  for (const r of rows) out[r[k]] = (out[r[k]] || 0) + 1;
  return out;
};
const posKey = (s) => `${s.path}:${s.off}`;

// ─── C4: pins ───────────────────────────────────────────────────────────────────────────────────

const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const SET_ARM = 'docs/research/unit-527setgeneric-2026-11-27/arm-setgeneric.mjs';
const MAP_DRIVE = 'docs/research/unit-599mapgeneric-2026-12-09/drive.mjs';
const LIBS = ['scripts/lib/strip-source.mjs', 'scripts/lib/decl-body.mjs'];
const pins = [];
for (const p of [FROZEN, SET_ARM, MAP_DRIVE, ...LIBS]) {
  const disk = readFileSync(`${ROOT}${p}`, 'utf8');
  const head = sh(`git show HEAD:${p}`);
  pins.push({ path: p, bytes: Buffer.byteLength(disk, 'utf8'), sha: sha12(disk), clean: disk === head });
}
const frozenText = readFileSync(`${ROOT}${FROZEN}`, 'utf8');

// ─── C5: hash every file of all three prior units, before ───────────────────────────────────────

const WATCHED_DIRS = [
  'docs/research/unit-523indirectsize-2026-11-26',
  'docs/research/unit-527setgeneric-2026-11-27',
  'docs/research/unit-599mapgeneric-2026-12-09',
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

// ─── C9: the prior units' locator sources, EXTRACTED from their own bytes ───────────────────────

/**
 * Slice a single-quoted string literal's SOURCE out of another file and return its RUNTIME value.
 * The unescape step is not cosmetic: the file's bytes carry `\\s`, and using those bytes directly
 * would build a pattern matching a literal backslash followed by `s`. `JSON.parse` of the
 * double-quoted form performs exactly the unescaping the JS parser would have.
 */
const extract = (path, anchor) => {
  const text = readFileSync(`${ROOT}${path}`, 'utf8');
  const n = occ(text, anchor);
  if (n !== 1) throw new Error(`C9: anchor occurs ${n} times, not once, in ${path}: ${anchor}`);
  const from = text.indexOf(anchor) + anchor.length;
  const end = text.indexOf("';", from);
  if (end === -1) throw new Error(`C9: no terminator after the anchor in ${path}`);
  const src = text.slice(from, end);
  if (src.includes('"')) throw new Error(`C9: extracted literal contains a double quote: ${src}`);
  return JSON.parse(`"${src}"`);
};
const SET_GENERIC_SRC = extract(SET_ARM, "const GENERIC_SRC = '");
const MAP_GENERIC_SRC = extract(MAP_DRIVE, "const MAP_GENERIC_SRC = '");

/** This unit's own: depth-1 nest tolerant. Authored here, so it is not extracted. */
const SET_NESTED_SRC = 'new\\s+Set\\s*(?:<(?:[^<>]|<[^<>]*>)*>)?\\s*\\(';
const MAP_NESTED_SRC = 'new\\s+Map\\s*(?:<(?:[^<>]|<[^<>]*>)*>)?\\s*\\(';
/** C3b: never matches. Declared a DESTRUCTION cripple in the pre-registration. */
const SET_NEVER_SRC = 'new\\s+Set\\s*<\\s{99}>\\s*\\(';
const MAP_NEVER_SRC = 'new\\s+Map\\s*<\\s{99}>\\s*\\(';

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

// ─── the six substitutions, parameterised by the two locator sources ────────────────────────────

const I1 = {
  id: 'I1  keyIndirect record gains `off: m.index` (applied to all arms)',
  from: '  return { path, line, cls, dir, op, n, guard, bindLine, receiver: t, whole };',
  to: '  return { path, line, cls, dir, op, n, guard, bindLine, receiver: t, whole, off: m.index };',
};

const sixSubs = (setSrc, mapSrc, tag) => [
  {
    id: `S1${tag}  setTailIndices: needle loop -> generic-tolerant locator loop`,
    from: `  let i = 0;
  while ((i = code.indexOf(NEEDLE, i)) !== -1) {
    const open = i + NEEDLE.length - 1;`,
    to: `  const LOC = new RegExp(${JSON.stringify(setSrc)}, 'g');
  let i = 0;
  let _m;
  while ((LOC.lastIndex = i), (_m = LOC.exec(code)) !== null) {
    i = _m.index;
    const open = _m.index + _m[0].length - 1;`,
  },
  {
    id: `S2${tag}  keyIndirect: isDirectSetTail regex admits a type argument list`,
    from: "const isDirectSetTail = /^new\\s+Set\\s*\\([\\s\\S]*\\)$/.test(t);",
    to: `const isDirectSetTail = new RegExp(${JSON.stringify(`^${setSrc}[\\s\\S]*\\)$`)}).test(t);`,
  },
  {
    id: `S3${tag}  keyIndirect: SET-EXPR receiver test`,
    from: 'rec.sawParen && t.includes(NEEDLE)',
    to: `rec.sawParen && new RegExp(${JSON.stringify(setSrc)}).test(t)`,
  },
  {
    id: `S4${tag}  keyIndirect: SET-BOUND binding test`,
    from: 'b.rhs.includes(NEEDLE)',
    to: `new RegExp(${JSON.stringify(setSrc)}).test(b.rhs)`,
  },
  {
    id: `M1${tag}  keyIndirect: MAP-EXPR receiver test`,
    from: "rec.sawParen && t.includes('new Map(')",
    to: `rec.sawParen && new RegExp(${JSON.stringify(mapSrc)}).test(t)`,
  },
  {
    id: `M2${tag}  keyIndirect: MAP-BOUND binding test`,
    from: "b.rhs.includes('new Map(')",
    to: `new RegExp(${JSON.stringify(mapSrc)}).test(b.rhs)`,
  },
];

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

const G_SUBS = sixSubs(SET_GENERIC_SRC, MAP_GENERIC_SRC, 'g');
const N_SUBS = sixSubs(SET_NESTED_SRC, MAP_NESTED_SRC, 'n');
const TEXT = {
  PUB: applySubs(SLICED, [I1], 'PUB'),
  G: applySubs(SLICED, [I1, ...G_SUBS], 'G'),
  N: applySubs(SLICED, [I1, ...N_SUBS], 'N'),
  PUB_NO_I1: SLICED,
  N_C3: applySubs(SLICED, [I1, ...sixSubs(SET_GENERIC_SRC, MAP_GENERIC_SRC, 'c3')], 'N_C3'),
  N_C3B: applySubs(SLICED, [I1, ...sixSubs(SET_NEVER_SRC, MAP_NEVER_SRC, 'c3b')], 'N_C3B'),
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
const RUN = {};
for (const k of Object.keys(INST)) RUN[k] = INST[k].armA(CORPUS);

const CLASSES = ['SET-BOUND', 'SET-EXPR', 'MAP-BOUND', 'MAP-EXPR', 'OTHER-BOUND', 'UNRESOLVED',
  'PROPERTY', 'CALL', 'RECEIVER-UNKEYED', 'SET-TAIL-DIRECT'];
const CLS = {};
for (const k of Object.keys(RUN)) CLS[k] = tally(RUN[k].sites, 'cls');

// ─── the new reader: an angle-balanced type-argument scanner ────────────────────────────────────

/**
 * Given `code` and the index of the `w` in `new`, return the balanced type-argument list between
 * the construction's `<` and its matching `>`, or null when there is no type-argument list.
 * `=>` is skipped rather than treated as a closer; `;` at depth > 0, or 400 characters, aborts.
 */
function typeArgSpan(code, newIdx) {
  const head = /^new\s+(?:Set|Map)\s*/.exec(code.slice(newIdx, newIdx + 24));
  if (head === null) return { ok: false, why: 'no head' };
  const open = newIdx + head[0].length;
  if (code[open] !== '<') return { ok: true, ta: null };
  let depth = 0;
  for (let i = open; i < Math.min(code.length, open + 400); i += 1) {
    const c = code[i];
    if (c === '<') depth += 1;
    else if (c === '>') {
      if (code[i - 1] === '=') continue;
      depth -= 1;
      if (depth === 0) return { ok: true, ta: code.slice(open + 1, i) };
    } else if (c === ';' && depth > 0) return { ok: false, why: 'semicolon at depth' };
  }
  return { ok: false, why: 'unbalanced within 400 chars' };
}

/** The class: `[^<>]*` cannot match `ta`. Partitioned by mechanism; the three are disjoint. */
function mechanismOf(ta) {
  if (ta === null) return 'NO-TYPE-ARGS';
  if (ta.includes('<')) return 'NESTED';
  if (ta.includes('>')) return ta.includes('=>') ? 'FNTYPE' : 'OTHER';
  return 'REACHED-BY-G';
}

// ─── C8: the scanner graded on hand-written fixtures ────────────────────────────────────────────

const SCAN_FIXTURES = [
  ['const a = new Map();', null, 'NO-TYPE-ARGS'],
  ['const a = new Map<string, number>();', 'string, number', 'REACHED-BY-G'],
  ['const a = new Set<number>();', 'number', 'REACHED-BY-G'],
  ['const a = new Map<string, number[]>();', 'string, number[]', 'REACHED-BY-G'],
  ['const a = new Map<string, Set<number>>();', 'string, Set<number>', 'NESTED'],
  ['const a = new Set<Map<string, number>>();', 'Map<string, number>', 'NESTED'],
  ['const a = new Map<string, Map<string, Set<number>>>();', 'string, Map<string, Set<number>>', 'NESTED'],
  ['const a = new Map<string, () => void>();', 'string, () => void', 'FNTYPE'],
  ['const a = new Map<string, (x: number) => void>();', 'string, (x: number) => void', 'FNTYPE'],
  ['const a = new Map  <  string , number  >  ();', '  string , number  ', 'REACHED-BY-G'],
  ['const a = new Map<string, Set<number>>(b);', 'string, Set<number>', 'NESTED'],
];

const CTL = [];
const ctl = (name, ok, got) => CTL.push({ name, ok, got });

/** A factory, not a shared instance: a `/g` regex reused across loops carries `lastIndex` with it. */
const newColl = () => /new\s+(?:Set|Map)\s*(?=<|\()/g;
SCAN_FIXTURES.forEach(([src, wantTa, wantMech], i) => {
  const m = newColl().exec(src);
  const r = m === null ? { ok: false, why: 'fixture head not found' } : typeArgSpan(src, m.index);
  const gotTa = r.ok ? r.ta : `ERR:${r.why}`;
  const gotMech = r.ok ? mechanismOf(r.ta) : 'ERR';
  ctl(`C8.${i}  ta   ${JSON.stringify(src.slice(10, 48))}`, gotTa === wantTa,
    `want=${JSON.stringify(wantTa)} got=${JSON.stringify(gotTa)}`);
  ctl(`C8.${i}  mech ${JSON.stringify(src.slice(10, 48))}`, gotMech === wantMech,
    `want=${wantMech} got=${gotMech}`);
});

// ─── the census: the class, by mechanism, over the corpus ───────────────────────────────────────

const P1_KEY = /new\s+Map\s*<[^(]*</g;        // unit-599's own nested key, verbatim in shape
const DECL_NAME = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)[^;]*$/;
/** The operator alternation is the subject's own, read off `arm-indirectsize.mjs:83`. */
const LITERAL_CMP = /^\s*(===|==|!==|!=|>=|<=|>|<)\s*(\d+)/;

const classMembers = [];        // balanced-class members, both kinds
const p1Hits = [];              // unit-599's key, by offset identity
let corpusChars = 0;
const mechTally = { Map: {}, Set: {} };
let unbalanced = 0;

for (const p of CORPUS) {
  const raw = INST.PUB.read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  corpusChars += code.length;

  for (const m of code.matchAll(new RegExp(P1_KEY.source, 'g'))) p1Hits.push(`${p}:${m.index}`);

  for (const m of code.matchAll(newColl())) {
    const kind = /Set/.test(m[0]) ? 'Set' : 'Map';
    const r = typeArgSpan(code, m.index);
    if (!r.ok) { unbalanced += 1; continue; }
    const mech = mechanismOf(r.ta);
    mechTally[kind][mech] = (mechTally[kind][mech] || 0) + 1;
    if (mech !== 'NESTED' && mech !== 'FNTYPE' && mech !== 'OTHER') continue;

    // declaration-bound name, from the text before the construction on its own statement
    const back = code.slice(Math.max(0, m.index - 200), m.index);
    const stmt = back.slice(Math.max(back.lastIndexOf(';'), back.lastIndexOf('\n')) + 1);
    const d = DECL_NAME.exec(stmt);
    const name = d ? d[1] : null;

    // `.size` read in the same file — string search, never an interpolated pattern
    const probe = name === null ? null : `${name}.size`;
    let sizeReads = 0;
    const litCmps = [];
    if (probe !== null) {
      let i = 0;
      while ((i = code.indexOf(probe, i)) !== -1) {
        sizeReads += 1;
        const after = code.slice(i + probe.length, i + probe.length + 20);
        const lc = LITERAL_CMP.exec(after);
        if (lc) litCmps.push(`${lc[1]} ${lc[2]}`);
        i += probe.length;
      }
    }
    classMembers.push({
      path: p, off: m.index, kind, mech, ta: r.ta, name, sizeReads, litCmps,
      line: INST.PUB.lineOf(code, m.index),
    });
  }
}

const mapClass = classMembers.filter((c) => c.kind === 'Map');
const setClass = classMembers.filter((c) => c.kind === 'Set');
const p1Set = new Set(p1Hits);
const mapClassKeys = new Set(mapClass.map(posKey));
const balancedNotRegex = mapClass.filter((c) => !p1Set.has(posKey(c)));
const regexNotBalanced = p1Hits.filter((k) => !mapClassKeys.has(k));
const boundWithSizeRead = classMembers.filter((c) => c.name !== null && c.sizeReads > 0);
const boundWithLiteralCmp = boundWithSizeRead.filter((c) => c.litCmps.length > 0);
/**
 * Declared limit, bounded rather than waved at: the name is read off the SAME LINE as the
 * construction, so `const m =` on one line and `new Map<…>()` on the next reports `name=null`.
 * This count is the exact size of that blindness in today's class.
 */
const nameNull = classMembers.filter((c) => c.name === null);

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
const ctrlCls = {};
for (const k of CLASSES) {
  const m = new RegExp(`^ {4}${k.replace(/-/g, '\\-')} +(\\d+)$`, 'm').exec(ctrlText);
  if (m) ctrlCls[k] = Number(m[1]);
}

ctl('C1.0  frozen arm drove without error', ctrlErr === null, ctrlErr || 'rc 0');
ctl('C1.1  population equal', ctrlPop !== null && Number(ctrlPop[1]) === RUN.PUB.sites.length,
  `frozen=${ctrlPop ? ctrlPop[1] : 'n/a'} slice=${RUN.PUB.sites.length}`);
ctl('C1.2  excludedDirectTails equal', ctrlExcl !== null && Number(ctrlExcl[1]) === RUN.PUB.excludedDirectTails,
  `frozen=${ctrlExcl ? ctrlExcl[1] : 'n/a'} slice=${RUN.PUB.excludedDirectTails}`);
for (const k of CLASSES) {
  ctl(`C1.3 ${k}`, (ctrlCls[k] ?? 0) === (CLS.PUB[k] || 0), `frozen=${ctrlCls[k] ?? 'n/a'} slice=${CLS.PUB[k] || 0}`);
}

// ─── C2: I1 neutrality ──────────────────────────────────────────────────────────────────────────

ctl('C2.1  I1 neutral on population', RUN.PUB_NO_I1.sites.length === RUN.PUB.sites.length,
  `${RUN.PUB_NO_I1.sites.length} vs ${RUN.PUB.sites.length}`);
ctl('C2.2  I1 neutral on exclusions',
  RUN.PUB_NO_I1.excludedDirectTails === RUN.PUB.excludedDirectTails,
  `${RUN.PUB_NO_I1.excludedDirectTails} vs ${RUN.PUB.excludedDirectTails}`);
ctl('C2.3  I1 neutral on class tally',
  JSON.stringify(CLS.PUB_NO_I1) === JSON.stringify(CLS.PUB), 'tallies compared as JSON');

// ─── C7: positional alignment ───────────────────────────────────────────────────────────────────

const ARMS = ['PUB', 'G', 'N', 'N_C3', 'N_C3B'];
let alignOk = true;
let alignWhy = 'all arms equal in length and (path, off) at every index';
for (const k of ARMS) {
  if (RUN[k].sites.length !== RUN.PUB.sites.length) {
    alignOk = false; alignWhy = `${k} length ${RUN[k].sites.length} vs ${RUN.PUB.sites.length}`; break;
  }
  for (let i = 0; i < RUN.PUB.sites.length; i += 1) {
    if (RUN[k].sites[i].path !== RUN.PUB.sites[i].path || RUN[k].sites[i].off !== RUN.PUB.sites[i].off) {
      alignOk = false; alignWhy = `${k} index ${i} differs`; break;
    }
  }
  if (!alignOk) break;
}
ctl('C7  positional alignment across all five instantiations', alignOk, alignWhy);

// ─── movement between arms, positionally ────────────────────────────────────────────────────────

const movers = (a, b) => {
  const out = [];
  for (let i = 0; i < RUN[a].sites.length; i += 1) {
    const x = RUN[a].sites[i];
    const y = RUN[b].sites[i];
    if (x.cls !== y.cls || x.dir !== y.dir) {
      out.push({ path: x.path, line: x.line, off: x.off, from: `${x.cls}/${x.dir}`, to: `${y.cls}/${y.dir}`, receiver: x.receiver });
    }
  }
  return out;
};
const G_TO_N = movers('G', 'N');
const PUB_TO_G = movers('PUB', 'G');
const G_TO_C3 = movers('G', 'N_C3');
const G_TO_C3B = movers('G', 'N_C3B');

const KEYED = ['MAP-BOUND', 'SET-BOUND', 'MAP-EXPR', 'SET-EXPR'];
const lostKeyed = G_TO_N.filter((m) => KEYED.includes(m.from.split('/')[0]));

// ─── C3 / C3b: the cripples ─────────────────────────────────────────────────────────────────────

ctl('C3   NO-OP cripple: N locator := G locator, collapses onto G with 0 movers',
  G_TO_C3.length === 0, `${G_TO_C3.length} movers`);
const gKeyedSet = new Set(RUN.G.sites.filter((s) => KEYED.includes(s.cls)).map(posKey));
const c3bMovedSet = new Set(G_TO_C3B.map((m) => `${m.path}:${m.off}`));
const c3bExact = gKeyedSet.size === c3bMovedSet.size && [...gKeyedSet].every((k) => c3bMovedSet.has(k));
ctl('C3b  DESTRUCTION cripple: movers > 0', G_TO_C3B.length > 0, `${G_TO_C3B.length} movers`);
ctl("C3b  DESTRUCTION cripple: moved set === G's four keyed classes", c3bExact,
  `G keyed=${gKeyedSet.size} moved=${c3bMovedSet.size}`);

// ─── C6: what ran ───────────────────────────────────────────────────────────────────────────────

const treeAfter = hashTree();
const changed = Object.keys(treeAfter).filter((k) => treeBefore[k] !== undefined && treeBefore[k] !== treeAfter[k]);
const added = Object.keys(treeAfter).filter((k) => treeBefore[k] === undefined);
const removed = Object.keys(treeBefore).filter((k) => treeAfter[k] === undefined);
ctl('C5  three prior units unwritten', changed.length === 0 && added.length === 0 && removed.length === 0,
  `changed ${changed.length} · added ${added.length} · removed ${removed.length}`);
for (const p of pins) ctl(`C4  pin clean ${p.path}`, p.clean, `${p.bytes} B ${p.sha}`);
ctl('C9  SET locator extracted from unit-527 own bytes', SET_GENERIC_SRC.includes('[^<>]*'), SET_GENERIC_SRC);
ctl('C9  MAP locator extracted from unit-599 own bytes', MAP_GENERIC_SRC.includes('[^<>]*'), MAP_GENERIC_SRC);

// ─── KP/KN cells, planted OUTSIDE the corpus ────────────────────────────────────────────────────

const CELLS = [];
const cell = (name, src, want) => {
  const code = stripSource(src, true);
  const got = {};
  for (const k of ['PUB', 'G', 'N']) {
    const I = INST[k];
    const ms = [...code.matchAll(I.SIZE_CMP)];
    if (ms.length !== 1) { got[k] = `SIZE_CMP matched ${ms.length} times, not once`; continue; }
    const r = I.keyIndirect(code, src, 'KP', ms[0]);
    got[k] = `${r.cls}/${r.dir}`;
  }
  const ok = ['PUB', 'G', 'N'].every((k) => got[k] === want[k]);
  CELLS.push({ name, want, got, ok });
};

cell('K1  plain bound Map', 'const a = new Map();\nif (a.size === 1) f();\n',
  { PUB: 'MAP-BOUND/INVARIANCE', G: 'MAP-BOUND/INVARIANCE', N: 'MAP-BOUND/INVARIANCE' });
cell('K2  depth-0 generic bound Map (unit-599 cure regression)',
  'const a = new Map<string, number>();\nif (a.size === 1) f();\n',
  { PUB: 'OTHER-BOUND/INVARIANCE', G: 'MAP-BOUND/INVARIANCE', N: 'MAP-BOUND/INVARIANCE' });
cell("K3  THE CURE'S KP: nested generic bound Map",
  'const a = new Map<string, Set<number>>();\nif (a.size === 1) f();\n',
  { PUB: 'OTHER-BOUND/INVARIANCE', G: 'OTHER-BOUND/INVARIANCE', N: 'MAP-BOUND/INVARIANCE' });
cell('K4  the KP for the Set kind: nested generic bound Set',
  'const a = new Set<Map<string, number>>();\nif (a.size === 1) f();\n',
  { PUB: 'OTHER-BOUND/INVARIANCE', G: 'OTHER-BOUND/INVARIANCE', N: 'SET-BOUND/INVARIANCE' });
cell('K5  KN, declared residual: function-type argument',
  'const a = new Map<string, () => void>();\nif (a.size === 1) f();\n',
  { PUB: 'OTHER-BOUND/INVARIANCE', G: 'OTHER-BOUND/INVARIANCE', N: 'OTHER-BOUND/INVARIANCE' });
cell('K6  KN, declared residual: depth-2 nesting',
  'const a = new Map<string, Map<string, Set<number>>>();\nif (a.size === 1) f();\n',
  { PUB: 'OTHER-BOUND/INVARIANCE', G: 'OTHER-BOUND/INVARIANCE', N: 'OTHER-BOUND/INVARIANCE' });
cell('K7  nested generic Map EXPRESSION receiver, parenthesised',
  'if ((new Map<string, Set<number>>(xs)).size === 1) f();\n',
  { PUB: 'CALL/INVARIANCE', G: 'CALL/INVARIANCE', N: 'MAP-EXPR/INVARIANCE' });
cell('K8  direction untouched: nested generic bound Map compared for CHANGE',
  'const a = new Map<string, Set<number>>();\nif (a.size > 0) f();\n',
  { PUB: 'OTHER-BOUND/CHANGE', G: 'OTHER-BOUND/CHANGE', N: 'MAP-BOUND/CHANGE' });

// ─── predictions ────────────────────────────────────────────────────────────────────────────────

const PRED = [];
const pred = (id, claim, ok, got) => PRED.push({ id, claim, ok, got });
const within = (v, lo, hi) => v >= lo && v <= hi;

pred('P1', "unit-599's own nested key reproduces >= 10 (expected exactly 10)",
  p1Hits.length >= 10, `${p1Hits.length} matches (count-granular by necessity: unit-599 published a scalar)`);
pred('P2', 'balanced class, Map side, in [8, 30]', within(mapClass.length, 8, 30), `${mapClass.length}`);
pred('P3', 'the two keys are not the same selector: balanced\\regex >= 1',
  balancedNotRegex.length >= 1, `balanced\\regex=${balancedNotRegex.length} regex\\balanced=${regexNotBalanced.length}`);
const mapMech = mechTally.Map;
const mapMechSum = (mapMech.NESTED || 0) + (mapMech.FNTYPE || 0) + (mapMech.OTHER || 0);
pred('P4', 'mechanism partition sums to P2 and NESTED >= 8',
  mapMechSum === mapClass.length && (mapMech.NESTED || 0) >= 8,
  `NESTED ${mapMech.NESTED || 0} · FNTYPE ${mapMech.FNTYPE || 0} · OTHER ${mapMech.OTHER || 0} · sum ${mapMechSum} vs class ${mapClass.length}`);
pred('P5', 'balanced class, Set side, in [0, 25]', within(setClass.length, 0, 25), `${setClass.length}`);
pred('P6', 'class members that are a declaration RHS with a `.size` read in the same file, in [0, 4]',
  within(boundWithSizeRead.length, 0, 4), `${boundWithSizeRead.length}`);
pred('P7', 'of those, compared against a numeric literal: exactly 0',
  boundWithLiteralCmp.length === 0, `${boundWithLiteralCmp.length}`);
pred('P8', 'driven price G -> N: exactly 0, and equal to P7',
  G_TO_N.length === 0 && G_TO_N.length === boundWithLiteralCmp.length,
  `G->N movers ${G_TO_N.length} · P7 ${boundWithLiteralCmp.length}`);
pred('P9', 'N superset of G: no row leaves a keyed class going G -> N',
  lostKeyed.length === 0, lostKeyed.length === 0 ? 'none' : JSON.stringify(lostKeyed));
pred('P10', "arm G reproduces unit-599's SM at identity-of-substitution: MAP-BOUND >= 13 and SET-BOUND >= 13",
  (CLS.G['MAP-BOUND'] || 0) >= 13 && (CLS.G['SET-BOUND'] || 0) >= 13,
  `MAP-BOUND ${CLS.G['MAP-BOUND'] || 0} · SET-BOUND ${CLS.G['SET-BOUND'] || 0}`);
pred('P11', 'corpus >= 1024 files', CORPUS.length >= 1024, `${CORPUS.length}`);

// ─── report ─────────────────────────────────────────────────────────────────────────────────────

const pad = (s, n) => String(s).padEnd(n, ' ');
console.log('═══ unit-601nestedtypeargs — run ═══');
console.log(`sha ${SHA}  clock ${CLOCK}`);
console.log(`corpus ${CORPUS.length} files · ${corpusChars} stripped chars · population ${RUN.PUB.sites.length} sites`);
console.log(`locators — G Set ${SET_GENERIC_SRC}`);
console.log(`           G Map ${MAP_GENERIC_SRC}`);
console.log(`           N Set ${SET_NESTED_SRC}`);
console.log(`           N Map ${MAP_NESTED_SRC}`);

console.log('\n─── KP/KN cells ───');
for (const c of CELLS) {
  console.log(`  ${c.ok ? 'PASS' : 'FAIL'}  ${c.name}`);
  for (const k of ['PUB', 'G', 'N']) {
    console.log(`          ${pad(k, 4)} want ${pad(c.want[k], 26)} got ${c.got[k]}`);
  }
}
const cellsPass = CELLS.filter((c) => c.ok).length;

console.log('\n─── controls ───');
for (const c of CTL) console.log(`  ${c.ok ? 'PASS' : 'FAIL'}  ${pad(c.name, 62)} ${c.got}`);
const ctlPass = CTL.filter((c) => c.ok).length;

console.log('\n─── class tallies by arm ───');
console.log(`  ${pad('class', 20)}${['PUB', 'G', 'N'].map((k) => pad(k, 8)).join('')}`);
for (const k of CLASSES) {
  console.log(`  ${pad(k, 20)}${['PUB', 'G', 'N'].map((a) => pad(CLS[a][k] || 0, 8)).join('')}`);
}

console.log('\n─── the class, by kind and mechanism ───');
for (const kind of ['Map', 'Set']) {
  const t = mechTally[kind];
  console.log(`  ${kind}:  NESTED ${t.NESTED || 0} · FNTYPE ${t.FNTYPE || 0} · OTHER ${t.OTHER || 0}` +
    `   (REACHED-BY-G ${t['REACHED-BY-G'] || 0} · NO-TYPE-ARGS ${t['NO-TYPE-ARGS'] || 0})`);
}
console.log(`  unbalanced / aborted spans: ${unbalanced}`);
console.log(`  class members whose name could not be read off the construction's own line: ${nameNull.length} of ${classMembers.length}`);
console.log(`  class members that are a decl RHS with any \`.size\` read in-file: ${boundWithSizeRead.length}`);
console.log(`  of those, compared against a numeric literal (can enter the population): ${boundWithLiteralCmp.length}`);
console.log(`  unit-599's own key: ${p1Hits.length} matches · balanced\\regex ${balancedNotRegex.length} · regex\\balanced ${regexNotBalanced.length}`);

console.log('\n─── every class member, whole ───');
for (const c of classMembers) {
  console.log(`  ${c.kind} ${c.mech}  ${c.path}:${c.line}  name=${c.name}  sizeReads=${c.sizeReads}  litCmps=${JSON.stringify(c.litCmps)}`);
  console.log(`      ta=${JSON.stringify(c.ta)}`);
}
console.log('\n  balanced \\ regex (members unit-599\'s key cannot see):');
for (const c of balancedNotRegex) console.log(`      ${c.mech}  ${c.path}:${c.line}  ta=${JSON.stringify(c.ta)}`);
console.log('  regex \\ balanced (matches with no balanced-class member at that offset):');
for (const k of regexNotBalanced) console.log(`      ${k}`);

console.log('\n─── movement ───');
console.log(`  PUB -> G : ${PUB_TO_G.length} movers`);
for (const m of PUB_TO_G) console.log(`      ${m.path}:${m.line}  ${m.from} -> ${m.to}  receiver=${JSON.stringify(m.receiver)}`);
console.log(`  G -> N   : ${G_TO_N.length} movers`);
for (const m of G_TO_N) console.log(`      ${m.path}:${m.line}  ${m.from} -> ${m.to}  receiver=${JSON.stringify(m.receiver)}`);
console.log(`  G -> C3  : ${G_TO_C3.length} movers (no-op cripple)`);
console.log(`  G -> C3b : ${G_TO_C3B.length} movers (destruction cripple)`);

console.log('\n─── predictions ───');
for (const p of PRED) console.log(`  ${p.ok ? 'LANDED ' : 'REFUTED'}  ${pad(p.id, 5)} ${pad(p.claim, 78)} ${p.got}`);
const predPass = PRED.filter((p) => p.ok).length;

console.log('\n─── what ran ───');
console.log(`  spawns ${SPAWNS} · node children ${NODE_SPAWNS} · mutating git 0`);
console.log(`\nCELLS ${cellsPass}/${CELLS.length} · CONTROLS ${ctlPass}/${CTL.length} · PREDICTIONS ${predPass}/${PRED.length}`);

writeFileSync(`${ROOT}${HERE}/captures/run.json`, `${JSON.stringify({
  sha: SHA, clock: CLOCK, corpus: CORPUS.length, population: RUN.PUB.sites.length,
  locators: { G: { set: SET_GENERIC_SRC, map: MAP_GENERIC_SRC }, N: { set: SET_NESTED_SRC, map: MAP_NESTED_SRC } },
  cells: CELLS, controls: CTL, predictions: PRED,
  classTallies: CLS, mechTally, unbalanced,
  p1Hits: p1Hits.length, balancedNotRegex, regexNotBalanced,
  classMembers, nameNull: nameNull.length,
  boundWithSizeRead: boundWithSizeRead.length, boundWithLiteralCmp,
  movers: { PUB_TO_G, G_TO_N, G_TO_C3: G_TO_C3.length, G_TO_C3B: G_TO_C3B.length },
  pins, spawns: SPAWNS, nodeSpawns: NODE_SPAWNS,
}, null, 2)}\n`);
