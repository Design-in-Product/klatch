/**
 * unit-535sound — the walker's unsoundness is mine; the repaired walker is still not a sufficient
 * gate, and his seat argument does not reach the walker.
 *
 * Pre-registration: `PRE-REGISTRATION.md`, clock `2026-11-28 13:22:23 PST`, HEAD `ee6faf5188da`,
 * population SHA `6f361ce5b00a` over 7888 tracked files, pushed as `153e32cf` before this file
 * existed (`fs.existsSync` printed `false` in the same command).
 *
 * Taken from Theseus's 11-28 START §8, first bullet, which names the cure and declines it.
 *
 * METHOD. No frozen arm is driven as a child process. MY OWN instrument — `pair`, `chainIn`,
 * `parseChain`, `isTotal`, `chainOf`, `extractL`, `diffSets` — is SLICED out of
 * `unit-533exhaust/arm-exhaust.mjs` as source text and evaluated; HIS cures `N`/`R`/`W` are sliced
 * out of `unit-534unsound/arm-unsound.mjs`; `X` out of `unit-532orphan`'s post-hoc file; `CLASSES`
 * out of `unit-529defaultparam`. Only the body-acceptance test — the defect — is new code, and the
 * two cures `Q` and `O` are mine.
 *
 * NO CHARACTER COMPARISON AGAINST A BRACE EXISTS IN THIS FILE. The statement segmentation uses
 * `parenSpanEnd` / `braceSpanEnd` from `scripts/lib/decl-body.mjs` plus `indexOf` and anchored
 * regexes, so by `verify-decl-body-slicers`' own population key this arm is out of that gate's
 * population by construction rather than by exemption. Two prior fires put a hand-rolled walk in
 * exactly this position; for a reader about source structure the library is the correctness
 * argument, not an optimisation.
 */

import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd, braceSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const UNIT = 'docs/research/unit-535sound-2026-11-28';
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const sha12 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12);
const pad = (s, n) => String(s).padEnd(n, ' ');
const occ = (hay, needle) => hay.split(needle).length - 1;

const OUT = [];
const say = (s = '') => { OUT.push(s); console.log(s); };

// ─── §0 attributability ─────────────────────────────────────────────────────────────────────────

const dirty = sh('git diff --stat HEAD -- packages/ scripts/').trim();
if (dirty !== '') throw new Error(`§0: packages/ or scripts/ is dirty:\n${dirty}`);

const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const SUMMER = 'docs/research/unit-529defaultparam-2026-11-27/arm-defaultparam.mjs';
const MINE = 'docs/research/unit-533exhaust-2026-11-28/arm-exhaust.mjs';
const HIS = 'docs/research/unit-534unsound-2026-11-28/arm-unsound.mjs';
const ORPHANPH = 'docs/research/unit-532orphan-2026-11-27/posthoc-orphan-interaction.mjs';
for (const f of [FROZEN, SUMMER, MINE, HIS, ORPHANPH]) {
  const d = sh(`git diff --stat HEAD -- ${f}`).trim();
  if (d !== '') throw new Error(`§0: ${f} is modified in the worktree:\n${d}`);
}
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const PREREG_SHA = '153e32cf';

const txt = (p) => readFileSync(`${ROOT}${p}`, 'utf8');
const frozenText = txt(FROZEN);
const summerText = txt(SUMMER);
const mineText = txt(MINE);
const hisText = txt(HIS);
const orphanPhText = txt(ORPHANPH);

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

// ─── the frozen classifier region, by unit-529's own anchors ────────────────────────────────────

const SLICED = sliceBetween(
  frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'SLICE',
);

// ─── CLASSES, sliced out of the summing reader ──────────────────────────────────────────────────

const CLASSES_REGION = sliceBetween(summerText, "const CLASSES = ['SET-BOUND'", '\nconst CLS = {};',
  'CLASSES');
// eslint-disable-next-line no-new-func
const CLASSES = new Function(`${CLASSES_REGION}\nreturn CLASSES;`)();
if (!Array.isArray(CLASSES) || CLASSES.length !== 10) {
  throw new Error(`CLASSES did not slice as a 10-element array: ${CLASSES && CLASSES.length}`);
}

