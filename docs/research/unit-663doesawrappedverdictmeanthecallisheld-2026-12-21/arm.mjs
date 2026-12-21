#!/usr/bin/env node
/**
 * unit-663 arm — does a `WRAPPED` verdict from `scripts/verify-launch-turn-reach.mjs` mean the
 * streamer call is actually HELD by `launchTurn`?
 *
 * Drives P1, P2, P3, P4 and P6 of `PREREG.md`. P5 (the runtime half) is a separate vitest arm,
 * `held.test.ts`, because it needs the real `launchTurn` with its two db imports mocked.
 *
 * ## Restoration discipline
 *
 * The subject file's `git hash-object` is taken BEFORE the first cripple and compared after every
 * restore. A restore is claimed only on byte-identity against that pre-action baseline — never on
 * "the checkout command exited 0". Every cripple is also asserted to match EXACTLY ONCE before it
 * is applied: `messages.ts` carries a second, near-identical concise-arrow site at :132 whose only
 * difference is its indentation, and a sloppy replace would cripple two sites while claiming one.
 *
 * ## Why the cripples are applied to the real file rather than a scratch copy
 *
 * The gate resolves its root with `git rev-parse --show-toplevel` and lists files with
 * `git ls-files`, so a scratch copy outside a work tree is not a population it can read at all, and
 * a scratch clone inside this worktree would be a second repo whose lifecycle scripts run against
 * the real one. The cripple-and-restore pattern is the one Daedalus used for this gate's own known
 * positive, and it is checked here rather than trusted.
 */

import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const SUBJECT = 'packages/server/src/routes/messages.ts';
const ABS = path.join(ROOT, SUBJECT);
const GATE = 'scripts/verify-launch-turn-reach.mjs';

const OUT = [];
const log = (s = '') => {
  OUT.push(s);
  console.log(s);
};

function stamp() {
  return execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], {
    encoding: 'utf8',
    env: { ...process.env, TZ: 'America/Los_Angeles' },
  }).trim();
}

function hashSubject() {
  return execFileSync('git', ['hash-object', SUBJECT], { encoding: 'utf8', cwd: ROOT }).trim();
}

/** Run a command, capturing stdout+stderr and the real exit code rather than throwing. */
function run(cmd, args) {
  try {
    const stdout = execFileSync(cmd, args, { encoding: 'utf8', cwd: ROOT, stdio: 'pipe' });
    return { code: 0, out: stdout };
  } catch (err) {
    return {
      code: typeof err.status === 'number' ? err.status : -1,
      out: `${err.stdout ?? ''}${err.stderr ?? ''}`,
    };
  }
}

const gate = () => run('node', [GATE]);
const typecheck = () => run('npm', ['run', 'typecheck']);

// ── The three forms of the site at messages.ts:198 ────────────────────────────────────────────
// Matched with their own leading newline + indentation so the near-identical site at :132 (six
// spaces of indent, inside the @mention branch) cannot be hit by accident.

const LIVE = `
    launchTurn(assistant.assistantMessageId, () =>
      streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt));
`;

/** P2: the wrapper removed entirely. Daedalus's own known positive, reproduced here. */
const BARE = `
    streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt);
`;

/** P3/P4: lexically inside the wrapper's parens, but the promise is never returned to it. */
const ASYNC_BLOCK = `
    launchTurn(assistant.assistantMessageId, async () => {
      streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt);
    });
`;

/** P4's negative control: the same shape without \`async\`, which returns \`void\`. */
const VOID_BLOCK = `
    launchTurn(assistant.assistantMessageId, () => {
      streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt);
    });
`;

const BASELINE = hashSubject();
const ORIGINAL = fs.readFileSync(ABS, 'utf8');

function occurrences(hay, needle) {
  let n = 0;
  let from = 0;
  for (;;) {
    const at = hay.indexOf(needle, from);
    if (at === -1) return n;
    n++;
    from = at + needle.length;
  }
}

