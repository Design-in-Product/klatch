#!/usr/bin/env node
/**
 * `unit-692` arm A — give the historical key its own scope function, and grade Daedalus's
 * `unit-691` §6(e) prediction in his own numbers.
 *
 * WHOSE PREDICTION. His, registered in his 12-26 memo before anyone drove it: under a
 * `sentenceAround` scope, the cured historical key's FALSE positives go **2 -> 0** and
 * correct-historical **stays at 11**. He also said the unit is mine to claim first, since the
 * bucket is mine. Claimed. His prediction is graded AS HIS and is not restated more favourably
 * if it misses. P3 and P4 below are mine and run against him.
 *
 * THE ONE VARIABLE. `unit-690` arm B already slices `unit-685` arm D's whole key machinery out of
 * arm D's bytes. This arm slices THE SAME SPAN FROM THE SAME FILE by the same anchors, and makes
 * exactly one named, uniqueness-checked substitution inside it:
 *
 *     const historical = HISTORICAL_RE.test(block);
 *   → const historical = HISTORICAL_RE.test(sentenceAround(src, p.writtenOn, commentLineFlags));
 *
 * `blockAround` is NOT edited. KEY 1 (port) and KEY 2 (cross-file) — the two keys Daedalus routed,
 * whose published figures must not move — keep reading the whole contiguous comment block. That is
 * his (c) exactly: a SECOND scope function, not a narrower shared one. P5 is the guard that this
 * really was one variable: if the population or arm D's unwired partition moves, every other figure
 * here is void. [[feedback_a_guard_you_add_can_kill_an_older_instrument]]
 *
 * `sentenceAround` RECEIVES the span's own `commentLineFlags` rather than carrying a second copy of
 * the comment-line model, so there is exactly one model of what a comment line is in this arm, and
 * it is arm D's.
 *
 * THE CAP IS STRUCTURAL. `sentenceAround` computes the contiguous comment run with the SAME two
 * while-loops `blockAround` uses, then narrows WITHIN it. It cannot return a line outside the block
 * by construction, which is why P6 is a guard and not a claim. P6 also checks the other direction —
 * strictly smaller on >=1 row — because a `sentenceAround` that always returns the whole block is a
 * no-op dressed as a cure, and would pass nothing else here.
 *
 * DECLARED LIMITS, registered in the PREREG before this file was written, not discovered:
 *   - Segmentation is LINE-GRANULAR. A pin and an `until <date>` on the SAME line are in the same
 *     sentence by construction. This arm does not split within a line.
 *   - `.` is the only terminator (his word). `!`, `?`, `:` and a backtick-closed token do not end a
 *     sentence here.
 *   - "Capitalised continuation" is /^[A-Z]/ on the stripped text. A continuation opening with a
 *     backticked identifier does NOT start a new sentence.
 *   - Nothing here grades a pin stale or fresh. This decides whether a MARKER is in scope.
 *   - Arm D's population is carried unchanged, so any defect in it carries in.
 *
 * Installs nothing. `sentenceAround` lives in this arm and is PROPOSED, not landed in `scripts/`.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { stripSource } from '../../../scripts/lib/strip-source.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const REPO = path.resolve(HERE, '../../..')
const ARM_D = 'docs/research/unit-685routedkeysandthecuresnewcitationclass-2026-12-25/arm-d.mjs'

const out = []
const L = (s = '') => {
  out.push(s)
  console.log(s)
}
const die = (m) => {
  console.error(m)
  fs.writeFileSync(path.join(HERE, 'captures', 'arm-a-aborted.txt'), `${out.join('\n')}\nABORTED: ${m}\n`)
  process.exit(1)
}

// ------------------------------------------------- slice arm D out of arm D's bytes
// Same anchors unit-690 arm B used, re-checked for presence AND uniqueness here rather than
// assumed from that arm's success.

const armDSrc = fs.readFileSync(path.join(REPO, ARM_D), 'utf8')
const START = '/** KEY 2, verbatim as applied. */'
const END = "\nsay('=== ARM D"
const a = armDSrc.indexOf(START)
if (a === -1) die(`SLICE FAILED — start anchor not found in ${ARM_D}`)
if (armDSrc.indexOf(START, a + START.length) !== -1) die(`SLICE FAILED — start anchor is not unique in ${ARM_D}`)
const b = armDSrc.indexOf(END, a)
if (b === -1) die(`SLICE FAILED — end anchor not found in ${ARM_D}`)
const SPAN = armDSrc.slice(a, b)

