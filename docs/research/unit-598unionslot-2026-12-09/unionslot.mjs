/**
 * unit-598unionslot-2026-12-09 — Theseus, 2026-12-09 START fire.
 *
 * Builds the UNION of two slot models this seat already owns and measures what it buys:
 *   - `mutatingTargets`'s eight shape literals (cwd-slot model), SLICED by anchor from the
 *     committed unit-587cwdshape/cwdshape.mjs. Bytes untouched; only the vocabulary constant
 *     (`MUTATING = ['init','clone']`) is substituted in the slice preamble, exactly as unit-596 did.
 *   - `S5-argv-destination`: the AFTER-SUBCOMMAND positional slot, which is NEW code in this unit
 *     and the only non-sliced reader semantics here.
 *
 * The claim under test is ORDERING, not the slot: `git -C BASE clone SRC DEST` writes to
 * `BASE/DEST`, so `-C` names the base and the positional names the target. The union is therefore
 * driven TWICE — S5 first and S5 last — and diffed row by row (C3). See PREREG §3.
 *
 * Subjects are READ, never executed. These files create scratch repositories and clone the live
 * tree; running one is not what resolving its target requires. No committed reader of another unit
 * is edited (PREREG §7).
 *
 * Committed before it runs.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = dirname(fileURLToPath(new URL(import.meta.url)));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const OUT = join(HERE, 'captures');
mkdirSync(OUT, { recursive: true });

const SUBJECT = 'docs/research/unit-587cwdshape-2026-12-07/cwdshape.mjs';
const SITES = 'docs/research/unit-589vocab-2026-12-07/captures/added-subcommand-sites.json';
const U596 = 'docs/research/unit-596initclonetargets-2026-12-08/captures/initclonetargets.json';

const childArgvs = [];
const MUTATING_SUBS = new Set(['add', 'rm', 'commit', 'checkout', 'reset', 'restore', 'clean', 'stash', 'worktree', 'push', 'merge', 'rebase', 'apply', 'mv', 'switch', 'branch', 'tag', 'init', 'clone']);
const git = (args) => {
  childArgvs.push(args);
  return execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 });
};

const die = (code, msg) => {
  writeFileSync(join(OUT, 'refusal.txt'), `REFUSED exit ${code}\n${msg}\n`);
  console.error(`REFUSED exit ${code}: ${msg}`);
  process.exit(code);
};

// ── the slice: every cwd-slot reader span lifted from the committed subject, by anchor ───────────
const subjectSrc = readFileSync(join(REPO, SUBJECT), 'utf8');
const sliceSpan = (anchor, terminator) => {
  const a = subjectSrc.indexOf(anchor);
  if (a < 0) return null;
  const t = subjectSrc.indexOf(terminator, a + anchor.length);
  if (t < 0) return null;
  const text = subjectSrc.slice(a, t + terminator.length);
  return text.trim().length ? text : null;
};

const SPANS = [
  ['bracketSpan', 'const bracketSpan = (s, open, oc, cc) => {', '\n};'],
  ['argvArrays', 'const argvArrays = (code) => {', '\n};'],
  ['quotedElements', 'const quotedElements = (inner) =>', '\n'],
  ['exprs', 'const ROOT_EXPR = [', 'const CLONE_EXPR = [/clone/i];'],
  ['assignmentsOf', 'const assignmentsOf = (code, tok) => {', '\n};'],
  ['chainOf', 'const chainOf = (code, tok) => {', '\n};'],
  ['classifyToken', 'const classifyToken = (code, tok) => {', '\n};'],
  ['conciseBody', 'const conciseBody = (code, parenClose) => {', '\n};'],
  ['wrappersIn', 'const wrappersIn = (code) => {', '\n};'],
  ['splitArgs', 'const splitArgs = (s) => {', '\n};'],
  ['IDENT', 'const IDENT = /^[A-Za-z_$][A-Za-z0-9_$]*$/', ';'],
  ['mutatingTargets', 'function mutatingTargets(code, wrappers) {', '\n}'],
  ['bucketRank', 'const BUCKET_RANK = {', '};'],
];
const sliced = {};
for (const [name, anchor, term] of SPANS) {
  const text = sliceSpan(anchor, term);
  if (!text) die(2, `slice anchor or extraction failed for ${name}`);
  sliced[name] = text;
}

const PREAMBLE =
  `// SLICED VERBATIM from ${SUBJECT} by unit-598's driver. Not hand-typed. Do not edit.\n` +
  `import { declBodies } from '../../../../scripts/lib/decl-body.mjs';\n` +
  `// unit-598 vocabulary substitution (PREREG §2, same as unit-596) — the only non-sliced\n` +
  `// semantics in THIS FILE. S5 lives in the driver, not in the slice.\n` +
  `const MUTATING = ['init', 'clone'];\n` +
  `const READ_ONLY_CONFIG_FLAGS = [];\n\n`;

const sliceText =
  PREAMBLE +
  [
    sliced.bracketSpan, sliced.argvArrays, sliced.quotedElements, sliced.exprs,
    sliced.assignmentsOf, sliced.chainOf, sliced.classifyToken, sliced.conciseBody,
    sliced.wrappersIn, sliced.splitArgs, sliced.IDENT, sliced.mutatingTargets, sliced.bucketRank,
  ].join('\n\n') +
  `\n\nexport { bracketSpan, argvArrays, quotedElements, splitArgs, assignmentsOf, chainOf, classifyToken, conciseBody, wrappersIn, mutatingTargets, BUCKET_RANK, MUTATING, ROOT_EXPR, SEGMENT_APPENDED, TEMP_EXPR, CLONE_EXPR };\n`;

const SLICE_PATH = join(OUT, 'sliced-reader.mjs');
writeFileSync(SLICE_PATH, sliceText);
const R = await import(SLICE_PATH);
for (const n of ['argvArrays', 'quotedElements', 'splitArgs', 'assignmentsOf', 'chainOf', 'classifyToken', 'wrappersIn', 'mutatingTargets']) {
  if (typeof R[n] !== 'function') die(2, `sliced export ${n} is not a function`);
}
if (JSON.stringify(R.MUTATING) !== JSON.stringify(['init', 'clone'])) die(2, 'vocabulary substitution did not take');

// ── S5-argv-destination: NEW code in this unit. PREREG §2. ───────────────────────────────────────
const FLAG = /^-/;
const QUOTED = /^(['"`])(.*)\1$/s;
const IDENT_RE = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
const unquote = (s) => { const m = QUOTED.exec(s.trim()); return m ? m[2] : null; };

/** git flags that CONSUME the following element as an operand. PREREG §2 point 2. */
const OPERAND_FLAGS = new Set([
  '-C', '-c', '--git-dir', '--work-tree', '--namespace', '--exec-path', '--template',
  '--separate-git-dir', '--initial-branch', '-b', '--branch', '-o', '--origin',
  '-u', '--upload-pack', '--reference', '--reference-if-able', '--depth', '--shallow-since',
  '--shallow-exclude', '--config', '-j', '--jobs', '--filter', '--server-option', '--bundle-uri',
  '--object-format', '--ref-format', '--shared', '-s',
]);

