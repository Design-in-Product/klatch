/**
 * unit-666 arm — does `)` earn a place in `verify-launch-turn-reach.mjs`'s statement-position key,
 * under my own hand, and what does adding it cost?
 *
 * Grades P1, P2a/P2b, P3, P4a/P4b, P5, P6 and P8 of `PREREG.md`. P4c (is `IF_RETURN` genuinely
 * HELD) is NOT graded here — it is a behavioural question and is driven by re-running Theseus's
 * `unit-665/held665.test.ts` unmodified; see RESULTS.md §P4c.
 *
 * ## The rival reader is generated, never typed (C3)
 *
 * The applied key is this gate with ONE line substituted:
 *
 *   return last === '{' || last === ';';
 *     →  return last === '{' || last === ';' || last === ')';
 *
 * The substitution REFUSES unless that line matches exactly once. A hand-typed rival reader grades
 * the typist, not the key (`feedback_a_hand_typed_reader_is_not_a_slice`).
 *
 * ## Every locator counts and refuses (C4) — and this is the class this arm exists downstream of
 *
 * `unit-665`'s single MISS was a locator: `src.indexOf(<call text>)` where that text occurs TWICE
 * in `routes/messages.ts` (`:133` and `:199`, identical but for indentation), so all seven of its
 * cells measured the uncrippled twin. Convention T1,
 * `docs/operations/arm-locator-conventions-theseus-2026-12-21.md`.
 *
 * Two mechanisms here, not one:
 *
 * 1. The cripple ANCHOR carries its indentation, and `plantOnce` refuses unless the anchor matches
 *    exactly once. (Measured at open: the indented anchor matches 1, the bare call text matches 2.)
 * 2. The character LOCATOR is bounded to the planted region by construction — it searches from the
 *    plant offset and refuses unless exactly one call needle falls inside the planted length. An
 *    offset the planter already knows cannot be ambiguous; a re-search of the whole file can.
 *
 * ## The impossible cell is printed, not suppressed (C5)
 *
 * Every row prints the character the reader measured, including rows where a character is
 * impossible (a call in no span has no span-relative prefix) — those print `n/a` from the measuring
 * code's own branch, never a plausible-looking value. `unit-665` §5: `BARE char=>` was in its output
 * all along and nothing was looking at it.
 *
 * Usage: `node docs/research/unit-666…/arm.mjs` from anywhere in the repo. Writes captures/ beside
 * this file and prints `U666 ROW` / `U666 VERDICT LINE`.
 *
 * ## NOTE ADDED AFTER THE RUN (comment only — no reader below this line changed)
 *
 * This arm is **single-use against gate `9fff831fd8413f1f8218f56920b302a5ce89cde5`** and refuses
 * once the key it generates has been applied: `REFUSED: key line matched 0 times in the gate,
 * expected 1`. Measured, `captures/p9-redrive-after-application.out`. That is correct behaviour and
 * not a defect — a re-drive after the application would produce two identical columns and read as a
 * confirmation of a differential it was no longer measuring. The refusal comes from C3's
 * count-and-refuse, written to stop a hand-typed rival rather than to make this file single-use, so
 * it is recorded as found rather than designed (RESULTS.md §5). To re-measure the differential,
 * generate BOTH readers from a pinned gate blob rather than from the working tree.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execFileSync, spawnSync } from 'child_process';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CAPS = path.join(HERE, 'captures');
const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], {
  encoding: 'utf8',
  cwd: HERE,
}).trim();

const GATE = path.join(ROOT, 'scripts/verify-launch-turn-reach.mjs');
const APPLIED = path.join(ROOT, 'scripts/.unit666-applied-gate.mjs');
const SUBJECT = path.join(ROOT, 'packages/server/src/routes/messages.ts');
const SUBJECT_REL = 'packages/server/src/routes/messages.ts';

/** C1 — the hash every cell must restore to, read at open and never retyped. */
const C1 = hashOf(SUBJECT);
const PINNED_C1 = '8b687e36f85ed82ed2304eca26075e3dedff6263'; // PREREG, read 09:18

