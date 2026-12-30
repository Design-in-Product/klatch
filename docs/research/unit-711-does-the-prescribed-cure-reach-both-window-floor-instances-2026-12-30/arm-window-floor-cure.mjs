#!/usr/bin/env node
/**
 * unit-711 arm — does the prescribed cure reach BOTH window-floor instances?
 *
 * Committed before its first run, per PRE-REGISTRATION §3.
 *
 * Every reader under test is LIFTED BY SLICE from the arm that published it,
 * never retyped: `handlerTryCount` + its blanking helpers from unit-660, and
 * `parenNesting` from unit-707. Each slice is located by a COUNT-AND-REFUSE
 * anchor (Convention T1) — an anchor matching anything other than once aborts
 * the whole run rather than resolving by position. That is the convention this
 * unit is about, applied to this unit's own instrument.
 *
 * Fixtures are authored HERE. Argus's bytes are not reused; his finding is
 * re-driven against a synthetic this seat wrote, which is the point of
 * re-driving it at all.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const REPO = resolve(import.meta.dirname, '../../..');
const read = (p) => readFileSync(resolve(REPO, p), 'utf8');

const ARM660 =
  'docs/research/unit-660doesthecurereachallsevencallsites-2026-12-20/arm-reachcensus.mjs';
const ARM707 =
  'docs/research/unit-707-is-the-paren-mechanism-the-same-as-the-backtick-one-2026-12-29/arm-a-two-delimiters.mjs';
const LIVE_ROUTES = 'packages/server/src/routes/messages.ts';
const ROUTE_NEEDLE = "app.post('/channels/:channelId/regenerate'";

const out = [];
const say = (s = '') => { out.push(s); console.log(s); };
const rule = (c = '=') => say(c.repeat(78));

/** Count-and-refuse: how many times does `needle` occur in `hay`? */
const occ = (hay, needle) => hay.split(needle).length - 1;

function abort(msg) {
  say('');
  say(`ABORT: ${msg}`);
  throw new Error(`ABORT: ${msg}`);
}

/** Slice [startAnchor, endAnchor) — both anchors must match EXACTLY once. */
function sliceBetween(src, startAnchor, endAnchor, label) {
  const ns = occ(src, startAnchor);
  const ne = occ(src, endAnchor);
  if (ns !== 1) abort(`${label}: start anchor ${JSON.stringify(startAnchor)} matched ${ns} time(s), expected exactly 1`);
  if (ne !== 1) abort(`${label}: end anchor ${JSON.stringify(endAnchor)} matched ${ne} time(s), expected exactly 1`);
  const a = src.indexOf(startAnchor);
  const b = src.indexOf(endAnchor);
  if (b <= a) abort(`${label}: end anchor precedes start anchor (${b} <= ${a})`);
  return src.slice(a, b);
}

/** The one line of `file` containing `needle` — ambiguity aborts. */
function sliceUniqueLine(file, needle, label) {
  const text = read(file);
  const hits = text.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => l.includes(needle));
  if (hits.length !== 1) abort(`${label}: needle ${JSON.stringify(needle)} matched ${hits.length} line(s) in ${file}, expected exactly 1`);
  const [lineNo, line] = hits[0];
  if (!text.includes(line)) abort(`${label}: slice did not round-trip`);
  return { lineNo, line };
}

const firstLine = (s) => s.split('\n')[0];
const lastLine = (s) => { const L = s.trimEnd().split('\n'); return L[L.length - 1]; };

rule();
say('unit-711 arm — does the prescribed cure reach BOTH window-floor instances?');
say(`driven: ${new Date().toISOString()}`);
rule();

// ───────────────────────────────────────────────────────────── C1
say('');
rule();
say('C1 — the readers under test are SLICED from their own arms, not retyped');
rule();

const src660 = read(ARM660);
const src707 = read(ARM707);

const liftCore = sliceBetween(
  src660,
  'function blank(chars, a, b) {',
  'function wrapperSpans(b) {',
  'unit-660 blanking helpers',
);
const liftHtc = sliceBetween(
  src660,
  'function handlerTryCount(src, routePath) {',
  '// \u2500\u2500 drive',
  'unit-660 handlerTryCount',
);
const liftParen = sliceBetween(
  src707,
  'const parenNesting = (s) => {',
  '\nconst kpParen_nest',
  'unit-707 parenNesting',
);

