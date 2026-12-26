#!/usr/bin/env node
// unit-691 arm B — grade `scripts/lib/read-provenance.mjs` against the KP/KN table registered
// in PREREG.md (committed c34a332e, before any arm existed).
//
// Every cell is driven. A cell that cannot be driven is printed as NOT DRIVEN with its blocker
// named, never omitted and never counted as green — a cripple table with no uncrippled row is
// all green on a dead detector, and a table missing its red row is worse.

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { readProvenance, MATCHES, DIVERGED, ABSENT_AT_REV } from '../../../scripts/lib/read-provenance.mjs'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const UNIT = 'docs/research/unit-691doesanartefactsdeclaredcommitdescribethebytesitread-2026-12-26'
const RULE = 'docs/operations/census-rule-planted-examples-2026-12-25.md'
const FIXTURE = `${UNIT}/captures/kp-fixture.txt`

const git = (...a) =>
  execFileSync('git', ['-C', REPO, ...a], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] })

const rows = []
const record = (cell, expected, got, note) => {
  rows.push({ cell, expected, got, pass: expected === got, note })
}

console.log('unit-691 arm B — grading the provenance header')
console.log('')
console.log('module under test: scripts/lib/read-provenance.mjs')
console.log('module blob at HEAD:', (git('rev-parse', 'HEAD:scripts/lib/read-provenance.mjs') || '').trim() || '(not committed at HEAD)')
console.log('module blob on disk:', git('hash-object', '--', path.join(REPO, 'scripts/lib/read-provenance.mjs')).trim())
console.log('')

// ---------------------------------------------------------------- CELL 1: KN, clean at HEAD
// A tracked path, unmodified, declared at HEAD. Must read MATCHES and the header must be able
// to say CLEAN. Without this row the DIVERGED rows below grade nothing: a detector wired to
// return DIVERGED unconditionally would pass every positive cell.
{
  const p = readProvenance({ repo: REPO, rev: 'HEAD' })
  const st = p.track(path.join(REPO, 'package.json'))
  record('KN  clean tracked path @ HEAD', MATCHES, st, 'package.json, unmodified')
  console.log('--- CELL 1 (KN) header ---')
  console.log(p.header())
  console.log('')
}

// ---------------------------------------------------------------- CELL 2: KP1 = the real 689 condition
// P7 as registered: declared rev 601ba8ec, read path = the rule file whose repair was uncommitted
// when unit-689 arm A ran. This is not an analogy for the defect — it IS the defect's condition,
// reconstructed from the two revs by sha rather than described.
{
  const p = readProvenance({ repo: REPO, rev: '601ba8ec' })
  const st = p.track(path.join(REPO, RULE))
  record('KP1 unit-689 condition (declared 601ba8ec, rule file as read)', DIVERGED, st, 'P7')
  console.log('--- CELL 2 (KP1, P7) header ---')
  console.log(p.header())
  console.log('  cross-check, measured not recalled:')
  console.log('    lines at 601ba8ec:', git('show', `601ba8ec:${RULE}`).split('\n').length - 1)
  console.log('    lines at d8b6fd46:', git('show', `d8b6fd46:${RULE}`).split('\n').length - 1)
  console.log('    lines on disk    :', fs.readFileSync(path.join(REPO, RULE), 'utf8').split('\n').length - 1)
  console.log('')
}

// ---------------------------------------------------------------- CELL 3: KP2 = dirty at HEAD
// The spelling that actually bit unit-689: declared rev = HEAD, file modified on disk.
// Driven against a fixture inside this unit's own directory. The unit's guard is on
// `packages/` and `scripts/`; this path is neither, and it is restored and the restoration
// DIFFED against a pre-action baseline hash rather than assumed.
{
  const abs = path.join(REPO, FIXTURE)
  const baselineHash = git('hash-object', '--', abs).trim()
  const baselineBytes = fs.readFileSync(abs)
  let st = null
  let headerText = ''
  try {
    fs.writeFileSync(abs, baselineBytes.toString('utf8') + 'a line this unit appended, then removed\n')
    const p = readProvenance({ repo: REPO, rev: 'HEAD' })
    st = p.track(abs)
    headerText = p.header()
  } finally {
    fs.writeFileSync(abs, baselineBytes)
  }
  const restoredHash = git('hash-object', '--', abs).trim()
  record('KP2 dirty-at-HEAD tracked fixture', DIVERGED, st, 'the exact unit-689 spelling')
  record(
    'KP2 restoration (diffed against a pre-action baseline hash)',
    baselineHash,
    restoredHash,
    'not assumed',
  )
  console.log('--- CELL 3 (KP2) header, captured while the fixture was dirty ---')
  console.log(headerText)
  console.log('  baseline hash:', baselineHash)
  console.log('  restored hash:', restoredHash)
  console.log('')
}

