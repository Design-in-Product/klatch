#!/usr/bin/env node
/**
 * unit-605 POST-HOC 3 — post-hoc 2's silence leg has a precision hole, and it kept two
 * non-members in L3.
 *
 * `App.tsx:213` writes `setSendError(errorMessage)`. Post-hoc 2 asked "does any setter in this
 * body take a MESSAGE-class value", and `argClass` reads MESSAGE off a string/template literal or
 * the words `err`/`error`/`.message` AT A WORD BOUNDARY. `errorMessage` is one identifier: `\berror\b`
 * does not match inside it. So the argument classified `OTHER`, the handler read SILENT, and the
 * two App.tsx members survived a filter built to remove exactly them.
 *
 * The hole is in the DIRECTION of the value, not its spelling. What makes a handler silent is that
 * it writes nothing to an **error channel** — a slot whose only job is to be non-empty when
 * something failed. That is a property of the SLOT, not of the argument, and reading it off the
 * argument was the mistake. Re-keyed leg, declared as a name proxy:
 *
 *   RECOVERED  iff the handler writes any value to a slot matching /err/i, OR installs a
 *              MESSAGE-class literal.
 *   SILENT     otherwise.
 *
 * Declared blindness of the proxy: a surface named something else (`problem`, `warning`, `notice`)
 * reads SILENT, and a non-error slot whose name happens to contain "err" reads RECOVERED. Both
 * directions are possible; every member's slot name is printed so the reading can be checked
 * against the list rather than taken.
 *
 * Reads post-hoc 2's committed POSTHOC-2.json; does not reopen it.
 *
 *     node docs/research/unit-605permissivecatch-2026-12-10/posthoc-silence-by-channel.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ph2 = JSON.parse(fs.readFileSync(path.join(HERE, 'POSTHOC-2.json'), 'utf8'));

const slotOf = (s) => (s === 'dispatch' ? null : s.slice(3, 4).toLowerCase() + s.slice(4));
const isErrorChannel = (setter) => /err/i.test(setter);

// Every L1 member, from post-hoc 2's own two member lists — union, so nothing is dropped by
// inheriting its verdict.
const l1 = [
  ...ph2.members.silent.map((m) => ({ ...m, ph2: 'SILENT' })),
  ...ph2.members.recovered.map((m) => ({ ...m, ph2: 'RECOVERED' })),
];

const rows = l1.map((m) => {
  // Setter names in this handler: from `permissive` (objects on the silent side, names on the
  // recovered side) plus the recovered side's messageSetters.
  const names = new Set();
  for (const p of m.permissive ?? []) names.add(typeof p === 'string' ? p : p.name);
  for (const s of m.messageSetters ?? []) names.add(String(s).split('@')[0]);
  const errorChannels = [...names].filter(isErrorChannel);
  const verdict = errorChannels.length > 0 || m.ph2 === 'RECOVERED' ? 'RECOVERED' : 'SILENT';
  return {
    file: m.file,
    line: m.line,
    key: m.key,
    setters: [...names],
    slots: [...names].map(slotOf),
    errorChannels,
    ph2: m.ph2,
    ph3: verdict,
    moved: verdict !== m.ph2,
    permissive: m.permissive,
  };
});

const silent = rows.filter((r) => r.ph3 === 'SILENT');
const recovered = rows.filter((r) => r.ph3 === 'RECOVERED');
const moved = rows.filter((r) => r.moved);

// L3 = silent ∧ sameSlot ∧ guardRead, read off post-hoc 2's per-setter legs where present.
const l3 = silent.filter((r) => (r.permissive ?? []).some(
  (p) => typeof p === 'object' && p.sameSlot && p.guardRead,
));
const l2 = silent.filter((r) => (r.permissive ?? []).some(
  (p) => typeof p === 'object' && p.sameSlot,
));

const out = {
  unit: 'unit-605permissivecatch-2026-12-10',
  posthoc: 3,
  reads: 'POSTHOC-2.json, not reopened',
  leg: 'RECOVERED iff the handler writes to a slot matching /err/i, or installs a MESSAGE literal',
  counts: {
    L1: rows.length,
    SILENT: silent.length,
    RECOVERED: recovered.length,
    moved_from_posthoc2: moved.length,
    L2: l2.length,
    L3: l3.length,
  },
  posthoc2_for_contrast: ph2.rekey,
  rows,
};
fs.writeFileSync(path.join(HERE, 'POSTHOC-3.json'), `${JSON.stringify(out, null, 2)}\n`);

const L = [];
L.push('unit-605 POST-HOC 3 — silence read off the SLOT, not the argument');
L.push('');
L.push(`L1 shape members: ${rows.length}   SILENT ${silent.length} · RECOVERED ${recovered.length}`);
L.push(`moved by this leg vs post-hoc 2: ${moved.length}`);
for (const r of moved) L.push(`  ${r.file}:${r.line}  ${r.ph2} -> ${r.ph3}  (error channel: ${r.errorChannels.join(',') || 'none'})`);
L.push('');
L.push(`L2 silent + same slot: ${l2.length}`);
L.push(`L3 silent + same slot + guard-read: ${l3.length}`);
L.push('');
L.push('every L1 member, with the slots it writes:');
for (const r of rows) {
  L.push(`  ${r.ph3.padEnd(9)} ${r.file}:${r.line} [${r.key}] writes ${r.slots.join(',')}`);
}
const summary = `${L.join('\n')}\n`;
fs.writeFileSync(path.join(HERE, 'POSTHOC-3.txt'), summary);
process.stdout.write(summary);
