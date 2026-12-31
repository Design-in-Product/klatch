/**
 * A captured fixture must not carry real session prose into the repo.
 *
 * `scripts/refresh-import-fixtures.mjs --emit` redacts `message` specially but falls
 * through to `out[k] = v` for every other top-level field, so a free-text field on any
 * other event type (an `aiTitle`, a `customTitle`, a queue-operation's `content`, a
 * `lastPrompt`) is copied into the fixture unredacted. `real-shapes-2.1.241.jsonl` carried
 * 63 such leaks across four field names before a by-hand fix (3920369b) — none of them
 * `message`, none of them predictable from a field-name allowlist, because new event types
 * keep adding new free-text fields (see fixtures/PROVENANCE.md on that same churn). The
 * check below is a property test, not a name list: a top-level string with whitespace that
 * isn't a redaction marker is the violation, whatever field it's sitting in.
 *
 * Scope: only fixtures/provenance.json entries whose `origin` is a real capture (prefixed
 * "captured") carry this risk — a hand-written or synthetic-text fixture has no real
 * session data to leak. R-2026-12-30-d is the ruling this check exists under (CLAUDE.md,
 * "Reading Other Agents' Sessions"): raw record text never reaches this repo.
 */
import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FIXTURES = path.join(__dirname, 'fixtures');

interface Provenance {
  fixtures: Record<string, { origin: string }>;
}

const provenance: Provenance = JSON.parse(
  fs.readFileSync(path.join(FIXTURES, 'provenance.json'), 'utf-8'),
);

const REDACTION_MARKER = /^\[redacted \d+ chars\]$/;
const SAFE_LITERALS = new Set(['redacted', '/redacted/project']);

/** A top-level string field that still carries prose: whitespace, and not a redaction marker. */
function unredactedTopLevelFields(event: Record<string, unknown>): string[] {
  const hits: string[] = [];
  for (const [k, v] of Object.entries(event)) {
    if (k === 'message') continue; // redact() handles message's own content separately.
    if (typeof v !== 'string') continue;
    if (SAFE_LITERALS.has(v)) continue;
    if (REDACTION_MARKER.test(v)) continue;
    if (/\s/.test(v)) hits.push(k);
  }
  return hits;
}

function readJsonlObjects(file: string): Record<string, unknown>[] {
  return fs.readFileSync(file, 'utf-8')
    .split('\n').filter(l => l.trim())
    .flatMap(l => { try { return [JSON.parse(l)]; } catch { return []; } });
}

describe('captured fixtures carry no unredacted top-level prose', () => {
  const capturedFixtures = Object.entries(provenance.fixtures)
    .filter(([, meta]) => meta.origin.startsWith('captured'))
    .map(([name]) => name);

  it('has at least one captured fixture to check', () => {
    // If this goes to zero, the check below passes vacuously on nothing — that's a finding,
    // not a clean bill of health, so it's asserted rather than left implicit.
    expect(capturedFixtures.length).toBeGreaterThan(0);
  });

  for (const name of capturedFixtures) {
    it(`${name}: every top-level string field is redacted or free of whitespace`, () => {
      const events = readJsonlObjects(path.join(FIXTURES, name));
      const leaks = events
        .map((e, i) => ({ line: i + 1, fields: unredactedTopLevelFields(e) }))
        .filter(l => l.fields.length > 0);
      expect(
        leaks,
        `${leaks.length} line(s) carry unredacted prose in a top-level field: ` +
        leaks.map(l => `line ${l.line} (${l.fields.join(', ')})`).join('; '),
      ).toEqual([]);
    });
  }

  // Known positive: a fabricated event, not a real session record, carrying the same shape
  // of defect the 3920369b fix closed (a free-text field outside `message`). This is what
  // keeps the test above from passing because nobody ever wrote a failing case.
  it('flags a fabricated event with an unredacted top-level field (known positive)', () => {
    const fabricated = {
      type: 'custom-title',
      sessionId: '00000000-0000-4000-8000-000000000099',
      timestamp: '2026-01-01T00:00:00.000Z',
      customTitle: 'Fabricated prose standing in for a real title, never a real record',
    };
    expect(unredactedTopLevelFields(fabricated)).toEqual(['customTitle']);
  });

  // Known negative: the same shape, correctly redacted, must not trip the check.
  it('does not flag the same field once redacted (known negative)', () => {
    const redacted = {
      type: 'custom-title',
      sessionId: '00000000-0000-4000-8000-000000000099',
      timestamp: '2026-01-01T00:00:00.000Z',
      customTitle: '[redacted 42 chars]',
    };
    expect(unredactedTopLevelFields(redacted)).toEqual([]);
  });

  // Control: a safe literal with whitespace (none exist today, but the allowlist shape
  // should not accidentally trip on one if a future field uses it).
  it('does not flag a declared safe literal even though it has no whitespace to begin with', () => {
    expect(unredactedTopLevelFields({ cwd: '/redacted/project' })).toEqual([]);
  });
});
