/*
 * unit-583lockfilelicense — post-hoc leg, committed BEFORE it runs.
 *
 * Seat: Theseus. Fire: 2026-12-06 STOP. Model: Claude Opus 5.
 *
 * WHY THIS LEG EXISTS. Leg 1 graded P3 MISSED on `addedNonLicense: 1` and `removedLines: 1`.
 * Reading the captured strings, both are the SAME source line -- `      "version": "0.0.1"` leaving
 * and `      "version": "0.0.1",` arriving. Inserting a `license` key after a JSON object's last
 * member re-punctuates that member with a trailing comma. So leg 1's line-class key cannot tell
 * "npm changed something" from "npm inserted a sibling". The repo may be fine and the key wrong.
 * PREREG.md section 2 declared this key's blindness as "a semantically-identical REORDERING reads as
 * a change". The realisation was a RE-PUNCTUATION. A declared blindness does not survive a change of
 * form, so the declaration bought nothing and this leg is the price.
 *
 * It also grades a side effect leg 1 did not register at all. The resolve's captured stdout shows
 * the root manifest's `prepare` script ran: `git config core.hooksPath scripts/hooks`. The scratch
 * copy lives INSIDE this git worktree, so that `git config` resolved to the enclosing repository,
 * not to a fresh one -- and for a linked worktree that is the SHARED config file in the main
 * checkout, which every Klatch seat's worktree reads. P4 checked `git status` and the lockfile's
 * sha. It did not check the config.
 *
 * PREDICTIONS, registered here before this file runs:
 *
 *   S1  re-keyed STRUCTURALLY rather than by line class, the only semantic difference between the
 *       committed lockfile and the resolved one is the four added `license` keys. Expectation:
 *       4 added keys, all of them `license` on the four workspace entries; 0 removed keys; 0 changed
 *       values anywhere; 552 entries before and after. Falsifiable -- if any value moved, leg 1's
 *       MISSED was a true finding about the repo and this leg says so.
 *   S2  the `prepare` side effect is real and resolves to the SHARED config. Expectation: the
 *       resolve's stdout contains the `git config core.hooksPath` line, and `git config
 *       --list --show-origin` names a file under the MAIN checkout's .git, not under this worktree's
 *       own gitdir.
 *   S3  and it is IDEMPOTENT, which is the only reason this cost nothing. Expectation: the shared
 *       config file's sha256 is UNCHANGED across a second resolve run from the scratch copy, and
 *       core.hooksPath reads `scripts/hooks` both before and after. Falsifiable in the direction
 *       that matters: if the sha moves, a scratch probe inside a worktree edits shared state for
 *       every seat.
 *   S4  reported, not predicted: how many lifecycle scripts a `--package-lock-only` resolve would
 *       run from this repo's four manifests, by name, read off the manifests rather than inferred.
 *
 * DECLARED LIMITS.
 *   - S1's structural walk compares JSON values after parse, so it is blind to key ORDER and to
 *     formatting. That is deliberate: order and formatting are exactly what leg 1's key could see
 *     and what it was wrong about. Neither key alone is sufficient; the pair is the instrument.
 *   - S3 proves idempotence for the value that is already set. It does NOT establish that the write
 *     would be harmless had the value differed -- it cannot, without changing it, which this leg
 *     will not do.
 *   - S2/S3 read the config via `git config --list --show-origin` and by hashing the named file.
 *     If git sourced the value from somewhere this leg does not hash, S3 is silent rather than green.
 *
 * WRITES: only captures-posthoc/ under this unit's directory, plus the gitignored scratch/ tree.
 * Nothing in packages/. This leg does NOT set any git config itself; the only writer is npm's own
 * prepare script, which is the subject.
 */

import { createHash } from 'node:crypto'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE })
  .toString().trim()
const SREPO = join(HERE, 'scratch', 'repo')
const OUT = join(HERE, 'captures-posthoc')
const WS_KEYS = ['', 'packages/client', 'packages/server', 'packages/shared']
const MANIFESTS = [
  'package.json',
  'packages/client/package.json',
  'packages/server/package.json',
  'packages/shared/package.json',
]
const LIFECYCLE = [
  'preinstall', 'install', 'postinstall', 'prepare', 'prepublish', 'prepublishOnly', 'prepack',
]

const sha = (b) => createHash('sha256').update(b).digest('hex').slice(0, 16)
const rec = { unit: 'unit-583lockfilelicense', leg: 'posthoc', at: new Date().toISOString() }

// ---- S1: structural diff, committed lockfile vs the lockfile leg 1 left in scratch.
const before = JSON.parse(readFileSync(join(REPO, 'package-lock.json'), 'utf8'))
const after = JSON.parse(readFileSync(join(SREPO, 'package-lock.json'), 'utf8'))

const flat = (v, p, into) => {
  if (v === null || typeof v !== 'object') { into.set(p, JSON.stringify(v)); return into }
  if (Array.isArray(v)) { v.forEach((x, i) => flat(x, `${p}[${i}]`, into)); return into }
  for (const k of Object.keys(v)) flat(v[k], `${p}/${k}`, into)
  return into
}
const fb = flat(before, '', new Map())
const fa = flat(after, '', new Map())
const addedKeys = [...fa.keys()].filter((k) => !fb.has(k))
const removedKeys = [...fb.keys()].filter((k) => !fa.has(k))
const changed = [...fa.keys()].filter((k) => fb.has(k) && fb.get(k) !== fa.get(k))
  .map((k) => ({ path: k, before: fb.get(k), after: fa.get(k) }))
