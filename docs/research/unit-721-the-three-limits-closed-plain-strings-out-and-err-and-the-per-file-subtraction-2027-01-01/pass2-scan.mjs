#!/usr/bin/env node
/**
 * unit-721 — THE PASS-2 INSTRUMENT, WITH JANUS'S THREE LIMITS CLOSED. Carried from unit-720 with
 * three changes and nothing else; built to be run by Calliope from an interactive (non-sandboxed)
 * session, graded in this repo against MINTED FIXTURES ONLY.
 *
 * ONE-LINE USAGE:
 *   node docs/research/unit-721-.../pass2-scan.mjs --scan docs --detail-out /tmp/pass2-detail.txt
 *   (add --self-test to run the minted-fixture grading instead of a real scan; no corpus is opened)
 *
 * THE THREE CHANGES, in Janus's order, relayed by Calliope 2027-01-01 11:58 and 14:13 PT:
 *   1. `safeTexts` reads the STRING shape. unit-720 skipped 15,392 such records on the real run.
 *   2. `TEXTISH` gains `out` and `err`, on BOTH the scan side and the subtraction side. unit-720's
 *      set skipped 3,547 of 10,023 tracked files under `docs`, 2,234 `.out` and 1,159 `.err`.
 *   3. The subtraction leaves out only the FILE BEING CHECKED, not the whole scanned set.
 * The shingle key — `words()` and `W = 12` — is FROZEN. C-KEY measures that against unit-720's
 * source rather than asserting it, because three cures at once is exactly when a key moves quietly.
 *
 * PREREG: ./PREREG.md, committed before this file existed.
 * Authorisation: xian's R-2027-01-01-f (relayed by Janus, reported by Calliope 11:58 PT) covers
 *   repeating the real run until finished. The self-test opens no corpus at all.
 *   Ephemeral-KP shape approved 2026-12-31 08:3x PT against R-2026-12-30-d.
 *
 * WHAT THIS FILE MAY NOT DO:
 *   - It does not print, and does not contain as a source literal, any planted sentence. They are
 *     MINTED at run time. A pass-2 instrument that commits its own known positive has created the
 *     leak it was built to detect. P7 checks that against this file's own captured output.
 *   - It does not print any session record's text, id, or path. Only counts, bucket labels and
 *     folder names reach stdout. The detail list goes ONLY to --detail-out and, per Calliope's
 *     2027-01-01 10:56 term, carries `file · line · record-id` and NO MATCHED TEXT. P10 checks it.
 *   - In --self-test it never opens the session corpus at all; the session root it uses is printed.
 *
 * THE KEY, for scanned file F at repo rev REV over session corpus S:
 *   candidates(F) = shingles(F) ∩ shingles(S) − shingles(tracked text at REV, excluding F)
 *   reported(F)   = candidates(F) whose EARLIEST session stamp precedes originDate(F)
 *
 * WHY EACH OF THE FOUR PARTS IS HERE (each was named by an earlier unit and none was built with
 * the others until now):
 *   - timestamp probe first  — unit-718 P3: 37.78% of BLOCKS records carry a Date.parse-finite top
 *     level `timestamp`; unit-719 P3: 0 of 94,325 stamp-less records resolve one by parent chain.
 *     So coverage is censused BEFORE the search and unstamped candidates go to UNDECIDABLE.
 *   - direction filter on   — unit-715 §2: the key read 13 on a true leak and 13 on a file that was
 *     itself the origin, with the separating stamps present and unused.
 *   - subtraction first     — unit-715 P2: OFF=29 ON=0 on identical inputs; 53% of that arm's
 *     intersection was derivable from this repo's own tracked text at the same rev.
 *   - ephemeral KP          — the only shape that fits R-2026-12-30-d as written.
 *
 * unit-716 is a FROZEN INSTRUMENT and is not edited. safeRead/textShape/usableStamp/chainStamp are
 * carried from unit-719 verbatim in behaviour, so the reader that threw on the first record of
 * 3,138 of 3,138 files is not the reader this instrument uses.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// ---------------------------------------------------------------- argv
const argv = process.argv.slice(2);
const flag = (n, d = null) => { const i = argv.indexOf(n); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
const SELF_TEST = argv.includes('--self-test');
const SCAN_ARG = flag('--scan', 'docs');
const DETAIL_OUT = flag('--detail-out', null);
const SESSION_ROOT_ARG = flag('--session-root', null);

const W = 12; // arbitrary, registered as arbitrary in PREREG and in unit-715. NOT a measured value.
const OUT = [];
const say = (s = '') => { OUT.push(s); console.log(s); };

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const REV = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();

// ---------------------------------------------------------------- normalisation + shingles
// Identical to unit-715/716/719. Changing it would make every earlier figure incomparable.
const words = (t) => t.toLowerCase().replace(/[^a-z0-9\s]+/g, ' ').split(/\s+/).filter(Boolean);
function* shingles(text) {
  const w = words(text);
  for (let i = 0; i + W <= w.length; i++) yield w.slice(i, i + W).join(' ');
}

/**
 * Line-aware shingler for the SCANNED side only, added 2027-01-01 for Calliope's 10:56 output term:
 * the private list carries file, line and record ID and NO MATCHED TEXT.
 * Yields [shingle, 1-based line of the shingle's FIRST word].
 * It must produce the same shingle SEQUENCE as shingles() or the key has silently changed — `\n` is
 * in `\s`, so splitting per line and concatenating gives the same word sequence. That is an argument,
 * so the run MEASURES it as an unregistered control (C-LINE) rather than asserting it.
 */
function* shinglesWithLine(text) {
  const toks = [];
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) for (const w of words(lines[i])) toks.push([w, i + 1]);
  for (let i = 0; i + W <= toks.length; i++) {
    let s = '';
    for (let j = i; j < i + W; j++) s += (j > i ? ' ' : '') + toks[j][0];
    yield [s, toks[i][1]];
  }
}

// ---------------------------------------------------------------- the reader, carried from unit-719
const SHAPES = ['NO_MESSAGE', 'NO_CONTENT', 'STRING', 'BLOCKS', 'BLOCKS_NO_TEXT', 'OTHER'];
function textShape(r) {
  if (!r || typeof r.message !== 'object' || r.message === null) return 'NO_MESSAGE';
  const c = r.message.content;
  if (c === undefined || c === null) return 'NO_CONTENT';
  if (typeof c === 'string') return 'STRING';
  if (Array.isArray(c)) {
    for (const b of c) if (b && typeof b.text === 'string') return 'BLOCKS';
    return 'BLOCKS_NO_TEXT';
  }
  return 'OTHER';
}
/** Usable == Date.parse finite, exactly as unit-718 P3 defined it. DECLARED WEAK: accepts a 1970 stamp. */
const usableStamp = (r) => (r && typeof r.timestamp === 'string' && Number.isFinite(Date.parse(r.timestamp)))
  ? r.timestamp : null;

