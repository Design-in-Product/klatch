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
 * PLANT SEPARATION (part 2 of the rule this unit is about). The rule file carries the
 * rule's own TEMPLATE line, which matches the key and cites nothing. It is a planted
 * example in part 2's exact sense. It is EXCLUDED from the counted population and
 * PRINTED, so the exclusion is auditable rather than a filter nobody can see. The
 * detector for it is deliberately narrow — a line that is a markdown blockquote (`>`)
 * AND contains the literal `<commit>` placeholder — because a plant key wide enough to
 * catch "any line in the rule file" would swallow the file's four real citations too.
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
const PATH_RX = /`([^`]*?\/[^`]*?\.(?:mjs|ts|tsx|js|md))`|`(COORDINATION\.md)`/g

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

const sites = []
const plants = []

for (const file of files) {
  const lines = readFileSync(resolve(REPO, file), 'utf8').split('\n')
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const at = line.indexOf(CITED_AS)
    if (at === -1) continue
    const after = line.slice(at)
    const pin = after.match(PIN_IN_SENTENCE)
    if (!pin) continue

    const isPlant = line.trimStart().startsWith('>') && line.includes('<commit>')
    const rec = { file, lineNo: i + 1, line, pinPath: pin[1], pinN: Number(pin[2]) }
    if (isPlant) plants.push(rec)
    else sites.push({ ...rec, lines, idx: i })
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

function resolveAt(commit, path, n) {
  if (!commit || !path) return { ok: false, why: 'no commit or no path' }
  let blob
  try {
    blob = git('show', `${commit}:${path}`)
  } catch {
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
L(`PLANTS EXCLUDED (part 2: printed, not silently dropped): ${plants.length}`)
for (const p of plants) L(`  ${p.file}:${p.lineNo}  ${p.line.trim().slice(0, 100)}`)
L('')
L(`COUNTED POPULATION: ${rows.length} prose-spelling pin citation site(s)`)
L('')

const nLine = rows.filter((r) => r.keyLine).length
const nSent = rows.filter((r) => r.keySentence).length
const nPin = rows.filter((r) => r.keyPin).length
const disagree = rows.filter((r) => r.keySentence && !r.keyLine)
const full = rows.filter((r) => r.fullPath).length
const rescued = rows.filter((r) => !r.fullPath && r.prefixRescue)

for (const r of rows) {
  L(`--- ${r.file}:${r.lineNo}`)
  L(`    pin            \`${r.pin}\`   commit: ${r.commit ?? '(none on line)'}`)
  L(`    KEY PIN        ${r.keyPin ? 'PATH IN PIN' : 'no path in pin token'}`)
  L(`    KEY LINE       ${r.keyLine ? `path on line: ${r.onLine.join(', ')}` : 'NO path candidate on the citing line'}`)
  L(`    KEY SENTENCE   ${r.keySentence ? `path in sentence: ${r.inSentence.join(', ')}` : 'NO path candidate in the sentence'}`)
  L(`    sentence span  lines ${r.sentenceSpan}`)
  L(`    resolves       ${r.fullPath ? `YES at ${r.commit}:${r.fullPath}` : 'NO (as given)'}`)
  if (r.resolvedText !== null) L(`      -> ${r.resolvedText.trim().slice(0, 120)}`)
  if (!r.fullPath && r.prefixRescue) L(`    PREFIX RESCUE  resolves as ${r.prefixRescue} — path was NOT repo-relative in full`)
  L(`    sentence text:`)
  for (const sl of r.sentenceText.split('\n')) L(`      | ${sl}`)
  L('')
}

L('================ FIGURES ================')
L(`counted sites                      : ${rows.length}`)
L(`CORRECT under KEY LINE             : ${nLine} of ${rows.length}`)
L(`CORRECT under KEY SENTENCE         : ${nSent} of ${rows.length}`)
L(`path carried INSIDE the pin token  : ${nPin} of ${rows.length}`)
L(`keys DISAGREE (sentence yes/line no): ${disagree.length}`)
L(`resolve at the named commit as given: ${full} of ${rows.length}`)
L(`rescued only by a directory prefix  : ${rescued.length}  ${rescued.map((r) => r.prefixRescue).join(', ')}`)
L('')
L('================ PREDICATES ================')
const grade = (name, pass, detail) => L(`${pass ? 'CONFIRMED' : 'REFUTED  '}  ${name}  — ${detail}`)
grade('P1 KEY LINE scores 0 of 3', nLine === 0 && rows.length === 3, `${nLine} of ${rows.length}`)
grade('P2 KEY SENTENCE > KEY LINE', nSent > nLine, `${nSent} > ${nLine}`)
grade('P3 >=1 site sentence-yes/line-no', disagree.length >= 1, `${disagree.length} site(s)`)
grade('P4 >=1 path not repo-relative-in-full', rescued.length >= 1, `${rescued.length} rescued by prefix`)
L('')
L('KNOWN POSITIVE: PASSED — detector found the planted path inside a pin clause.')
L('')
L('NOT CHECKED, stated so the figures are not over-read:')
L('  - whether each pin RESOLVES TO WHAT ITS SENTENCE SAYS. This arm grades the three')
L('    CLAUSES (anchor-bearing path, commit, line), not the truth of the citation.')
L('  - the ANCHOR clause. Graded by Theseus\'s unit-688 arm B, not re-driven here.')
L('  - the terse spelling. Out of this population by construction.')