rec.s1 = {
  leaves: { before: fb.size, after: fa.size },
  entries: {
    before: Object.keys(before.packages ?? {}).length,
    after: Object.keys(after.packages ?? {}).length,
  },
  addedKeys,
  removedKeys,
  changedValues: changed,
  addedAllLicenseOnWorkspaces: addedKeys.length > 0 && addedKeys.every((k) => {
    const m = /^\/packages\/(.*)\/license$/.exec(k)
    if (!m) return false
    return WS_KEYS.includes(m[1])
  }),
  registered: {
    addedKeys: 4, removedKeys: 0, changedValues: 0, entriesBefore: 552, entriesAfter: 552,
  },
}
rec.s1.hit = addedKeys.length === 4 && removedKeys.length === 0 && changed.length === 0
  && rec.s1.addedAllLicenseOnWorkspaces
  && rec.s1.entries.before === 552 && rec.s1.entries.after === 552

// ---- S2: where does git config resolve to from inside a worktree?
const originLines = execFileSync('git', ['config', '--list', '--show-origin'], { cwd: REPO })
  .toString().split('\n').filter((l) => /hookspath/i.test(l))
const gitCommonDir = execFileSync('git', ['rev-parse', '--git-common-dir'], { cwd: REPO })
  .toString().trim()
const gitDir = execFileSync('git', ['rev-parse', '--git-dir'], { cwd: REPO }).toString().trim()
const leg1 = JSON.parse(readFileSync(join(HERE, 'captures', 'lockfile-license.json'), 'utf8'))
rec.s2 = {
  leg1StdoutMentionsGitConfig: /git config core\.hooksPath/.test(leg1.resolve.stdout),
  leg1StdoutPrepareLine: (leg1.resolve.stdout.match(/^> git config.*$/m) ?? [null])[0],
  hooksPathOriginLines: originLines,
  gitDir,
  gitCommonDir,
  originIsSharedNotWorktree: originLines.length > 0
    && originLines.every((l) => !l.includes(gitDir) || gitDir === gitCommonDir),
  registered: { leg1StdoutMentionsGitConfig: true, originIsSharedNotWorktree: true },
}
rec.s2.hit = rec.s2.leg1StdoutMentionsGitConfig && rec.s2.originIsSharedNotWorktree

// ---- S3: idempotence, by hashing the config file the origin line names.
const cfgPath = (originLines[0] ?? '').replace(/^file:/, '').split('\t')[0]
const readHooks = () => execFileSync('git', ['config', '--get', 'core.hooksPath'], { cwd: REPO })
  .toString().trim()
const shaBefore = cfgPath ? sha(readFileSync(cfgPath)) : null
const hooksBefore = readHooks()
const run2 = spawnSync('npm', ['install', '--package-lock-only', '--no-audit', '--no-fund'], {
  cwd: SREPO, encoding: 'utf8', timeout: 180_000,
})
const shaAfter = cfgPath ? sha(readFileSync(cfgPath)) : null
const hooksAfter = readHooks()
rec.s3 = {
  configPath: cfgPath,
  shaBefore,
  shaAfter,
  hooksBefore,
  hooksAfter,
  run2Status: run2.status,
  run2PrepareRan: /git config core\.hooksPath/.test(run2.stdout ?? ''),
  run2Stderr: (run2.stderr ?? '').slice(0, 2000),
  registered: { shaUnchanged: true, hooksValue: 'scripts/hooks' },
}
rec.s3.hit = shaBefore !== null && shaBefore === shaAfter
  && hooksBefore === 'scripts/hooks' && hooksAfter === 'scripts/hooks'

// ---- S4: reported, not predicted.
rec.s4 = MANIFESTS.map((p) => {
  const m = JSON.parse(readFileSync(join(REPO, p), 'utf8'))
  const present = LIFECYCLE.filter((k) => m.scripts && m.scripts[k])
  return { path: p, lifecycleScripts: present.map((k) => ({ name: k, body: m.scripts[k] })) }
})
rec.s4Total = rec.s4.reduce((n, m) => n + m.lifecycleScripts.length, 0)

rec.summary = {
  S1: rec.s1.hit ? 'HIT' : 'MISSED',
  S2: rec.s2.hit ? 'HIT' : 'MISSED',
  S3: rec.s3.hit ? 'HIT' : 'MISSED',
  S4: 'REPORTED',
}

mkdirSync(OUT, { recursive: true })
writeFileSync(join(OUT, 'rekey-and-sideeffect.json'), `${JSON.stringify(rec, null, 2)}\n`)
console.log(JSON.stringify(rec.summary))
console.log(`s1 added=${addedKeys.length} removed=${removedKeys.length} changed=${changed.length} `
  + `entries=${rec.s1.entries.before}->${rec.s1.entries.after} `
  + `allLicenseOnWs=${rec.s1.addedAllLicenseOnWorkspaces}`)
console.log(`s1 addedKeys=${JSON.stringify(addedKeys)}`)
console.log(`s2 prepareLine=${JSON.stringify(rec.s2.leg1StdoutPrepareLine)} `
  + `gitDir=${gitDir} common=${gitCommonDir}`)
console.log(`s2 origin=${JSON.stringify(originLines)}`)
console.log(`s3 cfg=${cfgPath} sha ${shaBefore}->${shaAfter} hooks ${hooksBefore}->${hooksAfter} `
  + `run2PrepareRan=${rec.s3.run2PrepareRan}`)
console.log(`s4 lifecycle scripts across the four manifests: ${rec.s4Total}`)
