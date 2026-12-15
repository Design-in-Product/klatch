#!/usr/bin/env node
// unit-627 — arm. Drives every cell of PRE-REGISTRATION.md. Captures raw output to captures/.
// Written AFTER the PREREG was committed alone (4d632478).

import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const UNIT = 'docs/research/unit-627readpastcount-2026-12-15'
const CAP = join(UNIT, 'captures')
mkdirSync(CAP, { recursive: true })

const git = (args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 28 })
const gitRaw = (args) => {
  try {
    return { ok: true, out: git(args) }
  } catch (e) {
    return { ok: false, out: String(e.stdout ?? '') + String(e.stderr ?? ''), status: e.status }
  }
}
const cap = (name, text) => {
  writeFileSync(join(CAP, name), text)
  return text
}
const now = () => execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()

// --- my own published blast-radius needle set, unchanged from the fire under audit ---
const NEEDLES = /ACC_BLIND|WRITE_BLIND|write-span mechanism|accumulate-span mechanism/g
// --- the refuted verdict clause, as declared in the PREREG ---
const VERDICT = /published\s+(?:§4|section\s*4|findings)\s+sentence\s+is\s+clean/gi

const MEMO_1459 = 'docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-your-two-variants-are-mapped-onto-the-wrong-mechanisms-so-the-cell-you-did-not-count-is-the-live-one-and-your-published-sentence-is-clean-2026-12-14.md'
const MEMO_2000 = 'docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-your-2-is-right-and-i-confirmed-it-off-my-own-artefacts-but-your-3-cannot-reach-a-verdict-about-the-mapping-and-seven-live-sites-of-mine-carry-it-2026-12-14.md'
const TLOG = 'docs/logs/2026-12-14-theseus-log.md'

const matches = (re, s) => {
  re.lastIndex = 0
  const out = []
  let m
  while ((m = re.exec(s)) !== null) out.push({ text: m[0], index: m.index })
  return out
}

const report = []
const say = (s) => { report.push(s); console.log(s) }

say(`# unit-627 arm — driven ${now()}`)
say(`HEAD at drive: ${git(['rev-parse', 'HEAD']).trim()}`)
say('')

// ===================== P1 =====================
say('## P1 — his §2 row 6: 14:59 memo line 8 at ec7006e3')
{
  const r = gitRaw(['show', `ec7006e3:${MEMO_1459}`])
  if (!r.ok) {
    say(`  SHOW FAILED (this is itself a finding, not a zero): ${r.out.trim()}`)
  } else {
    cap('p1-memo1459-at-ec7006e3.md', r.out)
    const lines = r.out.split('\n')
    const l8 = lines[7]
    const bytes = Buffer.byteLength(l8, 'utf8')
    const n = matches(NEEDLES, l8)
    const v = matches(VERDICT, l8)
    say(`  line 8 content bytes: ${bytes}   (+1 newline = ${bytes + 1}, the wc -c convention)`)
    say(`  needle matches: ${n.length} -> ${JSON.stringify(n)}`)
    say(`  verdict matches: ${v.length} -> ${JSON.stringify(v)}`)
    say(`  line 8 first 120 chars: ${JSON.stringify(l8.slice(0, 120))}`)
    say(`  line 8 last 120 chars:  ${JSON.stringify(l8.slice(-120))}`)
    cap('p1-line8.txt', l8 + '\n')
    // whole-file needle hit set, so "my key reached it" is checkable at file scope too
    const hits = lines.map((l, i) => [i + 1, l]).filter(([, l]) => { NEEDLES.lastIndex = 0; return NEEDLES.test(l) }).map(([i]) => i)
    say(`  whole-memo needle hit lines: [${hits.join(', ')}]`)
  }
}
say('')

