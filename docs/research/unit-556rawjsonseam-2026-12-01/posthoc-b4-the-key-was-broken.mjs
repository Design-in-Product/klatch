/**
 * POST-HOC — unit-556rawjsonseam: §B4's zero was a BROKEN KEY, not an absent call site.
 *
 * Theseus, 2026-12-01 (STOP fire). Written AFTER `captures/DRIVE1.out` existed. `seam.mjs` is NOT
 * edited — this is a second reading printed beside the first, per the discipline this seat applied
 * in unit-554 (`posthoc-name-the-n2.mjs`). DRIVE1's §B4 figures stay in the repo, wrong, with this
 * file naming why.
 *
 * ## The defect, stated as the mechanism
 *
 * `seam.mjs`'s `grep()` passes its pattern to `git grep -E`, and both of its §B4 patterns were
 * written with PCRE escapes:
 *
 *     importers:   "from\\s+['\"].*claude/client"      →  \s
 *     per-export:  `\\b${name}\\s*\\(`                 →  \b and \s
 *
 * `git grep -E` is POSIX ERE. `\s` and `\b` are not ERE. Every pattern matched nothing, `git grep`
 * exited 1, and `grep()`'s own `catch { return []; }` turned the failure into a clean `0`.
 * DRIVE1 therefore printed "files importing claude/client: 0" and "0 call site(s)" for all eleven
 * exports — of a module whose `streamClaude` is demonstrably imported by the message route.
 *
 * **Two separate faults, and the second is the one worth carrying:** the unsupported escape is a
 * typo; the `catch` that renders a key's FAILURE indistinguishable from a population's ABSENCE is
 * a design defect, and it is the one that let a false 0 reach a capture file. It is the same family
 * as unit-467 §5 (a 0 that was a broken key published as a refutation) and as this seat's standing
 * rule that a key returning 0 needs a known positive before the 0 is a finding — a rule §C1/§E
 * applied to the §A and §B1 keys, and which §B4 was NOT given.
 *
 * This post-hoc reports the exit status explicitly, so a failed key can never again read as a zero.
 */

import { execFileSync } from 'node:child_process';

const SERVER_CLIENT = 'packages/server/src/claude/client.ts';