for (const [label, file, slice] of [
  ['blanking helpers (blank/blanked/lineOf/spanOf)', ARM660, liftCore],
  ['handlerTryCount', ARM660, liftHtc],
  ['parenNesting', ARM707, liftParen],
]) {
  say(`  ${label}`);
  say(`    source file : ${file}`);
  say(`    bytes       : ${Buffer.byteLength(slice)}`);
  say(`    first line  : ${JSON.stringify(firstLine(slice))}`);
  say(`    last line   : ${JSON.stringify(lastLine(slice))}`);
  say(`    round-trip  : ${read(file).includes(slice) ? 'OK — sliced bytes found verbatim in source' : 'FAILED'}`);
}

const c1Checks = [
  ['core slice carries `blanked`', occ(liftCore, 'function blanked(src) {') === 1],
  ['core slice carries `spanOf`', occ(liftCore, 'function spanOf(src, from) {') === 1],
  ['htc slice carries the positional locator', occ(liftHtc, 'const at = src.indexOf(routePath);') === 1],
  ['paren slice carries its own two locators', occ(liftParen, "s.indexOf('(')") === 1 && occ(liftParen, "s.indexOf(')', first + 1)") === 1],
  ['every slice round-trips', src660.includes(liftCore) && src660.includes(liftHtc) && src707.includes(liftParen)],
];
for (const [what, ok] of c1Checks) say(`    check: ${ok ? 'OK  ' : 'FAIL'} — ${what}`);
const C1 = c1Checks.every(([, ok]) => ok);
say(`  C1 ${C1 ? 'PASS' : 'FAIL'} — the readers are slices of the published arms`);

// Build the lifted modules. `CRIPPLE` is a free variable in unit-660's helpers;
// it is bound to '' (uncrippled), which is the state those figures were taken in.
const build = (body, exports) =>
  new Function(`const CRIPPLE = '';\n${body}\nreturn { ${exports} };`)();

const L660 = build(`${liftCore}\n${liftHtc}`, 'blank, blanked, lineOf, spanOf, handlerTryCount');
const L707 = build(liftParen, 'parenNesting');

// ───────────────────────────────────────────────────────────── fixtures
const FIX_DUP = `import { Hono } from 'hono';
const app = new Hono();

app.post('/channels/:channelId/regenerate', async (c) => {
  return c.json({ deprecated: true }, 410);
});

app.post('/channels/:channelId/regenerate', async (c) => {
  try {
    const out = await regenerate(c.req.param('channelId'));
    return c.json(out);
  } catch (e) {
    return c.json({ error: String(e) }, 500);
  }
});

export default app;
`;

const FIX_ONE = `import { Hono } from 'hono';
const app = new Hono();

app.post('/channels/:channelId/regenerate', async (c) => {
  try {
    const out = await regenerate(c.req.param('channelId'));
    return c.json(out);
  } catch (e) {
    return c.json({ error: String(e) }, 500);
  }
});

export default app;
`;

const FIX_TWO = `import { Hono } from 'hono';
const app = new Hono();

app.post('/channels/:channelId/regenerate', async (c) => {
  try {
    await preflight(c);
  } catch (e) {
    return c.json({ error: 'preflight' }, 400);
  }
  try {
    const out = await regenerate(c.req.param('channelId'));
    return c.json(out);
  } catch (e) {
    return c.json({ error: String(e) }, 500);
  }
});

export default app;
`;

const FIX_ABSENT = `import { Hono } from 'hono';
const app = new Hono();

app.post('/channels/:channelId/replay', async (c) => {
  try {
    return c.json(await replay(c));
  } catch (e) {
    return c.json({ error: String(e) }, 500);
  }
});

export default app;
`;

