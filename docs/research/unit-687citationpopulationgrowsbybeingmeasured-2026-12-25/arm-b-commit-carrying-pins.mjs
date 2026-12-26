#!/usr/bin/env node
// unit-687 arm B — of the live `COORDINATION.md:<N>` citation sites, how many name a RESOLVABLE
// commit on the citing line? (PREREG P3 baseline, P4 post-cure.)
//
// UNIT OF COUNT: one citation SITE, same as arm A2.
//
// WHY "RESOLVABLE" AND NOT "HEX-LOOKING": a 7+ hex token can be a blob sha, a probe id, a colour,
// or the word "deadbeef". Every candidate is put to `git cat-file -t` and only `commit` counts.
// A hex-looking token that is not a commit is NOT a commit, and counting it would manufacture
// adoption of a convention nobody followed.
//
// KNOWN BLINDNESS, DECLARED: the commit may be named on an ADJACENT line (a citation and its
// "at <commit>" split across a wrap). This arm is single-line-keyed and would score that 0. It
// reports how many citing lines have a resolvable commit within +/-1 line as a SECOND figure so
// the blindness has a size instead of a caveat.

import { execFileSync } from 'node:child_process'

const REV = process.argv[2] ?? 'HEAD'
const KEY = /COORDINATION\.md:(\d+)/g
const HEXISH = /\b[0-9a-f]{7,40}\b/g

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 })
}

const typeCache = new Map()
function isCommit(sha) {
  if (typeCache.has(sha)) return typeCache.get(sha)
  let ok = false
  try {
    ok = git(['cat-file', '-t', sha]).trim() === 'commit'
  } catch {
    ok = false
  }
  typeCache.set(sha, ok)
  return ok
}

const files = git(['ls-tree', '-r', '--name-only', REV, 'docs/'])
  .split('\n')
  .filter((p) => p.endsWith('.md'))
  .filter((p) => !p.startsWith('docs/coordination-archive/'))
  .sort()

let total = 0
let withCommitSameLine = 0
let withCommitWithinOne = 0
const hits = []

for (const path of files) {
  const lines = git(['show', `${REV}:${path}`]).split('\n')
  lines.forEach((line, i) => {
    for (const _m of line.matchAll(KEY)) {
      total++
      const shasHere = [...line.matchAll(HEXISH)].map((x) => x[0]).filter(isCommit)
      const neighbourhood = [lines[i - 1] ?? '', line, lines[i + 1] ?? ''].join('\n')
      const shasNear = [...neighbourhood.matchAll(HEXISH)].map((x) => x[0]).filter(isCommit)
      if (shasHere.length > 0) {
        withCommitSameLine++
        hits.push({ path, citingLine: i + 1, shas: shasHere, context: line.trim().slice(0, 170) })
      }
      if (shasNear.length > 0) withCommitWithinOne++
    }
  })
}

console.log(`arm B — commit-carrying citation sites at ${REV}`)
console.log(`  files walked: ${files.length}`)
console.log(`  citation SITES total: ${total}`)
console.log(`  sites naming a RESOLVABLE commit on the SAME line: ${withCommitSameLine}`)
console.log(`  sites naming one within +/-1 line (declared blindness size): ${withCommitWithinOne}`)
console.log('')
for (const h of hits) {
  console.log(`  COMMIT-CARRYING ${h.path}:${h.citingLine}  shas=${h.shas.join(',')}`)
  console.log(`      ${h.context}`)
}