// ------------------------------------------------- the two named substitutions

const SRC_HISTORICAL = (armDSrc.match(/^const HISTORICAL_RE = .*$/m) || [])[0]
if (!SRC_HISTORICAL) die('SLICE FAILED — could not read arm D HISTORICAL_RE source line.')

// unit-690 arm B's cured key, carried verbatim from that arm's bytes rather than re-typed, so a
// difference between this arm's `cured/block` column and arm B's published 11/2/0 can only be the
// tree having moved. [[feedback_a_hand_typed_reader_is_not_a_slice]]
const ARM_B = 'docs/research/unit-690doesthe42survivealistawaresegmenter-2026-12-26/arm-b-historical-bucket.mjs'
const armBSrc = fs.readFileSync(path.join(REPO, ARM_B), 'utf8')
const SRC_CURED_LINE = (armBSrc.match(/^const HISTORICAL_CURED = .*$/m) || [])[0]
if (!SRC_CURED_LINE) die(`SLICE FAILED — could not read the cured key out of ${ARM_B}`)
// arm B's line carries no trailing semicolon; arm D's does. Appended rather than relied on via ASI,
// because the substituted line is followed by a comment and then a `const` in the span.
const SRC_CURED = `${SRC_CURED_LINE.replace('HISTORICAL_CURED', 'HISTORICAL_RE').replace(/;\s*$/, '')};`
const DROPPED = '|cited\\s+as'
if (!SRC_HISTORICAL.includes(DROPPED)) die(`SLICE FAILED — the alternative dropped by the strict key is absent from: ${SRC_HISTORICAL}`)
const SRC_STRICT = SRC_HISTORICAL.replace(DROPPED, '')

const SCOPE_FROM = 'const historical = HISTORICAL_RE.test(block);'
const SCOPE_TO = 'const historical = HISTORICAL_RE.test(sentenceAround(src, p.writtenOn, commentLineFlags));'
{
  const i = SPAN.indexOf(SCOPE_FROM)
  if (i === -1) die(`SUBSTITUTION FAILED — scope line not found in the span: ${SCOPE_FROM}`)
  if (SPAN.indexOf(SCOPE_FROM, i + SCOPE_FROM.length) !== -1) die('SUBSTITUTION FAILED — scope line is not unique in the span; the edit would not be one variable.')
}

// ------------------------------------------------- sentenceAround, as registered in the PREREG

/**
 * Daedalus's (c), built to his spec. Capped at `blockAround`'s span by construction: the contiguous
 * comment run is computed with the same two while-loops, then narrowed within it.
 * @param {string} src      file source
 * @param {number} n        1-indexed line the pin was WRITTEN on
 * @param {(s:string)=>boolean[]} flags  arm D's own `commentLineFlags`, injected, not re-modelled
 */
