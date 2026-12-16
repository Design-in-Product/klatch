#!/usr/bin/env node
// unit-631 — posthoc 2. Posthoc 1 settled that NO pass relocates the byte under the CURRENT
// selection rule, at any cutoff: at `--cutoff 2027-01-01` the pass moved 2,899 lines / 808,749 B
// and the NUL was still in COORDINATION.md afterwards, at offset 428,966 instead of 1,012,580.
//
// That result cuts two ways and this cell exists to separate them:
//
//   (a) Theseus's unit-630 §6 names RELOCATION into `2026-09-to-11.md` as the mechanism. Under the
//       current rule that does not happen, so the reason as written is refuted.
//   (b) But the same run moved the byte 583,614 B CLOSER to the 32,768 B boundary without
//       relocating it, because the pass deletes content that precedes it inside the same file.
//       So his CONCLUSION — "a verdict should not be a function of file length" — survives under a
//       mechanism neither memo named.
//
// The open question (b) leaves: can any pass under a WIDENED reader actually carry the byte across
// the boundary, or does the remaining prefix floor well above it? The byte's own bullet is
// `- **Status (WORK fire, 2026-10-22 ~15:1x):** …`, which parseDate cannot read; so is most of what
// still precedes it. This cell patches a SCRATCH COPY of the pass — never the tool in the repo —
// with one extra fallback arm (`^- **…` + any visible date -> that date) and re-runs it.
//
// REGISTERED BEFORE THIS FILE RAN:
//   R1: under the widened reader at cutoff 2027-01-01, the byte's own bullet (2026-10-22) parses,
//       is older than the cutoff, and is therefore ARCHIVED — so the byte RELOCATES into the out
//       file and COORDINATION.md ends with no NUL at all. If R1 holds, Theseus's named mechanism is
//       true but CONDITIONAL on a widening nobody has made, and the Klatch-side consequence is that
//       curing the §C over-claim would also silently move this byte.
//   R2: the widened pass archives SUBSTANTIALLY more than 2,899 lines (the §C class is ~hundreds of
//       bullets). Figure not registered.
//   R3: the patch is a KNOWN POSITIVE for itself — the patched reader must return a date for the
//       byte's own bullet while the unpatched one returns null, both printed, or this cell is dead.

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

say('# unit-631 posthoc 2 — counterfactual: the same pass under a WIDENED date reader')
say('# driven ' + execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim())
say('# tree ' + run('git', ['rev-parse', 'HEAD'], REPO).text.trim())
say()

const PASS_PATH = join(REPO, 'docs/operations/coordination-archive-pass.mjs')
const passSrc = readFileSync(PASS_PATH, 'utf8')
const coordBuf = readFileSync(join(REPO, 'docs/COORDINATION.md'))
const firstNul = coordBuf.indexOf(0)
const lines = coordBuf.toString('utf8').split('\n')
let acc = 0, nulLine = -1
for (let i = 0; i < lines.length; i++) { acc += Buffer.byteLength(lines[i], 'utf8') + 1; if (acc > firstNul) { nulLine = i; break } }
let blockStart = -1
for (let i = nulLine; i >= 0; i--) if (/^- /.test(lines[i])) { blockStart = i; break }
const bulletLine = lines[blockStart]

// ---- the patch: one extra fallback arm, inserted into a COPY of the tool's source
const ANCHOR = '  return null;\n}'
if (passSrc.indexOf(ANCHOR) === -1) { say('   ANCHOR NOT FOUND — refusing to patch by line number. Cell dead.'); process.exit(1) }
const WIDENED_ARM = `  // unit-631 counterfactual arm (scratch copy only, never the repo's tool):
  m = line.match(/^- \\*\\*.*?([0-9]{4})-([0-9]{2})-([0-9]{2})/);
  if (m) return \`\${m[1]}-\${m[2]}-\${m[3]}\`;
  return null;
}`
const patchedSrc = passSrc.replace(ANCHOR, WIDENED_ARM)
say('## §A — the patch, and its known positive')
say(`   patch applied at the tool's own "return null;}" anchor: ${patchedSrc !== passSrc}`)
say(`   byte's bullet (sanitized, 110 chars): ${JSON.stringify(sanitize(bulletLine).slice(0, 110))}`)
const sliceReader = (src) => {
  const s = src.indexOf('function parseDate(line) {')
  const e = src.indexOf('\n}\n', s)
  // eslint-disable-next-line no-new-func
  return new Function(`${src.slice(s, e + 3)}\n return parseDate;`)()
}
const before = sliceReader(passSrc)(bulletLine)
const afterR = sliceReader(patchedSrc)(bulletLine)
say(`   KP — unpatched reader on that bullet: ${before === null ? 'null' : JSON.stringify(before)}`)
say(`   KP — patched   reader on that bullet: ${afterR === null ? 'null' : JSON.stringify(afterR)}`)
if (before !== null || afterR === null) { say('   CELL DEAD — the patch did not change this bullet\'s readability in the expected direction.'); process.exit(1) }
say()