/**
 * Positionals AFTER the subcommand element, with flag operands consumed.
 * `consumeOperands=false` is control C2's cripple.
 */
const afterSubcommandPositionals = (parts, consumeOperands = true) => {
  let i = -1;
  for (let k = 0; k < parts.length; k++) {
    const v = unquote(parts[k]);
    if (v !== null && R.MUTATING.includes(v)) { i = k; break; }
  }
  if (i < 0) return { subIndex: -1, positionals: [], consumedOperands: [] };
  const positionals = [];
  const consumedOperands = [];
  for (let k = i + 1; k < parts.length; k++) {
    const raw = parts[k].trim();
    if (!raw.length) continue;
    const v = unquote(raw);
    if (v !== null && FLAG.test(v)) {
      if (consumeOperands && OPERAND_FLAGS.has(v) && k + 1 < parts.length) { consumedOperands.push(parts[k + 1].trim()); k++; }
      continue;
    }
    if (v === null && FLAG.test(raw)) continue; // an unquoted token that reads as a flag
    positionals.push(raw);
  }
  return { subIndex: i, positionals, consumedOperands };
};

/** The S5 slot for one argv: destination for `clone` (last), directory for `init` (first). */
const s5Slot = (inner, subs, consumeOperands = true) => {
  const parts = R.splitArgs(inner);
  const { subIndex, positionals, consumedOperands } = afterSubcommandPositionals(parts, consumeOperands);
  if (subIndex < 0 || !positionals.length) return null;
  if (subs.includes('clone')) {
    if (positionals.length === 1) {
      return { shape: 'S5-argv-destination', target: null, note: 'clone with one positional: destination derived from source basename', positionals, consumedOperands };
    }
    return { shape: 'S5-argv-destination', target: positionals[positionals.length - 1], positionals, consumedOperands };
  }
  return { shape: 'S5-argv-directory', target: positionals[0], positionals, consumedOperands };
};

