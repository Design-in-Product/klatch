#!/usr/bin/env node
// unit-629 — arm. Drives P1-P5 of PRE-REGISTRATION.md, committed before it runs.
//
// P1 is first on purpose: a cured `dropped` counter that reports 0 on the real population is worth
// nothing until it has been shown to report non-zero when drops actually happen. P1a drives the
// BROKEN route (quoted octal names, exactly what my :78 loop consumed) and P1b the FIXED one
// (`ls-files -z`). Only then does P2 report a cured figure.
//
// Subject code that lives in a .mts probe (round308's walk, round276's D arm) is TRANSCRIBED here
// and the transcription is printed verbatim into the capture, so a later reader can diff it against
// the probe rather than trust that it matched.

import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const git = (a, enc = 'utf8') => execFileSync('git', a, { encoding: enc, maxBuffer: 1 << 28, cwd: REPO })
const out = []
const say = (s) => { out.push(s); console.log(s) }

say('# unit-629 — counted reach')
say('# driven ' + execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim())
say('# tree ' + git(['rev-parse', 'HEAD']).trim() + '   repo ' + REPO)
say('')

// ---------------------------------------------------------------- shared cured reader
// The cure: every read is counted, and the block prints population === read + dropped. A caller
// cannot report `withNul: 0` without also reporting how many files the figure is based on.
const readAllCounted = (paths, label) => {
  let read = 0, dropped = 0, withNul = 0
  const droppedNames = [], nulNames = []
  for (const p of paths) {
    let b
    try { b = git(['show', `HEAD:${p}`], 'buffer') } catch { dropped++; droppedNames.push(p); continue }
    read++
    if (b.includes(0)) { withNul++; nulNames.push(p) }
  }
  say(`   [${label}] population handed in: ${paths.length}`)
  say(`   [${label}] read: ${read}   dropped (counted, and named below): ${dropped}   population === read + dropped: ${paths.length === read + dropped}`)
  say(`   [${label}] carrying a NUL byte: ${withNul}   (of ${read} actually read, NOT of ${paths.length} handed in)`)
  for (const n of droppedNames) say(`      DROPPED: ${n}`)
  for (const n of nulNames) say(`      NUL: ${n}`)
  return { read, dropped, withNul, droppedNames, nulNames }
}

// ---------------------------------------------------------------- P1 — known positive for the counter
say('## P1 — known positive: does the cured counter actually count?')
const quotedLines = git(['ls-files']).split('\n').filter((l) => l.startsWith('"'))
const zAll = git(['ls-files', '-z']).split('\0').filter(Boolean)
const nonAscii = zAll.filter((p) => /[^\x20-\x7e]/.test(p))
say(`   tracked paths git ls-files emits QUOTED: ${quotedLines.length}`)
say(`   tracked paths carrying a non-ASCII byte, via -z: ${nonAscii.length}   (same set: ${quotedLines.length === nonAscii.length})`)
say('')
say('   P1a — BROKEN route: the quoted spellings, which is what my :78 loop consumed')
const p1a = readAllCounted(quotedLines, 'P1a')
say('')
say('   P1b — FIXED route: the same files by their real (-z) names')
const p1b = readAllCounted(nonAscii, 'P1b')
say('')
say(`   P1a verdict: dropped === population (${p1a.dropped} === ${quotedLines.length}) and withNul === 0 (${p1a.withNul}) -> counter is LIVE: ${p1a.dropped === quotedLines.length && p1a.dropped > 0}`)
say(`   P1b verdict: dropped === 0 (${p1b.dropped}) and withNul === population (${p1b.withNul} === ${nonAscii.length}): ${p1b.dropped === 0 && p1b.withNul === nonAscii.length}`)
say(`   >>> the uncured shape would have printed "carrying a NUL byte: 0" for P1a with no other line.`)
say('')

// ---------------------------------------------------------------- P2 — the cured reach figure
say('## P2 — cured reach figure over the real population (round308 extension set, -z route)')
const EXT_308 = /\.(mts|ts|tsx|mjs|js|json)$/
const tracked308ext = zAll.filter((p) => EXT_308.test(p))
const p2 = readAllCounted(tracked308ext, 'P2')
say(`   LABEL, corrected per his §3: these are TRACKED files matching round308's EXTENSION SET.`)
say(`   They are NOT round308's walk — see P3 for the walk's own count.`)
say('')

// ---------------------------------------------------------------- P3 — round308's actual walk
say("## P3 — round308's own walk, transcribed from its source")
const TRANSCRIPT_308 = [
  "const SKIP = new Set(['node_modules', '.git', '.testdata', 'dist', 'build', 'docs']);",
  'const walk = (dir) => { for (const e of readdirSync(dir, { withFileTypes: true })) {',
  '  if (SKIP.has(e.name)) continue; const p = join(dir, e.name);',
  '  if (e.isDirectory()) walk(p);',
  '  else if (/\\.(mts|ts|tsx|mjs|js|json)$/.test(e.name) && !(excludeSelf && p === SELF)) out.push(p); } }',
  'walk(REPO)',
]
for (const l of TRANSCRIPT_308) say(`   | ${l}`)
const SKIP_308 = new Set(['node_modules', '.git', '.testdata', 'dist', 'build', 'docs'])
const walk308 = () => {
  const acc = []
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (SKIP_308.has(e.name)) continue
      const p = join(dir, e.name)
      if (e.isDirectory()) walk(p)
      else if (EXT_308.test(e.name)) acc.push(p)
    }
  }
  walk(REPO)
  return acc.sort()
}
const walkAbs = walk308()
const walkRel = walkAbs.map((p) => p.slice(REPO.length + 1))
const trackedSet = new Set(zAll)
const inWalkUntracked = walkRel.filter((p) => !trackedSet.has(p))
const walkSet = new Set(walkRel)
const trackedNotInWalk = tracked308ext.filter((p) => !walkSet.has(p))
say(`   in round308's walk (incl. self; it excludes 1 file as its own): ${walkRel.length}`)
say(`   in the walk but NOT tracked: ${inWalkUntracked.length}`)
for (const p of inWalkUntracked.slice(0, 20)) say(`      UNTRACKED-IN-WALK: ${p}`)
say(`   tracked (round308 ext set) but NOT in the walk: ${trackedNotInWalk.length}`)
say(`   ${walkRel.length - inWalkUntracked.length} + ${trackedNotInWalk.length} = ${walkRel.length - inWalkUntracked.length + trackedNotInWalk.length}   vs tracked population ${tracked308ext.length}`)
say(`   walk is a strict SUBSET of the tracked population: ${inWalkUntracked.length === 0 && trackedNotInWalk.length > 0}`)
say('')

