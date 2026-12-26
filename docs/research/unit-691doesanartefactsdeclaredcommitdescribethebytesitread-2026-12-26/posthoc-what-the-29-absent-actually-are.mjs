#!/usr/bin/env node
// unit-691 — POST-HOC, labelled as such. NOT registered in the PREREG.
//
// Arm A reported 29 ABSENT + 5 BLOB declared revs out of a 43-member population, and used that
// as P4's HIT. A bare count of "declared revs this repo does not have" is unreadable: the wide
// census key includes `at`, `tree` and `sha` alternatives, which can swallow a CONTENT hash
// (a fingerprint, a sha256 prefix) that was never meant to name a commit at all.
//
// So: for every non-COMMIT member, print the matched LINE TEXT and which alternative matched.
// This separates two populations the single number fuses:
//
//   (i) an artefact DECLARING a commit this repo does not have  — a real citation defect
//   (ii) my own key eating a content hash                        — my defect, not the corpus's
//
// It also re-states arm A's leg-1 figures over the sub-population the leg could actually reach,
// because `1 of 43` has 34 members in its denominator for which PAST-EOF was never evaluated.

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const ARM = path.join(
  REPO,
  'docs/research/unit-691doesanartefactsdeclaredcommitdescribethebytesitread-2026-12-26/arm-a-declared-rev-vs-cited-pins.mjs',
)

function git(...a) {
  return execFileSync('git', ['-C', REPO, ...a], {
    encoding: 'utf8',
    maxBuffer: 1 << 28,
    stdio: ['ignore', 'pipe', 'pipe'],
  })
}
function gitOrNull(...a) {
  try {
    return git(...a)
  } catch {
    return null
  }
}

// --- the keys are SLICED out of arm A's own bytes, not re-typed -------------------------------
// (the unit-690 discipline, applied to my own arm: a re-typed reader grades the retyping)
const armSrc = fs.readFileSync(ARM, 'utf8')
function sliceConst(name) {
  const m = armSrc.match(new RegExp('^const ' + name + ' =\\s*\\n?\\s*(/.*/[a-z]*)$', 'm'))
  if (!m) throw new Error('could not slice ' + name + ' out of arm A')
  return m[1]
}
const DECLARED_SRC = sliceConst('DECLARED_RX')
const PIN_SRC = sliceConst('PIN_RX')
const HEAD_LINES = Number((armSrc.match(/^const HEAD_LINES = (\d+)$/m) || [])[1])
if (!HEAD_LINES) throw new Error('could not slice HEAD_LINES out of arm A')

console.log('unit-691 POST-HOC — what the non-COMMIT declared revs actually are')
console.log('')
console.log('keys SLICED from arm A (printed, so the slice is graded):')
console.log('  DECLARED_RX =', DECLARED_SRC)
console.log('  PIN_RX      =', PIN_SRC)
console.log('  HEAD_LINES  =', HEAD_LINES)
console.log('')

const DECLARED_RX = new Function('return ' + DECLARED_SRC)()
const mkPin = () => new Function('return ' + PIN_SRC)()

const files = git('ls-files', '--', 'docs/research').split('\n').filter(Boolean)
const members = []
for (const f of files) {
  let txt
  try {
    txt = fs.readFileSync(path.join(REPO, f), 'utf8')
  } catch {
    continue
  }
  const lines = txt.split('\n')
  let hit = null
  for (let i = 0; i < Math.min(HEAD_LINES, lines.length); i++) {
    const m = lines[i].match(DECLARED_RX)
    if (m) {
      hit = { sha: m[4], word: m[2], suffix: m[3], prefix: m[1], line: i + 1, text: lines[i] }
      break
    }
  }
  if (!hit) continue
  const pins = new Set()
  for (const m of txt.matchAll(mkPin())) pins.add(m[1] + ':' + m[2])
  if (pins.size === 0) continue
  const t = gitOrNull('cat-file', '-t', hit.sha)
  members.push({ f, ...hit, pinCount: pins.size, kind: t === null ? 'ABSENT' : t.trim().toUpperCase() })
}

console.log('population re-derived from the sliced keys:', members.length)
const kinds = new Map()
for (const m of members) kinds.set(m.kind, (kinds.get(m.kind) ?? 0) + 1)
for (const [k, v] of [...kinds].sort((a, b) => b[1] - a[1])) console.log('  ', String(v).padStart(3), k)
console.log('')

// --- classify the matched word -----------------------------------------------------------
// `HEAD` / `commit` / `rev` read as an intent to name a commit.
// `at` / `tree` / `sha` / `SHA` are the alternatives most likely to be eating something else.
const COMMIT_INTENT = new Set(['HEAD', 'head', 'commit', 'COMMIT', 'rev', 'REV', 'revision'])

const nonCommit = members.filter((m) => m.kind !== 'COMMIT')
let intentful = 0
let keyArtefact = 0
console.log('--- EVERY non-COMMIT member, with the line that matched ---')
for (const m of nonCommit) {
  const intent = COMMIT_INTENT.has(m.word)
  if (intent) intentful++
  else keyArtefact++
  console.log(`  [${m.kind}] [${intent ? 'COMMIT-INTENT' : 'KEY-ARTEFACT '}] ${m.sha} (${m.sha.length} hex)`)
  console.log(`      ${m.f}:${m.line}`)
  console.log(`      matched word: ${JSON.stringify(m.word + m.suffix)}   prefix: ${JSON.stringify(m.prefix)}`)
  console.log(`      line text   : ${JSON.stringify(m.text.slice(0, 160))}`)
}
console.log('')
console.log('SPLIT of the non-COMMIT members:')
console.log('  COMMIT-INTENT (HEAD/commit/rev — a real declared-commit defect):', intentful)
console.log('  KEY-ARTEFACT  (at/tree/sha — my wide key ate a non-rev hash)   :', keyArtefact)
console.log('')

// --- leg-1 denominator, restated --------------------------------------------------------
const reachable = members.filter((m) => m.kind === 'COMMIT')
console.log('--- WHAT ARM A ACTUALLY GRADED ON LEG 1 (PAST-EOF) ---')
console.log('members whose declared rev is a COMMIT (the only ones leg 1 could reach):', reachable.length)
console.log('members for which leg 1 was NEVER EVALUATED                             :', members.length - reachable.length)
console.log('')
console.log("Arm A's P5 predicate was `past-EOF members * 2 < population`, measured 1/43 and")
console.log('reported HIT. That HIT is VACUOUS: 34 of the 43 in its denominator never reached')
console.log('the leg at all, so the predicate is satisfied mostly by blindness rather than by')
console.log('cleanliness. The honest figure is the one over the reachable sub-population.')
console.log('')
console.log('Arm A P2 (">=1 past-EOF member other than my KP") was reported MISS at 0. That MISS')
console.log('is likewise an UNDER-REPORT, not an absence: it is 0 of', reachable.length - 1, 'reachable non-KP')
console.log('members, not 0 of 42. The claim that survives is the narrow one.')
