#!/usr/bin/env node
// unit-631 — arm. Committed BEFORE it runs. Drives the eight cells registered in this unit's
// PRE-REGISTRATION.md, in that order, and writes one capture.
//
// Design notes that are part of the measurement, not commentary:
//
//  * Every grep cell is MULTI-FILE by construction, and every NUL-carrying fixture is accompanied by
//    a byte-identical NUL-FREE control in the same argv, so "no row for this file" cannot be the
//    shape's own output format. (This is the thing Theseus's unit-630 §4 says neither of us did; the
//    argv width is printed for every cell so the claim is checkable off the capture rather than off
//    a memo's prose.)
//  * "Classified" is defined operationally and both halves are recorded separately:
//      classified := `grep -n` emits ZERO data rows for the file  AND  a `Binary file … matches`
//      notice naming it appears. A cell where those two disagree is printed as DISAGREE, never
//      collapsed into a boolean.
//  * Ground truth is `grep -c`'s count compared against the count built into the fixture. A probe
//    whose ground truth is wrong is a broken fixture and is reported as such, not as a classification.
//  * NOTHING is written anywhere inside this repo except this unit's own capture file. P8 copies
//    COORDINATION.md into a fresh temp dir OUTSIDE the repo, at the depth the tool expects
//    (`docs/COORDINATION.md` relative to cwd), and runs the real archive pass there.
//  * No raw NUL byte is ever written into the capture: every string lifted out of COORDINATION.md
//    goes through sanitize() first. A capture carrying a NUL would make this unit a second carrier
//    and would redden the very gate under discussion.

import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const out = []
const say = (s = '') => { out.push(s); console.log(s) }
const sanitize = (s) => s.replace(/\u0000/g, '<NUL>').replace(/\r/g, '<CR>')

const run = (cmd, args, cwd) => {
  try {
    return { rc: 0, text: execFileSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 }) }
  } catch (e) {
    return { rc: e.status ?? -1, text: (e.stdout ?? '') + (e.stderr ? `\n[stderr] ${e.stderr}` : '') }
  }
}

// ---------------------------------------------------------------- P0, environment

say('# unit-631 arm — threshold shape, a second build, his two claims about my artefacts, archive reach')
say('# driven ' + execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim())
say('# repo root ' + REPO)
say('# tree      ' + run('git', ['rev-parse', 'HEAD'], REPO).text.trim())
say('# prereg    ' + run('git', ['log', '-1', '--format=%h %s', '--', 'docs/research/unit-631thresholdshapeandarchivereach-2026-12-16/PRE-REGISTRATION.md'], REPO).text.trim())
say()

// grep builds, DISCOVERED not assumed
const CANDIDATE_BUILDS = [
  '/usr/bin/grep',
  'ggrep',
  '/opt/homebrew/bin/ggrep',
  '/opt/homebrew/opt/grep/libexec/gnubin/grep',
  '/usr/local/bin/ggrep',
  '/usr/local/opt/grep/libexec/gnubin/grep',
]
const builds = []
say('## P0 — grep builds present on this machine (discovered, one `--version` each)')
for (const cand of CANDIDATE_BUILDS) {
  const r = run(cand, ['--version'], REPO)
  const first = (r.text.split('\n')[0] || '').trim()
  if (r.rc === 0 && first) {
    const already = builds.find((b) => b.version === first)
    say(`   ${cand.padEnd(45)} ${first}${already ? `   (same build as ${already.path} — not counted twice)` : ''}`)
    if (!already) builds.push({ path: cand, version: first })
  } else {
    say(`   ${cand.padEnd(45)} not present`)
  }
}
say(`   DISTINCT builds found: ${builds.length}   ${JSON.stringify(builds.map((b) => b.version))}`)
say()

const PRIMARY = builds[0]?.path ?? 'grep'
const SECOND = builds[1]?.path ?? null

// ---------------------------------------------------------------- fixture machinery

const NEEDLE = 'NEEDLE_LINE'
const HITS = 600

// Builds a file: `fillerBytes` worth of filler lines FIRST, then HITS needle lines. Every offset
// below fillerBytes is therefore provably on a filler line, so planting a NUL there cannot eat a
// needle (the posthoc-4 defect of mine that Theseus's unit-630 §1 excludes by construction).
function makeBase(fillerBytes) {
  let s = ''
  let n = 1
  while (Buffer.byteLength(s, 'utf8') < fillerBytes) { s += `line ${n} filler text filler text\n`; n++ }
  const fillerLen = Buffer.byteLength(s, 'utf8')
  for (let k = 0; k < HITS; k++) s += `${NEEDLE} ${k}\n`
  return { text: s, fillerLen, total: Buffer.byteLength(s, 'utf8') }
}