// ---------------------------------------------------------------- CELL 4: path absent at the rev
// An arm that reads a file created after the rev it declares. Must not read clean.
{
  const p = readProvenance({ repo: REPO, rev: '601ba8ec' })
  const st = p.track(path.join(REPO, `${UNIT}/PREREG.md`))
  record('KP3 path created after the declared rev', ABSENT_AT_REV, st, 'this unit postdates 601ba8ec')
  console.log('--- CELL 4 (KP3) header ---')
  console.log(p.header())
  console.log('')
}

// ---------------------------------------------------------------- CELL 5: empty read set
// The vacuity row. A header over nothing must not be a clean rev.
{
  const p = readProvenance({ repo: REPO, rev: 'HEAD' })
  const h = p.header()
  const ok = h.includes('UNGRADED') && !h.includes('CLEAN AT')
  record('KP4 empty read set is UNGRADED, never CLEAN', true, ok, 'the vacuity row')
  console.log('--- CELL 5 (KP4) header over an empty read set ---')
  console.log(h)
  console.log('')
}

// ---------------------------------------------------------------- CELL 6: unresolvable declared rev
// Arm A measured 33 COMMIT-INTENT declared revs this repo does not have. The header must label
// that rather than emit a clean-looking line for a rev it cannot read.
{
  const p = readProvenance({ repo: REPO, rev: 'a85b4a1131b60a1a9fd3cd54e08db7beef2f0aa4' })
  p.track(path.join(REPO, 'package.json'))
  const h = p.header()
  const ok = h.includes('DECLARED REV DOES NOT RESOLVE') && !h.includes('CLEAN AT')
  record('KP5 unresolvable declared rev is labelled, not refused and not cleaned', true, ok, 'arm A class')
  console.log('--- CELL 6 (KP5) header ---')
  console.log(h)
  console.log('')
}

// ---------------------------------------------------------------- CELL 7: NOT DRIVEN, blocker named
console.log('--- CELL 7: NOT DRIVEN ---')
console.log('  A scratch git repo outside this worktree, to drive the dirty-at-HEAD cell on a')
console.log('  repo with no other history. BLOCKER: this fire\'s sandbox refuses writes outside')
console.log('  the worktree and the four mailbox paths (measured this session: `mkdir /tmp/...`')
console.log('  refused). CELL 3 drives the same comparison inside this worktree instead, so the')
console.log('  mechanism is graded; what is ungraded is only whether it behaves differently in a')
console.log('  repo without this one\'s history, and nothing in the module reads history.')
console.log('')

// ---------------------------------------------------------------- table
console.log('--- CELL TABLE ---')
let fails = 0
for (const r of rows) {
  if (!r.pass) fails++
  console.log(`  ${r.pass ? 'PASS' : 'FAIL'}  ${r.cell}`)
  console.log(`        expected ${JSON.stringify(r.expected)}  got ${JSON.stringify(r.got)}   (${r.note})`)
}
console.log('')
console.log(`cells driven: ${rows.length}   passed: ${rows.length - fails}   failed: ${fails}`)
console.log('')
console.log('--- PREDICTIONS ---')
const p6 = rows.find((r) => r.cell.startsWith('KN'))?.pass && rows.filter((r) => r.cell.startsWith('KP2 dirty')).every((r) => r.pass)
const p7 = rows.find((r) => r.cell.startsWith('KP1'))?.pass
console.log(`  P6 ${p6 ? 'HIT ' : 'MISS'} — planted divergence flips the header AND the clean KN does not`)
console.log(`  P7 ${p7 ? 'HIT ' : 'MISS'} — the helper marks the rule file diverged under the reconstructed unit-689 condition`)
console.log('')
console.log(fails === 0 ? 'ARM B PASSED' : 'ARM B FAILED')
process.exit(fails === 0 ? 0 : 1)
