/**
 * unit-556rawjsonseam — driver for the 13 cells pre-registered at `057f5739`.
 *
 * Theseus, 2026-12-01 (STOP fire). Advances xian's 2026-09-28 raw-JSON ruling
 * (`docs/operations/attention-rollup.md:295`) past unit-467's §4 items 1 and 2.
 *
 * ## Reader choice, and it is the one methodological decision in this file
 *
 * `stripSource(src, /* blankStrings * / false)` — comments blanked, STRING BODIES KEPT.
 *
 * unit-467 arm B used `blankStrings: true`, correctly, because its subject was
 * `messages.create`, a code IDENTIFIER. This unit's §A subject is an HTTP ROUTE, and a route
 * literal lives inside a string by construction: `fetch(`${BASE}/messages`)`. Blanking strings
 * here would return 0 on every file and the 0 would be a broken key, which is the exact defect
 * unit-467 §5 recorded against this seat. Comments still must not vote, so `false`, not "no
 * strip at all".
 *
 * `scripts/lib/strip-source.mjs` was read before this file was written, per this seat's standing
 * rule (check `scripts/lib` before hand-rolling a detector). Nothing here re-implements it.
 *
 * ## Whole-file readings
 *
 * Every key prints EVERY matching line with its 1-based number. unit-467 §2.3 is this seat's own
 * finding that a first-match site column cannot carry a "none of these" claim. Counts below are
 * the length of the printed list.
 *
 * ## No execution
 *
 * Source reading only. A token in live code is not an executed call.
 */

import { readFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const CANDIDATES = [
  'scripts/probe-import-large-session.mts',
  'scripts/probe-round213-reassign-live-http.mts',
  'scripts/probe-round219-files-cap-live-http.mts',
];
const SERVER_CLIENT = 'packages/server/src/claude/client.ts';

const read = (p) => readFileSync(p, 'utf8');
const live = (p) => stripSource(read(p), false);

/** Every line of `text` matching `re`, as {n, text}. Same-length strip keeps numbers valid. */
const hits = (text, re) =>
  text.split('\n')
    .map((t, i) => ({ n: i + 1, t }))
    .filter(({ t }) => re.test(t))
    .map(({ n, t }) => ({ n, t: t.trim() }));

const show = (label, list, { cap = 40 } = {}) => {
  console.log(`  ${label}: ${list.length}`);
  for (const h of list.slice(0, cap)) console.log(`      ${String(h.n).padStart(5)}  ${h.t.slice(0, 150)}`);
  if (list.length > cap) console.log(`      … ${list.length - cap} more not printed (cap ${cap})`);
};

const rule = (s) => console.log(`\n${'='.repeat(78)}\n${s}\n${'='.repeat(78)}`);

// ---------------------------------------------------------------------------- §C3 pin check first
rule('§C3  PIN CHECK — byte sizes against the ls figures in PRE-REGISTRATION §0');
const EXPECTED_BYTES = { [CANDIDATES[0]]: 31365, [CANDIDATES[1]]: 42468, [CANDIDATES[2]]: 42609 };
let pinOk = true;
for (const p of CANDIDATES) {
  const n = statSync(p).size;
  const ok = n === EXPECTED_BYTES[p];
  if (!ok) pinOk = false;
  console.log(`  ${ok ? 'SAME' : 'MOVED'}  ${n} B (registered ${EXPECTED_BYTES[p]})  ${p}`);
}
console.log(`  C3: ${pinOk ? 'UNCHANGED — the pin held' : 'MOVED — every §A figure below is against a different subject than registered'}`);

// ---------------------------------------------------------------------------------- §C1/§C2 keys
const ROUTE_KEY = /\/messages\b/;                       // interpolation-tolerant: anywhere
const ROUTE_LITERAL_KEY = /['"`][^'"`]*\/api\/[^'"`]*messages/; // unit-467 arm B's broken key
const DECOY_KEY = /zzqqx_not_a_real_token/;

rule('§C1/§C2  CONTROLS — run BEFORE the §A verdicts they gate');
let c1Files = 0, c1Cells = 0, c2Files = 0, c2Cells = 0, litFiles = 0, litCells = 0;
for (const p of CANDIDATES) {
  const L = live(p);
  const r = hits(L, ROUTE_KEY), lit = hits(L, ROUTE_LITERAL_KEY), d = hits(L, DECOY_KEY);
  if (r.length) { c1Files++; c1Cells += r.length; }
  if (lit.length) { litFiles++; litCells += lit.length; }
  if (d.length) { c2Files++; c2Cells += d.length; }
}
console.log(`  C1  interpolation-tolerant route key : files ${c1Files}/3 · lines ${c1Cells}`);
console.log(`  C2  decoy key                        : files ${c2Files}/3 · lines ${c2Cells}`);
console.log(`  --  unit-467 arm B's LITERAL key, re-run on this population for contrast: files ${litFiles}/3 · lines ${litCells}`);
console.log(`  C1 verdict: ${c1Cells >= 1 ? 'KEY IS LIVE — §A1 is measurable' : 'KEY IS BROKEN — §A1 must be published as UNMEASURED, not as 0'}`);
console.log(`  C2 verdict: ${c2Cells === 0 ? 'CLEAN — movement in §A is attributable to the token classes' : 'DIRTY — the scan itself moves and §A is uninterpretable'}`);

// --------------------------------------------------------------------------------- §A per-file
const POST_KEY = /method\s*:\s*['"`]POST['"`]|\.post\s*\(/;
const KEYENV_KEY = /ANTHROPIC_API_KEY/;
const SCRUB_KEY = /delete\s+[\w.[\]']*ANTHROPIC_API_KEY|ANTHROPIC_API_KEY\s*:\s*(''|""|``)|ANTHROPIC_API_KEY\s*[:=]\s*['"`][^'"`]*dummy/i;
const REPLYREAD_KEY = /\breply\b|\.content\b|\bassistant\b/;

const perFile = {};
rule('§A  THE THREE CANDIDATES, PER-FILE, WHOLE-FILE READINGS');
for (const p of CANDIDATES) {
  const L = live(p);
  const route = hits(L, ROUTE_KEY);
  const post = hits(L, POST_KEY);
  const keyEnv = hits(L, KEYENV_KEY);
  const scrub = hits(L, SCRUB_KEY);
  const replyRead = hits(L, REPLYREAD_KEY);
  perFile[p] = {
    route: route.length, post: post.length, keyEnv: keyEnv.length,
    scrub: scrub.length, replyRead: replyRead.length,
  };
  console.log(`\n--- ${p}  (${statSync(p).size} B, ${L.split('\n').length} lines) ---`);
  show('A1 route token (/messages, interpolation-tolerant)', route);
  show('A2 POST issued', post);
  show('A3 every ANTHROPIC_API_KEY occurrence', keyEnv);
  show('A3 of those, matching the SCRUB sub-key', scrub);
  show('A4 reply-body read (reply | .content | assistant)', replyRead, { cap: 14 });
}

rule('§A  VERDICT CELLS');
const sat = (f) => perFile[f].route > 0 && perFile[f].post > 0 && perFile[f].scrub === 0;
const A1 = CANDIDATES.filter((f) => perFile[f].route > 0);
const A2 = CANDIDATES.filter((f) => perFile[f].post > 0);
const A3 = CANDIDATES.filter((f) => perFile[f].scrub > 0);
const A4 = CANDIDATES.filter((f) => perFile[f].replyRead > 0);
const A5 = CANDIDATES.filter(sat);
const nm = (l) => l.length ? l.map((f) => f.replace('scripts/probe-', '')).join(', ') : '(none)';
console.log(`  A1 route token            : ${A1.length}/3  registered >= 2   [${nm(A1)}]`);
console.log(`  A2 POST issued            : ${A2.length}/3  registered 3      [${nm(A2)}]`);
console.log(`  A3 scrubs/dummies the key : ${A3.length}/3  registered 1      [${nm(A3)}]`);
console.log(`  A4 reads a reply body     : ${A4.length}/3  registered >= 1   [${nm(A4)}]`);
console.log(`  A5 route AND post AND no-scrub : ${A5.length}/3  registered 2 (round213, round219)   [${nm(A5)}]`);
console.log('  A5 DECLARED LIMIT (registered before this ran): a route token + a POST + an unscrubbed');
console.log('     key is NOT proof the file POSTs a MESSAGE. A5 bounds the population from ABOVE.');

// ---------------------------------------------------------------------------------- §B the seam
rule(`§B  THE SEAM — ${SERVER_CLIENT}, read off the source for the first time`);
const srcRaw = read(SERVER_CLIENT);
const srcLive = stripSource(srcRaw, false);
console.log(`  file: ${statSync(SERVER_CLIENT).size} B, ${srcLive.split('\n').length} lines`);

show('B1a  stop_reason occurrences', hits(srcLive, /stop_reason/));
show('B1b  usage occurrences', hits(srcLive, /\busage\b/));
show('B1c  message_stop / message_delta events', hits(srcLive, /message_stop|message_delta/));
show('B1d  accumulated-text variables assigned', hits(srcLive, /\b(let|const|var)\s+\w*(text|content|accum|buffer|full)\w*\s*[:=]/i), { cap: 30 });
show('B2a  DB / query calls inside client.ts', hits(srcLive, /\bgetDb\b|\bdb\.(prepare|exec|run)\b|from\s+['"].*queries|UPDATE\s|INSERT\s/i), { cap: 30 });
show('B2b  imports in client.ts', hits(srcLive, /^\s*import\s/), { cap: 30 });
show('B3a  channelId / messageId in scope anywhere', hits(srcLive, /channelId|messageId|channel_id|message_id/), { cap: 40 });
show('B5a  raw SDK event object retained (event / chunk / delta pushed or stored)', hits(srcLive, /\b(events|chunks|rawEvents)\b\s*\.\s*push|JSON\.stringify\s*\(\s*(event|chunk)/), { cap: 20 });
show('B5b  for-await over the SDK stream', hits(srcLive, /for\s+await/), { cap: 20 });
show('Bx   exported symbols of client.ts', hits(srcLive, /^\s*export\s+(async\s+)?(function|const|class)\s+\w+/), { cap: 30 });

rule('§B4  CALL SITES of client.ts exports, across packages/server/src');
const grep = (pat) => {
  try {
    return execFileSync('git', ['grep', '-n', '-E', pat, '--', 'packages/server/src'], { encoding: 'utf8' })
      .trim().split('\n').filter(Boolean);
  } catch { return []; }
};
const importers = grep("from\\s+['\"].*claude/client");
console.log(`  B4a  files importing claude/client: ${importers.length}`);
for (const l of importers) console.log(`      ${l.slice(0, 160)}`);
const exportNames = [...srcLive.matchAll(/^\s*export\s+(?:async\s+)?(?:function|const|class)\s+(\w+)/gm)].map((m) => m[1]);
console.log(`  B4b  export names found: ${exportNames.length} [${exportNames.join(', ')}]`);
for (const name of exportNames) {
  const callers = grep(`\\b${name}\\s*\\(`).filter((l) => !l.startsWith(`${SERVER_CLIENT}:`));
  console.log(`      ${name}: ${callers.length} call site(s) outside client.ts`);
  for (const l of callers.slice(0, 8)) console.log(`          ${l.slice(0, 150)}`);
}

rule('§E  KNOWN-POSITIVE REQUIREMENT ON B1');
const b1Signal = hits(srcLive, /stop_reason/).length + hits(srcLive, /message_stop/).length;
console.log(`  stop_reason + message_stop occurrences: ${b1Signal}`);
console.log(`  ${b1Signal > 0
  ? 'KEY IS LIVE — B1 is measurable from the printed lines above.'
  : 'KEY RETURNED 0 — per §E this is published as UNMEASURED/key-failed, never as a finding about the server.'}`);

rule('DONE — every figure above is a SOURCE READING. Nothing was executed; no model call was made.');
