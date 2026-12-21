/**
 * unit-660 — does `launchTurn` reach all seven call sites?
 *
 * Three readers in one arm, per PRE-REGISTRATION §2. Committed, with its
 * fixture, before either ran.
 *
 * **Scoping, declared rather than discovered later.** These readers are
 * *lexical*. They blank comments and string literals in place — replacing each
 * stripped character with a space so every offset below is an offset into the
 * real file — and then count parentheses. That is not a TypeScript parser and
 * is not claimed to be one. Where it would be wrong (a `launchTurn(` inside a
 * string, a regex literal carrying an unbalanced paren) the reader does not
 * silently guess: `spanOf` reports a span that never closes as **DESYNC**, and
 * a desync makes the whole run refuse rather than mark everything WRAPPED.
 * A reader whose failure direction is "everything looks cured" is the one
 * failure this unit cannot afford.
 *
 * Usage:
 *   node arm-reachcensus.mjs                       # all three readers, uncrippled
 *   node arm-reachcensus.mjs --cripple=nowrapcheck  # or CRIPPLE= in the env
 */

import { readFileSync } from 'node:fs';
import { resolve, relative } from 'node:path';

const REPO = resolve(import.meta.dirname, '../../..');
const HERE = import.meta.dirname;
const CRIPPLE =
  (process.argv.find((a) => a.startsWith('--cripple=')) || '').split('=')[1] ||
  process.env.CRIPPLE ||
  '';

const ROUTE_FILES = [
  'packages/server/src/routes/messages.ts',
  'packages/server/src/routes/files.ts',
];
const TEST_FILE = 'packages/server/src/__tests__/unit659-launch-turn-holds-the-rejection.test.ts';
const CLIENT_FILE = 'packages/server/src/claude/client.ts';
const FIXTURE = 'fixtures/wrapping.fixture.ts';

const read = (p) => readFileSync(resolve(REPO, p), 'utf8');
const readHere = (p) => readFileSync(resolve(HERE, p), 'utf8');

// ── blanking: offsets preserved, so every line number printed is real ──────

/** Replace every non-newline character of [a,b) with a space. */
function blank(chars, a, b) {
  for (let i = a; i < b && i < chars.length; i++) if (chars[i] !== '\n') chars[i] = ' ';
}

/**
 * Blank comments, then string and template literals, then (unless crippled)
 * `import` statements. Order matters: a stray apostrophe in prose would desync
 * the string scanner, so comments go first.
 */
function blanked(src) {
  const c = [...src];
  // block comments
  for (let i = 0; i < c.length - 1; i++) {
    if (c[i] === '/' && c[i + 1] === '*') {
      let j = i + 2;
      while (j < c.length - 1 && !(c[j] === '*' && c[j + 1] === '/')) j++;
      blank(c, i, Math.min(j + 2, c.length));
      i = j + 1;
    }
  }
  // line comments
  for (let i = 0; i < c.length - 1; i++) {
    if (c[i] === '/' && c[i + 1] === '/') {
      let j = i + 2;
      while (j < c.length && c[j] !== '\n') j++;
      blank(c, i, j);
      i = j;
    }
  }
  // string and template literals
  for (let i = 0; i < c.length; i++) {
    const q = c[i];
    if (q !== "'" && q !== '"' && q !== '`') continue;
    let j = i + 1;
    while (j < c.length) {
      if (c[j] === '\\') { j += 2; continue; }
      if (c[j] === q) break;
      if (q !== '`' && c[j] === '\n') break; // unterminated on its line: not a literal
      j++;
    }
    if (j < c.length && c[j] === q) { blank(c, i + 1, j); i = j; }
  }
  const out = c.join('');
  // `import … from '…';` — the PREREG's KN-IMPORT exclusion. Crippled by
  // `importlines`, which is expected to inflate the site count.
  if (CRIPPLE === 'importlines') return out;
  return out.replace(/^import\s[^;]*;/gm, (m) => m.replace(/[^\n]/g, ' '));
}

const lineOf = (src, off) => src.slice(0, off).split('\n').length;

/**
 * Paren span starting at the `(` at or after `from`. Returns the offset one
 * past the matching `)`, or the string 'DESYNC' if depth never returns to 0.
 */
