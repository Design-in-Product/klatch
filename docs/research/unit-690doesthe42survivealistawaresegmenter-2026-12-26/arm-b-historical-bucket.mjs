#!/usr/bin/env node
/**
 * unit-690 arm B — wire the `historical citation` bucket, which is §8 of `unit-688` and was
 * unblocked by Daedalus's 12-26 reply ("take §1 as accepted and wire the bucket in your own
 * instrument").
 *
 * HISTORY, so the bucket is not mistaken for a new idea. `unit-685` arm D measured that all
 * 5 pin rows in `scripts/verify-harness-typecheck.mjs` carry an explicit historical label in
 * their comment block and that BOTH routed keys — and both of arm C's — bucket all 5 as LIVE
 * PINS. Arm D ran the label reader alongside as a CONTRAST and deliberately did not wire it
 * into the partition, because wiring a bucket in the run that proposes it leaves it ungraded.
 * Daedalus declined to wire it into my census (R1, twice). It is mine. This arm wires it.
 *
 * THE INSTRUMENT IS SLICED, NOT RE-TYPED. The whole span of `unit-685` arm D from its KEY 2
 * comment through the end of its population loop — every regex, `commentLineFlags`, `pinsIn`,
 * `blockAround`, the directory walk and the row construction — is EXTRACTED FROM ARM D'S
 * BYTES by anchored span and built with `new Function`, with only `fs`, `path`, `REPO` and
 * `stripSource` injected. Nothing in the population or the unwired partition is re-typed, so
 * a difference between this arm's unwired figures and arm D's published ones can only come
 * from the TREE having moved, never from a copy. The arm exits non-zero if the span is not
 * found or is not unique.
 *
 * THE VARIABLE. Arm D already computes `r.historical`; it simply never reaches `newKind`.
 * Wiring is therefore computed OUTSIDE the sliced code:
 *     wiredKind = r.historical ? 'historical citation' : r.newKind
 * Arm D's own bucketing is not edited, so the differential is exactly one variable and the
 * unwired column is arm D's, byte-for-byte.
 *
 * POPULATION AND UNIT OF COUNT (part 4): one pin TARGET LINE cited from a comment block in
 * `scripts/*.mjs` + `scripts/lib/*.mjs`, under arm D's routed key 2. A range pin `` `:605-606` ``
 * is one site and two target lines; this arm counts TARGET LINES, as arm D did.
 *
 * KNOWN POSITIVE (KP3 of the PREREG), because P7 predicts a specific small number and a
 * predicate matching nothing — or everything — also produces a number. Two synthetic blocks go
 * through the sliced `HISTORICAL_RE`: one carrying `until <sha>`, one carrying no historical
 * token at all. The arm EXITS NON-ZERO unless the first matches and the second does not. Both
 * directions, so a `/.*‌/`-shaped predicate cannot pass.
 *
 * SECOND KEY, and it is the finding rather than a tidy-up. Arm D's label reader is
 *     /until\s+`?[0-9a-f]{7,40}`?|graded\s+CORRECT|cited\s+as/i
 * and its third alternative is `cited as`. On 2026-12-25 that was a reliable marker of a
 * retired citation. On 2026-12-26 part 5 came INTO FORCE and made `cited as` the PRESCRIBED
 * spelling of a LIVE pin. So the bucket's key now matches the rule's own mandatory live form:
 * the rule adopted one of the bucket's tokens. This arm therefore runs TWO wirings and reports
 * both — the key AS ARM D WROTE IT, and the key with the `cited as` alternative removed:
 *     HISTORICAL_STRICT = /until\s+`?[0-9a-f]{7,40}`?|graded\s+CORRECT/i
 * Built by SLICING arm D's literal and dropping one named alternative, printed in full, so the
 * edit is graded and not described. [[feedback_a_guard_you_add_can_kill_an_older_instrument]]
 *
 * NOT MEASURED. Whether any of these pins is actually stale — grading a pin means reading its
 * sentence, and this arm reads none. Whether the historical label is TRUE. Arm D's population
 * is carried unchanged, so any defect in it carries in too (declared in the PREREG).
 *
 * Writes nothing under `scripts/`; reads it as source text only.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { stripSource } from '../../../scripts/lib/strip-source.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const REPO = path.resolve(HERE, '../../..')
const ARM_D = 'docs/research/unit-685routedkeysandthecuresnewcitationclass-2026-12-25/arm-d.mjs'

const die = (m) => {
  console.error(m)
  process.exit(1)
}

// ------------------------------------------------- slice arm D out of arm D's bytes

const armDSrc = fs.readFileSync(path.join(REPO, ARM_D), 'utf8')
const START = '/** KEY 2, verbatim as applied. */'
const END = "\nsay('=== ARM D"
const a = armDSrc.indexOf(START)
if (a === -1) die(`SLICE FAILED — start anchor not found in ${ARM_D}`)
if (armDSrc.indexOf(START, a + START.length) !== -1)
  die(`SLICE FAILED — start anchor is not unique in ${ARM_D}`)
