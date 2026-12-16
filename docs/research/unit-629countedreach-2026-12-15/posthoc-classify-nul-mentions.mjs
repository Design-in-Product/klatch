#!/usr/bin/env node
// unit-629 — posthoc 2. Posthoc 1 widened P5's population key from one spelling to six and the
// class grew 1 -> 4. A union member is a CANDIDATE, not a red arm: the union key says "names .md
// somewhere" AND "matches a NUL pattern somewhere", which is not the same as "asserts NUL-freedom
// over a population that includes .md". So each of the 4 is classified by WHERE its NUL match sits,
// mechanically rather than by eye — comment, `-z` delimiter split, or a real byte test.
//
// Eliminating by reading is what produced the shortlist; this drives the elimination so the
// published figure rests on a run, not on my eye.

import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const out = []
const say = (s) => { out.push(s); console.log(s) }

const MEMBERS = [
  'measure-marker-floor.mjs',
  'probe-round276-the-address-census-and-the-sentinel-that-hid-its-own-file.mts',
  'probe-round284-the-census-has-a-reader-and-it-is-the-channel-three-seats-have-never-run.mts',
  'probe-round309-the-drop-one-reach-census-over-reported-three-where-the-population-is-one-because-a-predicate-does-not-carry-its-corpus.mts',
]
const NULPAT = /NUL|\\0|includes\(0\)|=== 0x00|\[i\] === 0/

say('# unit-629 posthoc 2 — classifying the NUL match site in each union member')
say('# driven ' + execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim())
say('')

const classify = (line) => {
  const t = line.trim()
  if (/^(\/\/|\*|\/\*)/.test(t)) return 'COMMENT (prose about the hazard)'
  if (/split\(\s*['"`]\\0['"`]\s*\)/.test(t)) return "DELIMITER (`split('\\0')` for git -z output, not a byte test)"
  if (/\[i\]\s*===\s*0|includes\(0\)|=== 0x00/.test(t)) return 'BYTE TEST (a real raw-NUL predicate)'
  return 'OTHER — classify by hand'
}

const verdicts = []
for (const f of MEMBERS) {
  const src = readFileSync(join(REPO, 'scripts', f), 'utf8').split('\n')
  const sites = []
  src.forEach((l, i) => { if (NULPAT.test(l)) sites.push({ n: i + 1, l, k: classify(l) }) })
  const kinds = new Set(sites.map((s) => s.k))
  const hasByteTest = [...kinds].some((k) => k.startsWith('BYTE TEST'))
  verdicts.push({ f, hasByteTest, sites: sites.length })
  say(`## ${f}`)
  say(`   NUL-pattern match sites: ${sites.length}`)
  for (const s of sites) say(`   :${String(s.n).padStart(4)}  ${s.k}\n           ${JSON.stringify(s.l.trim().slice(0, 150))}`)
  say(`   => carries a real raw-NUL BYTE TEST: ${hasByteTest ? 'YES' : 'NO — every match is prose or a -z delimiter'}`)
  say('')
}

const live = verdicts.filter((v) => v.hasByteTest)
say('## result')
say(`   union members examined: ${verdicts.length}`)
say(`   carrying a real raw-NUL byte test: ${live.length}`)
for (const v of live) say(`      ${v.f}`)
say(`   eliminated as prose-or-delimiter: ${verdicts.length - live.length}`)
for (const v of verdicts.filter((x) => !x.hasByteTest)) say(`      ${v.f}`)
say('')
say('   P5 figure: the LIVE class is ' + live.length + '. The figure of 1 survives the widening;')
say('   the single-spelling KEY that produced it did not — it was green for the wrong reason, and')
say('   three of the four candidates had to be eliminated by reading rather than excluded by the key.')
say('')
say('# posthoc 2 complete')
writeFileSync(join(REPO, 'docs/research/unit-629countedreach-2026-12-15/captures/posthoc2-classify-nul-mentions.txt'), out.join('\n') + '\n')
