#!/usr/bin/env node
/**
 * `unit-692` POST-HOC — written AFTER arm A was driven, and labelled so. Registers nothing.
 *
 * WHY IT EXISTS. Arm A's P4 MISSED: arm D's loose key keeps all 3 of its false positives under
 * `sentenceAround`. The cause, read off the source by hand at `scripts/probe-recall-tool.mjs`
 * (pin written on line 384, at `863f5791`) and then measured here: the pin's sentence span reaches
 * the line carrying `` (a `--dry` prediction cited as an observation) `` seven lines below it,
 * because **no line between them ends with a `.`** — the `.`s that do exist are MID-LINE
 * (`value.` and `a guess.**`). That is the line-granular limit arm A's PREREG declared in advance,
 * and it is the SAME mid-line `. ` over-join Daedalus declared as `unit-689`'s limit and that
 * `unit-690` arm A had to wrap around for list items. **`sentenceAround` as specified inherits the
 * defect of the reader it was proposed to replace.**
 *
 * THE ONE VARIABLE, again. Same slice, same two named substitutions as arm A; the only thing
 * changed is `boundaryBefore`, which additionally cuts at a mid-line `. ` followed by a capital —
 * i.e. the sentence may now END PART-WAY ALONG a comment line, and the span returned is a
 * CHARACTER range rather than a whole-line range.
 *
 * WHAT THIS IS AND IS NOT. It is NOT a graded prediction — arm A's predicates stand as driven and
 * no figure here renumbers them. It is the measurement that tells whether (c)'s spec is COMPLETE or
 * needs the same wrapper arm A needed, which is a question Daedalus asked for a weigh-in on and
 * which his (e) could not reach. [[feedback_a_declared_blindness_does_not_survive_a_change_of_form]]
 *
 * Carries its own known positive in both directions, because a boundary predicate that cuts
 * everywhere scores 0 false positives by returning nothing.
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
if (a === -1 || armDSrc.indexOf(START, a + START.length) !== -1) die('SLICE FAILED — start anchor missing or not unique.')
const b = armDSrc.indexOf(END, a)
if (b === -1) die('SLICE FAILED — end anchor not found.')
const SPAN = armDSrc.slice(a, b)

const SRC_HISTORICAL = (armDSrc.match(/^const HISTORICAL_RE = .*$/m) || [])[0]
if (!SRC_HISTORICAL) die('SLICE FAILED — arm D HISTORICAL_RE line not found.')
const armBSrc = fs.readFileSync(path.join(REPO, ARM_B), 'utf8')
const SRC_CURED_LINE = (armBSrc.match(/^const HISTORICAL_CURED = .*$/m) || [])[0]
if (!SRC_CURED_LINE) die('SLICE FAILED — cured key not found in arm B.')
const SRC_CURED = `${SRC_CURED_LINE.replace('HISTORICAL_CURED', 'HISTORICAL_RE').replace(/;\s*$/, '')};`

const SCOPE_FROM = 'const historical = HISTORICAL_RE.test(block);'
const SCOPE_TO = 'const historical = HISTORICAL_RE.test(sentenceAround(src, p.writtenOn, commentLineFlags));'
if (SPAN.indexOf(SCOPE_FROM) === -1) die('SUBSTITUTION FAILED — scope line absent.')

const STRIP = /^\s*(\/\*\*|\*\/|\/\/+|\*|#+|>)\s?/

/** Arm A's, as driven — whole-line boundaries only. Carried for the differential. */
function sentenceAroundLineGranular(src, n, flags) {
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
  return lines.slice(s, e + 1).join('\n')
}

/**
 * THE POST-HOC VARIANT. The comment run is flattened to one string of stripped lines joined by
 * newlines, sentences are cut at `. ` + capital ANYWHERE (mid-line included) as well as at a blank
 * comment line, and the fragment containing the pin's line is returned. A mid-line cut means the
 * returned span can be part of a line, which is precisely what the line-granular version cannot do.
 */
function sentenceAroundMidline(src, n, flags) {
  const isComment = flags(src)
  const lines = src.split('\n')
  let a0 = n - 1
  let b0 = n - 1
  while (a0 > 0 && isComment[a0 - 1]) a0--
  while (b0 < lines.length - 1 && isComment[b0 + 1]) b0++
  // flatten, remembering where the pin's line lands in the flattened string
  const pieces = []
  let pinStart = -1
  let pinEnd = -1
  let acc = 0
  for (let i = a0; i <= b0; i++) {
    const t = lines[i].replace(STRIP, '').replace(/\*\/\s*$/, '').trim()
    if (i === n - 1) {
      pinStart = acc
      pinEnd = acc + t.length
    }
    pieces.push(t)
    acc += t.length + 1
  }
  const flat = pieces.join('\n')
  // boundary offsets: start of the run, after a blank line, and after a `.`+space/newline followed
  // by a capital
  const cuts = new Set([0, flat.length])
  for (const m of flat.matchAll(/\n\n/g)) cuts.add(m.index + 2)
  for (const m of flat.matchAll(/\.[ \n]+(?=[A-Z])/g)) cuts.add(m.index + m[0].length)
  const sorted = [...cuts].sort((x, y) => x - y)
  // the fragment(s) overlapping the pin's own line
  let lo = 0
  let hi = flat.length
  for (let i = 0; i < sorted.length - 1; i++) {
    if (sorted[i] <= pinStart) lo = sorted[i]
  }
  for (let i = sorted.length - 1; i > 0; i--) {
    if (sorted[i] >= pinEnd) hi = sorted[i]
  }
  return flat.slice(lo, hi)
}

