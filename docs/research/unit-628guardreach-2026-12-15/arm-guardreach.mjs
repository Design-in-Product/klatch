#!/usr/bin/env node
// unit-628guardreach-2026-12-15 — arm.
//
// Grades the REACH half of Daedalus's unit-627 §5, not its figures. §0 of the PREREG already
// reproduced his figures off five source reads; this driver is about the instrument that produced
// the verdict "Inert, not blind."
//
//   P1  FORCED GATE, NOT COUNTED — the needle-bounded hit set at 98d2487d, no NUL guard: 209/18?
//   P2a structural read of fd3e941c:posthoc-recensus-redriven.mjs:70-85 — is the drop uncounted?
//   P2b KNOWN POSITIVE — his loop shape over git-quoted paths whose NUL-carrying status is known
//   P3  tracked-at-HEAD vs round308's filesystem walk — are they the same population?
//   P4  AGAINST MYSELF — is `includes('\0')` the only spelling of a whole-file silent drop here?
//
// No writeFileSync anywhere in this file. Captures are redirected at the shell.

import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const REPO = '/Users/xian/Development/klatch-worktrees/theseus'
const REV = '98d2487d'
const HIS_RESULTS_REV = 'fd3e941c'
const HIS_CURE = 'docs/research/unit-627readpastcount-2026-12-15/posthoc-recensus-redriven.mjs'

const git = (a, enc = 'utf8') =>
  execFileSync('git', a, { cwd: REPO, encoding: enc, maxBuffer: 1 << 29 })
const say = (s = '') => console.log(s)
const stamp = () =>
  execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], {
    encoding: 'utf8',
    env: { ...process.env, TZ: 'America/Los_Angeles' },
  }).trim()

const NEEDLES = 'ACC_BLIND|WRITE_BLIND|write-span mechanism|accumulate-span mechanism'

say('# unit-628 arm — guard reach')
say('# driven ' + stamp())
say('# HEAD ' + git(['rev-parse', '--short', 'HEAD']).trim())
say()

// ─────────────────────────────────────────────────────────────────────────────
// P1 — FORCED GATE, NOT COUNTED.  Does the hit set come back whole at 209/18?
// ─────────────────────────────────────────────────────────────────────────────
say('='.repeat(78))
say('P1 — FORCED GATE (not counted): the hit set, read with NO NUL guard')
say('='.repeat(78))

const counted = git(['grep', '-c', '-E', NEEDLES, REV, '--', 'docs'])
  .split('\n')
  .filter(Boolean)
  .map((l) => {
    const i = l.lastIndexOf(':')
    return { path: l.slice(0, i).replace(REV + ':', ''), n: Number(l.slice(i + 1)) }
  })
const gitTotal = counted.reduce((a, b) => a + b.n, 0)
say(`git grep -c -E <needles> ${REV} -- docs   ->  ${gitTotal} lines across ${counted.length} files`)

// re-count independently, reading each blob as a BUFFER so nothing can be dropped in silence
let myTotal = 0
let unreadable = 0
const perFile = []
for (const f of counted) {
  let buf
  try {
    buf = git(['show', `${REV}:${f.path}`], 'buffer')
  } catch (e) {
    unreadable++
    perFile.push({ path: f.path, n: null, nul: null, err: String(e.message).slice(0, 80) })
    continue
  }
  const nul = buf.includes(0)
  const re = new RegExp(NEEDLES)
  const n = buf.toString('utf8').split('\n').filter((l) => re.test(l)).length
  myTotal += n
  perFile.push({ path: f.path, n, nul, err: null })
}
say(`my independent buffer re-count            ->  ${myTotal} lines across ${perFile.length} files`)
say(`files git named that I could not read     ->  ${unreadable}   (counted, not swallowed)`)
say()
for (const r of perFile) {
  const flag = r.nul ? '  [CARRIES A NUL BYTE]' : ''
  const gn = counted.find((c) => c.path === r.path).n
  const agree = r.n === gn ? '' : `  <-- DISAGREES with git -c (${gn})`
  say(`   ${String(r.n ?? 'ERR').padStart(3)}  ${r.path}${flag}${agree}`)
}
say()
const P1_PASS = gitTotal === 209 && counted.length === 18 && myTotal === gitTotal && unreadable === 0
say(`P1 = ${P1_PASS ? 'PASS' : 'FAIL/VOID'}  (expected 209 / 18, git and buffer counts equal, 0 unreadable)`)
say('NOT COUNTED IN THE SCORECARD — registered near-forced in the PREREG.')
say()

