#!/usr/bin/env node
// unit-691 arm A — does an artefact's DECLARED rev contain the pins the artefact cites?
//
// Registered in PREREG.md (committed c34a332e, before this file existed).
//
// Population key is the WIDE census key, registered because the narrow `^HEAD: <sha>` key I would
// have written from habit found 11 files where the wide one finds 247. Both keys are printed into
// the capture so the narrowing is graded rather than asserted.
//
// LEG 1 (universally checkable): is a cited `path:line` past EOF at the DECLARED rev?
// LEG 2: does the declared rev resolve, in this repo, to a COMMIT / to a non-commit object / to
//        nothing at all? Split three ways on purpose — the corpus declares blob shas too, and a
//        two-way split would let "declares a blob" masquerade as "declares a commit we don't have".
//
// brace-slicer-deliberate: none. No body slicing here.

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const UNIT = 'docs/research/unit-691doesanartefactsdeclaredcommitdescribethebytesitread-2026-12-26'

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

// ------------------------------------------------------------------ the two keys, both printed
const DECLARED_RX =
  /^(.{0,40}?)\b(HEAD|head|rev|REV|revision|commit|COMMIT|sha|SHA|tree|at)\b([^\n:]{0,24}):[ \t]*`?([0-9a-f]{7,40})`?/
const NARROW_RX = /^\s*HEAD: ([0-9a-f]{7,40})/
const PIN_RX = /([A-Za-z0-9_][A-Za-z0-9_./+-]*\.(?:mjs|mts|ts|tsx|js|md|json|html|txt)):(\d+)\b/g
const HEAD_LINES = 25

console.log('unit-691 arm A — declared rev vs cited pins')
console.log('')
console.log('KEYS (printed so the narrowing is graded, not asserted):')
console.log('  DECLARED_RX (wide, from the census) =', String(DECLARED_RX))
console.log('  NARROW_RX   (what habit would write) =', String(NARROW_RX))
console.log('  PIN_RX                               =', String(PIN_RX))
console.log('  declared-rev line must fall in the first', HEAD_LINES, 'lines')
console.log('')

const DRIVE_HEAD = git('rev-parse', 'HEAD').trim()
console.log('drive rev (branch pointer, NOT a claim about any file read below):', DRIVE_HEAD)
console.log('NOTE: every figure below is read from the WORKING TREE. This line is the branch')
console.log('      pointer and says nothing about the bytes read — which is this unit\'s subject.')
console.log('')

// ------------------------------------------------------------------ line-count cache
const lineCountCache = new Map()
function lineCountAt(rev, p) {
  const key = rev + ':' + p
  if (lineCountCache.has(key)) return lineCountCache.get(key)
  const blob = gitOrNull('show', `${rev}:${p}`)
  let n = null
  if (blob !== null) {
    const parts = blob.split('\n')
    // a trailing newline produces a final empty element that is not a line
    n = parts.length > 0 && parts[parts.length - 1] === '' ? parts.length - 1 : parts.length
  }
  lineCountCache.set(key, n)
  return n
}

const revKindCache = new Map()
function revKind(sha) {
  if (revKindCache.has(sha)) return revKindCache.get(sha)
  let kind
  const t = gitOrNull('cat-file', '-t', sha)
  if (t === null) kind = 'ABSENT'
  else kind = t.trim() === 'commit' ? 'COMMIT' : t.trim().toUpperCase()
  revKindCache.set(sha, kind)
  return kind
}

// ------------------------------------------------------------------ population
const files = git('ls-files', '--', 'docs/research').split('\n').filter(Boolean)
const members = []
let narrowHits = 0

