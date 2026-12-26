#!/usr/bin/env node
/**
 * `unit-692` POST-HOC 2 — the mid-line post-hoc changed TWO things, and this separates them.
 *
 * WHY. `posthoc-midline-split.mjs` moved arm D's loose key from 7/3/4 to 9/0/2. Two changes were
 * bundled into that one function and I did not notice until I read why the two EXTRA correct rows
 * appeared: the mid-line cutter not only cuts mid-line, it also STRIPS the ` * ` comment markers and
 * joins the run into one flat string.
 *
 * The 2 recovered rows are `scripts/geometry-distance-arm.mjs` `:1226`/`:1241`. Read by hand off
 * live source at `863f5791`, lines 42-43:
 *
 *     * The `evictedMarking` seeding loop (`probe-recall-tool.mjs`, … — cited
 *     * as `:1226-1241` until 2026-08-25, already 4 lines stale when written) as algebra.
 *
 * **The words `cited` and `as` are separated by a line wrap and a ` * ` marker.** Arm D's key is
 * `cited\s+as`, and `\s+` cannot match ` * `. So the key never saw it on raw lines and sees it once
 * the markers are stripped. That has NOTHING to do with sentence scope: it is a separate blindness
 * in every one of the three keys, and the mid-line post-hoc fixed it by accident.
 *
 * THIS SCRIPT ISOLATES IT. One variable: the line-granular cut from arm A, with marker-stripped
 * flattening and nothing else. If the loose key scores 9/3/2 here, then the +2 correct rows are the
 * FLATTENING and the −3 false positives are the CUT, and neither figure may be credited to the other.
 * [[feedback_one_cannot_grade_a_seam_and_a_write_path]]
 *
 * POST-HOC, registering nothing. Also measures the REACH of the wrap blindness across all 47 rows,
 * because a defect found at one site is a site until it is counted.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { stripSource } from '../../../scripts/lib/strip-source.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const REPO = path.resolve(HERE, '../../..')
const ARM_D = 'docs/research/unit-685routedkeysandthecuresnewcitationclass-2026-12-25/arm-d.mjs'
const ARM_B = 'docs/research/unit-690doesthe42survivealistawaresegmenter-2026-12-26/arm-b-historical-bucket.mjs'

const out = []
const L = (s = '') => {
  out.push(s)
  console.log(s)
}
const die = (m) => {
  console.error(m)
  process.exit(1)
}

const armDSrc = fs.readFileSync(path.join(REPO, ARM_D), 'utf8')
const START = '/** KEY 2, verbatim as applied. */'
const END = "\nsay('=== ARM D"
const a = armDSrc.indexOf(START)
if (a === -1 || armDSrc.indexOf(START, a + START.length) !== -1) die('SLICE FAILED — start anchor.')
const b = armDSrc.indexOf(END, a)
if (b === -1) die('SLICE FAILED — end anchor.')
const SPAN = armDSrc.slice(a, b)
const SRC_HISTORICAL = (armDSrc.match(/^const HISTORICAL_RE = .*$/m) || [])[0]
if (!SRC_HISTORICAL) die('SLICE FAILED — HISTORICAL_RE.')
const armBSrc = fs.readFileSync(path.join(REPO, ARM_B), 'utf8')
const SRC_CURED_LINE = (armBSrc.match(/^const HISTORICAL_CURED = .*$/m) || [])[0]
if (!SRC_CURED_LINE) die('SLICE FAILED — cured key.')
const SRC_CURED = `${SRC_CURED_LINE.replace('HISTORICAL_CURED', 'HISTORICAL_RE').replace(/;\s*$/, '')};`
const SCOPE_FROM = 'const historical = HISTORICAL_RE.test(block);'
const SCOPE_TO = 'const historical = HISTORICAL_RE.test(sentenceAround(src, p.writtenOn, commentLineFlags));'

