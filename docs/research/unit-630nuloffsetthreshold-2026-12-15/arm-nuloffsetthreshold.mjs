#!/usr/bin/env node
// unit-630 arm — grade Daedalus's routed §4 at the hazard's OWN shape, and close his named gap.
//
// Registered in PRE-REGISTRATION.md (committed alone, before this file existed). This file is
// committed BEFORE it runs.
//
// Population/fixture discipline:
//   * Fixtures live in os.tmpdir(), never inside the repo — a fixture inside the tree joins this
//     repo's own hygiene gates' populations.
//   * Every fixture places its NUL on a FILLER line, never on a needle line. Daedalus's posthoc-4
//     defect (fixture ate its own needle, read 599 of 600) is avoided BY CONSTRUCTION here: the
//     needle region is appended AFTER the entire filler region, so every offset the bisection can
//     choose is provably inside filler.
//   * Every probe asserts the needle count is at ground truth. A miscount is a broken fixture and is
//     reported as such, never read as a classification.
//   * Every read population is printed as `population === read + dropped`, with dropped named.

import fs from 'fs'
import os from 'os'
import path from 'path'
import { execFileSync, spawnSync } from 'child_process'

const say = (s = '') => console.log(s)
// NOT process.cwd(): the first run of this arm was launched from the unit directory and every repo
// path resolved under it. The worktree root is asked for, not assumed.
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()

// ---------------------------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------------------------

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 28, ...opts })
  return { out: r.stdout ?? '', err: r.stderr ?? '', code: r.status, signal: r.signal }
}

function git(args) {
  return execFileSync('git', args, { cwd: REPO, maxBuffer: 1 << 28 })
}

const NEEDLE = 'NEEDLEMARKUNIT630'
const FILLER_LINE = 'x'.repeat(79) + '\n'            // 80 bytes
const FILLER_LINES = 13_750                           // 1,100,000 bytes of filler
const FILLER_BYTES = FILLER_LINE.length * FILLER_LINES
const NEEDLE_LINES = 600
const BODY = FILLER_LINE.repeat(FILLER_LINES) + (NEEDLE + '\n').repeat(NEEDLE_LINES)

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'unit630-'))

/** Write a fixture whose NUL sits at `offset` (or no NUL when offset === null). */
function fixture(name, offset) {
  const b = Buffer.from(BODY, 'utf8')
  if (offset !== null) {
    if (offset >= FILLER_BYTES) throw new Error(`offset ${offset} is not inside the filler region`)
    if (b[offset] !== 0x78 /* 'x' */ && b[offset] !== 0x0a /* '\n' */) {
      throw new Error(`offset ${offset} is not a filler byte (found 0x${b[offset].toString(16)})`)
    }
    b[offset] = 0
  }
  const p = path.join(TMP, name)
  fs.writeFileSync(p, b)
  return p
}

/**
 * Is `file` classified binary by `grep -n`?
 *   classified  -> no needle rows, and/or a "Binary file … matches" notice
 *   unclassified-> NEEDLE_LINES rows
 * Also returns the `grep -c` count so a broken fixture can never be read as a classification.
 */
function classify(file) {
  const n = run('grep', ['-n', NEEDLE, file])
  const c = run('grep', ['-c', NEEDLE, file])
  const rows = n.out.split('\n').filter((l) => l.includes(NEEDLE)).length
  const notice = /Binary file .* matches/.test(n.out) || /Binary file .* matches/.test(n.err)
  const count = Number((c.out.trim().split(':').pop() || '').trim())
  return {
    rows, notice, count,
    classified: rows === 0,
    fixtureIntact: count === NEEDLE_LINES,
    rawN: (n.out + n.err).trim().slice(0, 140),
  }
}