// ---- run both, same cutoff, same scratch shape
say('## §B — unpatched vs widened, cutoff 2027-01-01, --apply, fresh --out, scratch dir outside the repo')
const archiveRel = 'docs/coordination-archive/2026-09-to-11.md'
const archiveBuf = existsSync(join(REPO, archiveRel)) ? readFileSync(join(REPO, archiveRel)) : Buffer.alloc(0)
const results = {}
for (const [label, src] of [['unpatched (the tool as it stands)', passSrc], ['widened (counterfactual)', patchedSrc]]) {
  const dir = mkdtempSync(join(tmpdir(), 'unit631ph2-'))
  mkdirSync(join(dir, 'docs/coordination-archive'), { recursive: true })
  mkdirSync(join(dir, 'tool'), { recursive: true })
  writeFileSync(join(dir, 'docs/COORDINATION.md'), coordBuf)
  writeFileSync(join(dir, archiveRel), archiveBuf)
  const toolPath = join(dir, 'tool/pass.mjs')
  writeFileSync(toolPath, src)
  const OUT = 'docs/coordination-archive/unit631-ph2-out.md'
  const r = run('node', [toolPath, '--cutoff', '2027-01-01', '--out', OUT, '--apply'], dir)
  const after = readFileSync(join(dir, 'docs/COORDINATION.md'))
  const outBuf = existsSync(join(dir, OUT)) ? readFileSync(join(dir, OUT)) : Buffer.alloc(0)
  const archived = (r.text.match(/Total archived lines: ([0-9]+)/) ?? [])[1]
  results[label] = { size: after.length, nul: after.indexOf(0), outNul: outBuf.indexOf(0), archived, rc: r.rc }
  say(`   --- ${label}   rc=${r.rc}`)
  say(`      total archived lines: ${archived}    out file ${outBuf.length} B    new COORDINATION.md ${after.length} B`)
  say(`      NUL in rewritten COORDINATION.md: ${after.indexOf(0) !== -1}  (offset ${after.indexOf(0)})`)
  say(`      NUL in the written archive:       ${outBuf.indexOf(0) !== -1}  (offset ${outBuf.indexOf(0)})`)
  say(`      RELOCATED: ${after.indexOf(0) === -1 && outBuf.indexOf(0) !== -1}`)
  if (after.indexOf(0) !== -1) say(`      offset vs the 32,768 B boundary: ${after.indexOf(0)} -> ${after.indexOf(0) < 32768 ? 'INSIDE THE PREFIX — a classification-keyed verdict would flip' : `still ${(after.indexOf(0) / 32768).toFixed(1)}x past it`}`)
  if (outBuf.indexOf(0) !== -1) say(`      in the archive file, offset vs boundary: ${outBuf.indexOf(0)} -> ${outBuf.indexOf(0) < 32768 ? 'INSIDE THE PREFIX' : `${(outBuf.indexOf(0) / 32768).toFixed(1)}x past it`}`)
  say(`      repo's own COORDINATION.md unchanged: ${readFileSync(join(REPO, 'docs/COORDINATION.md')).length === coordBuf.length}`)
  say()
}

say('## §C — what the pair says')
say(`   live file today:              first NUL at ${firstNul}`)
for (const [k, v] of Object.entries(results)) say(`   ${k.padEnd(36)} first NUL at ${v.nul === -1 ? 'GONE (relocated)' : v.nul}   archived lines ${v.archived}`)
say('   Neither arm is a claim about what anyone WILL do. The pair measures whether the hazard')
say('   Theseus named is reachable by the mechanism he named (relocation) or by a different one')
say('   (the pass shortening what precedes the byte in the same file) — and whether the boundary is')
say('   reachable at all under either.')
say()
say('# posthoc 2 complete')
mkdirSync(join(REPO, 'docs/research/unit-631thresholdshapeandarchivereach-2026-12-16/captures'), { recursive: true })
writeFileSync(join(REPO, 'docs/research/unit-631thresholdshapeandarchivereach-2026-12-16/captures/posthoc2-widened-reader.txt'), out.join('\n') + '\n')
