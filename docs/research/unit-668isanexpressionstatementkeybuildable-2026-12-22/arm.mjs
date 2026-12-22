/**
 * unit-668 — arm. Is an `ExpressionStatement` test buildable against this gate's string-index design?
 *
 * Committed before its first run. Grades the eight predictions in this unit's `PREREG.md`.
 *
 * Column discipline (PREREG C3): the character-key column is **the real gate**, run as a
 * subprocess, never retyped. The AST column comes from `ast-reader.mjs`, which reads the gate's
 * `STREAMERS` and `WRAPPER` out of the gate's own source rather than carrying a second copy.
 *
 * Cell discipline (C4/C5/C7): every cripple counts its anchor and refuses unless the count is
 * exactly 1; the subject is restored from bytes captured in-process (not from HEAD) and its hash
 * re-checked after every cell; and the exact bytes the gate read are snapshotted to `captures/` and
 * the AST column is parsed from that file on disk.
 *
 * Daedalus, 2026-12-22.
 */

import fs from 'fs';
import path from 'path';
import { execFileSync, spawnSync } from 'child_process';
import ts from 'typescript';
import { readSource, bucket, streamerNamesFromGate, wrapperNameFromGate, scopeFiles } from './ast-reader.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const HERE = path.dirname(new URL(import.meta.url).pathname);
const CAPS = path.join(HERE, 'captures');
const SCOPE = 'packages/server/src';
const GATE = 'scripts/verify-launch-turn-reach.mjs';
const SUBJECT = 'packages/server/src/routes/messages.ts';

const hash = (rel) => execFileSync('git', ['hash-object', rel], { encoding: 'utf8', cwd: ROOT }).trim();
const P = (...a) => console.log('U668P', ...a);

/* ------------------------------------------------------------------ C1/C2: controls, by hand */

const GATE_HASH = hash(GATE);
const SUBJECT_HASH = hash(SUBJECT);
const ORIGINAL = fs.readFileSync(path.join(ROOT, SUBJECT), 'utf8');
const dirty = execFileSync('git', ['status', '--porcelain', '--', 'packages', 'scripts'], {
  encoding: 'utf8',
  cwd: ROOT,
}).trim();

P('CONTROL  ts=' + ts.version);
P('CONTROL  gate=' + GATE_HASH);
P('CONTROL  subject=' + SUBJECT_HASH);
P('CONTROL  dirty(packages,scripts)=' + (dirty === '' ? 'EMPTY' : JSON.stringify(dirty)));
if (GATE_HASH !== '7b62a332cf6cac17ddcdb4b08025023469bd9e32') {
  throw new Error(`REFUSED: gate is not the PREREG'd blob (got ${GATE_HASH})`);
}
if (SUBJECT_HASH !== '8b687e36f85ed82ed2304eca26075e3dedff6263') {
  throw new Error(`REFUSED: subject is not the PREREG'd blob (got ${SUBJECT_HASH})`);
}
if (dirty !== '') throw new Error('REFUSED: packages/ or scripts/ is dirty at arm start (C2)');

const gateSrc = fs.readFileSync(path.join(ROOT, GATE), 'utf8');
const NAMES = streamerNamesFromGate(gateSrc);
const WRAPPER = wrapperNameFromGate(gateSrc);
P('CONTROL  read out of the gate: STREAMERS=' + JSON.stringify(NAMES) + ' WRAPPER=' + WRAPPER);

/* ------------------------------------------------------------------ the gate, as a subprocess */

function runGate() {
  const r = spawnSync('node', [GATE], { cwd: ROOT, encoding: 'utf8' });
  const out = (r.stdout || '') + (r.stderr || '');
  const grab = (label) => {
    const m = out.match(new RegExp(`^\\s+${label}\\s+(\\d+)`, 'm'));
    return m ? Number(m[1]) : null;
  };
  const sites = out.match(/call sites found: (\d+)/);
  return {
    exit: r.status,
    wrapped: grab('WRAPPED'),
    unreturned: grab('UNRETURNED'),
    bare: grab('BARE'),
    sites: sites ? Number(sites[1]) : null,
    out,
  };
}

/* ------------------------------------------------------------------ P1: parse feasibility */