const STRIP = /^\s*(\/\*\*|\*\/|\/\/+|\*|#+|>)\s?/

/** Arm A's span finder, factored so the two variants differ in ONE expression. */
function spanLines(src, n, flags) {
  const isComment = flags(src)
  const lines = src.split('\n')
  let a0 = n - 1
  let b0 = n - 1
  while (a0 > 0 && isComment[a0 - 1]) a0--
  while (b0 < lines.length - 1 && isComment[b0 + 1]) b0++
  const text = (i) => lines[i].replace(STRIP, '').replace(/\*\/\s*$/, '').trim()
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
  return { lines, s, e, a0, b0, text }
}
/** ARM A, as driven: raw lines, markers left in. */
const scopeRaw = (src, n, flags) => {
  const { lines, s, e } = spanLines(src, n, flags)
  return lines.slice(s, e + 1).join('\n')
}
/** THE ONE VARIABLE: same span, markers stripped and joined. */
const scopeFlat = (src, n, flags) => {
  const { s, e, text } = spanLines(src, n, flags)
  const o = []
  for (let i = s; i <= e; i++) o.push(text(i))
  return o.join('\n')
}

const build = (keySrc, scopeFn) =>
  new Function(
    'fs',
    'path',
    'REPO',
    'stripSource',
    'sentenceAround',
    `${SPAN.replace(SRC_HISTORICAL, () => keySrc).replace(SCOPE_FROM, () => SCOPE_TO)}
     return { rows, blockAround, commentLineFlags }`,
  )(fs, path, REPO, stripSource, scopeFn)

const V = {
  looseRaw: build(SRC_HISTORICAL, scopeRaw),
  looseFlat: build(SRC_HISTORICAL, scopeFlat),
  curedRaw: build(SRC_CURED, scopeRaw),
  curedFlat: build(SRC_CURED, scopeFlat),
}
const rows = V.looseRaw.rows
const { commentLineFlags, blockAround } = V.looseRaw
for (const [k, v] of Object.entries(V)) if (v.rows.length !== rows.length) die(`POPULATION MOVED in ${k}.`)

// ---- KP, both directions: a wrapped marker and an unwrapped one
const KP_WRAP = ['/**', ' * The loop (`other.mjs`, `if (x) {` — cited', ' * as `:99` until 2026-08-25, already stale) as algebra.', ' */', 'const w = 1'].join('\n')
const KP_PLAIN = ['/**', ' * The loop is described here with no marker at all.', ' * Second line of the same sentence, still nothing.', ' */', 'const v = 1'].join('\n')
const LOOSE = /until\s+`?[0-9a-f]{7,40}`?|graded\s+CORRECT|cited\s+as/i
const kp1 = LOOSE.test(scopeRaw(KP_WRAP, 3, commentLineFlags)) === false
const kp2 = LOOSE.test(scopeFlat(KP_WRAP, 3, commentLineFlags)) === true
const kp3 = LOOSE.test(scopeFlat(KP_PLAIN, 3, commentLineFlags)) === false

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
const handOf = new Map(HAND.map(([rel, on, v]) => [`${rel}@${on}`, v]))
const gradedIdx = rows.map((r, i) => [i, handOf.get(`${r.rel}@${r.writtenOn}`)]).filter(([, v]) => v)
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

const HEAD = execFileSync('git', ['-C', REPO, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
L('`unit-692` POST-HOC 2 — separating the mid-line CUT from the marker-stripped FLATTENING')
L('')
L('POST-HOC AND LABELLED SO. Registers nothing. Exists because the first post-hoc bundled two')
L('changes and credited both to the cut. [[feedback_one_cannot_grade_a_seam_and_a_write_path]]')
L('')
L(`HEAD: ${HEAD}`)
L(`population: ${rows.length} pin target lines (arm D's walk, unchanged)`)
L('')
L('--- KNOWN POSITIVE, both directions, on the wrap blindness itself')
L(`  ${kp1 ? 'PASS' : 'FAIL'}  a \`cited\` / \`as\` wrapped across a \` * \` marker is INVISIBLE on raw lines`)
L(`  ${kp2 ? 'PASS' : 'FAIL'}  the same text IS visible once the markers are stripped`)
L(`  ${kp3 ? 'PASS' : 'FAIL'}  stripping does not make a marker-free block match`)
L('')
if (!(kp1 && kp2 && kp3)) die('KP FAILED — no figure reportable.')

L(`--- SCORES, same carried hand grade (${gradedIdx.length} of ${rows.length}; ${rows.length - gradedIdx.length} UNGRADED)`)
L('    key / scope          correct-historical   FALSE historical   MISSED historical')
for (const k of ['looseRaw', 'looseFlat', 'curedRaw', 'curedFlat']) {
  const s = score(V[k].rows.map((r) => r.historical))
  L(`    ${k.padEnd(20)} ${String(s.tp).padStart(10)} ${String(s.fp).padStart(18)} ${String(s.fn).padStart(19)}`)
}
L('')
L('--- rows whose LOOSE flag changed on FLATTENING ALONE (same span, markers stripped)')
const fl = rows.map((r, i) => ({ r, i })).filter(({ i }) => V.looseRaw.rows[i].historical !== V.looseFlat.rows[i].historical)
for (const { r, i } of fl) L(`    ${r.rel} ${r.text} on :${r.writtenOn} -> :${r.n}   raw=${V.looseRaw.rows[i].historical} flat=${V.looseFlat.rows[i].historical}`)
L(`    (${fl.length} of ${rows.length})`)
L('')
L('--- rows whose CURED flag changed on FLATTENING ALONE')
const fc = rows.map((r, i) => ({ r, i })).filter(({ i }) => V.curedRaw.rows[i].historical !== V.curedFlat.rows[i].historical)
for (const { r, i } of fc) L(`    ${r.rel} ${r.text} on :${r.writtenOn} -> :${r.n}   raw=${V.curedRaw.rows[i].historical} flat=${V.curedFlat.rows[i].historical}`)
L(`    (${fc.length} of ${rows.length})`)
L('')

// ---- reach of the wrap blindness, over the whole population and over the whole BLOCK, not just
// the sentence — a defect found at one site is a site until it is counted.
let wrapRows = 0
const wrapSites = []
for (const r of rows) {
  const src = fs.readFileSync(path.join(REPO, r.rel), 'utf8')
  const blk = blockAround(src, r.writtenOn)
  const flat = blk
    .split('\n')
    .map((l) => l.replace(STRIP, '').replace(/\*\/\s*$/, '').trim())
    .join('\n')
  if (!LOOSE.test(blk) && LOOSE.test(flat)) {
    wrapRows++
    wrapSites.push(`${r.rel} ${r.text} on :${r.writtenOn}`)
  }
}
L('--- REACH: rows whose BLOCK carries a loose-key marker visible only after marker-stripping')
L(`    ${wrapRows} of ${rows.length} pin target line(s)`)
for (const s of [...new Set(wrapSites)]) L(`      ${s}`)
L('')
L('WHAT THIS DOES AND DOES NOT ESTABLISH. It establishes that the +2 correct-historical rows in the')
L('  first post-hoc are the FLATTENING and not the mid-line cut, and that the −3 false positives are')
L('  the cut and not the flattening — the two are separable and now separated. It does NOT establish')
L('  that either is the right thing to do: the 31 ungraded rows stay ungraded, and the wrap-blindness')
L('  reach above is a count over blocks, not a grade of any pin.')

fs.writeFileSync(path.join(HERE, 'captures', 'posthoc-flatten-only.txt'), `${out.join('\n')}\n`)