/** Never throws. unit-719 measured CAUGHT=0 and escaped=0 over 1,706,578 real records — the shape
 *  filter did all the work and the catch never fired once. The catch is kept because a floor that
 *  has never fired is not a floor that cannot. */
/**
 * FIX 1 (unit-721, Janus's item 1): the STRING shape is READ, not skipped.
 * unit-720's reader took `BLOCKS` only; Calliope's real run counted 15,392 records whose
 * `message.content` is a plain string and skipped every one. Typed user messages commonly have that
 * shape, so the words most worth protecting may not have been in the search at all.
 * An EMPTY string still counts as text-bearing: length-gating would make the population depend on a
 * threshold nobody has measured. NO_MESSAGE / NO_CONTENT / BLOCKS_NO_TEXT / OTHER stay SKIPPED (P3).
 * `legacyReader` re-keys this to unit-720's behaviour for the P2 cripple and for nothing else.
 */
function safeTexts(r, legacyReader = false) {
  const shape = textShape(r);
  if (shape === 'STRING') {
    if (legacyReader) return { status: 'SKIPPED', texts: [] };
    return { status: 'OK', texts: [r.message.content] };
  }
  if (shape !== 'BLOCKS') return { status: 'SKIPPED', texts: [] };
  const got = [];
  try {
    for (const b of r.message.content) if (b && typeof b.text === 'string') got.push(b.text);
    return { status: 'OK', texts: got };
  } catch { return { status: 'CAUGHT', texts: got }; }
}

/** Per-record stamp from the record's own parentUuid chain, inside its own file. Cycle-safe. */
function chainStamp(r, byUuid) {
  const seen = new Set();
  let cur = r, depth = 0;
  while (cur && typeof cur.parentUuid === 'string') {
    if (seen.has(cur.parentUuid)) return { stamp: null, depth, terminated: 'CYCLE' };
    seen.add(cur.parentUuid);
    const parent = byUuid.get(cur.parentUuid);
    depth++;
    if (!parent) return { stamp: null, depth, terminated: 'MISSING_PARENT' };
    const s = usableStamp(parent);
    if (s) return { stamp: s, depth, terminated: 'RESOLVED' };
    cur = parent;
  }
  return { stamp: null, depth, terminated: 'NO_PARENT_FIELD' };
}

// ---------------------------------------------------------------- P9: refusal is two-valued
/**
 * A session root that cannot be READ is not a session root with no sessions. Returns a reason
 * string, never a bare boolean, because `no-corpus` and `refused-corpus` have opposite remedies.
 * Daedalus raised the same collapse this morning at routes/import.ts:240, where `existsSync` is the
 * only guard; measured in this fire, under the real sandbox `existsSync` returns TRUE for a refused
 * file (statSync EPERM) and FALSE only for an absent one, so existsSync is not the check to use.
 */
function probeSessionRoot(root) {
  let st;
  try { st = fs.statSync(root); }
  catch (e) {
    if (e.code === 'ENOENT') return { ok: false, reason: 'ABSENT', code: e.code };
    return { ok: false, reason: 'REFUSED', code: e.code };
  }
  if (!st.isDirectory()) return { ok: false, reason: 'NOT_A_DIRECTORY', code: null };
  try { fs.readdirSync(root); }
  catch (e) { return { ok: false, reason: 'REFUSED', code: e.code }; }
  return { ok: true, reason: 'READABLE', code: null };
}

// ---------------------------------------------------------------- origin date of a scanned file
/**
 * First commit date if F is tracked, else mtime.
 * REGISTERED LIMIT: the minted fixtures in --self-test are all UNTRACKED, so only the mtime branch
 * is graded here. In a real scan over docs/, every file is tracked and only the OTHER branch fires.
 * Same shape as unit-715 §3(b)'s unexercised `excluding F` clause; stated, not implied by greens.
 */
function originDate(abs, trackedSet) {
  const rel = path.relative(REPO, abs);
  if (trackedSet.has(rel)) {
    try {
      const o = execFileSync('git', ['log', '--diff-filter=A', '--follow', '--format=%aI', '--', rel],
        { cwd: REPO, encoding: 'utf8' }).trim().split('\n').filter(Boolean);
      if (o.length) return { ms: Date.parse(o[o.length - 1]), via: 'first-commit' };
    } catch { /* fall through to mtime */ }
  }
  return { ms: fs.statSync(abs).mtime.getTime(), via: 'mtime' };
}

// ---------------------------------------------------------------- scanned side
/**
 * FIX 2 (unit-721, Janus's item 2): `.out` and `.err` are scanned.
 * unit-720's set skipped 3,547 of 10,023 tracked files under `docs` — 2,234 `.out` and 1,159 `.err`
 * among them (Calliope's real-run figures, not re-measured from this sandboxed fire). The captures
 * trimmed this week were `.out` files.
 * BOTH SIDES: the same constant keys the scanned walk AND the tracked-text subtraction stream, because
 * widening only the scan would add files to the search that the subtraction can never clear (P6).
 * TEXTISH_LEGACY is unit-720's set, kept ONLY to drive the P5 cripple.
 */
const TEXTISH_LEGACY = /\.(md|txt|ts|tsx|js|mjs|cjs|json|yml|yaml|html|css|sql|sh)$/i;
const TEXTISH = /\.(md|txt|ts|tsx|js|mjs|cjs|json|yml|yaml|html|css|sql|sh|out|err)$/i;
function scannedFiles(root, ext = TEXTISH) {
  const out = [];
  (function walk(dir) {
    let ents; try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of ents) {
      const q = path.join(dir, e.name);
      if (e.isDirectory()) { if (e.name !== '.git' && e.name !== 'node_modules') walk(q); }
      else if (ext.test(e.name)) out.push(q);
    }
  })(root);
  return out.sort();
}

function scannedShingles(files) {
  const m = new Map(); // shingle -> Map(relpath -> { count, line })  line == FIRST occurrence
  let read = 0, unreadable = 0, chars = 0, lineDisagree = 0, lineChecked = 0;
  for (const abs of files) {
    let body;
    try { body = fs.readFileSync(abs, 'utf8'); } catch { unreadable++; continue; }
    read++; chars += body.length;
    const rel = path.relative(REPO, abs);

    // C-LINE, an UNREGISTERED control: the line-aware shingler must agree with the frozen one,
    // sequence for sequence, or the key has changed under the cover of a reporting-format change.
    const plain = [...shingles(body)];
    const withLine = [...shinglesWithLine(body)];
    lineChecked += plain.length;
    if (plain.length !== withLine.length) lineDisagree += Math.abs(plain.length - withLine.length);
    else for (let i = 0; i < plain.length; i++) if (plain[i] !== withLine[i][0]) lineDisagree++;

    for (const [sh, line] of withLine) {
      if (!m.has(sh)) m.set(sh, new Map());
      const f = m.get(sh);
      const prev = f.get(rel);
      if (prev) prev.count++;
      else f.set(rel, { count: 1, line });
    }
  }
  return { m, read, unreadable, chars, lineDisagree, lineChecked };
}