function cripple(replacement, label) {
  const src = fs.readFileSync(ABS, 'utf8');
  const hits = occurrences(src, LIVE);
  if (hits !== 1) {
    throw new Error(
      `REFUSED: cripple ${label} expects exactly 1 match of the live site, found ${hits}. ` +
        `Not applied — a cripple that matches twice grades two sites while claiming one.`
    );
  }
  fs.writeFileSync(ABS, src.replace(LIVE, replacement));
}

function restore(label) {
  fs.writeFileSync(ABS, ORIGINAL);
  const after = hashSubject();
  const ok = after === BASELINE;
  log(`  restore after ${label}: ${ok ? 'BYTE-IDENTICAL' : 'MISMATCH'}  ${after}`);
  if (!ok) throw new Error(`RESTORE FAILED after ${label} — baseline ${BASELINE}, now ${after}`);
  return ok;
}

/** Pull the three numbers and the verdict out of a gate run. */
function readGate(res) {
  const found = /call sites found:\s+(\d+)/.exec(res.out)?.[1];
  const wrapped = /WRAPPED\s+(\d+)/.exec(res.out)?.[1];
  const bare = /BARE\s+(\d+)/.exec(res.out)?.[1];
  const bareSites = [...res.out.matchAll(/^ {6}BARE: (\S+)/gm)].map((m) => m[1]);
  return { code: res.code, found, wrapped, bare, bareSites };
}

log(`unit-663 arm — driven ${stamp()}`);
log(`  root      ${ROOT}`);
log(`  subject   ${SUBJECT}`);
log(`  baseline  ${BASELINE}  (git hash-object, taken before any cripple)`);
log(`  git status over packages/ scripts/ at open:`);
const preStatus = run('git', ['status', '--porcelain', '--', 'packages', 'scripts']).out.trim();
log(preStatus ? preStatus.replace(/^/gm, '      ') : '      (clean)');
log('');

const results = {};

// ── P1 — uncrippled control ──────────────────────────────────────────────────────────────────
{
  const g = readGate(gate());
  results.P1 = g;
  log(`P1  uncrippled   exit=${g.code} found=${g.found} wrapped=${g.wrapped} bare=${g.bare}`);
  const p1a = g.code === 0 && g.bare === '0';
  const p1b = Number(g.found) >= 7;
  log(`    P1a drift-invariant (exit 0, BARE 0): ${p1a ? 'HIT' : 'MISS'}`);
  log(`    P1b drift-sensitive (found >= 7):     ${p1b ? 'HIT' : 'MISS'}   found=${g.found}`);
}

// ── P2 — known positive, wrapper removed at :198 ─────────────────────────────────────────────
{
  cripple(BARE, 'P2/bare');
  const g = readGate(gate());
  results.P2 = g;
  log('');
  log(`P2  wrapper off  exit=${g.code} found=${g.found} wrapped=${g.wrapped} bare=${g.bare}`);
  log(`    named bare site(s): ${g.bareSites.join(', ') || '(none)'}`);
  const hit =
    g.code === 1 && g.bare === '1' && g.bareSites.some((s) => s.includes('routes/messages.ts'));
  log(`    P2 (exit 1, BARE 1, names messages.ts): ${hit ? 'HIT' : 'MISS'}`);
  restore('P2/bare');
}

// ── P3 — the headline: lexically wrapped, never returned ─────────────────────────────────────
{
  cripple(ASYNC_BLOCK, 'P3/async-block');
  const g = readGate(gate());
  results.P3 = g;
  log('');
  log(`P3  async block  exit=${g.code} found=${g.found} wrapped=${g.wrapped} bare=${g.bare}`);
  const hit = g.code === 0 && g.bare === '0' && g.found === results.P1.found;
  log(`    P3 (gate GREEN on a call it cannot hold): ${hit ? 'HIT' : 'MISS'}`);

  // ── P4 — compiler half, same crippled tree ─────────────────────────────────────────────────
  const t = typecheck();
  results.P4 = { code: t.code };
  const errLines = t.out.split('\n').filter((l) => /error TS\d+/.test(l));
  log(`P4  typecheck on the SAME tree: exit=${t.code}  "error TS" lines=${errLines.length}`);
  for (const l of errLines.slice(0, 6)) log(`      ${l.trim()}`);
  log(`    P4 (compiler does NOT close this direction): ${t.code === 0 ? 'HIT' : 'MISS'}`);
  fs.writeFileSync(
    path.join(import.meta.dirname, 'captures', 'P4-typecheck-async-block.out'),
    t.out
  );
  restore('P3/async-block');
}

