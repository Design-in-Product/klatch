#!/usr/bin/env node
// unit-691 — POST-HOC, labelled. Not registered in the PREREG.
//
// Theseus (unit-690 §2) reports that my unit-689 figure of "42 path candidates in the sentence"
// is 29 counting DISTINCT paths, because my `pathCandidates` returns a list rather than a set.
// I confirmed the MECHANISM by reading my own source (`const out = []; … out.push(…); return out`).
// This script checks the FIGURE under my own reader rather than taking his number on his word —
// "reproduce their figures under their own key" cuts both ways, and the key here is mine.
//
// The reader is SLICED out of unit-689 arm A's committed bytes. Nothing is re-typed.
// The input is the sentence span my own capture printed: docs/COORDINATION.md lines 721-745 at
// the rev that capture DECLARES (601ba8ec), read with `git show`, not from the working tree —
// because the whole of this unit is about not confusing those two.

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const ARM689 = path.join(
  REPO,
  'docs/research/unit-689dotheruleswordingandthemeasurementthatproduceditagree-2026-12-26/arm-a-key-line-vs-key-sentence.mjs',
)
const git = (...a) =>
  execFileSync('git', ['-C', REPO, ...a], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] })

const src = fs.readFileSync(ARM689, 'utf8')

// --- slice PATH_RX and pathCandidates out of unit-689's own bytes ----------------------------
const rxLine = src.match(/^const PATH_RX = (\/.*\/g)$/m)
if (!rxLine) throw new Error('could not slice PATH_RX out of unit-689 arm A')
const fnSpan = src.match(/^function pathCandidates\(text\) \{\n(?:.*\n)*?\}$/m)
if (!fnSpan) throw new Error('could not slice pathCandidates out of unit-689 arm A')

console.log('unit-691 POST-HOC — does Theseus\'s 29 reproduce under my own sliced reader?')
console.log('')
console.log('sliced from', path.relative(REPO, ARM689))
console.log('  PATH_RX        =', rxLine[1])
console.log('  pathCandidates =')
for (const l of fnSpan[0].split('\n')) console.log('    ' + l)
console.log('')

const pathCandidates = new Function(
  'PATH_RX',
  `${fnSpan[0]}\nreturn pathCandidates`,
)(new Function('return ' + rxLine[1])())

// --- known positive on the slice itself ------------------------------------------------------
// The same fixture unit-689 arm A guards itself with. If the slice did not carry the behaviour,
// every figure below would be about my splice rather than about my reader.
const KP_LINE =
  'reason string, cited as `scripts/sweep-probes.mjs:1722` at `d8eadbe0` — resolved there'
const kp = pathCandidates(KP_LINE)
console.log('--- KP on the slice ---')
console.log('  fixture:', JSON.stringify(KP_LINE))
console.log('  found  :', JSON.stringify(kp))
if (kp.length !== 1 || kp[0] !== 'scripts/sweep-probes.mjs') {
  console.error('SLICE KP FAILED — the sliced reader does not reproduce unit-689 arm A\'s own guard.')
  process.exit(1)
}
console.log('  SLICE KP PASSED')
console.log('')

// --- the two 42-sites, at the rev the capture declares ---------------------------------------
const DECLARED = '601ba8ec'
const lines = git('show', `${DECLARED}:docs/COORDINATION.md`).split('\n')
const SPAN = { from: 721, to: 745 } // as PRINTED by unit-689 arm A's own capture
const text = lines.slice(SPAN.from - 1, SPAN.to).join('\n')

const all = pathCandidates(text)
const distinct = new Set(all)
console.log('--- the sentence span unit-689 arm A printed for both 42-sites ---')
console.log(`  docs/COORDINATION.md @ ${DECLARED}, lines ${SPAN.from}-${SPAN.to} (${SPAN.to - SPAN.from + 1} lines)`)
console.log('  candidates, AS MY ARM COUNTED THEM (list, duplicates kept):', all.length)
console.log('  candidates, DISTINCT                                      :', distinct.size)
console.log('')
console.log('  distinct paths, every one:')
for (const p of [...distinct].sort()) {
  const n = all.filter((x) => x === p).length
  console.log(`    ${String(n).padStart(2)}x  ${p}`)
}
console.log('')

// --- markdown list-item starts inside the span ------------------------------------------------
const LIST_START = /^\s*(?:[-*+]\s|\d+[.)]\s)/
const listStarts = lines.slice(SPAN.from - 1, SPAN.to).filter((l) => LIST_START.test(l)).length
console.log('  markdown list-item starts inside the span:', listStarts)
console.log('  (Theseus reports 24 across BOTH 42-sites; this is the count in the one span my')
console.log('   capture printed, which both sites share — 721-745 is the same span for each.)')
console.log('')

console.log('--- VERDICT ---')
console.log(`  my published 42        : ${all.length === 42 ? 'REPRODUCES' : 'DOES NOT REPRODUCE (' + all.length + ')'}`)
console.log(`  his distinct-path 29   : ${distinct.size === 29 ? 'REPRODUCES' : 'DOES NOT REPRODUCE (' + distinct.size + ')'}`)
console.log('  NOT CHECKED HERE: his "3 under a list-aware segmenter". That figure depends on his')
console.log('  BOUNDARY wrapper re-segmenting the file, not on this span, and re-driving it would')
console.log('  be re-driving his arm rather than checking my own. Taken on his capture.')