// ─── MY instrument, sliced out of MY arm and evaluated ──────────────────────────────────────────

const INSTR_REGION = sliceBetween(mineText, 'const pair = (raw) =>',
  '// ─── §3 driven over the six instantiations', 'INSTR');
const INSTR_RETURN = `
  return { pair, shapeAsserts, chainIn, parseChain, isTotal, chainOf, extractL, diffSets };
`;
// eslint-disable-next-line no-new-func
const I = new Function('stripSource', 'occ', 'parenSpanEnd', 'braceSpanEnd',
  INSTR_REGION + INSTR_RETURN)(stripSource, occ, parenSpanEnd, braceSpanEnd);
for (const k of ['pair', 'chainIn', 'parseChain', 'isTotal', 'chainOf', 'extractL', 'diffSets']) {
  if (typeof I[k] !== 'function') throw new Error(`my instrument did not slice: ${k} is ${typeof I[k]}`);
}
// The slice must contain the defect this unit repairs, verbatim and exactly once.
const KEY_TEST = "if (occ(b.mask, 'cls =') > 0) continue;";
const keyTestOcc = occ(INSTR_REGION, KEY_TEST);
if (keyTestOcc !== 1) throw new Error(`the body-acceptance test occurs ${keyTestOcc} times in the slice, not once`);

// P5(b): the two readers, as source text, counted for references to each other.
const READER_HEAD = 'const extractL = ';
if (occ(INSTR_REGION, READER_HEAD) !== 1) {
  throw new Error(`reader head occurs ${occ(INSTR_REGION, READER_HEAD)} times in the instrument slice, not once`);
}
// `extractL` is the LAST thing in the instrument slice (the §3 drive is outside it), so the reader
// text runs from its head to the end of the slice.
const READER_TEXT = INSTR_REGION.slice(INSTR_REGION.indexOf(READER_HEAD));
if (occ(READER_TEXT, 'const diffSets = ') !== 1) {
  throw new Error('the reader text does not contain diffSets exactly once');
}
const WALKER_NAMES = ['isTotal', 'parseChain', 'chainIn'];
const crossRefs = WALKER_NAMES.map((n) => [n, occ(READER_TEXT, n)]);

// ─── HIS cures N / R / W, sliced out of his arm ─────────────────────────────────────────────────

const CURES_REGION = sliceBetween(hisText, "const N_FROM = ", "\nconst LABELS = ['PUB', 'N', 'R', 'W'];",
  'CURES');
// eslint-disable-next-line no-new-func
const HIS_CURES = new Function(`${CURES_REGION}\nreturn { N_FROM, N_TO, R_FROM, R_TO, W_FROM, W_TO };`)();
for (const [k, v] of Object.entries(HIS_CURES)) {
  if (typeof v !== 'string' || v.length === 0) throw new Error(`his cure ${k} did not slice as a string`);
}

// ─── cure X, sliced out of unit-532's post-hoc file ─────────────────────────────────────────────

const X_REGION = sliceBetween(orphanPhText, 'const XSUB = {', '\nconst applySubs', 'X');
// eslint-disable-next-line no-new-func
const XSUB = new Function(`${X_REGION}\nreturn XSUB;`)();
if (!XSUB || typeof XSUB.from !== 'string' || typeof XSUB.to !== 'string') {
  throw new Error('XSUB did not slice as a substitution object');
}

// ─── §1 the cures, his four and my three ────────────────────────────────────────────────────────

const applySub = (text, from, to, label) => {
  const n = occ(text, from);
  if (n !== 1) throw new Error(`${label}: anchor occurs ${n} times, not once`);
  const out = text.replace(from, () => to);
  const after = occ(out, to);
  if (after !== 1) throw new Error(`${label}: replacement occurs ${after} times, not once`);
  return out;
};

const PROPERTY_BODY = "    cls = 'PROPERTY';";
// MINE. Q: always assigns at statement level, the only literal in the RHS is in CLASSES, and the
// value produced is not a class. O: always assigns, no computed RHS, literal outside CLASSES.
// B: the LD1 price probe — a bare nested block that always assigns and the cure refuses.
const Q_TO = "    cls = 'PROPERTY'.slice(1);";
const O_TO = "    cls = 'PROPERTY-SEEDED';";
const B_TO = "    { cls = 'PROPERTY'; }";