// ── classification, identical in form to unit-596's (declared there, declared again) ─────────────
const classifyExpr = (code, expr, reader) => {
  if (expr === null || expr === undefined || !String(expr).trim().length) return { bucket: 'unresolved-no-target', chain: [] };
  const e = String(expr).trim();
  if (IDENT_RE.test(e)) {
    const c = reader.classifyToken(code, e);
    return { bucket: c.bucket, chain: c.chain.map((x) => `${x.token} = ${x.expr}`).slice(0, 6) };
  }
  if (R.CLONE_EXPR.some((r) => r.test(e))) return { bucket: 'clone', chain: [`literal: ${e}`] };
  if (R.TEMP_EXPR.some((r) => r.test(e))) return { bucket: 'scratch-temp', chain: [`literal: ${e}`] };
  const rootish = R.ROOT_EXPR.some((r) => r.test(e));
  if (rootish && R.SEGMENT_APPENDED.some((r) => r.test(e))) return { bucket: 'sandbox-under-root', chain: [`literal: ${e}`] };
  if (rootish) return { bucket: 'repo-root', chain: [`literal: ${e}`] };
  return { bucket: 'unresolved-opaque-expr', chain: [`literal: ${e}`] };
};

/**
 * The union reader. `s5First` is the ORDERING under test (PREREG §3).
 * Rows are keyed on (file, argv start offset) — never on argv TEXT, which is the P8 defect.
 */
const unionRows = (file, code, reader, { s5First, s5 = s5Slot } = {}) => {
  const { list: wrappers } = reader.wrappersIn(code);
  const base = reader.mutatingTargets(code, wrappers);
  // `mutatingTargets` walks `argvArrays` in order, so position aligns — but its loop ALSO
  // `continue`s on argvs with no git context (cwdshape.mjs:360). So the offsets are recovered with
  // TWO candidate filters and the one that AGREES on length is used; disagreement by both is a
  // refusal before any figure. The length agreement IS the control on this recovery, which is the
  // only place this unit needs an argv predicate it did not slice. Declared in RESULTS §7.
  const all = reader.argvArrays(code);
  const hasSub = (a) => reader.quotedElements(a.inner).some((e) => reader.MUTATING.includes(e));
  const wide = all.filter(hasSub);
  const narrow = wide.filter((a) => /\bgit\b/.test(a.before));
  const argvs = base.length === wide.length ? wide : base.length === narrow.length ? narrow : null;
  const filterUsed = argvs === wide ? 'wide' : argvs === narrow ? 'narrow' : 'none';
  if (!argvs) return { mismatch: { file, base: base.length, wide: wide.length, narrow: narrow.length }, rows: [], filterUsed };
  const rows = base.map((b, idx) => {
    const a = argvs[idx];
    const s5row = s5(a.inner, b.subs);
    const baseResolved = b.target !== null && String(b.target).trim().length > 0;
    let slot; let target; let via;
    if (s5First && s5row && s5row.target) { slot = s5row.shape; target = s5row.target; via = 'S5'; }
    else if (baseResolved) { slot = b.shape; target = String(b.target).trim(); via = 'base'; }
    else if (s5row && s5row.target) { slot = s5row.shape; target = s5row.target; via = 'S5'; }
    else { slot = b.shape; target = b.target === null ? null : String(b.target).trim(); via = 'none'; }
    const cls = classifyExpr(code, target, reader);
    return {
      file, at: a.start, subs: b.subs,
      baseSlot: b.shape, baseTarget: b.target === null ? null : String(b.target).trim(),
      s5Shape: s5row ? s5row.shape : null, s5Target: s5row ? s5row.target : null,
      s5Positionals: s5row ? s5row.positionals : [], s5Consumed: s5row ? s5row.consumedOperands : [],
      slot, target, via, bucket: cls.bucket, chain: cls.chain,
      argv: a.inner.trim().slice(0, 140),
    };
  });
  return { mismatch: null, rows, filterUsed };
};

