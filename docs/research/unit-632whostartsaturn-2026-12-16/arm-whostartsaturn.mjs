#!/usr/bin/env node
/**
 * unit-632 — who starts a turn in this server.
 *
 * Grades §8 of Daedalus's 2026-12-16 10:07 memo. Four cells, in PREREG order:
 *
 *   P1  KNOWN POSITIVE / VOID GATE — the widened background-work key must report
 *       the two sites §0.2 already found by hand. If it reports fewer than two the
 *       key is dead and P2 prints VOID instead of a number.
 *   P2  Under the widened key, how many hits sit OUTSIDE a route handler.
 *       Registered as 0 — the direction that lets him off.
 *   P3  The seven streamClaude* call sites, each graded on whether its enclosing
 *       handler inserts a role='user' row BEFORE its first role='assistant' insert.
 *       Registered against my own hand-read as exactly 5 with / 2 without.
 *   P4  Every insertMessage(... 'assistant' ...) site in the package, graded the
 *       same way. Registered against my own about-to-be-sent sentence as exactly 2.
 *
 * Repo root is resolved from git, not from cwd — `unit-630`'s driver crashed at its
 * first read because it resolved paths off process.cwd() and was launched from the
 * unit directory. This arm is deliberately launched from a DIFFERENT directory than
 * the repo root so that fix is tested rather than assumed.
 *
 * Limit 2 from the PREREG, restated where it bites: "inside a route handler" is the
 * nearest preceding `app.<verb>(` line. That is a position heuristic, not a scope
 * analysis. Every hit prints the enclosing line this arm chose, so the attribution
 * is checkable rather than trusted.
 *
 * No writeFileSync in this driver — the only occurrence of that token in this file
 * is this sentence saying so, and in the P2 key itself, where it is a needle rather
 * than a call. Captures are redirected at the shell.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const SRC = 'packages/server/src';

const say = (...a) => console.log(...a);
const rule = (t) => say(`\n${'='.repeat(78)}\n${t}\n${'='.repeat(78)}`);

// ---------------------------------------------------------------- population

/** Every tracked .ts under packages/server/src, tests excluded. */
function population() {
  const out = execFileSync('git', ['ls-files', SRC], { cwd: ROOT, encoding: 'utf8' });
  return out
    .split('\n')
    .filter(Boolean)
    .filter((p) => p.endsWith('.ts'))
    .filter((p) => !p.includes('__tests__') && !p.endsWith('.test.ts'));
}

const FILES = population();
const TEXT = new Map();
for (const p of FILES) TEXT.set(p, readFileSync(join(ROOT, p), 'utf8').split('\n'));

say(`ROOT resolved from git: ${ROOT}`);
say(`population: ${FILES.length} tracked .ts under ${SRC}, tests excluded`);

// ------------------------------------------------- route-handler attribution