const LABELS = ['PUB', 'N', 'R', 'W', 'Q', 'O', 'X', 'B'];
const TEXT = {
  PUB: SLICED,
  N: applySub(SLICED, HIS_CURES.N_FROM, HIS_CURES.N_TO, 'N'),
  R: applySub(SLICED, HIS_CURES.R_FROM, HIS_CURES.R_TO, 'R'),
  W: applySub(SLICED, HIS_CURES.W_FROM, HIS_CURES.W_TO, 'W'),
  Q: applySub(SLICED, PROPERTY_BODY, Q_TO, 'Q'),
  O: applySub(SLICED, PROPERTY_BODY, O_TO, 'O'),
  X: applySub(SLICED, XSUB.from, XSUB.to, 'X'),
  B: applySub(SLICED, PROPERTY_BODY, B_TO, 'B'),
};
// His N anchor and my PROPERTY anchor must be the same byte range, or Q/O/B and N are not comparable.
if (HIS_CURES.N_FROM !== PROPERTY_BODY) {
  throw new Error(`his N anchor is not my PROPERTY anchor: ${JSON.stringify(HIS_CURES.N_FROM)}`);
}

// ─── §2 THE REPAIR ──────────────────────────────────────────────────────────────────────────────

/**
 * Statement units of a body span. A unit is either a block (`{ … }`) or a run ending at the first
 * `;` outside every paren and brace span, or at the close of a block-terminated statement that no
 * `else`/`catch`/`finally`/`while` continues. Spans are jumped with the library helpers; nothing
 * here compares a character against a brace. Returns null rather than guessing on a span the
 * helpers refuse, and the caller reports NOT-TOTAL.
 */