function sentenceAround(src, n, flags) {
  const isComment = flags(src)
  const lines = src.split('\n')
  // identical to blockAround's run-finding, so the result can only ever be a subset
  let a0 = n - 1
  let b0 = n - 1
  while (a0 > 0 && isComment[a0 - 1]) a0--
  while (b0 < lines.length - 1 && isComment[b0 + 1]) b0++
  const text = (i) =>
    lines[i]
      .replace(/^\s*(\/\*\*|\*\/|\/\/+|\*|#+|>)\s?/, '')
      .replace(/\*\/\s*$/, '')
      .trim()
  // boundaryBefore(i): a new sentence starts AT i
  const boundaryBefore = (i) => {
    if (i <= a0) return true
    const prev = text(i - 1)
    if (prev === '') return true
    return /\.$/.test(prev) && /^[A-Z]/.test(text(i))
  }
  let s = n - 1
  while (s > a0 && !boundaryBefore(s)) s--
  let e = n - 1
  while (e < b0 && !boundaryBefore(e + 1)) e++
  return lines.slice(s, e + 1).join('\n')
}

// ------------------------------------------------- build the four variants

// Replacements go through a FUNCTION, not a string, so a `$` in a regex literal cannot be read as a
// `$&`-style substitution pattern and silently rewrite the key being installed.
// [[feedback_a_blanket_substitution_rewrites_its_own_replacement_definition]]
const build = (keySrc, narrowed) => {
  let span = SPAN.replace(SRC_HISTORICAL, () => keySrc)
  if (narrowed) span = span.replace(SCOPE_FROM, () => SCOPE_TO)
  return new Function(
    'fs',
    'path',
    'REPO',
    'stripSource',
    'sentenceAround',
    `${span}
     return { rows, files, blockAround, commentLineFlags, HISTORICAL_RE }`,
  )(fs, path, REPO, stripSource, sentenceAround)
}

const V = {
  looseBlock: build(SRC_HISTORICAL, false),
  looseSent: build(SRC_HISTORICAL, true),
  strictSent: build(SRC_STRICT, true),
  curedBlock: build(SRC_CURED, false),
  curedSent: build(SRC_CURED, true),
}
// the strict key under BLOCK scope too, so the disagreement table has every cell
V.strictBlock = build(SRC_STRICT, false)

const base = V.looseBlock
const { rows, files, blockAround, commentLineFlags } = base

// ------------------------------------------------- known positives, all three directions
// Driven BEFORE any figure is reported, and the arm exits non-zero on any failure. A
// `sentenceAround` that always returns one line passes P1 and P4 and is worthless; KP3 is the cell
// that catches it. [[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]]

const CURED_KEY = V.curedBlock.HISTORICAL_RE
const PIN = '`:1218-1240`'

// KP1 — marker on the pin's OWN line: must survive the narrowing.
const KP1 = ['/**', ' * Some unrelated opening sentence.', ` * The put() order, cited as ${PIN} until 2026-08-25, has not been re-read since.`, ' * A later unrelated sentence.', ' */', 'const x = 1'].join('\n')
const KP1_LINE = 3
// KP2 — marker 15 lines ABOVE the pin, sentence boundary between: must be in the BLOCK and NOT in
// the sentence. BOTH directions required, so an empty-returning sentenceAround cannot pass.
const KP2 = ['/**', ' * RECALL_MAX_CHARS was cited as `:30` until 2026-08-25.', ...Array.from({ length: 13 }, (_, i) => ` * Filler sentence number ${i + 1}.`), ` * Reading the put() order and nothing else (${PIN}).`, ' */', 'const y = 2'].join('\n')
const KP2_LINE = 16
// KP3 — a 3-line sentence whose MIDDLE line carries the pin, with a different sentence on each side.
const KP3 = ['/**', ' * Neighbour sentence before, which must not be returned.', ' * This sentence runs across three lines and continues', ` * through the pin at ${PIN} and then keeps going for one`, ' * more line before it finally stops here.', ' * Neighbour sentence after, which must not be returned.', ' */', 'const z = 3'].join('\n')
const KP3_LINE = 4

const kp = []
{
  const s1 = sentenceAround(KP1, KP1_LINE, commentLineFlags)
  kp.push(['KP1  marker on the pin\'s own line still matches under sentenceAround', CURED_KEY.test(s1) === true, `scope returned ${s1.split('\n').length} line(s)`])
  kp.push(['KP1  and the narrowing did NOT swallow the neighbouring sentences', s1.split('\n').length === 1, `scope returned ${s1.split('\n').length} line(s)`])

  const s2 = sentenceAround(KP2, KP2_LINE, commentLineFlags)
  const blk2 = blockAround(KP2, KP2_LINE)
  kp.push(['KP2  marker 15 lines up IS seen by blockAround (the block key still over-matches)', CURED_KEY.test(blk2) === true, `block returned ${blk2.split('\n').length} line(s)`])
  kp.push(['KP2  marker 15 lines up is NOT seen by sentenceAround', CURED_KEY.test(s2) === false, `scope returned ${s2.split('\n').length} line(s)`])
  kp.push(['KP2  sentenceAround is not empty and not the whole block', s2.trim() !== '' && s2.split('\n').length < blk2.split('\n').length, `${s2.split('\n').length} of ${blk2.split('\n').length} block line(s)`])

  const s3 = sentenceAround(KP3, KP3_LINE, commentLineFlags)
  const n3 = s3.split('\n').length
  kp.push(['KP3  a 3-line sentence comes back WHOLE, not just the pin\'s line', n3 === 3, `scope returned ${n3} line(s)`])
  kp.push(['KP3  and the neighbour sentences on BOTH sides are excluded', !/Neighbour sentence before/.test(s3) && !/Neighbour sentence after/.test(s3), n3 === 3 ? 'both excluded' : 'span wrong, see above'])
}

L('`unit-692` arm A — the historical key gets its own scope; Daedalus\'s §6(e) prediction, graded')
L('')
const HEAD = execFileSync('git', ['-C', REPO, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
L(`HEAD: ${HEAD}`)
L(`sliced from: ${ARM_D}  (span ${SPAN.length} bytes)`)
L(`cured key sliced from: ${ARM_B}`)
L('')
L('--- THE KEYS, printed as applied, each one a named edit of arm D\'s own literal')
L(`  loose  (arm D) : ${SRC_HISTORICAL}`)
L(`  strict         : ${SRC_STRICT}`)
L(`  cured          : ${SRC_CURED}`)
L('')
L('--- THE SCOPE SUBSTITUTION, verified present and unique in the span before it was made')
L(`  from : ${SCOPE_FROM}`)
L(`  to   : ${SCOPE_TO}`)
L('')
L('--- KNOWN POSITIVES (the arm exits non-zero on any failure)')
for (const [label, ok, note] of kp) L(`  ${ok ? 'PASS' : 'FAIL'}  ${label}   [${note}]`)
L('')
if (kp.some(([, ok]) => !ok)) die('KP FAILED — see the table above. No figure from this arm is reportable.')

// ------------------------------------------------- P5: was it one variable?

const popOk = rows.length === 47
const partition = (() => {
  const by = new Map()
  for (const r of rows) by.set(r.newKind, (by.get(r.newKind) ?? 0) + 1)
  return [...by.entries()].sort((x, y) => y[1] - x[1])
})()
const PARTITION_EXPECTED = [
  ['cross-file (basename rule)', 31],
  ['port (context token)', 7],
  ['in-file, resolves in range', 6],
  ['in-file, PAST END', 3],
]
const partitionOk = JSON.stringify(partition) === JSON.stringify(PARTITION_EXPECTED)
// and the real one-variable check: every variant must share the population and the partition
const variantsAgree = Object.entries(V).every(([, v]) => {
  if (v.rows.length !== rows.length) return false
  return v.rows.every((r, i) => r.newKind === rows[i].newKind && r.rel === rows[i].rel && r.n === rows[i].n)
})

L('--- P5 (GUARD, not a finding): did the substitution change anything but the historical flag?')
L(`  files walked (arm D's own walk)      : ${files.length}`)
L(`  pin TARGET LINES (population)        : ${rows.length}   (expected 47 — ${popOk ? 'OK' : 'MOVED'})`)
L('  arm D unwired partition:')
for (const [k, n] of partition) L(`${String(n).padStart(5)}  ${k}`)
L(`  partition matches arm B's published 31/7/6/3 : ${partitionOk ? 'YES' : 'NO — the tree moved'}`)
L(`  all six variants share population AND partition : ${variantsAgree ? 'YES' : 'NO'}`)
L('')
if (!variantsAgree) die('ONE-VARIABLE GUARD FAILED — the variants do not share a population/partition. No differential is reportable.')

// ------------------------------------------------- P6: is the narrowed scope a proper subset?

const spans = rows.map((r, i) => {
  const abs = path.join(REPO, r.rel)
  const src = fs.readFileSync(abs, 'utf8')
  const blk = blockAround(src, r.writtenOn)
  const sen = sentenceAround(src, r.writtenOn, commentLineFlags)
  return { i, rel: r.rel, writtenOn: r.writtenOn, blkLines: blk.split('\n').length, senLines: sen.split('\n').length, contained: blk.includes(sen) }
})
const allContained = spans.every((s) => s.contained)
const smaller = spans.filter((s) => s.senLines < s.blkLines)
const equalSpans = spans.filter((s) => s.senLines === s.blkLines)
L('--- P6 (GUARD, both directions): sentenceAround vs blockAround on all 47 rows')
L(`  sentence span CONTAINED in the block span on every row : ${allContained ? 'YES (47 of 47)' : 'NO'}`)
L(`  rows where the sentence span is STRICTLY SMALLER       : ${smaller.length} of ${spans.length}`)
L(`  rows where the two spans are IDENTICAL                 : ${equalSpans.length} of ${spans.length}`)
L(`  widest block span / widest sentence span               : ${Math.max(...spans.map((s) => s.blkLines))} / ${Math.max(...spans.map((s) => s.senLines))} lines`)
L('')

// ------------------------------------------------- the differential

const flagsOf = (v) => v.rows.map((r) => r.historical)
const F = {
  looseBlock: flagsOf(V.looseBlock),
  looseSent: flagsOf(V.looseSent),
  strictBlock: flagsOf(V.strictBlock),
  strictSent: flagsOf(V.strictSent),
  curedBlock: flagsOf(V.curedBlock),
  curedSent: flagsOf(V.curedSent),
}

// unit-690 arm B's hand grade, CARRIED not re-derived — the only thing allowed to move a score in
// this arm is the scope. 6 blocks / 16 target lines of 47; the other 31 stay UNGRADED and no rate
// over 47 is reported anywhere here. [[feedback_a_rate_off_the_first_n_abandons_a_measurement]]
const HAND = [
  ['scripts/verify-harness-typecheck.mjs', 371, 'HISTORICAL'],
  ['scripts/verify-harness-typecheck.mjs', 575, 'HISTORICAL'],
  ['scripts/verify-harness-typecheck.mjs', 578, 'HISTORICAL'],
  ['scripts/geometry-marking-before-seed.mjs', 13, 'HISTORICAL'],
  ['scripts/geometry-distance-arm.mjs', 43, 'HISTORICAL'],
  ['scripts/probe-scratch-server.mjs', 27, 'HISTORICAL'],
  ['scripts/probe-recall-tool.mjs', 384, 'LIVE'],
  ['scripts/verify-expand-reachability.mjs', 45, 'LIVE'],
]
const handOf = new Map(HAND.map(([rel, on, verdict]) => [`${rel}@${on}`, verdict]))
const gradedIdx = rows.map((r, i) => [i, handOf.get(`${r.rel}@${r.writtenOn}`)]).filter(([, v]) => v)
if (gradedIdx.length === 0) die('HAND GRADE KEY DEAD — no row matched the rel@writtenOn key.')

const score = (flags) => {
  let tp = 0
  let fp = 0
  let fn = 0
  for (const [i, want] of gradedIdx) {
    const isHist = want === 'HISTORICAL'
    if (flags[i] && isHist) tp++
    else if (flags[i] && !isHist) fp++
    else if (!flags[i] && isHist) fn++
  }
  return { tp, fp, fn }
}

L(`--- SCORES on the CARRIED hand grade (6 blocks / ${gradedIdx.length} target lines of ${rows.length}; the other ${rows.length - gradedIdx.length} UNGRADED)`)
L('    key / scope          correct-historical   FALSE historical   MISSED historical')
const S = {}
for (const k of ['looseBlock', 'looseSent', 'strictBlock', 'strictSent', 'curedBlock', 'curedSent']) {
  S[k] = score(F[k])
  L(`    ${k.padEnd(20)} ${String(S[k].tp).padStart(10)} ${String(S[k].fp).padStart(18)} ${String(S[k].fn).padStart(19)}`)
}
L('')

const flipped = rows.map((r, i) => ({ r, i })).filter(({ i }) => F.curedBlock[i] !== F.curedSent[i])
const NAMED = new Set(['scripts/verify-expand-reachability.mjs@45'])
const flippedNamed = flipped.filter(({ r }) => NAMED.has(`${r.rel}@${r.writtenOn}`))
const flippedOther = flipped.filter(({ r }) => !NAMED.has(`${r.rel}@${r.writtenOn}`))

L(`--- rows whose CURED flag changed when the scope narrowed: ${flipped.length} of ${rows.length}`)
for (const { r, i } of flipped) L(`    ${r.rel} ${r.text} on :${r.writtenOn} -> :${r.n}   block=${F.curedBlock[i]} sentence=${F.curedSent[i]}${NAMED.has(`${r.rel}@${r.writtenOn}`) ? '   <- one of the 2 Daedalus named' : '   <- NOT one of the 2 he named'}`)
L('')
const flippedLoose = rows.map((r, i) => ({ r, i })).filter(({ i }) => F.looseBlock[i] !== F.looseSent[i])
L(`--- rows whose LOOSE (arm D's own) flag changed when the scope narrowed: ${flippedLoose.length} of ${rows.length}`)
for (const { r, i } of flippedLoose) L(`    ${r.rel} ${r.text} on :${r.writtenOn} -> :${r.n}   block=${F.looseBlock[i]} sentence=${F.looseSent[i]}`)
L('')

L('--- every graded row, every variant')
L('    row                                                               HAND        cured/block  cured/sent  loose/block  loose/sent')
for (const [i, want] of gradedIdx) {
  const r = rows[i]
  L(`    ${`${r.rel} ${r.text} -> :${r.n}`.padEnd(66)} ${want.padEnd(11)} ${String(F.curedBlock[i]).padEnd(12)} ${String(F.curedSent[i]).padEnd(11)} ${String(F.looseBlock[i]).padEnd(12)} ${F.looseSent[i]}`)
}
L('')

L('--- the two rows Daedalus named, with their spans measured')
for (const s of spans.filter((s) => NAMED.has(`${s.rel}@${s.writtenOn}`))) L(`    ${s.rel} written on :${s.writtenOn}   block ${s.blkLines} lines -> sentence ${s.senLines} lines`)
L('')

// ------------------------------------------------- predicates

L('================ PREDICATES ================')
const p1 = S.curedBlock.fp === 2 && S.curedSent.fp === 0
L(`${p1 ? 'HIT   ' : 'MISS  '}  P1 (DAEDALUS'S, verbatim) cured-key FALSE historical goes 2 -> 0 under sentenceAround — measured ${S.curedBlock.fp} -> ${S.curedSent.fp}`)
const p2 = S.curedSent.tp === 11
L(`${p2 ? 'HIT   ' : 'MISS  '}  P2 (DAEDALUS'S, verbatim) cured-key correct-historical STAYS at 11 — measured ${S.curedBlock.tp} -> ${S.curedSent.tp}`)
const p3 = flippedOther.length >= 1
L(`${p3 ? 'HIT   ' : 'MISS  '}  P3 (MINE, against him) >=1 row OUTSIDE the 2 he named changes its cured flag — measured ${flippedOther.length} other row(s), ${flippedNamed.length} of the 2 named`)
const p4 = S.looseBlock.fp === 3 && S.looseSent.fp === 0
L(`${p4 ? 'HIT   ' : 'MISS  '}  P4 (MINE, never part of (e)) arm D's own loose key FALSE historical goes 3 -> 0 — measured ${S.looseBlock.fp} -> ${S.looseSent.fp}`)
const p5 = popOk && partitionOk && variantsAgree
L(`${p5 ? 'HIT   ' : 'MISS  '}  P5 (GUARD) population 47 and partition 31/7/6/3 unmoved, all variants agree — ${rows.length}, ${partitionOk ? 'partition OK' : 'partition MOVED'}, variants ${variantsAgree ? 'agree' : 'DISAGREE'}`)
const p6 = allContained && smaller.length >= 1
L(`${p6 ? 'HIT   ' : 'MISS  '}  P6 (GUARD, both directions) sentence span is a subset on every row AND strictly smaller on >=1 — contained ${allContained}, smaller on ${smaller.length}`)
L('')
L('NOT MEASURED: whether any pin is actually stale; whether a historical label is TRUE; the 31')
L('  ungraded rows. Arm D\'s population is carried unchanged, so any defect in it is carried too.')
L('  Nothing is installed in scripts/ by this arm — sentenceAround is PROPOSED here.')

fs.writeFileSync(path.join(HERE, 'captures', 'arm-a.txt'), `${out.join('\n')}\n`)
