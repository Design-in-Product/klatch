/**
 * unit-557 post-hoc 4 — is the `model` detector's blindness LIVE or MASKED?
 *
 * Daedalus, 2026-12-02 (START fire). RESULTS §6 first named this as "not measured this fire … one
 * grep". An unblocked item with a named next step and no blocker is not a deferral, so it is
 * measured here rather than carried.
 *
 * Two questions, because "the detector is blind to 7 files" is only a hazard if something would
 * actually drive them:
 *
 *   1. Does `sweep-probes.mjs` drive any of the 7? (SWEPT vs DEFERRED)
 *   2. Would `promote-probes.mts` drive them unattended, or does another hazard refuse them anyway?
 *
 * **Membership is resolved by BRACKET RANGE, not by proximity.** `sweep-probes.mjs` holds four list
 * literals; a filename's line number tells you nothing about which list owns it unless the list's
 * extent is computed. `SWEPT` runs to line ~1729 and `DEFERRED` starts at ~1736, so a naive
 * "nearest preceding declaration" read would be right here by luck and wrong the moment a list is
 * reordered. The ranges are computed by counting brackets and printed, so the attribution is
 * checkable.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { hazards } from '../../../scripts/promote-probes.mts';

const REPO = join(import.meta.dirname, '..', '..', '..');
const rd = (p: string) => readFileSync(join(REPO, p), 'utf8');
const line = (s = '') => console.log(s);

/** The 7 reaching probes, from POSTHOC-METHOD.out §2 — the POST-at-send-route set. */
const SEVEN = [
  'probe-carried-context-carveout-eviction.mjs',
  'probe-carried-context-carveout-truncation.mjs',
  'probe-carried-context-chip.mjs',
  'probe-carried-context-sensitivity.mjs',
  'probe-carried-context.mjs',
  'probe-recall-tool.mjs',
  'probe-round213-reassign-live-http.mts',
];

const sweepSrc = rd('scripts/sweep-probes.mjs');
const lines = sweepSrc.split('\n');

type Decl = { name: string; start: number; end: number | null };
const decls: Decl[] = [];
lines.forEach((l, i) => {
  const m = l.match(/^\s*(?:export\s+)?const\s+([A-Z_]+)\s*=\s*\[/);
  if (m) decls.push({ name: m[1], start: i + 1, end: null });
});
for (const d of decls) {
  let depth = 0;
  for (let i = d.start - 1; i < lines.length && d.end === null; i++) {
    for (const ch of lines[i]) {
      if (ch === '[') depth++;
      else if (ch === ']') { depth--; if (depth === 0) { d.end = i + 1; break; } }
    }
  }
}

line('unit-557 post-hoc 4 — is the model blindness LIVE or MASKED?');
line();
line('sweep-probes.mjs list literals, extents computed by bracket depth:');
for (const d of decls) line(`  ${d.name}: lines ${d.start}-${d.end}`);
line();

let swept = 0;
let masked = 0;
for (const f of SEVEN) {
  const re = new RegExp(`['"]${f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]`);
  const m = sweepSrc.match(re);
  const ln = m?.index === undefined ? null : sweepSrc.slice(0, m.index).split('\n').length;
  const owner = ln === null ? null : decls.find((d) => d.end !== null && ln >= d.start && ln <= d.end);
  if (owner?.name === 'SWEPT') swept++;

  const hz = hazards(rd(`scripts/${f}`));
  const other = hz.filter((h) => h !== 'model');
  if (other.length) masked++;

  line(`  ${f}`);
  line(`      sweep list: ${owner ? owner.name : 'NOT LISTED'}${ln === null ? '' : ` (line ${ln})`}`);
  line(`      hazards(): [${hz.join(', ') || 'NONE'}] → promote-probes ${other.length ? `REFUSES on ${other.join('/')}` : '*** WOULD DRIVE UNATTENDED ***'}`);
}

line();
line(`  in SWEPT: ${swept} of ${SEVEN.length} — the sweep drives ${swept === 0 ? 'none of them' : `${swept}`}.`);
line(`  masked by a non-model hazard: ${masked} of ${SEVEN.length}.`);
line();
line('  CONCLUSION, and the masking is STRUCTURAL rather than lucky:');
line('  reaching the seam over HTTP requires a network call, which the `net` detector catches');
line('  independently of `model`. So the model blindness CANNOT bite via the HTTP route — not');
line('  because anyone guarded for it, but because the two hazards co-occur by construction.');
line();
line('  The route where it WOULD bite is IN-PROCESS: a probe importing `streamClaude` and calling');
line('  it needs no port and no database, so neither `net` nor `db` would refuse it, and `model`');
line('  cannot see it (the scan reads the probe\'s own source, not its callee\'s).');
line('  unit-557 measured that route at ZERO code sites today — POSTHOC-DERIVED §1 shows both');
line('  K_SEAM hits are comment lines. So the gap is LATENT, not live.');
line();
line('  Reported at zero deliberately: a reach that is empty today is not the same as one that is');
line('  guarded, and nothing guards this one. The first probe written to call streamClaude');
line('  in-process would be driven unattended by promote-probes with no hazard raised.');