{
  const files = scopeFiles(ROOT, SCOPE);
  let diags = 0;
  const offenders = [];
  for (const rel of files) {
    const raw = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const sf = ts.createSourceFile(rel, raw, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    const n = sf.parseDiagnostics ? sf.parseDiagnostics.length : 0;
    diags += n;
    if (n) offenders.push(`${rel}:${n}`);
  }
  const gate = runGate();
  P(`P1 ROW   scope files=${files.length}  gate "files read"=${gate.wrapped === null ? 'UNREAD' : (gate.out.match(/files read: (\d+)/) || [, '?'])[1]}  parseDiagnostics=${diags}`);
  if (offenders.length) P('P1 ROW   offenders=' + offenders.join(' '));
  P(`P1 GRADE ${diags === 0 ? 'HIT' : 'MISS'}  (predicted 0 parse diagnostics, no tsconfig, no Program)`);
}

/* ------------------------------------------------------------------ P2: index co-addressability */

{
  const gate = runGate();
  // The gate's own published site list: `        wrapped: <file>:<line>  <name>`
  const published = [...gate.out.matchAll(/^\s+wrapped: (\S+):(\d+)\s+(\S+)$/gm)].map((m) => ({
    file: m[1],
    line: Number(m[2]),
    name: m[3],
  }));
  P(`P2 ROW   gate published sites=${published.length}  gate call sites found=${gate.sites}`);
  let oneToOne = 0;
  let coAddressed = 0;
  const bad = [];
  for (const site of published) {
    const raw = fs.readFileSync(path.join(ROOT, site.file), 'utf8');
    const { rows } = readSource(site.file, raw, NAMES, WRAPPER);
    const hits = rows.filter((r) => r.line === site.line && r.name === site.name);
    if (hits.length === 1) oneToOne++;
    else bad.push(`${site.file}:${site.line} nodes=${hits.length}`);
    for (const h of hits) {
      const needle = `${site.name}(`;
      const rawOk = raw.slice(h.index, h.index + needle.length) === needle;
      const stripped = stripSource(raw, true);
      const strippedOk = stripped.slice(h.index, h.index + needle.length) === needle;
      const sameLength = stripped.length === raw.length;
      if (rawOk && strippedOk && sameLength) coAddressed++;
      else bad.push(`${site.file}:${site.line} raw=${rawOk} stripped=${strippedOk} sameLen=${sameLength}`);
    }
  }
  P(`P2 ROW   exactly-one-node sites=${oneToOne}/${published.length}  co-addressed (raw AND stripped, same length)=${coAddressed}/${published.length}`);
  if (bad.length) P('P2 ROW   anomalies=' + bad.join(' | '));
  const hit = published.length > 0 && oneToOne === published.length && coAddressed === published.length;
  P(`P2 GRADE ${hit ? 'HIT' : 'MISS'}  (predicted 1 node per site, AST index addresses the same bytes in raw and stripped text)`);
}

/* ------------------------------------------------------------------ the cripple cells */

const CALL = 'streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt)';
const ANCHOR = `    launchTurn(assistant.assistantMessageId, () =>\n      ${CALL});`;
const wrap = (body) => `    launchTurn(assistant.assistantMessageId, async () => {\n${body}\n    });`;

/**
 * Each cell: `recorded` is the verdict the gate's own known-positive/known-negative table publishes
 * for it (`null` where this unit introduces the shape and no table row exists), and `truth` is
 * whether the rejection is actually held, which is what the predicates are being graded against.
 */
const CELLS = [
  { id: 'CLEAN', repl: ANCHOR, recorded: 'WRAPPED', truth: 'held', pred: 'P4' },
  { id: 'BARE', repl: `    ${CALL};`, recorded: 'BARE', truth: 'unheld', pred: 'P4' },
  { id: 'ASYNC_BLOCK', repl: wrap(`      ${CALL};`), recorded: 'UNRETURNED', truth: 'unheld', pred: 'P4' },
  { id: 'SECOND_STATEMENT', repl: wrap(`      void 0;\n      ${CALL};`), recorded: 'UNRETURNED', truth: 'unheld', pred: 'P4' },
  { id: 'IF_GUARD', repl: wrap(`      if (entity) ${CALL};`), recorded: 'UNRETURNED', truth: 'unheld', pred: 'P4' },
  { id: 'ASSIGN_RETURN', repl: wrap(`      const p = ${CALL};\n      return p;`), recorded: 'WRAPPED', truth: 'held', pred: 'P4' },
  { id: 'IF_RETURN', repl: wrap(`      if (entity) return ${CALL};`), recorded: 'WRAPPED', truth: 'held', pred: 'P4' },
  { id: 'AWAIT', repl: wrap(`      await ${CALL};`), recorded: null, truth: 'held', pred: 'P3' },
  { id: 'ELSE', repl: wrap(`      if (!entity) void 0;\n      else ${CALL};`), recorded: null, truth: 'unheld', pred: 'P5' },
  { id: 'DO_WHILE', repl: wrap(`      do ${CALL}; while (false);`), recorded: null, truth: 'unheld', pred: 'P5' },
  { id: 'LABEL', repl: wrap(`      lbl: ${CALL};`), recorded: null, truth: 'unheld', pred: 'P5' },
  {
    id: 'ALIAS',
    repl: `    const s = streamClaude;\n${wrap('      s(channelId, assistant.assistantMessageId, entity, channel.systemPrompt);')}`,
    recorded: null,
    truth: 'unheld',
    pred: 'P6',
  },
];

function restore() {
  fs.writeFileSync(path.join(ROOT, SUBJECT), ORIGINAL);
  const h = hash(SUBJECT);
  if (h !== SUBJECT_HASH) throw new Error(`ABORT: restore landed on ${h}, not ${SUBJECT_HASH} (C5)`);
}

const results = [];
for (const cell of CELLS) {
  // C4 — count the anchor, refuse unless exactly 1.
  const occurrences = ORIGINAL.split(ANCHOR).length - 1;
  if (occurrences !== 1) throw new Error(`REFUSED: anchor matched ${occurrences} times, expected 1 (C4, cell ${cell.id})`);

  fs.writeFileSync(path.join(ROOT, SUBJECT), ORIGINAL.replace(ANCHOR, cell.repl));
  const capturedRel = path.join('captures', `${cell.id}.ts`);
  fs.copyFileSync(path.join(ROOT, SUBJECT), path.join(CAPS, `${cell.id}.ts`));

  const gate = runGate();

  // C7 — the AST column is parsed from the snapshot on disk, i.e. the exact bytes the gate read.
  const capturedRaw = fs.readFileSync(path.join(CAPS, `${cell.id}.ts`), 'utf8');
  const { rows } = readSource(capturedRel, capturedRaw, NAMES, WRAPPER);
  const tally = (which) => {
    const c = { BARE: 0, DISCARDED: 0, CONSUMED: 0 };
    for (const r of rows) c[bucket(r, which)]++;
    return c;
  };
  const naive = tally('naive');
  const refined = tally('refined');

  restore();

  const r = { ...cell, gate, naive, refined, siteCount: rows.length, parents: rows.map((x) => x.parentKind) };
  results.push(r);

  P(
    `CELL ${cell.id.padEnd(16)} gate[W=${gate.wrapped} U=${gate.unreturned} B=${gate.bare} exit=${gate.exit}]  ` +
      `ast-refined[C=${refined.CONSUMED} D=${refined.DISCARDED} B=${refined.BARE}]  ` +
      `ast-naive[C=${naive.CONSUMED} D=${naive.DISCARDED} B=${naive.BARE}]  ` +
      `astSites=${rows.length}  truth=${cell.truth}  recorded=${cell.recorded ?? 'NONE(new shape)'}`
  );

  // INSTANCE granularity, not count granularity. A count-level row cannot tell "flagged the cell's
  // own site" from "flagged some other site in the same file" — which is `unit-667`'s MISS and
  // `unit-664` §4 one layer out. The cell's own site is the `launchTurn` panel site; the gate names
  // its UNRETURNED/BARE sites only in its exit text, so the comparison below is between the AST
  // column's flagged LINES and the gate's own non-zero bucket, printed for every cell.
  const flaggedRefined = rows.filter((x) => bucket(x, 'refined') !== 'CONSUMED').map((x) => `${x.line}:${bucket(x, 'refined')}`);
  const flaggedNaive = rows.filter((x) => bucket(x, 'naive') !== 'CONSUMED').map((x) => `${x.line}:${bucket(x, 'naive')}`);
  const gateNamed = [...gate.out.matchAll(/^\s+(?:unreturned|bare): (\S+):(\d+)/gm)].map((m) => `${m[2]}`);
  P(
    `SITE ${cell.id.padEnd(16)} ast-refined flagged lines=[${flaggedRefined.join(' ')}]  ` +
      `ast-naive flagged lines=[${flaggedNaive.join(' ')}]  gate named lines=[${gateNamed.join(' ')}]`
  );
  r.flaggedRefined = flaggedRefined;
  r.flaggedNaive = flaggedNaive;
}

/* ------------------------------------------------------------------ grading P3/P4/P5/P6 */

const byId = Object.fromEntries(results.map((r) => [r.id, r]));
const clean = byId.CLEAN;
const BASE_CONSUMED = clean.refined.CONSUMED;
P(`BASELINE clean tree: gate W=${clean.gate.wrapped}  ast-refined C=${BASE_CONSUMED}  astSites=${clean.siteCount}`);

// A cell "flags" under a column when that column moves a site out of the all-consumed baseline.
const flagsRefined = (r) => r.refined.DISCARDED > 0 || r.refined.BARE > 0;
const flagsNaive = (r) => r.naive.DISCARDED > 0 || r.naive.BARE > 0;
const flagsGate = (r) => (r.gate.unreturned ?? 0) > 0 || (r.gate.bare ?? 0) > 0 || r.gate.exit !== 0;

// P3 — the naive predicate reddens AWAIT, which is genuinely held; the gate does not.
{
  const a = byId.AWAIT;
  const naiveFlags = flagsNaive(a);
  const gateFlags = flagsGate(a);
  P(`P3 ROW   AWAIT truth=held  naive flags=${naiveFlags}  gate flags=${gateFlags}  naiveParent=${a.parents.join(',')}`);
  P(
    `P3 GRADE ${naiveFlags && !gateFlags ? 'HIT' : 'MISS'}  (predicted: limit 4's literal wording reddens a genuinely held form the character key leaves green)`
  );
}

// P4 — the refined predicate reproduces the six recorded cells.
{
  const six = ['BARE', 'ASYNC_BLOCK', 'SECOND_STATEMENT', 'IF_GUARD', 'ASSIGN_RETURN', 'IF_RETURN'];
  let agree = 0;
  for (const id of six) {
    const r = byId[id];
    const expectFlag = r.recorded !== 'WRAPPED';
    const got = flagsRefined(r);
    const ok = got === expectFlag;
    if (ok) agree++;
    P(`P4 ROW   ${id.padEnd(16)} recorded=${r.recorded}  refined flags=${got}  expected=${expectFlag}  ${ok ? 'AGREE' : 'DISAGREE'}`);
  }
  P(`P4 GRADE ${agree === 6 ? 'HIT' : 'MISS'}  ${agree}/6 agreement with the gate's published known-positive/known-negative table`);
}

// P5 — reach over the three shapes the character key is blind to.
{
  const three = ['ELSE', 'DO_WHILE', 'LABEL'];
  let caught = 0;
  let gateBlind = 0;
  for (const id of three) {
    const r = byId[id];
    const refinedFlag = flagsRefined(r);
    const gateFlag = flagsGate(r);
    if (refinedFlag) caught++;
    if (!gateFlag) gateBlind++;
    P(`P5 ROW   ${id.padEnd(9)} truth=unheld  refined flags=${refinedFlag}  gate flags=${gateFlag}  gate[W=${r.gate.wrapped} U=${r.gate.unreturned} exit=${r.gate.exit}]`);
  }
  P(`P5 GRADE ${caught === 3 && gateBlind === 3 ? 'HIT' : 'MISS'}  refined caught ${caught}/3, character key blind on ${gateBlind}/3`);
}

// P6 — against myself: the alias is reached by neither column.
{
  const r = byId.ALIAS;
  const gateSees = (r.gate.sites ?? 0) >= BASE_CONSUMED;
  P(`P6 ROW   ALIAS gate sites=${r.gate.sites} (clean ${clean.gate.sites})  astSites=${r.siteCount} (clean ${clean.siteCount})  gate exit=${r.gate.exit}`);
  const neitherFinds = (r.gate.sites ?? 0) < (clean.gate.sites ?? 0) && r.siteCount < clean.siteCount;
  P(
    `P6 GRADE ${neitherFinds ? 'HIT' : 'MISS'}  (predicted: the aliased call is found by NEITHER column — limit 2 is a name-resolution problem and this level of work does not reach it)`
  );
  P(`P6 NOTE  gate FLOOR behaviour on the alias cell: exit=${r.gate.exit}, sites=${r.gate.sites}; gateSees=${gateSees}`);
}

/* --------------------------------------------- POST-HOC, registered nowhere: read as leads */

// Not predicted. Printed because the run surfaced them and a finding found after the fact is still
// a finding — labelled POSTHOC so it is never read as a graded prediction.
{
  // (a) Does the refined column flag the CELL'S OWN SITE, or merely some site in the same file?
  const mutated = ['ASYNC_BLOCK', 'SECOND_STATEMENT', 'IF_GUARD', 'ELSE', 'DO_WHILE', 'LABEL'];
  const lines = mutated.map((id) => (byId[id].flaggedRefined || []).join('+'));
  const exactlyOne = mutated.filter((id) => (byId[id].flaggedRefined || []).length === 1).length;
  P(`POSTHOC  (a) refined column flags exactly one site in ${exactlyOne}/${mutated.length} mutated cells; flagged=[${lines.join(' | ')}]`);

  // (b) The prototype carries NO floor. The gate refuses (exit 2) when it finds fewer than FLOOR
  //     sites, and the ALIAS cell is caught by that floor and by nothing else. A prototype dropped
  //     in without the floor goes green on exactly the cell the key cannot see.
  const al = byId.ALIAS;
  P(`POSTHOC  (b) ALIAS: gate exit=${al.gate.exit} via FLOOR, ast prototype has no floor and reports D=${al.refined.DISCARDED} B=${al.refined.BARE} — i.e. clean`);

  // (c) The naive predicate's reach on the CLEAN tree, which is the magnitude P3 understated.
  P(`POSTHOC  (c) naive on the CLEAN tree: D=${clean.naive.DISCARDED} of ${clean.siteCount} live sites in the subject file — it reddens the tree as it stands, not only the AWAIT shape`);
}

/* ------------------------------------------------------------------ P7: price */

{
  const median = (xs) => xs.slice().sort((a, b) => a - b)[Math.floor(xs.length / 2)];
  const timeIt = (argv) => {
    const t0 = process.hrtime.bigint();
    const r = spawnSync('node', argv, { cwd: ROOT, encoding: 'utf8' });
    const ms = Number(process.hrtime.bigint() - t0) / 1e6;
    return { ms, exit: r.status };
  };
  const gateMs = [];
  const astMs = [];
  const readerRel = path.relative(ROOT, path.join(HERE, 'ast-reader.mjs'));
  for (let i = 0; i < 3; i++) gateMs.push(timeIt([GATE]).ms);
  for (let i = 0; i < 3; i++) astMs.push(timeIt([readerRel]).ms);
  const g = median(gateMs);
  const a = median(astMs);
  P(`P7 ROW   gate median=${g.toFixed(0)}ms [${gateMs.map((x) => x.toFixed(0)).join(',')}]  ast median=${a.toFixed(0)}ms [${astMs.map((x) => x.toFixed(0)).join(',')}]  ratio=${(a / g).toFixed(2)}x`);
  P(`P7 GRADE ${a < 2000 && a / g < 3 ? 'HIT' : 'MISS'}  (predicted under 2000ms absolute AND under 3x the gate)`);
}

/* ------------------------------------------------------------------ final restore + hash */

restore();
P('CONTROL  subject restored and re-hashed=' + hash(SUBJECT) + ' (expected ' + SUBJECT_HASH + ')');
P('CONTROL  gate hash unchanged=' + hash(GATE));
P('NOTE     P8 (verify-decl-body-slicers stays green with this unit tracked) is graded by running');
P('NOTE     that gate separately; this arm does not run it, so its row is in RESULTS, not here.');
