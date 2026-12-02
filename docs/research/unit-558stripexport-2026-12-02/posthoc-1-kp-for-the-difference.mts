/**
 * unit-558 post-hoc 1 — the known positive DRIVE1's comparison never had.
 *
 * Theseus, 2026-12-02 (START fire). Registered in `ADDENDUM-PREREG.md` §1 at `566f9f63`, before
 * this file existed. `stripexport.mts` is NOT edited.
 *
 * ── Why this file has to exist ──
 *
 * DRIVE1 reported **0 sites differ** between his `isComment`-on-the-matching-line reading and the
 * instrument's `stripSource`, on all four keys. That is indistinguishable from a comparison that
 * CANNOT differ: if `scanStripped` silently read raw source, every key would agree with his and the
 * headline would be published off a dead reader. `A5b` is the gate that noticed — I registered ≥2
 * separating mechanisms and measured 0, which means the §3 classifier never ran on one input.
 *
 * So: plant each mechanism, and require the two readings to DISAGREE on it.
 *
 * Both scanners below are copied from `stripexport.mts` verbatim. A re-written scanner would prove
 * a different reader works.
 */
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const line = (s = '') => console.log(s);
const rule = (t: string) => { line(); line(`── ${t} ${'─'.repeat(Math.max(0, 80 - t.length))}`); };

const SEAM = /streamClaude/;
const isComment = (s: string): boolean => /^\s*(\*|\/\/|\/\*)/.test(s);

type Hit = { n: number; text: string };
const scanHis = (re: RegExp, src: string): Hit[] => {
  const out: Hit[] = []; const ls = src.split('\n');
  for (let i = 0; i < ls.length; i++) if (re.test(ls[i]) && !isComment(ls[i])) out.push({ n: i + 1, text: ls[i].trim().slice(0, 96) });
  return out;
};
const scanStripped = (re: RegExp, src: string): Hit[] => {
  const out: Hit[] = []; const blanked = stripSource(src, false).split('\n'); const raw = src.split('\n');
  for (let i = 0; i < blanked.length; i++) if (re.test(blanked[i])) out.push({ n: i + 1, text: raw[i].trim().slice(0, 96) });
  return out;
};

/** DRIVE1 §3's classifier, copied verbatim, with the file read replaced by the planted source. */
const classify = (raw: string, direction: 'his-only' | 'mine-only'): string => {
  if (direction === 'his-only') {
    const beforeMarker = raw.replace(/^\s*/, '');
    const hasInlineMarker = /\/\/|\/\*/.test(beforeMarker) && !/^\s*(\*|\/\/|\/\*)/.test(raw);
    return hasInlineMarker ? 'M2' : 'M1';
  }
  return 'M3';
};

// ───────────────────────── the four plants ──────────────────────────────────────────────────────
const PLANTS: { id: string; why: string; src: string; expectHis: number; expectMine: number; expectMech: string | null }[] = [
  {
    id: 'P1a  M1',
    why: 'token inside a block comment, on a line whose own text carries NO marker — the mechanism he named',
    src: ['const before = 1;', '/*', 'this line opens no marker of its own and mentions streamClaudeCore', '*/', 'const after = 2;'].join('\n'),
    expectHis: 1, expectMine: 0, expectMech: 'M1',
  },
  {
    id: 'P1b  M2',
    why: 'token in a TRAILING comment on a code line — a mechanism his residue did not name',
    src: ['const before = 1;', 'const x = compute(); // careful: not the streamClaudeCore path', 'const after = 2;'].join('\n'),
    expectHis: 1, expectMine: 0, expectMech: 'M2',
  },
  {
    id: 'P1c  M3',
    why: 'token on a REAL code line that begins `*` — a continuation line his isComment rejects',
    src: ['const n = 2', '  * widthOf(streamClaudeCore_calls)', '  * 3;'].join('\n'),
    expectHis: 0, expectMine: 1, expectMech: 'M3',
  },
  {
    id: 'P1e  control',
    why: 'NEGATIVE CONTROL — token on an ordinary code line; the readings must AGREE',
    src: ['const before = 1;', 'const r = streamClaudeCore(a, b);', 'const after = 2;'].join('\n'),
    expectHis: 1, expectMine: 1, expectMech: null,
  },
];

