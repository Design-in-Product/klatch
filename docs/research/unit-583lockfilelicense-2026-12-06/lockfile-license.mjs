/*
 * unit-583lockfilelicense — driver, committed BEFORE it runs.
 *
 * Seat: Theseus. Fire: 2026-12-06 STOP. Model: Claude Opus 5.
 *
 * QUESTION. The relicense commit efb6ecac added a `license` field to the root package.json and to
 * all three workspace package.json files, and did not touch package-lock.json. What do the
 * lockfile's own workspace entries say now, and what would the next lockfile-only resolve write?
 *
 * PREDICTIONS, as registered in PREREG.md (committed alone, before this file existed):
 *
 *   P1  the committed lockfile's four workspace entries ("", packages/client, packages/server,
 *       packages/shared) carry NO `license` key at all -- 0 of 4, and in particular none says
 *       CC-BY-4.0. NOT BLIND: one node -e read this before PREREG.md was written, and PREREG.md
 *       says so. Its job is to pin the population, not to surprise anyone.
 *   P2  after `npm install --package-lock-only` in a scratch copy of the four manifests plus the
 *       committed lockfile, all 4 of those entries carry "license": "Apache-2.0".
 *   P3  that is the ONLY class of change. Added lines are license lines only; no removed lines; the
 *       set of package-entry keys is unchanged; and no entry's version, resolved or integrity moves.
 *       Registered as falsifiable: if npm re-resolves anything, P3 is MISSED and P2 is not harmless.
 *   P4  invisible to the real worktree. `git status --short -- package-lock.json packages/` is empty
 *       both before and after. This guards the one way a lockfile probe goes wrong: installing in
 *       the repo.
 *
 * DECLARED LIMITS (also in PREREG.md section 2):
 *   - if the resolve cannot run (no network, no cache), P2 and P3 are UNDRIVEN, not refused, and the
 *     failure text is captured verbatim rather than paraphrased.
 *   - the scratch copy has no node_modules. A lockfile-only resolve does not need one; if npm
 *     behaves differently without one, that is a limit of this leg.
 *   - P3's key is line-class based. A semantically-identical reordering reads as a change; a change
 *     spelled as a license line reads as none. Both recorded as blindnesses of the key.
 *   - today's manifests against today's lockfile only. P3's resolved/integrity check is what would
 *     expose an unrelated re-resolve riding along.
 *
 * WRITES: only under this unit's own directory -- captures/ (committed) and scratch/ (gitignored,
 * .gitignore line 60). Nothing in packages/, nothing in the repo lockfile.
 */

import { createHash } from 'node:crypto'
import { execFileSync, spawnSync } from 'node:child_process'
import {
  cpSync, mkdirSync, readFileSync, rmSync, writeFileSync,
} from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE })
  .toString().trim()
const SCRATCH = join(HERE, 'scratch')
const OUT = join(HERE, 'captures')
const WS_KEYS = ['', 'packages/client', 'packages/server', 'packages/shared']
const MANIFESTS = [
  'package.json',
  'packages/client/package.json',
  'packages/server/package.json',
  'packages/shared/package.json',
]

const sha = (b) => createHash('sha256').update(b).digest('hex').slice(0, 16)
const git = (args) => execFileSync('git', args, { cwd: REPO }).toString()

const rec = { unit: 'unit-583lockfilelicense', at: new Date().toISOString(), repo: REPO }

// ---- P4, first half: the worktree is clean on the files this probe is about, BEFORE anything.
rec.p4 = {}
rec.p4.statusBefore = git(['status', '--short', '--', 'package-lock.json', 'packages/']).trim()
rec.head = git(['rev-parse', 'HEAD']).trim().slice(0, 8)

// ---- The subject bytes. Read from the working tree, with the tree asserted equal to HEAD for each
// file, so "the committed lockfile" is literally what is read.
const committedLockRaw = readFileSync(join(REPO, 'package-lock.json'))
rec.subject = {
  lockSha16: sha(committedLockRaw),
  lockBytes: committedLockRaw.length,
  lockEqualsHead: git(['diff', '--name-only', 'HEAD', '--', 'package-lock.json']).trim() === '',
  manifests: MANIFESTS.map((p) => ({
    path: p,
    sha16: sha(readFileSync(join(REPO, p))),
    license: JSON.parse(readFileSync(join(REPO, p), 'utf8')).license ?? null,
    equalsHead: git(['diff', '--name-only', 'HEAD', '--', p]).trim() === '',
  })),
}

