#!/usr/bin/env node
// unit-688 arm B — census the TERSE pin spelling `<sha>:<path>:<N>` under docs/, and for each site
// report (a) when that token text first entered its file, (b) whether the sha resolves, and
// (c) whether an ANCHOR rides along on the same line.
//
// Answers P1 (terse sites ≥ 7) and P2 (< 50% carry an anchor).
//
// UNIT OF COUNT: one citation SITE = one occurrence of the token. Same unit as unit-686 arm A.
//
// KEY T, declared verbatim in the PREREG and not widened after the fact:
//     /\b([0-9a-f]{7,40}):([^\s`:]+):(\d+)/g
// Deliberately WIDER than Daedalus's unit-687 arm B, which required every hex token to pass
// `git cat-file -t`. That selects on RESOLVABILITY, not on spelling — a terse-spelled pin naming a
// fabricated sha is invisible to it, and part 5's own known-cost paragraph is about exactly that
// case. This arm selects on spelling and reports resolvability as a COLUMN.
//
// SCOPE: every *.md under docs/, EXCLUDING docs/coordination-archive/ and EXCLUDING this unit's own
// directory (part 3 applied to myself: a unit citing the class it measures would count itself).
//
// PLANTS: 0. No fixture is written into the scanned tree by this arm.
//
// READING: no blob is piped through grep. unit-686 §5.3 measured `git show | grep -n` printing
// fewer rows than `grep -c` counts on the same pipe; Daedalus's own `head -20` hid a row the same
// day. Every read here is readFileSync/execFileSync + split in JS.
//
// DECLARED LIMIT, stated before the figures rather than after: "first entered its file" is measured
// with `git log -S<token> --reverse` over that file only. A token moved between files reads as new
// in the destination. This is a FLOOR on age, never an exact provenance.

import { readFileSync, readdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join, relative } from 'node:path'

const ROOT = process.cwd()
const DOCS = join(ROOT, 'docs')
const SELF_DIR = 'docs/research/unit-688whichpinspellingisresolvablewithoutahuman-2026-12-25'
const KEY_T = /\b([0-9a-f]{7,40}):([^\s`:]+):(\d+)/g

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name)
    const rel = relative(ROOT, p)
    if (entry.isDirectory()) {
      if (rel === 'docs/coordination-archive') continue
      if (rel === SELF_DIR) continue
      walk(p, out)
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(p)
    }
  }
  return out
}

function git(args) {
  try {
    return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  } catch {
    return null
  }
}

// ANCHOR, operationalised exactly as registered: a backticked span of >= 12 chars, or a
// §/Round/unit-NNN label, on the SAME LINE as the pin token.
function anchorOnLine(line, token) {
  const withoutToken = line.split(token).join(' ')
  const ticked = [...withoutToken.matchAll(/`([^`]+)`/g)].map((m) => m[1])
  const longTick = ticked.find((t) => t.length >= 12)
  if (longTick) return { anchor: true, kind: 'backticked-span', detail: longTick.slice(0, 60) }
  const label = withoutToken.match(/(§\s*\d[\d.]*|Round\s+\d+|unit-\d+)/)
  if (label) return { anchor: true, kind: 'label', detail: label[1] }
  return { anchor: false, kind: 'none', detail: '' }
}

const files = walk(DOCS).sort()
const sites = []

for (const f of files) {
  const rel = relative(ROOT, f)
  const lines = readFileSync(f, 'utf8').split('\n')
  lines.forEach((line, i) => {
    for (const m of line.matchAll(KEY_T)) {
      const [token, sha, path, n] = m
      sites.push({
        file: rel,
        citingLine: i + 1,
        token,
        sha,
        path,
        n: Number(n),
        ...anchorOnLine(line, token),
      })
    }
  })
}

console.log(`unit-688 arm B — terse pin spelling \`<sha>:<path>:<N>\` under docs/`)
console.log(`  files read: ${files.length}`)
console.log(`  PLANTS: 0 (no fixture written into the scanned tree by this arm)`)
console.log(`  terse SITES: ${sites.length}`)
console.log('')

let resolvableSha = 0
let anchored = 0

for (const s of sites) {
  const type = git(['cat-file', '-t', s.sha])
  s.shaType = type ? type.trim() : 'NOT-A-VALID-OBJECT'
  if (s.shaType === 'commit') resolvableSha++
  if (s.anchor) anchored++

  // FLOOR on age: when this token text first entered THIS file.
  const log = git(['log', '--reverse', '--date=short', '--format=%ad %h', `-S${s.token}`, '--', s.file])
  s.firstSeen = log && log.trim() ? log.trim().split('\n')[0] : 'not-found-by--S'
}

for (const s of sites) {
  console.log(`  ${s.file}:${s.citingLine}`)
  console.log(`      token      ${s.token}`)
  console.log(`      sha type   ${s.shaType}`)
  console.log(`      first seen ${s.firstSeen}   (floor; -S over this file only)`)
  console.log(`      anchor     ${s.anchor ? 'YES' : 'NO '}  ${s.kind}${s.detail ? ` — ${s.detail}` : ''}`)
}

console.log('')
console.log(`  P1 — terse sites: ${sites.length}  (registered: >= 7)  → ${sites.length >= 7 ? 'CONFIRMED' : 'REFUTED'}`)
const pct = sites.length ? (anchored / sites.length) * 100 : 0
console.log(`  P2 — carrying an anchor on the same line: ${anchored}/${sites.length} = ${pct.toFixed(1)}%  (registered: < 50%)  → ${sites.length === 0 ? 'UNINSTANTIATED' : pct < 50 ? 'CONFIRMED' : 'REFUTED'}`)
console.log(`  sha resolves to a commit: ${resolvableSha}/${sites.length}`)
console.log('')
console.log(`  NOT CHECKED here: whether the pin RESOLVES to the construct its sentence names — that is arm C.`)
