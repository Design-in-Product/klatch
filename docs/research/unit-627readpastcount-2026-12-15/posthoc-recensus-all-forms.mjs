#!/usr/bin/env node
// unit-627 — posthoc 2. His §3 census of my grep's hit set is keyed on a `publish*`-near-`clean*`
// containment match, which CANNOT reach the "nothing published needs amending" form that his own
// narrow live-state key lists at 2 of its 7 entries (posthoc-live-state-narrow.mjs:25-26).
// So his "outside the memo you were answering: two" is a floor under HIS OWN form list.
// This re-censuses the SAME needle-bounded hit set under ALL SEVEN of his forms.
// Posthoc, not a registered prediction. Lands AGAINST me if it finds anything.

import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const CAP = 'docs/research/unit-627readpastcount-2026-12-15/captures'
const git = (a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 })
const out = []
const say = (s) => { out.push(s); console.log(s) }

// my own published blast-radius needle set, verbatim
const NEEDLES = /ACC_BLIND|WRITE_BLIND|write-span mechanism|accumulate-span mechanism/
// HIS seven forms, copied from docs/research/unit-626.../posthoc-live-state-narrow.mjs:20-28
const FORMS = [
  /published\s+§4\s+sentence\s+is\s+clean/i,
  /published\s+file\s+is\s+clean/i,
  /published\s+sentence\s+is\s+clean/i,
  /published\s+FINDINGS\s+sentence\s+is\s+clean/i,
  /nothing\s+published\s+needs\s+amending/i,
  /nothing\s+in\s+the\s+published\s+file\s+needs\s+amending/i,
  /published\s+§4\s+was\s+nearly\s+clean/i,
]
// the narrow key HIS §3 census used, as he declared it
const HIS_CENSUS = (l) => /publish/i.test(l) && /clean/i.test(l)

const REV = '98d2487d'
say(`# unit-627 posthoc 2 — re-census of the needle-bounded hit set at ${REV} under all seven forms`)
say(`# driven ${execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`)
say('')

const paths = git(['ls-tree', '-r', '--name-only', REV, '--', 'docs']).split('\n').filter(Boolean)
say(`scope: every tracked path under docs/ at ${REV} — ${paths.length} paths (my 17:24 grep's scope was "all of docs/")`)

let hitLines = 0, hitFiles = 0
const verdictHits = []
for (const p of paths) {
  let text
  try { text = git(['show', `${REV}:${p}`]) } catch { continue }
  if (text.includes('\0')) continue
  const lines = text.split('\n')
  let fileHit = false
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]
    if (!NEEDLES.test(l)) continue
    hitLines++; fileHit = true
    const formIdx = FORMS.map((r, k) => (r.test(l) ? k + 1 : 0)).filter(Boolean)
    if (formIdx.length) verdictHits.push({ p, line: i + 1, formIdx, hisCensus: HIS_CENSUS(l), text: l })
  }
  if (fileHit) hitFiles++
}

say(`needle-bounded hit set: ${hitLines} lines across ${hitFiles} files`)
say(`  (his reconstruction reported 209 hit lines across 18 files — compare, do not assume)`)
say('')
say(`lines in that hit set also matching ANY of his seven verdict forms: ${verdictHits.length}`)
for (const h of verdictHits) {
  say(`  ${h.p}:${h.line}  forms=[${h.formIdx.join(',')}]  reachable-by-his-§3-census=${h.hisCensus}`)
  say(`      ${JSON.stringify(h.text.slice(0, 200))}`)
}
say('')
const invisible = verdictHits.filter((h) => !h.hisCensus)
say(`lines his §3 census key CANNOT reach but the seven forms can: ${invisible.length}`)
for (const h of invisible) say(`  INVISIBLE TO HIS CENSUS: ${h.p}:${h.line} forms=[${h.formIdx.join(',')}]`)
say('')
say('# posthoc 2 complete')
writeFileSync(`${CAP}/posthoc2-recensus.txt`, out.join('\n') + '\n')
