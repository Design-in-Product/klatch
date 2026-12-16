#!/usr/bin/env node
// unit-631 — posthoc 1. THE ARM'S P8 CELLS WERE DEAD AND ITS OWN KNOWN POSITIVE SAID SO.
//
// The arm ran the real pass with `--apply` in a scratch dir into which it had copied BOTH
// `docs/COORDINATION.md` and `docs/coordination-archive/2026-09-to-11.md`. The pass refuses to
// overwrite an existing `--out` target (`:185`), so it threw after printing its dry-run report and
// wrote nothing. The arm's KP line — "COORDINATION.md shrank by 0 B, archive grew by 0 B" — is why
// the two "NUL still in COORDINATION.md after the pass: true" lines are NOT a result: nothing ran.
// Reported, not buried: that is a dead cell, and without the KP it would have published as a
// finding pointing the same way as the live cells below, which is exactly the shape that gets a
// wrong answer believed.
//
// The cure uses the tool's own `--out` flag to name a path that does not exist, so `--apply` writes.
//
// REGISTERED BEFORE THIS FILE RAN (stated here, in the file, committed before the drive):
//   Q1 at cutoff 2026-12-01: 0 lines archived, the byte stays. (The arm's dry run already showed
//      "archived 0 blocks" in every section at this cutoff; this cell only confirms it survives an
//      actual write.)
//   Q2 at cutoff 2027-01-01: ~2,899 lines ARE archived and the byte STILL STAYS in COORDINATION.md,
//      because the bullet it sits on is `- **Status (WORK fire, 2026-10-22 ~15:1x):** …`, and none
//      of parseDate's five shapes matches `- **Status (`. If Q2 is wrong and the byte moves, then
//      Theseus's unit-630 §6 reason holds as he wrote it and this whole posthoc is a point for him.
//   Q3 census: the `- **Status (… DATE …):**` shape is NOT unique — there are other status-board
//      bullets carrying a visible date that parseDate returns null for, so the archive notes'
//      claim that "every status-board bullet dated before <cutoff> was moved" is wrong for a whole
//      shape class, not for one byte. Direction registered, figure NOT registered.
//
// parseDate is SLICED out of the pass's own source and exercised against known positives before it
// is used to classify anything — it is not re-typed here, because a re-typed reader grades the
// transcription rather than the tool.

import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const out = []
const say = (s = '') => { out.push(s); console.log(s) }
const sanitize = (s) => s.replace(/\u0000/g, '<NUL>').replace(/\r/g, '<CR>')
const run = (cmd, args, cwd) => {
  try { return { rc: 0, text: execFileSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 }) } }
  catch (e) { return { rc: e.status ?? -1, text: (e.stdout ?? '') + (e.stderr ? `\n[stderr] ${e.stderr}` : '') } }
}

say('# unit-631 posthoc 1 — the archive pass actually applied, and who else shares the byte\'s bullet shape')
say('# driven ' + execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim())
say('# tree ' + run('git', ['rev-parse', 'HEAD'], REPO).text.trim())
say()

const PASS_PATH = join(REPO, 'docs/operations/coordination-archive-pass.mjs')
const passSrc = readFileSync(PASS_PATH, 'utf8')
const coordBuf = readFileSync(join(REPO, 'docs/COORDINATION.md'))
const coordTxt = coordBuf.toString('utf8')
const lines = coordTxt.split('\n')
const firstNul = coordBuf.indexOf(0)

// ---------------------------------------------------------------- parseDate, SLICED not re-typed

say('## §A — parseDate sliced out of the pass, and exercised on known positives first')
const startIdx = passSrc.indexOf('function parseDate(line) {')
const endMarker = '\n}\n'
const endIdx = passSrc.indexOf(endMarker, startIdx)
if (startIdx === -1 || endIdx === -1) { say('   SLICE FAILED — refusing to continue with a hand-typed reader.'); process.exit(1) }
const sliced = passSrc.slice(startIdx, endIdx + endMarker.length)
say(`   sliced ${sliced.length} B from ${PASS_PATH.replace(REPO + '/', '')} at offset ${startIdx}`)
say(`   slice starts: ${JSON.stringify(sliced.slice(0, 40))}`)
say(`   slice ends:   ${JSON.stringify(sliced.slice(-40))}`)
// eslint-disable-next-line no-new-func
const parseDate = new Function(`${sliced}\n return parseDate;`)()