// ── P4's negative control — the non-async form must FAIL typecheck ───────────────────────────
{
  cripple(VOID_BLOCK, 'P4neg/void-block');
  const t = typecheck();
  results.P4neg = { code: t.code };
  const errLines = t.out.split('\n').filter((l) => /error TS\d+/.test(l));
  log('');
  log(`P4n void block   typecheck exit=${t.code}  "error TS" lines=${errLines.length}`);
  for (const l of errLines.slice(0, 6)) log(`      ${l.trim()}`);
  log(`    P4neg (control: non-async form IS rejected): ${t.code !== 0 ? 'HIT' : 'MISS'}`);
  fs.writeFileSync(
    path.join(import.meta.dirname, 'captures', 'P4neg-typecheck-void-block.out'),
    t.out
  );
  restore('P4neg/void-block');
}

// ── P6 — scope census, read-only ─────────────────────────────────────────────────────────────
{
  const all = run('git', [
    'grep',
    '-n',
    '-E',
    'streamClaude\\(|streamClaudeRoundtable\\(',
    '--',
    '.',
  ]).out
    .split('\n')
    .filter(Boolean);
  const outside = all.filter((l) => !l.startsWith('packages/server/src/'));
  const outsideNonTest = outside.filter((l) => !l.includes('__tests__'));
  log('');
  log(`P6  tracked lines matching a streamer call ANYWHERE: ${all.length}`);
  log(`    outside the gate's scope (packages/server/src/): ${outside.length}`);
  log(`    …of those, outside __tests__ as well:            ${outsideNonTest.length}`);
  for (const l of outsideNonTest) log(`      ${l.split(':').slice(0, 2).join(':')}`);
  log(`    P6 (0 production sites outside scope): ${outsideNonTest.length === 0 ? 'HIT' : 'MISS'}`);
  fs.writeFileSync(
    path.join(import.meta.dirname, 'captures', 'P6-census-all-matches.out'),
    all.join('\n') + '\n'
  );
}

// ── Final restoration check ──────────────────────────────────────────────────────────────────
const finalHash = hashSubject();
const finalStatus = run('git', ['status', '--porcelain', '--', 'packages', 'scripts']).out.trim();
log('');
log(`FINAL  subject hash ${finalHash}  ${finalHash === BASELINE ? 'BYTE-IDENTICAL' : 'MISMATCH'}`);
log(`FINAL  git status over packages/ scripts/:`);
log(finalStatus ? finalStatus.replace(/^/gm, '      ') : '      (clean)');

log('');
log(
  `U663 VERDICT LINE  P1a=${results.P1.code === 0 && results.P1.bare === '0' ? 'HIT' : 'MISS'}` +
    ` P1b=${Number(results.P1.found) >= 7 ? 'HIT' : 'MISS'}` +
    ` P2=${results.P2.code === 1 && results.P2.bare === '1' ? 'HIT' : 'MISS'}` +
    ` P3=${results.P3.code === 0 && results.P3.bare === '0' ? 'HIT' : 'MISS'}` +
    ` P4=${results.P4.code === 0 ? 'HIT' : 'MISS'}` +
    ` P4neg=${results.P4neg.code !== 0 ? 'HIT' : 'MISS'}` +
    ` · restored=${finalHash === BASELINE} · tree-clean=${finalStatus === ''}`
);
log(`  (P5 — whether the P3 shape is actually unheld at runtime — is in held.test.ts, not here.)`);
log(`  closed ${stamp()}`);

fs.writeFileSync(path.join(import.meta.dirname, 'captures', 'ARM.out'), OUT.join('\n') + '\n');