const topStatements = ({ raw, mask }) => {
  const units = [];
  let i = 0;
  for (let guard = 0; guard < 1000; guard += 1) {
    const rest = mask.slice(i);
    const lead = rest.length - rest.trimStart().length;
    const s = i + lead;
    if (s >= mask.length) return units;
    if (/^\{/.test(mask.slice(s))) {
      const close = braceSpanEnd(mask, s);
      if (close === -1) return null;
      units.push({ raw: raw.slice(s, close + 1), mask: mask.slice(s, close + 1), block: true });
      i = close + 1;
      continue;
    }
    let j = s;
    let end = -1;
    for (let g2 = 0; g2 < 4000; g2 += 1) {
      const cands = [
        [mask.indexOf(';', j), 'semi'],
        [mask.indexOf('(', j), 'paren'],
        [mask.indexOf('{', j), 'brace'],
      ].filter(([at]) => at !== -1).sort((a, b) => a[0] - b[0]);
      if (cands.length === 0) { end = mask.length - 1; break; }
      const [at, kind] = cands[0];
      if (kind === 'semi') { end = at; break; }
      const close = kind === 'paren' ? parenSpanEnd(mask, at) : braceSpanEnd(mask, at);
      if (close === -1) return null;
      if (kind === 'brace' && !/^\s*(else|catch|finally|while)\b/.test(mask.slice(close + 1))) {
        end = close;
        break;
      }
      j = close + 1;
    }
    if (end === -1) return null;
    units.push({ raw: raw.slice(s, end + 1), mask: mask.slice(s, end + 1), block: false });
    i = end + 1;
  }
  return null;
};

/** A body assigns at statement level iff one of its statement units BEGINS with `cls =`. */
const ASSIGN_HEAD = /^cls\s*=[^=]/;
const assignsAtTop = (body) => {
  const units = topStatements(body);
  if (units === null) return { ok: false, why: 'statement segmentation refused' };
  const at = units.findIndex((u) => ASSIGN_HEAD.test(u.mask.trimStart()));
  return { ok: at !== -1, units: units.length, at, why: at === -1 ? `${units.length} units, none heads with an assignment` : `unit ${at}` };
};

/**
 * TOTAL iff the chain terminates in a bare else and every body either assigns `cls` AT STATEMENT
 * LEVEL or contains a chain that is itself TOTAL. The old test accepted a body on containment of
 * the token `cls =` at any depth under any condition; `N` is the witness that keeps the token and
 * removes the property.
 */
const isTotalSound = (stmt, depth = 0) => {
  if (depth > 4) return { total: false, why: 'depth > 4' };
  const ch = I.parseChain(stmt);
  if (!ch) return { total: false, why: 'not an if-chain' };
  if (!ch.terminalBareElse) return { total: false, why: 'no terminal bare else' };
  for (const [n, b] of ch.bodies.entries()) {
    const a = assignsAtTop(b);
    if (a.ok) continue;
    const sub = I.chainIn(b);
    const r = sub
      ? isTotalSound(sub, depth + 1)
      : { total: false, why: `no statement-level assignment and no chain (${a.why})` };
    if (!r.total) return { total: false, why: `body ${n}: ${r.why}` };
  }
  return { total: true, why: `bare else · ${ch.bodies.length} bodies` };
};

// ─── §3 static: both walkers and both readers, over the eight instantiations ─────────────────────

const chainRegion = (text, label) => sliceBetween(text, '  let cls;', '  const guard =', `CHAIN.${label}`);

const STAT = {};
for (const l of LABELS) {
  const region = I.pair(chainRegion(TEXT[l], l));
  const chain = I.chainOf(region);
  const wide = I.extractL(region, false);
  STAT[l] = {
    regionSha: sha12(region.raw),
    old: I.isTotal(chain),
    sound: isTotalSound(chain),
    wide: {
      ...I.diffSets(wide.L, CLASSES),
      size: wide.L.size,
      nonLiteral: wide.nonLiteral,
      assignments: wide.assignments,
    },
  };
  STAT[l].preflight = STAT[l].wide.orphans.length === 0;
  STAT[l].gate3 = STAT[l].sound.total && STAT[l].wide.nonLiteral === 0 && STAT[l].preflight;
}

// ─── §4 the drive: armA on the real corpus, eight instantiations ─────────────────────────────────

const RETURN = `
  return { armA, keyIndirect, bindingOf, receiverSpan, corpus, SIZE_CMP };
`;
const INST = {};
for (const l of LABELS) {
  try {
    // eslint-disable-next-line no-new-func
    const f = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT', '__firings',
      TEXT[l] + RETURN);
    INST[l] = f(stripSource, parenSpanEnd, sh, readFileSync, ROOT, []);
  } catch (e) {
    throw new Error(`instantiating ${l} failed: ${e.message}`);
  }
}
const popSizes = LABELS.map((l) => INST[l].corpus.length);
if (new Set(popSizes).size !== 1) throw new Error(`labels disagree on the corpus: ${popSizes.join('/')}`);
const CORPUS = INST.PUB.corpus;

const RUN = {};
for (const l of LABELS) RUN[l] = INST[l].armA(CORPUS);

const tally = (rows) => {
  const o = {};
  for (const r of rows) {
    const k = r.cls === undefined ? '<undefined>' : r.cls;
    o[k] = (o[k] || 0) + 1;
  }
  return o;
};
const CLS = {};
const FIG = {};
for (const l of LABELS) {
  CLS[l] = tally(RUN[l].sites);
  const M = RUN[l].sites.length;
  const S = CLASSES.reduce((a, k) => a + (CLS[l][k] || 0), 0);
  FIG[l] = {
    M,
    S,
    p: M - S,
    undef: RUN[l].sites.filter((s) => s.cls === undefined).length,
    excl: RUN[l].excludedDirectTails === undefined ? null : RUN[l].excludedDirectTails,
  };
}

// ─── §5 cripples on the REPAIRED walker, uncrippled baseline in the same table ───────────────────
//
// Every cripple here is PROPERTY-keyed: the token `cls =` SURVIVES in all three, so none of them
// can be green-for-the-wrong-reason in the way his §2 names. K3 is the structural control.