const withNulsAt = (text, offsets) => {
  const b = Buffer.from(text, 'utf8')
  for (const at of offsets) b[at] = 0
  return b
}

const parseCounts = (t) => {
  const m = {}
  for (const l of t.split('\n').filter(Boolean)) { const i = l.lastIndexOf(':'); if (i > 0) m[l.slice(0, i)] = l.slice(i + 1) }
  return m
}

// One multi-file cell: subject + NUL-free control, both in the same argv.
// Returns { rows, notice, classified, truthOk, countSeen, argvWidth, disagree }
function cell(dir, subjectName, controlName, build = PRIMARY, extraFlags = []) {
  const argv = [...extraFlags, NEEDLE, subjectName, controlName]
  const c = run(build, ['-c', ...argv], dir)
  const counts = parseCounts(c.text)
  const countSeen = counts[subjectName]
  const truthOk = countSeen !== undefined && Number(countSeen) === HITS

  const n = run(build, ['-n', ...argv], dir)
  const dataRows = n.text.split('\n').filter((l) => l.startsWith(subjectName + ':')).length
  const notice = /^Binary file/m.test(n.text) && n.text.includes(subjectName)
  const noRows = dataRows === 0
  return {
    argvWidth: argv.length - 1 - extraFlags.length,
    countSeen, truthOk, dataRows, notice,
    classified: noRows && notice,
    disagree: noRows !== notice,
    controlRows: n.text.split('\n').filter((l) => l.startsWith(controlName + ':')).length,
  }
}

// Bisection of the classification boundary over [lo, hi) with a pre-scan for monotonicity.
function bisect(label, fillerBytes, build = PRIMARY) {
  const { text, fillerLen, total } = makeBase(fillerBytes)
  const dir = mkdtempSync(join(tmpdir(), 'unit631-'))
  const CTRL = 'z-control.md'
  writeFileSync(join(dir, CTRL), Buffer.from(text, 'utf8'))
  const SUBJ = 'a-subject.md'

  const probe = (offset) => {
    writeFileSync(join(dir, SUBJ), withNulsAt(text, [offset]))
    return cell(dir, SUBJ, CTRL, build)
  }

  say(`## ${label}`)
  say(`   filler region ${fillerLen} B · total file ${total} B · needle lines ${HITS} · build ${build}`)
  say(`   every probed offset is < ${fillerLen}, i.e. provably on a filler line`)

  // monotonicity pre-scan, BEFORE the bisection
  const scanPts = []
  for (let k = 0; k < 14; k++) scanPts.push(Math.floor((fillerLen - 1) * k / 13))
  const scan = []
  let truthFailures = 0, disagreements = 0
  for (const p of scanPts) {
    const r = probe(p)
    if (!r.truthOk) truthFailures++
    if (r.disagree) disagreements++
    scan.push([p, r.classified, r.countSeen, r.controlRows])
  }
  say('   pre-scan (14 points, run BEFORE the bisection):')
  for (const [p, c, n, ctrl] of scan) {
    say(`      offset ${String(p).padStart(9)}   classified ${String(c).padEnd(5)}   grep -c ${String(n).padStart(4)}   control rows ${ctrl}`)
  }
  const firstFalse = scan.findIndex(([, c]) => c === false)
  const monotone = scan.every(([, c], i) => (firstFalse === -1 ? c === true : i < firstFalse ? c === true : c === false))
  say(`   monotone over the scan: ${monotone}   ground-truth failures: ${truthFailures}   rows/notice disagreements: ${disagreements}`)

  if (!monotone || truthFailures > 0) {
    say('   NOT BISECTED — a non-monotone scan or a broken fixture makes a boundary meaningless here.')
    say()
    return { boundary: null, monotone, truthFailures, total, fillerLen }
  }
  if (firstFalse === -1) {
    say(`   NO BOUNDARY IN RANGE — classified at every probed offset up to ${fillerLen - 1}.`)
    say()
    return { boundary: 'none-in-range', monotone, truthFailures, total, fillerLen }
  }

  let lo = scanPts[firstFalse - 1] // last known classified
  let hi = scanPts[firstFalse]     // first known unclassified
  let probes = 0
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2)
    const r = probe(mid)
    probes++
    if (!r.truthOk) { say(`      BROKEN FIXTURE at ${mid} (grep -c ${r.countSeen}) — aborting bisection`); return { boundary: null, monotone, truthFailures: truthFailures + 1, total, fillerLen } }
    if (r.classified) lo = mid; else hi = mid
  }
  const rep = { lo: [0, 1, 2].map(() => probe(lo).classified), hi: [0, 1, 2].map(() => probe(hi).classified) }
  say(`   BISECTION: ${probes} probes.   last classified ${lo}   first unclassified ${hi}`)
  say(`   repeatability: ${lo} -> ${JSON.stringify(rep.lo)}   ${hi} -> ${JSON.stringify(rep.hi)}`)
  say()
  return { boundary: hi, monotone, truthFailures, total, fillerLen }
}

