#!/usr/bin/env node
/**
 * unit-695 arm A — does my own 12-26 retraction of the "8 of 14" survive a re-drive?
 *
 * Registered in `PREREG.md` at `e3530942`, committed BEFORE this file existed.
 *
 * ## What is sliced, and from whose bytes
 *
 * Nothing here is re-typed. Two spans are extracted by LINE ANCHOR from the two instruments whose
 * disagreement is the subject, and both sliced sources are printed into the capture:
 *
 *   1. `KEY_T` — from `unit-688/arm-b-terse-form-census.mjs`'s own bytes. The three-field key the
 *      12-25 figure was counted under.
 *   2. the blame/pin CLASSIFIER — from `unit-693/posthoc-blame-vs-pin.mjs`'s own bytes. The key the
 *      12-26 retraction was argued from.
 *
 * `scripts/lib/decl-body.mjs` was checked first and is NOT the right tool here
 * [[feedback_check_lib_before_handrolling_a_detector]]: it slices DECLARATION BODIES by brace
 * balance, and neither span is a declaration body — one is a single `const` line, the other a
 * statement sequence. No brace-balance slicing happens in this file, so
 * `verify-decl-body-slicers` has no population here.
 *
 * ## The reproduction guard
 *
 * The original `arm-b-terse-form-census.mjs` is ALSO run unmodified via `node`, and its printed
 * site list is parsed and compared site-for-site against the sliced reader's. A mismatch ABORTS
 * with exit 1 and every figure is ungraded. A sliced reader that quietly differs from its original
 * measures itself, not the original [[feedback_slicing_the_inputs_but_retyping_the_verdict]].
 *
 * The sliced reader therefore carries arm B's EXACT exclusions (docs/coordination-archive and
 * unit-688's own dir) so the comparison is exact rather than reconciled by an accounting rule.
 * This unit's OWN self-plants are reported as a named, subtracted row instead, with their count
 * printed, per the PREREG's declared limit.
 *
 * ## Verdicts
 *
 * Every P below is computed from the sliced readers' output. No verdict string is typed beside a
 * figure it did not come from.
 *
 * READS ONLY. No fixture is written into the scanned tree by this arm.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const git = (a) => {
  try {
    return execFileSync('git', a, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 });
  } catch {
    return null;
  }
};
const say = (s = '') => console.log(s);

const U688 = 'docs/research/unit-688whichpinspellingisresolvablewithoutahuman-2026-12-25';
const U693 = 'docs/research/unit-693isthedeadpinclasstranslatablefromartefactsthisrepoalreadyholds-2026-12-26';
const SELF = 'docs/research/unit-695istheretractionofmyown8of14itselfreproducible-2026-12-27';

const ARM_B = join(U688, 'arm-b-terse-form-census.mjs');
const POSTHOC = join(U693, 'posthoc-blame-vs-pin.mjs');

let failures = 0;
const fail = (what) => {
  failures++;
  say(`  *** CONTROL FAILED: ${what}`);
};

say('unit-695 arm A — the retraction vs the original, both keys sliced from their own bytes');
say(`HEAD    ${git(['rev-parse', 'HEAD']).trim()}`);
say(`driven  ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);
say(`repo    ${REPO}`);
say();

// ---------------------------------------------------------------------------
// SLICE 1 — KEY_T out of unit-688 arm B's own bytes, by line anchor.
// ---------------------------------------------------------------------------
const armBSrc = readFileSync(join(REPO, ARM_B), 'utf8');
const keyLines = armBSrc.split('\n').filter((l) => l.startsWith('const KEY_T = '));
if (keyLines.length !== 1) {
  say(`ABORT — expected exactly 1 \`const KEY_T = \` line in ${ARM_B}, found ${keyLines.length}`);
  process.exit(1);
}
const KEY_T_SRC = keyLines[0];
const makeKeyT = new Function(`${KEY_T_SRC}\nreturn KEY_T;`);

// ---------------------------------------------------------------------------
// SLICE 2 — the blame/pin classifier out of unit-693's post-hoc own bytes.
// The statement span is anchored on a comment that occurs ONCE; the duplicate copy of the same
// chain inside that file's own control block is deliberately NOT the one taken, and the anchor
// count is asserted rather than assumed [[feedback_a_present_anchor_does_not_mean_an_intact_span]].
// ---------------------------------------------------------------------------
const posthocSrc = readFileSync(join(REPO, POSTHOC), 'utf8');
const START_ANCHOR = '      // Split the capture on the LAST colon:';
const END_ANCHOR = "      else kind = 'OTHER';";
const startHits = posthocSrc.split('\n').filter((l) => l.startsWith(START_ANCHOR)).length;
const endHits = posthocSrc.split('\n').filter((l) => l === END_ANCHOR).length;
if (startHits !== 1) {
  say(`ABORT — start anchor occurs ${startHits}x in ${POSTHOC}, need exactly 1`);
  process.exit(1);
}
if (endHits < 1) {
  say(`ABORT — end anchor absent in ${POSTHOC}`);
  process.exit(1);
}
const sIdx = posthocSrc.indexOf(START_ANCHOR);
const eIdx = posthocSrc.indexOf(END_ANCHOR, sIdx);
if (eIdx === -1) {
  say('ABORT — end anchor does not occur AFTER the start anchor; the span is not intact');
  process.exit(1);
}
const CLASSIFIER_SRC = posthocSrc.slice(sIdx, eIdx + END_ANCHOR.length);

const extLines = posthocSrc.split('\n').filter((l) => l.startsWith('const EXT = '));
if (extLines.length !== 1) {
  say(`ABORT — expected exactly 1 \`const EXT = \` line in ${POSTHOC}, found ${extLines.length}`);
  process.exit(1);
}
const EXT_SRC = extLines[0];
const classify = new Function('after', `${EXT_SRC}\n${CLASSIFIER_SRC}\nreturn kind;`);

say('SLICED SOURCES — printed so the reader can be checked against its original');
say(`  [unit-688 arm B]  ${KEY_T_SRC}`);
say(`  [unit-693 posthoc] ${EXT_SRC}`);
say(`  [unit-693 posthoc] end-anchor copies in file: ${endHits} (the FIRST, after the unique start anchor, is the one sliced)`);
for (const l of CLASSIFIER_SRC.split('\n')) say(`      | ${l}`);
say();

// ---------------------------------------------------------------------------
// CONTROL 1 — slicer KP/KN for KEY_T. A KEY_T that matched a two-field token would be answering
// the post-hoc's question, not arm B's, and P1/P2 would be meaningless.
// ---------------------------------------------------------------------------
say('CONTROL 1 — sliced KEY_T must be the THREE-FIELD key');
const keyCases = [
  ['`abcdef1234:packages/server/src/x.ts:133`', true, 'three fields (pin shape)'],
  ['`abcdef1234:403`', false, 'two fields (blame shape)'],
  ['`abcde:x/y.ts:1`', false, 'only 5 hex'],
];
for (const [text, want, why] of keyCases) {
  const rx = makeKeyT();
  rx.lastIndex = 0;
  const got = rx.test(text);
  const ok = got === want;
  if (!ok) fail(`KEY_T on ${text} -> ${got}, want ${want}`);
  say(`  ${ok ? 'PASS' : 'FAIL'}  ${text.padEnd(46)} match=${String(got).padEnd(5)} want=${String(want).padEnd(5)} ${why}`);
}
say();

// ---------------------------------------------------------------------------
// CONTROL 2 — unit-693's own three classifier controls, carried unmodified.
// ---------------------------------------------------------------------------
say('CONTROL 2 — unit-693 classifier controls, carried verbatim through the SLICED classifier');
const clsCases = [
  ['packages/server/src/routes/messages.ts:133', 'PIN_PATH_AND_LINE'],
  ['403', 'BLAME_LINE_ONLY'],
  ['scripts/lib/recall-tap.mjs', 'PIN_PATH_NO_LINE'],
];
for (const [after, want] of clsCases) {
  const got = classify(after);
  const ok = got === want;
  if (!ok) fail(`classify(${after}) -> ${got}, want ${want}`);
  say(`  ${ok ? 'PASS' : 'FAIL'}  ${after.padEnd(46)} -> ${String(got).padEnd(18)} want ${want}`);
}
say();

// ---------------------------------------------------------------------------
// CONTROL 3 — existence KP/KN through `git cat-file --batch-check`, never `rev-parse --verify`
// (unit-691 §5; adopted as this seat's instrument rule 12-26).
// ---------------------------------------------------------------------------
const exists = (sha) => {
  try {
    const r = execFileSync('git', ['cat-file', '--batch-check'], {
      cwd: REPO,
      input: `${sha}\n`,
      encoding: 'utf8',
    });
    return !/missing|ambiguous/.test(r) ? r.trim() : null;
  } catch {
    return null;
  }
};
say('CONTROL 3 — existence asked with `cat-file --batch-check`');
const headSha = git(['rev-parse', 'HEAD']).trim();
const kpExist = exists(headSha);
const knExist = exists('f'.repeat(40));
if (!kpExist) fail('existence KP: HEAD reported missing');
if (knExist) fail(`existence KN: f*40 reported present (${knExist})`);
say(`  ${kpExist ? 'PASS' : 'FAIL'}  KP HEAD      -> ${kpExist || 'MISSING'}`);
say(`  ${!knExist ? 'PASS' : 'FAIL'}  KN f*40      -> ${knExist || 'MISSING (as wanted)'}`);
say();

// ---------------------------------------------------------------------------
// THE SLICED READER — arm B's exact scope and exact key.
// ---------------------------------------------------------------------------
function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    const rel = relative(REPO, p);
    if (entry.isDirectory()) {
      if (rel === 'docs/coordination-archive') continue;
      if (rel === U688) continue;
      walk(p, out);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(p);
    }
  }
  return out;
}

const files = walk(join(REPO, 'docs')).sort();
const sliced = [];
for (const f of files) {
  const rel = relative(REPO, f);
  const lines = readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    const rx = makeKeyT();
    rx.lastIndex = 0;
    for (const m of line.matchAll(rx)) {
      const [token, sha, path, n] = m;
      sliced.push({ file: rel, citingLine: i + 1, token, sha, path, n: Number(n) });
    }
  });
}

// ---------------------------------------------------------------------------
// REPRODUCTION GUARD — drive the ORIGINAL arm B unmodified and compare site-for-site.
// ---------------------------------------------------------------------------
say('REPRODUCTION GUARD — original `arm-b-terse-form-census.mjs`, run unmodified');
let origOut;
try {
  origOut = execFileSync('node', [join(REPO, ARM_B)], {
    cwd: REPO,
    encoding: 'utf8',
    maxBuffer: 1 << 28,
  });
} catch (e) {
  say(`ABORT — the original arm B did not run: ${e.message}`);
  process.exit(1);
}
const origLines = origOut.split('\n');
const origSites = [];
for (let i = 0; i < origLines.length; i++) {
  const m = origLines[i].match(/^ {2}(docs\/\S+):(\d+)$/);
  if (!m) continue;
  const tokLine = origLines[i + 1] || '';
  const t = tokLine.match(/^ {6}token {6}(.*)$/);
  if (!t) continue;
  origSites.push({ file: m[1], citingLine: Number(m[2]), token: t[1] });
}
const declared = (origOut.match(/terse SITES: (\d+)/) || [])[1];
say(`  original printed "terse SITES": ${declared}`);
say(`  sites parsed out of its own output: ${origSites.length}`);
if (declared === undefined || Number(declared) !== origSites.length) {
  say('ABORT — could not parse the original\'s own site list back to its own printed count');
  process.exit(1);
}

const keyOf = (s) => `${s.file}:${s.citingLine}:${s.token}`;
const a = sliced.map(keyOf).sort();
const b = origSites.map(keyOf).sort();
const onlySliced = a.filter((x) => !b.includes(x));
const onlyOrig = b.filter((x) => !a.includes(x));
say(`  sliced reader sites: ${a.length}   original sites: ${b.length}`);
say(`  only in sliced: ${onlySliced.length}   only in original: ${onlyOrig.length}`);
for (const x of onlySliced.slice(0, 10)) say(`      only-sliced   ${x}`);
for (const x of onlyOrig.slice(0, 10)) say(`      only-original ${x}`);
if (onlySliced.length || onlyOrig.length) {
  say('ABORT — the sliced reader does not reproduce the original site-for-site; every figure ungraded');
  process.exit(1);
}
say('  GUARD PASSED — site-for-site identical, so the sliced KEY_T is arm B\'s key and not a near-miss');
say();

// ---------------------------------------------------------------------------
// SELF-PLANTS — this unit's own files join the population it measures (declared in the PREREG).
// ---------------------------------------------------------------------------
const selfPlants = sliced.filter((s) => s.file.startsWith(SELF));
const corpus = sliced.filter((s) => !s.file.startsWith(SELF));
say('SELF-PLANTS — printed with a count, never silently filtered');
say(`  sites inside this unit's own directory: ${selfPlants.length}`);
for (const s of selfPlants) say(`      ${s.file}:${s.citingLine}  \`${s.token}\``);
say(`  corpus after the declared exclusion: ${corpus.length}`);
say();

// ---------------------------------------------------------------------------
// P1 / P2 — are arm B's `e8262ef` sites PIN-shaped or BLAME-shaped?
// ---------------------------------------------------------------------------
const TARGETS = ['e8262ef', '268457d1'];
const byTarget = {};
for (const t of TARGETS) byTarget[t] = corpus.filter((s) => s.sha === t || s.sha.startsWith(t));

say('P1 / P2 — the shape of arm B\'s own sites for the two shas the 12-25 figure was about');
for (const t of TARGETS) {
  const hits = byTarget[t];
  say(`  === ${t} — ${hits.length} site(s) under arm B's three-field KEY_T ===`);
  for (const s of hits) {
    // Hand the SLICED classifier the same text the post-hoc would have handed it: everything after
    // the sha and its first colon, which for a three-field token is `path:line`.
    const after = s.token.slice(s.sha.length + 1);
    const kind = classify(after);
    say(`      ${kind.padEnd(18)} ${s.file}:${s.citingLine}`);
    say(`          token \`${s.token}\``);
  }
}
const e8 = byTarget['e8262ef'];
const e8ThreeField = e8.filter((s) => /^\d+$/.test(String(s.n)) && s.path.length > 0);
const e8Blame = e8.filter((s) => classify(s.token.slice(s.sha.length + 1)) === 'BLAME_LINE_ONLY');
const p1 = e8ThreeField.length >= 1;
const p2 = e8Blame.length === 0 && e8.length > 0;
say();
say(`  P1 — \`e8262ef\` sites carrying THREE fields under KEY_T: ${e8ThreeField.length}  (registered: >= 1)  -> ${p1 ? 'CONFIRMED' : 'REFUTED'}`);
say(`  P2 — of arm B's ${e8.length} \`e8262ef\` site(s), BLAME_LINE_ONLY: ${e8Blame.length}  (registered: 0)  -> ${e8.length === 0 ? 'UNINSTANTIATED' : p2 ? 'CONFIRMED' : 'REFUTED'}`);
say();

// ---------------------------------------------------------------------------
// P3 — has the population grown past 14?
// ---------------------------------------------------------------------------
const p3 = corpus.length > 14;
say(`P3 — arm B's site count at this HEAD (self-plants excluded): ${corpus.length}  (12-25 published: 14; registered: > 14)  -> ${p3 ? 'CONFIRMED' : 'REFUTED'}`);
say(`     raw count including this unit's own files: ${sliced.length}`);
say();

// ---------------------------------------------------------------------------
// P4 — are the post-hoc's 3 `e8262ef` rows inside arm B's scope at all?
// Re-derive the post-hoc's own population with its own key, over its own scope.
// ---------------------------------------------------------------------------
const RX_TERSE_SRC = posthocSrc.split('\n').filter((l) => l.startsWith('const RX_TERSE = '));
if (RX_TERSE_SRC.length !== 1) {
  say(`ABORT — expected exactly 1 \`const RX_TERSE = \` line in ${POSTHOC}, found ${RX_TERSE_SRC.length}`);
  process.exit(1);
}
say(`  [unit-693 posthoc] ${RX_TERSE_SRC[0]}`);
const makeRxTerse = new Function(`${RX_TERSE_SRC[0]}\nreturn RX_TERSE;`);

const phFiles = git(['ls-files', '--', 'docs', 'scripts']).split('\n').filter(Boolean);
const phRows = [];
for (const f of phFiles) {
  let src;
  try {
    src = readFileSync(join(REPO, f), 'utf8');
  } catch {
    continue;
  }
  if (src.includes('\u0000')) continue;
  const lines = src.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const rx = makeRxTerse();
    rx.lastIndex = 0;
    let m;
    while ((m = rx.exec(lines[i])) !== null) {
      phRows.push({ file: f, line: i + 1, sha: m[1], after: m[2], kind: classify(m[2]) });
    }
  }
}
const phE8 = phRows.filter((r) => r.sha === 'e8262ef' || r.sha.startsWith('e8262ef'));
const phE8Corpus = phE8.filter((r) => !r.file.startsWith(SELF));
say();
say(`P4 — the post-hoc's own population re-derived under its own key and scope`);
say(`     terse-shaped tokens in scope: ${phRows.length}   \`e8262ef\` rows: ${phE8.length} (${phE8Corpus.length} outside this unit)`);
const armBScope = new Set(corpus.map((s) => s.file));
const outside = [];
for (const r of phE8Corpus) {
  const inArchive = r.file.startsWith('docs/coordination-archive');
  const notMd = !r.file.endsWith('.md');
  const inU688 = r.file.startsWith(U688);
  const reason = inArchive
    ? 'docs/coordination-archive (arm B excludes)'
    : notMd
      ? 'not a .md file (arm B reads .md only)'
      : inU688
        ? "unit-688's own dir (arm B excludes)"
        : armBScope.has(r.file)
          ? 'IN arm B scope'
          : 'in arm B scope but no KEY_T match on that line';
  if (reason !== 'IN arm B scope') outside.push({ ...r, reason });
  say(`     ${r.kind.padEnd(18)} ${r.file}:${r.line}  \`${r.sha}:${r.after}\`  -> ${reason}`);
}
const p4Instantiated = phE8Corpus.length > 0;
const p4 = p4Instantiated && outside.length >= 1;
say(`  P4 — post-hoc \`e8262ef\` rows outside arm B's scope: ${outside.length}  (registered: >= 1)  -> ${!p4Instantiated ? 'UNINSTANTIATED (control 4 failed)' : p4 ? 'CONFIRMED' : 'REFUTED'}`);
if (!p4Instantiated) fail('control 4: the post-hoc population re-derived to ZERO e8262ef rows, so P4 would be confirmed by an absence');
say();

// ---------------------------------------------------------------------------
// P5 — do the two cited shas still fail to exist?
// ---------------------------------------------------------------------------
say('P5 — existence of the two CITED shas at this HEAD');
let dead = 0;
for (const t of TARGETS) {
  const e = exists(t);
  if (!e) dead++;
  say(`     ${t.padEnd(10)} -> ${e || 'MISSING'}`);
}
const p5 = dead === TARGETS.length;
say(`  P5 — cited shas still absent: ${dead}/${TARGETS.length}  (registered: both)  -> ${p5 ? 'CONFIRMED' : 'REFUTED'}`);
say();

// ---------------------------------------------------------------------------
// The headline, recomputed rather than carried.
// ---------------------------------------------------------------------------
const deadSites = [];
for (const s of corpus) {
  if (!exists(s.sha)) deadSites.push(s);
}
const deadShas = [...new Set(deadSites.map((s) => s.sha))].sort();
say('RECOUNT — the 12-25 headline, recomputed under arm B\'s own key at this HEAD');
say(`  sites: ${corpus.length}`);
say(`  sites whose CITED sha is absent from this repo: ${deadSites.length}`);
say(`  distinct absent shas: ${deadShas.length}  [${deadShas.join(', ')}]`);
const kinds = {};
for (const s of deadSites) {
  const k = classify(s.token.slice(s.sha.length + 1));
  kinds[k] = (kinds[k] || 0) + 1;
}
say(`  those sites by blame/pin classification: ${JSON.stringify(kinds)}`);
say();

say(failures === 0 ? 'ALL CONTROLS PASSED' : `${failures} CONTROL(S) FAILED — every figure above is ungraded`);
process.exit(failures === 0 ? 0 : 1);