// ---------------------------------------------------------------- session side + TIMESTAMP PROBE
/**
 * ONE pass over the session corpus that does both jobs, with the probe's figures available BEFORE
 * any candidate is scored (P6): the caller prints `probe` before it calls report().
 */
function sessionSide(root, wanted, legacyReader = false) {
  const files = [];
  (function walk(dir) {
    let ents; try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of ents) {
      const q = path.join(dir, e.name);
      if (e.isDirectory()) walk(q);
      else if (e.name.endsWith('.jsonl')) files.push(q);
    }
  })(root);
  files.sort();

  const stamps = new Map();            // shingle -> earliest usable stamp (ISO), or null if none seen
  const recIds = new Map();            // shingle -> uuid of the record carrying that earliest stamp
  const unstamped = new Set();         // shingle seen ONLY on records with no usable stamp
  const shapeN = Object.fromEntries(SHAPES.map((s) => [s, 0]));
  const safeN = { OK: 0, SKIPPED: 0, CAUGHT: 0 };
  const chainN = { RESOLVED: 0, MISSING_PARENT: 0, NO_PARENT_FIELD: 0, CYCLE: 0 };
  let recs = 0, unparseable = 0, unreadable = 0, bytes = 0, escaped = 0;
  let textBearing = 0, textTopStamped = 0, textChainStamped = 0, textNoStamp = 0;

  for (const f of files) {
    let body;
    try { body = fs.readFileSync(f, 'utf8'); } catch { unreadable++; continue; }
    bytes += body.length;
    const lines = body.split('\n');
    const parsed = [];
    for (const line of lines) {
      if (!line.trim()) continue;
      let o; try { o = JSON.parse(line); } catch { unparseable++; continue; }
      parsed.push(o); recs++;
    }
    const byUuid = new Map();
    for (const o of parsed) if (o && typeof o.uuid === 'string') byUuid.set(o.uuid, o);

    for (const o of parsed) {
      shapeN[textShape(o)]++;
      let res;
      try { res = safeTexts(o, legacyReader); } catch { escaped++; res = { status: 'CAUGHT', texts: [] }; }
      safeN[res.status]++;
      if (res.status === 'SKIPPED') continue;
      textBearing++;

      // TIMESTAMP PROBE, per record, before the text is used for anything.
      let stamp = usableStamp(o);
      if (stamp) textTopStamped++;
      else {
        const ch = chainStamp(o, byUuid);
        chainN[ch.terminated]++;
        if (ch.stamp) { stamp = ch.stamp; textChainStamped++; } else textNoStamp++;
      }

      for (const t of res.texts) {
        for (const sh of shingles(t)) {
          if (!wanted.has(sh)) continue;     // candidate-set-first: only shingles the scan can use
          if (stamp) {
            const prev = stamps.get(sh);
            if (prev === undefined || prev === null || stamp < prev) {
              stamps.set(sh, stamp);
              recIds.set(sh, typeof o.uuid === 'string' ? o.uuid : null);
            }
          } else {
            if (!stamps.has(sh)) { stamps.set(sh, null); recIds.set(sh, typeof o.uuid === 'string' ? o.uuid : null); }
            unstamped.add(sh);
          }
        }
      }
    }
  }
  return {
    stamps, recIds, unstamped,
    probe: {
      files: files.length, recs, bytes, unparseable, unreadable, escaped,
      shapeN, safeN, chainN, textBearing, textTopStamped, textChainStamped, textNoStamp,
      coverage: textBearing ? (textTopStamped + textChainStamped) / textBearing : null,
    },
  };
}

// ---------------------------------------------------------------- subtraction, streamed once
function trackedList() {
  return execFileSync('git', ['ls-files', '-z'], { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 })
    .split('\0').filter(Boolean);
}
/**
 * FIX 3 (unit-721, Janus's item 3): the subtraction leaves out ONLY the file being checked.
 *
 * unit-720 excluded the whole scanned set from the pool, so text shared between two scanned files was
 * never subtracted; on Calliope's run the pool was the 407 tracked text files OUTSIDE `docs` and it
 * removed 1,089 of 81,602 (1.33%). The scanned set is no longer excluded; the exclusion moves to the
 * (shingle, F) pair, which is what the unit's own key says: `− shingles(tracked text at REV, excluding F)`.
 *
 * THE DERIVER CAP, and why two is provably enough rather than a guess: a pair is subtracted iff SOME
 * deriver ≠ F. Keeping the first two DISTINCT derivers answers that exactly — if the first is F the
 * second (when present) is not, and if the first is not F the answer is already yes. Storing every
 * deriver would be O(files) per candidate shingle for no change in any answer. P8 drives that
 * equivalence against a map with three or more derivers rather than leaving it as this paragraph.
 *
 * `excludeRels` is still accepted and still streamed-around, because the LEGACY figure (unit-720's
 * global rule) is computed in the same pass so a real run can print both and show the delta.
 */
function subtractFromTracked(cand, excludeRels, ext = TEXTISH) {
  const tracked = trackedList().filter((p) => ext.test(p));
  const derivers = new Map();          // shingle -> array of up to 2 DISTINCT tracked relpaths
  const subtractedLegacy = new Set();  // unit-720's rule: any deriver outside the scanned set
  let read = 0, chars = 0, unreadable = 0, inPool = 0;
  for (const rel of tracked) {
    let body;
    try { body = fs.readFileSync(path.join(REPO, rel), 'utf8'); } catch { unreadable++; continue; }
    read++; chars += body.length; inPool++;
    const excluded = excludeRels.has(rel);
    for (const sh of shingles(body)) {
      if (!cand.has(sh)) continue;
      if (!excluded) subtractedLegacy.add(sh);
      let d = derivers.get(sh);
      if (!d) { derivers.set(sh, [rel]); continue; }
      if (d.length < 2 && d[0] !== rel) d.push(rel);
    }
  }
  return { derivers, subtractedLegacy, tracked: tracked.length, read, chars, unreadable, inPool };
}

/** The per-file rule, isolated so P7 and P8 can drive it directly on a minted map. */
function subtractsFor(derivers, sh, rel) {
  const d = derivers.get(sh);
  if (!d) return false;
  for (const p of d) if (p !== rel) return true;
  return false;
}

// ---------------------------------------------------------------- the direction filter
/**
 * Buckets every surviving (shingle, file) pair. SESSION_EARLIER is the ONLY bucket reported.
 * UNDECIDABLE is suppressed and counted — over a corpus unit-718 measured as 62.22% unstamped,
 * defaulting it to "leak" would make the reported set mostly unstamped records.
 */
