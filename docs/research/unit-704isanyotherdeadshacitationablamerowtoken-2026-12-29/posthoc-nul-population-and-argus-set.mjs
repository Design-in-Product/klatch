#!/usr/bin/env node
// unit-704 post-hoc — three things leg 2 forced, in the order they were forced.
//
// 1. Leg 2's own figure for `e8262ef` (487 sites) did not reconcile with an independent
//    `git grep -o` count (520). The gap is exactly 33 and it is ONE FILE: `docs/COORDINATION.md`
//    carries a NUL byte, so the census's `buf.includes(0)` binary screen dropped it. Census the
//    whole NUL class over the tracked tree, because the screen is not specific to that file.
// 2. Re-run the liveness/K-key figures under git's OWN binary heuristic (NUL within the first
//    8000 bytes) and report the delta against leg 2.
// 3. P4 — Argus's dead sweep-pin set, read off the dead column of his 12-28 memo's table in this
//    session, tested against K3 member by member.

import { execFileSync, spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const git = (a) => execFileSync('git', a, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 })

const TOKEN = /(?<![0-9a-zA-Z_])[0-9a-f]{7,40}(?![0-9a-zA-Z_])/g
const K2_ROW = /^\s*\^?[0-9a-f]{7,40}\s+\(/
const GIT_BINARY_WINDOW = 8000 // git's own buffer_is_binary() looks only this far

const tracked = git(['ls-files', '-z']).split('\0').filter(Boolean)

// ---------------------------------------------------------------- 1. the NUL class
const nulFiles = []
for (const f of tracked) {
  let b
  try { b = readFileSync(`${REPO}/${f}`) } catch { continue }
  const first = b.indexOf(0)
  if (first === -1) continue
  let count = 0, i = -1
  while ((i = b.indexOf(0, i + 1)) !== -1) count++
  nulFiles.push({ f, bytes: b.length, nuls: count, firstAt: first, gitBinary: first < GIT_BINARY_WINDOW })
}

console.log('1. NUL-BYTE CLASS over the tracked tree')
console.log(`   tracked files: ${tracked.length}`)
console.log(`   files containing >=1 NUL: ${nulFiles.length}`)
const prose = nulFiles.filter((x) => /\.(md|txt|ts|tsx|js|mjs|json|sh|yml|yaml|css|html)$/.test(x.f))
console.log(`   of those, text-suffixed (.md/.txt/source): ${prose.length}`)
console.log(`   of those, NUL AFTER git's ${GIT_BINARY_WINDOW}-byte window (git itself treats as TEXT): ${nulFiles.filter((x) => !x.gitBinary).length}`)
console.log('')
console.log('   The ones git treats as TEXT and a NUL-screening reader treats as BINARY — i.e. the')
console.log('   files on which `git grep` and a byte-level reader silently disagree about population:')
for (const x of nulFiles.filter((v) => !v.gitBinary).sort((a, b) => b.bytes - a.bytes)) {
  console.log(`      ${x.f}  ${x.bytes} B, ${x.nuls} NUL, first at byte ${x.firstAt}`)
}
console.log('')
console.log('   Text-suffixed files whose NUL IS inside git\'s window (both readers agree: binary):')
const agree = prose.filter((x) => x.gitBinary)
if (agree.length === 0) console.log('      none')
for (const x of agree) console.log(`      ${x.f}  ${x.bytes} B, ${x.nuls} NUL, first at byte ${x.firstAt}`)
console.log('')

// ---------------------------------------------------------------- 2. corrected census
function liveness(tokens) {
  if (tokens.length === 0) return new Set()
  const r = spawnSync('git', ['cat-file', '--batch-check'], {
    cwd: REPO, input: tokens.map((t) => `${t}^{commit}`).join('\n') + '\n',
    encoding: 'utf8', maxBuffer: 1 << 28,
  })
  const out = (r.stdout || '').split('\n').filter(Boolean)
  if (out.length !== tokens.length) {
    console.log(`   !! batch-check alignment broken (${out.length} rows / ${tokens.length} inputs)`)
    return null
  }
  const live = new Set()
  out.forEach((row, i) => { if (/^[0-9a-f]{40} commit \d+$/.test(row)) live.add(tokens[i]) })
  return live
}

function census(binaryTest) {
  const sites = new Map()
  let k2LineCount = 0, read = 0, skipped = 0
  for (const f of tracked) {
    let b
    try { b = readFileSync(`${REPO}/${f}`) } catch { continue }
    if (binaryTest(b)) { skipped++; continue }
    read++
    const lines = b.toString('utf8').split('\n')
    for (let i = 0; i < lines.length; i++) {
      const text = lines[i]
      if (K2_ROW.test(text)) k2LineCount++
      TOKEN.lastIndex = 0
      let m
      while ((m = TOKEN.exec(text)) !== null) {
        if (!sites.has(m[0])) sites.set(m[0], [])
        sites.get(m[0]).push({ f, line: i + 1, text })
      }
    }
  }
  return { sites, k2LineCount, read, skipped }
}

const anyNul = (b) => b.includes(0)                                   // leg 2's screen
const gitNul = (b) => b.subarray(0, GIT_BINARY_WINDOW).includes(0)    // git's own screen

const legacy = census(anyNul)
const fixed = census(gitNul)

console.log('2. CORRECTED CENSUS — same keys, binary screen swapped for git\'s own')
for (const [label, c] of [['leg 2 (any NUL)', legacy], ['corrected (git window)', fixed]]) {
  const toks = [...c.sites.keys()].sort()
  const live = liveness(toks)
  if (!live) { console.log(`   ${label}: UNREADABLE`); continue }
  const dead = toks.filter((t) => !live.has(t))
  const k2 = dead.filter((t) => c.sites.get(t).some((s) => K2_ROW.test(s.text)))
  const prefixes = [...new Set(dead.filter((t) => t.length >= 8).map((t) => t.slice(0, -1)))].sort()
  const pLive = liveness(prefixes)
  const k3 = pLive ? dead.filter((t) => t.length >= 8 && pLive.has(t.slice(0, -1))) : null
  console.log(`   ${label}:`)
  console.log(`      files read ${c.read}, skipped ${c.skipped}`)
  console.log(`      distinct tokens ${toks.length} · LIVE ${live.size} · DEAD ${dead.length}`)
  console.log(`      blame-row-shaped LINES ${c.k2LineCount}`)
  console.log(`      K2 dead tokens ${k2.length} · K3 dead tokens ${k3 === null ? 'UNREADABLE' : k3.length}`)
  if (k3 && k3.length) for (const t of k3) console.log(`         K3: ${t} -> ${t.slice(0, -1)} LIVE`)
}
console.log('')

// ---------------------------------------------------------------- 3. P4 — Argus's dead set
// Read off the `dead (pre-rewrite)` column of the table at lines 72-80 of his 12-28 memo, in this
// session. Seven rows carry a dead value; two (`PRE_REPAIR`, `PRE_CURE_REV`) carry `—` and are not
// members. His headline says "8 of 8"; this is SEVEN tokens read off that table and is reported as
// that, not as a reproduction of his count.
const ARGUS_DEAD = [
  ['R256_COMMIT', '6465346a'],
  ['R259_COMMIT', '27c5cac3'],
  ['PRE_MOVE_COMMIT', '8cbd7ea5'],
  ['KP_REV', 'e501d6af78199be22c0972a08ee2cc9c1e0582ec'],
  ['CURE_REV', '3489290f5887f32f3a7a6e289f1ad92dcbf23106'],
  ['REC_REV', '72886c0b'],
  ['BASELINE_REV', '467b8209052394096ea59679e735f2937992c64a'],
]

console.log('3. P4 — is any member of Argus\'s dead sweep-pin set explained by K3 (blame column)?')
const argusToks = ARGUS_DEAD.map(([, t]) => t)
const argusLive = liveness(argusToks)
const argusPrefLive = liveness(argusToks.map((t) => t.slice(0, -1)))
let explained = 0
for (const [name, tok] of ARGUS_DEAD) {
  const stillDead = argusLive && !argusLive.has(tok)
  const prefix = tok.slice(0, -1)
  const k3hit = argusPrefLive ? argusPrefLive.has(prefix) : null
  if (k3hit) explained++
  // is the token's own line anywhere in the tree blame-shaped?
  const where = fixed.sites.get(tok) || []
  const onBlameRow = where.some((s) => K2_ROW.test(s.text))
  console.log(`   ${name.padEnd(16)} ${tok}  len=${String(tok.length).padStart(2)}  dead-here=${stillDead}  K3=${k3hit}  on-blame-row=${onBlameRow}  sites=${where.length}`)
}
console.log(`   K3-explained members: ${explained} of ${ARGUS_DEAD.length}`)
console.log('')
console.log('4. K2 PRECISION — the non-blame lines K2 matched in leg 2, named')
const k2all = []
for (const f of tracked) {
  let b
  try { b = readFileSync(`${REPO}/${f}`) } catch { continue }
  if (gitNul(b)) continue
  const lines = b.toString('utf8').split('\n')
  lines.forEach((text, i) => { if (K2_ROW.test(text)) k2all.push({ f, line: i + 1, text }) })
}
console.log(`   blame-row-shaped lines (git binary screen): ${k2all.length}`)
for (const l of k2all) console.log(`      ${l.f}:${l.line}  ${l.text.slice(0, 110)}`)