// ── KNOWN POSITIVES FIRST — any failure is a refusal, before any population figure ───────────────
// KP1 and KP2 are RE-DRAWN from the population file, not hand-typed. PREREG §4.
const drawLines = (relPath, from, to) => {
  const all = readFileSync(join(REPO, relPath), 'utf8').split('\n');
  return all.slice(from - 1, to).join('\n');
};
const KP1_SRC = drawLines('docs/research/unit-464bucket-2026-11-01/grade-his-armreach-gate.mjs', 100, 112);
const KP2_SRC = drawLines('docs/research/unit-510quotepathskip-2026-11-23/arm-quotepathskip.mjs', 108, 120);
const KP3_SRC = `
const BASE = mkdtempSync(join(tmpdir(), 'base-'));
const SRC = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const DEST = 'nested';
execFileSync('git', ['-C', BASE, 'clone', SRC, DEST]);
`;

const kpRows = (src, s5First) => unionRows('<kp>', stripSource(src, false), R, { s5First }).rows;

const kp = {};
{
  const r1 = kpRows(KP1_SRC, true).filter((r) => r.subs.includes('clone'));
  kp.KP1 = { drawnFrom: 'unit-464bucket-2026-11-01/grade-his-armreach-gate.mjs:100-112', want: { slot: 'S5-argv-destination', target: 'CLONE' }, got: r1.map((r) => ({ slot: r.slot, target: r.target, via: r.via })), pass: r1.some((r) => r.slot === 'S5-argv-destination' && r.target === 'CLONE') };
  if (!kp.KP1.pass) die(3, `KP1 did not fire: ${JSON.stringify(kp.KP1.got)}`);

  const r2 = kpRows(KP2_SRC, true).filter((r) => r.subs.includes('init'));
  kp.KP2 = { drawnFrom: 'unit-510quotepathskip-2026-11-23/arm-quotepathskip.mjs:108-120', want: { s5Target: null, slot: 'S3-dash-C', target: 'SYN' }, got: r2.map((r) => ({ slot: r.slot, target: r.target, s5Target: r.s5Target, via: r.via })), pass: r2.some((r) => r.s5Target === null && r.slot === 'S3-dash-C' && r.target === 'SYN') };
  if (!kp.KP2.pass) die(3, `KP2 did not fire: ${JSON.stringify(kp.KP2.got)}`);

  const top = kpRows(KP3_SRC, true).filter((r) => r.subs.includes('clone'));
  const bot = kpRows(KP3_SRC, false).filter((r) => r.subs.includes('clone'));
  kp.KP3 = {
    planted: true,
    declared: 'bucket-and-ordering only, never coverage — P6 registers the population at 0 for this shape',
    want: { top: { slot: 'S5-argv-destination', target: 'DEST' }, bottom: { slot: 'S3-dash-C', target: 'BASE' } },
    gotTop: top.map((r) => ({ slot: r.slot, target: r.target, via: r.via })),
    gotBottom: bot.map((r) => ({ slot: r.slot, target: r.target, via: r.via })),
    pass: top.some((r) => r.slot === 'S5-argv-destination' && r.target === 'DEST') && bot.some((r) => r.slot === 'S3-dash-C' && r.target === 'BASE'),
  };
  if (!kp.KP3.pass) die(3, `KP3 did not fire: top ${JSON.stringify(kp.KP3.gotTop)} bottom ${JSON.stringify(kp.KP3.gotBottom)}`);
}

// ── population, re-read from unit-589's committed capture ────────────────────────────────────────
const allSites = JSON.parse(readFileSync(join(REPO, SITES), 'utf8'));
const pop = allSites.filter((s) => s.sub === 'init' || s.sub === 'clone');
const popFiles = [...new Set(pop.map((s) => s.file))].sort();
if (!popFiles.length) die(2, 'population filter yielded 0 files');
const capInit = pop.filter((s) => s.sub === 'init').length;
const capClone = pop.filter((s) => s.sub === 'clone').length;