for (const f of files) {
  let txt
  try {
    txt = fs.readFileSync(path.join(REPO, f), 'utf8')
  } catch {
    continue
  }
  const lines = txt.split('\n')
  let declared = null
  let declaredLine = null
  for (let i = 0; i < Math.min(HEAD_LINES, lines.length); i++) {
    const m = lines[i].match(DECLARED_RX)
    if (m) {
      declared = m[4]
      declaredLine = i + 1
      if (NARROW_RX.test(lines[i])) narrowHits++
      break
    }
  }
  if (!declared) continue

  // pins cited anywhere in the artefact
  const pins = new Map() // "path:line" -> {p, ln}
  for (const m of txt.matchAll(PIN_RX)) {
    pins.set(m[1] + ':' + m[2], { p: m[1], ln: Number(m[2]) })
  }
  if (pins.size === 0) continue
  members.push({ f, declared, declaredLine, pins: [...pins.values()] })
}

// ------------------------------------------------------------------ grade each member
const KP_PATH = `docs/research/unit-689dotheruleswordingandthemeasurementthatproduceditagree-2026-12-26/captures/arm-a-after-repair.txt`

for (const m of members) {
  m.kind = revKind(m.declared)
  m.pastEof = []
  m.resolved = 0
  m.pathAbsent = 0
  if (m.kind !== 'COMMIT') continue
  for (const pin of m.pins) {
    const n = lineCountAt(m.declared, pin.p)
    if (n === null) {
      m.pathAbsent++
      continue
    }
    if (pin.ln > n) m.pastEof.push({ ...pin, count: n })
    else m.resolved++
  }
}

// ------------------------------------------------------------------ KNOWN POSITIVE
const kp = members.find((m) => m.f === KP_PATH)
console.log('--- KNOWN POSITIVE (registered in PREREG; arm aborts if it fails) ---')
if (!kp) {
  console.error('KP FAILED — the unit-689 after-repair capture is NOT in the population.')
  console.error('  expected member:', KP_PATH)
  process.exit(1)
}
console.log('  member present:', kp.f)
console.log('  declared rev  :', kp.declared, `(line ${kp.declaredLine}, kind ${kp.kind})`)
console.log('  past-EOF pins :', kp.pastEof.length)
for (const q of kp.pastEof) console.log(`    ${q.p}:${q.ln}  — file is ${q.count} line(s) at the declared rev`)
if (kp.pastEof.length < 1) {
  console.error('KP FAILED — no past-EOF pin re-found at the declared rev. The arm is broken,')
  console.error('  not the corpus clean. (Hand-confirmed this session: the rule file is 204 lines')
  console.error('  at 601ba8ec and the capture cites it at :223.)')
  process.exit(1)
}
console.log('  KP PASSED')
console.log('')

// ------------------------------------------------------------------ KNOWN NEGATIVE
// Built from a pin verified live at this drive, not from imagination: the first member whose
// pins ALL resolve at its own declared commit. If no such member exists the KN cannot be built
// and that is reported, not papered over.
console.log('--- KNOWN NEGATIVE (registered; a clean pin must not report past-EOF) ---')
const kn = members.find((m) => m.kind === 'COMMIT' && m.pastEof.length === 0 && m.resolved > 0)
if (!kn) {
  console.log('  KN NOT BUILDABLE — no member has a resolvable declared commit with all pins in')
  console.log('  range. Reported, not waived: without it this arm has no uncrippled row and its')
  console.log('  past-EOF figures are ungraded in the negative direction.')
} else {
  console.log('  clean member  :', kn.f)
  console.log('  declared rev  :', kn.declared, `(kind ${kn.kind})`)
  console.log('  pins in range :', kn.resolved, ' past-EOF:', kn.pastEof.length)
  console.log('  KN PASSED')
}
console.log('')

// ------------------------------------------------------------------ this unit's own members
const own = members.filter((m) => m.f.startsWith(UNIT))
console.log("--- PLANT LINE (this unit's own directory, INCLUDED in the figures below) ---")
console.log('  own members:', own.length)
for (const m of own) console.log('   ', m.f, '| declared', m.declared, '| past-EOF', m.pastEof.length)
console.log('')