const b = armDSrc.indexOf(END, a)
if (b === -1) die(`SLICE FAILED — end anchor not found in ${ARM_D}`)
const SPAN = armDSrc.slice(a, b)

const built = new Function(
  'fs',
  'path',
  'REPO',
  'stripSource',
  `${SPAN}
   return { rows, files, HISTORICAL_RE, BASENAME_RE, PORT_BLOCK_RE, HOST_ADJACENT_RE, ARMC_PORTS }`,
)(fs, path, REPO, stripSource)

const { rows, files, HISTORICAL_RE } = built

// ------------------------------------------------- the strict key, by one named removal

const SRC_HISTORICAL = (armDSrc.match(/^const HISTORICAL_RE = .*$/m) || [])[0]
if (!SRC_HISTORICAL) die('SLICE FAILED — could not read arm D HISTORICAL_RE source line.')
const DROPPED = '|cited\\s+as'
if (!SRC_HISTORICAL.includes(DROPPED))
  die(`SLICE FAILED — the alternative being dropped is not present in: ${SRC_HISTORICAL}`)
const SRC_STRICT = SRC_HISTORICAL.replace(DROPPED, '').replace('HISTORICAL_RE', 'HISTORICAL_STRICT')
const HISTORICAL_STRICT = new Function(`${SRC_STRICT}\n return HISTORICAL_STRICT`)()

// ------------------------------------------------- known positive, both directions

const KP_HIST = ' * cited as `:605-606` until `626f973d`, when the docblock was rewritten'
const KP_LIVE = ' * walkPopulation() skips directories; see the loop below for the guard'
for (const [label, rx] of [
  ['arm D key', HISTORICAL_RE],
  ['strict key', HISTORICAL_STRICT],
]) {
  if (!rx.test(KP_HIST)) die(`KP FAILED (${label}, positive direction) — did not match the \`until <sha>\` fixture.`)
  if (rx.test(KP_LIVE)) die(`KP FAILED (${label}, negative direction) — matched a block with no historical token.`)
}
// and the one that separates the two keys: a part-5-compliant LIVE pin
const KP_PART5_LIVE =
  ' * the SHALLOW_LABEL docblock, cited as `scripts/verify-harness-typecheck.mjs:367` at `31b7ba5d`'
const splitsOk = HISTORICAL_RE.test(KP_PART5_LIVE) && !HISTORICAL_STRICT.test(KP_PART5_LIVE)
if (!splitsOk)
  die(
    'KP FAILED (separating direction) — the two keys must disagree on a part-5-compliant LIVE pin; ' +
      `armD=${HISTORICAL_RE.test(KP_PART5_LIVE)} strict=${HISTORICAL_STRICT.test(KP_PART5_LIVE)}`,
  )

// ------------------------------------------------- re-partition

const blockOf = new Map()
for (const r of rows) blockOf.set(r, null) // placeholder; arm D exposes `historical`, not the block

// Arm D's own `historical` flag is the arm-D key applied to the pin's block. For the strict
// key the block has to be re-read, so it is recomputed through arm D's own `blockAround`
// via the same sliced code path — by re-running the slice with the strict regex substituted
// for the loose one. One variable, same bytes.
const builtStrict = new Function(
  'fs',
  'path',
  'REPO',
  'stripSource',
  `${SPAN.replace(SRC_HISTORICAL, SRC_STRICT.replace('HISTORICAL_STRICT', 'HISTORICAL_RE'))}
   return { rows }`,
)(fs, path, REPO, stripSource)
if (builtStrict.rows.length !== rows.length)
  die(`SUBSTITUTION CHANGED THE POPULATION — ${rows.length} -> ${builtStrict.rows.length}; the edit is not one variable.`)

