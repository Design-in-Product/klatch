#!/usr/bin/env node
// unit-688 arm C — can a pin be resolved with NO human parse? Run both spellings through one
// resolver and report, per site, whether the three fields a resolver needs (sha, path, N) are all
// present IN THE TOKEN, and what line the resolution lands on.
//
// Answers P3 (terse resolves, 100%) and supplies the comparison the spelling call needs.
//
// THE RESOLVER, one function for both spellings:  git show <sha>:<path>  → split → line N.
// Nothing is piped through grep (unit-686 §5.3).
//
// KEY T (terse), as registered:  /\b([0-9a-f]{7,40}):([^\s`:]+):(\d+)/g
// KEY P (prose), as registered:  /cited as [`]?:(\d+)[`]? at [`]?([0-9a-f]{7,40})[`]?/gi
//
// THE ASYMMETRY THIS ARM EXISTS TO MEASURE, declared before the figures: KEY T's token carries all
// three fields. KEY P's token carries TWO (N and the commit) — the PATH has to come from the
// surrounding prose. So for every prose site this arm also reports whether a path is recoverable
// from the same line, which is the condition under which the prose form is machine-resolvable at
// all. That is a property of the SPELLING, not of the seats who wrote it.
//
// SCOPE / PLANTS / SELF-EXCLUSION: identical to arm B. 0 plants.

import { readFileSync, readdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join, relative } from 'node:path'

const ROOT = process.cwd()
const DOCS = join(ROOT, 'docs')
const SELF_DIR = 'docs/research/unit-688whichpinspellingisresolvablewithoutahuman-2026-12-25'
const KEY_T = /\b([0-9a-f]{7,40}):([^\s`:]+):(\d+)/g
const KEY_P = /cited as [`]?:(\d+)[`]? at [`]?([0-9a-f]{7,40})[`]?/gi
// a path mentioned anywhere on the line, for KEY P's missing third field
const PATHISH = /([A-Za-z0-9._/-]+\.(?:md|mjs|mts|ts|tsx|js|json))/g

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

function resolve(sha, path, n) {
  let blob
  try {
    blob = execFileSync('git', ['show', `${sha}:${path}`], {
      cwd: ROOT,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
    })
  } catch {
    return { ok: false, why: 'git show failed (sha or path not in that tree)', text: '' }
  }
  const lines = blob.split('\n')
  if (n < 1 || n > lines.length) {
    return { ok: false, why: `line ${n} past end of a ${lines.length}-line blob`, text: '' }
  }
  return { ok: true, why: '', text: lines[n - 1].trim().slice(0, 110) }
}

const files = walk(DOCS).sort()

const terse = []
const prose = []
for (const f of files) {
  const rel = relative(ROOT, f)
  const lines = readFileSync(f, 'utf8').split('\n')
  lines.forEach((line, i) => {
    for (const m of line.matchAll(KEY_T)) {
      terse.push({ file: rel, citingLine: i + 1, token: m[0], sha: m[1], path: m[2], n: Number(m[3]) })
    }
    for (const m of line.matchAll(KEY_P)) {
      const others = [...line.matchAll(PATHISH)].map((p) => p[1])
      prose.push({
        file: rel,
        citingLine: i + 1,
        token: m[0],
        n: Number(m[1]),
        sha: m[2],
        pathsOnLine: [...new Set(others)],
      })
    }
  })
}

console.log('unit-688 arm C — mechanical resolution of both pin spellings')
console.log(`  files read: ${files.length}   PLANTS: 0`)
console.log('')

console.log(`== KEY T (terse, all three fields in the token): ${terse.length} site(s)`)
let tOk = 0
for (const s of terse) {
  const r = resolve(s.sha, s.path, s.n)
  if (r.ok) tOk++
  console.log(`  ${s.file}:${s.citingLine}  ${s.token}`)
  console.log(`      fields in token: sha+path+N = 3 of 3   → resolver runs with NO human parse`)
  console.log(`      ${r.ok ? 'RESOLVED' : 'FAILED  '}  ${r.ok ? `line ${s.n}: ${r.text}` : r.why}`)
}
console.log('')
console.log(`  P3 — terse sites that resolve: ${tOk}/${terse.length}  (registered: 100%)  → ${terse.length === 0 ? 'UNINSTANTIATED' : tOk === terse.length ? 'CONFIRMED' : 'REFUTED'}`)
console.log('')

console.log(`== KEY P (prose, the form the rule file currently carries): ${prose.length} site(s)`)
let pRunnable = 0
let pOk = 0
for (const s of prose) {
  const candidates = s.pathsOnLine
  const runnable = candidates.length === 1
  if (runnable) pRunnable++
  console.log(`  ${s.file}:${s.citingLine}  ${s.token}`)
  console.log(`      fields in token: N+sha = 2 of 3   path candidates on the same line: ${candidates.length}${candidates.length ? ` (${candidates.join(', ')})` : ''}`)
  if (!runnable) {
    console.log(`      NOT MACHINE-RESOLVABLE from the token: ${candidates.length === 0 ? 'no path on the line at all' : 'the line is ambiguous between ' + candidates.length + ' paths'}`)
    continue
  }
  const r = resolve(s.sha, candidates[0], s.n)
  if (r.ok) pOk++
  console.log(`      ${r.ok ? 'RESOLVED' : 'FAILED  '}  ${r.ok ? `line ${s.n}: ${r.text}` : r.why}`)
}
console.log('')
console.log(`  prose sites whose path is unambiguous on the line: ${pRunnable}/${prose.length}`)
console.log(`  prose sites that then resolve: ${pOk}/${prose.length}`)
console.log('')
console.log('  NOT CHECKED, and it is a human judgement, not a figure: whether the resolved line IS the')
console.log('  construct the citing sentence names. This arm grades MACHINE RESOLVABILITY only.')