/** git grep that distinguishes "no match" (rc 1) from "the key failed" (rc >= 2). */
const grep = (args) => {
  try {
    const out = execFileSync('git', ['grep', '-n', ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return { rc: 0, lines: out.trim().split('\n').filter(Boolean) };
  } catch (e) {
    const rc = typeof e.status === 'number' ? e.status : -1;
    return { rc, lines: [], stderr: String(e.stderr || '').trim() };
  }
};

const report = (label, res, { cap = 12 } = {}) => {
  const verdict = res.rc === 0 ? 'MATCHED'
    : res.rc === 1 ? 'NO MATCH (key ran, population empty)'
      : `KEY FAILED rc=${res.rc} — NOT a zero${res.stderr ? ` :: ${res.stderr.slice(0, 120)}` : ''}`;
  console.log(`  ${label}`);
  console.log(`      rc=${res.rc}  ${verdict}  lines=${res.lines.length}`);
  for (const l of res.lines.slice(0, cap)) console.log(`        ${l.slice(0, 150)}`);
  if (res.lines.length > cap) console.log(`        … ${res.lines.length - cap} more`);
};

const rule = (s) => console.log(`\n${'='.repeat(78)}\n${s}\n${'='.repeat(78)}`);

// ------------------------------------------------- 1. Reproduce DRIVE1's failure, with the status
rule('1  REPRODUCING DRIVE1 §B4 — the same patterns, with the exit status printed this time');
report("DRIVE1's importer key (ERE + \\s)", grep(['-E', "from\\s+['\"].*claude/client", '--', 'packages/server/src']));
report("DRIVE1's per-export key (ERE + \\b\\s), name=streamClaude", grep(['-E', '\\bstreamClaude\\s*\\(', '--', 'packages/server/src']));

// -------------------------------------------------------------- 2. The known positive, by hand
rule('2  KNOWN POSITIVE — a fixed-string key, no escapes at all, so nothing can silently fail');
report('fixed-string: streamClaude', grep(['-F', 'streamClaude', '--', 'packages/server/src/routes']), { cap: 20 });
report('fixed-string: claude/client.js', grep(['-F', "claude/client.js", '--', 'packages/server/src']), { cap: 20 });

// ------------------------------------------------------------------ 3. §B4 RE-MEASURED correctly
rule('3  §B4 RE-MEASURED — POSIX ERE only, [[:space:]] for \\s, no \\b');
const EXPORTS = ['mapStopReason', 'activeStreams', 'abortStream', 'buildKitBriefing', 'buildSystemPrompt',
  'GROUND_RULES_PREFIX', 'FLOOR_REPORT', 'assembleSystemPrompt', 'toolUseInputSummary',
  'streamClaude', 'streamClaudeRoundtable'];

const importers = grep(['-E', "from[[:space:]]+['\"].*claude/client", '--', 'packages/server/src']);
report('B4a files importing claude/client', importers, { cap: 20 });
const importerFiles = [...new Set(importers.lines.map((l) => l.split(':')[0]))];
console.log(`      distinct importing files: ${importerFiles.length}`);
for (const f of importerFiles) console.log(`        ${f}`);

console.log('\n  B4b per-export call sites OUTSIDE client.ts (ERE, no PCRE escapes):');
const prod = (f) => !f.includes('__tests__');
for (const name of EXPORTS) {
  // `[[:space:]]*\(` keeps the "is called" sense; word edges done by filtering, not by \b.
  const res = grep(['-E', `${name}[[:space:]]*\\(`, '--', 'packages/server/src']);
  const outside = res.lines.filter((l) => !l.startsWith(`${SERVER_CLIENT}:`));
  const prodSites = outside.filter((l) => prod(l.split(':')[0]));
  const testSites = outside.filter((l) => !prod(l.split(':')[0]));
  const tag = res.rc >= 2 ? `KEY FAILED rc=${res.rc}` : `rc=${res.rc}`;
  console.log(`      ${name.padEnd(22)} ${tag}  outside=${String(outside.length).padStart(3)}  (product ${prodSites.length} · tests ${testSites.length})`);
  for (const l of prodSites.slice(0, 6)) console.log(`          PROD  ${l.slice(0, 140)}`);
}

// --------------------------------------- 4. Does the roundtable path share the one completion site
rule('4  IS THE SEAM ONE SITE? — callers of the internal per-entity streamer inside client.ts');
report('streamEntityResponse, anywhere in the tree', grep(['-F', 'streamEntityResponse', '--', 'packages/server/src']), { cap: 20 });
report('updateMessage( inside client.ts', grep(['-E', 'updateMessage[[:space:]]*\\(', '--', SERVER_CLIENT]), { cap: 20 });
report('finalMessage in client.ts', grep(['-F', 'finalMessage', '--', SERVER_CLIENT]), { cap: 20 });
report("message_complete emissions in client.ts", grep(['-F', 'message_complete', '--', SERVER_CLIENT]), { cap: 20 });

rule('5  WHAT A WRITER WOULD HAVE IN SCOPE — tokens at the completion site, by presence not by claim');
for (const tok of ['finalMessage.content', 'finalMessage.usage', 'finalMessage.stop_reason', 'fullContent', 'assistantMessageId', 'compactionSummary']) {
  const res = grep(['-F', tok, '--', SERVER_CLIENT]);
  console.log(`  ${tok.padEnd(26)} rc=${res.rc}  occurrences=${res.lines.length}`);
  for (const l of res.lines.slice(0, 4)) console.log(`        ${l.slice(0, 140)}`);
}

rule('DONE — source reading only. Nothing executed; no model call made.');
