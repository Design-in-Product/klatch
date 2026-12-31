/**
 * A captured fixture must not carry real session prose into the repo.
 *
 * `scripts/refresh-import-fixtures.mjs --emit` redacts `message` specially but falls
 * through to `out[k] = v` for every other top-level field, so a free-text field on any
 * other event type (an `aiTitle`, a `customTitle`, a queue-operation's `content`, a
 * `lastPrompt`) is copied into the fixture unredacted. `real-shapes-2.1.241.jsonl` carried
 * 63 such leaks across four field names before a by-hand fix — none of them
 * `message`, none of them predictable from a field-name allowlist, because new event types
 * keep adding new free-text fields (see fixtures/PROVENANCE.md on that same churn). The
 * check below is a property test, not a name list: an unredacted string is the violation,
 * wherever it's sitting.
 *
 * Three gaps closed after the first version shipped (Janus, 2026-12-30): it only looked at
 * top-level fields (a leak one object or array deep passed); it trusted `redact()` on
 * `message` rather than checking it (a failure in that one step would have caught nothing);
 * and it only caught leaks that happen to contain whitespace, which an email, a home path or
 * a token need not.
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
const EMAIL = /[\w.+-]+@[\w-]+\.[A-Za-z]{2,}/;
const HOME_PATH = /\/(Users|home)\/[^/\s"]+/;

/** A string that still carries something private: prose, an email, or a home-directory path. */
function isUnredacted(v: string): boolean {
  if (SAFE_LITERALS.has(v)) return false;
  if (REDACTION_MARKER.test(v)) return false;
  return /\s/.test(v) || EMAIL.test(v) || HOME_PATH.test(v);
}

/** Walk a value at any depth — object, array, or leaf — collecting every unredacted string. */
function unredactedLeaks(value: unknown, atPath: string): string[] {
  if (typeof value === 'string') return isUnredacted(value) ? [atPath] : [];
  if (Array.isArray(value)) {
    return value.flatMap((v, i) => unredactedLeaks(v, `${atPath}[${i}]`));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => unredactedLeaks(v, atPath ? `${atPath}.${k}` : k));
  }
  return [];
}

/**
 * `message` is redacted by a dedicated path in `redact()`, not the generic field sweep, so
 * it needs its own check rather than being skipped on trust — the whole point of this test is
 * that "the redaction step should have handled it" is exactly the assumption that failed once.
 */
function unredactedFields(event: Record<string, unknown>): string[] {
  const hits: string[] = [];
  for (const [k, v] of Object.entries(event)) {
    if (k === 'message') continue;
    hits.push(...unredactedLeaks(v, k));
  }
  hits.push(...unredactedLeaks(event.message, 'message'));
  return hits;
}

function readJsonlObjects(file: string): Record<string, unknown>[] {
  return fs.readFileSync(file, 'utf-8')
    .split('\n').filter(l => l.trim())
    .flatMap(l => { try { return [JSON.parse(l)]; } catch { return []; } });
}