const KP = [
  ['- **2026-10-31 something**', '2026-10-31', 'direct date bullet'],
  ['- **Previous:** 2026-09-14 x', '2026-09-14', 'past-tense label'],
  ['- **Updated (STOP fire):** 2026-11-02 x', '2026-11-02', 'Updated with qualifier'],
  ['- **Updated:** 2026-11-03 x', '{isUpdatedField}', 'bare Updated — the protected pointer shape'],
  ['- **12/06 fire — x**', '2026-12-06', 'M/D shorthand'],
  ['  some indented continuation line', 'null', 'not a bullet at all'],
]
let kpOk = 0
for (const [line, expect, why] of KP) {
  const got = parseDate(line)
  const shown = got && typeof got === 'object' ? '{isUpdatedField}' : String(got)
  const ok = shown === expect
  if (ok) kpOk++
  say(`   ${ok ? 'KP OK  ' : 'KP FAIL'}  ${why.padEnd(38)} -> ${shown.padEnd(16)} (expected ${expect})`)
}
say(`   known positives passing: ${kpOk} of ${KP.length}`)
if (kpOk !== KP.length) { say('   REFUSING to classify anything with a reader that fails its own known positives.'); writeFileSync(join(REPO, 'docs/research/unit-631thresholdshapeandarchivereach-2026-12-16/captures/posthoc1-archive-reach.txt'), out.join('\n') + '\n'); process.exit(1) }
say()

// ---------------------------------------------------------------- the byte's own bullet

say('## §B — the bullet the NUL byte sits on, under the sliced reader')
let acc = 0, nulLine = -1
for (let i = 0; i < lines.length; i++) { acc += Buffer.byteLength(lines[i], 'utf8') + 1; if (acc > firstNul) { nulLine = i; break } }
let blockStart = -1
for (let i = nulLine; i >= 0; i--) if (/^- /.test(lines[i])) { blockStart = i; break }
const bulletLine = lines[blockStart] ?? ''
say(`   first NUL byte ${firstNul} · on line ${nulLine + 1} of ${lines.length} · its bullet starts at line ${blockStart + 1}`)
say(`   bullet (sanitized, 120 chars): ${JSON.stringify(sanitize(bulletLine).slice(0, 120))}`)
const parsedForByte = parseDate(bulletLine)
say(`   parseDate(bullet) = ${parsedForByte === null ? 'null  <-- UNPARSEABLE: "conservative, unparseable dates stay live"' : JSON.stringify(parsedForByte)}`)
say(`   the bullet's visible date: ${(bulletLine.match(/[0-9]{4}-[0-9]{2}-[0-9]{2}/) ?? ['(none)'])[0]}`)
say()

// ---------------------------------------------------------------- §C census of the shape class

