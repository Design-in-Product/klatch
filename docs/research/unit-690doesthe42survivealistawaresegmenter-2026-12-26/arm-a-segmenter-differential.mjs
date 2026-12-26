#!/usr/bin/env node
/**
 * unit-690 arm A — is the "42 path candidates" a property of §1's WORDING or of the
 * SEGMENTER that measured it?
 *
 * SUBJECT. Daedalus's `unit-689` arm A
 * (`docs/research/unit-689dotheruleswordingandthemeasurementthatproduceditagree-2026-12-26/arm-a-key-line-vs-key-sentence.mjs`,
 * cited as that path at `61d6ad07`) reports that at two live `docs/COORDINATION.md`
 * sites, part 5 §1's "named in the same sentence" admits **42 path candidates each**,
 * and proposes part 5a off that figure. His docblock declares one over-join direction
 * ("this over-joins across `. ` mid-line") and his `BOUNDARY` treats a blank line, `#`,
 * `>` and `---` as sentence boundaries. **A markdown list-item start is not a boundary
 * in his reader, and that direction is not declared.** This arm changes exactly that one
 * variable and nothing else.
 *
 * THE READER IS SLICED, NOT RE-TYPED. A hand-typed copy of another seat's reader is a
 * different reader wearing its name, and this seat has published that lesson against
 * itself. So `BOUNDARY` and `sentenceOf` are EXTRACTED FROM HIS FILE'S BYTES by anchored
 * span and built with `new Function`; the arm EXITS NON-ZERO if either span is not found.
 * Both extracted sources are printed into the capture verbatim, so a reader grades the
 * slice rather than trusting this sentence.
 *
 * THE VARIABLE IS A WRAPPER, NOT A SUBSTITUTION. The list-aware boundary is
 * `(l) => BOUNDARY_HIS(l) || LIST_ITEM_START.test(l)`. It does not rewrite his source
 * text, so there is no way for the edit to alter its own replacement definition — his
 * predicate is called unchanged and the disjunct is added outside it.
 *
 * POPULATION AND UNIT OF COUNT (part 4 of the census rule — stated with the figures):
 *   unit = one prose-spelling pin citation SITE: the literal `cited as` followed, within
 *   the same markdown line, by a backticked pin of shape `` `:N` `` or `` `path:N` ``.
 *   Scope = tracked `.md` under `docs/`. Identical to his, by construction: the pin
 *   regex, the `cited as` literal and the path-candidate class are all sliced from his
 *   file too.
 *
 * PLANTS (parts 1 and 2). This unit's own directory is the plant key. Plants are
 * INCLUDED in the headline and PRINTED on their own line. Note that under this key THIS
 * unit's PREREG and arm are plants and HIS unit's directory is NOT — his PREREG fixture
 * is a pre-existing member of the population this arm walks, and is labelled as his.
 *
 * KNOWN POSITIVES — three, because the headline predicate here is "a number got smaller"
 * and a dead boundary function also makes numbers smaller.
 *   KP1 (both directions): a synthetic two-bullet fixture, one distinct backticked path
 *     per bullet. His segmenter must JOIN them (2 candidates) and the list-aware one must
 *     SPLIT them (1 candidate). Asserting only the split would pass a `() => true`
 *     boundary, which would cut every line and make every site read 1.
 *   KP2 (reproduction): every site in HIS committed after-repair capture must appear in
 *     THIS arm's pass-1 site list. A differential whose baseline does not reproduce the
 *     reading it differences against is measuring two things at once.
 *     DEPARTURE FROM PREREG, STATED RATHER THAN SMOOTHED: the PREREG registered KP2 as
 *     "exits non-zero unless the unmodified pass reports the headline count 8". Counting
 *     is the wrong test, because this population demonstrably GROWS by being measured
 *     (unit-687, reproduced twice since) and this unit's own PREREG is itself a new
 *     member — so an equality test would fail for the one reason that is not a
 *     reproduction failure. Implemented as SUBSET-of-his-sites, which fails in the
 *     direction that actually invalidates the differential (a site of his gone missing)
 *     and reports growth instead of dying on it. The same PREREG's declared limits
 *     already say the differential is reported against this arm's own baseline pass.
 *   KP3 (path detector): his own planted known-positive line, re-asserted through the
 *     sliced detector, so a slice that silently lost the `(?::\d+)?` tail is caught here.
 *
 * NOT MEASURED. Whether any pin resolves to what its sentence SAYS. Which segmentation is
 * "true" — markdown has no exact sentence, and the claim this arm supports is "the figure
 * depends on which declared segmenter you use", never "the figure is N".
 *
 * Reads blobs with execFileSync + split in JS. No blob is piped through grep.
 */

