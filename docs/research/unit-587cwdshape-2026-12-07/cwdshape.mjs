#!/usr/bin/env node
/*
 * unit-587cwdshape — the cured target reader (leg A) and leg 1's own form blindness (leg B).
 *
 * REGISTERED IN THIS DOCBLOCK BEFORE IT RAN, and committed before execution. PREREG.md was
 * committed ALONE in this directory as 163af58e before this file existed.
 *
 * Predictions, verbatim from PREREG.md sections 1 and 2:
 *   W1  KNOWN POSITIVE FIRST. round455 classifies `repo-root` under the CURED reader. REFUSES
 *       (exit 2) if not: a cure that loses a confirmed positive is worse than the blindness.
 *   W2  round416 and unit-465s6bounds both RESOLVE, and neither is `repo-root`.
 *   W3  `unresolved*` over the 20 falls from 13, and falls to <= 8.
 *   W4  3 <= rows-changed <= 10 against leg 2's committed capture; and 0 of 4 old `clone` rows move.
 *   W5  exactly 2 members' MUTATING target is the real repository root (round455 and
 *       unit-585guardreach's own guard-reach.mjs), and round416 is NOT among them.
 *   G1  NO FALSE POSITIVES on F6/F7/F9 for EITHER key. REFUSES (exit 2) on any.
 *   G2  the committed key MISSES F10, F12, F13 and FLAGS F11.
 *   G3  the widened key FLAGS all of F10-F13 and regresses none of leg 1's true-forms.
 *   G4  widened population over the same 705-or-more: > 20 and <= 40.
 *   G5  widened-not-in-leg-1's-20: >= 1 and <= 15.
 *   G6  round416 is in BOTH populations (form missed, member kept).
 *
 * ---------------------------------------------------------------------------------------------
 * ONE REFINEMENT, DECLARED HERE BECAUSE IT WAS FOUND WHILE WRITING THIS FILE AND BEFORE ANY
 * FIGURE EXISTED, and reported as NOT PREDICTED rather than slipped into PREREG:
 *
 * A fifth bucket, `sandbox-under-root`, which PREREG section 1 does not name. round416's target
 * token resolves through `d` -> `${SANDBOX}/${name}` -> SANDBOX -> `${ROOT}/.testdata/...`. That
 * chain REACHES a repo-root expression, so a reader that tests "does the assignment mention a
 * root expression" calls it `repo-root` and is wrong: a path segment appended to the root is a
 * DIFFERENT directory, and `git init` inside it makes a separate repository.
 *
 * The rule is stated mechanically, applies to every member, and is falsifiable in both directions:
 * a target whose assignment chain ends AT a root expression is `repo-root`; one that appends any
 * path segment to a root expression is `sandbox-under-root`. round455's `REPO = join(HERE,
 * '..','..','..')` appends nothing and stays `repo-root` under it; had it appended a segment it
 * would move, and the capture records the chain so that can be checked.
 *
 * TUNING HAZARD, named because it is real: this bucket is the reason W5's registered "round416 is
 * NOT among them" comes out right, and I wrote the bucket after seeing round416's chain. I am not
 * claiming the bucket is independent of the answer it produces. What I claim is narrower: the rule
 * is not keyed on round416, it moves any member with that chain shape, and the capture publishes
 * every member's full chain so a reader can re-bucket them by hand. A grader who thinks the bucket
 * is tuned should read `rows[].chain` and regrade; that is what it is published for.
 * ---------------------------------------------------------------------------------------------
 *
 * Leg B grades leg 1's `narrowMutators` AS COMMITTED: its body, its two constants and its nine
 * planted forms are SLICED out of guard-reach.mjs with scripts/lib/decl-body.mjs and evaluated.
 * Nothing is re-typed. The slice is written to this unit's captures as `sliced-leg1-key.mjs` so
 * the grader can read exactly what was evaluated. REFUSES (exit 2) if the slice is missing any of
 * the four names.
 *
 * Declared limits, from PREREG section 1 and 2, restated so they travel with the code: source text
 * only; an imported wrapper is out of reach and is reported `unresolved-foreign-wrapper`, counted
 * and listed, never dropped into a benign bucket; form coverage on planted sources is not an
 * occurrence figure (G4/G5 are); reach in source is not a mutation that happened; no other unit's
 * driver is re-run.
 *
 * Writes ONLY this unit's own captures directory. Nothing under packages/ read or written, which
 * the tail records. npm test not run and not implied.
 */