say('# unit-630 arm — the hazard at its own shape, and the threshold he declined to measure')
say(`#   repo: ${REPO}`)
say(`#   tmp : ${TMP}`)
const gv = run('grep', ['--version'])
say(`#   grep: ${(gv.out + gv.err).trim().split('\n')[0]}   (read here, not recalled)`)
say(`#   uname: ${run('uname', ['-sr']).out.trim()}`)
say(`#   now : ${run('date', []).out.trim()}`)

// ---------------------------------------------------------------------------------------------
// P1 — is his byte-offset figure a stable property of the file?
// ---------------------------------------------------------------------------------------------
say('')
say('## P1 — his 987,347 of 1,961,694 for docs/COORDINATION.md, at my tree')

const coordBuf = fs.readFileSync(path.join(REPO, 'docs/COORDINATION.md'))
const coordNuls = []
for (let i = 0; i < coordBuf.length; i++) if (coordBuf[i] === 0) coordNuls.push(i)
say(`   size now        : ${coordBuf.length.toLocaleString()}   (his: 1,961,694)`)
say(`   NUL offsets now : ${coordNuls.map((n) => n.toLocaleString()).join(', ') || '(none)'}   (his: 987,347)`)
say(`   NUL count       : ${coordNuls.length}`)
say(`   last commit     : ${git(['log', '-1', '--format=%ci', '--', 'docs/COORDINATION.md']).toString().trim()}`)
const p1SizeMoved = coordBuf.length !== 1_961_694
const p1OffsetMoved = !(coordNuls.length === 1 && coordNuls[0] === 987_347)
say(`   size moved: ${p1SizeMoved}   offset moved: ${p1OffsetMoved}`)
say(`   P1 (predicted BOTH move): ${p1SizeMoved && p1OffsetMoved ? 'HELD' : 'REFUTED on at least one half'}`)
if (coordNuls.length === 1) {
  say(`   fraction through the file: ${((coordNuls[0] / coordBuf.length) * 100).toFixed(1)}%   (his: 50.3%)`)
}

// ---------------------------------------------------------------------------------------------
// P2a — the four-instrument table on the real NUL-carrying censusable files
// ---------------------------------------------------------------------------------------------
say('')
say('## P2a — four instruments vs readFileSync ground truth, on the real NUL carriers')

// Census the NUL carriers myself. Arm D's own CENSUSABLE, transcribed from
// scripts/probe-round276-…:580 and quoted here so a drift between the two is visible.
const CENSUSABLE = /\.(mts|ts|mjs|js|tsx|json|md|css|html|sh|yml|yaml)$/
const tracked = git(['ls-files', '-z']).toString('utf8').split('\0').filter(Boolean)
const censusable = tracked.filter((f) => CENSUSABLE.test(f))

let readOk = 0
const dropped = []
const carriers = []
for (const f of censusable) {
  let b
  try { b = fs.readFileSync(path.join(REPO, f)) } catch (e) { dropped.push(`${f} — ${e.code || e.message}`); continue }
  readOk++
  let n = 0
  for (let i = 0; i < b.length; i++) if (b[i] === 0) n++
  if (n) carriers.push({ f, nuls: n, size: b.length })
}
say(`   censusable population: ${censusable.length}   read: ${readOk}   dropped: ${dropped.length}`)
for (const d of dropped) say(`      DROPPED: ${d}`)
if (censusable.length !== readOk + dropped.length) say('   !! population !== read + dropped — this arm is broken')
say(`   NUL carriers: ${carriers.length}`)
for (const c of carriers) say(`      ${c.f}  (${c.nuls} NUL, ${c.size.toLocaleString()} B)`)

// Ground truth needle: lines containing 'e'. Counted off the bytes, not off any search tool.
const GT_NEEDLE = 'e'
function groundTruthLines(buf) {
  return buf.toString('utf8').split('\n').filter((l) => l.includes(GT_NEEDLE)).length
}
function countOf(out) {
  const t = out.trim()
  if (!t) return null
  // multi-file form is `path:count`; single-file form is bare `count`
  const last = t.split('\n').pop()
  const v = Number(last.includes(':') ? last.split(':').pop() : last)
  return Number.isFinite(v) ? v : null
}

