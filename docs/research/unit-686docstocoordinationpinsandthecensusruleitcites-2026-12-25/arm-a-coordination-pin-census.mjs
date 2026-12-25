#!/usr/bin/env node
// unit-686 arm A — census every `COORDINATION.md:<N>` citation live under docs/ at HEAD and
// resolve each against the live file.
//
// UNIT OF COUNT: one citation SITE (one `COORDINATION.md:<N>` token occurrence). A sentence that
// cites two line numbers is two sites. Declared here because unit-685 §4 and Daedalus's reply
// showed two seats counting the same file as 2 and 5 under site-vs-target-line.
//
// KEY SPELLING: /COORDINATION\.md:(\d+)/g over the file's bytes, case-sensitive. No backtick is
// required by the key — requiring one would silently drop a citation written without them, and
// whether that happens is part of what this arm reports.
//
// SCOPE: every *.md under docs/, EXCLUDING docs/coordination-archive/ (archived copies cite into
// their own archived history, not the live board) and EXCLUDING this unit's own directory (a unit
// that cites the defect it is measuring would otherwise count itself).
//
// NOTE ON READING: this arm never pipes a blob through grep. `git show <rev>:<path> | grep -n`
// silently prints fewer rows than `grep -c` counts on the same pipe (measured this fire, see
// PREREG "ALREADY MEASURED"); every read here is execFileSync + split in JS.

import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = process.cwd()
const DOCS = join(ROOT, 'docs')
const SELF_DIR = 'docs/research/unit-686docstocoordinationpinsandthecensusruleitcites-2026-12-25'
const TARGET = 'docs/COORDINATION.md'

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name)
    if (entry.isDirectory()) {
      const rel = relative(ROOT, p)
      if (rel === 'docs/coordination-archive') continue
      if (rel === SELF_DIR) continue
      walk(p, out)
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(p)
    }
  }
  return out
}

const targetLines = readFileSync(join(ROOT, TARGET), 'utf8').split('\n')
const files = walk(DOCS).sort()
const KEY = /COORDINATION\.md:(\d+)/g

const sites = []
for (const f of files) {
  const rel = relative(ROOT, f)
  if (rel === TARGET) {
    // the board citing its own line numbers is in scope — it is the same class.
  }
  const lines = readFileSync(f, 'utf8').split('\n')
  lines.forEach((line, i) => {
    for (const m of line.matchAll(KEY)) {
      sites.push({
        file: rel,
        citingLine: i + 1,
        cited: Number(m[1]),
        backticked: new RegExp('`[^`]*COORDINATION\\.md:' + m[1] + '[^`]*`').test(line),
        context: line.trim().slice(0, 200),
      })
    }
  })
}

console.log(`arm A — COORDINATION.md:<N> citation census`)
console.log(`  files walked (docs/**/*.md, archive and self excluded): ${files.length}`)
console.log(`  live ${TARGET} line count: ${targetLines.length}`)
console.log(`  citation SITES found: ${sites.length}`)
console.log(`  of those, written inside backticks: ${sites.filter((s) => s.backticked).length}`)
console.log('')

for (const s of sites) {
  const resolved = s.cited >= 1 && s.cited <= targetLines.length ? targetLines[s.cited - 1] : null
  console.log(`SITE ${s.file}:${s.citingLine}  ->  cites :${s.cited}  backticked=${s.backticked}`)
  console.log(`  citing context: ${s.context}`)
  if (resolved === null) {
    console.log(`  cited line: PAST END of file (${targetLines.length} lines)`)
  } else {
    console.log(`  cited line now reads: ${resolved.trim().slice(0, 160)}`)
  }
  console.log('')
}

console.log(
  `NOT GRADED BY THIS ARM: whether each cited line carries what its citing sentence SAYS it carries.`
)
console.log(
  `That needs the citing sentence read against the cited line, which is a hand reading. This arm`
)
console.log(`prints both sides of every pair so the grade can be made and shown.`)
