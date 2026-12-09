/**
 * unit-598unionslot — POSTHOC, 2026-12-09 START fire. Committed before it runs.
 *
 * Run 1 graded the offset recovery by COUNT agreement (`wide` 18 files, `narrow` 2). A count
 * agreement does not prove the SET is right: two filters can both return `base.length` elements and
 * still pair the wrong argv to the wrong row. This posthoc grades the recovery DIRECTLY, by
 * checking that each reported `file@offset` lands on the subcommand token the row claims.
 *
 * It also names the C2 mechanism. C2 was registered over the three `S3-dash-C` rows and measured 1.
 * This posthoc establishes WHY the three are unreachable, by the reader rather than by argument.
 *
 * Reads only. Adds no prediction to run 1 and does not reopen its captures.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const HERE = dirname(fileURLToPath(new URL(import.meta.url)));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const OUT = join(HERE, 'captures');
const run1 = JSON.parse(readFileSync(join(OUT, 'unionslot.json'), 'utf8'));
const { stripSource } = await import('../../../scripts/lib/strip-source.mjs');

// ── L1: does every reported offset land on the argv the row describes? ───────────────────────────
// The offset is `argvArrays`'s `start`, i.e. the `[`. The row's own `subs` must appear as a quoted
// element inside the bracket span that starts there. Checked against the file's BLANKED source,
// which is what the driver read, and separately reported as a line number in the RAW file.
const lineOf = (text, off) => text.slice(0, off).split('\n').length;
const l1 = [];
for (const r of run1.rowsTop) {
  const raw = readFileSync(join(REPO, r.file), 'utf8');
  const code = stripSource(raw, false);
  const ch = code[r.at];
  // walk the bracket span by hand here on purpose: this is the CHECK, so it must not reuse the
  // driver's own span reader. Depth count over the blanked source.
  let depth = 0; let end = -1;
  for (let i = r.at; i < code.length; i++) {
    if (code[i] === '[') depth++;
    else if (code[i] === ']') { depth--; if (depth === 0) { end = i; break; } }
  }
  const inner = end > r.at ? code.slice(r.at + 1, end) : '';
  const els = [...inner.matchAll(/(['"`])([^'"`]*)\1/g)].map((m) => m[2]);
  const subsPresent = r.subs.every((s) => els.includes(s));
  l1.push({
    at: `${r.file}@${r.at}`, line: lineOf(raw, r.at), openBracket: ch === '[',
    subs: r.subs, subsPresent, innerHead: inner.trim().slice(0, 70),
    ok: ch === '[' && end > r.at && subsPresent,
  });
}
const l1Bad = l1.filter((x) => !x.ok);

// ── L2: the C2 mechanism — where does each operand flag sit RELATIVE to the subcommand? ─────────
// The claim to establish: the three `S3-dash-C` rows put `-C`'s operand BEFORE the subcommand, so
// an after-subcommand walk cannot reach it under any setting of operand consumption.
const splitTop = (s) => {
  const parts = []; let depth = 0; let cur = '';
  for (const chx of s) {
    if ('([{'.includes(chx)) depth++;
    else if (')]}'.includes(chx)) depth--;
    if (chx === ',' && depth === 0) { parts.push(cur); cur = ''; continue; }
    cur += chx;
  }
  if (cur.trim()) parts.push(cur);
  return parts.map((p) => p.trim());
};
const unq = (s) => { const m = /^(['"`])(.*)\1$/s.exec(s.trim()); return m ? m[2] : null; };
const OPERAND_FLAGS = new Set(['-C', '-c', '--git-dir', '--work-tree', '--template', '--separate-git-dir', '--initial-branch', '-b', '--branch', '-o', '--origin', '-u', '--upload-pack', '--reference', '--depth', '--config', '-j', '--jobs', '--shared', '-s']);

const l2 = [];
for (const r of run1.rowsTop) {
  const parts = splitTop(r.argv);
  const subIdx = parts.findIndex((p) => { const v = unq(p); return v !== null && (v === 'init' || v === 'clone'); });
  const flags = [];
  for (let k = 0; k < parts.length; k++) {
    const v = unq(parts[k]);
    if (v === null || !v.startsWith('-')) continue;
    const bare = v.split('=')[0];
    if (!OPERAND_FLAGS.has(bare)) continue;
    flags.push({ flag: v, index: k, side: subIdx < 0 ? 'no-subcommand' : k < subIdx ? 'BEFORE' : 'AFTER', separated: !v.includes('='), operand: !v.includes('=') && k + 1 < parts.length ? parts[k + 1] : null });
  }
  if (flags.length) l2.push({ at: `${r.file}@${r.at}`, baseSlot: r.baseSlot, subIdx, argv: r.argv, flags });
}
const beforeRows = l2.filter((x) => x.flags.some((f) => f.side === 'BEFORE'));
const afterSeparated = l2.filter((x) => x.flags.some((f) => f.side === 'AFTER' && f.separated));
const afterEquals = l2.filter((x) => x.flags.some((f) => f.side === 'AFTER' && !f.separated));
const dashCRowsBefore = l2.filter((x) => x.baseSlot === 'S3-dash-C' && x.flags.some((f) => f.flag === '-C' && f.side === 'BEFORE'));

const out = {
  unit: 'unit-598unionslot-2026-12-09', leg: 'posthoc', seat: 'Theseus', ranAt: new Date().toISOString(),
  L1: { rows: l1.length, bad: l1Bad.length, badRows: l1Bad, sample: l1.slice(0, 4) },
  L2: {
    rowsWithOperandFlags: l2.length,
    operandFlagBeforeSubcommand: beforeRows.length,
    dashCRowsWithOperandBeforeSubcommand: dashCRowsBefore.length,
    afterSubcommandSeparated: afterSeparated.length,
    afterSubcommandEqualsForm: afterEquals.length,
    detail: l2,
  },
  c2RegisteredOver: 3,
  c2Measured: run1.c2SpuriousInit.length,
};
writeFileSync(join(OUT, 'posthoc.json'), `${JSON.stringify(out, null, 2)}\n`);

const lines = [];
const say = (s) => { lines.push(s); console.log(s); };
say(`L1 offset recovery   ${l1.length} rows checked, ${l1Bad.length} BAD`);
for (const b of l1Bad) say(`   BAD ${b.at} line ${b.line} openBracket ${b.openBracket} subsPresent ${b.subsPresent}`);
say(`L2 operand flags     ${l2.length} rows carry one`);
say(`   BEFORE subcommand (unreachable by the cripple)  ${beforeRows.length}  (of which S3-dash-C: ${dashCRowsBefore.length})`);
say(`   AFTER, separated  (reachable)                   ${afterSeparated.length}`);
say(`   AFTER, = form     (needs no consumption)        ${afterEquals.length}`);
say(`C2 registered over 3, measured ${run1.c2SpuriousInit.length}`);
for (const x of l2) say(`   ${x.at} [${x.baseSlot}] subIdx ${x.subIdx} :: ${x.flags.map((f) => `${f.flag}@${f.index} ${f.side}${f.separated ? '' : ' (=form)'}`).join(' · ')}`);
writeFileSync(join(OUT, 'posthoc.out'), `${lines.join('\n')}\n`);
