/**
 * unit-678 arm C: is a type-only fix to a FROZEN `.mts` instrument runtime-inert?
 *
 * ── Why this arm exists, and why it is not a citation of `unit-670` ──────────────────────────────
 *
 * `unit-670` measured that a type-only fix to a published *vitest* harness does not rewrite its
 * reading, because Vitest transpiles through esbuild, which erases annotations without checking
 * them. That memo closed with a scope sentence I wrote myself and intend to honour: *"this measures
 * this annotation, in this file, under Vitest's esbuild transform. A widened type that changes an
 * overload selection is not covered and must not cite `unit-670`."*
 *
 * The two files here are NOT vitest harnesses. They are `.mts` drivers run under `npx tsx`
 * (`drive-registry.mts`'s own usage line says so). tsx is esbuild-based too, but "also esbuild" is an
 * analogy, and an analogy is not a measurement -- this project has a standing rule against a known
 * positive that carries an analogy instead of the property.
 *
 * So this arm does not argue from the runner at all. It measures the thing the runner consumes:
 *
 *   **If the transpiled JavaScript is BYTE-IDENTICAL before and after the edit, then no runtime,
 *   under any runner that strips types, can observe the edit.**
 *
 * That is stronger than the `unit-670` argument and it is runner-independent: it does not need tsx
 * and Vitest to share a transform, only to consume type-stripped output. It is also falsifiable per
 * file rather than per class, which is what a frozen published instrument deserves.
 *
 * ── The known negative, without which this arm proves nothing ───────────────────────────────────
 *
 * Two identical transpiles read exactly the same whether the comparison works or whether it would
 * call any two inputs identical -- a diff pointed at the wrong file, at a constant, or at a file and
 * itself prints nothing and looks like a pass. `unit-670`'s A3 is the lesson. So the caller drives a
 * KN leg: a runtime-visible edit (a string literal the instrument prints) must MOVE the transpile.
 * If the KN does not move it, every identity reading in this unit is void.
 *
 * Usage: node transpile-identity.mjs <out-dir-label> <file> [<file> ...]
 *   Writes `<unit>/captures/transpile-<label>-<basename>.js` for each input.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const unitDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(unitDir, '..', '..', '..');
const capturesDir = path.join(unitDir, 'captures');

const [label, ...files] = process.argv.slice(2);
if (!label || files.length === 0) {
  console.log('REFUSED — usage: node transpile-identity.mjs <label> <file> [<file> ...]');
  process.exit(2);
}

fs.mkdirSync(capturesDir, { recursive: true });

for (const rel of files) {
  const abs = path.resolve(repoRoot, rel);
  if (!fs.existsSync(abs)) {
    console.log(`REFUSED — no such file, so no reading is taken: ${rel}`);
    process.exit(2);
  }
  // No `--bundle`: this transpiles exactly this file and leaves its imports as imports, which is
  // what a type-stripping runner feeds to the runtime.
  //
  // No `--loader=ts` either: esbuild refuses it for a file argument ("'loader' without extension
  // only applies when reading from stdin") and infers the loader from the extension instead, which
  // for `.mts` is the TypeScript loader. The first draft passed it and the arm CRASHED rather than
  // writing a capture -- the right failure direction, since a reading taken under a refused flag
  // would have been a reading of nothing.
  const out = execFileSync('npx', ['esbuild', '--format=esm', abs], {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const dest = path.join(capturesDir, `transpile-${label}-${path.basename(rel)}.js`);
  fs.writeFileSync(dest, out);
  const lines = out.split('\n').length;
  console.log(`${rel}`);
  console.log(`  -> ${path.relative(repoRoot, dest)}  (${Buffer.byteLength(out)} bytes, ${lines} lines)`);
}
