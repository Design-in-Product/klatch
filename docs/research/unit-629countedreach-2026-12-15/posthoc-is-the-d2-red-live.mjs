#!/usr/bin/env node
// unit-629 — posthoc 3. The routed question is {widen CENSUSABLE, promote and accept a known red,
// leave it}. None of the three can be chosen without knowing whether D2's red is a LABEL gap (a
// prose document wandering into a claim about "source files") or a LIVE hazard (the project's actual
// search instruments really do drop this file's rows).
//
// Arm D's own docblock says why it exists: a raw NUL makes `grep` classify a file as binary, and
// with `-c`/`-n` over several files grep emits NO ROW for it — undercounting, in the one direction a
// census cannot detect about itself. So the test is not "is there a NUL" (measured: yes, 1) but
// "does a multi-file grep over docs/ drop COORDINATION.md's row today".
//
// Instruments tested on the same needle and the same file set:
//   plain `grep -c` (multi-file)   ·  `grep -c -a`  ·  `git grep -c`  ·  readFileSync count
// readFileSync is ground truth: a route NUL cannot fool.

import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const out = []
const say = (s) => { out.push(s); console.log(s) }
const run = (cmd, args) => {
  try {
    return { rc: 0, text: execFileSync(cmd, args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 }) }
  } catch (e) {
    return { rc: e.status ?? -1, text: (e.stdout ?? '') + (e.stderr ? `\n[stderr] ${e.stderr}` : '') }
  }
}

say('# unit-629 posthoc 3 — is round276 D2 a label gap or a live hazard?')
say('# driven ' + execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim())
say('# tree ' + run('git', ['rev-parse', 'HEAD']).text.trim())
say('')

const SUBJECT = 'docs/COORDINATION.md'
// Companions: two other docs/ files any real census of this project would grep alongside it.
const COMPANIONS = ['docs/ROADMAP.md', 'docs/PREMISE.md']
const FILES = [SUBJECT, ...COMPANIONS]
const NEEDLE = 'Daedalus'

say(`subject: ${SUBJECT}   companions: ${COMPANIONS.join(', ')}   needle: ${JSON.stringify(NEEDLE)}`)
const buf = readFileSync(join(REPO, SUBJECT))
let nul = 0
for (let i = 0; i < buf.length; i++) if (buf[i] === 0) nul++
say(`   ${SUBJECT}: ${buf.length} bytes, ${nul} NUL byte(s)`)
say('')

// ground truth, by buffer
const truth = {}
for (const f of FILES) {
  const b = readFileSync(join(REPO, f))
  truth[f] = b.toString('utf8').split('\n').filter((l) => l.includes(NEEDLE)).length
}
say('## ground truth (readFileSync, lines containing the needle)')
for (const f of FILES) say(`   ${String(truth[f]).padStart(5)}  ${f}`)
say('')

const parseCounts = (text) => {
  const m = {}
  for (const line of text.split('\n').filter(Boolean)) {
    const i = line.lastIndexOf(':')
    if (i > 0) m[line.slice(0, i)] = line.slice(i + 1)
  }
  return m
}

const CASES = [
  ['grep -c (multi-file, the shape arm D names)', 'grep', ['-c', NEEDLE, ...FILES]],
  ['grep -c -a (treat binary as text)', 'grep', ['-c', '-a', NEEDLE, ...FILES]],
  ['grep -c -I (skip binary — the opposite flag)', 'grep', ['-c', '-I', NEEDLE, ...FILES]],
  ['git grep -c (git\'s own prefix heuristic)', 'git', ['grep', '-c', NEEDLE, '--', ...FILES]],
]

say('## each instrument, same needle, same file set')
for (const [label, cmd, args] of CASES) {
  const r = run(cmd, args)
  const counts = parseCounts(r.text)
  say(`   ${label}   rc=${r.rc}`)
  for (const f of FILES) {
    const got = counts[f]
    const expect = truth[f]
    const verdict = got === undefined
      ? `NO ROW AT ALL  (ground truth ${expect}) <-- the silent-drop failure arm D pins`
      : Number(got) === expect ? `${got}  matches ground truth` : `${got}  WRONG (ground truth ${expect})`
    say(`      ${f}: ${verdict}`)
  }
  const missing = FILES.filter((f) => counts[f] === undefined)
  say(`      rows emitted: ${Object.keys(counts).length} of ${FILES.length}   files with NO row: ${missing.length}`)
  say('')
}

say('## what this settles')
say('   If plain `grep -c` emits no row for the subject while readFileSync counts hits, then D2 is')
say('   reporting a LIVE instrument hazard on this tree, not a prose document wandering into a claim')
say('   about source files — and narrowing CENSUSABLE to clear the red would be relaxing a gate to')
say('   fit, which removes the warning and leaves the hazard.')
say('')
say('# posthoc 3 complete')
writeFileSync(join(REPO, 'docs/research/unit-629countedreach-2026-12-15/captures/posthoc3-is-the-d2-red-live.txt'), out.join('\n') + '\n')