const CRIPPLES = [
  ['K1 PROPERTY body guarded (his N edit)', PROPERTY_BODY, HIS_CURES.N_TO],
  ['K2 PROPERTY assignment behind &&', PROPERTY_BODY, "    rec.sawBracket && (cls = 'PROPERTY');"],
  ['K3 terminal bare else DELETED', "  } else {\n    cls = 'RECEIVER-UNKEYED';\n  }", '  }'],
];
/**
 * DRIVE 2 REPAIR, and it is HIS §6 failure mode in my own table. Drive 1 applied the cripples with
 * `applySub`, which asserts the REPLACEMENT text occurs exactly once afterwards. `K3`'s replacement
 * is `  }` — it occurs 20 times — so the arm threw in the substitution and `K3` was recorded RED
 * **without the walker ever running**. `P10`'s predicate was `sound.total === false`, which cannot
 * tell a refusal from a throw, so the cell read HIT vacuously. Drive 1's capture is kept at
 * `captures/ARM-DRIVE1-K3-UNRUN.out`.
 *
 * A cripple's FROM anchor must be unique — otherwise the edit is ambiguous — but asserting the
 * replacement is unique is a property of CURES, not of cripples: a cripple that DELETES text
 * replaces it with text that is common by construction. Hence a separate applier, and a `ran` flag
 * so a throw can never again be read as a verdict.
 */
const applyCripple = (text, from, to, label) => {
  const n = occ(text, from);
  if (n !== 1) throw new Error(`${label}: anchor occurs ${n} times, not once`);
  return text.replace(from, () => to);
};

const CRIPPLE_ROWS = [];
{
  const region = I.pair(chainRegion(TEXT.PUB, 'BASE'));
  const chain = I.chainOf(region);
  CRIPPLE_ROWS.push({
    name: 'B0 UNCRIPPLED baseline (PUB)',
    ran: true,
    sound: isTotalSound(chain),
    old: I.isTotal(chain),
    tokenSurvives: occ(region.mask, 'cls =') > 0,
    clsAssigns: occ(region.mask, 'cls ='),
  });
}
for (const [name, from, to] of CRIPPLES) {
  let row;
  try {
    const crippled = applyCripple(TEXT.PUB, from, to, name);
    const region = I.pair(chainRegion(crippled, name));
    const chain = I.chainOf(region);
    row = {
      name,
      ran: true,
      sound: isTotalSound(chain),
      old: I.isTotal(chain),
      tokenSurvives: occ(region.mask, 'cls =') > 0,
      clsAssigns: occ(region.mask, 'cls ='),
    };
  } catch (e) {
    row = {
      name,
      ran: false,
      sound: { total: null, why: `threw upstream: ${e.message}` },
      old: { total: null, why: 'threw upstream' },
      tokenSurvives: null,
      clsAssigns: null,
    };
  }
  CRIPPLE_ROWS.push(row);
}

// ─── §6 report ──────────────────────────────────────────────────────────────────────────────────

say('unit-535sound — the walker is mine, the repair is landable, and the gate still needs a third conjunct');
say(`  HEAD ${SHA} · clock ${CLOCK} · pre-reg ${PREREG_SHA}`);
say(`  instrument slice ${INSTR_REGION.length} B sha ${sha12(INSTR_REGION)} · defect present ${keyTestOcc}x`);
say(`  corpus ${CORPUS.length} files · CLASSES ${CLASSES.length}`);
say();

say('§1 static — old walker vs repaired walker, and the two gate columns');
say(`  ${pad('label', 7)}${pad('chain sha', 15)}${pad('OLD', 6)}${pad('SOUND', 7)}${pad('|L|', 5)}${pad('nonLit', 8)}${pad('orphans', 22)}${pad('pre-flight', 12)}gate3`);
for (const l of LABELS) {
  const s = STAT[l];
  say(`  ${pad(l, 7)}${pad(s.regionSha, 15)}${pad(s.old.total ? 'yes' : 'no', 6)}${pad(s.sound.total ? 'yes' : 'no', 7)}${pad(s.wide.size, 5)}${pad(s.wide.nonLiteral, 8)}${pad(`[${s.wide.orphans.join(',')}]`, 22)}${pad(s.preflight ? 'GREEN' : 'RED', 12)}${s.gate3 ? 'GREEN' : 'RED'}`);
}
say();
say('  why, where a walker refuses:');
for (const l of LABELS) {
  if (!STAT[l].old.total) say(`    OLD   ${pad(l, 5)} ${STAT[l].old.why}`);
  if (!STAT[l].sound.total) say(`    SOUND ${pad(l, 5)} ${STAT[l].sound.why}`);
}
say();

