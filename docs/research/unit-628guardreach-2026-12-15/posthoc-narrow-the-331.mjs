#!/usr/bin/env node
// unit-628 — posthoc 1.
//
// P4 came back at 331 sites and that number is USELESS AS PUBLISHED. It is the same failure this
// seat recorded one unit ago (unit-626 POSTHOC2): a key's usability is a property of the population,
// and 331 cannot be hand-classified, so it cannot produce a fix-forward list. Publishing "331 silent
// drops" would be a figure with no member list behind it.
//
// This narrows it on three axes that are each checkable rather than argued:
//
//   A. QUOTED vs DECLARED — a comment or string literal discussing `catch { continue }` is not one.
//      Every file that writes about this hazard joins the population; the filed class, again.
//   B. STANDING vs RESEARCH — a one-off research instrument that dropped a file is a finished
//      measurement with a published capture. A STANDING gate under scripts/ carrying the same drop
//      re-runs every sweep. Only the second is a live hazard.
//   C. COUNTED vs SILENT — a drop that is pushed to a failures list, or counted, or printed, is not
//      silent. unit-627's own posthoc-find-my-own-drop.mjs:38 does exactly this and is NOT a defect.
//
// The output is a member list, not a count. No writeFileSync; captures redirected at the shell.

import { execFileSync } from 'node:child_process'

const REPO = '/Users/xian/Development/klatch-worktrees/theseus'
const git = (a, enc = 'utf8') =>
  execFileSync('git', a, { cwd: REPO, encoding: enc, maxBuffer: 1 << 29 })
const say = (s = '') => console.log(s)
const stamp = () =>
  execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], {
    encoding: 'utf8',
    env: { ...process.env, TZ: 'America/Los_Angeles' },
  }).trim()

say('# unit-628 posthoc 1 — narrowing P4 from a count to a member list')
say('# driven ' + stamp())
say()

const DROP = /catch\s*(\([^)]*\))?\s*\{\s*(continue|return)\b/
// a whole-file read is what makes the drop a POPULATION loss rather than a control-flow choice
const READ = /readFileSync|git\(\[?['"]show|execFileSync\(\s*['"]git|readdirSync|import\(/

const pop = git(['ls-files', '-z'])
  .split('\0')
  .filter((p) => /\.(mts|ts|tsx|mjs|js)$/.test(p))

const rows = []
for (const p of pop) {
  const src = git(['show', `HEAD:${p}`], 'buffer').toString('utf8')
  const lines = src.split('\n')
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]
    if (!DROP.test(l)) continue
    const trimmed = l.trim()

    // ── axis A: quoted vs declared ──────────────────────────────────────────
    // a line whose drop-match sits after a // or inside a template/quote is prose about the hazard
    const beforeMatch = l.slice(0, l.search(DROP))
    const isComment = /^\s*(\/\/|\*|\/\*)/.test(trimmed) || /\/\/[^'"`]*$/.test(beforeMatch)
    const quoteCount = (ch) => (beforeMatch.match(new RegExp('\\' + ch, 'g')) ?? []).length
    const inString =
      !isComment && (quoteCount("'") % 2 === 1 || quoteCount('"') % 2 === 1 || quoteCount('`') % 2 === 1)

    // ── axis C: is the drop counted anywhere near it? ───────────────────────
    const win = lines.slice(Math.max(0, i - 8), i + 9).join('\n')
    const counted =
      /unread|unreadable|skipped|dropped|failures\.push|couldNotRead|\bERR\b|counted, not swallowed/i.test(
        win,
      )

    // does a whole-file read sit in the same statement or the line above?
    const reads = READ.test(l) || READ.test(lines[i - 1] ?? '')

    rows.push({
      p,
      line: i + 1,
      text: trimmed.slice(0, 120),
      isComment,
      inString,
      counted,
      reads,
      standing: p.startsWith('scripts/') || p.startsWith('packages/'),
    })
  }
}

say(`raw drop-shaped lines over ${pop.length} tracked code files: ${rows.length}`)
say()

const prose = rows.filter((r) => r.isComment || r.inString)
const code = rows.filter((r) => !r.isComment && !r.inString)
say(`AXIS A — quoted vs declared`)
say(`   in a comment or string literal (prose ABOUT the hazard): ${prose.length}`)
say(`   live code:                                               ${code.length}`)
say(`   -- of the prose, files that are instruments measuring this very class:`)
const proseFiles = [...new Set(prose.map((r) => r.p))]
for (const f of proseFiles.slice(0, 20)) say(`        ${f}`)
if (proseFiles.length > 20) say(`        … ${proseFiles.length - 20} more files`)
say()

const noRead = code.filter((r) => !r.reads)
const withRead = code.filter((r) => r.reads)
say(`AXIS B — does a whole-file read sit in the dropped statement?`)
say(`   drop guards a read (population loss possible): ${withRead.length}`)
say(`   drop guards something else (not a population loss by this key): ${noRead.length}`)
say()

const silent = withRead.filter((r) => !r.counted)
const countedRows = withRead.filter((r) => r.counted)
say(`AXIS C — counted vs silent, among the ${withRead.length} that guard a read`)
say(`   drop is counted or named within ±8 lines: ${countedRows.length}`)
say(`   drop is SILENT:                           ${silent.length}`)
say()

say('='.repeat(78))
say('THE NARROWED MEMBER LIST — silent drops of a whole-file read, in live code')
say('='.repeat(78))
const standing = silent.filter((r) => r.standing)
const research = silent.filter((r) => !r.standing)
say()
say(`STANDING (scripts/ or packages/ — re-runs on every sweep): ${standing.length}`)
for (const r of standing) say(`   ${r.p}:${r.line}\n       ${r.text}`)
say()
say(`RESEARCH instruments (one-off, capture already published): ${research.length}`)
for (const r of research.slice(0, 30)) say(`   ${r.p}:${r.line}`)
if (research.length > 30) say(`   … ${research.length - 30} more`)
say()

say('='.repeat(78))
say('THE INSTRUMENT IN ITS OWN POPULATION')
say('='.repeat(78))
const mine = rows.filter((r) => r.p.includes('unit-628'))
say(`rows drawn from this unit's own files: ${mine.length}`)
for (const r of mine) say(`   ${r.p}:${r.line}  comment=${r.isComment} string=${r.inString}`)
say()
say('# posthoc 1 complete ' + stamp())