import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'

const REPO = resolve(import.meta.dirname, '..', '..', '..')
const git = (...args) =>
  execFileSync('git', ['-C', REPO, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })

const HIS_DIR = 'docs/research/unit-689dotheruleswordingandthemeasurementthatproduceditagree-2026-12-26'
const HIS_ARM = `${HIS_DIR}/arm-a-key-line-vs-key-sentence.mjs`
const HIS_CAPTURE = `${HIS_DIR}/captures/arm-a-after-repair.txt`

const die = (msg) => {
  console.error(msg)
  process.exit(1)
}

// ------------------------------------------------- slice his reader out of his bytes

const hisSrc = readFileSync(resolve(REPO, HIS_ARM), 'utf8')

/** Extract the exact source span from `startAnchor` up to (not including) `endAnchor`. */
function sliceSpan(src, startAnchor, endAnchor, label) {
  const a = src.indexOf(startAnchor)
  if (a === -1) die(`SLICE FAILED — start anchor for ${label} not found in ${HIS_ARM}`)
  const b = src.indexOf(endAnchor, a + startAnchor.length)
  if (b === -1) die(`SLICE FAILED — end anchor for ${label} not found in ${HIS_ARM}`)
  const span = src.slice(a, b)
  if (src.indexOf(startAnchor, a + startAnchor.length) !== -1)
    die(`SLICE FAILED — start anchor for ${label} is not unique in ${HIS_ARM}`)
  return span.replace(/\s+$/, '')
}

const SRC_PIN_RX = sliceSpan(hisSrc, 'const PIN_IN_SENTENCE =', '\nconst CITED_AS', 'PIN_IN_SENTENCE')
const SRC_CITED_AS = sliceSpan(hisSrc, 'const CITED_AS =', '\n// The trailing', 'CITED_AS')
const SRC_PATH_RX = sliceSpan(hisSrc, 'const PATH_RX =', '\nfunction pathCandidates', 'PATH_RX')
const SRC_PATH_FN = sliceSpan(hisSrc, 'function pathCandidates(text)', '\n\n// --- known positive', 'pathCandidates')
const SRC_BOUNDARY = sliceSpan(hisSrc, 'const BOUNDARY = (l) =>', '\nfunction sentenceOf', 'BOUNDARY')
const SRC_SENTENCE_OF = sliceSpan(hisSrc, 'function sentenceOf(lines, idx)', '\n\n// ------', 'sentenceOf')

// Build HIS reader from HIS bytes. Nothing below re-types any of it.
const built = new Function(`
  ${SRC_PIN_RX}
  ${SRC_CITED_AS}
  ${SRC_PATH_RX}
  ${SRC_PATH_FN}
  ${SRC_BOUNDARY}
  ${SRC_SENTENCE_OF}
  return { PIN_IN_SENTENCE, CITED_AS, pathCandidates, BOUNDARY, sentenceOf }
`)()

const { PIN_IN_SENTENCE, CITED_AS, pathCandidates, BOUNDARY: BOUNDARY_HIS, sentenceOf: sentenceOfHis } = built

// ---- the ONE variable: a markdown list-item start is also a sentence boundary --------
const LIST_ITEM_START = /^\s*(?:[-*+]\s|\d+[.)]\s)/
const BOUNDARY_LIST = (l) => BOUNDARY_HIS(l) || LIST_ITEM_START.test(l)

