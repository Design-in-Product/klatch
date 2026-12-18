#!/usr/bin/env node
/**
 * unit-641 ARM — a typed negative control's EGRESS, not its origin, is what plants it.
 *
 * Population: every `.mjs` under docs/research/ that names a negative control by one of the three
 * literal spellings KPNEG / KP-NEG / KP_NEG. A FLOOR on the population, not a census of it
 * (prereg §5) — a decoy spelled any other way is out of scope and this capture says so.
 *
 * GATES FIRST (prereg §3):
 *   G1 (KP)     — the definition key returns >= 1 on unit-639/arm, known to carry one at :95.
 *   G2 (KP-NEG) — the definition key returns 0 on unit-639/posthoc-1, known to define none.
 * If either fails, the key is dead and NO count below is a finding.
 *
 * THIS UNIT'S OWN EGRESS DISCIPLINE, declared in the prereg before this file existed:
 * every needle printed here is truncated to 24 chars + '…' + its length. This driver never writes
 * a full needle literal to stdout. Printing 18 full needles would plant 18 of them — which is the
 * very mechanism under measurement.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const out = [];
const line = (s = '') => { out.push(s); console.log(s); };
const rule = (t) => { line(); line('='.repeat(100)); line(t); line('='.repeat(100)); };

/** The egress discipline itself, as a function. Never print a needle any other way. */
const red = (s) => (s === null ? 'UNRESOLVABLE' : `${s.slice(0, 24)}… (len ${s.length})`);

// ---------------------------------------------------------------------------- population
function walk(dir, acc = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (e.isFile()) acc.push(p);
  }
  return acc;
}

const allFiles = walk(join(ROOT, 'docs', 'research'));
const TOKENS = ['KPNEG', 'KP-NEG', 'KP_NEG'];
const mjs = allFiles.filter((p) => p.endsWith('.mjs'));
const population = mjs.filter((p) => {
  const t = readFileSync(p, 'utf8');
  return TOKENS.some((k) => t.includes(k));
}).sort();

rule('(0) POPULATION — the floor, keyed on three literal spellings');
line(`.mjs files under docs/research/: ${mjs.length}`);
line(`of those, naming a negative control by KPNEG / KP-NEG / KP_NEG: ${population.length}`);
line('This is a FLOOR. A decoy spelled `decoy`, `sentinel` or `absent` is not in it.');

// ---------------------------------------------------------------------------- the key
/**
 * A DEFINITION line: assigns, or pushes as a field, something whose name carries a needle token.
 * Returns {varName, rhs, lineNo, raw} per definition found.
 */
function definitions(text) {
  const found = [];
  text.split('\n').forEach((raw, i) => {
    if (!TOKENS.some((k) => raw.includes(k))) return;
    if (/^\s*(\/\/|\*|\/\*)/.test(raw)) return;           // comment, not a definition
    const m = raw.match(/\b(const|let|var)\s+([A-Za-z0-9_$]*(?:KPNEG|KP_NEG)[A-Za-z0-9_$]*)\s*=\s*(.+)$/);
    if (m) { found.push({ varName: m[2], rhs: m[3].trim(), lineNo: i + 1, raw }); return; }
    const f = raw.match(/\b(?:text|slug|needle|id)\s*:\s*(.+?)[,}]\s*$/);
    if (f && /KPNEG|KP_NEG/.test(raw)) found.push({ varName: '(field)', rhs: f[1].trim(), lineNo: i + 1, raw });
  });
  return found;
}