function hashOf(p) {
  return execFileSync('git', ['hash-object', p], { encoding: 'utf8', cwd: ROOT }).trim();
}

function porcelain(scope) {
  return execFileSync('git', ['status', '--porcelain', '--', scope], {
    encoding: 'utf8',
    cwd: ROOT,
  }).trim();
}

/** The call needle every cripple plants, and whose character we measure. */
const CALL = 'streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt)';

/**
 * The live anchor — the panel site the gate reports as `messages.ts:199`. Carries its own
 * indentation, which is the ONLY thing distinguishing it from the `:133` site.
 */
const ANCHOR = `    launchTurn(assistant.assistantMessageId, () =>\n      ${CALL});`;

/**
 * The cripples. `gate` = graded at the gate's output; `drive` is false for all of them — behaviour
 * is `held665.test.ts`'s job, not this arm's, and P6's three shapes are labelled gate-only in the
 * PREREG for exactly that reason.
 */
const CRIPPLES = {
  IF_GUARD: `    launchTurn(assistant.assistantMessageId, async () => {
      if (channelId) ${CALL};
    });`,
  IF_RETURN: `    launchTurn(assistant.assistantMessageId, async () => {
      if (channelId) return ${CALL};
    });`,
  ELSE: `    launchTurn(assistant.assistantMessageId, async () => {
      if (!channelId) {
        void 0;
      } else ${CALL};
    });`,
  DO_WHILE: `    launchTurn(assistant.assistantMessageId, async () => {
      do ${CALL};
      while (false);
    });`,
  LABEL: `    launchTurn(assistant.assistantMessageId, async () => {
      u666: ${CALL};
    });`,
};

/** Build the applied reader by substituting ONE line. Refuses unless it matched exactly once. */
function buildAppliedGate() {
  const src = fs.readFileSync(GATE, 'utf8');
  const from = "  return last === '{' || last === ';';";
  const to = "  return last === '{' || last === ';' || last === ')';";
  const n = src.split(from).length - 1;
  if (n !== 1) throw new Error(`REFUSED: key line matched ${n} times in the gate, expected 1`);
  fs.writeFileSync(APPLIED, src.replace(from, to));
  return hashOf(APPLIED);
}

/** Plant a cripple at the anchor. Refuses unless the anchor matches exactly once. */
function plantOnce(replacement) {
  const src = fs.readFileSync(SUBJECT, 'utf8');
  const n = src.split(ANCHOR).length - 1;
  if (n !== 1) throw new Error(`REFUSED: anchor matched ${n} times, expected 1`);
  const at = src.indexOf(ANCHOR);
  fs.writeFileSync(SUBJECT, src.replace(ANCHOR, replacement));
  return { at, len: replacement.length };
}

function restore() {
  execFileSync('git', ['checkout', '--', SUBJECT_REL], { cwd: ROOT });
  const h = hashOf(SUBJECT);
  if (h !== C1) throw new Error(`REFUSED: restore landed on ${h}, not C1 ${C1}`);
  return h;
}

/**
 * The character the gate's key would read for the call inside the planted region.
 *
 * Measured with the gate's own `stripSource` + `parenSpanEnd` against the file on disk. `plant`
 * bounds the search: the needle must fall inside `[at, at+len)` and must do so exactly once, so the
 * twin at `:133` cannot be reached even in principle. Returns `n/a` — explicitly, from its own
 * branch — when the call is in no span, because a call outside every span has no span-relative
 * prefix and a plausible character there would be a lie (`unit-665` §5).
 */