const srcOf = {};
for (const f of popFiles) srcOf[f] = stripSource(readFileSync(join(REPO, f), 'utf8'), false);

const drive = (opts) => {
  const rows = []; const mismatches = []; const filters = {};
  for (const f of popFiles) {
    const res = unionRows(f, srcOf[f], opts.reader || R, opts);
    if (res.mismatch) mismatches.push(res.mismatch);
    filters[res.filterUsed] = (filters[res.filterUsed] || 0) + 1;
    rows.push(...res.rows);
  }
  return { rows, mismatches, filters };
};

const TOP = drive({ s5First: true });
const BOT = drive({ s5First: false });
if (TOP.mismatches.length) die(2, `base/argv pairing mismatch, refusing before any figure: ${JSON.stringify(TOP.mismatches)}`);

// C1: cripple S5 to return no positional at all → the union must collapse onto the baseline.
const s5Crippled = () => null;
const C1 = drive({ s5First: true, s5: s5Crippled });
// C2: cripple the flag-operand consumption inside S5 (the precision control).
const s5NoConsume = (inner, subs) => s5Slot(inner, subs, false);
const C2 = drive({ s5First: true, s5: s5NoConsume });

const isInit = (r) => r.subs.includes('init');
const isClone = (r) => r.subs.includes('clone');
const resolved = (set) => set.filter((r) => r.target !== null && String(r.target).length > 0);
const bySlot = (set) => set.reduce((a, r) => ((a[r.slot] = (a[r.slot] || 0) + 1), a), {});
const byBucket = (set) => set.reduce((a, r) => ((a[r.bucket] = (a[r.bucket] || 0) + 1), a), {});
const key = (r) => `${r.file}@${r.at}`;

// P2: the baseline, read off the SAME rows' base fields (no second reader needed).
const baseResolvedRows = TOP.rows.filter((r) => r.baseTarget !== null && String(r.baseTarget).length > 0);
const cloneBaseResolved = TOP.rows.filter(isClone).filter((r) => r.baseTarget !== null && String(r.baseTarget).length > 0);
const cloneBaseShapes = [...new Set(TOP.rows.filter(isClone).map((r) => r.baseSlot))];

// P3/P4: what S5 itself resolves
const s5ResolvedClone = TOP.rows.filter(isClone).filter((r) => r.s5Target !== null);
const s5ResolvedInit = TOP.rows.filter(isInit).filter((r) => r.s5Target !== null);
const s5DestCorrect = s5ResolvedClone.filter((r) => r.s5Target === r.s5Positionals[r.s5Positionals.length - 1]);

// P5: disjointness and union coverage
const baseSet = new Set(baseResolvedRows.map(key));
const s5Set = new Set(TOP.rows.filter((r) => r.s5Target !== null).map(key));
const intersection = [...s5Set].filter((k) => baseSet.has(k));
const unionResolved = resolved(TOP.rows);
const residual = TOP.rows.filter((r) => r.target === null || !String(r.target).length);

// P6/C3: the ordering foil
const topByKey = new Map(TOP.rows.map((r) => [key(r), r]));
const disagree = BOT.rows.filter((r) => {
  const t = topByKey.get(key(r));
  return !t || t.slot !== r.slot || String(t.target) !== String(r.target);
}).map((r) => ({ at: key(r), bottom: { slot: r.slot, target: r.target }, top: (() => { const t = topByKey.get(key(r)); return t ? { slot: t.slot, target: t.target } : null; })() }));

// P7: KP2's shape across the population — a pre-subcommand -C operand and no after-sub positional
const kp2Shape = TOP.rows.filter((r) => r.baseSlot === 'S3-dash-C' && r.s5Target === null);

// P8: unit-596's cloneSplit file attribution, recomputed both ways
const u596 = JSON.parse(readFileSync(join(REPO, U596), 'utf8'));
const byTextFiles = [...new Set(u596.cloneSplit.map((c) => c.file))].sort();
const byOffsetFiles = [...new Set(TOP.rows.filter(isClone).map((r) => r.file))].sort();

