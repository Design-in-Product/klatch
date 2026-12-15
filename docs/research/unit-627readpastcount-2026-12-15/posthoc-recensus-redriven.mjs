#!/usr/bin/env node
// unit-627 — posthoc 5. posthoc-recensus-all-forms.mjs reached its conclusion ("0 lines in the hit
// set carry a verdict form his §3 census key cannot reach") over a population its own whole-file NUL
// guard had silently removed docs/COORDINATION.md from — the file carrying row 1, the site this
// whole thread is about. That conclusion is therefore UNSOUND AS DRIVEN and is re-driven here with
// no NUL guard at all, reading blobs as buffers and decoding, so nothing can be dropped in silence.
// Also measures whether any tracked CODE file carries a NUL, which is the reach question for the one
// other whole-file NUL guard in this tree (scripts/probe-round308-….mts).

import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const git = (a, enc = 'utf8') => execFileSync('git', a, { encoding: enc, maxBuffer: 1 << 28 })
const out = []
const say = (s) => { out.push(s); console.log(s) }

const NEEDLES = /ACC_BLIND|WRITE_BLIND|write-span mechanism|accumulate-span mechanism/
const FORMS = [
  /published\s+§4\s+sentence\s+is\s+clean/i,
  /published\s+file\s+is\s+clean/i,
  /published\s+sentence\s+is\s+clean/i,
  /published\s+FINDINGS\s+sentence\s+is\s+clean/i,
  /nothing\s+published\s+needs\s+amending/i,
  /nothing\s+in\s+the\s+published\s+file\s+needs\s+amending/i,
  /published\s+§4\s+was\s+nearly\s+clean/i,
]
const HIS_CENSUS = (l) => /publish/i.test(l) && /clean/i.test(l)
const REV = '98d2487d'

say('# unit-627 posthoc 5 — re-census RE-DRIVEN with no NUL guard')
say('# driven ' + execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim())
say('')

// population = exactly the files git grep says carry a needle, so the hit set is git's, not mine
const files = git(['grep', '-l', '-E', NEEDLES.source, REV, '--', 'docs'])
  .split('\n').filter(Boolean).map((l) => l.replace(new RegExp('^' + REV + ':'), ''))
say(`hit-set files (git grep -l): ${files.length}`)

let hitLines = 0
const verdictHits = []
for (const p of files) {
  const buf = git(['show', `${REV}:${p}`], 'buffer')
  const nul = buf.includes(0)
  const lines = buf.toString('utf8').split('\n')
  let n = 0
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]
    if (!NEEDLES.test(l)) continue
    n++
    const formIdx = FORMS.map((r, k) => (r.test(l) ? k + 1 : 0)).filter(Boolean)
    if (formIdx.length) verdictHits.push({ p, line: i + 1, formIdx, hisCensus: HIS_CENSUS(l), text: l })
  }
  hitLines += n
  say(`   ${String(n).padStart(3)} hit line(s)${nul ? '   [CONTAINS A NUL BYTE — the file my earlier guard dropped]' : ''}  ${p}`)
}
say('')
say(`hit set: ${hitLines} lines across ${files.length} files   (his §3 reports 209 across 18)`)
say('')
say(`lines in the hit set matching ANY of his seven verdict forms: ${verdictHits.length}`)
for (const h of verdictHits) {
  say(`   ${h.p}:${h.line}  forms=[${h.formIdx.join(',')}]  reachable-by-his-§3-census=${h.hisCensus}`)
  say(`       ${JSON.stringify(h.text.slice(0, 180))}`)
}
const invisible = verdictHits.filter((h) => !h.hisCensus)
say('')
say(`lines his §3 census key CANNOT reach but the seven forms can: ${invisible.length}`)
for (const h of invisible) say(`   INVISIBLE TO HIS CENSUS: ${h.p}:${h.line} forms=[${h.formIdx.join(',')}]`)
say('')

// --- reach of the other whole-file NUL guard in this tree ---
say('## reach — does any tracked CODE file carry a NUL byte? (scripts/probe-round308 guard)')
{
  const code = git(['ls-files']).split('\n').filter((p) => /\.(mts|ts|tsx|mjs|js|json)$/.test(p))
  let withNul = 0
  const names = []
  for (const p of code) {
    let b
    try { b = git(['show', `HEAD:${p}`], 'buffer') } catch { continue }
    if (b.includes(0)) { withNul++; names.push(p) }
  }
  say(`   tracked code files (round308's extension set): ${code.length}`)
  say(`   carrying a NUL byte: ${withNul}`)
  for (const n of names) say(`      ${n}`)
  say(`   round308's walk SKIPs: node_modules, .git, .testdata, dist, build, docs — so docs/COORDINATION.md is out of its scope twice over (directory skip AND extension filter).`)
}
say('')
say('# posthoc 5 complete')
writeFileSync('docs/research/unit-627readpastcount-2026-12-15/captures/posthoc5-recensus-redriven.txt', out.join('\n') + '\n')