function measureChar(plant) {
  const src = stripSource(fs.readFileSync(SUBJECT, 'utf8'), true);
  const region = plant ? [plant.at, plant.at + plant.len] : [0, src.length];
  const hits = [];
  let from = region[0];
  for (;;) {
    const at = src.indexOf(CALL, from);
    if (at === -1 || at >= region[1]) break;
    from = at + CALL.length;
    const before = at === 0 ? '' : src[at - 1];
    if (/[A-Za-z0-9_$]/.test(before)) continue;
    hits.push(at);
  }
  if (plant && hits.length !== 1) {
    throw new Error(`REFUSED: ${hits.length} call needle(s) inside the planted region, expected 1`);
  }
  const at = hits[hits.length - 1];
  if (at === undefined) return { char: 'absent', line: 0 };

  // Enclosing `launchTurn(` span, same construction as the gate's `wrapperSpans`.
  const WRAPPER = 'launchTurn(';
  let span = null;
  let w = 0;
  for (;;) {
    const o = src.indexOf(WRAPPER, w);
    if (o === -1) break;
    w = o + WRAPPER.length;
    const b = o === 0 ? '' : src[o - 1];
    if (/[A-Za-z0-9_$]/.test(b)) continue;
    const open = o + WRAPPER.length - 1;
    const end = parenSpanEnd(src, open);
    if (end > open && at > open && at < end) span = [open, end];
  }
  const line = src.slice(0, at).split('\n').length;
  if (!span) return { char: 'n/a', line }; // impossible-cell branch, printed not suppressed
  const prefix = src.slice(span[0] + 1, at).replace(/\s+$/, '');
  return { char: prefix.slice(-1), line };
}

/** Run a gate (current or applied) and parse its buckets out of its own output. */
function runGate(which, capName) {
  const file = which === 'applied' ? APPLIED : GATE;
  const r = spawnSync('node', [file], { encoding: 'utf8', cwd: ROOT });
  const out = `${r.stdout}${r.stderr}`;
  fs.writeFileSync(path.join(CAPS, capName), `$ node ${path.relative(ROOT, file)}\nexit=${r.status}\n\n${out}`);
  const num = (label) => {
    const m = out.match(new RegExp(`^\\s+${label}\\s+(\\d+)`, 'm'));
    return m ? Number(m[1]) : null;
  };
  const found = out.match(/call sites found:\s*(\d+)/);
  const files = out.match(/files read:\s*(\d+)/);
  const named = [...out.matchAll(/^ {6}UNRETURNED: (\S+)/gm)].map((m) => m[1]);
  return {
    exit: r.status,
    files: files ? Number(files[1]) : null,
    found: found ? Number(found[1]) : null,
    wrapped: num('WRAPPED'),
    unreturned: num('UNRETURNED'),
    bare: num('BARE'),
    named,
  };
}

const rows = [];
function row(cell, key, g, charInfo, note) {
  const r = { cell, key, ...g, char: charInfo.char, charLine: charInfo.line, note };
  rows.push(r);
  console.log(
    `U666 ROW  ${cell.padEnd(10)} key=${key.padEnd(7)} char=${String(r.char).padEnd(5)} ` +
      `exit=${r.exit} files=${r.files} found=${r.found} wrapped=${r.wrapped} ` +
      `unreturned=${r.unreturned} bare=${r.bare}` +
      (r.named.length ? ` named=${r.named.join(',')}` : '') +
      (note ? `  · ${note}` : '')
  );
}

// ── C1/C2, before anything is touched ────────────────────────────────────────
const c2 = porcelain('packages');
console.log(`U666 CONTROL  C1 subject=${C1} matchesPrereg=${C1 === PINNED_C1}`);
console.log(`U666 CONTROL  C2 porcelain(packages)=${c2 === '' ? '(clean)' : JSON.stringify(c2)}`);
console.log(`U666 CONTROL  gate=${hashOf(GATE)}`);
if (C1 !== PINNED_C1) throw new Error('REFUSED: subject is not the PREREG hash');
if (c2 !== '') throw new Error('REFUSED: packages/ is dirty at open');

