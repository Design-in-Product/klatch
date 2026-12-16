#!/usr/bin/env node
// unit-629 — posthoc 1. P5's key read ONE spelling of ".md is in the population": an extension
// REGEX LITERAL of the form /\.(a|b|md)$/. It returned "1 probe carries both, 0 carry an
// md-inclusive list without a NUL test" — and a 0 under one spelling is the exact defect Theseus
// filed against himself in his own §4 and against me in his §2. So before publishing "the class has
// population 1", the md-inclusion question is re-asked under six spellings a probe could plausibly
// use, with round276 as the known positive for each key that can see it.
//
// This does NOT re-ask the NUL-test half; it widens only the population half.

import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const out = []
const say = (s) => { out.push(s); console.log(s) }

say('# unit-629 posthoc 1 — md-inclusion under six spellings')
say('# driven ' + execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim())
say('')

const SPELLINGS = [
  ['S1 regex-literal ext group', (s) => [...s.matchAll(/\/\\\.\(([a-z0-9|]+)\)\$\//g)].some((m) => m[1].split('|').includes('md'))],
  ['S2 array/list literal of extensions', (s) => /\[[^\]\n]*['"`]\.?md['"`][^\]\n]*\]/.test(s)],
  ["S3 endsWith('.md')", (s) => /endsWith\(\s*['"`]\.md['"`]\s*\)/.test(s)],
  ['S4 extname comparison', (s) => /extname\([^)]*\)\s*===?\s*['"`]\.md['"`]/.test(s)],
  ['S5 glob / path pattern', (s) => /\*\*?\/?\*\.md|\*\.md/.test(s)],
  ['S6 bare regex alternation naming md', (s) => /\/[^\/\n]*\bmd\b[^\/\n]*\/[gimsuy]*\.test\(/.test(s)],
]
const NULMENTION = /NUL|\\0|includes\(0\)|=== 0x00|charCodeAt\([^)]*\) === 0|\[i\] === 0/

const probes = readdirSync(join(REPO, 'scripts')).filter((f) => /\.(mts|ts|mjs|js)$/.test(f)).sort()
const KP = probes.find((f) => f.startsWith('probe-round276-'))
say(`probe files in scripts/: ${probes.length}   known positive: ${KP}`)
say('')

const rows = []
for (const f of probes) {
  const src = readFileSync(join(REPO, 'scripts', f), 'utf8')
  const hits = SPELLINGS.filter(([, fn]) => fn(src)).map(([n]) => n)
  if (hits.length) rows.push({ f, hits, nul: NULMENTION.test(src) })
}

say('## per-spelling reach, and whether each key can see the known positive')
for (const [name, fn] of SPELLINGS) {
  const all = probes.filter((f) => fn(readFileSync(join(REPO, 'scripts', f), 'utf8')))
  const seesKP = all.includes(KP)
  say(`   ${name}: ${String(all.length).padStart(3)} file(s)   sees round276: ${seesKP ? 'YES' : 'no — this key is blind to the KP, so its figure is not a reach claim'}`)
}
say('')

say('## union — every probe naming .md as part of a population, under ANY of the six spellings')
say(`   union size: ${rows.length}`)
for (const r of rows) say(`   ${r.nul ? 'NUL-TEST  ' : 'no-NUL-test'}  ${r.f}   [${r.hits.join(', ')}]`)
say('')
const both = rows.filter((r) => r.nul)
say(`## the class P5 reported: md-inclusive population AND a raw-NUL test`)
say(`   under the widened union: ${both.length}`)
for (const r of both) say(`      ${r.f}   [${r.hits.join(', ')}]`)
say(`   P5's figure of 1 ${both.length === 1 ? 'SURVIVES the widening' : 'does NOT survive — ' + both.length + ' members under the union'}`)
say('')
say('# posthoc 1 complete')
writeFileSync(join(REPO, 'docs/research/unit-629countedreach-2026-12-15/captures/posthoc1-md-spellings.txt'), out.join('\n') + '\n')
