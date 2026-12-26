#!/usr/bin/env node
// unit-687 arm A2 — census `COORDINATION.md:<N>` citation SITES under docs/ at an arbitrary rev,
// and diff two revs' site sets.
//
// UNIT OF COUNT: one citation SITE (one token occurrence). Same unit as unit-686 arm A, chosen
// deliberately so the two figures are comparable.
//
// KEY SPELLING: /COORDINATION\.md:(\d+)/g over blob bytes, case-sensitive, no backtick required.
//
// SCOPE: *.md under docs/, EXCLUDING docs/coordination-archive/. This unit's own directory is NOT
// excluded; both self-inclusive and self-exclusive totals are printed (PREREG "Self-reference").
//
// READING DISCIPLINE: every blob is read with execFileSync and split in JS. No blob is piped
// through grep — `git show <rev>:<path> | grep -n` silently prints fewer rows than `grep -c`
// counts on the same pipe when the blob contains a NUL byte (reproduced this fire).

import { execFileSync } from 'node:child_process'

const REV_A = process.argv[2]
const REV_B = process.argv[3] ?? 'HEAD'
if (!REV_A) {
  console.error('usage: arm-a2-rev-aware-census.mjs <revA> [revB=HEAD]')
  process.exit(2)
}

const SELF_DIR = 'docs/research/unit-687citationpopulationgrowsbybeingmeasured-2026-12-25'
const OTHER_UNIT_DIR = 'docs/research/unit-686docstocoordinationpinsandthecensusruleitcites-2026-12-25'
const KEY = /COORDINATION\.md:(\d+)/g

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 })
}

function mdFilesAt(rev) {
  return git(['ls-tree', '-r', '--name-only', rev, 'docs/'])
    .split('\n')
    .filter((p) => p.endsWith('.md'))
    .filter((p) => !p.startsWith('docs/coordination-archive/'))
    .sort()
}

function censusAt(rev) {
  const files = mdFilesAt(rev)
  const sites = []
  for (const path of files) {
    let body
    try {
      body = git(['show', `${rev}:${path}`])
    } catch {
      // A path ls-tree lists must be readable; a throw here is a real anomaly, not a skip.
      console.error(`UNREADABLE BLOB (not skipped silently): ${rev}:${path}`)
      process.exitCode = 3
      continue
    }
    body.split('\n').forEach((line, i) => {
      for (const m of line.matchAll(KEY)) {
        sites.push({
          // Identity of a site = citing path + cited number + the trimmed citing line.
          // NOT the citing line NUMBER: a file that gains a line above a citation would then
          // read as one removal plus one addition for a citation nobody touched, which is the
          // very defect this unit is about.
          id: `${path}\u0000${m[1]}\u0000${line.trim()}`,
          path,
          citingLine: i + 1,
          cited: Number(m[1]),
          context: line.trim(),
        })
      }
    })
  }
  return { files, sites }
}

function boardLinesAt(rev) {
  return git(['show', `${rev}:docs/COORDINATION.md`]).split('\n').length
}

const A = censusAt(REV_A)
const B = censusAt(REV_B)

const inSelf = (s) => s.path.startsWith(SELF_DIR + '/')
const inOther = (s) => s.path.startsWith(OTHER_UNIT_DIR + '/')

function report(label, rev, r) {
  console.log(`${label} (${rev})`)
  console.log(`  files walked (docs/**/*.md, archive excluded): ${r.files.length}`)
  console.log(`  live docs/COORDINATION.md lines: ${boardLinesAt(rev)}`)
  console.log(`  citation SITES, self-inclusive: ${r.sites.length}`)
  console.log(`    of which in unit-687's own dir: ${r.sites.filter(inSelf).length}`)
  console.log(`    of which in unit-686's own dir: ${r.sites.filter(inOther).length}`)
  console.log(
    `  citation SITES, excluding BOTH units' own dirs: ${r.sites.filter((s) => !inSelf(s) && !inOther(s)).length}`
  )
  console.log('')
}

report('REV A', REV_A, A)
report('REV B', REV_B, B)

const idsA = new Set(A.sites.map((s) => s.id))
const idsB = new Set(B.sites.map((s) => s.id))
const added = B.sites.filter((s) => !idsA.has(s.id))
const removed = A.sites.filter((s) => !idsB.has(s.id))

console.log(`DELTA ${REV_A} -> ${REV_B}`)
console.log(`  sites ADDED:   ${added.length}`)
console.log(`  sites REMOVED: ${removed.length}`)
console.log(`  net:           ${B.sites.length - A.sites.length}`)
console.log('')

const pathsA = new Set(A.files)
const pathsB = new Set(B.files)

console.log('ADDED SITES, each with whether its FILE is new at REV B:')
for (const s of added) {
  console.log(`  + ${s.path}:${s.citingLine} cites :${s.cited}  fileIsNew=${!pathsA.has(s.path)}`)
  console.log(`      ${s.context.slice(0, 150)}`)
}
console.log('')
console.log('REMOVED SITES, each with whether its FILE is gone at REV B:')
for (const s of removed) {
  console.log(`  - ${s.path}:${s.citingLine} cited :${s.cited}  fileIsGone=${!pathsB.has(s.path)}`)
  console.log(`      ${s.context.slice(0, 150)}`)
}
console.log('')
console.log('NOT GRADED BY THIS ARM: whether a cited line carries what its sentence says it carries.')
console.log('That is a hand reading; unit-686 did 36 of them and this arm does not re-grade them.')
