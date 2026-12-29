#!/usr/bin/env node
// unit-704 arm A — census of hex tokens over the TRACKED tree, with the three candidate
// explanations for a DEAD token kept apart as separate keys (K2 row shape, K3 prefix, K4 width).
//
// Reads source and git only. Writes nothing into the tree. Every figure it prints is a count it
// computed in this process; nothing is carried in from a doc.
//
// Keys are exactly as registered in PREREG.md §1. Do not widen one here without re-registering.

import { execFileSync, spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

// Pinned to the worktree toplevel, NOT to process.cwd(). Leg 1 of this unit ran with cwd set to
// the unit directory and censused ONE file: `git ls-files` is cwd-relative, so the population was
// silently the unit's own folder and every figure in that capture was of the wrong population.
// Recorded in RESULTS §1 rather than deleted. The repair is to let git name the root.
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()

// --- token key (PREREG §1). Lookarounds exclude alnum/underscore on both sides, which also
// excludes a 41+ hex run (a sha256) for free: no slice of it can satisfy both sides.
const TOKEN = /(?<![0-9a-zA-Z_])[0-9a-f]{7,40}(?![0-9a-zA-Z_])/g

// --- K2 row shape (PREREG §1): optional caret, hex, whitespace, open paren.
const K2_ROW = /^\s*\^?[0-9a-f]{7,40}\s+\(/

function git(args) {
  return execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 })
}

const tracked = git(['ls-files', '-z']).split('\0').filter(Boolean)

// ---------------------------------------------------------------- pass 1: collect
/** token -> [{file, line, text}] */
const sites = new Map()
let k2Lines = [] // every blame-row-shaped line, regardless of token liveness (P3)
let filesRead = 0
let filesSkippedBinary = 0
let filesUnreadable = 0

for (const file of tracked) {
  let buf
  try {
    buf = readFileSync(`${REPO}/${file}`)
  } catch {
    filesUnreadable++
    continue
  }
  if (buf.includes(0)) { filesSkippedBinary++; continue }
  filesRead++
  const lines = buf.toString('utf8').split('\n')
  for (let i = 0; i < lines.length; i++) {
    const text = lines[i]
    if (K2_ROW.test(text)) k2Lines.push({ file, line: i + 1, text })
    TOKEN.lastIndex = 0
    let m
    while ((m = TOKEN.exec(text)) !== null) {
      const tok = m[0]
      if (!sites.has(tok)) sites.set(tok, [])
      sites.get(tok).push({ file, line: i + 1, text })
    }
  }
}

// ---------------------------------------------------------------- pass 2: liveness
// One `git cat-file --batch-check` process for the whole set. It resolves abbreviated oids and
// answers `missing` or `ambiguous` for the rest, which is exactly the DEAD conflation PREREG
// §1 registered (Theseus measured that an ambiguous prefix is refused, not resolved).
function liveness(tokens) {
  const input = tokens.map((t) => `${t}^{commit}`).join('\n') + '\n'
  const r = spawnSync('git', ['cat-file', '--batch-check'], {
    cwd: REPO, input, encoding: 'utf8', maxBuffer: 1 << 28,
  })
  const out = (r.stdout || '').split('\n').filter(Boolean)
  const live = new Set()
  for (let i = 0; i < out.length; i++) {
    const row = out[i]
    // live: "<full-oid> commit <size>"   dead: "<input> missing" | "<input> ambiguous"
    if (/^[0-9a-f]{40} commit \d+$/.test(row)) live.add(tokens[i])
  }
  if (out.length !== tokens.length) {
    console.log(`  !! batch-check returned ${out.length} rows for ${tokens.length} inputs — alignment broken, figures below are NOT readable`)
  }
  return live
}

const allTokens = [...sites.keys()].sort()
const live = liveness(allTokens)
const dead = allTokens.filter((t) => !live.has(t))

// ---------------------------------------------------------------- pass 3: explain the dead
// K3 needs a second liveness pass over the one-shorter prefixes.
const prefixes = dead.filter((t) => t.length >= 8).map((t) => t.slice(0, -1))
const prefixLive = liveness([...new Set(prefixes)].sort())

const classified = dead.map((tok) => {
  const where = sites.get(tok)
  return {
    tok,
    len: tok.length,
    k2: where.some((w) => K2_ROW.test(w.text)),
    k3: tok.length >= 8 && prefixLive.has(tok.slice(0, -1)),
    k4: tok.length === 8 || tok.length === 9,
    sites: where,
  }
})

// ---------------------------------------------------------------- report
console.log('unit-704 arm A — hex-token census over the tracked tree')
console.log(`  tracked files listed:   ${tracked.length}`)
console.log(`  read as text:           ${filesRead}`)
console.log(`  skipped (NUL byte):     ${filesSkippedBinary}`)
console.log(`  unreadable:             ${filesUnreadable}`)
console.log('')
console.log(`  distinct hex tokens:    ${allTokens.length}`)
console.log(`      LIVE                ${live.size}`)
console.log(`      DEAD                ${dead.length}`)
console.log('')

const byLen = new Map()
for (const c of classified) byLen.set(c.len, (byLen.get(c.len) || 0) + 1)
console.log('  DEAD tokens by width:')
for (const len of [...byLen.keys()].sort((a, b) => a - b)) {
  console.log(`      ${String(len).padStart(2)} hex   ${byLen.get(len)}`)
}
console.log('')

