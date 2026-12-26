#!/usr/bin/env node
/**
 * unit-689 arm A — do part 5's WORDING and the MEASUREMENT that produced it agree?
 *
 * Context. Theseus's `unit-688` §1 settled the pin spelling and permits a prose form
 * `` cited as `:N` at <commit> `` **"where the path is named in the same sentence."**
 * His §2, the measurement that decided the call against his own form, reports path
 * candidates **0, 0, 0** at the three live prose sites — reached by reading the
 * **citing line**. Line and sentence are two keys. This arm runs both over the same
 * population and reports whether they disagree.
 *
 * POPULATION AND KEY, as registered in PREREG.md before this file was written:
 *   unit of count = one prose-spelling pin citation SITE: the literal `cited as`
 *   followed, within the same markdown line, by a backticked pin of the shape
 *   `` `:N` `` or `` `path:N` ``. Scope = tracked `.md` files under `docs/`.
 *
 * PLANT SEPARATION (part 2 of the rule this unit is about). CORRECTED AFTER THE FIRST
 * DRIVE, and the correction is a finding against this arm, not a tidy-up:
 *
 *   The first draft keyed plants on "markdown blockquote `>` AND the literal `<commit>`
 *   placeholder", aimed at the rule file's own template line. It reported **0 plants**
 *   — not because the template is absent, but because the template writes its line
 *   number as the LETTER `N`, so it never reached the plant key at all: the pin key
 *   (`:(\d+)`) had already excluded it upstream. The plant key was therefore VACUOUS —
 *   it had never fired on anything, and a zero from it was indistinguishable from a
 *   zero from a dead reader. Meanwhile this unit's own PREREG carries a REAL planted
 *   fixture that the arm counted as an ordinary member, unlabelled. That is a part-2
 *   violation by the arm measuring part 5, committed the day after this seat brought
 *   part 2 into force.
 *
 *   The replacement key is mechanical and cannot go vacuous unnoticed: a site is a
 *   PLANT iff its file sits inside THIS UNIT'S OWN DIRECTORY. Per part 1 the plant is
 *   INCLUDED in the headline count and PRINTED on its own line beside it — part 1 says
 *   the headline admits every member the key admits, and part 2 says say so. A known
 *   positive asserts the unit's own directory is actually present in the scanned file
 *   list, so the plant line cannot read 0 because the detector is dead.
 *
 * SENTENCE SEGMENTATION, declared here because markdown has no exact one. A sentence
 * is the maximal run of lines around the citing line, bounded by: a blank line, a line
 * starting `#`, a line starting `>`, a `---` rule, or a preceding line that ends in
 * `.`/`.**`/`.*` followed by a line whose first word starts uppercase. Every extracted
 * sentence is printed into the capture, so a reader grades the segmentation rather than
 * trusting it. KNOWN LIMIT: this over-joins across `. ` mid-line, so KEY SENTENCE as
 * implemented is a CEILING on what a stricter segmenter would score — stated before
 * the figures, and it runs in the direction that makes P2 easier to confirm, which is
 * the direction that counts against this arm's own hypothesis being understated.
 *
 * PATH CANDIDATE: a backticked token containing `/` and ending `.mjs|.ts|.tsx|.js|.md`,
 * or the bare backticked token `COORDINATION.md`. The second disjunct exists because
 * that spelling is the live practice this arm is measuring; it is NOT treated as a
 * full path — see the `fullPath` column.
 *
 * KNOWN POSITIVE, because KEY LINE is PREDICTED to return 0 and a broken detector also
 * returns 0. A synthetic line carrying a path inside the pin clause is fed through the
 * SAME path-candidate detector; the arm EXITS NON-ZERO if the detector misses it. The
 * fixture lives in this file and is never written into the tree.
 *
 * Reads blobs with execFileSync + split in JS. No blob is piped through grep.
 */

import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'

const REPO = resolve(import.meta.dirname, '..', '..', '..')
const git = (...args) =>
  execFileSync('git', ['-C', REPO, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })

// ---------------------------------------------------------------- detectors