// C1: byte-identity of all rows against the baseline
const c1ByKey = new Map(C1.rows.map((r) => [key(r), r]));
const c1Identical = TOP.rows.every((r) => {
  const c = c1ByKey.get(key(r));
  return c && c.slot === r.baseSlot && String(c.target) === String(r.baseTarget);
});
const c1CloneResolved = C1.rows.filter(isClone).filter((r) => r.target !== null && String(r.target).length > 0).length;

// C2: init rows that gain a SPURIOUS S5 destination once operand consumption is off
const c2ByKey = new Map(C2.rows.map((r) => [key(r), r]));
const c2SpuriousInit = TOP.rows.filter(isInit).filter((r) => {
  const c = c2ByKey.get(key(r));
  return r.s5Target === null && c && c.s5Target !== null;
}).map((r) => ({ at: key(r), gained: c2ByKey.get(key(r)).s5Target, argv: r.argv }));

const preds = [
  { id: 'P1', claim: 'population re-read from unit-589 capture', expected: '20 sites / 20 files (init 16, clone 4)', measured: `${pop.length} sites / ${popFiles.length} files (init ${capInit}, clone ${capClone})`, hit: pop.length === 20 && popFiles.length === 20 && capInit === 16 && capClone === 4 },
  { id: 'P2', claim: 'baseline: clone rows with a non-null target under mutatingTargets alone, all unresolved-no-shape', expected: '0 of 4, shapes [unresolved-no-shape]', measured: `${cloneBaseResolved.length} of ${TOP.rows.filter(isClone).length}, shapes ${JSON.stringify(cloneBaseShapes)}`, hit: cloneBaseResolved.length === 0 && cloneBaseShapes.length === 1 && cloneBaseShapes[0] === 'unresolved-no-shape' },
  { id: 'P3', claim: 'clone rows resolved by S5, each target the LAST after-subcommand positional', expected: '4 of 4, all last-positional', measured: `${s5ResolvedClone.length} of ${TOP.rows.filter(isClone).length}, last-positional ${s5DestCorrect.length}`, hit: s5ResolvedClone.length === 4 && s5DestCorrect.length === s5ResolvedClone.length },
  { id: 'P4', claim: 'init rows resolved by S5 (structural key, not unit-595 containment key)', expected: `0 of ${capInit}`, measured: `${s5ResolvedInit.length} of ${TOP.rows.filter(isInit).length}`, hit: s5ResolvedInit.length === 0 },
  { id: 'P5', claim: 'union coverage and disjointness: base / S5 / union / intersection / residual', expected: '14 / 4 / 18 / 0 / 2', measured: `${baseResolvedRows.length} / ${s5Set.size} / ${unionResolved.length} / ${intersection.length} / ${residual.length}`, hit: baseResolvedRows.length === 14 && s5Set.size === 4 && unionResolved.length === 18 && intersection.length === 0 && residual.length === 2 },
  { id: 'P6', claim: 'rows where the S5-first and S5-last unions disagree (latent here, see PREREG §3)', expected: `0 of ${TOP.rows.length}`, measured: `${disagree.length} of ${BOT.rows.length}`, hit: disagree.length === 0 },
  { id: 'P7', claim: "KP2's shape across the population: base slot S3-dash-C with no after-subcommand positional", expected: '3', measured: kp2Shape.length, hit: kp2Shape.length === 3 },
  { id: 'P8', claim: "unit-596 cloneSplit file attribution: distinct files by argv TEXT vs by (file, offset)", expected: '2 vs 4', measured: `${byTextFiles.length} vs ${byOffsetFiles.length}`, hit: byTextFiles.length === 2 && byOffsetFiles.length === 4 },
  { id: 'C1', claim: 'S5 crippled to no-positional => union collapses byte-identically onto the baseline, clone resolved 4 -> 0', expected: 'identical true, clone resolved 0', measured: `identical ${c1Identical}, clone resolved ${s5ResolvedClone.length} -> ${c1CloneResolved}`, hit: c1Identical === true && c1CloneResolved === 0 },
  { id: 'C2', claim: 'operand consumption crippled => init rows gaining a SPURIOUS S5 destination', expected: '>= 3', measured: c2SpuriousInit.length, hit: c2SpuriousInit.length >= 3 },
  { id: 'C3', claim: 'ordering foil drives both orders and reports the disagreement set (grades P6 and KP3)', expected: 'both orders driven, set reported', measured: `top ${TOP.rows.length} rows, bottom ${BOT.rows.length} rows, disagreement ${disagree.length}`, hit: TOP.rows.length > 0 && BOT.rows.length === TOP.rows.length },
];