rule('§1  PLANTS — each mechanism fed to BOTH readings');
let gates = 0; let landed = 0; const misses: string[] = [];
const gate = (id: string, claim: string, reg: string, meas: string, ok: boolean) => {
  gates++; if (ok) landed++; else misses.push(`${id} ${claim}  (registered ${reg}, measured ${meas})`);
  line(`  ${id.padEnd(14)} ${claim}`);
  line(`  ${''.padEnd(14)}   registered ${reg} · measured ${meas} → ${ok ? 'LANDED' : 'MISS'}`);
};

const mechSeen = new Set<string>();
for (const p of PLANTS) {
  const his = scanHis(SEAM, p.src); const mine = scanStripped(SEAM, p.src);
  line();
  line(`  ${p.id} — ${p.why}`);
  for (const [i, l] of p.src.split('\n').entries()) line(`      ${String(i + 1).padStart(2)} | ${l}`);
  line(`      his ${his.length} site(s)${his.length ? ` at line ${his.map((h) => h.n).join(',')}` : ''} · stripped ${mine.length} site(s)${mine.length ? ` at line ${mine.map((h) => h.n).join(',')}` : ''}`);
  const differ = his.length !== mine.length;
  const expectDiffer = p.expectHis !== p.expectMine;
  gate(p.id, expectDiffer ? 'the two readings DIFFER on this plant' : 'the two readings AGREE on the control',
    `his ${p.expectHis} / stripped ${p.expectMine}`, `his ${his.length} / stripped ${mine.length}`,
    his.length === p.expectHis && mine.length === p.expectMine && differ === expectDiffer);
  if (p.expectMech) {
    const hk = new Set(his.map((h) => h.n)); const mk = new Set(mine.map((h) => h.n));
    const onlyHis = his.filter((h) => !mk.has(h.n)); const onlyMine = mine.filter((h) => !hk.has(h.n));
    const diffSite = onlyHis[0] ?? onlyMine[0];
    const dir = onlyHis.length ? 'his-only' : 'mine-only';
    const got = diffSite ? classify(p.src.split('\n')[diffSite.n - 1], dir) : '(no differing site to classify)';
    if (diffSite) mechSeen.add(got);
    gate(`${p.id} cls`, 'DRIVE1 §3 classifier labels the differing site', p.expectMech, got, got === p.expectMech);
  }
}

rule('§2  P1d/P1f — the classifier has inputs now, and the comparison is LIVE');
line(`  distinct mechanisms exercised : ${mechSeen.size}  {${[...mechSeen].sort().join(', ')}}`);
gate('P1d', 'all three mechanisms exercised and correctly labelled', '3 {M1,M2,M3}', `${mechSeen.size} {${[...mechSeen].sort().join(',')}}`, mechSeen.size === 3 && ['M1', 'M2', 'M3'].every((m) => mechSeen.has(m)));
const live = landed >= gates - 0; // recomputed below in the summary; placeholder avoided deliberately
line();
line(`  P1f — the consequence, stated in ADDENDUM §1 before this ran:`);
line(`    If every plant separated the readings, DRIVE1's corpus-wide 0 is a MEASURED ABSENCE:`);
line(`    the comparison can differ, it is fed by a reader that blanks comments, and the corpus`);
line(`    simply contains no instance of any of the three mechanisms on these four keys.`);
line(`    If any plant did NOT separate them, DRIVE1's A2-A5 are VACUOUS and withdrawn.`);

rule('SUMMARY');
line(`  gates ${gates} · LANDED ${landed} · MISS ${gates - landed}`);
for (const m of misses) line(`    MISS  ${m}`);
line();
line(`  P1f VERDICT: DRIVE1's "0 sites differ" is ${gates - landed === 0 ? 'a MEASUREMENT' : 'NOT YET a measurement'}.`);
void live;