const strictHistorical = builtStrict.rows.map((r) => r.historical)

const table = rows.map((r, i) => ({
  rel: r.rel,
  text: r.text,
  writtenOn: r.writtenOn,
  n: r.n,
  unwired: r.newKind,
  histLoose: r.historical,
  histStrict: strictHistorical[i],
  wiredLoose: r.historical ? 'historical citation' : r.newKind,
  wiredStrict: strictHistorical[i] ? 'historical citation' : r.newKind,
}))

// ------------------------------------------------- report

const L = (...x) => console.log(...x)
const HEAD = execFileSync('git', ['-C', REPO, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()

L('unit-690 arm B — wiring the `historical citation` bucket into unit-685 arm D')
L('')
L(`HEAD: ${HEAD}`)
L(`sliced from: ${ARM_D}  (span ${SPAN.length} bytes, lines ${armDSrc.slice(0, a).split('\n').length}-${armDSrc.slice(0, b).split('\n').length})`)
L(`files walked (arm D's own walk): ${files.length}`)
L(`pin TARGET LINES (population, arm D's unit of count): ${rows.length}`)
L('')
L('--- THE TWO KEYS ---')
L(`  arm D, as written : ${SRC_HISTORICAL}`)
L(`  strict, one named alternative removed (\`${DROPPED}\`):`)
L(`                      ${SRC_STRICT}`)
L('')
L('--- KNOWN POSITIVES ---')
L('  both keys match the `until <sha>` fixture                     : PASSED')
L('  both keys reject a block with no historical token             : PASSED')
L('  the two keys DISAGREE on a part-5-compliant LIVE pin          : PASSED')
L('    (arm D key matches it, strict key does not — this is the finding below)')
L('')

const tally = (field) => {
  const by = new Map()
  for (const r of table) by.set(r[field], (by.get(r[field]) ?? 0) + 1)
  return [...by.entries()].sort((x, y) => y[1] - x[1])
}

for (const [label, field] of [
  ['UNWIRED (arm D as published)', 'unwired'],
  ["WIRED with arm D's own label key", 'wiredLoose'],
  ['WIRED with the strict label key', 'wiredStrict'],
]) {
  L(`--- partition: ${label}`)
  for (const [k, n] of tally(field)) L(`${String(n).padStart(3)}  ${k}`)
  L('')
}

const movedLoose = table.filter((r) => r.wiredLoose !== r.unwired)
const movedStrict = table.filter((r) => r.wiredStrict !== r.unwired)
L(`rows moved OUT of a live bucket by arm D's own label key : ${movedLoose.length} of ${rows.length}`)
for (const r of movedLoose)
  L(`    ${r.rel} ${r.text} on :${r.writtenOn} -> :${r.n}   was [${r.unwired}]${r.histStrict ? '' : '   <- matched ONLY by the `cited as` alternative'}`)
L('')
L(`rows moved OUT of a live bucket by the STRICT label key   : ${movedStrict.length} of ${rows.length}`)
for (const r of movedStrict) L(`    ${r.rel} ${r.text} on :${r.writtenOn} -> :${r.n}   was [${r.unwired}]`)
L('')
const onlyLoose = table.filter((r) => r.histLoose && !r.histStrict)
L(`rows the arm-D key calls historical that the strict key does NOT: ${onlyLoose.length}`)
for (const r of onlyLoose) L(`    ${r.rel} ${r.text} on :${r.writtenOn} -> :${r.n}`)
L('')

L('================ PREDICATE ================')
const p7 = movedLoose.length === 5
L(`${p7 ? 'HIT   ' : 'MISS  '}  P7 wiring the bucket moves EXACTLY 5 rows out of the live buckets — moved ${movedLoose.length} under arm D's own key, ${movedStrict.length} under the strict key`)
L('')
L('--- the 5 rows P7 was keyed on: every pin in the file the 12-24 cure touched')
for (const r of table.filter((r) => r.rel.endsWith('verify-harness-typecheck.mjs')))
  L(`    ${r.text} on :${r.writtenOn} -> :${r.n}   unwired [${r.unwired}]  loose=${r.histLoose} strict=${r.histStrict}`)
L('')
L('NOT CHECKED: whether any of these pins is actually stale (grading a pin means reading its')
L('  sentence; this arm reads none), and whether a historical label is TRUE. Arm D\'s population')
L('  is carried unchanged, so any defect in it is carried too.')