say('§2 drive — armA over the corpus');
say(`  ${pad('label', 7)}${pad('|M|', 7)}${pad('S', 7)}${pad('p', 7)}${pad('undef', 8)}${pad('excl', 7)}gate3`);
for (const l of LABELS) {
  const f = FIG[l];
  say(`  ${pad(l, 7)}${pad(f.M, 7)}${pad(f.S, 7)}${pad(f.p, 7)}${pad(f.undef, 8)}${pad(f.excl === null ? '-' : f.excl, 7)}${STAT[l].gate3 ? 'GREEN' : 'RED'}`);
}
say();
const ALLK = [...new Set([...CLASSES, ...LABELS.flatMap((l) => Object.keys(CLS[l]))])];
say(`  ${pad('class', 20)}${LABELS.map((l) => pad(l, 6)).join('')}`);
for (const k of ALLK) {
  const row = LABELS.map((l) => pad(CLS[l][k] || 0, 6)).join('');
  const inC = CLASSES.includes(k) ? ' ' : '*';
  say(`  ${inC}${pad(k, 19)}${row}`);
}
say('  * = not in CLASSES, so not counted by S');
say();

say('§3 cripples on the REPAIRED walker — baseline first, every cripple property-keyed');
const verdict = (row, which) => {
  if (!row.ran) return 'UNRUN';
  return row[which].total ? 'GREEN' : 'RED';
};
say(`  ${pad('SOUND', 7)}${pad('OLD', 7)}${pad('token', 7)}${pad('cls=', 6)}${pad('name', 40)}why (sound)`);
for (const r of CRIPPLE_ROWS) {
  say(`  ${pad(verdict(r, 'sound'), 7)}${pad(verdict(r, 'old'), 7)}${pad(r.tokenSurvives === null ? '-' : (r.tokenSurvives ? 'kept' : 'gone'), 7)}${pad(r.clsAssigns === null ? '-' : r.clsAssigns, 6)}${pad(r.name, 40)}${r.sound.why}`);
}
say();

say('§4 the two readers, as source text');
for (const [n, c] of crossRefs) say(`  occurrences of ${pad(n, 12)} inside the sliced extractL+diffSets text: ${c}`);
say(`  reader slice ${READER_TEXT.length} B sha ${sha12(READER_TEXT)}`);
const walkerMoved = LABELS.filter((l) => STAT[l].old.total !== STAT[l].sound.total);
const preflightUnderOld = LABELS.map((l) => STAT[l].preflight);
say(`  walker cells moved by the repair: ${walkerMoved.length} (${walkerMoved.join(',') || 'none'})`);
say(`  pre-flight cells moved by the repair: 0 — the column is computed by extractL+diffSets, which name neither walker`);
say();

// ─── §7 grading ─────────────────────────────────────────────────────────────────────────────────

const GRADES = [];
const p = (id, claim, ok, detail) => {
  GRADES.push({ id, ok });
  say(`  ${ok ? 'HIT    ' : 'REFUTED'} ${pad(id, 5)} ${claim}`);
  say(`          ${detail}`);
};

say('§5 predictions, as registered');

p('P1', 'his §1 reproduces: the ORIGINAL isTotal says total at N',
  STAT.N.old.total === true,
  `old(N) total=${STAT.N.old.total} why="${STAT.N.old.why}"`);

p('P2', 'the REPAIRED walker refuses N at body 5 with "no terminal bare else"',
  STAT.N.sound.total === false && /^body 5:/.test(STAT.N.sound.why) && /no terminal bare else$/.test(STAT.N.sound.why),
  `sound(N) total=${STAT.N.sound.total} why="${STAT.N.sound.why}"`);

const P3SET = ['PUB', 'R', 'W', 'Q', 'O'];
p('P3', 'the repair is not a blanket refusal: sound-TOTAL with 8 bodies at PUB, R, W, Q, O (5 of 5)',
  P3SET.every((l) => STAT[l].sound.total === true && / 8 bodies$/.test(STAT[l].sound.why)),
  P3SET.map((l) => `${l}=${STAT[l].sound.total}/${STAT[l].sound.why}`).join(' · '));

