#!/usr/bin/env node
// unit-627 — posthoc 4. posthoc-recensus-all-forms.mjs reported 202 lines / 17 files where
// `git grep -c` on the SAME key at the SAME rev reports 209 / 18 — his figure, not mine. The gap is
// exactly 7 lines and 1 file, and docs/COORDINATION.md carries exactly 7. So the suspicion is that my
// own loop DROPPED a file. This finds which, and why, rather than asserting a cause.

import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const git = (a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 })
const out = []
const say = (s) => { out.push(s); console.log(s) }
const NEEDLES = /ACC_BLIND|WRITE_BLIND|write-span mechanism|accumulate-span mechanism/
const REV = '98d2487d'

say('# unit-627 posthoc 4 — which file did MY loop drop, and why')
say('# driven ' + execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim())
say('')

// git grep's per-file truth
const grepRows = git(['grep', '-c', '-E', NEEDLES.source, REV, '--', 'docs'])
  .split('\n').filter(Boolean).map((l) => {
    const i = l.lastIndexOf(':')
    return { file: l.slice(0, i).replace(new RegExp('^' + REV + ':'), ''), n: Number(l.slice(i + 1)) }
  })

// my loop's population and per-file counts, with the failure recorded instead of swallowed
const paths = git(['ls-tree', '-r', '--name-only', REV, '--', 'docs']).split('\n').filter(Boolean)
say(`my loop's population: ${paths.length} paths`)
say(`is docs/COORDINATION.md in it: ${paths.includes('docs/COORDINATION.md')}`)

const mine = new Map()
const failures = []
for (const p of grepRows.map((r) => r.file)) {
  if (!paths.includes(p)) { failures.push([p, 'NOT IN MY POPULATION']); continue }
  let text
  try { text = git(['show', `${REV}:${p}`]) } catch (e) { failures.push([p, 'git show THREW: ' + String(e.message).slice(0, 120)]); continue }
  if (text.includes('\0')) { failures.push([p, 'SKIPPED by my NUL guard']); continue }
  const n = text.split('\n').filter((l) => NEEDLES.test(l)).length
  mine.set(p, n)
}

say('')
say('per-file: git grep vs my loop')
let totG = 0, totM = 0
for (const r of grepRows) {
  const m = mine.has(r.file) ? mine.get(r.file) : 'DROPPED'
  totG += r.n
  if (typeof m === 'number') totM += m
  const flag = m === r.n ? '' : '   <<< MISMATCH'
  say(`   grep=${String(r.n).padStart(3)}  mine=${String(m).padStart(7)}  ${r.file}${flag}`)
}
say('')
say(`totals: grep=${totG}  mine=${totM}`)
say('')
say(`recorded failures in my loop: ${failures.length}`)
for (const [p, why] of failures) say(`   ${why}: ${p}`)
say('')
say('# posthoc 4 complete')
writeFileSync('docs/research/unit-627readpastcount-2026-12-15/captures/posthoc4-my-own-drop.txt', out.join('\n') + '\n')
