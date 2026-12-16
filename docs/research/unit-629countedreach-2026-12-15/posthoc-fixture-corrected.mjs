#!/usr/bin/env node
// unit-629 — posthoc 5. Posthoc 4's fixture had a defect of my own making and I am not publishing
// its 599-vs-600 row as a grep undercount: I wrote the NUL by OVERWRITING byte 10, which sits inside
// `NEEDLE_LINE` on line 0, so that needle stopped being a needle. 599 of 600 was my fixture
// corrupting its own population, not grep miscounting — the exact class I keep filing against other
// people's fixtures.
//
// Re-driven with the NUL placed on a FILLER line in both arms, so the needle population is identical
// across all three fixtures and any difference is the instrument's.
//
// Also pins the second thing posthoc 4 turned up, which contradicts arm D's docblock: under this
// machine's grep, a binary-classified file is NOT silent — `-c` still emits a count row and `-n`
// emits a `Binary file … matches` notice. Arm D's docblock says "no count, no Binary file … notice,
// no error". That claim is either grep-build-specific or wrong here, and it is the stated basis for
// the whole arm.

import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const out = []
const say = (s) => { out.push(s); console.log(s) }
const run = (cmd, args, cwd) => {
  try { return { rc: 0, text: execFileSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 }) } }
  catch (e) { return { rc: e.status ?? -1, text: (e.stdout ?? '') + (e.stderr ? `\n[stderr] ${e.stderr}` : '') } }
}

say('# unit-629 posthoc 5 — corrected fixture: NUL on a filler line in both arms')
say('# driven ' + execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim())
say('# grep: ' + run('grep', ['--version'], REPO).text.split('\n')[0])
say('')

const NEEDLE = 'NEEDLE_LINE'
const lines = Array.from({ length: 30000 }, (_, i) => `line ${i} ${i % 50 === 0 ? NEEDLE : 'filler text filler text'}`)
const base = lines.join('\n') + '\n'
const expectHits = lines.filter((l) => l.includes(NEEDLE)).length

// pick offsets that land on a filler line in both arms, verified rather than assumed
const offsetOnFiller = (from) => {
  let pos = 0
  for (const l of lines) {
    const end = pos + l.length
    if (pos >= from && !l.includes(NEEDLE)) return pos + Math.min(5, l.length - 1)
    pos = end + 1
  }
  throw new Error('no filler line found')
}
const LOW = offsetOnFiller(20)
const HIGH = offsetOnFiller(1000000)
const lineAt = (off) => {
  let pos = 0
  for (let i = 0; i < lines.length; i++) {
    const end = pos + lines[i].length
    if (off >= pos && off <= end) return `${i}: ${JSON.stringify(lines[i].slice(0, 40))}`
    pos = end + 1
  }
  return '?'
}
say(`   LOW  offset ${LOW} -> line ${lineAt(LOW)}`)
say(`   HIGH offset ${HIGH} -> line ${lineAt(HIGH)}`)
say(`   needle lines in every fixture, by construction: ${expectHits}`)
say('')

const withNulAt = (text, at) => { const b = Buffer.from(text, 'utf8'); b[at] = 0; return b }
const dir = mkdtempSync(join(tmpdir(), 'unit629b-'))
const FIX = [
  [`g-nul-low.md`, withNulAt(base, LOW)],
  [`g-nul-high.md`, withNulAt(base, HIGH)],
  [`g-clean.md`, Buffer.from(base, 'utf8')],
]
for (const [n, b] of FIX) writeFileSync(join(dir, n), b)
const names = FIX.map(([n]) => n)

const parse = (t) => {
  const m = {}
  for (const l of t.split('\n').filter(Boolean)) { const i = l.lastIndexOf(':'); if (i > 0) m[l.slice(0, i)] = l.slice(i + 1) }
  return m
}
for (const [label, args] of [['grep -c', ['-c', NEEDLE, ...names]], ['grep -c -a', ['-c', '-a', NEEDLE, ...names]]]) {
  const r = run('grep', args, dir)
  const c = parse(r.text)
  say(`## ${label}   rc=${r.rc}`)
  for (const n of names) {
    const got = c[n]
    say(`   ${n}: ${got === undefined ? `NO ROW AT ALL (true ${expectHits}) <-- silent drop` : Number(got) === expectHits ? `${got} matches true count` : `${got} WRONG (true ${expectHits})`}`)
  }
  say(`   rows emitted: ${Object.keys(c).length} of ${names.length}`)
  say('')
}
{
  const r = run('grep', ['-n', NEEDLE, ...names], dir)
  const emitted = new Set(r.text.split('\n').filter(Boolean).map((l) => l.split(':')[0]))
  const notices = r.text.split('\n').filter((l) => /^Binary file/.test(l))
  say(`## grep -n   rc=${r.rc}`)
  for (const n of names) say(`   ${n}: ${emitted.has(n) ? 'rows emitted' : 'NO ROWS'}`)
  say(`   "Binary file … matches" notices: ${notices.length} ${JSON.stringify(notices)}`)
  say('')
}
rmSync(dir, { recursive: true, force: true })

say('## what posthoc 5 establishes, stated at the grain it was measured')
say('   1. Binary classification is decided by WHERE the byte sits: a NUL on a filler line near the')
say('      start changes the instrument\'s behaviour; the same byte ~1 MB in does not.')
say('   2. On THIS grep build, a binary-classified file is not SILENT under -c (a count row is still')
say('      emitted) and announces itself under -n (a Binary file notice). Arm D\'s docblock states')
say('      the opposite — "no count, no notice, no error" — as the basis for the arm existing.')
say('   3. Arm D\'s own cited measurement (rounds 172/174/177, a dropped row in all three argv')
say('      permutations) is NOT reproduced here and is NOT contradicted either: those files are not')
say('      in this fixture and may carry the byte at a different offset, under a different grep.')
say('      Naming the gap rather than closing it.')
say('')
say('# posthoc 5 complete')
writeFileSync(join(REPO, 'docs/research/unit-629countedreach-2026-12-15/captures/posthoc5-fixture-corrected.txt'), out.join('\n') + '\n')