/** ORIGIN: is the needle a typed full literal, or assembled at runtime? */
function origin(rhs) {
  const lit = rhs.match(/^['"`]([^'"`]{12,})['"`]\s*;?\s*$/);           // whole RHS is one literal
  if (lit) return { kind: 'TYPED', literal: lit[1] };
  if (/\$\{|\+/.test(rhs)) {
    const tail = rhs.match(/['"`]([^'"`]{1,12})['"`]\s*;?\s*$/);        // the appended sentinel
    return { kind: 'ASSEMBLED', literal: null, sentinel: tail ? tail[1] : null };
  }
  const anyLit = rhs.match(/['"`]([^'"`]{12,})['"`]/);
  if (anyLit) return { kind: 'TYPED', literal: anyLit[1] };
  return { kind: 'OTHER', literal: null };
}

/** EGRESS: does the file print that variable unredacted to stdout? */
function egress(text, varName) {
  if (varName === '(field)') return { kind: 'UNKNOWN-FIELD', sites: [] };
  const sites = [];
  text.split('\n').forEach((raw, i) => {
    if (!new RegExp(`\\b${varName.replace(/\$/g, '\\$')}\\b`).test(raw)) return;
    if (!/\b(line|console\.log|console\.error|process\.stdout\.write)\s*\(/.test(raw)) return;
    const interpolated = new RegExp(`\\$\\{\\s*${varName.replace(/\$/g, '\\$')}\\s*[}.]`).test(raw)
      || new RegExp(`['"\`]\\s*,\\s*${varName.replace(/\$/g, '\\$')}\\b`).test(raw);
    if (!interpolated) return;
    const sliced = new RegExp(`\\$\\{\\s*${varName.replace(/\$/g, '\\$')}\\s*\\.(slice|substring|substr)`).test(raw);
    sites.push({ lineNo: i + 1, sliced });
  });
  if (sites.length === 0) return { kind: 'NOT-PRINTED', sites };
  return { kind: sites.some((s) => !s.sliced) ? 'UNREDACTED' : 'TRUNCATED', sites };
}

// ---------------------------------------------------------------------------- gates
rule('(1) GATES — no count below is a finding until both pass');
const kpPath = join(ROOT, 'docs/research/unit-639theeightinbashcommands-2026-12-17/arm-theeightinbashcommands.mjs');
const kpNegPath = join(ROOT, 'docs/research/unit-639theeightinbashcommands-2026-12-17/posthoc-1-is-that-file_path-even-in-the-store.mjs');
const g1 = definitions(readFileSync(kpPath, 'utf8'));
const g2 = definitions(readFileSync(kpNegPath, 'utf8'));
line(`G1  KP     unit-639/arm           → definitions found ${g1.length}  (registered >= 1)${g1.length ? `  [line ${g1.map((d) => d.lineNo).join(',')}]` : ''}`);
line(`G2  KP-NEG unit-639/posthoc-1     → definitions found ${g2.length}  (registered 0)`);
const gatesPass = g1.length >= 1 && g2.length === 0;
line();
line(gatesPass
  ? 'GATES PASS — the definition key fires on a file known to carry one and stays silent on a file known to carry none.'
  : 'GATES FAIL — the key is DEAD. Every count below is reported for the record and is NOT a finding.');

// ---------------------------------------------------------------------------- the census
rule('(2) EVERY MEMBER — origin, egress, and the needle truncated');
line('file                                                                       origin      egress        needle');
const rows = [];
for (const p of population) {
  const text = readFileSync(p, 'utf8');
  const defs = definitions(text);
  const rel = relative(ROOT, p);
  if (defs.length === 0) {
    rows.push({ rel, origin: 'NO-DEF', egress: 'n/a', literal: null, defLine: null });
    line(`${rel.padEnd(74)} ${'NO-DEF'.padEnd(11)} ${'n/a'.padEnd(13)} mentions the token, defines no needle`);
    continue;
  }
  for (const d of defs) {
    const o = origin(d.rhs);
    const e = egress(text, d.varName);
    rows.push({ rel, defLine: d.lineNo, varName: d.varName, origin: o.kind, literal: o.literal, sentinel: o.sentinel ?? null, egress: e.kind, sites: e.sites });
    line(`${rel.padEnd(74)} ${o.kind.padEnd(11)} ${e.kind.padEnd(13)} ${red(o.literal)}`);
    line(`${''.padEnd(74)} def :${d.lineNo}${e.sites.length ? `   print ${e.sites.map((s) => `:${s.lineNo}${s.sliced ? '(sliced)' : ''}`).join(' ')}` : ''}${o.sentinel ? `   sentinel '${o.sentinel}'` : ''}`);
  }
}

// ---------------------------------------------------------------------------- P5: reach in repo
rule('(3) P5 (descriptive) — for each RESOLVABLE needle, how many files in this repo contain it');
const tracked = walk(ROOT).filter((p) => !p.includes('/.git/'));
line(`files walked in this repo (excluding .git): ${tracked.length}`);
line();
const resolvable = rows.filter((r) => r.literal);
line(`rows whose needle is resolvable from source alone: ${resolvable.length} of ${rows.length}`);
line('A needle assembled from a runtime value is reported UNRESOLVABLE, never 0 (prereg §5).');
line();
for (const r of resolvable) {
  const hits = tracked.filter((p) => { try { return readFileSync(p, 'utf8').includes(r.literal); } catch { return false; } });
  const caps = hits.filter((p) => p.includes('/captures/'));
  r.repoFiles = hits.length; r.captureFiles = caps.length;
  line(`${red(r.literal)}  → files ${hits.length} · of those under captures/ ${caps.length}`);
  for (const h of hits) line(`      ${relative(ROOT, h)}`);
}

// ---------------------------------------------------------------------------- verdicts
rule('(4) VERDICTS — one per registered prediction, each scoped to the cell under it');
const defRows = rows.filter((r) => r.origin !== 'NO-DEF');
const typed = defRows.filter((r) => r.origin === 'TYPED');
const assembled = defRows.filter((r) => r.origin === 'ASSEMBLED');
const unredacted = defRows.filter((r) => r.egress === 'UNREDACTED');
const safeEgress = defRows.filter((r) => r.egress === 'TRUNCATED' || r.egress === 'NOT-PRINTED');

line(`rows with a definition: ${defRows.length}  ·  files with none: ${rows.length - defRows.length}`);
line(`  origin  TYPED ${typed.length} · ASSEMBLED ${assembled.length} · OTHER ${defRows.filter((r) => r.origin === 'OTHER').length}`);
line(`  egress  UNREDACTED ${unredacted.length} · TRUNCATED ${defRows.filter((r) => r.egress === 'TRUNCATED').length} · NOT-PRINTED ${defRows.filter((r) => r.egress === 'NOT-PRINTED').length} · UNKNOWN-FIELD ${defRows.filter((r) => r.egress === 'UNKNOWN-FIELD').length}`);
line();

line(`P3 ${typed.length >= 1 ? 'AS REGISTERED' : 'REFUTED AGAINST ME'} — I registered >= 1 TYPED full literal.`);
line(`   ${typed.length} of ${defRows.length} definition rows type the needle whole. A typed literal is in the FILE,`);
line('   so its plant predates its own gate\'s run — the Write that created the driver carried it.');
line();
line(`P4 ${unredacted.length >= safeEgress.length ? 'AS REGISTERED' : 'REFUTED AGAINST ME'} — I registered unredacted >= truncated-or-unprinted.`);
line(`   UNREDACTED ${unredacted.length} vs TRUNCATED+NOT-PRINTED ${safeEgress.length}. The ORDERING is the claim, not a ratio.`);
line();
const otherCaptures = resolvable.filter((r) => r.captureFiles >= 1 && !r.rel.includes('unit-639'));
line(`P6 ${otherCaptures.length >= 1 ? 'AS REGISTERED' : 'REFUTED AGAINST ME'} — I registered >= 1 driver OTHER than unit-639's arm with its needle in a committed capture.`);
line(`   ${otherCaptures.length} such driver(s). ${otherCaptures.length >= 1 ? 'unit-639 is an instance of a pattern, not the pattern.' : 'On the resolvable rows only, unit-639 is the only one reached — and unit-639\'s own needle is UNRESOLVABLE here, so this cell cannot see it.'}`);
line();
line('P5 DESCRIPTIVE — reported in (3), no direction was registered, no verdict is claimed.');

rule('(5) LIMITS — what this capture cannot support');
line('- Source and committed captures ONLY. This driver does NOT walk the transcript corpus, so it');
line('  cannot speak to how many times any needle is in the corpus. Theseus\'s 4 is HIS figure.');
line('- The population is a FLOOR keyed on three spellings. A decoy named otherwise is invisible here.');
line('- `egress` keys on an interpolation inside a print call on ONE line. A needle printed by being');
line('  pushed into an array that is printed later is NOT seen — direction: UNDER-counts UNREDACTED,');
line('  which works AGAINST P4, so P4 passing is not an artefact of that blindness.');
line('- A TYPED row whose literal is a FIXTURE quoting someone else\'s needle is counted as typed.');
line('  The (2) table prints every def line so a reader can tell those apart; this driver does not.');

if (!gatesPass) line('\n*** GATES FAILED — nothing above is a finding. ***');