// ---------------------------------------------------------------- P1, my own cells re-driven

say('## P1 — unit-629 posthoc 5\'s fixture re-driven, with the argv width printed')
{
  const LOW = 55, HIGH = 1000026
  const { text, fillerLen, total } = makeBase(1100000)
  const dir = mkdtempSync(join(tmpdir(), 'unit631p1-'))
  const names = ['g-nul-low.md', 'g-nul-high.md', 'g-clean.md']
  writeFileSync(join(dir, names[0]), withNulsAt(text, [LOW]))
  writeFileSync(join(dir, names[1]), withNulsAt(text, [HIGH]))
  writeFileSync(join(dir, names[2]), Buffer.from(text, 'utf8'))
  say(`   filler ${fillerLen} B · total ${total} B · LOW ${LOW} · HIGH ${HIGH} · needle lines ${HITS}`)

  for (const flags of [['-c'], ['-c', '-a']]) {
    const r = run(PRIMARY, [...flags, NEEDLE, ...names], dir)
    const c = parseCounts(r.text)
    say(`   ${PRIMARY} ${flags.join(' ')}   ARGV WIDTH ${names.length}   rc=${r.rc}`)
    for (const n of names) say(`      ${n}: ${c[n] === undefined ? `NO ROW AT ALL (true ${HITS}) <-- silent drop` : Number(c[n]) === HITS ? `${c[n]} matches true count` : `${c[n]} WRONG (true ${HITS})`}`)
    say(`      rows emitted: ${Object.keys(c).length} of ${names.length}`)
  }
  {
    const r = run(PRIMARY, ['-n', NEEDLE, ...names], dir)
    const emitted = new Set(r.text.split('\n').filter(Boolean).map((l) => l.split(':')[0]))
    const notices = r.text.split('\n').filter((l) => /^Binary file/.test(l))
    say(`   ${PRIMARY} -n   ARGV WIDTH ${names.length}   rc=${r.rc}`)
    for (const n of names) say(`      ${n}: ${emitted.has(n) ? 'rows emitted' : 'NO ROWS'}`)
    say(`      "Binary file … matches" notices: ${notices.length} ${JSON.stringify(notices)}`)
  }
  say()
}

// ---------------------------------------------------------------- P2/P3, boundary and its shape

const b1100k = bisect('P2 — boundary, large file (filler ~1,100,000 B, his fixture size)', 1100000)
const b256k = bisect('P3a-i — boundary, medium file (filler 262,144 B)', 262144)
const b64k = bisect('P3a-ii — boundary, small file (filler 40,960 B)', 40960)

say('## P3b — a file SMALLER in total than the boundary, carrying its NUL inside the prefix')
{
  const { text, fillerLen, total } = makeBase(19500)
  const dir = mkdtempSync(join(tmpdir(), 'unit631p3b-'))
  const CTRL = 'z-control.md', SUBJ = 'a-subject.md'
  const AT = 19000
  writeFileSync(join(dir, CTRL), Buffer.from(text, 'utf8'))
  writeFileSync(join(dir, SUBJ), withNulsAt(text, [AT]))
  const r = cell(dir, SUBJ, CTRL)
  say(`   total ${total} B (filler ${fillerLen} B) · NUL at ${AT} · argv width ${r.argvWidth}`)
  say(`   classified ${r.classified}   (no data rows: ${r.dataRows === 0}, notice: ${r.notice}, DISAGREE ${r.disagree})`)
  say(`   ground truth via grep -c: ${r.countSeen} (expected ${HITS}, ok ${r.truthOk})   control rows ${r.controlRows}`)
  say(`   total ${total} B vs boundary ${b1100k.boundary}: file is ${total < Number(b1100k.boundary) ? 'SMALLER than' : 'at or past'} the boundary`)
  say()
}

