#!/usr/bin/env node
// unit-630 posthoc 1 — two questions the arm raised and did not answer.
//
// (a) Daedalus's §4 says "same three `docs/` files" and "rows emitted 3 of 3". My arm's census of
//     arm D's OWN population (CENSUSABLE, transcribed from probe-round276…:580) found exactly ONE
//     censusable NUL carrier. Three is not one. Name all 32 tracked NUL carriers and the docs/
//     subset, so the discrepancy is a named population difference rather than an accusation.
//
// (b) The arm refuted all three clauses of arm D's docblock sentence for `grep -c` and `grep -n`.
//     But P2b found `grep -c -I` returning NOTHING for a classified file. `-I` is the one shape that
//     could make the docblock's sentence — "no line at all … no count, no notice, no error" — TRUE.
//     Drive every flag shape over the multi-file fixture and report which, if any, reproduces the
//     sentence verbatim. Finding the shape that DOES reproduce it is a better outcome than
//     "the basis does not reproduce".
//
// Fixtures: os.tmpdir(), NUL on a filler line, needle count asserted at ground truth every probe.

import fs from 'fs'
import os from 'os'
import path from 'path'
import { execFileSync, spawnSync } from 'child_process'

const say = (s = '') => console.log(s)
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const run = (c, a, o = {}) => {
  const r = spawnSync(c, a, { encoding: 'utf8', maxBuffer: 1 << 28, ...o })
  return { out: r.stdout ?? '', err: r.stderr ?? '', code: r.status }
}

say('# unit-630 posthoc 1 — whose three files, and which flag shape reproduces the docblock sentence')
say(`#   now: ${run('date', []).out.trim()}`)
say(`#   grep: ${(run('grep', ['--version']).out + run('grep', ['--version']).err).trim().split('\n')[0]}`)

// ---------------------------------------------------------------------------------------------
say('')
say('## (a) every tracked NUL carrier, named, with the docs/ subset')

const CENSUSABLE = /\.(mts|ts|mjs|js|tsx|json|md|css|html|sh|yml|yaml)$/
const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: REPO, maxBuffer: 1 << 28 })
  .toString('utf8').split('\0').filter(Boolean)

let read = 0
const dropped = []
const carriers = []
for (const f of tracked) {
  const abs = path.join(REPO, f)
  let st
  try { st = fs.statSync(abs) } catch (e) { dropped.push(`${f} — stat ${e.code}`); continue }
  if (st.size > 64 * 1024 * 1024) { dropped.push(`${f} — ${st.size} B over cap, NOT READ`); continue }
  let b
  try { b = fs.readFileSync(abs) } catch (e) { dropped.push(`${f} — read ${e.code}`); continue }
  read++
  let n = 0, first = -1
  for (let i = 0; i < b.length; i++) if (b[i] === 0) { n++; if (first < 0) first = i }
  if (n) carriers.push({ f, n, first, size: b.length, censusable: CENSUSABLE.test(f) })
}
say(`   population ${tracked.length} === read ${read} + dropped ${dropped.length}: ${tracked.length === read + dropped.length}`)
for (const d of dropped) say(`      DROPPED: ${d}`)
say(`   carriers: ${carriers.length}`)
say('')
say('   first-NUL offset vs the 32,768 B prefix measured by the arm:')
for (const c of carriers.sort((a, b) => a.f.localeCompare(b.f))) {
  const insidePrefix = c.first < 32_768
  say(`      ${c.censusable ? 'CENSUSABLE' : 'binary    '}  first NUL ${String(c.first).padStart(10)}  ${insidePrefix ? 'INSIDE prefix ' : 'past prefix   '}  ${c.f}`)
}
const docsCarriers = carriers.filter((c) => c.f.startsWith('docs/'))
say('')
say(`   under docs/: ${docsCarriers.length}   -> ${docsCarriers.map((c) => c.f).join(', ') || '(none)'}`)
say(`   censusable: ${carriers.filter((c) => c.censusable).length}`)
say(`   censusable AND inside the 32,768 B prefix (= hazard realized today): ${carriers.filter((c) => c.censusable && c.first < 32_768).length}`)

// ---------------------------------------------------------------------------------------------
say('')
say('## (b) which flag shape reproduces "no line at all … no count, no notice, no error"?')

