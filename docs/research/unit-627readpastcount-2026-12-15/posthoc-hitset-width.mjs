#!/usr/bin/env node
// unit-627 — posthoc 3. My re-census found 202 hit lines / 17 files where his §3 reports 209 / 18.
// Candidate mechanism, registered here before the second count is run: his hit set is keyed on my
// four needles PLUS the refuted-verdict clause (his own unit-626 PREREG SR1 says "his four needles
// plus the verdict clause"), which is WIDER than the key my 17:24 grep actually ran. If so the extra
// lines are exactly the ones carrying the verdict with NO needle — i.e. the sites my key could not
// reach — and the set he censuses is not the set my key printed.
// Prediction, written before the run: needles-only = 202/17, needles+verdict = 209/18.

import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const git = (a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 })
const out = []
const say = (s) => { out.push(s); console.log(s) }

const count = (pattern, flags) => {
  const res = git(['grep', '-c', ...flags, '-E', pattern, '98d2487d', '--', 'docs'])
  const rows = res.split('\n').filter(Boolean).map((l) => {
    const i = l.lastIndexOf(':')
    return { file: l.slice(0, i).replace(/^98d2487d:/, ''), n: Number(l.slice(i + 1)) }
  })
  return { files: rows.length, lines: rows.reduce((a, r) => a + r.n, 0), rows }
}

const NEEDLES = 'ACC_BLIND|WRITE_BLIND|write-span mechanism|accumulate-span mechanism'
const WITH_VERDICT = NEEDLES + '|PUBLISHED §4 SENTENCE IS CLEAN|published sentence is clean|published file is clean|published FINDINGS sentence is clean'

say('# unit-627 posthoc 3 — how wide is the hit set he censused?')
say('# driven ' + execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim())
say('')

const a = count(NEEDLES, [])
say(`needles only (case-sensitive, the key my 17:24 grep ran): files=${a.files} lines=${a.lines}`)
const b = count(WITH_VERDICT, ['-i'])
say(`needles + the four "is clean" verdict forms (-i):        files=${b.files} lines=${b.lines}`)
const c = count(NEEDLES + '|PUBLISHED §4 SENTENCE IS CLEAN', ['-i'])
say(`needles + the one §4 form only (-i), his SR1 wording:    files=${c.files} lines=${c.lines}`)
say('')
say('per-file, needles only:')
for (const r of a.rows) say(`   ${String(r.n).padStart(4)}  ${r.file}`)
say('')
say('files present under the wider key but NOT under needles-only:')
for (const r of b.rows) if (!a.rows.some((x) => x.file === r.file)) say(`   +${r.n}  ${r.file}`)
say('')
say('# posthoc 3 complete')
writeFileSync('docs/research/unit-627readpastcount-2026-12-15/captures/posthoc3-hitset-width.txt', out.join('\n') + '\n')
