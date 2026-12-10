#!/usr/bin/env node
/**
 * unit-605 POST-HOC 2 — the L3 "hazard" set of 6 is TWO mechanisms, and three legs of run 1 were
 * wrong. Written after run 1's capture (`62d81197`) and post-hoc 1 were committed; neither is
 * reopened.
 *
 * Three corrections, each driven rather than asserted:
 *
 * **C1 — the permissive filter fused a cleanup write with a fail-open write.** Run 1 called a
 * handler a permissive install if ANY setter in it took a permissive value. `App.tsx:213` sets
 * `setSendError(errorMessage)` and then, inside a `setTimeout`, `setSendError(null)`; run 1 keyed
 * on the `null`. `ExportReviewPanel.tsx:43` sets `setError(err.message)` AND `setLoading(false)`;
 * run 1 keyed on the `false`. In both, the error IS surfaced and the falsy write is cleanup.
 * Re-key: a handler is a **permissive install** only if it installs a permissive value and writes
 * **no MESSAGE-class value anywhere in its body**. That is the property the asked-about class has
 * and these do not — the failure is *silent*, not merely *recovered from*.
 *
 * **C2 — `sameSlot` could not see a point-free success path.** `ChannelSettings.tsx:97` is
 * `fetchChannelFiles(id).then(setChannelFiles).catch(() => setChannelFiles([]))`. The success path
 * passes the setter as a **bare reference**, which run 1's `set[A-Z]\w*\s*\(` key cannot match, so
 * it reported `sameSlot=false` for the one member whose success path is most visibly the same slot.
 * An UNDECLARED blindness — B1 covered setters not NAMED `set…`, not setters not CALLED.
 *
 * **C3 — post-hoc 1's fixture for its own stated mechanism survived.** The spurious-regex route is
 * real but ORDER-DEPENDENT: the JSX closing tag must come BEFORE the line's later `/`. Post-hoc 1's
 * fixture put the tag after it, so the case labelled "the defect" came back SURVIVES. Re-driven
 * here in both orders and both quote kinds.
 *
 * Also folds in post-hoc 1's two lost members (`ChannelSettings.tsx:261,275`) by taking the UNION
 * of the raw and stripped readings for `.catch(`, so the population is the corrected one.
 *
 * Run from the repo root:
 *     node docs/research/unit-605permissivecatch-2026-12-10/posthoc-rekey-two-mechanisms.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { walk } from '../../../scripts/lib/characterisation-markers.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { parenSpanEnd, braceSpanEnd } from '../../../scripts/lib/decl-body.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const CORPUS = path.join(ROOT, 'packages/client/src');

// ---- C3: the mechanism, both orders, both quote kinds ----
const ORDER_FIXTURES = [
  ['tag BEFORE the line\'s later slash, single quotes', "const a = <p><span>P:</span> {x.split('/').pop()}</p>;\nfoo().catch(() => setX([]));\n"],
  ['tag BEFORE, double quotes', 'const a = <p><span>P:</span> {x.split("/").pop()}</p>;\nfoo().catch(() => setX([]));\n'],
  ['tag AFTER the slash (post-hoc 1\'s fixture)', "const a = <p>{x.split('/').pop()}</p>;\nfoo().catch(() => setX([]));\n"],
  ['closing tag alone, no later slash', 'const a = <p>hi</p>;\nfoo().catch(() => setX([]));\n'],
  ['apostrophe in JSX prose', "const a = <p>don't</p>;\nfoo().catch(() => setX([]));\n"],
];
const orderArm = ORDER_FIXTURES.map(([name, src]) => ({
  name,
  catchSurvives: stripSource(src, true).includes('.catch('),
}));

const SETTER_CALL = /\b(set[A-Z]\w*|dispatch)\s*\(/g;
/** C2: a setter passed as a bare reference — `.then(setX)`, `onDone={setX}`, `f(setX)`. */
const SETTER_REF = /(?<![.\w$])\b(set[A-Z]\w*)\b\s*(?![\s(=:\w])/g;

const argClass = (raw) => {
  const t = raw.trim();
  if (/^(new Set\(\)|new Map\(\)|\[\]|\{\})$/.test(t)) return 'EMPTY-COLLECTION';
  if (/^(null|undefined|false|0|''|"")$/.test(t)) return 'FALSY';
  if (/['"`]/.test(t) || /\b(err|error)\b/.test(t) || /\.message\b/.test(t)) return 'MESSAGE';
  return 'OTHER';
};
const slotOf = (s) => (s === 'dispatch' ? null : s.slice(3, 4).toLowerCase() + s.slice(4));
const lineOf = (src, i) => src.slice(0, i).split('\n').length;
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const commentMaskRaw = (src) => {
  const mask = new Uint8Array(src.length);
  let i = 0;
  while (i < src.length) {
    if (src[i] === '/' && src[i + 1] === '/') { while (i < src.length && src[i] !== '\n') mask[i++] = 1; }
    else if (src[i] === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      const stop = end === -1 ? src.length : end + 2;
      while (i < stop) mask[i++] = 1;
    } else i++;
  }
  return mask;
};

const files = walk(CORPUS)
  .filter((f) => /\.(ts|tsx)$/.test(f))
  .filter((f) => !/\.test\.(ts|tsx)$/.test(f))
  .filter((f) => !f.split('/').includes('__tests__'))
  .sort();

const handlers = [];

for (const rel of files) {
  const src = fs.readFileSync(path.join(CORPUS, rel), 'utf8');
  const code = stripSource(src, true);
  const mask = commentMaskRaw(src);

  // UNION of raw and stripped `.catch(` sites, comments excluded by the raw mask — post-hoc 1's
  // two lost members come back in here.
  const methodIdx = new Set();
  for (let i = code.indexOf('.catch('); i !== -1; i = code.indexOf('.catch(', i + 1)) methodIdx.add(i);
  for (let i = src.indexOf('.catch('); i !== -1; i = src.indexOf('.catch(', i + 1)) {
    if (mask[i] !== 1) methodIdx.add(i);
  }

  const spans = [];
  for (const i of [...methodIdx].sort((a, b) => a - b)) {
    const open = i + '.catch'.length;
    // Span-walk the RAW text for a site the stripped reading lost: a blanked region has no braces
    // or quotes left to balance, so the walk over `code` would run to the wrong `)`.
    const basis = code.indexOf('.catch(', i) === i ? code : src;
    const close = parenSpanEnd(basis, open);
    if (close === -1) continue;
    spans.push({ key: 'K-METHOD', start: open + 1, end: close, anchor: i, basis: basis === code ? 'stripped' : 'raw' });
  }
  const blockRe = /\bcatch\s*(\([^)]*\))?\s*\{/g;
  let bm;
  while ((bm = blockRe.exec(code)) !== null) {
    const brace = bm.index + bm[0].length - 1;
    const close = braceSpanEnd(code, brace);
    if (close === -1) continue;
    spans.push({ key: 'K-BLOCK', start: brace + 1, end: close, anchor: bm.index, basis: 'stripped' });
  }

  const inAnySpan = (i) => spans.some((s) => i >= s.start && i < s.end);

  const allCalls = [];
  SETTER_CALL.lastIndex = 0;
  let m;
  while ((m = SETTER_CALL.exec(code)) !== null) {
    const argOpen = m.index + m[0].length - 1;
    allCalls.push({ name: m[1], nameStart: m.index, argOpen, argClose: parenSpanEnd(code, argOpen) });
  }
  // C2: bare-reference setters, outside handler spans only (a reference inside a handler is not a
  // success path).
  const refSlots = new Map();
  SETTER_REF.lastIndex = 0;
  while ((m = SETTER_REF.exec(code)) !== null) {
    if (inAnySpan(m.index)) continue;
    if (!refSlots.has(m[1])) refSlots.set(m[1], lineOf(src, m.index));
  }
  const outsideCalls = allCalls.filter((c) => !inAnySpan(c.nameStart));

  for (const span of spans) {
    const calls = allCalls.filter((c) => c.nameStart >= span.start && c.nameStart < span.end);
    const basisStr = span.basis === 'raw' ? src : code;
    const bodyRaw = src.slice(span.start, span.end);
    const setters = calls.map((c) => {
      const raw = c.argClose === -1 ? null : src.slice(c.argOpen + 1, c.argClose);
      const cls = raw === null ? 'UNCLOSED' : argClass(raw);
      const slot = slotOf(c.name);
      const byCall = outsideCalls.filter((o) => o.name === c.name);
      const byRef = refSlots.has(c.name);
      let guardRead = null;
      if (slot) {
        const id = escape(slot);
        guardRead = new RegExp(`\\b${id}\\s*\\??\\.\\s*(has|includes|some|size|length)\\b`).test(code)
          || new RegExp(`\\{\\s*!?\\s*\\b${id}\\b\\s*(\\?|&&)`).test(code)
          || [...code.matchAll(/if \(/g)].some((im) => {
            const e = parenSpanEnd(code, im.index + 3);
            return e !== -1 && new RegExp(`\\b${id}\\b`).test(code.slice(im.index + 3, e));
          })
          || [...code.matchAll(/disabled=\{/g)].some((dm) => {
            const o = dm.index + 'disabled='.length;
            const e = braceSpanEnd(code, o);
            return e !== -1 && new RegExp(`\\b${id}\\b`).test(code.slice(o, e));
          });
      }
      return {
        name: c.name,
        line: lineOf(src, c.nameStart),
        argRaw: raw === null ? null : raw.replace(/\s+/g, ' ').slice(0, 80),
        argClass: cls,
        sameSlotByCall: byCall.length > 0,
        sameSlotByRef: byRef,
        sameSlot: byCall.length > 0 || byRef,
        refLine: byRef ? refSlots.get(c.name) : null,
        guardRead,
      };
    });

    const permissive = setters.filter((s) => s.argClass === 'EMPTY-COLLECTION' || s.argClass === 'FALSY');
    // C1: the handler is SILENT iff nothing in its body installs a MESSAGE-class value.
    const silent = !setters.some((s) => s.argClass === 'MESSAGE');
    handlers.push({
      key: span.key,
      file: rel,
      line: lineOf(src, span.anchor),
      basis: span.basis,
      body: bodyRaw.replace(/\s+/g, ' ').slice(0, 220),
      setterCall: setters.length > 0,
      setters,
      permissive,
      silent,
    });
  }
}

const kMethod = handlers.filter((h) => h.key === 'K-METHOD');
const kBlock = handlers.filter((h) => h.key === 'K-BLOCK');
const withSetter = handlers.filter((h) => h.setterCall);

const l1 = handlers.filter((h) => h.permissive.length > 0);
const l1silent = l1.filter((h) => h.silent);
const l1recovered = l1.filter((h) => !h.silent);
const l2 = l1silent.filter((h) => h.permissive.some((s) => s.sameSlot));
const l3 = l2.filter((h) => h.permissive.some((s) => s.sameSlot && s.guardRead));

const out = {
  unit: 'unit-605permissivecatch-2026-12-10',
  posthoc: 2,
  reads: 'run 1 capture 62d81197 and POSTHOC-1.json, neither reopened',
  orderArm,
  population: {
    kMethod: kMethod.length,
    kBlock: kBlock.length,
    handlers: handlers.length,
    withSetter: withSetter.length,
    recoveredFromRaw: handlers.filter((h) => h.basis === 'raw').length,
  },
  rekey: {
    L1_shape: l1.length,
    L1_silent: l1silent.length,
    L1_recovered_error_surfaced: l1recovered.length,
    L2_silent_and_same_slot: l2.length,
    L3_silent_same_slot_guard_read: l3.length,
  },
  run1_for_contrast: { L1: 8, L2: 7, L3: 6 },
  members: {
    silent: l1silent.map((h) => ({ file: h.file, line: h.line, key: h.key, body: h.body, permissive: h.permissive })),
    recovered: l1recovered.map((h) => ({ file: h.file, line: h.line, key: h.key, body: h.body, permissive: h.permissive.map((s) => s.name), messageSetters: h.setters.filter((s) => s.argClass === 'MESSAGE').map((s) => `${s.name}@${s.line}`) })),
  },
};
fs.writeFileSync(path.join(HERE, 'POSTHOC-2.json'), `${JSON.stringify(out, null, 2)}\n`);

const L = [];
L.push('unit-605 POST-HOC 2 — the 6 is two mechanisms; re-keyed');
L.push('');
L.push('C3 — the stripSource mechanism, ORDER-dependent (post-hoc 1 had the fixture backwards):');
for (const f of orderArm) L.push(`  .catch ${f.catchSurvives ? 'SURVIVES' : 'LOST    '}  ${f.name}`);
L.push('');
L.push(`population (raw∪stripped): K-METHOD ${kMethod.length} · K-BLOCK ${kBlock.length} · handlers ${handlers.length} · SETTER-CALL ${withSetter.length}`);
L.push(`  of those, recovered only from the raw reading: ${out.population.recoveredFromRaw}`);
L.push('');
L.push('re-keyed levels (run 1 for contrast in brackets):');
L.push(`  L1 shape — a permissive value is installed:            ${l1.length}   [8]`);
L.push(`     of which SILENT (no MESSAGE written in the body):   ${l1silent.length}`);
L.push(`     of which the error IS surfaced (cleanup, not a bug):${l1recovered.length}`);
L.push(`  L2 silent + the success path writes the same slot:     ${l2.length}   [7]`);
L.push(`  L3 silent + same slot + slot read by a guard:          ${l3.length}   [6]`);
L.push('');
L.push('L3 after the re-key — the answer to Theseus:');
for (const h of l3) {
  for (const s of h.permissive.filter((p) => p.sameSlot && p.guardRead)) {
    L.push(`  ${h.file}:${h.line} [${h.key}] ${s.name}(${s.argRaw}) sameSlot by ${s.sameSlotByCall ? 'call' : `REF@${s.refLine}`}`);
  }
}
L.push('');
L.push('dropped by the re-key (error surfaced in the same handler — NOT members):');
for (const h of l1recovered) L.push(`  ${h.file}:${h.line} permissive ${h.permissive.map((s) => s.name).join(',')} · message ${h.setters.filter((s) => s.argClass === 'MESSAGE').map((s) => s.name).join(',')}`);

const summary = `${L.join('\n')}\n`;
fs.writeFileSync(path.join(HERE, 'POSTHOC-2.txt'), summary);
process.stdout.write(summary);