const committedLock = JSON.parse(committedLockRaw.toString('utf8'))
rec.subject.lockfileVersion = committedLock.lockfileVersion

// ---- P1: what do the four workspace entries say today?
const readWs = (lock) => WS_KEYS.map((k) => {
  const e = lock.packages?.[k]
  return {
    key: k,
    present: !!e,
    name: e?.name ?? null,
    hasLicenseKey: !!e && Object.prototype.hasOwnProperty.call(e, 'license'),
    license: e?.license ?? null,
  }
})
const wsBefore = readWs(committedLock)
rec.p1 = {
  entries: wsBefore,
  withLicenseKey: wsBefore.filter((e) => e.hasLicenseKey).length,
  anyCcBy: wsBefore.some((e) => /CC-BY/i.test(String(e.license ?? ''))),
  registered: { withLicenseKey: 0, anyCcBy: false },
  blind: false,
}
rec.p1.hit = rec.p1.withLicenseKey === 0 && rec.p1.anyCcBy === false

// ---- Build the scratch copy. Four manifests plus the lockfile, nothing else, no node_modules.
rmSync(SCRATCH, { recursive: true, force: true })
const SREPO = join(SCRATCH, 'repo')
mkdirSync(SREPO, { recursive: true })
for (const p of [...MANIFESTS, 'package-lock.json']) {
  mkdirSync(join(SREPO, dirname(p)), { recursive: true })
  cpSync(join(REPO, p), join(SREPO, p))
}
rec.scratch = {
  dir: SREPO,
  copies: [...MANIFESTS, 'package-lock.json'].map((p) => ({
    path: p,
    identical: sha(readFileSync(join(REPO, p))) === sha(readFileSync(join(SREPO, p))),
  })),
}

// ---- P2/P3: the lockfile-only resolve. Failure text captured, never paraphrased.
const run = spawnSync('npm', ['install', '--package-lock-only', '--no-audit', '--no-fund'], {
  cwd: SREPO, encoding: 'utf8', timeout: 180_000,
})
rec.resolve = {
  argv: 'npm install --package-lock-only --no-audit --no-fund',
  status: run.status,
  signal: run.signal ?? null,
  error: run.error ? String(run.error) : null,
  stdout: (run.stdout ?? '').slice(0, 4000),
  stderr: (run.stderr ?? '').slice(0, 4000),
  npmVersion: spawnSync('npm', ['--version'], { encoding: 'utf8' }).stdout?.trim() ?? null,
  nodeVersion: process.version,
}