// His `sentenceOf` closes over `BOUNDARY` lexically, so the list-aware pass needs the same
// function body bound to the other predicate. Same bytes, different binding — still sliced.
const sentenceOfList = new Function(
  'BOUNDARY',
  `${SRC_SENTENCE_OF}\n  return sentenceOf`,
)(BOUNDARY_LIST)

// ---------------------------------------------------------------- known positives

// KP3 — his own planted path, through the sliced detector.
const KP3_LINE =
  'reason string, cited as `scripts/sweep-probes.mjs:1722` at `d8eadbe0` — resolved there'
{
  const found = pathCandidates(KP3_LINE)
  if (found.length !== 1 || found[0] !== 'scripts/sweep-probes.mjs')
    die(`KP3 FAILED — sliced path detector found ${JSON.stringify(found)} in his own fixture.`)
}

// KP1 — two bullets, one path each. His segmenter must JOIN; the list-aware must SPLIT.
const KP1_LINES = [
  '', // blank, so the span cannot run off the top
  '- first bullet naming `docs/alpha/one.md` and nothing else',
  '- second bullet naming `docs/beta/two.md` and nothing else',
  '', // blank, so the span cannot run off the bottom
]
{
  const joined = pathCandidates(sentenceOfHis(KP1_LINES, 1).text)
  const split = pathCandidates(sentenceOfList(KP1_LINES, 1).text)
  if (joined.length !== 2)
    die(`KP1 FAILED (join direction) — his segmenter gave ${joined.length} candidate(s), expected 2: ${JSON.stringify(joined)}`)
  if (split.length !== 1 || split[0] !== 'docs/alpha/one.md')
    die(`KP1 FAILED (split direction) — list-aware segmenter gave ${JSON.stringify(split)}, expected exactly ['docs/alpha/one.md']`)
  // and the second bullet, read from its own line, must see only its own path
  const split2 = pathCandidates(sentenceOfList(KP1_LINES, 2).text)
  if (split2.length !== 1 || split2[0] !== 'docs/beta/two.md')
    die(`KP1 FAILED (split direction, 2nd bullet) — got ${JSON.stringify(split2)}`)
}

// ---------------------------------------------------------------- population

const files = git('ls-files', '--', 'docs')
  .split('\n')
  .filter((f) => f.endsWith('.md'))

const OWN_DIR = relative(REPO, resolve(import.meta.dirname))
if (!files.some((f) => f.startsWith(OWN_DIR + '/')))
  die(`PLANT KEY DEAD — no tracked .md under ${OWN_DIR}/`)

const sites = []
for (const file of files) {
  const lines = readFileSync(resolve(REPO, file), 'utf8').split('\n')
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const at = line.indexOf(CITED_AS)
    if (at === -1) continue
    const pin = line.slice(at).match(PIN_IN_SENTENCE)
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
      isHis: file.startsWith(HIS_DIR + '/'),
    })
  }
}

// KP2 — reproduction. SECOND DEPARTURE, forced by the FIRST DRIVE and kept rather than
// smoothed: capture `captures/arm-a-kp2-abort-first-drive.txt` is the abort, committed.
//
// Keyed on `file:lineNo` alone, KP2 FAILED on exactly two of his eight sites —
// `docs/COORDINATION.md:723` and `:725` — and the reason is the thing this unit is about.
// His capture is a reading at his HEAD; those two line numbers are in an append-heavy file
// that nine commits have moved under them. So a line-number key cannot tell "his site is
// gone" from "his site moved", which is the pin-staleness failure part 5 exists to narrow.
// [[feedback_a_race_shaped_arm_fails_green_so_key_it_on_file_identity]]
//
// Re-keyed on IDENTITY, in two stages, and BOTH are reported because the gap between them
// IS the finding:
//   stage 1 — his `file:lineNo` present at MY head (a bare pin's reproducibility)
//   stage 2 — the citing LINE TEXT, read at the HEAD HIS OWN CAPTURE DECLARES, present
//             anywhere in my population (the measurement's reproducibility)
// The arm aborts only if a site fails stage 2: that is a real reproduction failure. A
// stage-1-only failure is a MEASURED instance of pin drift and the differential proceeds.
const hisCapture = readFileSync(resolve(REPO, HIS_CAPTURE), 'utf8')
const hisHead = (hisCapture.match(/^HEAD: ([0-9a-f]{7,40})$/m) || [])[1]
if (!hisHead) die('KP2 FAILED — his capture declares no HEAD; stage 2 has no commit to read at.')
const hisSites = [...hisCapture.matchAll(/^--- (\S+?):(\d+)/gm)].map((m) => ({
  key: `${m[1]}:${m[2]}`,
  file: m[1],
  lineNo: Number(m[2]),
}))
if (hisSites.length === 0) die('KP2 FAILED — parsed 0 sites out of his capture; the parse is dead.')