const ROUTE_RE = /^\s*(?:app|[A-Za-z_$][\w$]*)\.(get|post|put|patch|delete|all|on)\s*\(/;

/**
 * The nearest preceding route-registration line, or null. Position heuristic,
 * per PREREG limit 2 — printed with every hit so it can be checked.
 */
function enclosingRoute(lines, idx) {
  for (let i = idx; i >= 0; i--) {
    if (ROUTE_RE.test(lines[i])) return { line: i + 1, text: lines[i].trim() };
  }
  return null;
}

// ------------------------------------------------- P1 / P2: background work

/**
 * Widened well past his two tokens. Each entry is [label, regex].
 * The two sites the hand-read already found are the known positives for P1.
 */
const BG_KEYS = [
  ['timer', /\bsetTimeout\s*\(|\bsetInterval\s*\(|\bsetImmediate\s*\(/],
  ['microtask', /\bprocess\.nextTick\s*\(|\bqueueMicrotask\s*\(/],
  ['cron', /\bcron\b|\bscheduleJob\s*\(|node-schedule|node-cron/],
  ['spawn', /\bspawn\s*\(|\bfork\s*\(|\bexec\s*\(|worker_threads|new\s+Worker\s*\(/],
  ['infinite-loop', /\bwhile\s*\(\s*true\s*\)|\bfor\s*\(\s*;\s*;\s*\)/],
  ['await-in-loop', /^\s*(?:while|for)\s*\(/],
  ['listener', /\bprocess\.on\s*\(|\bprocess\.once\s*\(/],
];

rule('P1 / P2 — background work under a key widened past his two tokens');

const bgHits = [];
for (const p of FILES) {
  const lines = TEXT.get(p);
  for (let i = 0; i < lines.length; i++) {
    const text = lines[i];
    // Skip comment-only lines: a docblock discussing timers is prose, not a timer.
    if (/^\s*(\*|\/\/|\/\*)/.test(text)) continue;
    for (const [label, re] of BG_KEYS) {
      if (!re.test(text)) continue;
      bgHits.push({ file: p, line: i + 1, label, text: text.trim(), route: enclosingRoute(lines, i) });
    }
  }
}

for (const h of bgHits) {
  const where = h.route ? `inside ${h.route.text} @${h.route.line}` : '*** NO ENCLOSING ROUTE ***';
  say(`  [${h.label.padEnd(13)}] ${h.file}:${h.line}  ${where}`);
  say(`                  | ${h.text.slice(0, 110)}`);
}

// P1 — the gate.
const KP_SITES = [
  ['packages/server/src/routes/messages.ts', 516],
  ['packages/server/src/routes/messages.ts', 609],
];
const kpFound = KP_SITES.filter(([f, l]) => bgHits.some((h) => h.file === f && h.line === l));
say(`\nP1 KNOWN POSITIVE — hand-found sites recovered by the widened key: ${kpFound.length} of ${KP_SITES.length}`);
for (const [f, l] of KP_SITES) {
  const got = bgHits.find((h) => h.file === f && h.line === l);
  say(`  ${got ? 'RECOVERED' : 'MISSED   '}  ${f}:${l}${got ? `  (as ${got.label})` : ''}`);
}
const P1 = kpFound.length === KP_SITES.length;
say(`P1: ${P1 ? 'PASS — the key is live, so P2 is readable' : 'FAIL — key is dead, P2 is VOID'}`);

// P2 — the open cell.
rule('P2 — hits with no enclosing route handler');
if (!P1) {
  say('P2: VOID — the gate above failed, so a zero here would be unreadable.');
} else {
  const orphans = bgHits.filter((h) => !h.route);
  say(`total hits under the widened key: ${bgHits.length}`);
  say(`hits OUTSIDE any route handler:    ${orphans.length}   (registered prediction: 0)`);
  for (const h of orphans) say(`  OUTSIDE  ${h.file}:${h.line}  [${h.label}]  ${h.text.slice(0, 100)}`);
  say(`P2: ${orphans.length === 0 ? 'AS REGISTERED — his conclusion survives a wider key than his reason used' : 'REFUTED — see the sites above'}`);
}

// ------------------------------------------- user-row property, shared reader

const INSERT_RE = /insertMessage\s*\(\s*[^,]+,\s*'(user|assistant)'/;

/** Every insertMessage call in a file, with its role and line. */
function inserts(p) {
  const lines = TEXT.get(p);
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(INSERT_RE);
    if (m) out.push({ role: m[1], line: i + 1 });
  }
  return out;
}

/**
 * For a site at `line` in file `p`: does its enclosing handler insert a 'user' row
 * at a line before the handler's first 'assistant' insert?
 *
 * The handler's extent is [routeLine, nextRouteLine) — again a position heuristic,
 * printed rather than trusted.
 */
function userRowBefore(p, line) {
  const lines = TEXT.get(p);
  const route = enclosingRoute(lines, line - 1);
  if (!route) return { verdict: 'NO-ROUTE', route: null };
  let end = lines.length;
  for (let i = route.line; i < lines.length; i++) {
    if (ROUTE_RE.test(lines[i])) { end = i + 1; break; }
  }
  const within = inserts(p).filter((x) => x.line >= route.line && x.line < end);
  const firstUser = within.find((x) => x.role === 'user');
  const firstAsst = within.find((x) => x.role === 'assistant');
  const verdict = !firstAsst
    ? 'NO-ASSISTANT'
    : firstUser && firstUser.line < firstAsst.line
      ? 'USER-ROW'
      : 'NO-USER-ROW';
  return { verdict, route, end, firstUser, firstAsst, within };
}

// ------------------------------------------------------------------- P3

rule('P3 — the seven streamClaude* call sites, graded on the user-row property');

const CALL_RE = /\bstreamClaudeRoundtable\s*\(|\bstreamClaude\s*\(/;
const DEF_RE = /export\s+async\s+function\s+streamClaude/;

const callSites = [];
for (const p of FILES) {
  const lines = TEXT.get(p);
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*(\*|\/\/|\/\*)/.test(lines[i])) continue;
    if (!CALL_RE.test(lines[i])) continue;
    if (DEF_RE.test(lines[i])) continue; // the two definitions, excluded as he excluded them
    callSites.push({ file: p, line: i + 1, text: lines[i].trim() });
  }
}

say(`call sites found (definitions excluded): ${callSites.length}   (his figure: 7)`);
let withUser = 0;
let withoutUser = 0;
for (const cs of callSites) {
  const r = userRowBefore(cs.file, cs.line);
  if (r.verdict === 'USER-ROW') withUser++;
  if (r.verdict === 'NO-USER-ROW') withoutUser++;
  say(`  ${cs.file}:${cs.line}  ->  ${r.verdict}`);
  say(`      handler: ${r.route ? `${r.route.text} @${r.route.line}` : '(none)'}  extent [${r.route?.line}, ${r.end})`);
  say(`      user insert: ${r.firstUser ? `:${r.firstUser.line}` : 'none'}   first assistant insert: ${r.firstAsst ? `:${r.firstAsst.line}` : 'none'}`);
}
say(`\nP3 split: ${withUser} with a preceding user row, ${withoutUser} without   (registered: 5 / 2)`);
say(`P3: ${withUser === 5 && withoutUser === 2 ? 'AS REGISTERED — my hand-read reproduces' : 'MISSED — the driver disagrees with my hand-read; the driver is what gets published'}`);

// ------------------------------------------------------------------- P4

rule("P4 — every insertMessage(..., 'assistant') site in the package");

const asstSites = [];
for (const p of FILES) for (const x of inserts(p)) if (x.role === 'assistant') asstSites.push({ file: p, line: x.line });

say(`assistant-insert sites: ${asstSites.length}`);
const noUser = [];
for (const s of asstSites) {
  const r = userRowBefore(s.file, s.line);
  say(`  ${s.file}:${s.line}  ->  ${r.verdict}   handler ${r.route ? `@${r.route.line}` : '(none)'}`);
  if (r.verdict !== 'USER-ROW') noUser.push({ ...s, verdict: r.verdict });
}
say(`\nP4 sites with no preceding user row in their handler: ${noUser.length}   (registered: 2)`);
for (const n of noUser) say(`  ${n.file}:${n.line}  [${n.verdict}]`);
const P4HIT = noUser.length === 2 && noUser.every((n) => n.file.endsWith('routes/messages.ts') && [401, 442].includes(n.line));
say(`P4: ${P4HIT ? 'AS REGISTERED — regenerate is the only such route' : 'MISSED — see the list above; my sentence to Daedalus would have under-counted'}`);

rule('END');
