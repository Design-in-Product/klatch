#!/usr/bin/env node
/**
 * unit-605 — is "an error handler that installs the permissive value" a class in the client?
 *
 * Driver for the pre-registration in this directory (`PRE-REGISTRATION.md`, commit 8e908f5e,
 * committed alone before this file existed). Run from the repo root:
 *
 *     node docs/research/unit-605permissivecatch-2026-12-10/arm-permissivecatch.mjs
 *
 * Writes `CAPTURE.json` beside itself and prints the summary this unit's RESULTS reads.
 *
 * Span walks come from `scripts/lib/decl-body.mjs` (`parenSpanEnd`, `braceSpanEnd`) and the
 * code-only reading from `scripts/lib/strip-source.mjs` — checked before hand-rolling, per the
 * standing note, and because unit-601's aborted-span defect was a hand-rolled walk of exactly
 * this kind.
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

if (!fs.existsSync(CORPUS)) {
  throw new Error(
    `unit-605: corpus root ${CORPUS} does not exist — a driver run at the wrong depth would `
    + 'report an empty population rather than refuse, and an empty population is '
    + 'indistinguishable from "the class has no members".',
  );
}

const SETTER = /\b(set[A-Z]\w*|dispatch)\s*\(/g;

/** PRE-REG §2: the argument class of a setter call, read off the ORIGINAL bytes. */
const argClass = (raw) => {
  const t = raw.trim();
  if (/^(new Set\(\)|new Map\(\)|\[\]|\{\})$/.test(t)) return 'EMPTY-COLLECTION';
  if (/^(null|undefined|false|0|''|"")$/.test(t)) return 'FALSY';
  if (/['"`]/.test(t) || /\b(err|error)\b/.test(t) || /\.message\b/.test(t)) return 'MESSAGE';
  return 'OTHER';
};

/** `setBoundIds` -> `boundIds`; `dispatch` -> null (PRE-REG B1/B5: no slot identifier). */
const slotOf = (setter) => (
  setter === 'dispatch' ? null : setter.slice(3, 4).toLowerCase() + setter.slice(4)
);

const lineOf = (src, idx) => src.slice(0, idx).split('\n').length;

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Every `set…(`/`dispatch(` call in `code`, as {name, nameStart, argOpen, argClose}. */
const setterCalls = (code) => {
  const out = [];
  SETTER.lastIndex = 0;
  let m;
  while ((m = SETTER.exec(code)) !== null) {
    const argOpen = m.index + m[0].length - 1;
    const argClose = parenSpanEnd(code, argOpen);
    out.push({ name: m[1], nameStart: m.index, argOpen, argClose });
  }
  return out;
};

const files = walk(CORPUS)
  .filter((f) => /\.(ts|tsx)$/.test(f))
  .filter((f) => !/\.test\.(ts|tsx)$/.test(f))
  .filter((f) => !f.split('/').includes('__tests__'))
  .sort();

const handlers = [];
const aborted = [];
const perFile = [];

for (const rel of files) {
  const src = fs.readFileSync(path.join(CORPUS, rel), 'utf8');
  const code = stripSource(src, true);
  if (code.length !== src.length) {
    throw new Error(`unit-605: stripSource broke length-preservation on ${rel} — every offset below would index a different string`);
  }

  const spans = [];

  // K-METHOD: `.catch(` — handler span is the argument list.
  for (let i = code.indexOf('.catch('); i !== -1; i = code.indexOf('.catch(', i + 1)) {
    const open = i + '.catch'.length;
    const close = parenSpanEnd(code, open);
    if (close === -1) { aborted.push({ key: 'K-METHOD', file: rel, line: lineOf(src, i) }); continue; }
    spans.push({ key: 'K-METHOD', start: open + 1, end: close, anchor: i });
  }

  // K-BLOCK: `catch` statement — handler span is the block body.
  const blockRe = /\bcatch\s*(\([^)]*\))?\s*\{/g;
  let bm;
  while ((bm = blockRe.exec(code)) !== null) {
    const brace = bm.index + bm[0].length - 1;
    const close = braceSpanEnd(code, brace);
    if (close === -1) { aborted.push({ key: 'K-BLOCK', file: rel, line: lineOf(src, bm.index) }); continue; }
    spans.push({ key: 'K-BLOCK', start: brace + 1, end: close, anchor: bm.index });
  }

  const inAnySpan = (idx) => spans.some((s) => idx >= s.start && idx < s.end);
  const allCalls = setterCalls(code);
  const outsideCalls = allCalls.filter((c) => !inAnySpan(c.nameStart));

  for (const span of spans) {
    const bodyRaw = src.slice(span.start, span.end);
    const calls = allCalls.filter((c) => c.nameStart >= span.start && c.nameStart < span.end);
    const setters = calls.map((c) => {
      const raw = c.argClose === -1 ? null : src.slice(c.argOpen + 1, c.argClose);
      const slot = slotOf(c.name);
      const outside = outsideCalls.filter((o) => o.name === c.name);
      let guard = null;
      if (slot) {
        const ident = escape(slot);
        const reads = [];
        // GR-IF
        let grIf = false;
        for (let i = code.indexOf('if ('); i !== -1; i = code.indexOf('if (', i + 1)) {
          const o = i + 3;
          const e = parenSpanEnd(code, o);
          if (e === -1) continue;
          if (new RegExp(`\\b${ident}\\b`).test(code.slice(o, e))) {
            grIf = true;
            reads.push({ kind: 'GR-IF', line: lineOf(src, i), text: src.slice(i, e + 1).replace(/\s+/g, ' ').slice(0, 160) });
          }
        }
        // GR-DISABLED
        let grDisabled = false;
        for (let i = code.indexOf('disabled={'); i !== -1; i = code.indexOf('disabled={', i + 1)) {
          const o = i + 'disabled='.length;
          const e = braceSpanEnd(code, o);
          if (e === -1) continue;
          if (new RegExp(`\\b${ident}\\b`).test(code.slice(o, e))) {
            grDisabled = true;
            reads.push({ kind: 'GR-DISABLED', line: lineOf(src, i), text: src.slice(i, e + 1).replace(/\s+/g, ' ').slice(0, 160) });
          }
        }
        // GR-MEMBER
        const memberRe = new RegExp(`\\b${ident}\\s*\\??\\.\\s*(has|includes|some|size|length)\\b`, 'g');
        let mm;
        let grMember = false;
        while ((mm = memberRe.exec(code)) !== null) {
          grMember = true;
          reads.push({ kind: 'GR-MEMBER', line: lineOf(src, mm.index), text: src.slice(mm.index, mm.index + 120).split('\n')[0] });
        }
        // GR-COND — JSX / expression conditional position
        const condRe = new RegExp(`\\{\\s*!?\\s*\\b${ident}\\b\\s*(\\?|&&)`, 'g');
        let cm;
        let grCond = false;
        while ((cm = condRe.exec(code)) !== null) {
          grCond = true;
          reads.push({ kind: 'GR-COND', line: lineOf(src, cm.index), text: src.slice(cm.index, cm.index + 120).split('\n')[0] });
        }
        guard = {
          slot,
          grIf,
          grDisabled,
          grMember,
          grCond,
          guardRead: grIf || grDisabled || grMember || grCond,
          reads: reads.slice(0, 6),
        };
      }
      return {
        name: c.name,
        line: lineOf(src, c.nameStart),
        argRaw: raw,
        argClass: raw === null ? 'UNCLOSED' : argClass(raw),
        sameSlot: outside.length > 0,
        outsideCalls: outside.map((o) => ({
          line: lineOf(src, o.nameStart),
          argClass: o.argClose === -1 ? 'UNCLOSED' : argClass(src.slice(o.argOpen + 1, o.argClose)),
          argRaw: o.argClose === -1 ? null : src.slice(o.argOpen + 1, o.argClose).replace(/\s+/g, ' ').slice(0, 120),
        })),
        guard,
      };
    });

    // ARM-LITERAL (PRE-REG P5): the question's own spelling — a no-arg arrow, bare body, no `{`.
    const bodyTrim = bodyRaw.trim();
    const literalStrict = /^\(\s*\)\s*=>\s*(set[A-Z]\w*|dispatch)\s*\(/.test(bodyTrim);
    const literalLoose = /^\(?\s*\w*\s*\)?\s*=>\s*(set[A-Z]\w*|dispatch)\s*\(/.test(bodyTrim);

    handlers.push({
      key: span.key,
      file: rel,
      line: lineOf(src, span.anchor),
      body: bodyRaw.replace(/\s+/g, ' ').slice(0, 300),
      setterCall: setters.length > 0,
      setters,
      literalStrict,
      literalLoose,
    });
  }

  if (spans.length > 0) perFile.push({ file: rel, handlers: spans.length });
}

// ---- figures -------------------------------------------------------------

const kMethod = handlers.filter((h) => h.key === 'K-METHOD');
const kBlock = handlers.filter((h) => h.key === 'K-BLOCK');
const withSetter = handlers.filter((h) => h.setterCall);
const noSetter = handlers.filter((h) => !h.setterCall);

const permissiveSetters = (h) => h.setters.filter(
  (s) => s.argClass === 'EMPTY-COLLECTION' || s.argClass === 'FALSY',
);
/** level 1: the SHAPE — a handler installs a fixed permissive value into state. */
const shape = handlers.filter((h) => permissiveSetters(h).length > 0);
/** level 2: + the success path writes the same slot. */
const sameSlot = shape.filter((h) => permissiveSetters(h).some((s) => s.sameSlot));
/** level 3: + that slot is read by a guard (syntactic proxy, PRE-REG B3). */
const hazard = sameSlot.filter((h) => permissiveSetters(h).some((s) => s.sameSlot && s.guard?.guardRead));
const shapeNotGuard = shape.filter((h) => !permissiveSetters(h).some((s) => s.guard?.guardRead));

const argHist = {};
for (const h of handlers) for (const s of h.setters) argHist[s.argClass] = (argHist[s.argClass] || 0) + 1;

const kp = handlers.find((h) => h.file.endsWith('components/ImportDialog.tsx')
  && h.setters.some((s) => s.name === 'setBoundIds'));
const kn = handlers.find((h) => h.file.endsWith('components/ImportDialog.tsx')
  && h.setters.some((s) => s.name === 'setEntitiesLoadError'));

const kpSetter = kp?.setters.find((s) => s.name === 'setBoundIds') ?? null;
const knSetter = kn?.setters.find((s) => s.name === 'setEntitiesLoadError') ?? null;

const kpCells = {
  found: Boolean(kp),
  key: kp?.key ?? null,
  setterCall: kp?.setterCall ?? null,
  argClass: kpSetter?.argClass ?? null,
  sameSlot: kpSetter?.sameSlot ?? null,
  guardRead: kpSetter?.guard?.guardRead ?? null,
  inHazard: Boolean(kp && hazard.includes(kp)),
  inArmLiteral: kp?.literalStrict ?? null,
};
const kpOk = kpCells.found && kpCells.key === 'K-METHOD' && kpCells.setterCall === true
  && kpCells.argClass === 'EMPTY-COLLECTION' && kpCells.sameSlot === true
  && kpCells.guardRead === true;

const knCells = {
  found: Boolean(kn),
  key: kn?.key ?? null,
  argClass: knSetter?.argClass ?? null,
  inHazard: Boolean(kn && hazard.includes(kn)),
};
const knOk = knCells.found && knCells.key === 'K-METHOD' && knCells.argClass === 'MESSAGE'
  && knCells.inHazard === false;

const armLiteralStrict = kMethod.filter((h) => h.literalStrict);
const armLiteralLoose = kMethod.filter((h) => h.literalLoose);

const predictions = [
  { id: 'P1', claim: 'K-METHOD >= 10 handlers', value: kMethod.length, landed: kMethod.length >= 10 },
  {
    id: 'P2',
    claim: 'more than half of all handler bodies are SETTER-CALL',
    value: `${withSetter.length}/${handlers.length}`,
    landed: withSetter.length * 2 > handlers.length,
  },
  {
    id: 'P3',
    claim: 'level-3 hazard set has >= 2 members (not a singleton)',
    value: hazard.length,
    landed: hazard.length >= 2,
  },
  {
    id: 'P4',
    claim: '>= 1 shape member fails GUARD-READ (the shape exists somewhere harmless)',
    value: shapeNotGuard.length,
    landed: shapeNotGuard.length >= 1,
  },
  {
    id: 'P5',
    claim: "the question's literal spelling (no-arg arrow, bare body) matches >= 1 site",
    value: armLiteralStrict.length,
    landed: armLiteralStrict.length >= 1,
  },
  {
    id: 'P6',
    claim: 'K-BLOCK contributes >= 1 SETTER-CALL member',
    value: kBlock.filter((h) => h.setterCall).length,
    landed: kBlock.filter((h) => h.setterCall).length >= 1,
  },
];

const capture = {
  unit: 'unit-605permissivecatch-2026-12-10',
  prereg: '8e908f5e (PRE-REGISTRATION.md, committed alone before this driver existed)',
  corpus: { root: 'packages/client/src', files: files.length },
  aborted,
  perFile,
  figures: {
    kMethod: kMethod.length,
    kBlock: kBlock.length,
    handlers: handlers.length,
    withSetter: withSetter.length,
    noSetter: noSetter.length,
    argHist,
    level1_shape: shape.length,
    level2_sameSlot: sameSlot.length,
    level3_hazard: hazard.length,
    shapeNotGuard: shapeNotGuard.length,
    armLiteralStrict: armLiteralStrict.length,
    armLiteralLoose: armLiteralLoose.length,
  },
  kp: { cells: kpCells, ok: kpOk },
  kn: { cells: knCells, ok: knOk },
  predictions,
  shapeMembers: shape.map((h) => ({
    file: h.file,
    line: h.line,
    key: h.key,
    body: h.body,
    literalStrict: h.literalStrict,
    permissive: permissiveSetters(h).map((s) => ({
      name: s.name,
      line: s.line,
      argRaw: s.argRaw,
      argClass: s.argClass,
      sameSlot: s.sameSlot,
      outsideCalls: s.outsideCalls,
      guard: s.guard,
    })),
  })),
  allHandlers: handlers,
};

fs.writeFileSync(path.join(HERE, 'CAPTURE.json'), `${JSON.stringify(capture, null, 2)}\n`);

// ---- summary -------------------------------------------------------------

const lines = [];
lines.push('unit-605 — permissive-value error handlers in packages/client/src');
lines.push(`corpus: ${files.length} non-test .ts/.tsx files · aborted spans: ${aborted.length}`);
lines.push('');
lines.push(`K-METHOD (.catch(…)):  ${kMethod.length}`);
lines.push(`K-BLOCK  (catch {…}):  ${kBlock.length}`);
lines.push(`handlers total:        ${handlers.length}   SETTER-CALL ${withSetter.length} · NO-SETTER ${noSetter.length}`);
lines.push(`setter-arg classes:    ${JSON.stringify(argHist)}`);
lines.push('');
lines.push('three levels, reported separately (PRE-REG §0):');
lines.push(`  L1 shape      (permissive value installed):        ${shape.length}`);
lines.push(`  L2 + same slot written by the success path:        ${sameSlot.length}`);
lines.push(`  L3 + that slot read by a guard (proxy, B3):        ${hazard.length}`);
lines.push(`  shape members FAILING guard-read:                  ${shapeNotGuard.length}`);
lines.push('');
lines.push(`ARM-LITERAL (the question's own spelling): strict ${armLiteralStrict.length} · loose ${armLiteralLoose.length}`);
lines.push(`  KP1 in ARM-LITERAL: ${kpCells.inArmLiteral}`);
lines.push('');
lines.push(`KP1 ${kpOk ? 'OK' : 'FAIL'} — ${JSON.stringify(kpCells)}`);
lines.push(`KN1 ${knOk ? 'OK' : 'FAIL'} — ${JSON.stringify(knCells)}`);
if (!kpOk) {
  lines.push('  KP1 FAILED: every zero in this unit is uninterpretable (PRE-REG §3).');
}
lines.push('');
for (const p of predictions) {
  lines.push(`${p.id} ${p.landed ? 'LANDED ' : 'REFUTED'} — ${p.claim} → ${p.value}`);
}
lines.push('');
lines.push(`predictions: ${predictions.filter((p) => p.landed).length} LANDED, ${predictions.filter((p) => !p.landed).length} REFUTED`);
lines.push('');
lines.push('L1 shape members:');
for (const h of shape) {
  const marks = permissiveSetters(h).map((s) => `${s.name}(${s.argRaw?.trim()}) sameSlot=${s.sameSlot} guardRead=${s.guard?.guardRead ?? 'n/a'}`);
  lines.push(`  ${h.file}:${h.line} [${h.key}] ${marks.join(' | ')}`);
}

const summary = `${lines.join('\n')}\n`;
fs.writeFileSync(path.join(HERE, 'SUMMARY.txt'), summary);
process.stdout.write(summary);