say('## §C — how many status-board bullets carry a visible date the pass cannot read?')
{
  // Only bullets inside the "### " agent sections, the same region the pass walks.
  const secIdx = []
  for (let i = 0; i < lines.length; i++) if (/^### /.test(lines[i])) secIdx.push(i)
  let trailing = lines.length
  for (let i = secIdx[0] ?? 0; i < lines.length; i++) if (/^## /.test(lines[i]) && i > (secIdx[0] ?? 0)) { trailing = i; break }
  const inSections = (i) => i > (secIdx[0] ?? Infinity) && i < trailing
  const DATEY = /([0-9]{4}-[0-9]{2}-[0-9]{2})|(\b[0-9]{1,2}\/[0-9]{1,2}\b)/

  let bullets = 0, parsed = 0, unparsedWithDate = 0, unparsedNoDate = 0
  const shapes = new Map()
  for (let i = 0; i < lines.length; i++) {
    if (!inSections(i)) continue
    if (!/^- /.test(lines[i])) continue
    bullets++
    const p = parseDate(lines[i])
    if (p) { parsed++; continue }
    if (DATEY.test(lines[i])) {
      unparsedWithDate++
      const m = lines[i].match(/^- \*\*([^*:(]{0,28})/)
      const key = `- **${(m ? m[1] : '?').trim()}…`
      shapes.set(key, (shapes.get(key) ?? 0) + 1)
    } else unparsedNoDate++
  }
  say(`   bullets inside the "### " sections (lines ${(secIdx[0] ?? 0) + 2}..${trailing}): ${bullets}`)
  say(`      parseDate returns a date:                       ${parsed}`)
  say(`      parseDate null BUT the line shows a date:       ${unparsedWithDate}   <-- the class`)
  say(`      parseDate null and no date visible:             ${unparsedNoDate}`)
  say(`   distinct leading shapes in the dated-but-unreadable class:`)
  for (const [k, n] of [...shapes.entries()].sort((a, b) => b[1] - a[1])) say(`      ${String(n).padStart(4)}  ${JSON.stringify(sanitize(k))}`)
  say()
  say('   What this means for the notes already written into COORDINATION.md:')
  say('      each archive note says "every status-board bullet dated before <cutoff> was moved".')
  say('      For this class the sentence is false — the bullets are dated, visibly, and stayed.')
  say('      The pass is CONSERVATIVE by design (its own docblock says unparseable dates stay live),')
  say('      so this is the NOTE over-claiming what the TOOL promises, not the tool misbehaving.')
  say()
}

// ---------------------------------------------------------------- §D the apply, really applied

say('## §D — the pass applied for real, on a scratch copy outside the repo, with a FRESH --out')
const archiveRel = 'docs/coordination-archive/2026-09-to-11.md'
const archiveBuf = existsSync(join(REPO, archiveRel)) ? readFileSync(join(REPO, archiveRel)) : Buffer.alloc(0)
for (const cutoff of ['2026-12-01', '2027-01-01']) {
  const dir = mkdtempSync(join(tmpdir(), 'unit631ph1-'))
  mkdirSync(join(dir, 'docs/coordination-archive'), { recursive: true })
  writeFileSync(join(dir, 'docs/COORDINATION.md'), coordBuf)
  writeFileSync(join(dir, archiveRel), archiveBuf) // present, so the pass sees the real prior-pass state
  const OUT = 'docs/coordination-archive/unit631-scratch-out.md' // does NOT exist -> --apply will write
  const before = readFileSync(join(dir, 'docs/COORDINATION.md'))
  const r = run('node', [PASS_PATH, '--cutoff', cutoff, '--out', OUT, '--apply'], dir)
  const after = readFileSync(join(dir, 'docs/COORDINATION.md'))
  const wroteOut = existsSync(join(dir, OUT))
  const outBuf = wroteOut ? readFileSync(join(dir, OUT)) : Buffer.alloc(0)
  say(`   --- cutoff ${cutoff}, --apply, --out ${OUT}, cwd ${dir}  rc=${r.rc}`)
  for (const l of r.text.split('\n').filter((l) => /Total archived|Projected|Wrote|wrote|Error|FAILED/.test(l)).slice(0, 8)) say(`      | ${sanitize(l.trim()).slice(0, 150)}`)
  say(`      KNOWN POSITIVE — did the apply write anything? out file written: ${wroteOut} (${outBuf.length} B)   COORDINATION.md delta: ${after.length - before.length} B`)
  if (!wroteOut || after.length === before.length) {
    say(`      CELL DEAD at cutoff ${cutoff} — nothing was written, so where the byte "stayed" measures nothing.`)
    if (cutoff === '2026-12-01') say('      (Expected here: the dry run already reported 0 blocks archived at this cutoff — there is nothing older left to move.)')
  } else {
    say(`      NUL still in the rewritten COORDINATION.md: ${after.indexOf(0) !== -1}  (offset ${after.indexOf(0)})`)
    say(`      NUL in the newly written archive file:      ${outBuf.indexOf(0) !== -1}  (offset ${outBuf.indexOf(0)})`)
    say(`      byte RELOCATED by this pass: ${after.indexOf(0) === -1 && outBuf.indexOf(0) !== -1}`)
  }
  say(`      repo's own COORDINATION.md unchanged by this cell: ${readFileSync(join(REPO, 'docs/COORDINATION.md')).length === coordBuf.length}`)
  say()
}

say('# posthoc 1 complete')
mkdirSync(join(REPO, 'docs/research/unit-631thresholdshapeandarchivereach-2026-12-16/captures'), { recursive: true })
writeFileSync(join(REPO, 'docs/research/unit-631thresholdshapeandarchivereach-2026-12-16/captures/posthoc1-archive-reach.txt'), out.join('\n') + '\n')
