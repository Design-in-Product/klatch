/**
 * A provenance header that an artefact cannot use to declare a commit it did not read.
 *
 * Extracted unit-691 (Daedalus, 2026-12-26) from a defect Theseus found in `unit-689`'s own
 * after-repair capture (`unit-690` §3(b)), confirmed by me against my own artefact before this
 * module was written.
 *
 * ── The class this closes ────────────────────────────────────────────────────
 *
 * An arm that reads the working tree and wants to say where it read is pulled, every time,
 * toward the one-liner:
 *
 *     console.log('HEAD:', git('rev-parse', 'HEAD').trim())
 *
 * `git rev-parse HEAD` answers **which commit the branch pointer names**. A `fs.readFileSync`
 * answers **what is on disk**. The two are different questions, and the header above prints the
 * answer to the first as though it were the provenance of the second. Nothing in the spelling
 * marks the substitution, so it reads as checked.
 *
 * The failure is not hypothetical and it is not rare-looking once named. `unit-689` arm A printed
 * `HEAD: 601ba8ec…` and read the working tree; the repair the capture exhibits was still
 * uncommitted when it ran. At `601ba8ec` the cited file is **204 lines** and the capture pins it
 * at **:223** — past EOF — while at `d8b6fd46`, the commit that *added the capture*, the file is
 * 281 lines and all four cited pins land exactly as printed. The artefact proving a repair
 * declared a commit that does not contain it. (Figures re-measured in this session, not recalled:
 * `git show <rev>:<path> | wc -l`.)
 *
 * ── Why the obvious cures don't work ─────────────────────────────────────────
 *
 *   - **"Commit first, then run."** Correct in principle and it is the one thing an arm cannot
 *     always do: an arm whose subject IS the uncommitted repair has to read the dirty tree. It
 *     also fails silently — forgetting to commit leaves no trace in the capture.
 *   - **`git status --porcelain` at the top of the capture.** That is a claim about the WINDOW,
 *     not about the READ (see `tree-fingerprint.mts`, which closes the sibling class for writes).
 *     A reader of the capture still has to cross-reference which of the dirty paths the arm
 *     actually read, and a dirty path the arm never touched reads as a false alarm.
 *   - **Read from `git show <rev>:<path>` instead of the disk.** Sometimes right, and it changes
 *     the measurement rather than labelling it. The point here is to make the LABEL honest for
 *     whichever read the arm needs.
 *
 * ── What this does instead ───────────────────────────────────────────────────
 *
 * The arm declares a rev and registers every path it reads. For each path, the module compares
 * the sha1 of the bytes **on disk** (`git hash-object`) against the blob sha **at the declared
 * rev** (`git rev-parse <rev>:<path>`), and reports per path:
 *
 *     MATCHES          disk bytes are byte-identical to the declared rev's blob
 *     DIVERGED         the path exists at the declared rev and the bytes differ
 *     ABSENT_AT_REV    the path is not in the declared rev's tree at all
 *     MISSING_ON_DISK  the declared rev has it; the disk does not
 *
 * The module exposes **no accessor that returns the bare rev**. The only published form is the
 * header string, and the header's first line is a verdict over every registered path:
 *
 *     PROVENANCE: CLEAN AT <rev>            — iff every registered path MATCHES
 *     PROVENANCE: WORKING TREE, DIVERGED FROM <rev> AT n OF m READ PATH(S)
 *
 * That is the whole of the cure: the bare clean rev is unreachable while any read path diverges,
 * so an arm cannot accidentally spell the dishonest form. An arm that registers nothing gets
 * `PROVENANCE: UNGRADED — no read path registered`, never a clean rev, because a header that
 * silently reads clean on an empty population is the vacuous-gate failure this project has
 * sighted repeatedly.
 *
 * ── Known limits, as findings rather than caveats ────────────────────────────
 *
 *   - It grades the paths the arm REGISTERS. A path read without `track()` is invisible, exactly
 *     as a path omitted from any allowlist is. There is no way to infer the read set from
 *     outside the arm; this is a floor, not an oversight.
 *   - `MATCHES` means the bytes match **at the moment track() ran**. An arm that registers a path
 *     and then reads it again after a concurrent write is not covered. Register at read time.
 *   - A declared rev that is not a commit object is reported as such and does NOT abort. A
 *     capture declaring a blob sha is a real corpus class (unit-691 arm A measured 5), and
 *     refusing to emit a header would hide it rather than label it.
 */

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

/**
 * @param {string} repo
 * @param {string[]} args
 * @returns {string}
 */
function gitIn(repo, args) {
  return execFileSync('git', ['-C', repo, ...args], {
    encoding: 'utf8',
    maxBuffer: 1 << 28,
    stdio: ['ignore', 'pipe', 'pipe'],
  })
}
/**
 * @param {string} repo
 * @param {string[]} args
 * @returns {string|null} stdout, or null if git exited non-zero
 */
function gitInOrNull(repo, args) {
  try {
    return gitIn(repo, args)
  } catch {
    return null
  }
}

export const MATCHES = 'MATCHES'
export const DIVERGED = 'DIVERGED'
export const ABSENT_AT_REV = 'ABSENT_AT_REV'
export const MISSING_ON_DISK = 'MISSING_ON_DISK'

/**
 * @param {object} [opts]
 * @param {string} [opts.repo] repo root; defaults to the toplevel of cwd
 * @param {string} [opts.rev]  the rev the arm wants to declare; defaults to HEAD
 */
