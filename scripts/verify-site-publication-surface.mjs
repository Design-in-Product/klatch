#!/usr/bin/env node
// Every top-level repository entry must be on a list that says whether it is published.
//
// WHY THIS EXISTS. Until 2026-12-11 klatch.ing was built by Jekyll from the repository *root*,
// which means the default for a new top-level file or directory was *published*, and the only
// thing standing between a new directory and the public web was whether someone had added it to
// `_config.yml`'s `exclude:` list. A directory of imported working material was served for
// months for exactly that reason, while its sibling directories, which happened to be on the
// list, never were. The difference was one line that nobody had written.
// See `docs/site-publication-is-allow-by-default-2026-12-11.md`.
//
// `.github/workflows/pages.yml` (2026-12-11) fixes the default by publishing an explicit `SITE`
// allow-list instead. This check is the belt to that workflow's braces: it fails when a top-level
// entry appears on NEITHER list, so the class is caught even if the Pages source is ever flipped
// back to branch/root, and it is caught in a diff rather than on the live site.
//
// WHAT IT DOES NOT DO. It reads the repository, not the web. It cannot tell you what klatch.ing
// is serving right now; it tells you whether a human has made a decision about each entry.
//
// Usage:
//   node scripts/verify-site-publication-surface.mjs            # drive against this repo
//   node scripts/verify-site-publication-surface.mjs --selftest  # known positives / refusals
//   node scripts/verify-site-publication-surface.mjs --json      # machine-readable classification
//
// Exits 1 on UNCLASSIFIED, MISSING or CONFLICT. Always prints one summary line.

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const REPO = process.env.SITE_SURFACE_REPO ?? join(import.meta.dirname, '..');

// The seven entries xian decided on 2026-12-11 stop being published at step 3 of the pages
// rollout, and which the root-Jekyll regime is still serving until he flips Pages' source.
// They are listed so that the check is green on the *known* incidentals and red on a new one.
// Source: `docs/operations/duty-cycle/daedalus-tasks.md`, Blocked-on-xian, 2026-12-11.
export const DECIDED_INCIDENTALS = [
  'CHANGELOG.md',
  'DECISIONS.md',
  'PLAN.md',
  'CLAUDE.md',
  'LICENSE.md',
  'data-model-thoughts.csv',
  'tsconfig.base.json',
];

// Jekyll does not copy entries whose names begin with `.` or `_` (the latter are its own
// namespace: `_config.yml`, `_layouts/`). EVIDENCE, and its limit: `/.gitignore` and
// `/_config.yml` were both measured 404 on 2026-12-11
// (`docs/site-publication-is-allow-by-default-2026-12-11.md`), so two of this class's four current
// members are measured; `.github` and `_layouts` are not, and no URL could be fetched by the fire
// that wrote this check. Entries in this class are reported and do not fail, which is a weaker
// footing than the rest of the classification and is said rather than hidden.
const isJekyllImplicit = (name) => name.startsWith('.') || name.startsWith('_');

/** Top-level tracked entries, as GitHub Pages would see them (a checkout holds tracked files). */
export function topLevelEntries(repo = REPO) {
  return execFileSync('git', ['-C', repo, 'ls-tree', '--name-only', 'HEAD'], { encoding: 'utf8' })
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
    .sort();
}

/** The `SITE="a b c"` allow-list out of the Pages workflow. Throws if the line is gone. */
export function parseSiteList(text) {
  const m = text.match(/^\s*SITE="([^"]*)"/m);
  if (!m) throw new Error('no SITE="..." line in the pages workflow — the allow-list moved or was renamed');
  return m[1].split(/\s+/).filter(Boolean);
}