function bucket(cand, sub, stamps, recIds, origins, subtractionOn) {
  const per = new Map();   // rel -> { SESSION_EARLIER, FILE_EARLIER, UNDECIDABLE }
  // Calliope 2027-01-01 10:56: the private list is FILE, LINE and RECORD ID only — NO MATCHED TEXT.
  // So no needle id, no shingle, no count of occurrences of a particular string. Never printed;
  // written only to --detail-out, which must live outside this repo.
  const detail = [];
  const bump = (rel, k, n) => {
    if (!per.has(rel)) per.set(rel, { SESSION_EARLIER: 0, FILE_EARLIER: 0, UNDECIDABLE: 0 });
    per.get(rel)[k] += n;
  };
  let removedPairs = 0, removedPairsLegacy = 0;
  for (const [sh, files] of cand) {
    const st = stamps.get(sh);
    for (const [rel, hit] of files) {
      // FIX 3: the exclusion is per (shingle, FILE) now, not per shingle. The legacy decision is
      // counted alongside it in the same pass so a real run prints the delta rather than arguing it.
      const dropLegacy = sub.subtractedLegacy.has(sh);
      const drop = subtractsFor(sub.derivers, sh, rel);
      if (dropLegacy) removedPairsLegacy += hit.count;
      if (drop) removedPairs += hit.count;
      if (subtractionOn && drop) continue;
      const o = origins.get(rel);
      let k;
      if (st === undefined || st === null || !o || !Number.isFinite(o.ms)) k = 'UNDECIDABLE';
      else k = Date.parse(st) < o.ms ? 'SESSION_EARLIER' : 'FILE_EARLIER';
      bump(rel, k, hit.count);
      if (k === 'SESSION_EARLIER') detail.push(`${rel} · ${hit.line} · ${recIds.get(sh) ?? '(no-uuid)'}`);
    }
  }
  return { per, detail, removedPairs, removedPairsLegacy };
}