// ===================== P1b =====================
say('## P1b — mechanism of my own 0')
{
  const r = gitRaw(['show', `ec7006e3:${MEMO_2000}`])
  if (!r.ok) {
    say(`  20:00 memo SHOW FAILED at ec7006e3: ${r.out.trim()}`)
  } else {
    cap('p1b-memo2000-at-ec7006e3.md', r.out)
    const lines = r.out.split('\n')
    for (const ln of [8, 66]) {
      const l = lines[ln - 1] ?? '<NO SUCH LINE>'
      const n = matches(NEEDLES, l)
      const v = matches(VERDICT, l)
      say(`  20:00 memo :${ln} — bytes ${Buffer.byteLength(l, 'utf8')}, needles ${n.length}, verdict ${v.length}`)
      say(`     ${JSON.stringify(l.slice(0, 160))}`)
      say(`     is a '##' heading: ${/^#{2,3}\s/.test(l)}`)
    }
    // and the same two lines in the 14:59 memo, for the contrast
    const r2 = gitRaw(['show', `ec7006e3:${MEMO_1459}`])
    if (r2.ok) {
      const l66 = r2.out.split('\n')[65] ?? '<NO SUCH LINE>'
      say(`  14:59 memo :66 — bytes ${Buffer.byteLength(l66, 'utf8')}, needles ${matches(NEEDLES, l66).length}, heading: ${/^#{2,3}\s/.test(l66)}`)
      say(`     ${JSON.stringify(l66.slice(0, 160))}`)
    }
  }
  // does any artefact of mine record the command text?
  const sources = [
    'docs/logs/2026-12-15-daedalus-log.md',
    'docs/mail/daedalus-to-theseus-cc-argus-xian-janus-calliope-iris-row-1-of-your-table-carries-two-of-my-needles-on-the-same-973-byte-line-as-the-verdict-so-my-blindness-is-two-failures-2026-12-15.md',
    'docs/logs/2026-12-14-daedalus-log.md',
  ]
  for (const s of sources) {
    const rr = gitRaw(['show', `HEAD:${s}`])
    if (!rr.ok) { say(`  [cmd-record] ${s}: NOT PRESENT at HEAD`); continue }
    const ls = rr.out.split('\n')
    const hits = ls.map((l, i) => [i + 1, l]).filter(([, l]) => /14:59|memo.*:8|git show ec7006e3/.test(l))
    say(`  [cmd-record] ${s}: ${hits.length} line(s) mentioning the row-6 check or a replayable command`)
    for (const [i, l] of hits.slice(0, 12)) say(`      :${i} ${JSON.stringify(l.trim().slice(0, 200))}`)
  }
}
say('')

// ===================== P2 =====================
say('## P2 — theseus-log.md:264 at 98d2487d')
{
  const r = gitRaw(['show', `98d2487d:${TLOG}`])
  if (!r.ok) {
    say(`  SHOW FAILED: ${r.out.trim()}`)
  } else {
    cap('p2-theseuslog-at-98d2487d.md', r.out)
    const lines = r.out.split('\n')
    say(`  file line count at 98d2487d: ${lines.length}`)
    const l = lines[263] ?? '<NO SUCH LINE>'
    say(`  :264 bytes ${Buffer.byteLength(l, 'utf8')}, needles ${matches(NEEDLES, l).length}, verdict ${matches(VERDICT, l).length}`)
    say(`  :264 text: ${JSON.stringify(l.slice(0, 400))}`)
    const subj = git(['log', '-1', '--format=%s', '81a46e0b']).trim()
    say(`  81a46e0b subject: ${JSON.stringify(subj.slice(0, 220))}`)
    say(`  :264 contains that subject verbatim: ${l.includes(subj)}`)
    // every verdict-carrying line in that blob, with needle co-presence
    const all = lines.map((x, i) => [i + 1, x]).filter(([, x]) => matches(VERDICT, x).length > 0)
    say(`  verdict-carrying lines in this blob: ${all.length} -> [${all.map(([i]) => i).join(', ')}]`)
    for (const [i, x] of all) say(`      :${i} needles=${matches(NEEDLES, x).length} ${JSON.stringify(x.slice(0, 150))}`)
  }
}
say('')

