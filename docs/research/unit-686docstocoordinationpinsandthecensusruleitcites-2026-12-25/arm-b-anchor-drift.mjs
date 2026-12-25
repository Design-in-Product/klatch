#!/usr/bin/env node
// unit-686 arm B — how fast does a line number into docs/COORDINATION.md go stale?
//
// For each of the last N commits that touched docs/COORDINATION.md, report the line number of a
// fixed, greppable ANCHOR. The anchor is the Round 362 entry the census rule's part 3 cites.
//
// UNIT OF COUNT: one commit that touched the file. KEY SPELLING: the anchor is the literal string
// 'Round 362 (STOP fire)', matched with String.includes on each line — no regex, no boundary
// question. The anchor also appears in LATER entries that quote it (Daedalus's 12-25 coord entry
// quotes the round number), so this arm reports EVERY line carrying it per commit and names the
// one that is the entry itself (the line that also carries 'Daedalus Round 361 reproduces').
//
// Blobs are read with execFileSync and split in JS, never piped through grep.

import { execFileSync } from 'node:child_process'

const PATH = 'docs/COORDINATION.md'
const ANCHOR = 'Round 362 (STOP fire)'
const ENTRY_MARK = 'Daedalus Round 361 reproduces'
const N = Number(process.argv[2] ?? 10)

const revs = execFileSync('git', ['log', '-n', String(N), '--format=%H %ad %s', '--date=short', '--', PATH], {
  encoding: 'utf8',
  maxBuffer: 64 * 1024 * 1024,
})
  .trim()
  .split('\n')
  .filter(Boolean)

console.log(`arm B — anchor line number across the last ${N} commits touching ${PATH}`)
console.log(`  anchor (literal, includes-match): "${ANCHOR}"`)
console.log(`  entry mark (which hit is the entry itself): "${ENTRY_MARK}"`)
console.log('')

const seen = []
for (const rev of revs) {
  const sha = rev.slice(0, 40)
  const rest = rev.slice(41)
  let body
  try {
    body = execFileSync('git', ['show', `${sha}:${PATH}`], {
      encoding: 'utf8',
      maxBuffer: 256 * 1024 * 1024,
    })
  } catch (e) {
    console.log(`${sha.slice(0, 8)}  ${rest}`)
    console.log(`    BLOB UNREADABLE: ${e.message.split('\n')[0]}`)
    continue
  }
  const lines = body.split('\n')
  const hits = []
  lines.forEach((l, i) => {
    if (l.includes(ANCHOR)) hits.push({ line: i + 1, isEntry: l.includes(ENTRY_MARK) })
  })
  const entry = hits.find((h) => h.isEntry)
  seen.push({ sha: sha.slice(0, 8), rest, total: lines.length, entry: entry ? entry.line : null, hits })
  console.log(
    `${sha.slice(0, 8)}  ${rest.slice(0, 72)}\n    file lines=${lines.length}  anchor hits=${hits
      .map((h) => ':' + h.line + (h.isEntry ? '(entry)' : ''))
      .join(' ')}`
  )
}

console.log('')
const entries = seen.map((s) => s.entry).filter((n) => n !== null)
const distinct = [...new Set(entries)]
console.log(`commits read: ${seen.length}`)
console.log(`commits where the entry line resolved: ${entries.length}`)
console.log(`distinct line numbers the SAME entry sat at across those commits: ${distinct.length} -> ${distinct.join(', ')}`)
let moves = 0
for (let i = 1; i < entries.length; i++) if (entries[i] !== entries[i - 1]) moves++
console.log(`adjacent-commit MOVES of that entry (newest-first order): ${moves} of ${Math.max(0, entries.length - 1)} adjacent pairs`)
if (entries.length > 1) {
  const deltas = []
  for (let i = 1; i < entries.length; i++) deltas.push(Math.abs(entries[i] - entries[i - 1]))
  const sorted = [...deltas].sort((a, b) => a - b)
  const median = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
  console.log(`per-commit |delta| : ${deltas.join(', ')}  median=${median}  max=${Math.max(...deltas)}`)
}