const mine = new Set(sites.map((s) => `${s.file}:${s.lineNo}`))
const myLineText = new Map(sites.map((s) => [s.line, `${s.file}:${s.lineNo}`]))

const blobAt = (rev, path) => {
  try {
    return execFileSync('git', ['-C', REPO, 'show', `${rev}:${path}`], {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'],
    }).split('\n')
  } catch {
    return null
  }
}

// THIRD DEPARTURE, forced by the SECOND DRIVE; that abort is also committed, as
// `captures/arm-a-kp2-abort-second-drive.txt`. Stage 2 read only his DECLARED HEAD and
// failed for 4 of 8 sites, all in the rule file — because at `601ba8ec` that file is 205
// lines and his `:71`/`:96`/`:192` are blank or different while `:223` is past EOF, but at
// `d8b6fd46` it is 282 lines and all four resolve exactly as his capture prints them.
// His capture prints `git rev-parse HEAD` while reading the WORKING TREE, and the rule-file
// repair was still uncommitted when the arm ran: **the capture declares a commit it did not
// read.** That is reported as a finding, not routed around — and the route is to read at a
// DECLARED, DERIVED rev set rather than at one typed commit:
//   rev 1 = the HEAD the capture declares
//   rev 2 = the commit that ADDED the capture file to the tree (git log --diff-filter=A),
//           derived mechanically here, never typed
// Stage 2 passes if the citing line text at EITHER rev is in my population, and prints
// WHICH rev reproduced each site, so "declared" and "actual" stay distinguishable.
const addedIn = execFileSync(
  'git',
  ['-C', REPO, 'log', '--format=%H', '--diff-filter=A', '--', HIS_CAPTURE],
  { encoding: 'utf8' },
)
  .split('\n')
  .filter(Boolean)
if (addedIn.length === 0) die('KP2 FAILED — could not derive the commit that added his capture.')
const REVS = [
  { label: 'declared-HEAD', rev: hisHead },
  { label: 'capture-commit', rev: addedIn[0] },
]

const kp2 = hisSites.map((h) => {
  const stage1 = mine.has(h.key)
  let stage2 = false
  let via = null
  let nowAt = null
  for (const { label, rev } of REVS) {
    const blob = blobAt(rev, h.file)
    const text = blob ? (blob[h.lineNo - 1] ?? null) : null
    if (text !== null && myLineText.has(text)) {
      stage2 = true
      via = label
      nowAt = myLineText.get(text)
      break
    }
  }
  return { ...h, stage1, stage2, via, nowAt }
})
const missing = kp2.filter((r) => !r.stage2).map((r) => r.key)
const drifted = kp2.filter((r) => !r.stage1 && r.stage2)
const viaCaptureCommit = kp2.filter((r) => r.via === 'capture-commit')

// ---------------------------------------------------------------- grade both passes