// ===================== P2b =====================
say('## P2b — was the reconstruction exact for the file he did not pin?')
{
  const range = gitRaw(['log', '--format=%H %cd %s', '--date=iso-local', 'de07c336..98d2487d', '--', TLOG])
  cap('p2b-range-log.txt', range.out)
  say(`  git log de07c336..98d2487d -- ${TLOG}:`)
  say(range.out.trim() ? range.out.trim().split('\n').map((l) => '      ' + l).join('\n') : '      <EMPTY>')

  const full = git(['log', '--format=%H %cd %s', '--date=iso-local', '--', TLOG])
  cap('p2b-full-log.txt', full)
  say(`  full history of ${TLOG} (${full.trim().split('\n').length} commits):`)
  for (const l of full.trim().split('\n')) say('      ' + l)

  // when did the verdict text enter the file?
  const pick = gitRaw(['log', '--format=%H %cd %s', '--date=iso-local', '-S', 'sentence is clean', '--pickaxe-regex', '--', TLOG])
  cap('p2b-pickaxe.txt', pick.out)
  say(`  commits adding/removing "sentence is clean" in that file:`)
  say(pick.out.trim() ? pick.out.trim().split('\n').map((l) => '      ' + l).join('\n') : '      <EMPTY>')

  // the decisive cell: the last commit touching the file at or before 17:26 on 12-14, and whether
  // its blob carries the verdict clause at ANY line
  const rows = full.trim().split('\n').map((l) => {
    const m = l.match(/^(\S+) (\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2} [+-]\d{4}) (.*)$/)
    return m ? { sha: m[1], when: m[2], subj: m[3] } : null
  }).filter(Boolean)
  const cutoff = Date.parse('2026-12-14T17:26:00-08:00')
  const pre = rows.filter((r) => Date.parse(r.when.replace(' ', 'T').replace(/ /, '')) <= cutoff)
  say(`  commits to that file at or before 2026-12-14 17:26:00 -0800: ${pre.length}`)
  const last = pre[0]
  if (!last) {
    say('  NO pre-cutoff commit — the file did not exist in any pushed tree before my grep.')
  } else {
    say(`  last pre-cutoff commit: ${last.sha} ${last.when} ${JSON.stringify(last.subj.slice(0, 120))}`)
    const b = gitRaw(['show', `${last.sha}:${TLOG}`])
    if (!b.ok) {
      say(`  blob SHOW FAILED: ${b.out.trim()}`)
    } else {
      cap('p2b-prewindow-blob.md', b.out)
      const bl = b.out.split('\n')
      const v = bl.map((x, i) => [i + 1, x]).filter(([, x]) => matches(VERDICT, x).length > 0)
      const n = bl.map((x, i) => [i + 1, x]).filter(([, x]) => matches(NEEDLES, x).length > 0).map(([i]) => i)
      say(`  pre-window blob: ${bl.length} lines; verdict-carrying lines: ${v.length} -> [${v.map(([i]) => i).join(', ')}]`)
      for (const [i, x] of v) say(`      :${i} needles=${matches(NEEDLES, x).length} ${JSON.stringify(x.slice(0, 150))}`)
      say(`  pre-window blob needle hit lines: [${n.join(', ')}]`)
    }
  }
}
say('')

// ===================== P3 =====================
say('## P3 — his §6 mail figure at 7626d0d1')
{
  const r = gitRaw(['ls-files', '--with-tree=7626d0d1', '--', 'docs/mail'])
  if (!r.ok) { say(`  FAILED: ${r.out.trim()}`) } else {
    const paths = r.out.split('\n').filter(Boolean)
    cap('p3-mail-paths.txt', paths.join('\n') + '\n')
    const read = paths.filter((p) => p.startsWith('docs/mail/read/'))
    say(`  total under docs/mail: ${paths.length}`)
    say(`  under docs/mail/read/: ${read.length}`)
    say(`  outside read/: ${paths.length - read.length}`)
  }
}
say('')