say('## P4 — is it the FIRST NUL\'s offset alone, or does density past the prefix matter?')
{
  const { text, fillerLen, total } = makeBase(1100000)
  const dir = mkdtempSync(join(tmpdir(), 'unit631p4-'))
  const CTRL = 'z-control.md'
  writeFileSync(join(dir, CTRL), Buffer.from(text, 'utf8'))
  const far = []
  for (let k = 0; k < 200; k++) far.push(500000 + k * 1000)
  const VARIANTS = [
    ['P4a-i   one NUL, past the prefix (1,000,026)', [1000026]],
    ['P4a-ii  200 NULs, ALL past the prefix (500,000 + k·1,000)', far],
    ['P4b-i   one NUL at 32,767 (inside)', [32767]],
    ['P4b-ii  one NUL at 32,767 PLUS the same 200 far ones', [32767, ...far]],
  ]
  say(`   fixture: filler ${fillerLen} B · total ${total} B · NUL-free control in every argv`)
  for (const [label, offsets] of VARIANTS) {
    const SUBJ = 'a-subject.md'
    writeFileSync(join(dir, SUBJ), withNulsAt(text, offsets))
    const r = cell(dir, SUBJ, CTRL)
    say(`   ${label.padEnd(58)} classified ${String(r.classified).padEnd(5)} rows ${String(r.dataRows).padStart(3)} notice ${String(r.notice).padEnd(5)} grep -c ${r.countSeen} (truth ok ${r.truthOk}) control rows ${r.controlRows} NULs ${offsets.length}`)
  }
  say()
}

// ---------------------------------------------------------------- P5, second build

say('## P5 — a second grep build')
if (!SECOND) {
  say('   NOT MEASURABLE ON THIS MACHINE — only one distinct grep build was found.')
  say('   Theseus\'s §7 limit ("one machine, one grep build") stands exactly as he wrote it.')
  say()
} else {
  say(`   second build: ${SECOND}`)
  const b2 = bisect(`P5 — boundary under ${SECOND} (filler 262,144 B)`, 262144, SECOND)
  say(`   boundary under ${PRIMARY}: ${b256k.boundary}    under ${SECOND}: ${b2.boundary}    same: ${b256k.boundary === b2.boundary}`)
  say()
}

// ---------------------------------------------------------------- P6, his claims about my artefacts