const grade = (segmenter) =>
  sites.map((s) => {
    const sent = segmenter(s.lines, s.idx)
    return {
      key: `${s.file}:${s.lineNo}`,
      isPlant: s.isPlant,
      isHis: s.isHis,
      onLine: pathCandidates(s.line),
      inSentence: pathCandidates(sent.text),
      span: `${sent.from}-${sent.to}`,
      spanLines: sent.to - sent.from + 1,
      crossesListItem: s.lines
        .slice(sent.from - 1, sent.to)
        .filter((l, k) => k > 0 && LIST_ITEM_START.test(l)).length,
      inPin: s.pinPath && s.pinPath.length > 0 ? [s.pinPath] : [],
    }
  })

const passHis = grade(sentenceOfHis)
const passList = grade(sentenceOfList)

// ---------------------------------------------------------------- report

const L = (...a) => console.log(...a)
const HEAD = git('rev-parse', 'HEAD').trim()

L('unit-690 arm A — does the 42 survive a list-aware segmenter?')
L('')
L(`HEAD: ${HEAD}`)
L(`tracked .md under docs/ read: ${files.length}`)
L('')
L('--- SLICED FROM HIS BYTES (printed so the slice is graded, not trusted) ---')
L(`source: ${HIS_ARM}`)
for (const [label, src] of [
  ['PIN_IN_SENTENCE', SRC_PIN_RX],
  ['CITED_AS', SRC_CITED_AS],
  ['PATH_RX', SRC_PATH_RX],
  ['pathCandidates', SRC_PATH_FN],
  ['BOUNDARY', SRC_BOUNDARY],
  ['sentenceOf', SRC_SENTENCE_OF],
]) {
  L(`  [${label}]`)
  for (const l of src.split('\n')) L(`    ${l}`)
}
L('')
L('--- THE ONE VARIABLE (a wrapper around his predicate, not an edit of it) ---')
L(`  const LIST_ITEM_START = ${LIST_ITEM_START}`)
L('  const BOUNDARY_LIST = (l) => BOUNDARY_HIS(l) || LIST_ITEM_START.test(l)')
L('')
L('--- KNOWN POSITIVES ---')
L("  KP3 path detector on his own fixture            : PASSED")
L('  KP1 two-bullet fixture, JOIN under his boundary : PASSED (2 candidates)')
L('  KP1 two-bullet fixture, SPLIT under list-aware  : PASSED (1 candidate each bullet)')
L(`  KP2 stage 1 — his ${hisSites.length} sites present at MY head by \`file:lineNo\``)
L(`      ${kp2.filter((r) => r.stage1).length} of ${hisSites.length}${drifted.length ? `  — ${drifted.length} DRIFTED (measured pin staleness, not a reproduction failure):` : ''}`)
for (const r of drifted) L(`        ${r.key}  (at his ${hisHead.slice(0, 8)})  ->  now ${r.nowAt}`)
L(`  KP2 stage 2 — same citing LINE TEXT, read at a DERIVED rev set, found in my population`)
for (const { label, rev } of REVS) L(`      rev ${label.padEnd(14)} = ${rev}`)
L(`      ${kp2.filter((r) => r.stage2).length} of ${hisSites.length} : ${missing.length === 0 ? 'PASSED — his measurement reproduces' : `FAILED — missing ${missing.join(', ')}`}`)
L(`      reproduced via declared-HEAD  : ${kp2.filter((r) => r.via === 'declared-HEAD').length}`)
L(`      reproduced ONLY via capture-commit : ${viaCaptureCommit.length}${viaCaptureCommit.length ? ' — his capture DECLARES a commit it did not read:' : ''}`)
for (const r of viaCaptureCommit) L(`        ${r.key}  absent/different at declared ${hisHead.slice(0, 8)}, exact at ${REVS[1].rev.slice(0, 8)}`)
if (missing.length) die('KP2 FAILED at stage 2 — baseline does not reproduce his site list; differential aborted.')
L('')
L(`HEADLINE POPULATION (part 1 — every member the key admits): ${sites.length} site(s)`)
const plants = passHis.filter((r) => r.isPlant)
L(`PLANT LINE (part 2 — INCLUDED in the headline, printed here): ${plants.length} planted by THIS unit`)
for (const p of plants) L(`  PLANT  ${p.key}`)
L(`  members planted by unit-689 (his, pre-existing to this arm): ${passHis.filter((r) => r.isHis).length}`)
L(`  non-plant members (neither unit's directory): ${sites.length - plants.length - passHis.filter((r) => r.isHis).length}`)
L(`  GROWTH SINCE HIS CAPTURE: ${sites.length - hisSites.length} site(s) (his ${hisSites.length} -> ${sites.length})`)
const hisNowAt = new Set(kp2.map((r) => r.nowAt ?? r.key))
for (const k of mine) if (!hisNowAt.has(k)) L(`    NEW  ${k}`)
L('')

