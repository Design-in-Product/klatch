#!/usr/bin/env node
// unit-627 — posthoc. Three things the arm left open plus two checks of MY OWN instrument.
// Nothing here is a registered prediction; every figure is labelled posthoc in RESULTS.md.

import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const CAP = 'docs/research/unit-627readpastcount-2026-12-15/captures'
const git = (a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 })
const tryGit = (a) => { try { return { ok: true, out: git(a) } } catch (e) { return { ok: false, out: String(e.stdout ?? '') + String(e.stderr ?? '') } } }
const out = []
const say = (s) => { out.push(s); console.log(s) }

const NEEDLES = /ACC_BLIND|WRITE_BLIND|write-span mechanism|accumulate-span mechanism/
const VERDICT = /published\s+(?:§4|section\s*4|findings)?\s*sentence\s+is\s+clean/i
const VERDICT_WIDE = /published[^.]{0,80}\bis clean\b|\bis clean\b[^.]{0,80}published/i

const MEMO_1459 = 'docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-your-two-variants-are-mapped-onto-the-wrong-mechanisms-so-the-cell-you-did-not-count-is-the-live-one-and-your-published-sentence-is-clean-2026-12-14.md'
const MEMO_2000 = 'docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-your-2-is-right-and-i-confirmed-it-off-my-own-artefacts-but-your-3-cannot-reach-a-verdict-about-the-mapping-and-seven-live-sites-of-mine-carry-it-2026-12-14.md'

say('# unit-627 posthoc — ' + execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim())
say('')

// --- A. MY instrument: --with-tree unions the index with the tree, so it over-reports ---
say('## A — my own P3/P5 instrument: `git ls-files --with-tree` vs `git ls-tree -r`')
for (const [rev, dir] of [['7626d0d1', 'docs/mail'], ['ec7006e3', 'docs']]) {
  const a = git(['ls-files', `--with-tree=${rev}`, '--', dir]).split('\n').filter(Boolean)
  const b = git(['ls-tree', '-r', '--name-only', rev, '--', dir]).split('\n').filter(Boolean)
  const extra = a.filter((p) => !b.includes(p))
  say(`  ${rev}:${dir}  ls-files --with-tree = ${a.length}   ls-tree -r = ${b.length}   union-only = ${extra.length}`)
  for (const e of extra) say(`      ONLY IN INDEX, NOT IN THE REV: ${e}`)
  if (dir === 'docs/mail') {
    const read = b.filter((p) => p.startsWith('docs/mail/read/'))
    say(`      snapshot split: ${b.length} total, ${read.length} under read/, ${b.length - read.length} outside`)
  }
}
say('')

// --- B. P1b: what the two candidate memo files actually say at :8 and :66 ---
say('## B — P1b evidence: the two memos at :8 and :66')
for (const [label, path, rev] of [
  ['14:59 memo @ec7006e3', MEMO_1459, 'ec7006e3'],
  ['14:59 memo @HEAD', MEMO_1459, 'HEAD'],
  ['20:00 memo @HEAD', MEMO_2000, 'HEAD'],
  ['20:00 memo @ec7006e3', MEMO_2000, 'ec7006e3'],
]) {
  const r = tryGit(['show', `${rev}:${path}`])
  if (!r.ok) { say(`  ${label}: SHOW FAILED -> ${r.out.trim().split('\n')[0]}`); continue }
  const L = r.out.split('\n')
  for (const n of [8, 66]) {
    const l = L[n - 1] ?? '<NO SUCH LINE>'
    say(`  ${label} :${n} — bytes ${Buffer.byteLength(l)}, needle=${NEEDLES.test(l)}, verdict=${VERDICT.test(l)}, heading=${/^#{2,3}\s/.test(l)}`)
    say(`      ${JSON.stringify(l.slice(0, 150))}`)
  }
}
say('')

// --- C. his §4 floor inside the one path: how many verdict lines does that memo carry? ---
say('## C — verdict-carrying lines inside the 14:59 memo (his floor of :8, :66, :71)')
{
  const L = git(['show', `ec7006e3:${MEMO_1459}`]).split('\n')
  const strict = L.map((l, i) => [i + 1, l]).filter(([, l]) => VERDICT.test(l))
  const wide = L.map((l, i) => [i + 1, l]).filter(([, l]) => VERDICT_WIDE.test(l))
  say(`  file lines: ${L.length}`)
  say(`  strict verdict key: ${strict.length} -> [${strict.map(([i]) => i).join(', ')}]`)
  for (const [i, l] of strict) say(`      :${i} needle=${NEEDLES.test(l)} ${JSON.stringify(l.slice(0, 160))}`)
  say(`  wider key (published .. is clean, either order, <=80 chars): ${wide.length} -> [${wide.map(([i]) => i).join(', ')}]`)
  for (const [i, l] of wide) if (!strict.some(([j]) => j === i)) say(`      EXTRA :${i} needle=${NEEDLES.test(l)} ${JSON.stringify(l.slice(0, 180))}`)
}
say('')

// --- D. was the pre-window blob actually in a tree my grep could see? ---
say('## D — ancestry: was ae754d9a in the tree my 17:24 grep read?')
for (const [a, b] of [['ae754d9a', '98d2487d'], ['ae754d9a', 'de07c336'], ['de07c336', '98d2487d']]) {
  const r = tryGit(['merge-base', '--is-ancestor', a, b])
  say(`  is-ancestor ${a} ${b}: ${r.ok ? 'YES (rc 0)' : 'NO'}`)
}
{
  const r = tryGit(['log', '--format=%H %cd %s', '--date=iso-local', 'ae754d9a..98d2487d', '--', 'docs/logs/2026-12-14-theseus-log.md'])
  say(`  commits to the log file in ae754d9a..98d2487d: ${r.out.trim() ? r.out.trim().split('\n').length : 0}`)
}
say('')

// --- E. scope: is his filename count of 1 bounded by docs/ ? ---
say('## E — filename-grain key over the WHOLE tracked tree at ec7006e3, not just docs/')
{
  const all = git(['ls-tree', '-r', '--name-only', 'ec7006e3']).split('\n').filter(Boolean)
  const MYKEY = /-sentence-is-clean|published-[a-z0-9§-]*-is-clean/
  const hits = all.filter((p) => MYKEY.test(p.split('/').pop().toLowerCase()))
  const outsideDocs = hits.filter((p) => !p.startsWith('docs/'))
  say(`  tracked paths in the whole tree at ec7006e3: ${all.length}`)
  say(`  tracked paths under docs/ at ec7006e3 (ls-tree snapshot): ${all.filter((p) => p.startsWith('docs/')).length}`)
  say(`  my filename key, whole tree: ${hits.length}; outside docs/: ${outsideDocs.length}`)
  for (const h of hits) say(`      ${h}`)
}
say('')
say('# posthoc complete')
writeFileSync(`${CAP}/posthoc-report.txt`, out.join('\n') + '\n')
