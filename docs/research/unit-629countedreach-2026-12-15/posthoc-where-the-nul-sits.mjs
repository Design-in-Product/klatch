#!/usr/bin/env node
// unit-629 — posthoc 4. Posthoc 3 found every instrument emitting a CORRECT row for
// docs/COORDINATION.md — plain `grep -c` included — while arm D's docblock cites a measured case
// where a multi-file grep over rounds 172/174/177 DROPPED 172's row entirely. Both cannot be true
// of "a file contains a NUL" as such, so the predicate is not what decides it.
//
// Hypothesis: binary detection reads a PREFIX. A NUL inside that prefix makes the file binary; a NUL
// past it does not. COORDINATION.md's NUL sits ~1 MB in.
//
// A no-drop result is worth nothing without a known positive, so this drives three fixtures through
// the same instrument: NUL at offset 10, NUL at ~1 MB, no NUL at all. If the offset-10 fixture is
// dropped and the 1 MB one is not, the mechanism is the prefix and arm D's predicate is a PROXY that
// over-reports relative to the hazard arm D exists to pin.
//
// Fixtures are written to a fresh temp directory OUTSIDE the repo: planting a NUL-bearing file in
// the tree would redden the very census this unit is about.

import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const out = []
const say = (s) => { out.push(s); console.log(s) }
const run = (cmd, args, cwd) => {
  try { return { rc: 0, text: execFileSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 }) } }
  catch (e) { return { rc: e.status ?? -1, text: (e.stdout ?? '') + (e.stderr ? `\n[stderr] ${e.stderr}` : '') } }
}

say('# unit-629 posthoc 4 — the deciding variable is WHERE the NUL sits, not that there is one')
say('# driven ' + execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim())
say('# platform ' + process.platform + '   grep: ' + run('grep', ['--version'], REPO).text.split('\n')[0])
say('')

// --- where is the real subject's NUL?
const subj = readFileSync(join(REPO, 'docs/COORDINATION.md'))
const off = subj.indexOf(0)
say(`docs/COORDINATION.md: ${subj.length} bytes, first NUL at byte offset ${off} (${(off / subj.length * 100).toFixed(1)}% in)`)
say('')

// --- fixtures
const dir = mkdtempSync(join(tmpdir(), 'unit629-'))
const NEEDLE = 'NEEDLE_LINE'
const body = (n) => Array.from({ length: n }, (_, i) => `line ${i} ${i % 50 === 0 ? NEEDLE : 'filler text filler text'}`).join('\n') + '\n'
const base = body(30000) // ~1.1 MB
const expectHits = base.split('\n').filter((l) => l.includes(NEEDLE)).length

const withNulAt = (text, at) => {
  const b = Buffer.from(text, 'utf8')
  b[at] = 0
  return b
}
const FIX = [
  ['f-nul-at-10.md', withNulAt(base, 10), 'NUL at offset 10 (inside any plausible detection prefix)'],
  ['f-nul-at-1mb.md', withNulAt(base, 1000000), 'NUL at offset 1,000,000 (same shape as the real subject)'],
  ['f-clean.md', Buffer.from(base, 'utf8'), 'no NUL at all (negative control)'],
]
for (const [name, bufx] of FIX) writeFileSync(join(dir, name), bufx)
say(`fixtures in ${dir}   each ${base.length} bytes, ${expectHits} needle lines by construction`)
for (const [name, , note] of FIX) say(`   ${name} — ${note}`)
say('')

const names = FIX.map(([n]) => n)
const parse = (text) => {
  const m = {}
  for (const line of text.split('\n').filter(Boolean)) {
    const i = line.lastIndexOf(':')
    if (i > 0) m[line.slice(0, i)] = line.slice(i + 1)
  }
  return m
}
for (const [label, cmd, args] of [
  ['grep -c (multi-file)', 'grep', ['-c', NEEDLE, ...names]],
  ['grep -c -a', 'grep', ['-c', '-a', NEEDLE, ...names]],
  ['grep -n (first row only shown)', 'grep', ['-n', NEEDLE, ...names]],
]) {
  const r = run(cmd, args, dir)
  say(`## ${label}   rc=${r.rc}`)
  if (cmd === 'grep' && args.includes('-n')) {
    const emitted = new Set(r.text.split('\n').filter(Boolean).map((l) => l.split(':')[0]))
    for (const n of names) say(`   ${n}: ${emitted.has(n) ? 'rows emitted' : 'NO ROW AT ALL'}`)
    const bin = r.text.split('\n').filter((l) => /^Binary file/.test(l))
    say(`   "Binary file … matches" notices: ${bin.length}${bin.length ? ' -> ' + JSON.stringify(bin) : ''}`)
  } else {
    const counts = parse(r.text)
    for (const n of names) {
      const got = counts[n]
      say(`   ${n}: ${got === undefined ? `NO ROW AT ALL (true count ${expectHits})  <-- silent drop` : Number(got) === expectHits ? `${got} matches` : `${got} WRONG (true ${expectHits})`}`)
    }
    say(`   rows emitted: ${Object.keys(counts).length} of ${names.length}`)
  }
  say('')
}

say('## verdict')
say('   Read the offset-10 row against the 1 MB row. If the first is dropped and the second is not,')
say('   then "contains a raw NUL" is a PROXY for the hazard, not the hazard: the instrument only')
say('   goes blind when the byte falls inside the prefix it sniffs. docs/COORDINATION.md\'s NUL is')
say(`   at ${off}, so D2 is RED on a member whose own hazard is not realized by any instrument`)
say('   tested in posthoc 3.')
rmSync(dir, { recursive: true, force: true })
say(`   (fixture dir removed: ${dir})`)
say('')
say('# posthoc 4 complete')
writeFileSync(join(REPO, 'docs/research/unit-629countedreach-2026-12-15/captures/posthoc4-where-the-nul-sits.txt'), out.join('\n') + '\n')