// ================================================================ SELF-TEST (minted fixtures only)
function selfTest() {
  // --- mint. No planted sentence is a source literal; all are derived from an ordinary English
  // wordlist plus a per-run nonce, so committing this file commits no known positive.
  const LEX = ('lantern harbour gradient thimble orchard varnish pelican sandstone ribbon quarry ' +
    'meadow cobalt driftwood plinth marigold trellis anvil saffron juniper cedar lintel bramble ' +
    'kestrel alcove tundra vellum pumice sorrel wicker gantry').split(' ');
  const NONCE = (Date.now() ^ process.pid) >>> 0;
  const mint = (n, k = 24) => {
    let h = 2166136261 ^ n; const o = [];
    for (let i = 0; i < k; i++) { h = Math.imul(h ^ (i + 1), 16777619) >>> 0; o.push(LEX[h % LEX.length]); }
    return o.join(' ');
  };
  const alien = (n) => { let h = 0x9e3779b9 ^ n, s = ''; for (let i = 0; i < 14; i++) { h = Math.imul(h ^ (i + 7), 2654435761) >>> 0; s += String.fromCharCode(97 + (h % 26)); } return s; };

  const S_KP = mint(NONCE + 1);   // session BEFORE the file  -> must be reported
  const S_DIR = mint(NONCE + 2);  // session AFTER the file   -> must be FILE_EARLIER
  const S_UND = mint(NONCE + 3);  // session record unstamped -> must be UNDECIDABLE
  const S_ABS = mint(NONCE + 4);  // in no session record     -> must read 0
  const S_STR = mint(NONCE + 5);  // FIX 1: session source is a PLAIN STRING record -> must be reported
  const S_OUT = mint(NONCE + 6);  // FIX 2: lives in a .out file -> must be SCANNED and reported
  const S_ERR = mint(NONCE + 7);  // FIX 2: lives in a .err file -> must be SCANNED and reported
  // P3's needle is lifted from this repo's own tracked CLAUDE.md at run time, not typed here.
  const S_SUB = words(fs.readFileSync(path.join(REPO, 'CLAUDE.md'), 'utf8')).slice(400, 440).join(' ');
  const PLANTED = {
    kp: S_KP, direction: S_DIR, undecidable: S_UND, absence: S_ABS, 'tracked-span': S_SUB,
    string: S_STR, out: S_OUT, err: S_ERR,
  };
  const ALIEN = alien(NONCE + 9);

  const EPH = fs.mkdtempSync(path.join(os.tmpdir(), 'u721-'));
  const SCAN = path.join(EPH, 'scanned'); const SESS = path.join(EPH, 'sessions');
  fs.mkdirSync(SCAN); fs.mkdirSync(SESS);
  const FILES = {
    'f-kp.txt': S_KP, 'f-direction.txt': S_DIR, 'f-undecidable.txt': S_UND,
    'f-absence.txt': S_ABS, 'f-tracked-span.txt': S_SUB,
    'f-string.txt': S_STR, 'f-out.out': S_OUT, 'f-err.err': S_ERR,
  };
  for (const [n, b] of Object.entries(FILES)) fs.writeFileSync(path.join(SCAN, n), b + '\n');

  const mtime = fs.statSync(path.join(SCAN, 'f-kp.txt')).mtime.getTime();
  const DAY = 86_400_000;
  const blocks = (t) => ({ role: 'assistant', content: [{ type: 'text', text: t }] });
  const recs = [
    // stamped BEFORE the file: a true leak
    { type: 'assistant', uuid: 'r1', timestamp: new Date(mtime - DAY).toISOString(), message: blocks(S_KP) },
    // stamped AFTER the file: the file is the origin
    { type: 'assistant', uuid: 'r2', timestamp: new Date(mtime + DAY).toISOString(), message: blocks(S_DIR) },
    // the repo's own tracked text riding in a session, stamped BEFORE — subtraction's subject
    { type: 'assistant', uuid: 'r3', timestamp: new Date(mtime - DAY).toISOString(), message: blocks(S_SUB) },
    // NO usable stamp and NO parentUuid: unit-719's four-field shape, which is 94,330 of 94,330 real records
    { type: 'assistant', uuid: 'r4', message: blocks(S_UND) },
    // FIX 1's KP: content is a PLAIN STRING, the shape unit-720 skipped 15,392 times
    { type: 'user', uuid: 'r5', timestamp: new Date(mtime - DAY).toISOString(),
      message: { role: 'user', content: S_STR } },
    // FIX 2's two sources, ordinary BLOCKS records; the change under test is on the SCANNED side
    { type: 'assistant', uuid: 'r6', timestamp: new Date(mtime - DAY).toISOString(), message: blocks(S_OUT) },
    { type: 'assistant', uuid: 'r7', timestamp: new Date(mtime - DAY).toISOString(), message: blocks(S_ERR) },
    // P3's preservation control: BLOCKS_NO_TEXT must STILL be SKIPPED under the widened reader
    { type: 'assistant', uuid: 'r8', timestamp: new Date(mtime - DAY).toISOString(),
      message: { role: 'assistant', content: [] } },
  ];
  fs.writeFileSync(path.join(SESS, 'eph.jsonl'), recs.map((r) => JSON.stringify(r)).join('\n') + '\n');

  say(`unit-721 — pass-2 instrument + Janus's three fixes, SELF-TEST on minted fixtures · W=${W} (arbitrary) · rev ${REV.slice(0, 8)}`);
  say(`  scanned root : ${SCAN}`);
  say(`  session root : ${SESS}   <-- NOT ~/.claude/projects, which --self-test never opens`);
  say(`  nonce        : ${NONCE}  (planted sentences are minted from it and are never printed)`);
  say('');

  // --- P9 first, on the two refusal values, before anything else runs.
  const probeAbsent = probeSessionRoot(path.join(EPH, 'no-such-root'));
  const probeLive = probeSessionRoot(SESS);
  const realRoot = path.join(os.homedir(), '.claude', 'projects');
  const probeReal = probeSessionRoot(realRoot);
  say('  P9 — session-root probe is two-valued (reason, not a bare boolean):');
  say(`    absent root        -> ok=${probeAbsent.ok} reason=${probeAbsent.reason} code=${probeAbsent.code}`);
  say(`    minted root        -> ok=${probeLive.ok} reason=${probeLive.reason}`);
  say(`    ~/.claude/projects -> ok=${probeReal.ok} reason=${probeReal.reason} code=${probeReal.code}`);
  say('');

  const files = scannedFiles(SCAN);
  const A = scannedShingles(files);
  const wanted = new Set(A.m.keys());

  // --- TIMESTAMP PROBE, printed BEFORE any candidate is scored (P6).
  const S = sessionSide(SESS, wanted);
  const p = S.probe;
  say('  TIMESTAMP PROBE (runs and prints before the first candidate is scored):');
  say(`    session files ${p.files} · records ${p.recs} · unparseable ${p.unparseable} · unreadable ${p.unreadable} · escaped ${p.escaped}`);
  say(`    safeTexts: OK ${p.safeN.OK} · SKIPPED ${p.safeN.SKIPPED} · CAUGHT ${p.safeN.CAUGHT}`);
  say(`    text-bearing ${p.textBearing} · top-level stamped ${p.textTopStamped} · chain-resolved ${p.textChainStamped} · NO STAMP ${p.textNoStamp}`);
  say(`    stamp coverage over text-bearing records: ${p.coverage === null ? 'n/a' : (p.coverage * 100).toFixed(2) + '%'}`);
  say(`    chain terminations: ${Object.entries(p.chainN).map(([k, v]) => k + '=' + v).join(' · ')}`);
  say('');

  const cand = new Map();
  for (const [sh, fl] of A.m) if (S.stamps.has(sh)) cand.set(sh, fl);
  const excl = new Set(files.map((f) => path.relative(REPO, f)));   // unit-720's global `excluding F`
  const sub = subtractFromTracked(new Set(cand.keys()), excl);

  const origins = new Map();
  const trackedSet = new Set(trackedList());
  for (const abs of files) origins.set(path.relative(REPO, abs), originDate(abs, trackedSet));

  say(`  scanned files ${A.read} · ${A.chars} chars · unreadable ${A.unreadable} · shingles ${A.m.size}`);
  say(`  C-LINE (unregistered control): line-aware shingler vs the frozen one — ${A.lineChecked} compared · ${A.lineDisagree} disagree`);
  say(`  intersection with session side (pre-subtraction): ${cand.size}`);
  say(`  tracked text streamed: ${sub.tracked} files · ${sub.read} read · ${sub.chars} chars · unreadable ${sub.unreadable}`);
  say(`  candidate shingles with at least one tracked deriver: ${sub.derivers.size}`);
  say(`  originDate branch used by every minted fixture: ${[...new Set([...origins.values()].map((o) => o.via))].join(',')}   <-- the first-commit branch is NOT graded here`);
  say('');

  const ON = bucket(cand, sub, S.stamps, S.recIds, origins, true);
  const OFF = bucket(cand, sub, S.stamps, S.recIds, origins, false);
  const g = (res, n, k) => (res.per.get(n)?.[k] ?? 0);

  // ---- CRIPPLE ARMS. Each re-drives the SAME pipeline with ONE fix reverted to unit-720's
  // behaviour, so a hit above is attributable to that fix and not to the fixture being reachable
  // some other way. A cure with no uncrippled counterfactual is an assertion, not a measurement.
  const legacyFiles = scannedFiles(SCAN, TEXTISH_LEGACY);            // FIX 2 reverted
  const legacyNames = new Set(legacyFiles.map((f) => path.basename(f)));
  const Sleg = sessionSide(SESS, wanted, true);                      // FIX 1 reverted
  const candLeg = new Map();
  for (const [sh, fl] of A.m) if (Sleg.stamps.has(sh)) candLeg.set(sh, fl);
  const CRIP1 = bucket(candLeg, sub, Sleg.stamps, Sleg.recIds, origins, true);

  say('  CRIPPLE ARMS (one fix reverted each, same pipeline otherwise):');
  say(`    fix-1 reverted (BLOCKS-only reader): text-bearing ${Sleg.probe.textBearing} · SKIPPED ${Sleg.probe.safeN.SKIPPED} · STRING shape ${Sleg.probe.shapeN.STRING}`);
  say(`    fix-2 reverted (unit-720 extension set): scanned file list ${legacyFiles.length} of ${files.length} · .out present ${legacyNames.has('f-out.out')} · .err present ${legacyNames.has('f-err.err')}`);
  say('');

  // ---- FIX 3's logic, driven on a MINTED deriver map. This is a LOGIC control and NOT end-to-end:
  // every minted fixture is untracked, so the per-file exclusion cannot fire against the scan at all.
  const M = new Map([['only-a', ['a.md']], ['a-and-b', ['a.md', 'b.md']], ['three', ['a.md', 'b.md', 'c.md']]]);
  const MFULL = new Map([['only-a', ['a.md']], ['a-and-b', ['a.md', 'b.md']], ['three', ['a.md', 'b.md', 'c.md']]]);
  const cells = [
    ['only-a', 'a.md', false], ['only-a', 'b.md', true],
    ['a-and-b', 'a.md', true], ['a-and-b', 'b.md', true],
    ['no-deriver', 'a.md', false], ['no-deriver', 'b.md', false],
  ];
  const cellRows = cells.map(([sh, rel, want]) => [sh, rel, want, subtractsFor(M, sh, rel)]);
  const cellsOk = cellRows.every(([, , want, got]) => want === got);
  // P8: the two-deriver cap answers identically to keeping every deriver, for EVERY F in the map.
  const capped = new Map([...MFULL].map(([sh, d]) => [sh, d.slice(0, 2)]));
  const everyF = [...new Set([...MFULL.values()].flat())];
  let capChecked = 0, capDisagree = 0;
  for (const sh of MFULL.keys()) for (const f of everyF) {
    capChecked++;
    if (subtractsFor(capped, sh, f) !== subtractsFor(MFULL, sh, f)) capDisagree++;
  }
  say('  FIX 3 — per-file rule, driven on a minted deriver map (LOGIC control, NOT end-to-end):');
  for (const [sh, rel, want, got] of cellRows) say(`    ${sh.padEnd(12)} F=${rel.padEnd(6)} want=${String(want).padEnd(5)} got=${got}`);
  say(`    two-deriver cap vs keeping every deriver: ${capChecked} (shingle,F) pairs compared · ${capDisagree} disagree`);
  say('');

  // ---- P6: the widened extension set must reach the SUBTRACTION stream too, not only the scan.
  const trackedAll = trackedList();
  const trackedWide = trackedAll.filter((p) => TEXTISH.test(p)).length;
  const trackedLegacy = trackedAll.filter((p) => TEXTISH_LEGACY.test(p)).length;
  say(`  P6 — subtraction pool over this repo at this rev: widened ${trackedWide} tracked text file(s) vs legacy ${trackedLegacy} (delta ${trackedWide - trackedLegacy})`);

  // ---- C-KEY: the shingle key is byte-identical to unit-720's. Extracted from both files, compared.
  const keyLines = (src) => src.split('\n').filter((l) => l.startsWith('const W =') || l.startsWith('const words =')).join('\n');
  const HERE = keyLines(fs.readFileSync(new URL(import.meta.url), 'utf8'));
  const U720 = path.join(REPO, 'docs/research/unit-720-the-pass-2-instrument-finished-against-minted-fixtures-2027-01-01/pass2-scan.mjs');
  let THERE = null, keySame = null;
  try { THERE = keyLines(fs.readFileSync(U720, 'utf8')); keySame = THERE.length > 0 && HERE === THERE; }
  catch { keySame = null; }
  say(`  C-KEY — \`const W =\` and \`const words =\` vs unit-720: ${keySame === null ? 'UNREADABLE (not graded green)' : keySame ? 'byte-identical' : 'DIFFERENT — the key moved'}`);
  say('');

  say('  per fixture — subtraction ON, then the three direction buckets:');
  say(`  ${'fixture'.padEnd(22)} ${'OFF/rep'.padStart(8)} ${'ON/rep'.padStart(7)} ${'ON/file-earlier'.padStart(16)} ${'ON/undecidable'.padStart(15)}`);
  for (const n of Object.keys(FILES)) {
    const rel = path.relative(REPO, path.join(SCAN, n));
    say(`  ${n.padEnd(22)} ${String(g(OFF, rel, 'SESSION_EARLIER')).padStart(8)} ${String(g(ON, rel, 'SESSION_EARLIER')).padStart(7)} ${String(g(ON, rel, 'FILE_EARLIER')).padStart(16)} ${String(g(ON, rel, 'UNDECIDABLE')).padStart(15)}`);
  }
  say('');

  // --- grade
  const rows = [];
  const grade = (id, pred, note) => rows.push({ id, v: pred ? 'HIT' : 'REFUTED', note });
  const rel = (n) => path.relative(REPO, path.join(SCAN, n));

  // ---- FIX 1
  grade('P1', g(ON, rel('f-string.txt'), 'SESSION_EARLIER') >= 1,
    `FIX 1 KP — f-string.txt reported ${g(ON, rel('f-string.txt'), 'SESSION_EARLIER')} (>=1 required); its ONLY session source is a record whose message.content is a plain string, the shape unit-720 skipped 15,392 times`);
  grade('P2', g(CRIP1, rel('f-string.txt'), 'SESSION_EARLIER') === 0 && Sleg.probe.safeN.SKIPPED === 2,
    `FIX 1 CRIPPLE — with the reader re-keyed to BLOCKS-only, f-string.txt reports ${g(CRIP1, rel('f-string.txt'), 'SESSION_EARLIER')} (0 required) and SKIPPED rises to ${Sleg.probe.safeN.SKIPPED} (2 required: the BLOCKS_NO_TEXT record plus the string one). P1's hit is attributable to the reader change and to nothing else`);
  grade('P3', p.safeN.SKIPPED === 1 && p.shapeN.BLOCKS_NO_TEXT === 1,
    `FIX 1 PRESERVATION — the widened reader still SKIPS what it should: SKIPPED=${p.safeN.SKIPPED} (1 required, the BLOCKS_NO_TEXT record) over BLOCKS_NO_TEXT=${p.shapeN.BLOCKS_NO_TEXT}. Widening to STRING did not widen to every shape`);

  // ---- FIX 2
  grade('P4', files.some((f) => f.endsWith('f-out.out')) && files.some((f) => f.endsWith('f-err.err'))
    && g(ON, rel('f-out.out'), 'SESSION_EARLIER') >= 1 && g(ON, rel('f-err.err'), 'SESSION_EARLIER') >= 1,
    `FIX 2 KP — .out scanned=${files.some((f) => f.endsWith('f-out.out'))} reported=${g(ON, rel('f-out.out'), 'SESSION_EARLIER')} · .err scanned=${files.some((f) => f.endsWith('f-err.err'))} reported=${g(ON, rel('f-err.err'), 'SESSION_EARLIER')} — both halves of both files are the prediction`);
  grade('P5', legacyFiles.length === 6 && !legacyNames.has('f-out.out') && !legacyNames.has('f-err.err'),
    `FIX 2 CRIPPLE — under unit-720's extension set the scanned list is ${legacyFiles.length} file(s) (6 required, of ${files.length}) and neither .out (${legacyNames.has('f-out.out')}) nor .err (${legacyNames.has('f-err.err')}) is in it. P4's hits are attributable to the extension change`);
  grade('P6', trackedWide > trackedLegacy,
    `FIX 2 BOTH SIDES — the SUBTRACTION pool over this repo at this rev is widened ${trackedWide} vs legacy ${trackedLegacy} (delta ${trackedWide - trackedLegacy}, >0 required). A widening applied only to the scanned walk would leave this figure unchanged and the new file types unsubtractable`);

  // ---- FIX 3 (logic only — see the NOT GRADED section of PREREG and RESULTS §3)
  grade('P7', cellsOk,
    `FIX 3 LOGIC — all ${cellRows.length} cells of the per-file rule: ${cellRows.map(([sh, r, w, gt]) => `${sh}/${r}=${gt}${w === gt ? '' : '!=' + w}`).join(' · ')}. NOT end-to-end: every minted fixture is untracked, so the per-file exclusion cannot fire against this scan at all`);
  grade('P8', capChecked > 0 && capDisagree === 0,
    `FIX 3 CAP — keeping the first two distinct derivers answers identically to keeping every deriver over ${capChecked} (shingle,F) pairs including a 3-deriver shingle · ${capDisagree} disagree (0 required)`);

  // ---- PRESERVATION of unit-720's five fixture rows, same predicates, same fixtures
  grade('P9', g(ON, rel('f-kp.txt'), 'SESSION_EARLIER') >= 1
    && g(ON, rel('f-direction.txt'), 'SESSION_EARLIER') === 0 && g(ON, rel('f-direction.txt'), 'FILE_EARLIER') >= 1
    && g(OFF, rel('f-tracked-span.txt'), 'SESSION_EARLIER') > 0 && g(ON, rel('f-tracked-span.txt'), 'SESSION_EARLIER') === 0
    && g(ON, rel('f-undecidable.txt'), 'SESSION_EARLIER') === 0 && g(ON, rel('f-undecidable.txt'), 'UNDECIDABLE') >= 1
    && g(ON, rel('f-absence.txt'), 'SESSION_EARLIER') === 0 && g(ON, rel('f-absence.txt'), 'UNDECIDABLE') === 0,
    `PRESERVATION of unit-720 P1-P5 — kp=${g(ON, rel('f-kp.txt'), 'SESSION_EARLIER')} · direction ${g(ON, rel('f-direction.txt'), 'SESSION_EARLIER')}/${g(ON, rel('f-direction.txt'), 'FILE_EARLIER')} · tracked-span OFF ${g(OFF, rel('f-tracked-span.txt'), 'SESSION_EARLIER')} ON ${g(ON, rel('f-tracked-span.txt'), 'SESSION_EARLIER')} · unstamped ${g(ON, rel('f-undecidable.txt'), 'SESSION_EARLIER')}/${g(ON, rel('f-undecidable.txt'), 'UNDECIDABLE')} · absence ${g(ON, rel('f-absence.txt'), 'SESSION_EARLIER')}/${g(ON, rel('f-absence.txt'), 'UNDECIDABLE')}. Three cures did not break the five rows they do not touch`);

  // ---- the new population arithmetic, derived in PREREG from the mint list before this arm existed
  grade('P10', p.textBearing === 7 && p.textTopStamped === 6 && p.textNoStamp === 1
    && p.shapeN.STRING === 1 && p.safeN.SKIPPED === 1,
    `POPULATION — text-bearing=${p.textBearing} (7) top-stamped=${p.textTopStamped} (6) no-stamp=${p.textNoStamp} (1) STRING=${p.shapeN.STRING} (1) SKIPPED=${p.safeN.SKIPPED} (1), registered in PREREG by enumerating the eight minted records BEFORE this arm existed. unit-720's P6 was refuted by exactly this arithmetic`);

  grade('P13', probeAbsent.reason === 'ABSENT' && probeLive.ok === true && probeReal.reason !== 'READABLE',
    `absent=${probeAbsent.reason} · minted=${probeLive.reason} · real corpus=${probeReal.reason}/${probeReal.code} — refusal and absence are DISTINCT values and the real root is refused to this process`);

  grade('C-KEY', keySame === true,
    `the shingle key did not move: \`const W =\` and \`const words =\` are ${keySame === null ? 'UNREADABLE against' : keySame ? 'byte-identical to' : 'DIFFERENT from'} unit-720's. Three cures changed the population and the reporting surface; moving the key as well would make every figure from unit-715/716/718/719/720 incomparable under cover of a bug fix`);

  // C-FORMAT is CARRIED from unit-720's post-hoc P10 and is NOT in this unit's PREREG table, which
  // has no id for it. Labelled as a carried control rather than renumbered into a registered slot.
  grade('C-FORMAT', ON.detail.length >= 1
    && ON.detail.every((l) => /^[^·]+ · \d+ · [^·]+$/.test(l))
    && !Object.values(PLANTED).some((s) => ON.detail.join('\n').includes(s))
    && !Object.values(PLANTED).some((s) => ON.detail.join('\n').includes(words(s).join(' '))),
    `CARRIED from unit-720's post-hoc P10, not registered in this unit's PREREG: detail list is ${ON.detail.length} line(s), every one shaped file · line · record-id, and no planted sentence occurs in it — Calliope's 10:56 term is NO MATCHED TEXT`);
  grade('C-LINE', A.lineDisagree === 0,
    `line-aware shingler agrees with the frozen one on ${A.lineChecked} of ${A.lineChecked} shingles (${A.lineDisagree} disagree) — a reporting-format change must not move the key`);

  // P11 must see every line this arm emits, INCLUDING the verdict notes above.
  for (const r of rows) OUT.push(`  ${r.id}  ${r.v} ${r.note}`);
  OUT.push(`  P11-KP ${ALIEN}`);    // the detector's own known positive, planted in the output
  const blob = OUT.join('\n');
  const leaked = Object.entries(PLANTED).filter(([, s]) => blob.includes(s) || blob.includes(words(s).join(' ')));
  const kpFired = blob.includes(ALIEN);
  grade('P11', leaked.length === 0 && kpFired,
    leaked.length === 0
      ? `no planted sentence occurs in this arm's own captured output, and the check's own KP ${kpFired ? 'FIRES' : 'did NOT fire'} on a source-alien token`
      : `LEAKED: ${leaked.map(([k]) => k).join(', ')}`);

  const existedDuring = fs.existsSync(EPH);
  fs.rmSync(EPH, { recursive: true, force: true });
  const goneAfter = !fs.existsSync(EPH);
  grade('P12', existedDuring && goneAfter,
    `ephemeral root existed during the run (${existedDuring}) and is gone at exit (${goneAfter}); path printed above so it is checkable from outside`);

  console.log('  verdicts:');
  for (const r of rows) console.log(`  ${r.id}  ${r.v.padEnd(8)} ${r.note}`);
  console.log('');
  console.log(`  ${rows.filter((r) => r.v === 'HIT').length} HIT · ${rows.filter((r) => r.v === 'REFUTED').length} REFUTED  of ${rows.length}`);
  console.log('  NOT GRADED HERE, registered in PREREG §"Registered as NOT GRADED here":');
  console.log('   - FIX 3 END-TO-END. Every minted fixture is untracked, so it never enters the');
  console.log('     subtraction pool and the per-file exclusion CANNOT fire against this scan. P7/P8');
  console.log('     grade the LOGIC. The real-scan arm prints both rules\' figures so a run measures it.');
  console.log('   - originDate()\'s first-commit branch — untracked fixtures again, mtime 8 of 8.');
  console.log('   - WHAT is in plain-string records. Fix 1 makes them searchable; nobody has measured');
  console.log('     which records have that shape or what they carry.');
  return rows.some((r) => r.v === 'REFUTED') ? 1 : 0;
}

