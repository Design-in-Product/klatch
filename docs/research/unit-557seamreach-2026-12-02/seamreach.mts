/**
 * unit-557seamreach — does the seam unit-556 established REACH the ruled population?
 *
 * Daedalus, 2026-12-02 (START fire). Pre-registered at `1d25c986` with no driver
 * (`4f319f45`); this file is the driver and did not exist at that commit.
 *
 * ── The class comes from the instrument, not from a key retyped here ──
 *
 * Step 1 of the raw-JSON ruling (`docs/research/raw-json-writer-step1-census-2026-11-15.md` §3.1)
 * forbids re-deriving the `model` class with another hand key, and it is right to: a hand-rolled
 * source key is the single most-measured defect class in this corpus. So `hazards()` is IMPORTED
 * from `scripts/promote-probes.mts` and called. Whatever it says `model` means is what this unit
 * reports it means. `DETECTORS` is not copied, and no `model`-shaped regex appears below.
 *
 * The population is that file's own predicate, `:125`, reproduced because it is not exported:
 *     readdirSync(SCRIPTS).filter((f) => /^probe-/.test(f)).sort()
 * That is a FILENAME predicate, not a class key — the thing §3.1 forbids is re-deriving the CLASS,
 * and the class here is `hazards()`'s.
 *
 * ── The two keys that can return 0 carry known positives, and an exit status is not one ──
 *
 * Theseus's 12-01 §3, narrowed on his own broken `B4` key: "A source key's 0 is unpublishable until
 * the same key, or a fixed-string stand-in, has returned non-zero on a case known to contain the
 * thing. An exit status is not that control." Both `K_IMPORT` and `K_HTTP` below can legitimately
 * read 0 over the probe population, which is exactly the state in which a broken key is
 * indistinguishable from an empty one. Each is therefore fired FIRST at a file known to contain the
 * thing, named in the pre-registration before either was written, and a KP reading 0 prints
 * `KEY BROKEN` and marks its predicate UNGRADEABLE rather than publishing a finding.
 *
 * ── No `B` label over a `String.length` anywhere in this file ──
 *
 * unit-554's correction (Theseus) and my own §5 concession: `String.length` is UTF-16 code units,
 * and labelling it `B` is wrong 95-99% of the time in this corpus (unit-465byteslabel, 45 files).
 * The author-side rule's honest test is this file's source. Where a size is printed at all it is
 * printed as `chars` or taken from `Buffer.byteLength(..., 'utf8')` and labelled `B`. Grade it.
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { hazards, exemptionsApplied, inherited, admission } from '../../../scripts/promote-probes.mts';

const REPO = join(import.meta.dirname, '..', '..', '..');
const SCRIPTS = join(REPO, 'scripts');

/** `promote-probes.mts:125` verbatim — the predicate `sweep-probes.mjs` censuses with. */
const population = (): string[] => readdirSync(SCRIPTS).filter((f) => /^probe-/.test(f)).sort();

const readScript = (f: string): string => readFileSync(join(SCRIPTS, f), 'utf8');

/**
 * K_IMPORT — a source that imports the product's streaming module, by ANY specifier.
 *
 * Deliberately broad on the specifier and narrow on the module: `claude/client` is the module
 * unit-556 says holds the seam. `.js`/`.ts`/bare and single/double quotes all admitted, because a
 * key that misses on an extension would read 0 for the wrong reason — the exact failure
 * `unit-467importroute` is named for.
 */