const k2Dead = classified.filter((c) => c.k2)
const k3Dead = classified.filter((c) => c.k3)
const k4Dead = classified.filter((c) => c.k4)
const unexplained = classified.filter((c) => !c.k2 && !c.k3)

console.log('  Explanations for a DEAD token (keys kept apart, NOT or-ed into one verdict):')
console.log(`      K2 row shape        ${k2Dead.length}`)
console.log(`      K3 prefix live      ${k3Dead.length}`)
console.log(`      K4 width 8 or 9     ${k4Dead.length}   (width alone explains nothing; reported as the screen it is)`)
console.log(`      neither K2 nor K3   ${unexplained.length}`)
console.log('')

console.log('  K2 members (dead token sitting on a blame-row-shaped line):')
if (k2Dead.length === 0) console.log('      none')
for (const c of k2Dead) {
  for (const s of c.sites.filter((s) => K2_ROW.test(s.text))) {
    console.log(`      ${c.tok} (${c.len})  ${s.file}:${s.line}`)
  }
}
console.log('')

console.log('  K3 members (dead token whose one-shorter prefix IS a live commit):')
if (k3Dead.length === 0) console.log('      none')
for (const c of k3Dead) {
  console.log(`      ${c.tok} (${c.len}) -> ${c.tok.slice(0, -1)} LIVE   first site ${c.sites[0].file}:${c.sites[0].line}  (${c.sites.length} site(s))`)
}
console.log('')

// P3 — where do blame-row-shaped LINES live, independent of token liveness?
const k2Dirs = new Map()
for (const l of k2Lines) {
  const top = l.file.split('/')[0]
  k2Dirs.set(top, (k2Dirs.get(top) || 0) + 1)
}
console.log(`  BLAME-ROW-SHAPED LINES anywhere in the tracked tree: ${k2Lines.length}`)
for (const d of [...k2Dirs.keys()].sort()) console.log(`      ${d}/   ${k2Dirs.get(d)}`)
console.log('')

// The two pairs Theseus named — reported by name whatever the keys say.
console.log('  Theseus\'s two pairs, by name:')
for (const t of ['e8262efe', 'e8262ef', 'd17ef553', 'd17ef55']) {
  const c = classified.find((x) => x.tok === t)
  const present = sites.has(t)
  if (!present) { console.log(`      ${t}  NOT PRESENT as a token in the tracked tree`); continue }
  const state = live.has(t) ? 'LIVE' : 'DEAD'
  console.log(`      ${t}  ${state}  sites=${sites.get(t).length}  K2=${c ? c.k2 : '-'}  K3=${c ? c.k3 : '-'}`)
}
console.log('')

// ---- controls -------------------------------------------------------------
console.log('  CONTROLS')

// C2 — planted live blame row, built from today's real blame output, held in memory only
// (PREREG §3 requires it outside the tracked census population, so it is NOT written to a file).
const realRow = git(['blame', '-L', '1,1', 'HEAD', '--', 'docs/COORDINATION.md']).split('\n')[0]
const c2Tok = (realRow.match(/^\s*\^?([0-9a-f]{7,40})/) || [])[1] || ''
const c2 = K2_ROW.test(realRow)
console.log(`      C2 planted live blame row: K2 match=${c2}  token=${c2Tok} (${c2Tok.length} hex)  ${c2 && c2Tok.length === 9 ? 'PASS' : 'FAIL'}`)
console.log(`         row: ${realRow.slice(0, 96)}`)

// C3 — a `git log --oneline` row must NOT match K2.
const oneline = git(['log', '--oneline', '-1']).split('\n')[0]
const c3 = K2_ROW.test(oneline)
console.log(`      C3 git log --oneline row: K2 match=${c3}  ${c3 === false ? 'PASS' : 'FAIL — K2 is fusing the two capture shapes'}`)
console.log(`         row: ${oneline.slice(0, 96)}`)

// C1 — K3 on the mechanism's own founding instance.
const c1 = classified.find((x) => x.tok === 'e8262efe')
const c1k3 = c1 ? c1.k3 : null
console.log(`      C1 K3 on e8262efe: ${c1 ? (c1k3 ? 'explained' : 'NOT explained') : 'token absent from tree'}  -> registered outcome was FIRES (K3 returns 0 here); ${c1 && c1k3 === false ? 'C1 FIRED as registered' : 'C1 did NOT fire'}`)
console.log('')

// unexplained dead tokens, full list by width so nothing is head-truncated
console.log('  UNEXPLAINED DEAD tokens (neither K2 nor K3) — full list, widths 7-12 only,')
console.log('  since a 40-hex dead token is a full sha and needs no blame explanation:')
const narrow = unexplained.filter((c) => c.len <= 12).sort((a, b) => a.len - b.len || a.tok.localeCompare(b.tok))
console.log(`      count at width <=12: ${narrow.length}  (of ${unexplained.length} unexplained total)`)
for (const c of narrow) {
  console.log(`      ${c.tok} (${c.len})  ${c.sites.length} site(s)  first ${c.sites[0].file}:${c.sites[0].line}`)
}