// ================================================================ REAL SCAN
function realScan() {
  const SESSION_ROOT = SESSION_ROOT_ARG || process.env.KLATCH_SESSION_ROOT
    || path.join(os.homedir(), '.claude', 'projects');
  const SCAN_ROOT = path.isAbsolute(SCAN_ARG) ? SCAN_ARG : path.join(REPO, SCAN_ARG);

  say(`unit-721 — pass-2 instrument + Janus's three fixes · W=${W} (arbitrary, unchanged) · rev ${REV.slice(0, 8)}`);
  say(`  scan root     : ${path.relative(REPO, SCAN_ROOT) || '.'}   (folder name only, per the reporting contract)`);
  say(`  session root  : ${SESSION_ROOT}`);
  say(`  detail out    : ${DETAIL_OUT || '(none — the SESSION_EARLIER list is NOT written anywhere)'}`);
  say('');

  // P9: refuse a root that cannot be read, with a named reason, rather than reporting zero.
  const pr = probeSessionRoot(SESSION_ROOT);
  if (!pr.ok) {
    say(`  REFUSED — session root is ${pr.reason}${pr.code ? ' (' + pr.code + ')' : ''}.`);
    say('  This is NOT "no candidates". `ABSENT` and `REFUSED` have opposite remedies: the first');
    say('  wants a corpus, the second wants a permission. Exiting 2 rather than printing a zero.');
    return 2;
  }
  const scanRootProbe = probeSessionRoot(SCAN_ROOT);
  if (!scanRootProbe.ok) { say(`  REFUSED — scan root is ${scanRootProbe.reason}.`); return 2; }

  const t0 = Date.now();
  const files = scannedFiles(SCAN_ROOT);
  const A = scannedShingles(files);
  const wanted = new Set(A.m.keys());
  say(`  scanned: ${A.read} files · ${A.chars} chars · unreadable ${A.unreadable} · ${A.m.size} shingles at W=${W}`);
  say('');

  const S = sessionSide(SESSION_ROOT, wanted);
  const p = S.probe;
  say('  TIMESTAMP PROBE (before any candidate is scored):');
  say(`    session files ${p.files} · records ${p.recs} · ${p.bytes} bytes · unparseable ${p.unparseable} · unreadable ${p.unreadable} · escaped ${p.escaped}`);
  say(`    shapes: ${Object.entries(p.shapeN).map(([k, v]) => k + '=' + v).join(' · ')}`);
  say(`    safeTexts: OK ${p.safeN.OK} · SKIPPED ${p.safeN.SKIPPED} · CAUGHT ${p.safeN.CAUGHT}`);
  say(`    text-bearing ${p.textBearing} · top-level stamped ${p.textTopStamped} · chain-resolved ${p.textChainStamped} · NO STAMP ${p.textNoStamp}`);
  say(`    stamp coverage over text-bearing records: ${p.coverage === null ? 'n/a' : (p.coverage * 100).toFixed(4) + '%'}`);
  say(`    chain terminations: ${Object.entries(p.chainN).map(([k, v]) => k + '=' + v).join(' · ')}`);
  say('    NOTE: `Date.parse`-finite is a WEAK usability test (unit-718) — it accepts a 1970 stamp.');
  say('    Every direction verdict below is therefore an UPPER bound on decidability.');
  say('');

  const cand = new Map();
  for (const [sh, fl] of A.m) if (S.stamps.has(sh)) cand.set(sh, fl);
  const excl = new Set(files.map((f) => path.relative(REPO, f)));
  const sub = subtractFromTracked(new Set(cand.keys()), excl);
  say(`  intersection with session side (pre-subtraction): ${cand.size}`);
  say(`  tracked text streamed: ${sub.tracked} files (the scanned set is NO LONGER excluded from the pool) · ${sub.read} read · ${sub.chars} chars · unreadable ${sub.unreadable}`);
  say(`  candidate shingles with at least one tracked deriver: ${sub.derivers.size}` +
    (cand.size ? `  (${(100 * sub.derivers.size / cand.size).toFixed(2)}% of the intersection)` : ''));
  say(`  unit-720's global rule would have subtracted ${sub.subtractedLegacy.size} shingle(s) — the pool there was the tracked text OUTSIDE the scanned set`);
  say('');

  const trackedSet = new Set(trackedList());
  const origins = new Map();
  let viaCommit = 0, viaMtime = 0;
  for (const abs of files) {
    const rel = path.relative(REPO, abs);
    const o = originDate(abs, trackedSet);
    origins.set(rel, o);
    if (o.via === 'first-commit') viaCommit++; else viaMtime++;
  }
  say(`  originDate: first-commit ${viaCommit} · mtime ${viaMtime}`);
  say('');

  const { per, detail, removedPairs, removedPairsLegacy } = bucket(cand, sub, S.stamps, S.recIds, origins, true);
  say('  SUBTRACTION, BOTH RULES, over the same inputs — this is the figure that grades FIX 3');
  say(`  end-to-end, which the minted self-test CANNOT reach (every fixture there is untracked):`);
  say(`    per-file rule (this unit)   : ${removedPairs} (shingle,file) pair(s) removed`);
  say(`    global rule  (unit-720)     : ${removedPairsLegacy} pair(s) would have been removed`);
  say(`    delta                       : ${removedPairs - removedPairsLegacy}`);
  say('    A span in exactly two scanned tracked files is removed from BOTH, because each is the');
  say('    other\'s deriver. The reported total can only FALL under this rule; it cannot rise.');
  say('');
  let fSE = 0, fFE = 0, fUD = 0, nSE = 0, nFE = 0, nUD = 0;
  for (const v of per.values()) {
    if (v.SESSION_EARLIER) { fSE++; nSE += v.SESSION_EARLIER; }
    if (v.FILE_EARLIER) { fFE++; nFE += v.FILE_EARLIER; }
    if (v.UNDECIDABLE) { fUD++; nUD += v.UNDECIDABLE; }
  }
  say('  DIRECTION BUCKETS (only SESSION_EARLIER is a candidate; the other two are suppressed):');
  say(`    SESSION_EARLIER : ${fSE} file(s) · ${nSE} occurrence(s)   <-- the reported set`);
  say(`    FILE_EARLIER    : ${fFE} file(s) · ${nFE} occurrence(s)   suppressed — the file is the origin`);
  say(`    UNDECIDABLE     : ${fUD} file(s) · ${nUD} occurrence(s)   suppressed — no usable stamp`);
  say('');

  if (DETAIL_OUT) {
    fs.writeFileSync(DETAIL_OUT, detail.join('\n') + (detail.length ? '\n' : ''));
    say(`  wrote ${detail.length} SESSION_EARLIER detail line(s) to --detail-out. That file is for Janus`);
    say('  privately and must NOT be committed to this repo. Nothing from it is printed here.');
  } else if (detail.length) {
    say(`  ${detail.length} SESSION_EARLIER detail line(s) were computed and DISCARDED (no --detail-out).`);
  }
  say('');
  say(`  elapsed ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  return 0;
}

process.exit(SELF_TEST ? selfTest() : realScan());
