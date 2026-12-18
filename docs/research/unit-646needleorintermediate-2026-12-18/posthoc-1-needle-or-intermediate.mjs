#!/usr/bin/env node
/**
 * unit-646 POSTHOC 1 — committed before it runs, with the hand map SEALED below.
 *
 * The map was authored by reading `captures/the-27.out` — each row's declaration at its own line
 * number plus every consumer of the identifier in its own file — and, for the three rows whose RHS
 * continues onto a following line (5, 6, 11), by reading those lines directly from source. It is
 * written into this docblock BEFORE this file is committed, so it cannot be tuned to the count.
 *
 * THE RULE, as registered in PRE-REGISTRATION §1:
 *   NEEDLE        the declared value is a string this instrument searches FOR in some subject
 *   INTERMEDIATE  the value is produced BY reading a subject — a match, a slice, a file read, a
 *                 filtered list of found sites
 *   NEITHER       a path, a regex, a count, a flag — an answer in neither limb
 *
 * SEALED MAP (row number from the-27.out · class · reason):
 *    1 INTERMEDIATE  HEAD_RE.exec(KP_NEG)?.[1] — a match result
 *    2 INTERMEDIATE  sliceOnce('chore(internal)') — a count object; the needle is the inline literal
 *    3 INTERMEDIATE  oldestOf(POP_PIN, KP_PATH) — a commit SHA read out of git
 *    4 NEITHER       boolean verdict (kpNegPin !== null && ===)
 *    5 NEITHER       SUBJECT FIXTURE — a hand-typed source line regexes are tested AGAINST
 *    6 NEITHER       SUBJECT FIXTURE — same shape, the corrected P11 twin
 *    7 INTERMEDIATE  indices of the MOVABLE_WIDE arms that fired
 *    8 INTERMEDIATE  same, for the V1 control
 *    9 INTERMEDIATE  classifySite(...) over a subject text
 *   10 NEITHER       REGEX LITERAL /no frozen|.../i — registered NEITHER; ROLE is needle (see below)
 *   11 INTERMEDIATE  preDriveSilent.filter(...) — a derived list of paths (RHS on line 218)
 *   12 INTERMEDIATE  readSrc('scripts/lib/strip-source.mjs') — a subject read from disk
 *   13 INTERMEDIATE  declared `null`, assigned `d.name` at :280 — derived, and ONLY the consumer says so
 *   14 NEITHER       a reason string ('subject unreadable' / 'selector matched no plain declaration')
 *   15 NEITHER       boolean verdict; the inline template literal is the subject fixture
 *   16 NEITHER       a line number (160)
 *   17 NEEDLE        ['F6-config-get-is-a-read','F7-status-short','F9-comment-only'], consumed by
 *                    NEGATIVES.includes(r.id) — ONE binding, THREE needles
 *   18 NEITHER       a running count (`let kpNeg = 0`); the needle is KP_NEG, declared elsewhere
 *   19 NEEDLE        members[0].slug + 'zz' — pushed as a needle and looked up via hits.get(KPNEG),
 *                    and DERIVED from a read. Provenance and role point OPPOSITE ways (see below)
 *   20 NEITHER       a Levenshtein distance — a metric
 *   21 INTERMEDIATE  findTok(KPNEG) — a found-token record
 *   22 NEITHER       a file PATH built with join() — the exact shape of unit-644's row C
 *   23 INTERMEDIATE  flagged.filter(...) — a derived subset of found sites
 *   24 INTERMEDIATE  flaggedCode.filter(...) — same, one cell over
 *   25 INTERMEDIATE  pathish[0].head — derived; its VALUE is path-shaped (see below)
 *   26 NEITHER       REGEX LITERAL /(NEG|Neg)/ — my own census 2. ROLE is needle
 *   27 NEITHER       REGEX LITERAL /(NEG|Neg)/ — my own census 1. ROLE is needle
 *
 * TWO READINGS REPORTED, NEITHER PREFERRED. Rows 10, 26, 27 are regex literals: the registered rule
 * puts them in NEITHER (the key's class is string literals), their ROLE is a needle. Both totals are
 * printed. Rows 19 and 25 are rows where provenance and role, or provenance and value, disagree;
 * they are named, not resolved.
 *
 * REFUSALS. Exits non-zero unless (a) the three classes sum to the row count the extractor cut and
 * (b) the map covers exactly the rows the capture names, 1..N with no gap and no extra. A map that
 * cannot refuse is a hand-typed count.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(104)); out(t); out('='.repeat(104)); };

// row -> [class, reason, roleIsNeedle]
const MAP = new Map([
  [1, ['INTERMEDIATE', 'match result', false]],
  [2, ['INTERMEDIATE', 'count object; needle is the inline literal', false]],
  [3, ['INTERMEDIATE', 'commit SHA out of git', false]],
  [4, ['NEITHER', 'boolean verdict', false]],
  [5, ['NEITHER', 'subject fixture — a source line tested against', false]],
  [6, ['NEITHER', 'subject fixture — corrected P11 twin', false]],
  [7, ['INTERMEDIATE', 'indices of arms that fired', false]],
  [8, ['INTERMEDIATE', 'indices of arms that fired (V1)', false]],
  [9, ['INTERMEDIATE', 'classifySite over a subject', false]],
  [10, ['NEITHER', 'regex literal', true]],
  [11, ['INTERMEDIATE', 'derived list of paths', false]],
  [12, ['INTERMEDIATE', 'subject read from disk', false]],
  [13, ['INTERMEDIATE', 'null at decl, derived at the consumer', false]],
  [14, ['NEITHER', 'reason string', false]],
  [15, ['NEITHER', 'boolean verdict', false]],
  [16, ['NEITHER', 'line number', false]],
  [17, ['NEEDLE', 'array of three ids, consumed by .includes', false]],
  [18, ['NEITHER', 'running count', false]],
  [19, ['NEEDLE', 'constructed needle, DERIVED provenance', false]],
  [20, ['NEITHER', 'distance metric', false]],
  [21, ['INTERMEDIATE', 'found-token record', false]],
  [22, ['NEITHER', 'file path', false]],
  [23, ['INTERMEDIATE', 'derived subset of found sites', false]],
  [24, ['INTERMEDIATE', 'derived subset of found sites', false]],
  [25, ['INTERMEDIATE', 'derived; value is path-shaped', false]],
  [26, ['NEITHER', 'regex literal (my census 2)', true]],
  [27, ['NEITHER', 'regex literal (my census 1)', true]],
]);

const CAP = 'docs/research/unit-646needleorintermediate-2026-12-18/captures/the-27.out';
const cap = readFileSync(join(ROOT, CAP), 'utf8').split('\n');
const rows = [];
for (const l of cap) {
  const m = /^\[(\d+)\/(\d+)\]\s+(\S+):(\d+)\s+ident=(\S+)\s+kind=(\S+)(\s+IN-13)?\s*$/.exec(l);
  if (m) rows.push({ i: Number(m[1]), n: Number(m[2]), rel: m[3], no: Number(m[4]), ident: m[5], kind: m[6] });
}

rule('(R) REFUSAL GATE');
out(`  rows the extractor's capture names: ${rows.length}`);
out(`  rows the sealed map covers:        ${MAP.size}`);
const declaredN = rows.length ? rows[0].n : 0;
const gaps = rows.filter((r) => !MAP.has(r.i)).map((r) => r.i);
const extras = [...MAP.keys()].filter((k) => !rows.some((r) => r.i === k));
if (!rows.length || rows.length !== declaredN || gaps.length || extras.length) {
  console.error(`REFUSED: rows=${rows.length} declaredN=${declaredN} uncovered=[${gaps}] extra=[${extras}]`);
  process.exit(3);
}
out('  OK — 1..N with no gap and no extra; every row carries a sealed class.');

rule('(1) NEEDLE OR INTERMEDIATE — the read unit-644 refused to give a count for');
const tally = { NEEDLE: 0, INTERMEDIATE: 0, NEITHER: 0 };
for (const r of rows) {
  const [cls, why, roleNeedle] = MAP.get(r.i);
  tally[cls]++;
  out(`  ${String(r.i).padStart(2)}  ${cls.padEnd(13)} ${roleNeedle ? '(role: NEEDLE) ' : ''}${r.ident.padEnd(20)} ${why}`);
}
const sum = tally.NEEDLE + tally.INTERMEDIATE + tally.NEITHER;
out();
out(`  NEEDLE ${tally.NEEDLE} · INTERMEDIATE ${tally.INTERMEDIATE} · NEITHER ${tally.NEITHER}   SUM ${sum} of ${rows.length}`);
if (sum !== rows.length) { console.error(`REFUSED: classes sum to ${sum}, not ${rows.length}`); process.exit(4); }

rule('(2) THE SECOND READING, PRINTED RATHER THAN PREFERRED');
const roleRows = rows.filter((r) => MAP.get(r.i)[2]);
out(`  rows whose FORM is a regex literal but whose ROLE is a needle: ${roleRows.length}  (${roleRows.map((r) => r.i).join(', ')})`);
out(`  under the registered rule : NEEDLE ${tally.NEEDLE} · INTERMEDIATE ${tally.INTERMEDIATE} · NEITHER ${tally.NEITHER}`);
out(`  under a ROLE-based rule   : NEEDLE ${tally.NEEDLE + roleRows.length} · INTERMEDIATE ${tally.INTERMEDIATE} · NEITHER ${tally.NEITHER - roleRows.length}`);
out('  Both are true of the same 27 rows. The registered rule is the one unit-644\'s figure must be');
out('  read under; the role rule is the one a reader asking "what does this corpus search for" wants.');

rule('(3) ROWS WHERE TWO OF THE THREE AXES DISAGREE — named, not resolved');
out('  19  KPNEG = members[0].slug + \'zz\'   provenance DERIVED, role NEEDLE. The two values of the');
out('      needle/intermediate question are NOT mutually exclusive: this row is both.');
out('  25  FILTER_KPNEG = pathish[0].head    provenance DERIVED, value a PATH. By provenance it is an');
out('      intermediate; by value it is unit-644 row C\'s class, the one the key has no value for.');
out('  13  kpNegName = null                  the DECLARATION says nothing; only the consumer at :280');
out('      makes it derived. A census that reads declarations alone cannot class this row at all.');

rule('(4) WHAT THIS MEANS FOR W1 AS A "WIDER GATE"');
out(`  Of the ${rows.length} rows W1 adds that census 1 could not reach, ${tally.NEEDLE} are needles under the`);
out(`  registered rule and ${tally.NEEDLE + roleRows.length} under the role rule. ${tally.INTERMEDIATE} are derived intermediates and ${tally.NEITHER} are in`);
out('  neither limb. So W1 does not widen the gate: it CHANGES THE CLASS, which is what unit-644');
out('  claimed without a count. This cell is that count.');

rule('(5) LIMITS');
out('  - The map is a READING, authored by one seat (mine), over rows two of which are my own censuses.');
out('    It is not a blind gate and is not claimed as one.');
out('  - The consumer scan behind it is a containment match on the identifier: over-collected on');
out('    purpose, declared in PRE-REGISTRATION §3, not filtered.');
out('  - Three rows (5, 6, 11) have their RHS on the line AFTER the declaration; those three were read');
out('    from source directly, which the-27.out does not show. Named here so a re-reader checks them.');
out('  - This cell is a member of no population it counts: the 27 are cut from unit-644\'s capture.');