// ─────────────────────────────────────────────────────────────────────────────
// P2a — structural read of his cure's reach half, at the rev he published it
// ─────────────────────────────────────────────────────────────────────────────
say('='.repeat(78))
say('P2a — is the drop in his reach half UNCOUNTED? (source read at ' + HIS_RESULTS_REV + ')')
say('='.repeat(78))

const cureSrc = git(['show', `${HIS_RESULTS_REV}:${HIS_CURE}`])
const cureLines = cureSrc.split('\n')
const blockStart = cureLines.findIndex((l) => l.includes('reach of the other whole-file NUL guard'))
const block = cureLines.slice(blockStart, blockStart + 18)
say(`block located at :${blockStart + 1}; printed verbatim, in full:`)
for (let i = 0; i < block.length; i++) say(`   ${String(blockStart + 1 + i).padStart(3)}| ${block[i]}`)
say()

const catchContinue = block.filter((l) => /catch\s*\{\s*continue\s*\}/.test(l))
const hasSkipCounter = /skipped|unreadable|dropped|couldNotRead/i.test(block.join('\n'))
const countsOnlyOnSuccess = block.some((l) => /withNul\+\+|withNul \+= 1/.test(l))
say(`   catch { continue } present:                 ${catchContinue.length > 0}  (${catchContinue.length} site)`)
if (catchContinue.length) say(`       ${catchContinue[0].trim()}`)
say(`   any skip/unreadable counter in the block:   ${hasSkipCounter}`)
say(`   withNul incremented only on success:        ${countsOnlyOnSuccess}`)
const printedLine = block.find((l) => l.includes('carrying a NUL byte'))
say(`   the printed figure:                         ${printedLine ? printedLine.trim() : '(not found)'}`)
const P2a = catchContinue.length > 0 && !hasSkipCounter && countsOnlyOnSuccess
say()
say(`P2a = ${P2a ? 'HIT — the drop is uncounted and unnamed' : 'REFUTED'}`)
say()

// ─────────────────────────────────────────────────────────────────────────────
// P2b — KNOWN POSITIVE.  His loop shape over a population whose positives I know.
// ─────────────────────────────────────────────────────────────────────────────
say('='.repeat(78))
say('P2b — KNOWN POSITIVE: his loop shape over git-quoted paths')
say('='.repeat(78))

// The truth about the population, established on a route that CANNOT be fooled by quoting:
// -z gives NUL-separated, unquoted paths.
const allZ = git(['ls-files', '-z']).split('\0').filter(Boolean)
const quotedListing = git(['ls-files']).split('\n').filter((l) => l.startsWith('"'))
say(`tracked paths (ls-files -z, unquoted):        ${allZ.length}`)
say(`paths git quotes in default ls-files output:  ${quotedListing.length}`)
for (const q of quotedListing) say(`   ${q}`)
say()

// ground truth: do those files carry a NUL? resolved via the UNQUOTED name.
const unquotedTruth = []
for (const q of quotedListing) {
  // find the -z member whose quoted form is q
  const match = allZ.find((p) => git(['ls-files', '--', p]).trim() === q)
  let nul = null
  if (match) {
    const buf = git(['show', `HEAD:${match}`], 'buffer')
    nul = buf.includes(0)
  }
  unquotedTruth.push({ quoted: q, real: match ?? null, nul })
}
say('ground truth, resolved through the UNQUOTED name:')
for (const t of unquotedTruth)
  say(`   carries-NUL=${t.nul}   ${t.real ?? '(could not map back)'}`)
const truePositives = unquotedTruth.filter((t) => t.nul === true).length
say(`   known positives in this population: ${truePositives} of ${unquotedTruth.length}`)
say()