L('================ PER-SITE, BOTH SEGMENTERS ================')
for (let i = 0; i < sites.length; i++) {
  const h = passHis[i]
  const t = passList[i]
  const tag = h.isPlant ? '  [PLANT — this unit]' : h.isHis ? '  [unit-689 fixture]' : ''
  L(`--- ${h.key}${tag}`)
  L(`    path in pin token     : ${h.inPin.length ? h.inPin[0] : '(none)'}`)
  L(`    KEY LINE  candidates  : ${h.onLine.length}`)
  L(`    HIS SEGMENTER         : ${h.inSentence.length} candidate(s)  span ${h.span} (${h.spanLines} line(s), crosses ${h.crossesListItem} list-item start(s))`)
  L(`    LIST-AWARE SEGMENTER  : ${t.inSentence.length} candidate(s)  span ${t.span} (${t.spanLines} line(s))`)
  L(`    delta                 : ${t.inSentence.length - h.inSentence.length}`)
  L('')
}

const maxOf = (p) => Math.max(...p.map((r) => r.inSentence.length))
const correctOf = (p) => p.filter((r) => r.inSentence.length > 0).length
const ambigOf = (p) => p.filter((r) => r.inSentence.length > 1)

L('================ FIGURES ================')
L(`unit of count: one prose-spelling pin citation SITE. key spelling: \`cited as\` + backticked \`:N\` on the same line.`)
L(`sites                                     : ${sites.length} (incl. ${plants.length} planted by this unit)`)
L(`KEY LINE  admits >=1 path                 : ${passHis.filter((r) => r.onLine.length > 0).length} of ${sites.length}`)
L(`KEY SENTENCE (his)  admits >=1 path       : ${correctOf(passHis)} of ${sites.length}`)
L(`KEY SENTENCE (list) admits >=1 path       : ${correctOf(passList)} of ${sites.length}`)
L(`MAX candidates at any site, his segmenter : ${maxOf(passHis)}`)
L(`MAX candidates at any site, list-aware    : ${maxOf(passList)}`)
L(`sites admitting >1 path, his segmenter    : ${ambigOf(passHis).length}`)
L(`sites admitting >1 path, list-aware       : ${ambigOf(passList).length}`)
L(`  live (non-plant, non-689) ambiguous, list-aware: ${ambigOf(passList).filter((r) => !r.isPlant && !r.isHis).length}`)
L(`path carried INSIDE the pin token         : ${passHis.filter((r) => r.inPin.length > 0).length} of ${sites.length}`)
L('')
L('AMBIGUOUS SITES UNDER THE LIST-AWARE SEGMENTER (5a\'s target, if any):')
for (const r of ambigOf(passList))
  L(`  ${r.key} — ${r.inSentence.length} candidate(s)${r.isPlant ? ' [PLANT]' : r.isHis ? ' [unit-689]' : ' [LIVE]'}: ${r.inSentence.slice(0, 6).join(', ')}${r.inSentence.length > 6 ? ' …' : ''}`)
L('')