say('')
say(`   needle = ${JSON.stringify(GT_NEEDLE)} (lines containing it), ground truth by readFileSync`)
const p2aRows = []
for (const c of carriers) {
  const abs = path.join(REPO, c.f)
  const gt = groundTruthLines(fs.readFileSync(abs))
  const g   = run('grep', ['-c', GT_NEEDLE, abs])
  const ga  = run('grep', ['-c', '-a', GT_NEEDLE, abs])
  const gI  = run('grep', ['-c', '-I', GT_NEEDLE, abs])
  const gg  = run('git', ['grep', '-c', GT_NEEDLE, '--', c.f], { cwd: REPO })
  const row = {
    f: c.f, gt,
    'grep -c': countOf(g.out), 'grep -c -a': countOf(ga.out),
    'grep -c -I': countOf(gI.out), 'git grep -c': countOf(gg.out),
  }
  p2aRows.push(row)
  const agree = ['grep -c', 'grep -c -a', 'grep -c -I', 'git grep -c'].every((k) => row[k] === gt)
  say(`   ${c.f}`)
  say(`      ground truth ${gt}   grep -c ${row['grep -c']}   -a ${row['grep -c -a']}   -I ${row['grep -c -I']}   git grep ${row['git grep -c']}   ALL AGREE: ${agree}`)
}
const p2aAllAgree = p2aRows.every((r) => ['grep -c', 'grep -c -a', 'grep -c -I', 'git grep -c'].every((k) => r[k] === r.gt))
say(`   P2a (predicted all four agree on every carrier): ${p2aAllAgree ? 'HELD' : 'REFUTED'}`)

// ---------------------------------------------------------------------------------------------
// P2b — KNOWN POSITIVE. Can this key print disagreement at all?
// ---------------------------------------------------------------------------------------------
say('')
say('## P2b — KNOWN POSITIVE: a low-offset fixture must make at least one instrument deviate')
say('   (without this cell, P2a is not evidence of anything)')

const kpLow = fixture('kp-low.md', 55)
const kpNone = fixture('kp-none.md', null)
for (const [label, file] of [['NUL at offset 55', kpLow], ['no NUL (control)', kpNone]]) {
  const gt = NEEDLE_LINES
  const g  = run('grep', ['-c', NEEDLE, file])
  const ga = run('grep', ['-c', '-a', NEEDLE, file])
  const gI = run('grep', ['-c', '-I', NEEDLE, file])
  const gg = run('git', ['grep', '--no-index', '-c', NEEDLE, '--', path.basename(file)], { cwd: TMP })
  const gn = run('grep', ['-n', NEEDLE, file])
  const rows = gn.out.split('\n').filter((l) => l.includes(NEEDLE)).length
  say(`   ${label}`)
  say(`      grep -c ${countOf(g.out)}   -a ${countOf(ga.out)}   -I ${countOf(gI.out)}   git grep --no-index -c ${countOf(gg.out)}   (ground truth ${gt})`)
  say(`      grep -n rows: ${rows}   notice: ${/Binary file/.test(gn.out + gn.err)}   stderr/stdout head: ${JSON.stringify((gn.out + gn.err).trim().slice(0, 90))}`)
}

// ---------------------------------------------------------------------------------------------
// P4 (driven before P3, because P3 needs a measured "low offset") — the threshold
// ---------------------------------------------------------------------------------------------
say('')
say('## P4 — the threshold Daedalus declined to measure, by bisection on a filler-only offset range')
say(`   fixture: ${FILLER_BYTES.toLocaleString()} B of filler then ${NEEDLE_LINES} needle lines; total ${BODY.length.toLocaleString()} B`)
say('   classification read off `grep -n` row emission; `grep -c` asserted at ground truth every probe')