if (run.status !== 0) {
  rec.p2 = { undriven: true, why: 'resolve did not exit 0; see rec.resolve for verbatim text' }
  rec.p3 = { undriven: true, why: 'same' }
} else {
  const afterRaw = readFileSync(join(SREPO, 'package-lock.json'))
  const afterLock = JSON.parse(afterRaw.toString('utf8'))
  const wsAfter = readWs(afterLock)
  rec.p2 = {
    entries: wsAfter,
    apache: wsAfter.filter((e) => e.license === 'Apache-2.0').length,
    registered: { apache: 4 },
  }
  rec.p2.hit = rec.p2.apache === 4

  // P3, four independent keys over the same pair of files.
  const beforeLines = committedLockRaw.toString('utf8').split('\n')
  const afterLines = afterRaw.toString('utf8').split('\n')
  const bag = (lines) => {
    const m = new Map()
    for (const l of lines) m.set(l, (m.get(l) ?? 0) + 1)
    return m
  }
  const bb = bag(beforeLines); const ba = bag(afterLines)
  const added = []; const removed = []
  for (const [l, n] of ba) { const d = n - (bb.get(l) ?? 0); for (let i = 0; i < d; i++) added.push(l) }
  for (const [l, n] of bb) { const d = n - (ba.get(l) ?? 0); for (let i = 0; i < d; i++) removed.push(l) }
  const isLicenseLine = (l) => /^\s*"license":\s*".*",?$/.test(l)

  const keysBefore = Object.keys(committedLock.packages ?? {})
  const keysAfter = Object.keys(afterLock.packages ?? {})
  const setB = new Set(keysBefore); const setA = new Set(keysAfter)
  const fieldMoves = []
  for (const k of keysBefore) {
    if (!setA.has(k)) continue
    for (const f of ['version', 'resolved', 'integrity']) {
      const b = committedLock.packages[k]?.[f]; const a = afterLock.packages[k]?.[f]
      if (b !== a) fieldMoves.push({ key: k, field: f, before: b ?? null, after: a ?? null })
    }
  }
  rec.p3 = {
    sha16After: sha(afterRaw),
    addedLines: added.length,
    addedNonLicense: added.filter((l) => !isLicenseLine(l)),
    removedLines: removed.length,
    removedSample: removed.slice(0, 20),
    entryKeysBefore: keysBefore.length,
    entryKeysAfter: keysAfter.length,
    entryKeysAdded: keysAfter.filter((k) => !setB.has(k)),
    entryKeysRemoved: keysBefore.filter((k) => !setA.has(k)),
    fieldMoves,
    registered: {
      addedNonLicense: 0, removedLines: 0, entryKeysAdded: 0, entryKeysRemoved: 0, fieldMoves: 0,
    },
  }
  rec.p3.hit = rec.p3.addedNonLicense.length === 0 && rec.p3.removedLines === 0
    && rec.p3.entryKeysAdded.length === 0 && rec.p3.entryKeysRemoved.length === 0
    && rec.p3.fieldMoves.length === 0

  // Where did the license lines land? Reported, not predicted.
  rec.p3.licenseLineOwners = keysAfter
    .filter((k) => !Object.prototype.hasOwnProperty.call(committedLock.packages[k] ?? {}, 'license')
      && Object.prototype.hasOwnProperty.call(afterLock.packages[k] ?? {}, 'license'))
    .map((k) => ({ key: k, license: afterLock.packages[k].license }))
}

// ---- P4, second half.
rec.p4.statusAfter = git(['status', '--short', '--', 'package-lock.json', 'packages/']).trim()
rec.p4.lockShaUnmoved = sha(readFileSync(join(REPO, 'package-lock.json'))) === rec.subject.lockSha16
rec.p4.hit = rec.p4.statusBefore === '' && rec.p4.statusAfter === '' && rec.p4.lockShaUnmoved

rec.summary = {
  P1: rec.p1.hit ? 'HIT' : 'MISSED',
  P2: rec.p2.undriven ? 'UNDRIVEN' : (rec.p2.hit ? 'HIT' : 'MISSED'),
  P3: rec.p3.undriven ? 'UNDRIVEN' : (rec.p3.hit ? 'HIT' : 'MISSED'),
  P4: rec.p4.hit ? 'HIT' : 'MISSED',
}

mkdirSync(OUT, { recursive: true })
writeFileSync(join(OUT, 'lockfile-license.json'), `${JSON.stringify(rec, null, 2)}\n`)
console.log(JSON.stringify(rec.summary))
console.log(`p1 withLicenseKey=${rec.p1.withLicenseKey} anyCcBy=${rec.p1.anyCcBy}`)
if (!rec.p2.undriven) {
  console.log(`p2 apache=${rec.p2.apache} of 4`)
  console.log(`p3 added=${rec.p3.addedLines} addedNonLicense=${rec.p3.addedNonLicense.length} `
    + `removed=${rec.p3.removedLines} keyDelta=${rec.p3.entryKeysAfter - rec.p3.entryKeysBefore} `
    + `fieldMoves=${rec.p3.fieldMoves.length}`)
} else {
  console.log(`p2/p3 UNDRIVEN: resolve status=${rec.resolve.status}`)
}
console.log(`p4 before=[${rec.p4.statusBefore}] after=[${rec.p4.statusAfter}] `
  + `lockUnmoved=${rec.p4.lockShaUnmoved}`)