// ── tail ─────────────────────────────────────────────────────────────────────────────────────────
const packagesDiff = git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();
const mutatingArgvs = childArgvs.filter((a) => a.some((x) => MUTATING_SUBS.has(x)));

const out = {
  unit: 'unit-598unionslot-2026-12-09', seat: 'Theseus', ranAt: new Date().toISOString(),
  subjectSliced: SUBJECT, populationSource: SITES, u596Capture: U596,
  capture: { sites: pop.length, files: popFiles.length, init: capInit, clone: capClone },
  argvFilterAgreement: { top: TOP.filters, bottom: BOT.filters },
  kp,
  rowsTop: TOP.rows, rowsBottom: BOT.rows,
  slotsTop: bySlot(TOP.rows), slotsBottom: bySlot(BOT.rows),
  bucketsTop: byBucket(TOP.rows), bucketsBottom: byBucket(BOT.rows),
  viaTop: TOP.rows.reduce((a, r) => ((a[r.via] = (a[r.via] || 0) + 1), a), {}),
  baseResolved: baseResolvedRows.length, s5Resolved: s5Set.size, unionResolved: unionResolved.length,
  intersection, residual: residual.map((r) => ({ at: key(r), slot: r.slot, argv: r.argv })),
  disagree, kp2Shape: kp2Shape.map((r) => ({ at: key(r), target: r.target, argv: r.argv })),
  p8: { byArgvText: byTextFiles, byFileOffset: byOffsetFiles },
  c1Identical, c1CloneResolved, c2SpuriousInit,
  cloneRows: TOP.rows.filter(isClone).map((r) => ({ at: key(r), baseSlot: r.baseSlot, s5Target: r.s5Target, slot: r.slot, target: r.target, bucket: r.bucket, positionals: r.s5Positionals, argv: r.argv })),
  predictions: preds, hits: preds.filter((p) => p.hit).length, total: preds.length,
  packagesDiff, packagesDiffEmpty: packagesDiff === '', childArgvs, mutatingArgvs,
};
if (mutatingArgvs.length) die(4, `a mutating git subcommand was executed: ${JSON.stringify(mutatingArgvs)}`);
writeFileSync(join(OUT, 'unionslot.json'), `${JSON.stringify(out, null, 2)}\n`);

const lines = [];
const say = (s) => { lines.push(s); console.log(s); };
say(`capture        ${pop.length} sites / ${popFiles.length} files (init ${capInit}, clone ${capClone})`);
say(`rows TOP       ${TOP.rows.length} · BOTTOM ${BOT.rows.length}`);
say(`argv filter    ${JSON.stringify(TOP.filters)} (length agreement is the control on offset recovery)`);
say(`slots TOP      ${JSON.stringify(out.slotsTop)}`);
say(`slots BOTTOM   ${JSON.stringify(out.slotsBottom)}`);
say(`via TOP        ${JSON.stringify(out.viaTop)}`);
say(`buckets TOP    ${JSON.stringify(out.bucketsTop)}`);
say(`coverage       base ${out.baseResolved} · S5 ${out.s5Resolved} · union ${out.unionResolved} · intersection ${intersection.length} · residual ${residual.length}`);
say(`disagreement   ${disagree.length}`);
say(`KP2 shape pop  ${kp2Shape.length}`);
say(`P8 attribution by-text ${byTextFiles.length} · by-offset ${byOffsetFiles.length}`);
say(`C2 spurious    ${c2SpuriousInit.length}`);
for (const p of preds) say(`${p.hit ? 'HIT ' : 'MISS'} ${p.id}  expected ${p.expected}  measured ${p.measured}`);
say(`SUMMARY ${out.hits} of ${out.total} HIT; KP1-KP3 all fired; mutatingArgvs ${mutatingArgvs.length}; packagesDiffEmpty ${out.packagesDiffEmpty}`);
writeFileSync(join(OUT, 'drive.out'), `${lines.join('\n')}\n`);