// ---------------------------------------------------------------- P4 — round276 arm D, driven off its own code
say("## P4 — probe-round276 arm D, transcribed from its source at HEAD")
const TRANSCRIPT_276 = [
  "tracked = execFileSync('git', ['ls-files', '-z'], …).toString('utf8').split('\\0').filter(Boolean);",
  "const CENSUSABLE = /\\.(mts|ts|mjs|js|tsx|json|md|css|html|sh|yml|yaml)$/;",
  'const source = tracked.filter((f) => CENSUSABLE.test(f));',
  'for (const f of source) { let b; try { b = fs.readFileSync(f); } catch { continue; }',
  '  let n = 0; for (let i = 0; i < b.length; i++) if (b[i] === 0) n++; if (n) offenders.push(`${f} (${n} NUL)`); }',
  "check('D1', …, source.length > 500, `${source.length} censusable of ${tracked.length} tracked files`);",
  "check('D2', 'no censusable source file contains a raw NUL byte', offenders.length === 0, …);",
]
for (const l of TRANSCRIPT_276) say(`   | ${l}`)
const CENSUSABLE = /\.(mts|ts|mjs|js|tsx|json|md|css|html|sh|yml|yaml)$/
const source276 = zAll.filter((f) => CENSUSABLE.test(f))
const offenders = []
let read276 = 0, dropped276 = 0
for (const f of source276) {
  let b
  try { b = readFileSync(join(REPO, f)) } catch { dropped276++; continue }
  read276++
  let n = 0
  for (let i = 0; i < b.length; i++) if (b[i] === 0) n++
  if (n) offenders.push(`${f} (${n} NUL)`)
}
say(`   D1 population (source.length, the PRE-LOOP array): ${source276.length} censusable of ${zAll.length} tracked`)
say(`   files actually read: ${read276}   dropped by the catch at :586 (counted HERE, not by the probe): ${dropped276}`)
say(`   D1 verdict as the probe would print it: ${source276.length > 500 ? 'PASS' : 'FAIL'}`)
say(`   D2 offenders: ${offenders.length}`)
for (const o of offenders) say(`      ${o}`)
say(`   D2 verdict as the probe would print it: ${offenders.length === 0 ? 'PASS' : 'FAIL'}`)
say(`   D1 cannot see a drop at :586 — it reports source.length, the pre-loop array, as its evidence.`)
say(`   On this tree that catch is inert: ${dropped276} dropped of ${read276} read.`)
say('')

// ---------------------------------------------------------------- P5 — how many probes carry this red?
say('## P5 — census: probes whose NUL-freedom assertion runs over a .md-inclusive population')
const probes = readdirSync(join(REPO, 'scripts')).filter((f) => /\.(mts|ts|mjs|js)$/.test(f)).sort()
const EXTLIST = /\/\\\.\(([a-z0-9|]+)\)\$\//g
const NULMENTION = /NUL|\\0|includes\(0\)|=== 0x00|charCodeAt\([^)]*\) === 0|\[i\] === 0/
const bothRows = [], mdOnly = [], nulOnly = []
for (const f of probes) {
  const src = readFileSync(join(REPO, 'scripts', f), 'utf8')
  const lists = [...src.matchAll(EXTLIST)].map((m) => m[1])
  const mdList = lists.filter((l) => l.split('|').includes('md'))
  const nul = NULMENTION.test(src)
  if (mdList.length && nul) bothRows.push({ f, lists: mdList })
  else if (mdList.length) mdOnly.push(f)
  else if (nul) nulOnly.push(f)
}
say(`   probe files in scripts/: ${probes.length}`)
say(`   carrying BOTH an .md-inclusive extension list AND a raw-NUL test: ${bothRows.length}`)
for (const r of bothRows) say(`      ${r.f}   ext-list(s): ${r.lists.join(' ; ')}`)
say(`   .md-inclusive extension list but NO raw-NUL test: ${mdOnly.length}`)
for (const f of mdOnly) say(`      md-only: ${f}`)
say(`   raw-NUL test but NO .md-inclusive extension list: ${nulOnly.length}`)
for (const f of nulOnly) say(`      nul-only: ${f}`)
const kp = bothRows.some((r) => r.f.startsWith('probe-round276-'))
say(`   KNOWN POSITIVE — round276 found by this key: ${kp}   (if false, the key is BROKEN, not green)`)
say('')

say('# unit-629 arm complete')
writeFileSync(join(REPO, 'docs/research/unit-629countedreach-2026-12-15/captures/arm-countedreach.txt'), out.join('\n') + '\n')