// How many `try {` does each fixture really contain, and how many are reachable?
const realTrys = (s) => [...s.matchAll(/\btry\s*\{/g)].length;

// ───────────────────────────────────────────────────────────── C2 / C3
say('');
rule();
say('C2/C3 — the harness is not reporting 0 for everything');
rule();
const c2 = L660.handlerTryCount(FIX_ONE, ROUTE_NEEDLE);
const c3 = L660.handlerTryCount(FIX_TWO, ROUTE_NEEDLE);
say(`  C2  single registration, 1 try   : handlerTryCount = ${c2}   (want 1, real trys in file = ${realTrys(FIX_ONE)})`);
say(`  C3  single registration, 2 trys  : handlerTryCount = ${c3}   (want 2, real trys in file = ${realTrys(FIX_TWO)})`);
const C2 = c2 === 1;
const C3 = c3 === 2;
say(`  C2 ${C2 ? 'PASS' : 'FAIL'} · C3 ${C3 ? 'PASS' : 'FAIL'}`);

// ───────────────────────────────────────────────────────────── C5
say('');
rule();
say('C5 — the refusal path is reachable, and is NOT the same thing as a wrong number');
rule();
const c5 = L660.handlerTryCount(FIX_ABSENT, ROUTE_NEEDLE);
say(`  route absent from the file       : handlerTryCount = ${c5}   (want -1, a refusal)`);
say(`  the file does contain ${realTrys(FIX_ABSENT)} try block(s), so -1 is a refusal and not a count`);
const C5 = c5 === -1;
say(`  C5 ${C5 ? 'PASS' : 'FAIL'} — a missing route refuses; the defect under test does not`);
say('  NOT REPRODUCED: Argus\'s first candidate fixture (the route literal mentioned inside an');
say('  earlier handler\'s log string) produced a DESYNC on his drive. That is his figure, not');
say('  re-driven here, and nothing below rests on it.');

// ───────────────────────────────────────────────────────────── P1
say('');
rule();
say('P1 — does the window-floor defect reproduce on a fixture THIS SEAT wrote?');
rule();
const p1 = L660.handlerTryCount(FIX_DUP, ROUTE_NEEDLE);
const dupOcc = occ(FIX_DUP, ROUTE_NEEDLE);
// The reachable handler is the LAST registration Hono resolves for a duplicate path.
const lastAt = FIX_DUP.lastIndexOf(ROUTE_NEEDLE);
const reachableTrys = realTrys(FIX_DUP.slice(lastAt));
say(`  fixture: the same route path registered ${dupOcc} times; the first is a 410 stub, the`);
say('  second is the fixed handler. Hono resolves the LAST registration, so the reachable');
say('  handler is the second one.');
say(`  reachable handler try blocks     : ${reachableTrys}`);
say(`  handlerTryCount reports          : ${p1}`);
say(`  real try blocks in whole fixture : ${realTrys(FIX_DUP)}`);
const P1 = p1 === 0 && reachableTrys >= 1;
say(`  P1 ${P1 ? 'HIT' : 'REFUTED'} — the window reports ABSENT while the reachable handler has ${reachableTrys}`);
say('  mechanism: `src.indexOf(routePath)` is first-occurrence by construction, so the span');
say('  closes at the end of the FIRST registration and the second handler\'s try is never in view.');
say('  Failure direction: a silently wrong number, not a refusal.');

// ───────────────────────────────────────────────────────────── P2
say('');
rule();
say('P2 — is the COUNT-floor subclass sound at 0?  (decides the convention\'s SCOPE)');
rule();
const countFloor = (s, re) => (s.match(re) || []).length;
const P2_ROWS = [
  ['no groups, absent',              'alpha beta',        /gamma/,          false],
  ['no groups, present once',        'alpha beta',        /beta/,           true],
  ['no groups, present three times', 'be be be',          /be/,             true],
  ['two capture groups, present',    'k=v;',              /(\w+)=(\w+)/,    true],
  ['optional group, not matched',    'ac',                /a(b)?(c)/,       true],
  ['two groups, absent',             'zz',                /(\w+)=(\w+)/,    false],
  ['pattern can match empty, subject absent', 'yyy',      /x*/,             false],
];
say('  row                                        present  length  ===0   sound at 0?');
let p2Fail = 0;
let emptyCapable = 0;
for (const [label, subject, re, present] of P2_ROWS) {
  const n = countFloor(subject, re);
  const isZero = n === 0;
  const matched = re.test(subject);
  // Soundness at 0: `length === 0` must coincide with "the regex did not match".
  const sound = isZero === !matched;
  if (!sound) p2Fail++;
  if (!present && matched) emptyCapable++;
  say(`  ${label.padEnd(42)} ${String(present).padEnd(8)} ${String(n).padEnd(7)} ${String(isZero).padEnd(6)} ${sound ? 'yes' : 'NO'}`);
}
const occThree = countFloor('be be be', /be/);
say(`  blindness, printed and NOT a defect at 0: three occurrences read length ${occThree}, so`);
say('  `length` is not an occurrence count. A COUNT floor cannot tell one from five — but 0');
say('  still means the pattern did not match anywhere in the WHOLE subject.');
say(`  RIDER, measured not assumed: ${emptyCapable} row(s) have a pattern that MATCHES while the`);
say('  subject of interest is absent (a pattern that can match the empty string). There');
say('  `=== 0` is not unsound — it is DEAD: it can never be true, so the guard is vacuous.');
const P2 = p2Fail === 0;
say(`  P2 ${P2 ? 'HIT' : 'REFUTED'} — length===0 coincides with "did not match" in ${P2_ROWS.length - p2Fail} of ${P2_ROWS.length} rows`);

// ───────────────────────────────────────────────────────────── C4
say('');
rule();
say('C4 — the live figure, measured this fire');
rule();
const live = read(LIVE_ROUTES);
const liveOcc = occ(live, ROUTE_NEEDLE);
const liveHtc = L660.handlerTryCount(live, ROUTE_NEEDLE);
const liveLine = live.slice(0, live.indexOf(ROUTE_NEEDLE)).split('\n').length;
say(`  file                             : ${LIVE_ROUTES}  (${Buffer.byteLength(live)} B)`);
say(`  occurrences of the route needle  : ${liveOcc}  ${liveOcc === 1 ? '(window correctly located today)' : '(AMBIGUOUS)'}`);
say(`  first occurrence at line         : ${liveLine}`);
say(`  handlerTryCount on the live file : ${liveHtc}`);
const C4 = liveOcc === 1;
say(`  C4 ${C4 ? 'PASS' : 'FAIL'} — the live reading is measured, and unit-660's P5 verdict stands today`);

// ───────────────────────────────────────────────────────────── P3
say('');
rule();
say('P3 — does the prescribed count-and-refuse form CURE the window floor, both directions?');
rule();
const GUARD_SITE = '  const at = src.indexOf(routePath);';
const GUARD =
  "  const __occ = src.split(routePath).length - 1;\n" +
  "  if (__occ !== 1) return 'REFUSE';\n";
if (occ(liftHtc, GUARD_SITE) !== 1) abort(`P3: guard insertion point matched ${occ(liftHtc, GUARD_SITE)} time(s), expected exactly 1`);
const curedSrc = liftHtc.replace(GUARD_SITE, GUARD + GUARD_SITE).replace('function handlerTryCount(', 'function handlerTryCountCured(');
const LCURED = build(`${liftCore}\n${curedSrc}`, 'handlerTryCountCured');
say('  inserted, by textual replacement at exactly one site:');
for (const l of GUARD.trimEnd().split('\n')) say(`      ${l.trim()}`);
const curedDup = LCURED.handlerTryCountCured(FIX_DUP, ROUTE_NEEDLE);
const curedLive = LCURED.handlerTryCountCured(live, ROUTE_NEEDLE);
const curedOne = LCURED.handlerTryCountCured(FIX_ONE, ROUTE_NEEDLE);
say(`  leg 1  duplicate-registration fixture : ${JSON.stringify(curedDup)}   (uncured: ${p1})`);
say(`  leg 2  LIVE routes/messages.ts        : ${JSON.stringify(curedLive)}   (uncured: ${liveHtc})`);
say(`         single-registration fixture    : ${JSON.stringify(curedOne)}   (uncured: ${c2})`);
const P3 = curedDup === 'REFUSE' && curedLive === liveHtc && curedLive !== 'REFUSE' && curedOne === c2;
say(`  P3 ${P3 ? 'HIT' : 'REFUTED'} — silent 0 becomes a refusal AND the live reading is unchanged`);

// ───────────────────────────────────────────────────────────── P4
say('');
rule();
say('P4 — does the SAME form reach this seat\'s own instance (`parenNesting`)?');
rule();
say('  the body, printed from the slice rather than described:');
for (const l of liftParen.trimEnd().split('\n')) say(`      ${l}`);
const locatorCalls = [...liftParen.matchAll(/\b(indexOf|lastIndexOf|search|match|matchAll)\s*\(/g)].map((m) => m[1]);
say(`  locator calls in the body        : ${locatorCalls.length}  [${locatorCalls.join(', ')}]`);
const P4 = locatorCalls.length === 0;
say(`  P4 ${P4 ? 'HIT' : 'REFUTED'} — predicted NO locator call existed here; ${locatorCalls.length} do`);
say('  The PREREG\'s P4 was written from a DESCRIPTION of this function (a `? 1 : 0` ternary),');
say('  not from its bytes. The bytes carry two positional locators. Refuted, and the reason is');
say('  this project\'s own rule: do not infer what the code does from a doc or a memo.');

// ──────────────────────────────── P4b (post-hoc, declared as such)
say('');
rule();
say('P4b — POST-HOC, added after reading the body: an insertion point is not a cure');
rule();
say('  Registered nowhere. Written after P4 was refuted, driven in the same file, and labelled');
say('  post-hoc so it cannot be read as a registered prediction.');
const PAREN_SITE = "  const first = s.indexOf('(');";
if (occ(liftParen, PAREN_SITE) !== 1) abort(`P4b: insertion point matched ${occ(liftParen, PAREN_SITE)} time(s)`);
const curedParenSrc = liftParen
  .replace(PAREN_SITE, "  const __occ = s.split('(').length - 1;\n  if (__occ !== 1) return 'REFUSE';\n" + PAREN_SITE)
  .replace('const parenNesting = (s) => {', 'const parenNestingCured = (s) => {');
const LPC = build(curedParenSrc, 'parenNestingCured');
const KP_TICK = sliceUniqueLine('docs/COORDINATION.md', '(13:31) and Argus', 'KP-TICK');
say(`  KP-TICK re-sliced this fire: docs/COORDINATION.md:${KP_TICK.lineNo}, ${Buffer.byteLength(KP_TICK.line)} B`);
say('    (needle copied from unit-707\'s source, read this fire; the slicer refuses ambiguity)');
const C2_ROW = '6935ce02 (mediajunkie 2026-03-07 13:23:48 -0800 1)';
const parenRows = [
  ['KP-TICK line (unit-707/709 subject)', KP_TICK.line],
  ['C2_ROW, one paren pair', C2_ROW],
  ['constructed: two pairs, neither nested', '(a) (b)'],
  ['constructed: one nested pair', '(a(b))'],
];
say('  row                                        ( count  uncured  cured');
let refused = 0;
for (const [label, s] of parenRows) {
  const n = occ(s, '(');
  const u = L707.parenNesting(s);
  const c = LPC.parenNestingCured(s);
  if (c === 'REFUSE') refused++;
  say(`  ${label.padEnd(42)} ${String(n).padEnd(8)} ${String(u).padEnd(8)} ${JSON.stringify(c)}`);
}
say(`  ${refused} of ${parenRows.length} rows REFUSE under the prescribed form, including the subject the`);
say('  finding was made on. A guard that refuses the measurement it was added to make is an');
say('  insertion point, not a cure. The cure for this instance is a different code change (a');
say('  full-depth scan) carrying the SAME assertion.');

// ───────────────────────────────────────────────────────────── P5
say('');
rule();
say('P5 — printed, not graded: the two instances differ in RESIDUAL blindness');
rule();
say(`  handlerTryCount, route absent    : ${L660.handlerTryCount(FIX_ABSENT, ROUTE_NEEDLE)}  — separates absent-route from zero-trys`);
say(`  parenNesting, no parens at all   : ${L707.parenNesting('no parens here')}  — same value as...`);
say(`  parenNesting, parens not nested  : ${L707.parenNesting('(a) (b)')}  — ...this, so 0 is two states fused`);
say('  So the two members of the class need the same ASSERTION and different CODE, and the');
say('  convention has to name the property, not forbid a value.');

// ───────────────────────────────────────────────────────────── verdict
say('');
rule();
say('VERDICT');
rule();
const grades = [
  ['P1', P1 ? 'HIT' : 'REFUTED'],
  ['P2', P2 ? 'HIT' : 'REFUTED'],
  ['P3', P3 ? 'HIT' : 'REFUTED'],
  ['P4', P4 ? 'HIT' : 'REFUTED'],
  ['C1', C1 ? 'PASS' : 'FAIL'],
  ['C2', C2 ? 'PASS' : 'FAIL'],
  ['C3', C3 ? 'PASS' : 'FAIL'],
  ['C4', C4 ? 'PASS' : 'FAIL'],
  ['C5', C5 ? 'PASS' : 'FAIL'],
];
for (const [k, v] of grades) say(`  ${k}  ${v}`);
const hits = grades.filter(([k, v]) => k[0] === 'P' && v === 'HIT').length;
const refutedN = grades.filter(([k, v]) => k[0] === 'P' && v === 'REFUTED').length;
const fails = grades.filter(([k, v]) => k[0] === 'C' && v === 'FAIL').length;
say('');
say(`  ${hits} HIT · ${refutedN} REFUTED · ${5 - fails} of 5 controls PASS`);
const fileGate = P1 && P2 && P3;
say(`  PREREG §4 filing gate (P1 && P2 && P3): ${fileGate ? 'MET — Convention T2 is filed' : 'NOT MET — Convention T2 waits'}`);
say('');
say(`captured: ${out.length} lines`);

const CAP = resolve(import.meta.dirname, 'captures/arm.txt');
writeFileSync(CAP, out.join('\n') + '\n');
console.log(`\ncapture written: ${CAP}`);