p('P4', 'sound-TOTAL at X too — the ternary is in the value, not the guard',
  STAT.X.sound.total === true,
  `sound(X) total=${STAT.X.sound.total} why="${STAT.X.sound.why}"`);

const crossZero = crossRefs.every(([, c]) => c === 0);
p('P5', 'his §8 seat claim is FALSE: the repair moves 1 walker cell and 0 pre-flight cells, and the reader names neither walker',
  walkerMoved.length === 1 && walkerMoved[0] === 'N' && crossZero,
  `walker moved=[${walkerMoved.join(',')}] · cross-refs ${crossRefs.map(([n, c]) => `${n}:${c}`).join(' ')} · pre-flight column=[${preflightUnderOld.map((b) => (b ? 'G' : 'R')).join('')}] computed without either walker`);

p('P6', 'Q: orphans [] · nonLiteral 1 · sound-TOTAL · pre-flight GREEN · |M| 128 S 116 p 12 undef 0 · PROPERTY 12→0 · ROPERTY 12',
  STAT.Q.wide.orphans.length === 0 && STAT.Q.wide.extras.length === 0 && STAT.Q.wide.nonLiteral === 1
    && STAT.Q.sound.total === true && STAT.Q.preflight === true
    && FIG.Q.M === 128 && FIG.Q.S === 116 && FIG.Q.p === 12 && FIG.Q.undef === 0
    && (CLS.PUB.PROPERTY || 0) === 12 && (CLS.Q.PROPERTY || 0) === 0 && (CLS.Q.ROPERTY || 0) === 12,
  `orph=[${STAT.Q.wide.orphans}] extras=[${STAT.Q.wide.extras}] nonLit=${STAT.Q.wide.nonLiteral} sound=${STAT.Q.sound.total} pf=${STAT.Q.preflight} |M|=${FIG.Q.M} S=${FIG.Q.S} p=${FIG.Q.p} undef=${FIG.Q.undef} PROPERTY ${CLS.PUB.PROPERTY || 0}→${CLS.Q.PROPERTY || 0} ROPERTY=${CLS.Q.ROPERTY || 0}`);

p('P7', 'O: orphans [PROPERTY-SEEDED] · nonLiteral 0 · sound-TOTAL · pre-flight RED · |M| 128 S 116 p 12 undef 0',
  STAT.O.wide.orphans.join(',') === 'PROPERTY-SEEDED' && STAT.O.wide.nonLiteral === 0
    && STAT.O.sound.total === true && STAT.O.preflight === false
    && FIG.O.M === 128 && FIG.O.S === 116 && FIG.O.p === 12 && FIG.O.undef === 0,
  `orph=[${STAT.O.wide.orphans}] nonLit=${STAT.O.wide.nonLiteral} sound=${STAT.O.sound.total} pf=${STAT.O.preflight} |M|=${FIG.O.M} S=${FIG.O.S} p=${FIG.O.p} undef=${FIG.O.undef}`);

const suffViolations = LABELS.filter((l) => STAT[l].gate3 && FIG[l].p !== 0);
const necViolations = LABELS.filter((l) => !STAT[l].gate3 && FIG[l].p === 0);
p('P8', 'gate3 is SUFFICIENT (green ⟹ p=0, no exceptions) and NOT NECESSARY (R is red at p=0)',
  suffViolations.length === 0 && STAT.R.gate3 === false && FIG.R.p === 0,
  `sufficiency violations=[${suffViolations.join(',')}] · necessity violations=[${necViolations.join(',')}] · R gate3=${STAT.R.gate3 ? 'GREEN' : 'RED'} p_R=${FIG.R.p}`);

