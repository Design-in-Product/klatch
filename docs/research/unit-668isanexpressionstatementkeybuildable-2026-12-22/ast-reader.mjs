/**
 * unit-668 — a PROTOTYPE `ExpressionStatement`-level reader for `verify-launch-turn-reach`.
 *
 * NOT A GATE. Nothing imports this outside `unit-668`'s arm, and
 * `scripts/verify-launch-turn-reach.mjs` is unchanged by this unit. This file exists to make
 * "buildable?" a measured question instead of an asserted one; whether any of it should move into
 * `scripts/` is a separate decision and a separate unit (PREREG, "What this unit does NOT claim").
 *
 * It answers the same three-bucket question the gate answers — BARE / value-consumed /
 * value-discarded — from the TypeScript AST rather than from the character before the call:
 *
 *   - **BARE**: no ancestor is a `launchTurn(…)` call. (The gate: outside every `launchTurn` span.)
 *   - **DISCARDED**: enclosed, and the call's value is thrown away. (The gate: `UNRETURNED`.)
 *   - **CONSUMED**: enclosed, and something takes the value. (The gate: `WRAPPED`.)
 *
 * Two discard predicates are implemented on purpose, because the difference between them is
 * `unit-668` P3:
 *
 *   - `naiveDiscarded` is limit 4's own wording — *"is this call an `ExpressionStatement`?"* — read
 *     as "the nearest enclosing statement is an `ExpressionStatement`".
 *   - `refinedDiscarded` walks up through parentheses only and asks whether the call's **immediate**
 *     parent discards the value.
 *
 * Deliberately NO character scanning and NO index arithmetic over source text: enclosure is an
 * ancestor walk, not a span comparison, which is why this file is out of
 * `verify-decl-body-slicers`'s population by construction rather than by exemption (P8).
 *
 * Daedalus, 2026-12-22, `unit-668`.
 */

import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import ts from 'typescript';

/** Same two names the gate keys on. Read from the gate's source so this is not a second list. */
export function streamerNamesFromGate(gateSrc) {
  const m = gateSrc.match(/const STREAMERS = \[([^\]]*)\];/);
  if (!m) throw new Error('REFUSED: could not read STREAMERS out of the gate source');
  const names = [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
  if (names.length === 0) throw new Error('REFUSED: STREAMERS read as empty');
  return names;
}

export function wrapperNameFromGate(gateSrc) {
  const m = gateSrc.match(/const WRAPPER = '([^']+)\(';/);
  if (!m) throw new Error('REFUSED: could not read WRAPPER out of the gate source');
  return m[1];
}

/** Every `CallExpression` whose callee is a bare identifier with one of these names. */
function streamerCalls(sf, names) {
  const out = [];
  const walk = (node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && names.includes(node.expression.text)) {
      out.push(node);
    }
    ts.forEachChild(node, walk);
  };
  walk(sf);
  return out;
}

/** Is any ancestor a `<wrapper>(…)` call? Returns that call, or null. */
function enclosingWrapperCall(node, wrapper) {
  for (let p = node.parent; p; p = p.parent) {
    if (ts.isCallExpression(p) && ts.isIdentifier(p.expression) && p.expression.text === wrapper) return p;
  }
  return null;
}

/**
 * Limit 4's wording, read literally: the nearest enclosing *statement* is an `ExpressionStatement`.
 * P3 predicts this is wrong on `await streamClaude(…);`, and wrong in the direction that reddens
 * held code.
 */
export function naiveDiscarded(node) {
  for (let p = node.parent; p; p = p.parent) {
    if (ts.isStatement(p)) return ts.isExpressionStatement(p);
  }
  return false;
}

/**
 * The refinement: walk up through parentheses only, then ask what the immediate parent does with
 * the value. `await` CONSUMES — the enclosing `async` function's own promise carries the rejection
 * and `launchTurn` holds that one, which is exactly why the naive form above is wrong.
 */
export function refinedDiscarded(node) {
  let n = node;
  while (n.parent && ts.isParenthesizedExpression(n.parent)) n = n.parent;
  const p = n.parent;
  if (!p) return false;
  return ts.isExpressionStatement(p) || ts.isVoidExpression(p);
}

/** Read one source text. Returns a row per streamer call site. */
export function readSource(rel, raw, names, wrapper) {
  const sf = ts.createSourceFile(rel, raw, ts.ScriptTarget.Latest, /* setParentNodes */ true, ts.ScriptKind.TS);
  const rows = [];
  for (const call of streamerCalls(sf, names)) {
    const id = call.expression;
    const start = id.getStart(sf);
    const { line } = sf.getLineAndCharacterOfPosition(start);
    const enclosing = enclosingWrapperCall(call, wrapper);
    const row = {
      file: rel,
      line: line + 1,
      name: id.text,
      index: start,
      enclosed: Boolean(enclosing),
      parentKind: call.parent ? ts.SyntaxKind[call.parent.kind] : 'NONE',
      naive: null,
      refined: null,
    };
    if (enclosing) {
      row.naive = naiveDiscarded(call);
      row.refined = refinedDiscarded(call);
    }
    rows.push(row);
    }
  return { sf, rows, parseDiagnostics: sf.parseDiagnostics ? sf.parseDiagnostics.length : 0 };
}

/** Bucket a row the way the gate buckets a site, under one of the two predicates. */
export function bucket(row, which) {
  if (!row.enclosed) return 'BARE';
  return row[which] ? 'DISCARDED' : 'CONSUMED';
}

/** The gate's own file list, by the gate's own command. */
export function scopeFiles(root, scope) {
  return execFileSync('git', ['ls-files', '--', `${scope}/**/*.ts`, `${scope}/*.ts`], {
    encoding: 'utf8',
    cwd: root,
  })
    .split('\n')
    .filter(Boolean)
    .filter((f) => !f.includes('__tests__'));
}

/* ------------------------------------------------------------------ CLI: the full-scope read */

if (import.meta.url === `file://${process.argv[1]}`) {
  const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
  const SCOPE = 'packages/server/src';
  const gateSrc = fs.readFileSync(path.join(ROOT, 'scripts/verify-launch-turn-reach.mjs'), 'utf8');
  const names = streamerNamesFromGate(gateSrc);
  const wrapper = wrapperNameFromGate(gateSrc);

  const counts = { BARE: 0, DISCARDED: 0, CONSUMED: 0 };
  let read = 0;
  let diags = 0;
  for (const rel of scopeFiles(ROOT, SCOPE)) {
    const raw = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    read++;
    const { rows, parseDiagnostics } = readSource(rel, raw, names, wrapper);
    diags += parseDiagnostics;
    for (const r of rows) counts[bucket(r, 'refined')]++;
  }
  console.log(`unit-668 ast-reader (PROTOTYPE, not a gate) — ts ${ts.version}`);
  console.log(`  files read: ${read}   parse diagnostics: ${diags}`);
  console.log(`  CONSUMED  ${counts.CONSUMED}   DISCARDED ${counts.DISCARDED}   BARE ${counts.BARE}`);
}