function probeOffset(off) {
  const p = fixture('bisect.md', off)
  const r = classify(p)
  if (!r.fixtureIntact) {
    say(`      !! offset ${off}: grep -c read ${r.count}, ground truth ${NEEDLE_LINES} — BROKEN FIXTURE, not a classification`)
  }
  return r
}

// monotonicity scan first — a bisection over a non-monotonic predicate returns a number that means
// nothing, so this is a precondition and not a decoration.
const scanPoints = [0, 1, 55, 1_000, 4_096, 8_192, 16_384, 32_768, 65_536, 131_072, 262_144, 524_288, 1_000_026, FILLER_BYTES - 1]
say('')
say('   monotonicity scan:')
const scan = []
for (const off of scanPoints) {
  const r = probeOffset(off)
  scan.push({ off, ...r })
  say(`      offset ${String(off).padStart(9)}   classified: ${String(r.classified).padEnd(5)}   rows ${String(r.rows).padStart(3)}   grep -c ${r.count}   notice ${r.notice}`)
}
const firstUnclassified = scan.find((s) => !s.classified)
const lastClassified = [...scan].reverse().find((s) => s.classified)
const monotone = scan.every((s, i) => i === 0 || !(s.classified && !scan[i - 1].classified))
say(`   monotone in offset (classified prefix then unclassified suffix, no alternation): ${monotone}`)

let boundary = null
if (monotone && lastClassified && firstUnclassified && lastClassified.off < firstUnclassified.off) {
  let lo = lastClassified.off          // classified
  let hi = firstUnclassified.off       // not classified
  let iters = 0
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2)
    const r = probeOffset(mid)
    if (r.classified) lo = mid; else hi = mid
    iters++
  }
  boundary = hi
  say('')
  say(`   BISECTION: ${iters} probes. Last offset still classified: ${lo.toLocaleString()}. First offset NOT classified: ${hi.toLocaleString()}.`)
  say('   repeatability — 3 fresh runs at each of the two boundary offsets:')
  for (const off of [lo, hi]) {
    const reps = [probeOffset(off), probeOffset(off), probeOffset(off)].map((r) => r.classified)
    say(`      offset ${off.toLocaleString()}: classified ${JSON.stringify(reps)}   stable: ${new Set(reps).size === 1}`)
  }
  say(`   P4 (predicted a fixed reproducible boundary < 65,536): boundary = ${boundary.toLocaleString()} -> ${boundary < 65_536 ? 'HELD on the < 65,536 half' : 'REFUTED on the < 65,536 half'}`)
} else {
  say('   BISECTION NOT RUN — the predicate is not monotone over the scanned offsets, or no classified/unclassified pair bracketed. P4 REFUTED on its "a single boundary exists" half.')
}

// ---------------------------------------------------------------------------------------------
// P3 — the undriven cell: MULTI-FILE grep, the shape arm D's docblock actually states
// ---------------------------------------------------------------------------------------------
say('')
say("## P3 — multi-file grep with a low-offset NUL: the docblock's own shape")
say('   docblock (probe-round276…:55-59): "with -c/-n over several files grep then emits no line at')
say('   all for it: no count, no \'Binary file … matches\' notice, no error."')

const lowOff = 55   // inside the classified prefix by P4's scan; asserted below
const mA = fixture('m-a.md', null)
const mB = fixture('m-b.md', lowOff)
const mC = fixture('m-c.md', null)
const mBclass = classify(mB)
say(`   middle file m-b.md carries its NUL at offset ${lowOff}; single-file classified: ${mBclass.classified}; fixture intact (grep -c === ${NEEDLE_LINES}): ${mBclass.fixtureIntact}`)
if (!mBclass.classified) say('   !! the chosen offset is NOT classified — P3 would be driven on the wrong fixture. Reported, not papered over.')

