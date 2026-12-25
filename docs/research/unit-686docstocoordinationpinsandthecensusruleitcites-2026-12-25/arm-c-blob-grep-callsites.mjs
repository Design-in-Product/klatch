#!/usr/bin/env node
// unit-686 arm C — does the blob-grep suppression defect reach any COMMITTED instrument, or only
// a hand-typed pipe in one fire?
//
// MEASURED FIRST, stated in the PREREG: on this machine, for docs/COORDINATION.md at 67181e58,
//   git show <rev>:<path> | grep -c 'Round 362'   -> 2
//   git show <rev>:<path> | grep -n 'Round 362'   -> prints 1 row  (:666)
//   git show <rev>:<path> | grep -a -n 'Round 362'-> prints 2 rows (:666, :1122)
// so a line-number reading taken from the no-flag form is silently short, and it prints SOME rows,
// which is why it does not look empty.
//
// UNIT OF COUNT: one call site = one occurrence of a `git show`-ish invocation in a file that also
// invokes grep in the same shell string. KEY SPELLING: a line (or template literal) containing both
// /git\s+show/ and /\bgrep\b/, searched over the file's bytes; plus a second, wider key that counts
// files invoking `git show` at all, so the denominator is visible and a zero on the narrow key can
// be told from a zero population.
//
// SCOPE: scripts/**/*.{mjs,js,mts,ts} (committed instruments) and docs/research/**/*.mjs (arms).
// Reported separately: an arm is a one-shot, a gate under scripts/ is standing.

import { readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = process.cwd()
const EXT = /\.(mjs|js|mts|ts)$/

function walk(dir, out = []) {
  let entries
  try {
    entries = readdirSync(dir, { withFileTypes: true })
  } catch {
    return out
  }
  for (const e of entries) {
    const p = join(dir, e.name)
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name === '.git') continue
      walk(p, out)
    } else if (e.isFile() && EXT.test(e.name)) out.push(p)
  }
  return out
}

const scopes = [
  { label: 'scripts/ (standing instruments)', files: walk(join(ROOT, 'scripts')) },
  { label: 'docs/research/ (unit arms)', files: walk(join(ROOT, 'docs', 'research')) },
]

const GIT_SHOW = /git\s+show/
const GREP = /\bgrep\b/
const BINARY_SAFE = /--binary-files=text|grep\s+(-\w*\s+)*-a\b|\bgrep\s+-a\b|-a\s+-n|-na\b|-an\b/

for (const scope of scopes) {
  const showFiles = []
  const bothSites = []
  for (const f of scope.files) {
    const rel = relative(ROOT, f)
    const body = readFileSync(f, 'utf8')
    const lines = body.split('\n')
    let fileHasShow = false
    lines.forEach((l, i) => {
      if (GIT_SHOW.test(l)) fileHasShow = true
      if (GIT_SHOW.test(l) && GREP.test(l)) {
        bothSites.push({ rel, line: i + 1, text: l.trim().slice(0, 150), safe: BINARY_SAFE.test(l) })
      }
    })
    if (fileHasShow) showFiles.push(rel)
  }
  console.log(`=== ${scope.label} ===`)
  console.log(`  files read: ${scope.files.length}`)
  console.log(`  files invoking \`git show\` at all (wider key, the denominator): ${showFiles.length}`)
  console.log(`  call sites with \`git show\` AND \`grep\` on one line (narrow key): ${bothSites.length}`)
  for (const s of bothSites) {
    console.log(`    ${s.rel}:${s.line}  binary-safe=${s.safe}`)
    console.log(`      ${s.text}`)
  }
  if (showFiles.length && !bothSites.length) {
    console.log(`  -> narrow key is 0 against a NON-EMPTY denominator (${showFiles.length} files), so the zero is a reading, not an empty population.`)
    console.log(`     files invoking git show:`)
    for (const f of showFiles) console.log(`       ${f}`)
  }
  console.log('')
}

console.log('LIMIT, stated rather than left implicit: this key is single-LINE. A pipeline built across')
console.log('two lines (git show on one, grep on the next, joined by a template literal or an array of')
console.log('args) is INVISIBLE to the narrow key. The wider `git show` denominator above is what')
console.log('bounds that blindness: every file in it has to be read by hand before a zero is a finding.')