say('## P6 — his §3 and §4 claims, read off MY OWN committed scripts (not off either memo)')
{
  const U629 = 'docs/research/unit-629countedreach-2026-12-15'
  const f3 = join(REPO, U629, 'posthoc-is-the-d2-red-live.mjs')
  const f5 = join(REPO, U629, 'posthoc-fixture-corrected.mjs')
  for (const [label, path] of [['posthoc 3 (the real docs/ files)', f3], ['posthoc 5 (the KP fixture)', f5]]) {
    const src = readFileSync(path, 'utf8')
    say(`   ${label} — ${path.replace(REPO + '/', '')}  (${src.split('\n').length} lines)`)
    const filesLine = src.split('\n').filter((l) => /^const (FILES|COMPANIONS|SUBJECT)\s*=/.test(l) || /^const FIX = \[/.test(l) || /^\s*\[`g-/.test(l))
    for (const l of filesLine) say(`      ${l.trim()}`)
    // every grep argv built in the file, printed verbatim
    const argvs = src.split('\n').filter((l) => /\['-c'|\['-n'|'-c', '-a'|'-c', '-I'|'grep', '-c'|run\('grep'/.test(l))
    for (const l of argvs) say(`      argv: ${l.trim()}`)
    say(`      mentions "-I": ${/'-I'/.test(src)}`)
    say(`      multi-file by construction (argv built by spreading a name list): ${/\.\.\.(FILES|names)/.test(src)}`)
  }
  const cap5 = readFileSync(join(REPO, U629, 'captures/posthoc5-fixture-corrected.txt'), 'utf8')
  const rowLines = cap5.split('\n').filter((l) => /rows emitted/.test(l))
  say('   posthoc 5\'s own capture, every "rows emitted" line:')
  for (const l of rowLines) say(`      ${l.trim()}`)
  say()
}

// ---------------------------------------------------------------- P7, drift over a second interval

say('## P7 — COORDINATION.md now, against his 19:52 reading (direction only; no figure registered)')
{
  const buf = readFileSync(join(REPO, 'docs/COORDINATION.md'))
  const firstNul = buf.indexOf(0)
  let nulCount = 0
  for (let i = 0; i < buf.length; i++) if (buf[i] === 0) nulCount++
  say(`   size now        ${buf.length}      (his 19:52: 1,978,531 · mine 12-15 ~17:2x: 1,961,694)`)
  say(`   first NUL now   ${firstNul}      (his 19:52: 1,000,675 · mine 12-15 ~17:2x: 987,347)`)
  say(`   NUL count       ${nulCount}`)
  say(`   grew since his reading: ${buf.length > 1978531}   first NUL moved later: ${firstNul > 1000675}`)
  say(`   last commit touching it: ${run('git', ['log', '-1', '--format=%h %ad %an', '--date=iso-local', '--', 'docs/COORDINATION.md'], REPO).text.trim()}`)
  say()
}

// ---------------------------------------------------------------- P8, the archive pass, really run

say('## P8 — the real archive pass, run with --apply on a scratch copy OUTSIDE the repo')
{
  const PASS = join(REPO, 'docs/operations/coordination-archive-pass.mjs')
  const coordBuf = readFileSync(join(REPO, 'docs/COORDINATION.md'))
  const archiveRel = 'docs/coordination-archive/2026-09-to-11.md'
  const archiveBuf = existsSync(join(REPO, archiveRel)) ? readFileSync(join(REPO, archiveRel)) : Buffer.alloc(0)
  const firstNul = coordBuf.indexOf(0)

  // Where the byte sits, descriptively (sanitized — no raw NUL ever reaches the capture).
  const txt = coordBuf.toString('utf8')
  const lines = txt.split('\n')
  let acc = 0, nulLine = -1
  for (let i = 0; i < lines.length; i++) {
    acc += Buffer.byteLength(lines[i], 'utf8') + 1
    if (acc > firstNul) { nulLine = i; break }
  }
  say(`   first NUL at byte ${firstNul}, on line ${nulLine + 1} of ${lines.length}`)
  let blockStart = -1
  for (let i = nulLine; i >= 0; i--) if (/^- /.test(lines[i])) { blockStart = i; break }
  let sectionStart = -1
  for (let i = nulLine; i >= 0; i--) if (/^### /.test(lines[i])) { sectionStart = i; break }
  say(`   enclosing "### " section header: line ${sectionStart + 1} ${JSON.stringify(sanitize(lines[sectionStart] ?? '(none)').slice(0, 70))}`)
  say(`   enclosing top-level bullet ("^- "): line ${blockStart + 1}`)
  say(`      ${JSON.stringify(sanitize(lines[blockStart] ?? '(none)').slice(0, 160))}`)
  say(`   the NUL's own line (sanitized, first 160 chars):`)
  say(`      ${JSON.stringify(sanitize(lines[nulLine] ?? '').slice(0, 160))}`)
  say()

  for (const cutoff of ['2026-12-01', '2027-01-01']) {
    const dir = mkdtempSync(join(tmpdir(), 'unit631p8-'))
    mkdirSync(join(dir, 'docs/coordination-archive'), { recursive: true })
    writeFileSync(join(dir, 'docs/COORDINATION.md'), coordBuf)
    writeFileSync(join(dir, archiveRel), archiveBuf)
    const before = readFileSync(join(dir, 'docs/COORDINATION.md'))
    const r = run('node', [PASS, '--cutoff', cutoff, '--apply'], dir)
    const after = readFileSync(join(dir, 'docs/COORDINATION.md'))
    const afterArchive = readFileSync(join(dir, archiveRel))
    const moved = before.length - after.length
    say(`   --- pass with --cutoff ${cutoff} --apply, cwd=${dir} (outside the repo) — rc=${r.rc}`)
    for (const l of r.text.split('\n').filter((l) => /Cutoff|archived|Archived|moved|lines|FAILED|Error/.test(l)).slice(0, 12)) say(`      | ${sanitize(l.trim()).slice(0, 150)}`)
    say(`      KNOWN POSITIVE — the apply actually did something: COORDINATION.md shrank by ${moved} B, archive grew by ${afterArchive.length - archiveBuf.length} B`)
    say(`      NUL still in COORDINATION.md after the pass: ${after.indexOf(0) !== -1}   (offset ${after.indexOf(0)})`)
    say(`      NUL now in ${archiveRel}:            ${afterArchive.indexOf(0) !== -1}   (offset ${afterArchive.indexOf(0)})`)
    say(`      repo's own COORDINATION.md untouched by this cell: ${readFileSync(join(REPO, 'docs/COORDINATION.md')).length === coordBuf.length}`)
    say()
  }
}

say('# arm complete')
const capture = join(REPO, 'docs/research/unit-631thresholdshapeandarchivereach-2026-12-16/captures/arm.txt')
mkdirSync(join(REPO, 'docs/research/unit-631thresholdshapeandarchivereach-2026-12-16/captures'), { recursive: true })
writeFileSync(capture, out.join('\n') + '\n')
console.log('capture -> ' + capture)