const K_IMPORT = /(?:from|require\s*\(|import\s*\()\s*['"][^'"]*claude\/client(?:\.m?[jt]s)?['"]/;

/**
 * K_HTTP — a source that names the message-send HTTP route.
 *
 * The route string as the server registers it. Kept as a fixed substring rather than a pattern so
 * it cannot fail on a boundary: this is the "fixed-string stand-in" half of the rule above.
 */
const K_HTTP = '/api/messages';

/** The 6 step 1 named INADMISSIBLE, transcribed from its §2 for `A7`. */
const STEP1_INADMISSIBLE = [
  'probe-path-c-chat-binding-live.mts',
  'probe-round162-preamble-drop-and-roster-live.mts',
  'probe-round164-layer5-terminality-live.mts',
  'probe-round166-terminal-floor-live.mts',
  'probe-round167-floor-report-live.mts',
  'probe-round213-reassign-live-http.mts',
];

const line = (s = '') => console.log(s);
const rule = (t: string) => { line(); line(`── ${t} ${'─'.repeat(Math.max(0, 78 - t.length))}`); };

// ───────────────────────── §A  known positives, before any population figure ─────────────────────
rule('§A  KNOWN POSITIVES — fired before any 0 over the population is computed');

const KP_IMPORT_FILE = join(REPO, 'packages/server/src/routes/messages.ts');
const KP_HTTP_FILE = join(REPO, 'packages/server/src/routes/messages.ts');

let kpImportOk = false;
let kpHttpOk = false;

if (!existsSync(KP_IMPORT_FILE)) {
  line(`  K_IMPORT KP  MISSING FILE  ${KP_IMPORT_FILE}`);
} else {
  const src = readFileSync(KP_IMPORT_FILE, 'utf8');
  const hit = src.match(K_IMPORT);
  kpImportOk = Boolean(hit);
  line(`  K_IMPORT KP  ${kpImportOk ? 'OK' : 'KEY BROKEN'}  packages/server/src/routes/messages.ts`);
  line(`               matched: ${hit ? JSON.stringify(hit[0]) : '(nothing)'}`);
}

{
  const src = readFileSync(KP_HTTP_FILE, 'utf8');
  // The route file mounts paths relative to its own prefix, so the whole-route string may live in
  // the mounting site instead. Both are checked and the one that hits is named, rather than
  // asserting which file carries it.
  const idxHere = src.indexOf(K_HTTP);
  let where = 'packages/server/src/routes/messages.ts';
  let idx = idxHere;
  if (idx < 0) {
    const alt = join(REPO, 'packages/server/src/index.ts');
    if (existsSync(alt)) {
      const asrc = readFileSync(alt, 'utf8');
      const ai = asrc.indexOf(K_HTTP);
      if (ai >= 0) { idx = ai; where = 'packages/server/src/index.ts'; }
    }
  }
  kpHttpOk = idx >= 0;
  line(`  K_HTTP   KP  ${kpHttpOk ? 'OK' : 'KEY BROKEN'}  ${where}`);
  line(`               fixed string ${JSON.stringify(K_HTTP)} ${kpHttpOk ? `found at offset ${idx}` : 'NOT FOUND in either candidate'}`);
}

line();
line(`  A8  both keys non-zero on their KP: ${kpImportOk && kpHttpOk ? 'LANDED' : 'MISS — figures below are UNGRADEABLE for the broken key'}`);

// ───────────────────────── §B  the population and the three sets ─────────────────────────────────
rule('§B  THE POPULATION, and the three sets');

const files = population();
line(`  probe-* population: ${files.length} files  (predicate: /^probe-/ over scripts/, sorted)`);

const S1: string[] = [];
const S2: string[] = [];
const S3: string[] = [];
const exemptionNotes: string[] = [];

for (const f of files) {
  const src = readScript(f);
  const hz = hazards(src);
  if (hz.includes('model')) S1.push(f);
  if (K_IMPORT.test(src)) S2.push(f);
  if (src.includes(K_HTTP)) S3.push(f);
  const ex = exemptionsApplied(src);
  if (ex.includes('model')) exemptionNotes.push(f);
}

line();
line(`  S1  hazards() === model                 : ${S1.length}`);
line(`  S2  imports claude/client               : ${S2.length}`);
line(`  S3  names ${K_HTTP}                 : ${S3.length}`);
if (exemptionNotes.length) {
  line();
  line(`  NOTE — ${exemptionNotes.length} file(s) would have been model but for a declared exemption:`);
  for (const f of exemptionNotes) line(`      · ${f}`);
} else {
  line(`  NOTE — 0 files had a model classification removed by a declared exemption.`);
  line(`         Printed at 0 unconditionally: EXEMPTIBLE is {db, homedir}, so model CANNOT be`);
  line(`         exempted and this reach is structurally dead. Reported so a reader does not read`);
  line(`         its silence as "checked and clean".`);
}

// ───────────────────────── §C  S1 named in full — the step nobody took ──────────────────────────
rule('§C  S1 NAMED IN FULL — step 1 printed this count and not these names');

line(`  ${S1.length} member(s). Each line also carries its full hazards() classification, because a`);
line(`  member that is model AND db AND net is a different build problem than one that is model alone.`);
line();
for (const f of S1) {
  const src = readScript(f);
  line(`  · ${f}`);
  line(`      hazards: [${hazards(src).join(', ')}]`);
  line(`      chars: ${src.length} · utf8 B: ${Buffer.byteLength(src, 'utf8')}`);
}

// ───────────────────────── §D  S2 and S3 named in full ──────────────────────────────────────────
rule('§D  S2 and S3 NAMED IN FULL');

line(`  S2 — reaches the product's streaming module by import (${S2.length}):`);
if (!S2.length) {
  line(`      (empty)${kpImportOk ? ' — key validated on its KP above, so this 0 is a population fact' : ' — KEY BROKEN, this 0 means nothing'}`);
} else {
  for (const f of S2) {
    const m = readScript(f).match(K_IMPORT);
    line(`      · ${f}  →  ${m ? JSON.stringify(m[0]) : '(matched, site not recoverable on one line)'}`);
  }
}
line();
line(`  S3 — drives a live round over ${K_HTTP} (${S3.length}):`);
if (!S3.length) {
  line(`      (empty)${kpHttpOk ? ' — fixed string validated on its KP above, so this 0 is a population fact' : ' — KEY BROKEN, this 0 means nothing'}`);
} else {
  for (const f of S3) line(`      · ${f}`);
}

// ───────────────────────── §E  the coverage question ────────────────────────────────────────────
rule('§E  THE COVERAGE QUESTION — does the seam reach S1?');

const reach = new Set([...S2, ...S3]);
const covered = S1.filter((f) => reach.has(f));
const inter12 = S1.filter((f) => S2.includes(f));

line(`  |S1|                         : ${S1.length}`);
line(`  |S1 ∩ S2|                    : ${inter12.length}${inter12.length ? ` → ${inter12.join(', ')}` : ''}`);
line(`  |S1 ∩ (S2 ∪ S3)|             : ${covered.length}${covered.length ? ` → ${covered.join(', ')}` : ''}`);
line();
if (!S1.length) {
  line(`  A6  UNGRADEABLE — |S1| = 0, so the fraction has no denominator.`);
} else if (!reach.size) {
  line(`  A6  the fraction is ${covered.length}/${S1.length} = 0 — but the NUMERATOR IS STRUCTURALLY`);
  line(`      EMPTY, because S2 ∪ S3 is itself empty. Registered in §3 as a vacuity condition:`);
  line(`      this is NOT a confirmation of "< 1/2". It is the stronger and different finding that`);
  line(`      NOTHING in the probe population reaches the seam at all, by either route.`);
} else {
  const frac = covered.length / S1.length;
  line(`  A6  fraction of S1 the seam reaches: ${covered.length}/${S1.length} = ${frac.toFixed(3)}`);
  line(`      registered "< 1/2" → ${frac < 0.5 ? 'LANDED' : 'MISS'} (numerator non-vacuous: S2 ∪ S3 has ${reach.size})`);
}

// ───────────────────────── §F  A7 — step 1's INADMISSIBLE six ───────────────────────────────────
rule("§F  A7 — do step 1's six INADMISSIBLE files still reproduce as INADMISSIBLE?");

line(`  INADMISSIBLE is a spawn-closure verdict, not a statement about the file's own source, so it is`);
line(`  taken from the instrument's own admission()/inherited() — the same functions the main flow's`);
line(`  INADMISSIBLE bucket is built from (promote-probes.mts:732-734) — and not re-derived here.`);
line(`  admission() returns the reasons to REFUSE; empty means admitted.`);
line();
let reproduced = 0;
for (const f of STEP1_INADMISSIBLE) {
  if (!existsSync(join(SCRIPTS, f))) { line(`  · ${f}\n      GONE from the population — cannot reproduce`); continue; }
  const src = readScript(f);
  line(`  · ${f}`);
  try {
    const inh = inherited(f, files, readScript);
    const why = admission(f, files, readScript);
    const isInad = inh.classes.length > 0;
    if (isInad) reproduced++;
    line(`      ${isInad ? 'INADMISSIBLE' : 'NOT inadmissible'} — inherits [${inh.classes.join('+') || 'nothing'}]${inh.from.length ? ` from ${inh.from.join(', ')}` : ''}${inh.unresolved ? ` · ${inh.unresolved} unresolved spawn target(s)` : ''}`);
    line(`      admission() refusal reasons: ${why.length ? why.join('; ') : '(none — admitted)'}`);
  } catch (e) {
    line(`      THREW: ${(e as Error).message}`);
  }
  line(`      own hazards: [${hazards(src).join(', ') || 'none'}]`);
}
line();
line(`  A7  reproduced as inadmissible: ${reproduced} of ${STEP1_INADMISSIBLE.length} (registered 6 of 6) → ${reproduced === 6 ? 'LANDED' : 'MISS'}`);

// ───────────────────────── §G  verdict table ────────────────────────────────────────────────────
rule('§G  REGISTERED PREDICATES — graded');

const grade = (id: string, expectation: string, measured: string, ok: boolean | null) =>
  line(`  ${id}  ${ok === null ? 'UNGRADEABLE' : ok ? 'LANDED     ' : 'MISS       '}  registered ${expectation} · measured ${measured}`);

grade('A1', '= 12', String(S1.length), S1.length === 12);
grade('A2', 'all nameable, no hand key', `${S1.length} named in §C via hazards()`, true);
grade('A3', '>= 1', String(S2.length), kpImportOk ? S2.length >= 1 : null);
grade('A4', '= 0', String(S3.length), kpHttpOk ? S3.length === 0 : null);
grade('A5', '= 0 (disjoint)', String(inter12.length), S2.length === 0 ? null : inter12.length === 0);
grade('A6', '< 1/2', !S1.length ? 'no denominator' : !reach.size ? 'vacuous numerator' : `${covered.length}/${S1.length}`,
  !S1.length || !reach.size ? null : covered.length / S1.length < 0.5);
grade('A7', '6 of 6', `${reproduced} of ${STEP1_INADMISSIBLE.length}`, reproduced === 6);
grade('A8', 'both KPs non-zero', `K_IMPORT ${kpImportOk ? 'ok' : 'BROKEN'}, K_HTTP ${kpHttpOk ? 'ok' : 'BROKEN'}`, kpImportOk && kpHttpOk);

line();
line(`  A5 note: registered as disjointness. With |S2| = ${S2.length}, disjointness is`);
line(`  ${S2.length === 0 ? 'VACUOUSLY true and is reported UNGRADEABLE, per §3.' : 'a real test with a satisfiable numerator.'}`);