const NEEDLE = 'NEEDLEMARKUNIT630'
const FILLER = 'x'.repeat(79) + '\n'
const BODY = FILLER.repeat(13_750) + (NEEDLE + '\n').repeat(600)
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'unit630p1-'))
function fixture(name, off) {
  const b = Buffer.from(BODY, 'utf8')
  if (off !== null) {
    if (b[off] !== 0x78 && b[off] !== 0x0a) throw new Error(`offset ${off} not a filler byte`)
    b[off] = 0
  }
  const p = path.join(TMP, name)
  fs.writeFileSync(p, b)
  return p
}
fixture('m-a.md', null)
fixture('m-b.md', 55)      // inside the measured prefix
fixture('m-c.md', null)
const files = ['m-a.md', 'm-b.md', 'm-c.md']

// ground truth, by bytes, for every file
for (const f of files) {
  const n = fs.readFileSync(path.join(TMP, f)).toString('utf8').split('\n').filter((l) => l.includes(NEEDLE)).length
  if (n !== 600) { say(`   !! ${f} ground truth is ${n}, not 600 — BROKEN FIXTURE, abort`); process.exit(2) }
}
say(`   three fixtures, ground truth 600 needle lines each, verified by readFileSync; m-b.md NUL at offset 55`)
say('')

const SHAPES = [
  ['grep -c',        ['grep', '-c', NEEDLE, ...files]],
  ['grep -c -I',     ['grep', '-c', '-I', NEEDLE, ...files]],
  ['grep -c -a',     ['grep', '-c', '-a', NEEDLE, ...files]],
  ['grep -n',        ['grep', '-n', NEEDLE, ...files]],
  ['grep -n -I',     ['grep', '-n', '-I', NEEDLE, ...files]],
  ['grep -l',        ['grep', '-l', NEEDLE, ...files]],
  ['grep -l -I',     ['grep', '-l', '-I', NEEDLE, ...files]],
  ['grep -rc (dir)', ['grep', '-rc', NEEDLE, '.']],
  ['grep -rc -I',    ['grep', '-rc', '-I', NEEDLE, '.']],
  ['git grep --no-index -c', ['git', 'grep', '--no-index', '-c', NEEDLE, '--', '.']],
]

say('   | shape | exit | rows | m-b named? | m-b count | notice? | stderr? | reproduces the sentence? |')
say('   |---|---|---|---|---|---|---|---|')
const verdicts = []
for (const [label, argv] of SHAPES) {
  const r = run(argv[0], argv.slice(1), { cwd: TMP })
  const lines = r.out.split('\n').filter(Boolean)
  const bLines = lines.filter((l) => l.includes('m-b.md'))
  const notice = /Binary file .* matches/.test(r.out + r.err)
  const countRow = bLines.find((l) => /:\d+$/.test(l))
  const bCount = countRow ? Number(countRow.split(':').pop()) : null
  // The docblock's sentence, as three conjuncts, all of which must hold for it to reproduce:
  const noLineAtAll = bLines.length === 0
  const noNotice = !notice
  const noError = !r.err.trim() && (r.code === 0 || r.code === 1)
  const reproduces = noLineAtAll && noNotice && noError
  verdicts.push({ label, reproduces, bLines: bLines.length, notice, code: r.code })
  say(`   | \`${label}\` | ${r.code} | ${lines.length} | ${bLines.length > 0} | ${bCount ?? '—'} | ${notice} | ${r.err.trim() ? JSON.stringify(r.err.trim().slice(0, 40)) : 'no'} | **${reproduces ? 'YES' : 'no'}** |`)
}

say('')
const yes = verdicts.filter((v) => v.reproduces)
say(`   shapes that reproduce all three clauses: ${yes.length}  ${yes.map((v) => v.label).join(', ') || '(none)'}`)
if (yes.length === 0) {
  say('   -> arm D\'s stated basis does not reproduce in ANY flag shape driven here, which is a')
  say('      stronger statement than the arm driving one shape could make, and still only this build.')
} else {
  say('   -> the docblock sentence IS true, but only of the shape(s) named above, which the docblock')
  say('      does not name. The sentence is right about a real behaviour and wrong about its scope.')
}

// control: the same shapes on a tree with no NUL anywhere, so a "no row" result cannot be read as
// classification when it is really the shape never emitting a row for that file at all.
say('')
say('   CONTROL — identical shapes over three fixtures with NO NUL (any m-b absence here is the')
say('   shape\'s own output format, not a classification):')
const TMP2 = fs.mkdtempSync(path.join(os.tmpdir(), 'unit630p1c-'))
for (const f of files) fs.writeFileSync(path.join(TMP2, f), Buffer.from(BODY, 'utf8'))
for (const [label, argv] of SHAPES) {
  const r = run(argv[0], argv.slice(1), { cwd: TMP2 })
  const bLines = r.out.split('\n').filter(Boolean).filter((l) => l.includes('m-b.md'))
  say(`      ${label.padEnd(26)} exit ${r.code}   m-b rows: ${bLines.length}`)
}