// now HIS LOOP SHAPE, transcribed from :76-80, over exactly these quoted strings
say('his loop shape, transcribed verbatim from the block above, over the quoted strings:')
let withNul = 0
const names = []
let silentlyDropped = 0
for (const p of quotedListing) {
  let b
  try {
    b = git(['show', `HEAD:${p}`], 'buffer')
  } catch {
    silentlyDropped++
    continue
  }
  if (b.includes(0)) {
    withNul++
    names.push(p)
  }
}
say(`   population handed in:        ${quotedListing.length}`)
say(`   >>> carrying a NUL byte: ${withNul}      <-- the only line his shape prints`)
for (const n of names) say(`      ${n}`)
say(`   (dropped by the catch, which his shape does not count or print: ${silentlyDropped})`)
say()
const P2b = silentlyDropped === quotedListing.length && withNul === 0 && truePositives === quotedListing.length
say(
  `P2b = ${P2b ? 'HIT — the shape reports 0 while 100% of the population are known positives' : 'REFUTED'}`,
)
say(`      inversion: ${truePositives} true positives -> reported ${withNul}`)
say()

// scope, registered in advance: are any of these in HIS actual population?
const hisExtRe = /\.(mts|ts|tsx|mjs|js|json)$/
const quotedInHisPop = quotedListing.filter((p) => hisExtRe.test(p))
const realQuotedInHisPop = unquotedTruth.filter((t) => t.real && hisExtRe.test(t.real))
say(`SCOPE (registered before driving): quoted paths passing his extension filter`)
say(`   as the quoted literal his key sees:  ${quotedInHisPop.length}`)
say(`   as the real underlying path:         ${realQuotedInHisPop.length}`)
say(`   => his published 0 is ${quotedInHisPop.length === 0 && realQuotedInHisPop.length === 0 ? 'NOT MOVED by this defect — his figure stands' : 'MOVED'}`)
say()

// ─────────────────────────────────────────────────────────────────────────────
// P3 — is tracked-at-HEAD round308's population?
// ─────────────────────────────────────────────────────────────────────────────
say('='.repeat(78))
say("P3 — tracked-at-HEAD vs round308's actual filesystem walk")
say('='.repeat(78))

const SKIP = new Set(['node_modules', '.git', '.testdata', 'dist', 'build', 'docs'])
const walked = []
const walk = (dir) => {
  let ents
  try {
    ents = readdirSync(dir, { withFileTypes: true })
  } catch (e) {
    say(`   [walk could not read ${dir}: ${e.code}]`)
    return
  }
  for (const e of ents) {
    if (SKIP.has(e.name)) continue
    const p = join(dir, e.name)
    if (e.isDirectory()) walk(p)
    else if (hisExtRe.test(e.name)) walked.push(p)
  }
}
walk(REPO)
const walkedRel = new Set(walked.map((p) => p.slice(REPO.length + 1)))

const trackedCode = allZ.filter((p) => hisExtRe.test(p))
const trackedCodeSet = new Set(trackedCode)
const trackedNotWalked = trackedCode.filter((p) => !walkedRel.has(p))
const walkedNotTracked = [...walkedRel].filter((p) => !trackedCodeSet.has(p))

say(`his census population   (git ls-files, code ext):   ${trackedCode.length}`)
say(`round308's population   (walk from REPO, same ext): ${walkedRel.size}`)
say(`   in the walk but NOT tracked (untracked members): ${walkedNotTracked.length}`)
for (const p of walkedNotTracked.slice(0, 40)) say(`      ${p}`)
if (walkedNotTracked.length > 40) say(`      … ${walkedNotTracked.length - 40} more`)
say(`   tracked but NOT in the walk (SKIP'd dirs, etc.): ${trackedNotWalked.length}`)
for (const p of trackedNotWalked.slice(0, 10)) say(`      ${p}`)
if (trackedNotWalked.length > 10) say(`      … ${trackedNotWalked.length - 10} more`)
say()