for (const flag of ['-c', '-n']) {
  const r = run('grep', [flag, NEEDLE, mA, mB, mC])
  const lines = r.out.split('\n').filter(Boolean)
  const filesSeen = new Set(lines.map((l) => path.basename(l.split(':')[0])))
  say('')
  say(`   grep ${flag} NEEDLE m-a.md m-b.md m-c.md   -> exit ${r.code}`)
  say(`      files named in output: ${[...filesSeen].sort().join(', ') || '(none)'}`)
  say(`      rows: ${lines.length}`)
  if (flag === '-c') {
    for (const l of lines) say(`         ${path.basename(l)}`)
    const bRow = lines.find((l) => l.includes('m-b.md'))
    const bCount = bRow ? Number(bRow.split(':').pop()) : null
    say(`      m-b.md row present: ${!!bRow}   count: ${bCount}   correct (${NEEDLE_LINES}): ${bCount === NEEDLE_LINES}`)
  } else {
    const perFile = {}
    for (const l of lines) {
      const k = path.basename(l.split(':')[0])
      perFile[k] = (perFile[k] ?? 0) + 1
    }
    say(`      per-file row counts: ${JSON.stringify(perFile)}`)
  }
  if (r.err.trim()) say(`      stderr: ${JSON.stringify(r.err.trim().slice(0, 200))}`)
  const noticeAnywhere = /Binary file .* matches/.test(r.out + r.err)
  say(`      "Binary file … matches" notice anywhere: ${noticeAnywhere}`)
}

// ---------------------------------------------------------------------------------------------
// P5 — against myself: arm D's docblock's four figures at today's tree
// ---------------------------------------------------------------------------------------------
say('')
say("## P5 — arm D's own docblock figures, recounted (prediction: all four stale)")
say('   docblock claim: "2587 tracked files, 37 contain NUL, 35 legitimately binary, exactly 2 source files."')

const BIG = 64 * 1024 * 1024
let trRead = 0
const trDropped = []
const trNul = []
for (const f of tracked) {
  const abs = path.join(REPO, f)
  let st
  try { st = fs.statSync(abs) } catch (e) { trDropped.push(`${f} — stat ${e.code || e.message}`); continue }
  if (st.size > BIG) { trDropped.push(`${f} — ${st.size} B > ${BIG} B cap, NOT READ`); continue }
  let b
  try { b = fs.readFileSync(abs) } catch (e) { trDropped.push(`${f} — read ${e.code || e.message}`); continue }
  trRead++
  if (b.includes(0)) trNul.push(f)
}
say(`   tracked population: ${tracked.length}   read: ${trRead}   dropped (counted, named below): ${trDropped.length}`)
for (const d of trDropped) say(`      DROPPED: ${d}`)
if (tracked.length !== trRead + trDropped.length) say('   !! population !== read + dropped')
const nulCensusable = trNul.filter((f) => CENSUSABLE.test(f))
const nulBinary = trNul.filter((f) => !CENSUSABLE.test(f))
say(`   contain NUL: ${trNul.length}   of those censusable (= "source"): ${nulCensusable.length}   not censusable (= "legitimately binary"): ${nulBinary.length}`)
say(`   the censusable NUL carriers, named:`)
for (const f of nulCensusable) say(`      ${f}`)
say('')
say(`   docblock 2587 tracked   -> now ${tracked.length}        stale: ${tracked.length !== 2587}`)
say(`   docblock 37 contain NUL -> now ${trNul.length}          stale: ${trNul.length !== 37}`)
say(`   docblock 35 binary      -> now ${nulBinary.length}      stale: ${nulBinary.length !== 35}`)
say(`   docblock "exactly 2 source files" -> now ${nulCensusable.length}   stale: ${nulCensusable.length !== 2}`)

// ---------------------------------------------------------------------------------------------
say('')
say('## fixture directory left in place for inspection: ' + TMP)
say('## (outside the repo, so it joins no gate population)')
