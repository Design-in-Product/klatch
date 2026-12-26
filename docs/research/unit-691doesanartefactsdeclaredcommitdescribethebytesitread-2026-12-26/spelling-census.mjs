#!/usr/bin/env node
// unit-691 — POPULATION SPELLING CENSUS (exploratory, not a graded arm)
//
// Purpose: find how a committed artefact under docs/research/ spells "the commit I read at",
// BEFORE the PREREG names a population. Run first so the prereg's population key is written
// from what the corpus carries rather than from my own spelling (the `unit-688` lesson:
// a narrowness control written from imagination misses the spelling the population carries).
//
// This script registers NO prediction and grades nothing. Its only output is a spelling tally.

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const g = (...a) =>
  execFileSync('git', ['-C', REPO, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 })

const files = g('ls-files', '--', 'docs/research').split('\n').filter(Boolean)

// Deliberately wide: any line whose first 40 chars contain a rev-ish word followed by a colon
// and a hex run of 7-40. Width is the point — narrowing comes in the prereg, from this tally.
const RX =
  /^(.{0,40}?)\b(HEAD|head|rev|REV|revision|commit|COMMIT|sha|SHA|tree|at)\b([^\n:]{0,24}):[ \t]*`?([0-9a-f]{7,40})`?/

const tally = new Map()
const hits = []

for (const f of files) {
  let txt
  try {
    txt = fs.readFileSync(path.join(REPO, f), 'utf8')
  } catch {
    continue
  }
  const lines = txt.split('\n')
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(RX)
    if (!m) continue
    const key = (m[1].trim() + ' |' + m[2] + m[3]).slice(0, 72)
    tally.set(key, (tally.get(key) ?? 0) + 1)
    hits.push({ f, line: i + 1, sha: m[4], key })
  }
}

console.log('unit-691 spelling census (exploratory)')
console.log('tracked files under docs/research:', files.length)
console.log('declared-rev lines:', hits.length, 'across', new Set(hits.map((h) => h.f)).size, 'files')
console.log('')
console.log('--- spellings, most common first (prefix | word+suffix) ---')
const ordered = [...tally].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
for (const [k, v] of ordered) console.log(String(v).padStart(5), JSON.stringify(k))
console.log('')
console.log('distinct spellings:', ordered.length)