const PIN_IN_SENTENCE = /`([^`]*?):(\d+)`/
const CITED_AS = 'cited as'
// The trailing `(?::\d+)?` is NOT cosmetic and was NOT in the first draft of this file.
// The known positive below failed on this arm's FIRST drive because the original class
// required the backticked token to END in the extension — so it could not see a path
// that is inside a pin token (`scripts/sweep-probes.mjs:1722`), which is exactly the
// spelling this unit exists to measure. Caught by the guard before any figure was
// published; recorded in RESULTS rather than quietly fixed.
const PATH_RX = /`([^`]*?\/[^`]*?\.(?:mjs|ts|tsx|js|md))(?::\d+)?`|`(COORDINATION\.md)(?::\d+)?`/g

function pathCandidates(text) {
  const out = []
  for (const m of text.matchAll(PATH_RX)) out.push(m[1] ?? m[2])
  return out
}

// --- known positive: the detector must find a path inside a pin clause -------
const KP_LINE =
  'reason string, cited as `scripts/sweep-probes.mjs:1722` at `d8eadbe0` — resolved there'
const KP_FOUND = pathCandidates(KP_LINE)
if (KP_FOUND.length !== 1 || KP_FOUND[0] !== 'scripts/sweep-probes.mjs') {
  console.error('KNOWN POSITIVE FAILED — path-candidate detector did not find the planted path.')
  console.error(`  fixture: ${KP_LINE}`)
  console.error(`  found:   ${JSON.stringify(KP_FOUND)}`)
  process.exit(1)
}

// ---------------------------------------------------------------- population

const files = git('ls-files', '--', 'docs')
  .split('\n')
  .filter((f) => f.endsWith('.md'))

const OWN_DIR = relative(REPO, resolve(import.meta.dirname))
// Known positive for the PLANT key: this unit's own directory must actually appear in
// the scanned file list, or a plant line reading 0 means nothing.
if (!files.some((f) => f.startsWith(OWN_DIR + '/'))) {
  console.error(`KNOWN POSITIVE FAILED — plant key is dead: no tracked .md under ${OWN_DIR}/`)
  process.exit(1)
}

const sites = []

for (const file of files) {
  const lines = readFileSync(resolve(REPO, file), 'utf8').split('\n')
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const at = line.indexOf(CITED_AS)
    if (at === -1) continue
    const after = line.slice(at)
    const pin = after.match(PIN_IN_SENTENCE)
    if (!pin) continue

    sites.push({
      file,
      lineNo: i + 1,
      line,
      pinPath: pin[1],
      pinN: Number(pin[2]),
      lines,
      idx: i,
      isPlant: file.startsWith(OWN_DIR + '/'),
    })
  }
}

// ---------------------------------------------------------------- sentence span

const BOUNDARY = (l) =>
  l.trim() === '' || l.startsWith('#') || l.startsWith('>') || l.trim() === '---'

function sentenceOf(lines, idx) {
  let a = idx
  while (a > 0 && !BOUNDARY(lines[a - 1])) {
    const prev = lines[a - 1].trimEnd()
    const nextFirst = (lines[a].trim().match(/^[*_`]*([A-Za-z])/) || [])[1]
    if (/\.(\*\*|\*|`)?$/.test(prev) && nextFirst && nextFirst === nextFirst.toUpperCase()) break
    a--
  }
  let b = idx
  while (b < lines.length - 1 && !BOUNDARY(lines[b + 1])) {
    const cur = lines[b].trimEnd()
    const nextFirst = (lines[b + 1].trim().match(/^[*_`]*([A-Za-z])/) || [])[1]
    if (/\.(\*\*|\*|`)?$/.test(cur) && nextFirst && nextFirst === nextFirst.toUpperCase()) break
    b++
  }
  return { from: a + 1, to: b + 1, text: lines.slice(a, b + 1).join('\n') }
}

// ---------------------------------------------------------------- commit + resolution

const COMMIT_AFTER_PIN = /`([0-9a-f]{7,40})`/

const deadCommits = new Set()

function resolveAt(commit, path, n) {
  if (!commit || !path) return { ok: false, why: 'no commit or no path' }
  let blob
  try {
    blob = execFileSync('git', ['-C', REPO, 'show', `${commit}:${path}`], {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'], // stderr captured, not inherited: a dead commit
    }) //                                   is DATA here, not noise at the top of the capture
  } catch (e) {
    if (String(e.stderr ?? '').includes('invalid object name')) deadCommits.add(commit)
    return { ok: false, why: `git show ${commit}:${path} refused` }
  }
  const arr = blob.split('\n')
  if (n < 1 || n > arr.length) return { ok: false, why: `line ${n} past EOF (${arr.length})` }
  return { ok: true, text: arr[n - 1] }
}

// ---------------------------------------------------------------- grade

const rows = []
for (const s of sites) {
  const sent = sentenceOf(s.lines, s.idx)
  const after = s.line.slice(s.line.indexOf(CITED_AS))
  const commit = (after.match(COMMIT_AFTER_PIN) || [])[1] ?? null

  const onLine = pathCandidates(s.line)
  const inSentence = pathCandidates(sent.text)

  // path carried by the pin token itself (the strictest spelling)
  const inPin = s.pinPath && s.pinPath.length > 0 ? [s.pinPath] : []

  // "full" = resolvable repo-relative at the named commit, as given
  const tryPaths = [...new Set([...inPin, ...onLine, ...inSentence])]
  let resolved = null
  let fullPath = null
  for (const p of tryPaths) {
    const r = resolveAt(commit, p, s.pinN)
    if (r.ok) {
      resolved = r
      fullPath = p
      break
    }
  }
  // would a directory prefix rescue a non-full path? (P4)
  let prefixRescue = null
  if (!fullPath) {
    for (const p of tryPaths) {
      for (const pre of ['docs/', 'scripts/', 'packages/server/src/', 'packages/client/src/']) {
        const r = resolveAt(commit, pre + p, s.pinN)
        if (r.ok) {
          prefixRescue = pre + p
          break
        }
      }
      if (prefixRescue) break
    }
  }

  rows.push({
    file: s.file,
    lineNo: s.lineNo,
    isPlant: s.isPlant,
    pin: `${s.pinPath}:${s.pinN}`,
    commit,
    keyLine: onLine.length > 0,
    keySentence: inSentence.length > 0,
    keyPin: inPin.length > 0,
    onLine,
    inSentence,
    sentenceSpan: `${sent.from}-${sent.to}`,
    sentenceText: sent.text,
    fullPath,
    prefixRescue,
    resolvedText: resolved ? resolved.text : null,
  })
}

// ---------------------------------------------------------------- report

const L = (...a) => console.log(...a)

L('unit-689 arm A — KEY LINE vs KEY SENTENCE over prose-spelling pin citations')
L('')
L(`HEAD: ${git('rev-parse', 'HEAD').trim()}`)
L(`tracked .md files under docs/ read: ${files.length}`)
L('')
const plantRows = rows.filter((r) => r.isPlant)
L(`HEADLINE POPULATION (part 1 — every member the key admits): ${rows.length} site(s)`)
L(`PLANT LINE (part 2 — printed beside the headline, INCLUDED in it): ${plantRows.length}`)
for (const p of plantRows) L(`  PLANT  ${p.file}:${p.lineNo}  (this unit's own directory)`)
L(`  non-plant members: ${rows.length - plantRows.length}`)
L('')

const nLine = rows.filter((r) => r.keyLine).length
const nSent = rows.filter((r) => r.keySentence).length
const nPin = rows.filter((r) => r.keyPin).length
const disagree = rows.filter((r) => r.keySentence && !r.keyLine)
const full = rows.filter((r) => r.fullPath).length
const rescued = rows.filter((r) => !r.fullPath && r.prefixRescue)

const brief = (arr) => (arr.length > 4 ? `${arr.slice(0, 4).join(', ')} … (+${arr.length - 4} more)` : arr.join(', '))

for (const r of rows) {
  L(`--- ${r.file}:${r.lineNo}${r.isPlant ? '   [PLANT — this unit\'s own directory]' : ''}`)
  L(`    pin            \`${r.pin}\`   commit: ${r.commit ?? '(none on line)'}`)
  L(`    KEY PIN        ${r.keyPin ? 'PATH IN PIN' : 'no path in pin token'}`)
  L(`    KEY LINE       ${r.keyLine ? `${r.onLine.length} candidate(s) on line: ${brief(r.onLine)}` : 'NO path candidate on the citing line'}`)
  L(`    KEY SENTENCE   ${r.keySentence ? `${r.inSentence.length} candidate(s) in sentence: ${brief(r.inSentence)}` : 'NO path candidate in the sentence'}`)
  L(`    sentence span  lines ${r.sentenceSpan}`)
  L(`    resolves       ${r.fullPath ? `YES at ${r.commit}:${r.fullPath}` : 'NO (as given)'}`)
  if (r.resolvedText !== null) L(`      -> ${r.resolvedText.trim().slice(0, 120)}`)
  if (!r.fullPath && r.prefixRescue) L(`    PREFIX RESCUE  resolves as ${r.prefixRescue} — path was NOT repo-relative in full`)
  L(`    sentence text (${r.sentenceText.split('\n').length} line(s)):`)
  for (const sl of r.sentenceText.split('\n').slice(0, 12)) L(`      | ${sl.slice(0, 160)}`)
  if (r.sentenceText.split('\n').length > 12) L(`      | … (${r.sentenceText.split('\n').length - 12} more lines in this sentence)`)
  L('')
}

// SELECTIVITY, not registered in the PREREG and labelled as post-hoc for that reason.
// A key that admits a path is only useful if it admits ONE. Counted after the first
// drive printed 40+ candidates for a single COORDINATION.md site.
const ambiguous = rows.filter((r) => r.inSentence.length > 1)
const unique = rows.filter((r) => r.inSentence.length === 1)

L('================ FIGURES ================')
L(`counted sites                      : ${rows.length}  (incl. ${plantRows.length} plant)`)
L(`CORRECT under KEY LINE             : ${nLine} of ${rows.length}`)
L(`CORRECT under KEY SENTENCE         : ${nSent} of ${rows.length}`)
L(`path carried INSIDE the pin token  : ${nPin} of ${rows.length}`)
L(`keys DISAGREE (sentence yes/line no): ${disagree.length}`)
L(`resolve at the named commit as given: ${full} of ${rows.length}`)
L(`rescued only by a directory prefix  : ${rescued.length}  ${rescued.map((r) => r.prefixRescue).join(', ')}`)
L('')
L('POST-HOC (not registered in PREREG — counted because the first drive surfaced it):')
L(`  KEY SENTENCE admits EXACTLY ONE path : ${unique.length} of ${rows.length}`)
L(`  KEY SENTENCE admits MORE THAN ONE    : ${ambiguous.length} of ${rows.length}`)
for (const r of ambiguous) L(`    ${r.file}:${r.lineNo} — ${r.inSentence.length} candidates`)
L('  A key that admits every path in a 40-line status bullet names none of them. This is')
L('  the figure that bears on §1\'s "named in the same sentence", and it is POST-HOC.')
L('')
L('================ PREDICATES ================')
const grade = (name, pass, detail) => L(`${pass ? 'CONFIRMED' : 'REFUTED  '}  ${name}  — ${detail}`)
grade(
  'P1 KEY LINE scores 0 of 3',
  nLine === 0 && rows.length === 3,
  `${nLine} of ${rows.length} — the POPULATION is the part that moved, not the reader`,
)
grade('P2 KEY SENTENCE > KEY LINE', nSent > nLine, `${nSent} > ${nLine}`)
grade('P3 >=1 site sentence-yes/line-no', disagree.length >= 1, `${disagree.length} site(s)`)
const RULE_FILE = 'docs/operations/census-rule-planted-examples-2026-12-25.md'
const ruleRows = rows.filter((r) => r.file === RULE_FILE)
const ruleBad = ruleRows.filter((r) => !r.keyLine || !r.fullPath)
grade('P4 >=1 path not repo-relative-in-full', rescued.length >= 1, `${rescued.length} rescued by prefix`)
grade(
  "P5 the rule file's own self-claim is false",
  ruleBad.length >= 1,
  `${ruleBad.length} of ${ruleRows.length} sites in ${RULE_FILE} fail KEY LINE or fail to resolve as given: ` +
    ruleBad.map((r) => `:${r.lineNo}(${!r.keyLine ? 'no path on line' : ''}${!r.keyLine && !r.fullPath ? '; ' : ''}${!r.fullPath ? 'unresolvable as given' : ''})`).join(' '),
)
L('')
L('COMMITS NAMED BY A SITE IN THIS POPULATION THAT THIS REPO DOES NOT HAVE:')
L(`  ${deadCommits.size === 0 ? '(none)' : [...deadCommits].join(', ')}`)
L("  Independent corroboration of Theseus's unit-688 §5 from a different reader, on a")
L('  different (prose-keyed) population. Not a new finding; his, reproduced.')
L('')
L('KNOWN POSITIVES: BOTH PASSED — path detector found the planted path inside a pin')
L("  clause, and the plant key found this unit's own directory in the scanned tree.")
L('')
L('NOT CHECKED, stated so the figures are not over-read:')
L('  - whether each pin RESOLVES TO WHAT ITS SENTENCE SAYS. This arm grades the three')
L('    CLAUSES (anchor-bearing path, commit, line), not the truth of the citation.')
L('  - the ANCHOR clause. Graded by Theseus\'s unit-688 arm B, not re-driven here.')
L('  - the terse spelling. Out of this population by construction.')