function spanOf(src, from) {
  let i = src.indexOf('(', from);
  if (i < 0) return 'DESYNC';
  let depth = 0;
  for (; i < src.length; i++) {
    if (src[i] === '(') depth++;
    else if (src[i] === ')') { depth--; if (depth === 0) return i + 1; }
  }
  return 'DESYNC';
}

// ── Reader 1 — call sites and whether each is inside a `launchTurn(` span ──

function wrapperSpans(b) {
  const key = CRIPPLE === 'anywrap' ? /\b[A-Za-z_$][\w$]*\s*\(/g : /\blaunchTurn\s*\(/g;
  const spans = [];
  for (const m of b.matchAll(key)) {
    // `anywrap` is the lazy reading the PREREG registered: *any* call
    // enclosure counts. It must leave the fixture's KP-OTHERWRAP wrong.
    if (CRIPPLE === 'anywrap' && /^(if|for|while|switch|catch|return|function|typeof)$/.test(m[0].replace(/\s*\($/, ''))) continue;
    const end = spanOf(b, m.index);
    spans.push({ start: m.index, end });
  }
  return spans;
}

function sitesIn(label, src) {
  const b = blanked(src);
  const spans = wrapperSpans(b);
  const desync = spans.filter((s) => s.end === 'DESYNC');
  const sites = [];
  for (const m of b.matchAll(/\bstreamClaude(?:Roundtable)?\s*\(/g)) {
    const name = m[0].replace(/\s*\($/, '');
    const before = b.slice(Math.max(0, m.index - 40), m.index);
    if (/\bfunction\s+$/.test(before)) continue; // the declaration itself
    const wrapped = CRIPPLE === 'nowrapcheck'
      ? true
      : spans.some((s) => s.end !== 'DESYNC' && m.index > s.start && m.index < s.end);
    sites.push({ file: label, line: lineOf(src, m.index), name, wrapped });
  }
  return { sites, desync: desync.length, spans: spans.length };
}

// ── Reader 2 — which (route, mode) pairs his route arms reach ──────────────

function armPairs(src) {
  if (CRIPPLE === 'blankarmmap') return [];
  const b = blanked(src);
  // The route-arm block only. An arm in the direct-unit block posts nothing.
  const anchor = b.indexOf("describe(");
  const blocks = [...b.matchAll(/describe\(/g)].map((m) => m.index);
  const routeBlock = blocks.find((o) => /production call sites/.test(src.slice(o, o + 120)));
  if (routeBlock === undefined || anchor < 0) return [];
  const body = b.slice(routeBlock);
  const bodyRaw = src.slice(routeBlock);
  const pairs = [];
  const its = [...body.matchAll(/\bit\(/g)].map((m) => m.index);
  for (let k = 0; k < its.length; k++) {
    const from = its[k];
    const to = k + 1 < its.length ? its[k + 1] : body.length;
    const armRaw = bodyRaw.slice(from, to);
    const mode = armRaw.match(/channelWith\(\s*'(\w+)'/)?.[1] ?? null;
    const route = armRaw.match(/\$\{channel\.id\}\/(\w+)/)?.[1] ?? null;
    const mention = /content:\s*'@/.test(armRaw) || /'@[A-Za-z]/.test(armRaw);
    pairs.push({ route, mode, mention, title: armRaw.slice(4, 60).replace(/^['"]/, '').split(/['"]/)[0] });
  }
  return pairs;
}

/** Map a (route, mode, mention) arm onto the site table from Reader 1. */
function siteFor(pair, sites) {
  const at = (file, line) => sites.find((s) => s.file === file && s.line === line) ?? null;
  const M = 'routes/messages.ts', F = 'routes/files.ts';
  if (pair.route === 'messages') {
    if (pair.mention) return at(M, 133);
    if (pair.mode === 'roundtable') return at(M, 161);
    return at(M, 199);
  }
  if (pair.route === 'regenerate') {
    return pair.mode === 'roundtable' ? at(M, 419) : at(M, 456);
  }
  if (pair.route === 'files') {
    return pair.mode === 'roundtable' ? at(F, 194) : at(F, 206);
  }
  return null;
}

// ── Reader 3 — the pre-`try` region, and the handler's own `try` count ─────

function pretry(src) {
  if (CRIPPLE === 'notryscan') return { calls: 0, names: [] };
  const b = blanked(src);
  const sig = b.indexOf('function streamClaudeRoundtable');
  if (sig < 0) return { calls: 0, names: ['NO-SUBJECT'] };
  const parEnd = spanOf(b, sig);
  if (parEnd === 'DESYNC') return { calls: 0, names: ['DESYNC'] };
  const open = b.indexOf('{', parEnd);
  const tryAt = b.indexOf('try', open);
  const region = b.slice(open + 1, tryAt);
  const names = [...region.matchAll(/\b([A-Za-z_$][\w$.]*)\s*\(/g)]
    .map((m) => m[1])
    .filter((n) => !/^(if|for|while|switch|catch|return|typeof|function)$/.test(n));
  return { calls: names.length, names, regionLines: [lineOf(src, open), lineOf(src, tryAt)] };
}

function handlerTryCount(src, routePath) {
  if (CRIPPLE === 'notryscan') return 0;
  const b = blanked(src);
  const at = src.indexOf(routePath);
  if (at < 0) return -1;
  // Handler body: from the route declaration's own paren span start to its end.
  const end = spanOf(b, b.indexOf('(', b.lastIndexOf('app.post', at)));
  if (end === 'DESYNC') return -1;
  const body = b.slice(at, end);
  return [...body.matchAll(/\btry\s*\{/g)].length;
}

// ── drive ─────────────────────────────────────────────────────────────────

const header = `unit-660 reach census — CRIPPLE=${CRIPPLE || '(none)'}`;
console.log(header);
console.log('='.repeat(header.length));

// control row
const fixtureSrc = CRIPPLE === 'blankfixture' ? '' : readHere(FIXTURE);
const EXPECTED = {
  'KP-BARE': 'BARE', 'KP-WRAPPED': 'WRAPPED', 'KP-OTHERWRAP': 'BARE',
  'KP-MULTILINE': 'WRAPPED', 'KP-AFTERSPAN': 'BARE',
  'KN-COMMENT': 'EXCLUDED', 'KN-IMPORT': 'EXCLUDED',
};
const fx = sitesIn('fixture', fixtureSrc);
// Each fixture cell is identified by the comment line naming it, which sits
// above its member; the member is the next site at a greater line number.
const cellLines = {};
for (const m of fixtureSrc.matchAll(/cell (K[PN]-[A-Z]+)/g)) {
  const name = m[1];
  if (!(name in cellLines)) cellLines[name] = lineOf(fixtureSrc, m.index);
}
let ctlOk = 0, ctlTotal = 0;
const ctlRows = [];
for (const [cell, want] of Object.entries(EXPECTED)) {
  ctlTotal++;
  const declaredAt = cellLines[cell];
  let got;
  if (declaredAt === undefined) got = 'NO-CELL';
  else if (want === 'EXCLUDED') {
    const inWindow = fx.sites.filter((s) => s.line >= declaredAt && s.line <= declaredAt + 1);
    got = inWindow.length === 0 ? 'EXCLUDED' : `COUNTED(${inWindow.length})`;
  } else {
    const after = fx.sites.filter((s) => s.line > declaredAt).sort((a, b) => a.line - b.line)[0];
    got = after ? (after.wrapped ? 'WRAPPED' : 'BARE') : 'NO-MEMBER';
  }
  const ok = got === want;
  if (ok) ctlOk++;
  ctlRows.push(`  ${ok ? 'ok  ' : 'FAIL'} ${cell.padEnd(13)} want ${want.padEnd(9)} got ${got}`);
}
console.log(`\nCONTROL FIXTURE  ${ctlOk}/${ctlTotal} cells correct`);
for (const r of ctlRows) console.log(r);
if (fx.desync) console.log(`  DESYNC in fixture: ${fx.desync} span(s) never closed`);

// Reader 1 over the live route files
let sites = [];
let desync = 0;
for (const f of ROUTE_FILES) {
  const r = sitesIn('routes/' + f.split('/').pop(), read(f));
  sites = sites.concat(r.sites);
  desync += r.desync;
}
const wrapped = sites.filter((s) => s.wrapped);
const bare = sites.filter((s) => !s.wrapped);
console.log(`\nREADER 1 — call sites in the two route files`);
for (const s of sites.sort((a, b) => (a.file + String(a.line).padStart(5, '0')).localeCompare(b.file + String(b.line).padStart(5, '0')))) {
  console.log(`  ${s.wrapped ? 'WRAPPED' : 'BARE   '}  ${s.file}:${s.line}  ${s.name}`);
}
console.log(`  TOTAL ${sites.length} · WRAPPED ${wrapped.length} · BARE ${bare.length} · desync ${desync}`);
if (desync) {
  console.log('  REFUSING: a span never closed, so "wrapped" cannot be trusted.');
  process.exitCode = 2;
}

// Reader 2 over his test file
const pairs = armPairs(read(TEST_FILE));
const armedSites = new Set();
console.log(`\nREADER 2 — route arms in unit659-…test.ts`);
for (const p of pairs) {
  const s = siteFor(p, sites);
  if (s) armedSites.add(`${s.file}:${s.line}`);
  console.log(`  route=${String(p.route).padEnd(11)} mode=${String(p.mode).padEnd(11)} mention=${p.mention ? 'Y' : 'N'} -> ${s ? s.file + ':' + s.line : 'NO-SITE'}`);
}
const allSites = sites.map((s) => `${s.file}:${s.line}`);
const unarmed = allSites.filter((k) => !armedSites.has(k));
const uncured = bare.map((s) => `${s.file}:${s.line}`);
console.log(`  arms ${pairs.length} · sites armed ${armedSites.size} of ${sites.length}`);
console.log(`  UNARMED (${unarmed.length}): ${unarmed.join(' ') || '(none)'}`);
console.log(`  UNCURED (${uncured.length}): ${uncured.join(' ') || '(none)'}`);

// Reader 3 over client.ts and the route handler
const pt = pretry(read(CLIENT_FILE));
const htc = handlerTryCount(read('packages/server/src/routes/messages.ts'), "app.post('/channels/:channelId/regenerate'");
console.log(`\nREADER 3 — the uncovered path's hazard surface`);
console.log(`  streamClaudeRoundtable pre-try calls: ${pt.calls}${pt.regionLines ? ` (lines ${pt.regionLines[0]}–${pt.regionLines[1]})` : ''}`);
console.log(`  names: ${pt.names.join(', ') || '(none)'}`);
console.log(`  enclosing try in the regenerate handler: ${htc}`);

// ── predictions, graded ───────────────────────────────────────────────────

const p1want = { total: 7, wrapped: 6, bare: 1, at: 'routes/messages.ts:419' };
const p1 = {
  total: sites.length === p1want.total,
  wrapped: wrapped.length === p1want.wrapped,
  bare: bare.length === p1want.bare,
  at: uncured.length === 1 && uncured[0] === p1want.at && bare[0]?.name === 'streamClaudeRoundtable',
};
const p1fields = Object.values(p1).filter(Boolean).length;

const p3a = unarmed.length >= 2;
const p3b = uncured.length === 1;
const p3c = uncured.every((k) => unarmed.includes(k));
const p3ungradeable = uncured.length === 0;

console.log(`\nPREDICTIONS`);
console.log(`  P1 (control) ${p1fields === 4 ? 'AGREE 4/4' : `DISAGREE ${p1fields}/4`} — total ${sites.length}(want 7) wrapped ${wrapped.length}(6) bare ${bare.length}(1) at ${uncured[0] ?? '-'}(messages.ts:419)`);
console.log(`  P2 ${armedSites.size === 4 ? 'HIT' : 'REFUTED'} — armed ${armedSites.size}, want 4`);
console.log(`  P3 ${p3ungradeable ? 'UNGRADEABLE (uncured set declared empty)' : (p3a && p3b && p3c ? 'HIT' : 'REFUTED')} — |unarmed|>=2 ${p3a} · |uncured|==1 ${p3b} · uncured⊆unarmed ${p3c}`);
console.log(`  P4 ${pt.calls >= 1 ? 'HIT' : 'REFUTED'} — pre-try calls ${pt.calls}, want >=1`);
console.log(`  P5 ${htc === 0 ? 'HIT' : 'REFUTED'} — handler try count ${htc}, want 0`);

console.log(`\nVERDICT LINE  [${CRIPPLE || 'none'}]  controls ${ctlOk}/${ctlTotal} · sites ${sites.length} · wrapped ${wrapped.length} · bare ${bare.length} · armed ${armedSites.size} · unarmed ${unarmed.length} · uncured ${uncured.length} · pretry ${pt.calls} · handlertry ${htc}`);