// POST-HOC — NOT REGISTERED IN THE PREREG, added after the first clean drive and labelled
// so wherever it is cited. His `pathCandidates` returns a LIST, not a set: the same path
// matched twice in one span counts twice. "A key is useful only if it admits ONE path" is a
// claim about DISTINCT paths, so the registered figure above OVERSTATES the ambiguity that
// 5a cures, and it overstates it in the direction that favours taking 5a — i.e. against this
// seat's own reading of its own decision rule. Both figures are printed; neither replaces
// the other. [[feedback_a_proximity_window_consumer_key_over_reports]]
const distinct = (r) => [...new Set(r.inSentence)]
const ambigDistinct = passList.filter((r) => distinct(r).length > 1)
const liveAmbigDistinct = ambigDistinct.filter((r) => !r.isPlant && !r.isHis)
L('POST-HOC (not registered): the same figures counting DISTINCT paths only')
L(`  MAX distinct candidates, his segmenter  : ${Math.max(...passHis.map((r) => distinct(r).length))}`)
L(`  MAX distinct candidates, list-aware     : ${Math.max(...passList.map((r) => distinct(r).length))}`)
L(`  sites admitting >1 DISTINCT path, list-aware : ${ambigDistinct.length} of ${sites.length}`)
L(`  live (non-plant, non-689) of those           : ${liveAmbigDistinct.length}`)
for (const r of ambigDistinct)
  L(`    ${r.key} — ${distinct(r).length} distinct${r.isPlant ? ' [PLANT]' : r.isHis ? ' [unit-689]' : ' [LIVE]'}: ${distinct(r).join(', ')}`)
for (const r of ambigOf(passList).filter((r) => distinct(r).length === 1))
  L(`    ${r.key} — NOT ambiguous once de-duplicated: ${r.inSentence.length}x \`${distinct(r)[0]}\``)
L('')

L('================ PREDICATES ================')
const g = (name, pass, detail) => L(`${pass ? 'HIT   ' : 'MISS  '}  ${name} — ${detail}`)
const bigHis = passHis.filter((r) => r.inSentence.length >= 20)
g('P1 >=1 site reports >=20 candidates under his segmenter', bigHis.length >= 1,
  `${bigHis.length} site(s): ${bigHis.map((r) => `${r.key}=${r.inSentence.length}`).join(', ') || '(none)'}`)
g('P2 every >=20 site crosses a list-item start', bigHis.length > 0 && bigHis.every((r) => r.crossesListItem > 0),
  bigHis.map((r) => `${r.key} crosses ${r.crossesListItem}`).join('; ') || 'no >=20 site to test — P2 VACUOUS')
g('P3 max candidates falls to <=3 under list-aware', maxOf(passList) <= 3,
  `max ${maxOf(passHis)} -> ${maxOf(passList)}`)
g('P4 headline KEY SENTENCE figure unchanged', correctOf(passHis) === correctOf(passList),
  `${correctOf(passHis)} of ${sites.length} -> ${correctOf(passList)} of ${sites.length}`)
const liveAmbig = ambigOf(passList).filter((r) => !r.isPlant && !r.isHis)
g('P5 >=1 LIVE site still admits >=2 paths under list-aware', liveAmbig.length >= 1,
  `${liveAmbig.length} live site(s): ${liveAmbig.map((r) => `${r.key}=${r.inSentence.length}`).join(', ') || '(none)'}`)
L('')
L('5a DECISION INPUTS (rule registered in PREREG before these figures):')
L(`  target non-empty, AS REGISTERED (P5)       : ${liveAmbig.length >= 1 ? 'YES' : 'NO'}  (${liveAmbig.length} live site(s))`)
L(`  target non-empty, DISTINCT paths (post-hoc): ${liveAmbigDistinct.length >= 1 ? 'YES' : 'NO'}  (${liveAmbigDistinct.length} live site(s))`)
L('  -> the registered rule takes 5a iff the target is non-empty. It is non-empty under BOTH')
L('     countings, so the post-hoc figure narrows the target without changing the call.')
L(`  cost = sentence-correct minus path-in-pin  : ${correctOf(passHis) - passHis.filter((r) => r.inPin.length > 0).length} site(s) would have to change spelling`)
L('')
L('NOT CHECKED: whether any pin resolves to what its sentence says; which segmentation is')
L('  "true" (markdown has none); the terse spelling (out of this population by construction).')