/** The `exclude:` block out of `_config.yml`. Line-based on purpose: no YAML dependency. */
export function parseExcludeList(text) {
  const lines = text.split('\n');
  const start = lines.findIndex((l) => /^exclude:\s*$/.test(l));
  if (start === -1) return [];
  const out = [];
  for (const line of lines.slice(start + 1)) {
    if (/^\s*#/.test(line) || /^\s*$/.test(line)) continue;
    const item = line.match(/^\s+-\s+(.*\S)\s*$/);
    if (!item) break; // first line that is neither a list item nor a comment ends the block
    out.push(item[1].replace(/^["']|["']$/g, ''));
  }
  return out;
}

/** A Jekyll exclude pattern against one top-level entry name. `docs/` matches `docs`. */
export function excludeMatches(pattern, name) {
  const p = pattern.replace(/\/+$/, '');
  if (!p.includes('*') && !p.includes('?')) return p === name;
  const rx = new RegExp(
    '^' + p.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*').replace(/\?/g, '[^/]') + '$',
  );
  return rx.test(name);
}

/**
 * The whole decision, as a pure function, so the self-test grades the classifier and not the repo.
 * Classes: PUBLISHED, EXCLUDED, JEKYLL-IMPLICIT, DECIDED-INCIDENTAL, UNCLASSIFIED;
 * plus MISSING (on SITE, not in the tree) and CONFLICT (on SITE and excluded).
 */
export function classify({ entries, site, exclude, incidentals = DECIDED_INCIDENTALS }) {
  const rows = entries.map((name) => {
    const onSite = site.includes(name);
    const excludedBy = exclude.find((p) => excludeMatches(p, name)) ?? null;
    if (onSite && excludedBy) return { name, cls: 'CONFLICT', why: `on SITE and excluded by "${excludedBy}"` };
    if (onSite) return { name, cls: 'PUBLISHED', why: 'SITE allow-list' };
    if (excludedBy) return { name, cls: 'EXCLUDED', why: `_config.yml exclude "${excludedBy}"` };
    if (incidentals.includes(name)) return { name, cls: 'DECIDED-INCIDENTAL', why: 'xian 2026-12-11: stops at step 3' };
    if (isJekyllImplicit(name)) return { name, cls: 'JEKYLL-IMPLICIT', why: 'dot/underscore — Jekyll default; 2 of 4 measured 404' };
    return { name, cls: 'UNCLASSIFIED', why: 'on no list — a human has decided nothing about it' };
  });
  const missing = site.filter((p) => !entries.includes(p)).map((name) => ({ name, cls: 'MISSING', why: 'on SITE, not in the tree' }));
  const all = [...rows, ...missing];
  const counts = {};
  for (const r of all) counts[r.cls] = (counts[r.cls] ?? 0) + 1;
  const fails = all.filter((r) => r.cls === 'UNCLASSIFIED' || r.cls === 'MISSING' || r.cls === 'CONFLICT');
  return { rows: all, counts, fails, ok: fails.length === 0 };
}

const n = (counts, k) => counts[k] ?? 0;
const summary = (r) =>
  `SITE-SURFACE ${r.ok ? 'OK' : 'RED'} published=${n(r.counts, 'PUBLISHED')} excluded=${n(r.counts, 'EXCLUDED')} ` +
  `implicit=${n(r.counts, 'JEKYLL-IMPLICIT')} incidental=${n(r.counts, 'DECIDED-INCIDENTAL')} ` +
  `unclassified=${n(r.counts, 'UNCLASSIFIED')} missing=${n(r.counts, 'MISSING')} conflict=${n(r.counts, 'CONFLICT')}`;

// ---------------------------------------------------------------- self-test (known positives)

function selftest() {
  const base = {
    entries: ['index.html', 'docs', 'packages', 'vitest.config.ts', '_layouts', 'README.md'],
    site: ['index.html'],
    exclude: ['docs/', 'packages/', '*.ts'],
    incidentals: [],
  };
  const clsOf = (res, name) => res.rows.find((r) => r.name === name)?.cls;
  const cases = [
    // KP1: the defect this check exists for — a new top-level entry on neither list reddens it.
    ['KP1 new entry on neither list is UNCLASSIFIED and RED', () => {
      const r = classify({ ...base, entries: [...base.entries, 'imported-material'] });
      return clsOf(r, 'imported-material') === 'UNCLASSIFIED' && r.ok === false;
    }],
    // KP2: the cure — listing it as published clears that entry. Asserted on the entry's own
    // row and its absence from `fails`, NOT on the whole result's `ok`: `base` deliberately
    // contains an unlisted README.md, so a leg keyed on global green would redden for a reason
    // that has nothing to do with the planted entry, and could not say which.
    ['KP2 same entry on SITE is PUBLISHED and off the failure list', () => {
      const r = classify({ ...base, entries: [...base.entries, 'imported-material'], site: [...base.site, 'imported-material'] });
      return clsOf(r, 'imported-material') === 'PUBLISHED' && r.fails.every((f) => f.name !== 'imported-material');
    }],
    // KP3: the other cure — excluding it also clears it, with a directory-form pattern.
    ['KP3 same entry excluded as "imported-material/" is EXCLUDED and off the failure list', () => {
      const r = classify({ ...base, entries: [...base.entries, 'imported-material'], exclude: [...base.exclude, 'imported-material/'] });
      return clsOf(r, 'imported-material') === 'EXCLUDED' && r.fails.every((f) => f.name !== 'imported-material');
    }],
    // KP10: green is REACHABLE. Without this, every RED assertion above is satisfied by a
    // detector that reddens unconditionally, and the table would be all-green on a dead check.
    ['KP10 a fully-listed tree is green, ok=true, zero fails', () => {
      const r = classify({ entries: ['index.html', 'docs', '_layouts'], site: ['index.html'], exclude: ['docs/'], incidentals: [] });
      return r.ok === true && r.fails.length === 0 && n(r.counts, 'PUBLISHED') === 1 && n(r.counts, 'EXCLUDED') === 1;
    }],
    ['KP4 glob "*.ts" excludes vitest.config.ts', () => clsOf(classify(base), 'vitest.config.ts') === 'EXCLUDED'],
    ['KP5 trailing-slash pattern "docs/" matches the entry "docs"', () => clsOf(classify(base), 'docs') === 'EXCLUDED'],
    ['KP6 a SITE entry absent from the tree is MISSING and RED', () => {
      const r = classify({ ...base, site: ['index.html', 'styles.css'] });
      return r.fails.some((f) => f.name === 'styles.css' && f.cls === 'MISSING') && r.ok === false;
    }],
    ['KP7 an entry both on SITE and excluded is CONFLICT and RED', () => {
      const r = classify({ ...base, site: ['index.html', 'docs'] });
      return clsOf(r, 'docs') === 'CONFLICT' && r.ok === false;
    }],
    ['KP8 dot/underscore entry is JEKYLL-IMPLICIT and does NOT redden', () => {
      const r = classify(base);
      return clsOf(r, '_layouts') === 'JEKYLL-IMPLICIT' && r.fails.every((f) => f.name !== '_layouts');
    }],
    ['KP9 an entry on the incidentals list is DECIDED-INCIDENTAL, not UNCLASSIFIED', () => {
      const r = classify({ ...base, incidentals: ['README.md'] });
      return clsOf(r, 'README.md') === 'DECIDED-INCIDENTAL';
    }],
    // Refusals: the pattern matcher must not over-reach, or everything passes for the wrong reason.
    ['REFUSE1 "*.ts" does not match a .tsx file', () => !excludeMatches('*.ts', 'vitest.config.tsx')],
    ['REFUSE2 "packages/" does not match "packages-extra"', () => !excludeMatches('packages/', 'packages-extra')],
    ['REFUSE3 "docs/" does not match a nested path "docs/x"', () => !excludeMatches('docs/', 'docs/x')],
    ['REFUSE4 README.md is UNCLASSIFIED when it is on no list at all', () => clsOf(classify(base), 'README.md') === 'UNCLASSIFIED'],
    // Parsers, against the literal text they will meet.
    ['PARSE1 SITE list is read off a workflow line', () =>
      JSON.stringify(parseSiteList('  run: |\n    SITE="index.html blog assets"\n')) === '["index.html","blog","assets"]'],
    ['PARSE2 missing SITE line throws rather than returning an empty allow-list', () => {
      try { parseSiteList('no allow-list here'); return false; } catch { return true; }
    }],
    ['PARSE3 exclude block reads quoted globs and stops at the next key', () =>
      JSON.stringify(parseExcludeList('exclude:\n  - docs/\n  # a comment\n  - "*.ts"\nother: 1\n  - not-mine\n')) === '["docs/","*.ts"]'],
  ];
  let bad = 0;
  for (const [name, fn] of cases) {
    let pass = false;
    try { pass = fn() === true; } catch (e) { pass = false; }
    if (!pass) bad++;
    console.log(`${pass ? 'ok  ' : 'FAIL'} ${name}`);
  }
  console.log(`SELFTEST ${bad === 0 ? 'OK' : 'RED'} ${cases.length - bad}/${cases.length} cases`);
  return bad === 0 ? 0 : 1;
}

// ---------------------------------------------------------------- CLI

function main(argv) {
  if (argv.includes('--selftest')) return selftest();
  const site = parseSiteList(readFileSync(join(REPO, '.github/workflows/pages.yml'), 'utf8'));
  const exclude = parseExcludeList(readFileSync(join(REPO, '_config.yml'), 'utf8'));
  const result = classify({ entries: topLevelEntries(REPO), site, exclude });
  if (argv.includes('--json')) {
    console.log(JSON.stringify({ site, exclude, ...result }, null, 2));
  } else {
    for (const r of result.rows) console.log(`${r.cls.padEnd(18)} ${r.name.padEnd(24)} ${r.why}`);
    if (!result.ok) {
      console.log('');
      console.log('Each entry below is published-or-not by accident. Put it on a list, on purpose:');
      console.log('  published  -> the SITE list in .github/workflows/pages.yml');
      console.log('  not published -> _config.yml exclude (and it stays readable on GitHub either way)');
      for (const f of result.fails) console.log(`  ${f.cls}: ${f.name} — ${f.why}`);
    }
  }
  console.log(summary(result));
  return result.ok ? 0 : 1;
}

process.exit(main(process.argv.slice(2)));