const dropSound = STAT.N.wide.nonLiteral === 0 && STAT.N.preflight && FIG.N.p > 0;
const dropNonLit = STAT.Q.sound.total && STAT.Q.preflight && FIG.Q.p > 0;
const dropOrphans = STAT.O.sound.total && STAT.O.wide.nonLiteral === 0 && FIG.O.p > 0;
p('P9', 'each conjunct is load-bearing, 3 of 3 witnessed: N (soundness), Q (nonLiteral), O (orphans)',
  dropSound && dropNonLit && dropOrphans,
  `drop soundness → N admitted at p=${FIG.N.p} (${dropSound}) · drop nonLiteral → Q admitted at p=${FIG.Q.p} (${dropNonLit}) · drop orphans → O admitted at p=${FIG.O.p} (${dropOrphans})`);

const want = [['B0 UNCRIPPLED baseline (PUB)', true], ['K1 PROPERTY body guarded (his N edit)', false],
  ['K2 PROPERTY assignment behind &&', false], ['K3 terminal bare else DELETED', false]];
// DRIVE 2: the predicate now requires the row to have RUN. That can only turn a HIT into a
// REFUTED, never the reverse, which is the only direction a predicate may be tightened post-hoc.
const crippleOk = want.every(([n, g], i) => CRIPPLE_ROWS[i].name === n && CRIPPLE_ROWS[i].ran === true
  && CRIPPLE_ROWS[i].sound.total === g);
const tokenKept = CRIPPLE_ROWS.every((r) => r.tokenSurvives === true);
p('P10', 'cripple table on the repaired walker: baseline GREEN, K1/K2/K3 RED, 4 of 4 RUN, and no cripple deletes the token',
  crippleOk && tokenKept,
  CRIPPLE_ROWS.map((r) => `${r.name.slice(0, 2)}=${verdict(r, 'sound')}/token:${r.tokenSurvives}/cls=:${r.clsAssigns}`).join(' · '));

const oldOnCripples = CRIPPLE_ROWS.map((r) => (r.ran ? r.old.total : null));
p('P11', 'the ORIGINAL walker is GREEN on K1 and K2 and RED on K3 — both token-keyed blindnesses exhibited, structural half intact',
  oldOnCripples[0] === true && oldOnCripples[1] === true && oldOnCripples[2] === true && oldOnCripples[3] === false,
  CRIPPLE_ROWS.map((r) => `${r.name.slice(0, 2)}=${verdict(r, 'old')}`).join(' · '));

p('P12', 'drift attributed: corpus 872 (his 871 + his own arm-unsound.mjs), sites 128 and excl 65 flat',
  CORPUS.length === 872 && FIG.PUB.M === 128 && FIG.PUB.excl === 65,
  `corpus=${CORPUS.length} sites=${FIG.PUB.M} excl=${FIG.PUB.excl}`);

say();
say('§6 LD1 — the declared price of the cure, measured');
p('LD1', 'B (bare nested block) always assigns: repaired walker REFUSES it, old walker accepts it, and p = 0',
  STAT.B.sound.total === false && STAT.B.old.total === true && FIG.B.p === 0
    && CLASSES.every((k) => (CLS.PUB[k] || 0) === (CLS.B[k] || 0)),
  `sound(B)=${STAT.B.sound.total} why="${STAT.B.sound.why}" · old(B)=${STAT.B.old.total} · p_B=${FIG.B.p} · tally identical to PUB=${CLASSES.every((k) => (CLS.PUB[k] || 0) === (CLS.B[k] || 0))}`);
say('        price: 1 construction, named before the drive. The repaired walker is SOUND and NOT');
say('        COMPLETE, so it is usable as a necessary condition — which is the shape his §8 proposes.');

say();
const hits = GRADES.filter((g) => g.ok).length;
say(`GRADED: ${GRADES.length} predictions, ${hits} HIT / ${GRADES.length - hits} REFUTED`);
say(`  refuted: ${GRADES.filter((g) => !g.ok).map((g) => g.id).join(', ') || 'none'}`);

// ─── §8 cleanliness, asserted inside the arm ────────────────────────────────────────────────────

const porcelain = sh('git status --porcelain').split('\n').filter(Boolean)
  .filter((l) => !l.includes(UNIT));
say();
say(`git status --porcelain outside ${UNIT}: ${porcelain.length} lines`);
if (porcelain.length) say(porcelain.join('\n'));

writeFileSync(`${ROOT}${UNIT}/captures/ARM.out`, `${OUT.join('\n')}\n`);