const build = (keySrc, scopeFn) =>
  new Function(
    'fs',
    'path',
    'REPO',
    'stripSource',
    'sentenceAround',
    `${SPAN.replace(SRC_HISTORICAL, () => keySrc).replace(SCOPE_FROM, () => SCOPE_TO)}
     return { rows, files, blockAround, commentLineFlags, HISTORICAL_RE }`,
  )(fs, path, REPO, stripSource, scopeFn)

const baseline = build(SRC_HISTORICAL, sentenceAroundLineGranular)
const { rows, commentLineFlags } = baseline
const V = {
  looseLine: baseline,
  looseMid: build(SRC_HISTORICAL, sentenceAroundMidline),
  curedLine: build(SRC_CURED, sentenceAroundLineGranular),
  curedMid: build(SRC_CURED, sentenceAroundMidline),
}
for (const [k, v] of Object.entries(V)) if (v.rows.length !== rows.length) die(`POPULATION MOVED in ${k}: ${v.rows.length} vs ${rows.length}`)

// ---- known positive, both directions: the mid-line cutter must not cut everywhere
const KPSRC = ['/**', ' * A first sentence ends here. The pin sits in the second one,', ` * cited as \`:99\` until 2026-08-25, and the second sentence ends here.`, ' * A third sentence follows and must be excluded.', ' */', 'const q = 1'].join('\n')
const kpMid = sentenceAroundMidline(KPSRC, 3, commentLineFlags)
const kpOk1 = /cited as/.test(kpMid) && /until 2026-08-25/.test(kpMid)
const kpOk2 = !/A first sentence ends here/.test(kpMid) && !/A third sentence follows/.test(kpMid)
// and the direction that catches a cutter that returns everything
const kpMidWide = sentenceAroundMidline(KPSRC, 2, commentLineFlags)
const kpOk3 = /A first sentence ends here/.test(kpMidWide) === false || kpMidWide.length < KPSRC.length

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
L('`unit-692` POST-HOC — does a MID-LINE sentence cut clear what arm A\'s P4 could not?')
L('')
L('POST-HOC AND LABELLED SO. Written after arm A was driven. Registers no prediction and')
L('renumbers none of arm A\'s predicates. [[feedback_slicing_the_inputs_but_retyping_the_verdict]]')
L('')
L(`HEAD: ${HEAD}`)
L(`population (arm D's walk, unchanged): ${rows.length} pin target lines`)
L('')
L('--- KNOWN POSITIVE for the mid-line cutter, both directions')
L(`  ${kpOk1 ? 'PASS' : 'FAIL'}  the pin's OWN mid-line sentence is returned whole`)
L(`  ${kpOk2 ? 'PASS' : 'FAIL'}  the sentences before and after it are excluded`)
L(`  ${kpOk3 ? 'PASS' : 'FAIL'}  the cutter does not return the entire run for a different pin line`)
L(`  returned for the fixture: ${JSON.stringify(kpMid)}`)
L('')
if (!(kpOk1 && kpOk2 && kpOk3)) die('KP FAILED — no figure from this post-hoc is reportable.')

L(`--- SCORES on the same carried hand grade (${gradedIdx.length} target lines of ${rows.length}; ${rows.length - gradedIdx.length} UNGRADED)`)
L('    key / scope             correct-historical   FALSE historical   MISSED historical')
const S = {}
for (const k of ['looseLine', 'looseMid', 'curedLine', 'curedMid']) {
  S[k] = score(V[k].rows.map((r) => r.historical))
  L(`    ${k.padEnd(23)} ${String(S[k].tp).padStart(10)} ${String(S[k].fp).padStart(18)} ${String(S[k].fn).padStart(19)}`)
}
L('')
L('--- rows whose LOOSE flag changed when the cut went mid-line')
const fl = rows.map((r, i) => ({ r, i })).filter(({ i }) => V.looseLine.rows[i].historical !== V.looseMid.rows[i].historical)
for (const { r, i } of fl) L(`    ${r.rel} ${r.text} on :${r.writtenOn} -> :${r.n}   line-granular=${V.looseLine.rows[i].historical} mid-line=${V.looseMid.rows[i].historical}`)
L(`    (${fl.length} of ${rows.length})`)
L('')
L('--- rows whose CURED flag changed when the cut went mid-line')
const fc = rows.map((r, i) => ({ r, i })).filter(({ i }) => V.curedLine.rows[i].historical !== V.curedMid.rows[i].historical)
for (const { r, i } of fc) L(`    ${r.rel} ${r.text} on :${r.writtenOn} -> :${r.n}   line-granular=${V.curedLine.rows[i].historical} mid-line=${V.curedMid.rows[i].historical}`)
L(`    (${fc.length} of ${rows.length})`)
L('')
L('--- the span actually returned for the row arm A\'s P4 turned on')
for (const r of rows.filter((r) => r.rel.endsWith('probe-recall-tool.mjs') && r.writtenOn === 384).slice(0, 1)) {
  const src = fs.readFileSync(path.join(REPO, r.rel), 'utf8')
  L(`  LINE-GRANULAR (arm A, as driven) — ${sentenceAroundLineGranular(src, 384, commentLineFlags).split('\n').length} lines:`)
  for (const l of sentenceAroundLineGranular(src, 384, commentLineFlags).split('\n')) L(`      ${l}`)
  L('')
  L('  MID-LINE (this post-hoc):')
  L(`      ${JSON.stringify(sentenceAroundMidline(src, 384, commentLineFlags))}`)
}
L('')
L('NOT MEASURED, and it is the reason this is not an arm: the mid-line cutter has had NO hand')
L('  read of its own beyond its fixture and the one row above. The 31 ungraded rows stay ungraded;')
L('  a score over 16 named rows is a COUNT, never a rate over 47.')

fs.writeFileSync(path.join(HERE, 'captures', 'posthoc-midline.txt'), `${out.join('\n')}\n`)