const appliedHash = buildAppliedGate();
console.log(`U666 CONTROL  C3 appliedGate=${appliedHash} (one line substituted, matched exactly once)`);
console.log(
  `U666 CONTROL  C4 anchorCount=${fs.readFileSync(SUBJECT, 'utf8').split(ANCHOR).length - 1} ` +
    `bareCallCount=${fs.readFileSync(SUBJECT, 'utf8').split(CALL).length - 1} ` +
    `(the second is why the anchor carries its indentation)`
);

const restores = [];
try {
  // ── P1 / P5 — clean tree under both keys ───────────────────────────────────
  row('CLEAN', 'current', runGate('current', 'clean.current.out'), measureChar(null), 'P1 baseline');
  row('CLEAN', 'applied', runGate('applied', 'clean.applied.out'), measureChar(null), 'P5 reach');

  // ── P2 / P3 / P4 / P6 — one cripple at a time, both keys, restore between ──
  for (const [cell, replacement] of Object.entries(CRIPPLES)) {
    const plant = plantOnce(replacement);
    const ch = measureChar(plant);
    const lower = cell.toLowerCase();
    row(cell, 'current', runGate('current', `${lower}.current.out`), ch);
    row(cell, 'applied', runGate('applied', `${lower}.applied.out`), ch);
    restores.push({ cell, hash: restore(), porcelain: porcelain('packages') });
  }
} finally {
  if (fs.existsSync(APPLIED)) fs.unlinkSync(APPLIED);
  if (hashOf(SUBJECT) !== C1) restore();
}

// ── P8 — restoration, graded against the pre-action baseline, not HEAD ───────
const p8 = restores.every((r) => r.hash === C1 && r.porcelain === '');
for (const r of restores) {
  console.log(
    `U666 RESTORE  ${r.cell.padEnd(10)} hash=${r.hash} ==C1:${r.hash === C1} porcelain=${r.porcelain === '' ? '(clean)' : JSON.stringify(r.porcelain)}`
  );
}

// ── Grading ─────────────────────────────────────────────────────────────────
const get = (cell, key) => rows.find((r) => r.cell === cell && r.key === key);
const green = (r) => r && r.exit === 0 && r.wrapped === 7 && r.unreturned === 0 && r.bare === 0;

const cc = get('CLEAN', 'current');
const ca = get('CLEAN', 'applied');
const ig = get('IF_GUARD', 'current');
const iga = get('IF_GUARD', 'applied');
const ir = get('IF_RETURN', 'applied');

const verdicts = {
  P1: cc.files === 51 && cc.found >= 7 && green(cc),
  P2a: green(ig),
  P2b: ig.char === ')',
  P3:
    iga.exit === 1 &&
    iga.unreturned === 1 &&
    iga.wrapped === 6 &&
    iga.bare === 0 &&
    iga.named.length === 1 &&
    iga.named[0].startsWith(`${SUBJECT_REL}:`),
  P4a: green(ir),
  P4b: ir.char === 'n',
  P6a: green(get('ELSE', 'applied')) && get('ELSE', 'applied').char === 'e',
  P6b: green(get('DO_WHILE', 'applied')) && get('DO_WHILE', 'applied').char === 'o',
  P6c: green(get('LABEL', 'applied')) && get('LABEL', 'applied').char === ':',
  P8: p8,
};

console.log('');
console.log(
  `U666 VERDICT LINE  ${Object.entries(verdicts)
    .map(([k, v]) => `${k}=${v ? 'HIT' : '**MISS**'}`)
    .join(' ')}`
);
console.log(
  `U666 NAMED SITE  IF_GUARD/applied → ${iga.named.join(',') || '(none)'} ` +
    `(planted call measured at line ${iga.charLine})`
);
console.log(`U666 NOT GRADED HERE  P4c (is IF_RETURN genuinely HELD) · P7 (suite + typecheck)`);

fs.writeFileSync(
  path.join(CAPS, 'rows.json'),
  JSON.stringify({ C1, appliedHash, rows, restores, verdicts }, null, 2)
);