// ------------------------------------------------------------------ figures
const byKind = new Map()
for (const m of members) byKind.set(m.kind, (byKind.get(m.kind) ?? 0) + 1)
const withPastEof = members.filter((m) => m.pastEof.length > 0)
const otherThanKp = withPastEof.filter((m) => m.f !== KP_PATH)
const allClean = members.filter((m) => m.kind === 'COMMIT' && m.pastEof.length === 0 && m.pathAbsent === 0)

console.log('--- FIGURES ---')
console.log('tracked files under docs/research   :', files.length)
console.log('POPULATION (declared rev in first 25 lines AND >=1 pin):', members.length)
console.log('  of which the NARROW `^HEAD: <sha>` key would have found:', narrowHits)
console.log('declared-rev object kind:')
for (const [k, v] of [...byKind].sort((a, b) => b[1] - a[1])) console.log('   ', String(v).padStart(4), k)
console.log('members with >=1 PAST-EOF pin at their declared rev:', withPastEof.length)
console.log('  ... excluding the unit-689 KP                    :', otherThanKp.length)
console.log('members whose declared rev is a COMMIT and every pin resolves there:', allClean.length)
console.log('')

console.log('--- PAST-EOF MEMBERS (every one, no truncation) ---')
for (const m of withPastEof.sort((a, b) => b.pastEof.length - a.pastEof.length)) {
  console.log(`  ${m.f}`)
  console.log(`    declared ${m.declared} (${m.kind}) at line ${m.declaredLine}; pins ${m.pins.length}, in-range ${m.resolved}, path-absent ${m.pathAbsent}, PAST-EOF ${m.pastEof.length}`)
  for (const q of m.pastEof.slice(0, 6)) console.log(`      ${q.p}:${q.ln}  (file ${q.count} line(s) there)`)
  if (m.pastEof.length > 6) console.log(`      … +${m.pastEof.length - 6} more`)
}
console.log('')

console.log('--- NON-COMMIT / ABSENT DECLARED REVS (leg 2) ---')
const nonCommit = members.filter((m) => m.kind !== 'COMMIT')
console.log('count:', nonCommit.length)
for (const m of nonCommit) console.log(`  ${m.kind.padEnd(7)} ${m.declared}  ${m.f}`)
console.log('')

console.log('--- PREDICTIONS (graded against the registered predicates) ---')
const P = (n, text, hit) => console.log(`  P${n} ${hit ? 'HIT ' : 'MISS'} — ${text}`)
P(1, `population >= 20 (measured ${members.length})`, members.length >= 20)
P(2, `>=1 past-EOF member other than the unit-689 KP (measured ${otherThanKp.length})`, otherThanKp.length >= 1)
P(3, `the KP is in the population and reports >=1 past-EOF pin (measured ${kp.pastEof.length})`, kp.pastEof.length >= 1)
P(4, `>=1 declared rev is not an object in this repo (measured ${byKind.get('ABSENT') ?? 0} ABSENT)`, (byKind.get('ABSENT') ?? 0) >= 1)
P(5, `fewer than half the population reports a past-EOF pin (measured ${withPastEof.length}/${members.length})`, withPastEof.length * 2 < members.length)
console.log('')
console.log('REPORTED, NOT DECIDING: clean members =', allClean.length)
console.log('')
console.log('LIMITS of this arm, stated as findings rather than caveats:')
console.log('  - PAST-EOF is one-directional. A pin that exists at the declared rev but holds')
console.log('    DIFFERENT text is invisible here, and that is the larger half of the class')
console.log('    (Theseus 690 §3(b) found 3 blank-or-different plus 1 past-EOF in one capture;')
console.log('    this arm sees only the 1).')
console.log('  - PIN_RX matches any `path:line`, including a pin an artefact quotes while')
console.log('    DISCUSSING a defect rather than citing a fact. A file that measures this class')
console.log('    joins its own population. That is why the plant line above is printed.')
console.log('  - The declared-rev key takes the FIRST match in the first 25 lines. An artefact')
console.log('    that declares two revs (one per arm) is graded on one of them.')