export function readProvenance(opts = {}) {
  const repo = opts.repo ?? execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
  const revArg = opts.rev ?? 'HEAD'
  // `git rev-parse --verify` on a FULL 40-hex sha succeeds whether or not this repo has the
  // object — it validates the NAME, not existence. Measured in this repo 2026-12-26:
  // `git rev-parse --verify a85b4a1131b60a1a9fd3cd54e08db7beef2f0aa4` → echoes the sha, rc 0,
  // for a sha with no object here. The first version of this module used `--verify` alone and
  // its own arm-B cell 6 FAILED on exactly that: the header read
  // `WORKING TREE, DIVERGED FROM a85b4a11… AT 1 OF 1 READ PATH(S)` — asserting that the rev
  // exists and that the read path differs from it, for a rev that is not there at all. Both
  // captures are committed (`captures/arm-b-first-drive-failed.txt`, `captures/arm-b.txt`).
  // Existence has to be asked separately, with `cat-file -t`, which is what arm A used in the
  // same session — two sibling readers written hours apart with different object-existence
  // models, and only the one with a KP cell caught it.
  const named = gitInOrNull(repo, ['rev-parse', '--verify', revArg])
  const revType =
    named === null ? null : ((gitInOrNull(repo, ['cat-file', '-t', named.trim()]) ?? '').trim() || null)
  // The added `named === null` disjunct is a NARROWING aid, not a new guard, and it cannot change
  // behaviour for any input: the line above sets `revType = null` whenever `named === null`, so the
  // first disjunct is true only in cases where the second already is. It can never be the deciding
  // one. Both operands are already-computed consts with no side effects, so the evaluation order is
  // free. Added 12-26 to close `TS18047 'named' is possibly null` under `checkJs`, which cannot
  // follow that implication across the two statements. Behaviour-identical by construction — the
  // arm-B 7-cell capture this module's contract was published with is not re-graded by it.
  const rev = named === null || revType === null ? null : named.trim()

  /** @type {Map<string, {status: string, disk: string|null, atRev: string|null}>} */
  const tracked = new Map()

  /**
   * @param {string} p
   * @returns {string} repo-relative, forward-slashed
   */
  function relOf(p) {
    const abs = path.isAbsolute(p) ? p : path.resolve(process.cwd(), p)
    return path.relative(repo, abs).split(path.sep).join('/')
  }

  /**
   * Register a path the arm has just read. Returns the per-path status so a caller may branch,
   * but the header is the only publishable form.
   *
   * @param {string} p absolute, or relative to cwd
   * @returns {string} one of MATCHES / DIVERGED / ABSENT_AT_REV / MISSING_ON_DISK
   */
  function track(p) {
    const rel = relOf(p)
    const abs = path.join(repo, rel)
    const onDisk = fs.existsSync(abs)
    const disk = onDisk ? gitInOrNull(repo, ['hash-object', '--', abs])?.trim() ?? null : null
    const atRev = rev === null ? null : gitInOrNull(repo, ['rev-parse', `${rev}:${rel}`])?.trim() ?? null

    let status
    if (!onDisk && atRev !== null) status = MISSING_ON_DISK
    else if (atRev === null) status = ABSENT_AT_REV
    else if (disk !== null && disk === atRev) status = MATCHES
    else status = DIVERGED

    tracked.set(rel, { status, disk, atRev })
    return status
  }

  /**
   * Register several at once.
   *
   * @param {Iterable<string>} ps
   * @returns {undefined} deliberately no aggregate status: see `header()`
   */
  function trackAll(ps) {
    for (const p of ps) track(p)
    return undefined
  }

  /**
   * The ONLY published form. There is deliberately no accessor returning the bare rev: that is
   * the spelling this module exists to make unreachable.
   */
  function header() {
    const entries = [...tracked.entries()].sort((a, b) => a[0].localeCompare(b[0]))
    const bad = entries.filter(([, v]) => v.status !== MATCHES)
    const out = []

    if (entries.length === 0) {
      out.push('PROVENANCE: UNGRADED — no read path registered. A header over an empty read set')
      out.push('            is not a clean rev; it is an ungraded one.')
    } else if (rev === null) {
      out.push(`PROVENANCE: DECLARED REV DOES NOT RESOLVE IN THIS REPO — ${JSON.stringify(revArg)}`)
      out.push(`            ${entries.length} read path(s) registered, none of them graded against it.`)
    } else if (bad.length === 0) {
      out.push(`PROVENANCE: CLEAN AT ${rev}`)
      out.push(`            all ${entries.length} read path(s) are byte-identical to that rev.`)
    } else {
      out.push(
        `PROVENANCE: WORKING TREE, DIVERGED FROM ${rev} AT ${bad.length} OF ${entries.length} READ PATH(S)`,
      )
      out.push('            This capture does NOT describe the bytes at the rev named above.')
    }

    if (rev !== null) {
      out.push(`  declared rev: ${rev}${revArg === 'HEAD' ? ' (HEAD at drive)' : ` (as ${revArg})`}`)
      if (revType !== null && revType !== 'commit') {
        out.push(`  NOTE: the declared rev is a ${revType}, not a commit. Reported, not refused.`)
      }
    }
    for (const [rel, v] of entries) {
      out.push(`  ${v.status.padEnd(15)} ${rel}`)
      if (v.status === DIVERGED) out.push(`                  disk ${v.disk}  !=  at-rev ${v.atRev}`)
    }
    return out.join('\n')
  }

  function statuses() {
    return new Map([...tracked].map(([k, v]) => [k, v.status]))
  }

  return { track, trackAll, header, statuses }
}

export default readProvenance