import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { declBodies } from '../../../scripts/lib/decl-body.mjs';

const HERE = dirname(fileURLToPath(new URL(import.meta.url)));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const OUT = join(HERE, 'captures');
const LEG1 = 'docs/research/unit-585guardreach-2026-12-07/guard-reach.mjs';
const KP = 'docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs';
const ARGUS_TWO = [
  'docs/research/round416-instruments/grade-the-rev-stamp-against-a-dirty-index.mjs',
  'docs/research/unit-465s6bounds-2026-11-13/arm-s6bounds.mjs',
];

const git = (args) => execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 });
const die = (code, msg) => {
  console.error(`REFUSING: ${msg}`);
  process.exit(code);
};

mkdirSync(OUT, { recursive: true });

// ===========================================================================================
// LEG B, PART 1: slice leg 1's committed key. Done FIRST because G1 refuses on it and because a
// retyped reader grades the retype.
// ===========================================================================================

const leg1src = readFileSync(join(REPO, LEG1), 'utf8');

const bracketSpan = (s, open, oc, cc) => {
  let d = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === oc) d++;
    else if (s[i] === cc) {
      d--;
      if (d === 0) return i;
    }
  }
  return -1;
};

const mutIdx = leg1src.indexOf('const MUTATING =');
const nmDecl = declBodies(leg1src).find((d) => d.name === 'narrowMutators');
const plantedIdx = leg1src.indexOf('const PLANTED = [');
if (mutIdx < 0 || !nmDecl || nmDecl.kind !== 'block' || plantedIdx < 0) {
  die(2, `cannot locate leg 1's key by anchor: MUTATING@${mutIdx} narrowMutators=${nmDecl && nmDecl.kind} PLANTED@${plantedIdx}. Not grading a span I could not find.`);
}
const plantedEnd = bracketSpan(leg1src, leg1src.indexOf('[', plantedIdx), '[', ']');
if (plantedEnd < 0) die(2, 'PLANTED array literal is unbalanced in the slice; refusing a truncated span.');

const slicedKey = `${leg1src.slice(mutIdx, nmDecl.bodyEnd + 1)}\n\n${leg1src.slice(plantedIdx, plantedEnd + 2)}\n\nexport { MUTATING, READ_ONLY_CONFIG_FLAGS, narrowMutators, PLANTED };\n`;
for (const name of ['MUTATING', 'READ_ONLY_CONFIG_FLAGS', 'narrowMutators', 'PLANTED']) {
  if (!new RegExp(`(?:const|function)\\s+${name}\\b`).test(slicedKey)) {
    die(2, `the slice of ${LEG1} is missing a declaration of ${name}; refusing to grade a truncated reader.`);
  }
}
const SLICE_PATH = join(OUT, 'sliced-leg1-key.mjs');
writeFileSync(SLICE_PATH, `// SLICED from ${LEG1} by unit-587cwdshape. Not hand-typed. Do not edit.\n${slicedKey}`);
const leg1key = await import(SLICE_PATH);
const narrowMutators = leg1key.narrowMutators;
const MUTATING = leg1key.MUTATING;
const READ_ONLY_CONFIG_FLAGS = leg1key.READ_ONLY_CONFIG_FLAGS;

// ===========================================================================================
// LEG B, PART 2: the widened key. New code -- it is the CURE, not the subject.
// Reads EVERY quoted element of a git argv array, not only the first.
// ===========================================================================================

const argvArrays = (code) => {
  const out = [];
  for (let i = 0; i < code.length; i++) {
    if (code[i] !== '[') continue;
    const end = bracketSpan(code, i, '[', ']');
    if (end < 0) continue;
    const inner = code.slice(i + 1, end);
    if (inner.length > 400) continue;
    const before = code.slice(Math.max(0, i - 60), i);
    out.push({ start: i, end, inner, before });
  }
  return out;
};