describe('captured fixtures carry no unredacted prose, at any depth', () => {
  const capturedFixtures = Object.entries(provenance.fixtures)
    .filter(([, meta]) => meta.origin.startsWith('captured'))
    .map(([name]) => name);

  it('has at least one captured fixture to check', () => {
    // If this goes to zero, the check below passes vacuously on nothing — that's a finding,
    // not a clean bill of health, so it's asserted rather than left implicit.
    expect(capturedFixtures.length).toBeGreaterThan(0);
  });

  for (const name of capturedFixtures) {
    it(`${name}: every string field, at any depth, is redacted or private-free`, () => {
      const events = readJsonlObjects(path.join(FIXTURES, name));
      const leaks = events
        .map((e, i) => ({ line: i + 1, fields: unredactedFields(e) }))
        .filter(l => l.fields.length > 0);
      expect(
        leaks,
        `${leaks.length} line(s) carry unredacted prose: ` +
        leaks.map(l => `line ${l.line} (${l.fields.join(', ')})`).join('; '),
      ).toEqual([]);
    });
  }

  // Known positive: a fabricated event, not a real session record, carrying the same shape
  // of defect the by-hand fix closed (a free-text field outside `message`). This is what
  // keeps the test above from passing because nobody ever wrote a failing case.
  it('flags a fabricated event with an unredacted top-level field (known positive)', () => {
    const fabricated = {
      type: 'custom-title',
      sessionId: '00000000-0000-4000-8000-000000000099',
      timestamp: '2026-01-01T00:00:00.000Z',
      customTitle: 'Fabricated prose standing in for a real title, never a real record',
    };
    expect(unredactedFields(fabricated)).toEqual(['customTitle']);
  });

  // Known negative: the same shape, correctly redacted, must not trip the check.
  it('does not flag the same field once redacted (known negative)', () => {
    const redacted = {
      type: 'custom-title',
      sessionId: '00000000-0000-4000-8000-000000000099',
      timestamp: '2026-01-01T00:00:00.000Z',
      customTitle: '[redacted 42 chars]',
    };
    expect(unredactedFields(redacted)).toEqual([]);
  });

  // Control: a safe literal with whitespace (none exist today, but the allowlist shape
  // should not accidentally trip on one if a future field uses it).
  it('does not flag a declared safe literal even though it has no whitespace to begin with', () => {
    expect(unredactedFields({ cwd: '/redacted/project' })).toEqual([]);
  });

  // Gap 1 (Janus): a leak one object, or one array, deep — the original check only read
  // top-level fields, so either of these would have passed it silently.
  it('flags prose nested inside an object field (known positive, gap 1a)', () => {
    const fabricated = { type: 'custom-title', detail: { customTitle: 'Fabricated nested prose' } };
    expect(unredactedFields(fabricated)).toEqual(['detail.customTitle']);
  });

  it('flags prose nested inside an array field (known positive, gap 1b)', () => {
    const fabricated = { type: 'custom-title', items: ['fine', 'Fabricated prose in a list'] };
    expect(unredactedFields(fabricated)).toEqual(['items[1]']);
  });

  // Gap 2 (Janus): `message` was skipped entirely, trusting `redact()`'s own `message`
  // branch to have done its job. If that branch regressed — e.g. stopped redacting a
  // `text` block — nothing caught it, because the sweep never looked inside `message`.
  it('flags unredacted text sitting inside message.content (known positive, gap 2)', () => {
    const fabricated = {
      type: 'assistant',
      message: {
        role: 'assistant',
        content: [{ type: 'text', text: 'Fabricated assistant prose that should have been redacted' }],
      },
    };
    expect(unredactedFields(fabricated)).toEqual(['message.content[0].text']);
  });

  it('does not flag message.content once its blocks are redacted (known negative, gap 2)', () => {
    const redacted = {
      type: 'assistant',
      message: {
        role: 'assistant',
        content: [{ type: 'text', text: '[redacted 58 chars]' }],
      },
    };
    expect(unredactedFields(redacted)).toEqual([]);
  });

  // Gap 3 (Janus): a private string with no whitespace — an email address or a home-directory
  // path — passed the old check because it only tested for whitespace.
  it('flags an email address with no whitespace (known positive, gap 3a)', () => {
    expect(unredactedFields({ aiTitle: 'xian@designinproduct.com' })).toEqual(['aiTitle']);
  });

  it('flags a home-directory path with no whitespace (known positive, gap 3b)', () => {
    expect(unredactedFields({ cwd: '/Users/xian/Development/klatch' })).toEqual(['cwd']);
  });

  it('does not flag the redacted cwd literal, which is itself a /Users-shaped safe literal (known negative, gap 3)', () => {
    expect(unredactedFields({ cwd: '/redacted/project' })).toEqual([]);
  });
});