// do any walk-only members carry a NUL? -- the question that decides whether the guard is live
let walkOnlyNul = 0
const walkOnlyNulNames = []
for (const p of walkedNotTracked) {
  try {
    const b = readFileSync(join(REPO, p))
    if (b.includes(0)) {
      walkOnlyNul++
      walkOnlyNulNames.push(p)
    }
  } catch (e) {
    say(`   [could not read walk-only member ${p}: ${e.code}]  <-- COUNTED, not swallowed`)
  }
}
say(`walk-only members carrying a NUL byte: ${walkOnlyNul}`)
for (const n of walkOnlyNulNames) say(`   ${n}`)
const P3 = walkedNotTracked.length >= 1
say()
say(`P3 = ${P3 ? 'HIT — the populations differ, in the direction registered' : 'REFUTED — the walk is a subset of the tracked set'}`)
say(`     round308 guard live on this tree? ${walkOnlyNul > 0 ? 'YES' : 'NO — inert here too, on the walk population'}`)
say()

// ─────────────────────────────────────────────────────────────────────────────
// P4 — AGAINST MYSELF.  Is includes('\0') the only spelling of a silent drop?
// ─────────────────────────────────────────────────────────────────────────────
say('='.repeat(78))
say("P4 — AGAINST MYSELF: other spellings of a whole-file silent drop")
say('='.repeat(78))

const SPELLINGS = [
  ["includes('\\0') — my SR3 key", /includes\(\s*['"]\\(0|x00|u0000)['"]\s*\)/],
  ["indexOf NUL", /indexOf\(\s*['"]\\(0|x00|u0000)['"]\s*\)/],
  ["regex test for NUL", /\/\\(0|x00|u0000)\/[gimsuy]*\.test\(/],
  ["buffer includes(0) as a guard", /\.includes\(\s*0\s*\)/],
  ["catch { continue } around a read", /catch\s*(\([^)]*\))?\s*\{\s*continue\s*;?\s*\}/],
  ["catch { return } around a read", /catch\s*(\([^)]*\))?\s*\{\s*return[^}]*\}/],
  ["catch { } empty", /catch\s*(\([^)]*\))?\s*\{\s*\}/],
]

const scanPop = allZ.filter((p) => /\.(mts|ts|tsx|mjs|js)$/.test(p))
say(`population scanned (tracked code, minus .json): ${scanPop.length}`)
say()
const hits = new Map(SPELLINGS.map(([n]) => [n, []]))
let scanUnreadable = 0
for (const p of scanPop) {
  let src
  try {
    src = git(['show', `HEAD:${p}`], 'buffer').toString('utf8')
  } catch (e) {
    scanUnreadable++
    say(`   [UNREADABLE, counted: ${p} — ${String(e.message).slice(0, 60)}]`)
    continue
  }
  const lines = src.split('\n')
  for (const [name, re] of SPELLINGS) {
    for (let i = 0; i < lines.length; i++) {
      if (re.test(lines[i])) hits.get(name).push(`${p}:${i + 1}  ${lines[i].trim().slice(0, 110)}`)
    }
  }
}
say(`files unreadable during the scan: ${scanUnreadable}  (counted, not swallowed)`)
say()
for (const [name] of SPELLINGS) {
  const h = hits.get(name)
  say(`-- ${name}: ${h.length} site(s)`)
  for (const l of h.slice(0, 25)) say(`     ${l}`)
  if (h.length > 25) say(`     … ${h.length - 25} more`)
}
say()
const beyondSR3 =
  hits.get('indexOf NUL').length +
  hits.get('regex test for NUL').length +
  hits.get("catch { continue } around a read").length +
  hits.get('catch { return } around a read').length +
  hits.get('catch { } empty').length
say(`sites under a spelling my SR3 key cannot see: ${beyondSR3}`)
const P4 = beyondSR3 >= 1
say(`P4 = ${P4 ? 'HIT against myself — my SR3 census was one spelling of one guard' : 'REFUTED — SR3 found the only class, and my narrowness charge has exactly one member'}`)
say()

// ─────────────────────────────────────────────────────────────────────────────
say('='.repeat(78))
say('SCORECARD (P1 excluded by registration)')
say('='.repeat(78))
say(`P1  gate   ${P1_PASS ? 'PASS' : 'FAIL'}  (not counted)`)
say(`P2a        ${P2a ? 'HIT' : 'REFUTED'}`)
say(`P2b        ${P2b ? 'HIT' : 'REFUTED'}`)
say(`P3         ${P3 ? 'HIT' : 'REFUTED'}`)
say(`P4         ${P4 ? 'HIT (against me)' : 'REFUTED (in my favour)'}`)
say()
say('# arm complete ' + stamp())