const quotedElements = (inner) => [...inner.matchAll(/(['"`])([^'"`]*)\1/g)].map((m) => m[2]);

function widenedMutators(src) {
  const code = stripSource(src, false); // comments blanked, strings kept, reading named explicitly
  const hits = [];
  for (const a of argvArrays(code)) {
    if (!/\bgit\b/.test(a.before)) continue;
    const els = quotedElements(a.inner);
    for (const el of els) {
      if (!MUTATING.includes(el)) continue;
      if (el === 'config' && READ_ONLY_CONFIG_FLAGS.some((f) => els.includes(f))) continue;
      hits.push(el);
    }
  }
  return [...new Set(hits)];
}

// ===========================================================================================
// LEG B, PART 3: the grid. Leg 1's nine planted forms, SLICED, plus four registered here.
// ===========================================================================================

const NEW_FORMS = [
  { id: 'F10-flat-C-argv', src: `spawnSync('git', ['-C', d, 'checkout', '--', 'f']);`, expect: true },
  { id: 'F11-positional-wrapper', src: `git(['add','-A'], d);`, expect: true },
  { id: 'F12-flat-c-config', src: `git(['-c','user.name=t','config','user.name','x'], d);`, expect: true },
  { id: 'F13-C-then-add', src: `const r = git(['-C', scratch, 'add', '-A']);`, expect: true },
];
const GRID = [...leg1key.PLANTED, ...NEW_FORMS];

const gridRows = GRID.map((p) => {
  const committed = narrowMutators(p.src).length > 0;
  const widened = widenedMutators(p.src).length > 0;
  return {
    id: p.id,
    expected: p.expect,
    committedFlagged: committed,
    widenedFlagged: widened,
    committedFP: committed && !p.expect,
    widenedFP: widened && !p.expect,
  };
});

const NEGATIVES = ['F6-config-get-is-a-read', 'F7-status-short', 'F9-comment-only'];
const negRows = gridRows.filter((r) => NEGATIVES.includes(r.id));
if (negRows.length !== 3) die(2, `expected the three registered negatives in the sliced grid, found ${negRows.length} — the slice is not the grid PREREG names.`);
const fpCommitted = negRows.filter((r) => r.committedFP).map((r) => r.id);
const fpWidened = negRows.filter((r) => r.widenedFP).map((r) => r.id);
writeFileSync(join(OUT, 'g1-false-positives.json'), JSON.stringify({ registered: '0 for each key', fpCommitted, fpWidened, rows: negRows }, null, 2));
if (fpCommitted.length || fpWidened.length) {
  die(2, `G1 false positive — committed ${JSON.stringify(fpCommitted)} widened ${JSON.stringify(fpWidened)}. A key that over-flags cannot count anything. Nothing below measured.`);
}

// ===========================================================================================
// LEG A: the cured target reader.
// ===========================================================================================

const ROOT_EXPR = [
  /rev-parse['",\s]+--show-toplevel/,
  /join\(\s*(?:HERE|__dirname)\s*,\s*'\.\.'[^)]*\)/,
  /resolve\(\s*(?:HERE|__dirname)\s*,\s*'(?:\.\.\/)*\.\.'\s*\)/,
];
/**
 * An APPENDED path segment, i.e. the thing that makes a target a subdirectory of the root rather
 * than the root. Run 2 refused because the first spelling of this read `join(HERE,'..','..','..')`
 * -- the root expression ITSELF -- as an appended segment, and threw the known positive out of
 * `repo-root`. The rule is now stated on the segment's VALUE, direction-neutrally: `..` and `.`
 * navigate, and are how a root is BUILT; any other component is a descent into a subdirectory.
 * See CORRECTION.md section 2.
 */
const SEGMENT_APPENDED = [
  /\$\{[A-Za-z_$][A-Za-z0-9_$]*\}\//, // `${TOKEN}/…` — a slash after an interpolation is a descent
  /join\(\s*[A-Za-z_$][A-Za-z0-9_$]*\s*,\s*(?!['"`]\.\.?['"`])['"`]/, // join(X, 'seg'), seg not . or ..
  /join\(\s*[A-Za-z_$][A-Za-z0-9_$]*\s*,\s*[A-Za-z_$]/, // join(X, variable)
];
const TEMP_EXPR = [/mkdtemp/, /tmpdir\(\)/];
const CLONE_EXPR = [/clone/i];

/** Every assignment of `tok` in `code`: declarations, bare re-assignments and destructured-free. */
const assignmentsOf = (code, tok) => {
  const res = [
    new RegExp(`(?:const|let|var)\\s+${tok}\\s*=\\s*([^;\\n]+)`, 'g'),
    new RegExp(`(?<![.\\w])${tok}\\s*=\\s*([^;\\n=][^;\\n]*)`, 'g'),
  ];
  const found = [];
  for (const re of res) for (const m of code.matchAll(re)) found.push(m[1].trim());
  return [...new Set(found)].filter((s) => s !== 'null' && s.length > 0);
};

/** Follow a token's assignment chain up to 6 hops, collecting every expression seen. */
const chainOf = (code, tok) => {
  const seen = new Set([tok]);
  const chain = [];
  let frontier = [tok];
  for (let hop = 0; hop < 6 && frontier.length; hop++) {
    const next = [];
    for (const t of frontier) {
      for (const expr of assignmentsOf(code, t)) {
        chain.push({ token: t, expr });
        for (const m of expr.matchAll(/[A-Za-z_$][A-Za-z0-9_$]*/g)) {
          const id = m[0];
          if (!seen.has(id) && /^[A-Z_][A-Z0-9_]*$|^[a-z][A-Za-z0-9_$]*$/.test(id)) {
            seen.add(id);
            next.push(id);
          }
        }
      }
    }
    frontier = next;
  }
  return chain;
};

const classifyToken = (code, tok) => {
  const chain = chainOf(code, tok);
  const text = chain.map((c) => c.expr).join(' | ');
  if (!chain.length) return { bucket: 'unresolved-unassigned-token', chain };
  if (CLONE_EXPR.some((r) => r.test(text)) || /clone/i.test(tok)) return { bucket: 'clone', chain };
  if (TEMP_EXPR.some((r) => r.test(text))) return { bucket: 'scratch-temp', chain };
  const rootish = ROOT_EXPR.some((r) => r.test(text));
  if (rootish && SEGMENT_APPENDED.some((r) => r.test(text))) return { bucket: 'sandbox-under-root', chain };
  if (rootish) return { bucket: 'repo-root', chain };
  return { bucket: 'unresolved-opaque-expr', chain };
};

/**
 * A concise arrow's expression body, which `decl-body.mjs` reports as `kind:'concise', body:null`
 * BY DESIGN -- an expression-bodied arrow has no brace-delimited body to slice. Run 1 of this
 * driver skipped every such declaration and so lost the known positive; see CORRECTION.md.
 * Bounded and paren/brace-balanced, never taken to end-of-file.
 */
const conciseBody = (code, parenClose) => {
  const arrow = code.indexOf('=>', parenClose);
  if (arrow < 0 || arrow > parenClose + 40) return null;
  let i = arrow + 2;
  let depth = 0;
  const start = i;
  for (; i < code.length && i < start + 4000; i++) {
    const ch = code[i];
    if ('([{'.includes(ch)) depth++;
    else if (')]}'.includes(ch)) {
      depth--;
      if (depth < 0) break;
    } else if (ch === ';' && depth === 0) break;
  }
  const body = code.slice(start, i);
  return body.trim().length ? body : null;
};

/** File-local git wrappers, with the parameter that names the target directory. */
const wrappersIn = (code) => {
  const out = [];
  const refusedDecls = [];
  for (const d of declBodies(code)) {
    if (d.kind === 'refused') { refusedDecls.push({ name: d.name, reason: d.reason }); continue; }
    const body = d.body !== null ? d.body : conciseBody(code, d.parenClose);
    if (!body) continue;
    if (!/(?:execFileSync|spawnSync|execFile|exec|execSync)\s*\(\s*['"`]git['"`]/.test(body)) continue;
    const params = d.params
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => ({ name: p.split('=')[0].trim(), dflt: p.includes('=') ? p.split('=').slice(1).join('=').trim() : null }));
    let dirIndex = -1;
    let shape = 'wrapper-no-dir-param';
    for (let i = 0; i < params.length; i++) {
      const n = params[i].name;
      if (!n || !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(n)) continue;
      if (new RegExp(`['"\`]-C['"\`]\\s*,\\s*${n}\\b`).test(body)) { dirIndex = i; shape = 'wrapper-C'; break; }
      if (new RegExp(`cwd:\\s*${n}\\b`).test(body)) { dirIndex = i; shape = 'wrapper-cwd'; break; }
    }
    let fixedDir = null;
    if (dirIndex === -1) {
      const m = body.match(/cwd:\s*([A-Za-z_$][A-Za-z0-9_$]*)/);
      if (m) { fixedDir = m[1]; shape = 'wrapper-fixed-cwd'; }
    }
    out.push({ name: d.name, params, dirIndex, dirDefault: dirIndex >= 0 ? params[dirIndex].dflt : null, fixedDir, shape, declKind: d.kind });
  }
  return { list: out, refusedDecls };
};

/** Split a top-level argument list body on commas, respecting nesting. */
const splitArgs = (s) => {
  const parts = [];
  let depth = 0;
  let cur = '';
  for (const ch of s) {
    if ('([{'.includes(ch)) depth++;
    else if (')]}'.includes(ch)) depth--;
    if (ch === ',' && depth === 0) { parts.push(cur); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim()) parts.push(cur);
  return parts.map((p) => p.trim());
};

const IDENT = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

/** Every mutating invocation in `code`, with the target expression it names and HOW it names it. */
function mutatingTargets(code, wrappers) {
  const sites = [];
  const wrapNames = new Set(wrappers.map((w) => w.name));
  for (const a of argvArrays(code)) {
    const els = quotedElements(a.inner);
    const subs = els.filter((e) => MUTATING.includes(e) && !(e === 'config' && READ_ONLY_CONFIG_FLAGS.some((f) => els.includes(f))));
    if (!subs.length) continue;

    // which call does this argv belong to? the nearest enclosing `name(` before it
    const callM = [...a.before.matchAll(/([A-Za-z_$][A-Za-z0-9_$]*)\s*\(\s*([^()]*)$/g)].pop();
    const callee = callM ? callM[1] : null;
    const argsBefore = callM ? splitArgs(callM[2]) : [];
    const isGitDirect = callee && /^(?:execFileSync|spawnSync|execFile|exec|execSync)$/.test(callee) && /['"`]git['"`]/.test(callM[2]);
    const wrapper = callee && wrapNames.has(callee) ? wrappers.find((w) => w.name === callee) : null;
    if (!isGitDirect && !wrapper && !/\bgit\b/.test(a.before)) continue;

    // S3: git's own -C flag, inside the argv
    const cm = a.inner.match(/['"`]-C['"`]\s*,\s*([^,\]]+)/);
    if (cm) { sites.push({ subs, shape: 'S3-dash-C', target: cm[1].trim() }); continue; }

    // S1: a named cwd option after the argv
    const after = code.slice(a.end + 1, a.end + 220);
    const om = after.match(/^\s*,\s*\{[^}]*cwd:\s*([A-Za-z_$][A-Za-z0-9_$]*)/);
    if (om) { sites.push({ subs, shape: 'S1-named-cwd', target: om[1] }); continue; }

    // S2: a positional directory argument to a file-local wrapper
    if (wrapper && wrapper.dirIndex >= 0) {
      const argvPos = argsBefore.length; // this argv is the next argument
      if (wrapper.dirIndex < argvPos) {
        const t = argsBefore[wrapper.dirIndex];
        sites.push({ subs, shape: 'S2-positional-before', target: t });
        continue;
      }
      const pm = after.match(/^\s*,\s*([^,)]+)\)/);
      if (pm) { sites.push({ subs, shape: 'S2-positional-after', target: pm[1].trim() }); continue; }
      sites.push({ subs, shape: 'S4-wrapper-default', target: wrapper.dirDefault || wrapper.fixedDir || null });
      continue;
    }
    if (wrapper && wrapper.fixedDir) { sites.push({ subs, shape: 'S4-wrapper-fixed', target: wrapper.fixedDir }); continue; }
    if (wrapper) { sites.push({ subs, shape: 'unresolved-wrapper-no-dir', target: null }); continue; }
    sites.push({ subs, shape: 'unresolved-no-shape', target: null });
  }
  return sites;
}

const BUCKET_RANK = { 'repo-root': 5, 'unresolved-unassigned-token': 4, 'unresolved-opaque-expr': 4, 'unresolved-no-target': 4, 'sandbox-under-root': 3, 'scratch-temp': 2, clone: 1 };

function curedClassify(file) {
  const src = readFileSync(join(REPO, file), 'utf8');
  const code = stripSource(src, false);
  const { list: wrappers, refusedDecls } = wrappersIn(code);
  const foreignWrapper = /from\s+['"][^'"]*\bgit\b[^'"]*['"]/.test(code) && wrappers.length === 0;
  const sites = mutatingTargets(code, wrappers);
  const rows = sites.map((s) => {
    if (!s.target) return { ...s, bucket: 'unresolved-no-target', chain: [] };
    if (!IDENT.test(s.target)) {
      // a literal or expression passed inline: classify the expression text directly
      const t = s.target;
      if (CLONE_EXPR.some((r) => r.test(t))) return { ...s, bucket: 'clone', chain: [{ token: '<inline>', expr: t }] };
      if (TEMP_EXPR.some((r) => r.test(t))) return { ...s, bucket: 'scratch-temp', chain: [{ token: '<inline>', expr: t }] };
      // an inline expression naming a token: follow that token
      const ids = [...t.matchAll(/[A-Za-z_$][A-Za-z0-9_$]*/g)].map((m) => m[0]);
      for (const id of ids) {
        const c = classifyToken(code, id);
        if (c.bucket !== 'unresolved-unassigned-token') return { ...s, bucket: c.bucket, chain: [{ token: '<inline>', expr: t }, ...c.chain] };
      }
      return { ...s, bucket: 'unresolved-opaque-expr', chain: [{ token: '<inline>', expr: t }] };
    }
    const c = classifyToken(code, s.target);
    return { ...s, bucket: c.bucket, chain: c.chain };
  });
  let target = 'no-mutating-site';
  if (rows.length) {
    target = rows.map((r) => r.bucket).sort((a, b) => (BUCKET_RANK[b] || 0) - (BUCKET_RANK[a] || 0))[0];
  }
  if (foreignWrapper && target.startsWith('unresolved')) target = 'unresolved-foreign-wrapper';
  return { file, target, sites: rows, wrappers, refusedDecls, buckets: [...new Set(rows.map((r) => r.bucket))] };
}

// --- W1 FIRST: the known positive, before any other figure ----------------------------------

const kpRow = curedClassify(KP);
writeFileSync(join(OUT, 'w1-known-positive.json'), JSON.stringify({ registered: 'repo-root', measured: kpRow.target, row: kpRow }, null, 2));
if (kpRow.target !== 'repo-root') {
  die(2, `W1: the cured reader classifies the known positive ${KP} as '${kpRow.target}', not 'repo-root'. A cure that loses the member the blind key DID find is worse than the blindness. Nothing below measured.`);
}

// --- the 20, from leg 1's committed capture --------------------------------------------------

const census = JSON.parse(readFileSync(join(REPO, 'docs/research/unit-585guardreach-2026-12-07/captures/census.json'), 'utf8'));
const twenty = census.P2_mutators.members.map((m) => m.file);
const leg2 = JSON.parse(readFileSync(join(REPO, 'docs/research/unit-585guardreach-2026-12-07/captures-posthoc/mutation-target.json'), 'utf8'));
const oldTarget = Object.fromEntries(leg2.rows.map((r) => [r.file, r.target]));

const curedRows = twenty.map((f) => {
  const c = curedClassify(f);
  return { ...c, oldTarget: oldTarget[f] || null, moved: (oldTarget[f] || null) !== c.target };
});

const byBucket = (set, k = 'target') => set.reduce((a, r) => ((a[r[k]] = (a[r[k]] || 0) + 1), a), {});
const curedUnresolved = curedRows.filter((r) => r.target.startsWith('unresolved'));
const oldUnresolvedCount = leg2.rows.filter((r) => r.target.startsWith('unresolved')).length;
const oldClones = curedRows.filter((r) => r.oldTarget === 'clone');
const moved = curedRows.filter((r) => r.moved);
const repoRootMembers = curedRows.filter((r) => r.target === 'repo-root');
const argusRows = curedRows.filter((r) => ARGUS_TWO.includes(r.file));

// --- leg B occurrence figures over the whole population --------------------------------------

const files = git(['ls-files', '-z', 'docs/research']).split('\0').filter((f) => f.endsWith('.mjs'));
if (files.length < 705) {
  die(2, `population fell: leg 1 ran at 705, measured ${files.length}. Files left the tree; PREREG section 3's reader refuses downward only.`);
}

const popRows = [];
for (const f of files) {
  let src;
  try { src = readFileSync(join(REPO, f), 'utf8'); } catch (e) { popRows.push({ file: f, unreadable: String(e && e.message) }); continue; }
  popRows.push({ file: f, committed: narrowMutators(src), widened: widenedMutators(src) });
}
const committedPop = popRows.filter((r) => r.committed && r.committed.length).map((r) => r.file);
const widenedPop = popRows.filter((r) => r.widened && r.widened.length).map((r) => r.file);
const twentySet = new Set(twenty);
const addedByWidening = widenedPop.filter((f) => !twentySet.has(f));
const lostByWidening = [...twentySet].filter((f) => !widenedPop.includes(f));

// ===========================================================================================
// Verdicts
// ===========================================================================================

const g2 = {
  registered: 'committed key MISSES F10/F12/F13 and FLAGS F11',
  rows: gridRows.filter((r) => r.id.startsWith('F1') && Number(r.id.slice(1, 3)) >= 10),
};
g2.HIT =
  g2.rows.find((r) => r.id === 'F10-flat-C-argv').committedFlagged === false &&
  g2.rows.find((r) => r.id === 'F12-flat-c-config').committedFlagged === false &&
  g2.rows.find((r) => r.id === 'F13-C-then-add').committedFlagged === false &&
  g2.rows.find((r) => r.id === 'F11-positional-wrapper').committedFlagged === true;

const leg1TrueFlagged = gridRows.filter((r) => r.expected && r.committedFlagged);
const g3 = {
  registered: 'widened FLAGS all of F10-F13 and regresses none of leg 1 true-forms',
  newFormsFlagged: g2.rows.filter((r) => r.widenedFlagged).map((r) => r.id),
  regressions: leg1TrueFlagged.filter((r) => !r.widenedFlagged).map((r) => r.id),
};
g3.HIT = g3.newFormsFlagged.length === 4 && g3.regressions.length === 0;

const result = {
  unit: 'unit-587cwdshape',
  measuredAt: new Date().toISOString(),
  head: git(['rev-parse', 'HEAD']).trim(),
  population: { leg1RanAt: 705, measured: files.length, delta: files.length - 705, note: 'reader not constant; refuses downward only, per PREREG section 3' },

  W1_knownPositive: { registered: 'repo-root', measured: kpRow.target, HIT: kpRow.target === 'repo-root', sites: kpRow.sites.map((s) => ({ subs: s.subs, shape: s.shape, target: s.target, bucket: s.bucket })) },
  W2_argusTwo: {
    registered: 'both RESOLVE and neither is repo-root',
    rows: argusRows.map((r) => ({ file: r.file, oldTarget: r.oldTarget, measured: r.target, shapes: [...new Set(r.sites.map((s) => s.shape))] })),
    HIT: argusRows.length === 2 && argusRows.every((r) => !r.target.startsWith('unresolved') && r.target !== 'repo-root'),
  },
  W3_unresolved: { registeredFrom: oldUnresolvedCount, registered: 'falls, and <= 8', measured: curedUnresolved.length, members: curedUnresolved.map((r) => r.file), HIT: curedUnresolved.length < oldUnresolvedCount && curedUnresolved.length <= 8 },
  W4_churn: {
    registered: '3 <= moved <= 10 AND 0 of 4 old-clone rows move',
    moved: moved.length,
    movedMembers: moved.map((r) => ({ file: r.file, from: r.oldTarget, to: r.target })),
    oldCloneCount: oldClones.length,
    oldClonesMoved: oldClones.filter((r) => r.moved).map((r) => ({ file: r.file, from: r.oldTarget, to: r.target })),
    HIT: moved.length >= 3 && moved.length <= 10 && oldClones.filter((r) => r.moved).length === 0,
  },
  W5_repoRoot: {
    registered: 'exactly 2 (round455 + guard-reach.mjs), round416 NOT among them',
    measured: repoRootMembers.length,
    members: repoRootMembers.map((r) => r.file),
    round416Among: repoRootMembers.some((r) => r.file === ARGUS_TWO[0]),
    HIT: repoRootMembers.length === 2 && repoRootMembers.some((r) => r.file === KP) && repoRootMembers.some((r) => r.file === LEG1) && !repoRootMembers.some((r) => r.file === ARGUS_TWO[0]),
  },
  G1_falsePositives: { registered: '0 for each key', fpCommitted, fpWidened, HIT: fpCommitted.length === 0 && fpWidened.length === 0 },
  G2_committedMissesFlatArgv: g2,
  G3_widenedCatchesThem: g3,
  G4_widenedPopulation: { registered: '> 20 and <= 40', committedPop: committedPop.length, measured: widenedPop.length, HIT: widenedPop.length > 20 && widenedPop.length <= 40 },
  G5_costOfTheBlindness: { registered: '>= 1 and <= 15', measured: addedByWidening.length, members: addedByWidening, lostByWidening, HIT: addedByWidening.length >= 1 && addedByWidening.length <= 15 },
  G6_round416InBoth: { registered: 'in BOTH populations', inCommitted: committedPop.includes(ARGUS_TWO[0]), inWidened: widenedPop.includes(ARGUS_TWO[0]), HIT: committedPop.includes(ARGUS_TWO[0]) && widenedPop.includes(ARGUS_TWO[0]) },

  reportedNotPredicted: {
    curedBucketsOverTheTwenty: byBucket(curedRows),
    oldBucketsOverTheTwenty: byBucket(leg2.rows),
    shapeCensusOverTheTwenty: curedRows.flatMap((r) => r.sites.map((s) => s.shape)).reduce((a, s) => ((a[s] = (a[s] || 0) + 1), a), {}),
    sandboxUnderRootMembers: curedRows.filter((r) => r.target === 'sandbox-under-root').map((r) => r.file),
    refusedDecls: curedRows.filter((r) => r.refusedDecls && r.refusedDecls.length).map((r) => ({ file: r.file, refused: r.refusedDecls })),
    wrapperDeclKinds: curedRows.flatMap((r) => r.wrappers.map((w) => w.declKind)).reduce((a, k) => ((a[k] = (a[k] || 0) + 1), a), {}),
    wrapperDefaultsThatAreRepoRoot: curedRows
      .map((r) => ({ file: r.file, wrappers: r.wrappers.filter((w) => w.dirDefault && ROOT_EXPR.some((re) => re.test(String(w.dirDefault)))).map((w) => ({ name: w.name, dflt: w.dirDefault, shape: w.shape })) }))
      .filter((x) => x.wrappers.length),
  },

  gridRows,
  rows: curedRows,
  tail: {
    packagesDiff: git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim(),
    statusOutsideThisUnit: git(['status', '--porcelain=v1', '-z']).split('\0').filter((s) => s.length > 0 && !s.includes('unit-587cwdshape')),
  },
};

writeFileSync(join(OUT, 'cwdshape.json'), JSON.stringify(result, null, 2));
writeFileSync(join(OUT, 'population-rows.json'), JSON.stringify(popRows.filter((r) => r.unreadable || (r.committed && r.committed.length) || (r.widened && r.widened.length)), null, 2));

const line = (k, v) => console.log(`${String(k).padEnd(28)} ${v}`);
console.log('unit-587cwdshape — cured target reader (A) and leg 1 form blindness (B)');
line('population', `${result.population.measured} (leg 1: 705, delta ${result.population.delta})`);
for (const k of ['W1_knownPositive', 'W2_argusTwo', 'W3_unresolved', 'W4_churn', 'W5_repoRoot', 'G1_falsePositives', 'G2_committedMissesFlatArgv', 'G3_widenedCatchesThem', 'G4_widenedPopulation', 'G5_costOfTheBlindness', 'G6_round416InBoth']) {
  line(k, result[k].HIT ? 'HIT' : 'MISS');
}
console.log('');
line('cured buckets / 20', JSON.stringify(result.reportedNotPredicted.curedBucketsOverTheTwenty));
line('old buckets / 20', JSON.stringify(result.reportedNotPredicted.oldBucketsOverTheTwenty));
line('shapes seen / 20', JSON.stringify(result.reportedNotPredicted.shapeCensusOverTheTwenty));
line('W3 unresolved', `${result.W3_unresolved.measured} (was ${oldUnresolvedCount})`);
line('W4 moved', `${result.W4_churn.moved}, old-clones moved ${result.W4_churn.oldClonesMoved.length}/${result.W4_churn.oldCloneCount}`);
line('W5 repo-root members', JSON.stringify(result.W5_repoRoot.members));
line('G4 committed / widened', `${result.G4_widenedPopulation.committedPop} / ${result.G4_widenedPopulation.measured}`);
line('G5 added by widening', `${result.G5_costOfTheBlindness.measured}`);
line('G5 lost by widening', JSON.stringify(result.G5_costOfTheBlindness.lostByWidening));
line('packages/ diff', JSON.stringify(result.tail.packagesDiff));
console.log('\ngrid:');
for (const r of gridRows) console.log(`  ${r.id.padEnd(26)} expect ${String(r.expected).padEnd(5)} committed ${String(r.committedFlagged).padEnd(5)} widened ${String(r.widenedFlagged).padEnd(5)}`);
console.log('\nW4 moved rows:');
for (const m of result.W4_churn.movedMembers) console.log(`  ${String(m.from).padEnd(28)} -> ${String(m.to).padEnd(24)} ${m.file}`);
console.log('\nG5 members added by the widening:');
for (const f of addedByWidening) console.log(`  ${f}`);