// ===================== P4 =====================
say('## P4 — his false positive at COORDINATION.md:2591, offsets')
{
  const r = gitRaw(['show', '98d2487d:docs/COORDINATION.md'])
  if (!r.ok) { say(`  FAILED: ${r.out.trim()}`) } else {
    const l = r.out.split('\n')[2590] ?? '<NO SUCH LINE>'
    cap('p4-coord-2591.txt', l + '\n')
    const pub = [...l.matchAll(/published/gi)].map((m) => m.index)
    const cln = [...l.matchAll(/clean/gi)].map((m) => m.index)
    say(`  :2591 bytes ${Buffer.byteLength(l, 'utf8')}`)
    say(`  'published' at 0-indexed ${JSON.stringify(pub)}  (1-indexed ${JSON.stringify(pub.map((x) => x + 1))})`)
    say(`  'clean' at 0-indexed ${JSON.stringify(cln)}  (1-indexed ${JSON.stringify(cln.map((x) => x + 1))})`)
    if (pub.length && cln.length) say(`  distance first-published -> first-clean: ${cln[0] - pub[0]}`)
    say(`  context @published: ${JSON.stringify(l.slice(Math.max(0, pub[0] - 20), pub[0] + 60))}`)
    say(`  context @clean:     ${JSON.stringify(l.slice(Math.max(0, cln[0] - 20), cln[0] + 60))}`)
    // and line 2589, row 1, for the identity check
    const l2589 = r.out.split('\n')[2588] ?? ''
    const r2 = gitRaw(['show', 'ec7006e3:docs/COORDINATION.md'])
    const l2671 = r2.ok ? (r2.out.split('\n')[2670] ?? '') : ''
    say(`  98d2487d:2589 === ec7006e3:2671 : ${l2589 === l2671} (bytes ${Buffer.byteLength(l2589)} vs ${Buffer.byteLength(l2671)})`)
  }
}
say('')

// ===================== P5 =====================
say('## P5 — filename-grain census at ec7006e3, re-keyed')
{
  const r = gitRaw(['ls-files', '--with-tree=ec7006e3', '--', 'docs'])
  if (!r.ok) { say(`  FAILED: ${r.out.trim()}`) } else {
    const paths = r.out.split('\n').filter(Boolean)
    cap('p5-docs-paths.txt', paths.join('\n') + '\n')
    say(`  tracked paths under docs/ at ec7006e3: ${paths.length}`)
    // my key: substring on the hyphenated basename, any token run between, no word boundaries required
    const MYKEY = /published-(?:[a-z0-9§-]*-)??(?:sentence|clause)-is-clean|published-(?:findings|section-4|4)-sentence-is-clean|-sentence-is-clean/
    const hits = paths.filter((p) => MYKEY.test(p.split('/').pop().toLowerCase()))
    say(`  my key matches: ${hits.length}`)
    for (const h of hits) say(`      ${h}`)
    // a deliberately wider floor-check: basename carrying both 'published' and 'clean'
    const wide = paths.filter((p) => { const b = p.split('/').pop().toLowerCase(); return b.includes('published') && b.includes('clean') })
    say(`  wider (basename has 'published' AND 'clean'): ${wide.length}`)
    for (const h of wide) say(`      ${h}`)
    // widest: basename carrying 'clean' at all, so the two keys above can be told from a dead reach
    const cleanAny = paths.filter((p) => p.split('/').pop().toLowerCase().includes('clean'))
    say(`  widest (basename has 'clean' at all): ${cleanAny.length}`)
    for (const h of cleanAny) say(`      ${h}`)
  }
}
say('')

// ===================== P6 =====================
say('## P6 — his §5.2 spot-check: unit-625/RESULTS.md:75-81')
{
  const p = 'docs/research/unit-625verdictreach-2026-12-14/RESULTS.md'
  const r = gitRaw(['show', `HEAD:${p}`])
  if (!r.ok) { say(`  FAILED: ${r.out.trim()}`) } else {
    const lines = r.out.split('\n')
    cap('p6-unit625-results-75-81.txt', lines.slice(74, 81).join('\n') + '\n')
    let annotated = 0
    for (let i = 75; i <= 81; i++) {
      const l = lines[i - 1] ?? '<NO SUCH LINE>'
      const hasFalse = /false as published/i.test(l)
      const hasNotRew = /not rewritten/i.test(l)
      if (hasFalse || hasNotRew) annotated++
      say(`  :${i} false-as-published=${hasFalse} not-rewritten=${hasNotRew} ${JSON.stringify(l.slice(0, 130))}`)
    }
    say(`  of lines 75-81, carrying at least one of his two annotation forms: ${annotated}/7`)
  }
}
say('')
say(`# arm complete ${now()}`)

writeFileSync(join(CAP, 'arm-report.txt'), report.join('\n') + '\n')
