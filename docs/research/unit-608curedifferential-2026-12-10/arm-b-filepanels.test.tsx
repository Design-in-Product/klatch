/**
 * unit-608 Part B — positive reads on the CURED strings of the two file panels, plus the
 * cancellation-guard leg (B7) and the source count (B8).
 *
 * PREREG: docs/research/unit-608curedifferential-2026-12-10/PREREG.md (committed alone, 19:50:59 PST,
 * `2b02149d`). This file is committed at its unit path BEFORE it runs. The client vitest config is
 * `include: ['src/**' + '/*.test.{ts,tsx}']` rooted at `packages/client`, so a file under docs/
 * cannot be collected; the run uses a byte-identical copy at the SAME directory depth
 * (`packages/client/src/__tests__/`), `cmp`-verified, deleted in the same fire.
 *
 * Subject: the cure `4a063a80` (Iris, 2026-12-10 19:25:58 -0800) —
 *   ProjectSettings.tsx   projectFilesStatus: 'loading' | 'loaded' | 'failed'
 *   ChannelSettings.tsx   channelFilesStatus: same
 *
 * WHY POSITIVE READS AND NOT JUST THE DIFFERENTIAL (PREREG §2): unit-606's frozen `P7a` is a
 * two-conjunct row whose post-cure value is expected `header=false·explicit=false`, and that row is
 * equally consistent with "the cure landed" and "the subtree never rendered". So the cure's own
 * literal strings are read here, present-or-absent, over the same panels.
 *
 * Carried from unit-604/606, deliberately: no arm THROWS on a refuted prediction. Every read is
 * wrapped and recorded; the ONLY assertions that fail the run are the two halves of the KP (B6),
 * because PREREG §4.1 voids B1-B4 if the driver cannot see the happy path.
 *
 * The mock-path spelling ('../api/client.js') and the fixtures are carried verbatim from unit-606's
 * driver so that the two instruments differ ONLY in what they read, not in how the panels are
 * mounted.
 */
import { describe, it, expect, vi, beforeEach, afterAll } from 'vitest';
import { render, screen, waitFor, cleanup } from '@testing-library/react';
import fs from 'node:fs';
import path from 'node:path';
import type { Channel, FileWithRef } from '@klatch/shared';
import { ProjectSettings } from '../components/ProjectSettings';
import { ChannelSettings } from '../components/ChannelSettings';

vi.mock('../api/client.js', () => ({
  fetchProject: vi.fn(),
  updateProjectApi: vi.fn(),
  fetchProjectFiles: vi.fn(),
  uploadProjectFile: vi.fn(),
  removeProjectFile: vi.fn(),
  fetchContextFile: vi.fn(),
  fetchProjects: vi.fn(),
  fetchChannelFiles: vi.fn(),
  unpinFileFromChannel: vi.fn(),
  promoteFile: vi.fn(),
}));

import {
  fetchProject,
  fetchProjectFiles,
  fetchProjects,
  fetchChannelFiles,
} from '../api/client.js';

// ── recording ────────────────────────────────────────────────

const VERDICTS: Array<{ id: string; arm: string; expect: string; observed: string; verdict: string; note: string }> = [];
function record(id: string, arm: string, expected: string, observed: string, note = '') {
  VERDICTS.push({
    id,
    arm,
    expect: expected,
    observed,
    verdict: observed === expected ? 'LANDED' : observed === 'READ-FAILED' ? 'READ-FAILED' : 'REFUTED',
    note,
  });
}

/**
 * Identical literal to unit-606's FAILURE_RE, carried so B2's "loading must not read as failure"
 * leg is keyed on the SAME notion of a notice the frozen driver uses. Checked at the bytes this
 * session (PREREG §6.4): the cure's apostrophes are ASCII, so `could ?n[o']t` matches `Couldn't`.
 */
const FAILURE_RE = /fail|error|could ?n[o']t|unable|retry|unavailable|problem/i;

/** Resolve a path under packages/client regardless of which depth the runner is rooted at. */
function clientPath(rel: string): string {
  const candidates = [
    path.resolve(process.cwd(), rel),
    path.resolve(process.cwd(), 'packages/client', rel),
  ];
  return candidates.find((p) => fs.existsSync(p)) ?? candidates[0];
}

// ── fixtures (carried from unit-606's driver) ────────────────

const PROJECT = {
  id: 'proj-1',
  name: 'Klatch',
  instructions: 'be careful',
  memory: '',
  source: 'native',
  sourceMetadata: '',
  createdAt: '2026-03-01T00:00:00Z',
};

function file(n: number, scope: 'project' | 'channel', scopeId: string): FileWithRef {
  return {
    id: `f${n}`,
    name: `spec-${n}.md`,
    mimeType: 'text/markdown',
    sizeBytes: 512,
    storageKey: `key-${n}`,
    createdAt: '2026-03-01T00:00:00Z',
    refId: `r${n}`,
    scope,
    scopeId,
    refType: 'pinned',
    addedAt: '2026-03-01T00:00:00Z',
  } as FileWithRef;
}

function channel(id: string, name: string): Channel {
  return {
    id,
    name,
    type: 'klatch',
    systemPrompt: '',
    model: 'claude-opus-4-6',
    mode: 'panel',
    createdAt: '2026-03-01T00:00:00Z',
  } as Channel;
}

const CHANNEL = channel('ch-1', 'standup');

function channelPropsFor(ch: Channel) {
  return {
    channel: ch,
    channelEntities: [],
    allEntities: [],
    onSave: vi.fn(),
    onAssignEntity: vi.fn(),
    onRemoveEntity: vi.fn(),
    onDeleteChannel: vi.fn(),
    onClose: vi.fn(),
  };
}

const NEVER = () => new Promise(() => {});

beforeEach(() => {
  cleanup();
  vi.mocked(fetchProject).mockReset();
  vi.mocked(fetchProjectFiles).mockReset();
  vi.mocked(fetchProjects).mockReset();
  vi.mocked(fetchChannelFiles).mockReset();
  vi.mocked(fetchProjects).mockResolvedValue([]);
  globalThis.fetch = vi.fn().mockResolvedValue({ ok: false, json: async () => ({}) }) as any;
});

function panelText(): string {
  return document.body.textContent ?? '';
}

async function settle(ms = 30) {
  await new Promise((r) => setTimeout(r, ms));
}

// ── B6: the KP, driven FIRST so a void is known before the failure arms publish ──

describe('unit-608 B6 — KP: the cure did not break the path that already worked', () => {
  it('ProjectSettings RESOLVE with 2 files still states the count and the AI-context claim', async () => {
    vi.mocked(fetchProject).mockResolvedValue(PROJECT as any);
    vi.mocked(fetchProjectFiles).mockResolvedValue([file(1, 'project', 'proj-1'), file(2, 'project', 'proj-1')]);
    render(<ProjectSettings projectId="proj-1" onClose={vi.fn()} onUpdated={vi.fn()} />);
    await waitFor(() => expect(screen.getByText(/Knowledge base/)).toBeInTheDocument());
    await settle();
    const t = panelText();
    const observed =
      (/\(2 files/.test(t) ? 'count-2' : 'count-other') +
      '+' +
      (t.includes('included in AI context') ? 'claim' : 'no-claim') +
      '+' +
      (t.includes('spec-1.md') && t.includes('spec-2.md') ? 'both-names' : 'names-missing');
    record('B6a', 'KP-PS', 'count-2+claim+both-names', observed, 'if this reddens, PREREG 4.1 VOIDS B1-B4');
    expect(observed).toBe('count-2+claim+both-names');
  });

  it('ChannelSettings RESOLVE with 2 files still states the count and the :288 sentence', async () => {
    vi.mocked(fetchChannelFiles).mockResolvedValue([file(1, 'channel', 'ch-1'), file(2, 'channel', 'ch-1')]);
    render(<ChannelSettings {...channelPropsFor(CHANNEL)} />);
    await waitFor(() => expect(screen.getByText(/Pinned files/)).toBeInTheDocument());
    await settle();
    const t = panelText();
    const observed =
      (/\(2\)/.test(t) ? 'count-2' : 'count-other') +
      '+' +
      (t.includes('available to all agents in this conversation') ? 'sentence' : 'no-sentence') +
      '+' +
      (t.includes('spec-1.md') && t.includes('spec-2.md') ? 'both-names' : 'names-missing');
    record('B6b', 'KP-CS', 'count-2+sentence+both-names', observed, 'if this reddens, PREREG 4.1 VOIDS B1-B4');
    expect(observed).toBe('count-2+sentence+both-names');
  });
});

// ── B1-B4: the cure's own strings, present and absent ──

describe('unit-608 Part B — the cured failure and loading states', () => {
  it('B1 — ProjectSettings, files REJECT', async () => {
    vi.mocked(fetchProject).mockResolvedValue(PROJECT as any);
    vi.mocked(fetchProjectFiles).mockRejectedValue(new Error('Failed to fetch project files: 500'));
    render(<ProjectSettings projectId="proj-1" onClose={vi.fn()} onUpdated={vi.fn()} />);
    await waitFor(() => expect(vi.mocked(fetchProjectFiles)).toHaveBeenCalled());
    await settle();
    try {
      const t = panelText();
      const label = t.includes("(couldn't load file list)");
      const para = t.includes("Couldn't load the knowledge base");
      const claimGone = !t.includes('included in AI context');
      record('B1', 'PS-REJECT', 'label+para+claim-gone',
        `label=${label}·para=${para}·claim-gone=${claimGone}`.replace(
          'label=true·para=true·claim-gone=true', 'label+para+claim-gone'),
        'three conjuncts spelled out so one red can be attributed; the collapse to the expected token happens only when all three hold');
    } catch { record('B1', 'PS-REJECT', 'label+para+claim-gone', 'READ-FAILED'); }
  });

  it('B2 — ProjectSettings, files PENDING (never settle)', async () => {
    vi.mocked(fetchProject).mockResolvedValue(PROJECT as any);
    vi.mocked(fetchProjectFiles).mockImplementation(NEVER as any);
    render(<ProjectSettings projectId="proj-1" onClose={vi.fn()} onUpdated={vi.fn()} />);
    await waitFor(() => expect(screen.getByText(/Knowledge base/)).toBeInTheDocument());
    await settle();
    try {
      const t = panelText();
      const loading = t.includes('(loading…)');
      const claimGone = !t.includes('included in AI context');
      const noFailure = !FAILURE_RE.test(t);
      record('B2', 'PS-PENDING', 'loading+claim-gone+no-failure',
        `loading=${loading}·claim-gone=${claimGone}·no-failure=${noFailure}`.replace(
          'loading=true·claim-gone=true·no-failure=true', 'loading+claim-gone+no-failure'),
        'the in-flight window unit-606 P6 found asserting zero files; a loading state that reads as a FAILURE would be a different defect, so that conjunct is registered too');
    } catch { record('B2', 'PS-PENDING', 'loading+claim-gone+no-failure', 'READ-FAILED'); }
  });

  it('B3 — ChannelSettings, files REJECT', async () => {
    vi.mocked(fetchChannelFiles).mockRejectedValue(new Error('Failed to fetch channel files: 500'));
    render(<ChannelSettings {...channelPropsFor(CHANNEL)} />);
    await waitFor(() => expect(vi.mocked(fetchChannelFiles)).toHaveBeenCalled());
    await settle();
    try {
      const t = panelText();
      const label = t.includes("(couldn't load)");
      const para = t.includes("Couldn't load pinned files");
      const falseClaimGone = !t.includes('No files pinned to this channel.');
      record('B3', 'CS-REJECT', 'label+para+false-claim-gone',
        `label=${label}·para=${para}·false-claim-gone=${falseClaimGone}`.replace(
          'label=true·para=true·false-claim-gone=true', 'label+para+false-claim-gone'),
        'the positive false assertion this seat’s own R39 routing put there is what had to go; unit-606 P7a is the frozen leg this answers');
    } catch { record('B3', 'CS-REJECT', 'label+para+false-claim-gone', 'READ-FAILED'); }
  });

  it('B4 — ChannelSettings, files PENDING (never settle)', async () => {
    vi.mocked(fetchChannelFiles).mockImplementation(NEVER as any);
    render(<ChannelSettings {...channelPropsFor(CHANNEL)} />);
    await waitFor(() => expect(screen.getByText(/Pinned files/)).toBeInTheDocument());
    await settle();
    try {
      const t = panelText();
      const loading = t.includes('Loading pinned files…');
      const falseClaimGone = !t.includes('No files pinned to this channel.');
      record('B4', 'CS-PENDING', 'loading+false-claim-gone',
        `loading=${loading}·false-claim-gone=${falseClaimGone}`.replace(
          'loading=true·false-claim-gone=true', 'loading+false-claim-gone'),
        'unit-606 P9 is the frozen leg this answers');
    } catch { record('B4', 'CS-PENDING', 'loading+false-claim-gone', 'READ-FAILED'); }
  });
});

// ── B7: the search leg — no cancellation guard on either files effect ──

describe('unit-608 B7 — a superseded fetch can overwrite the current one', () => {
  it('B7 — channel A rejects LATE, after channel B has already loaded', async () => {
    let rejectA: (e: Error) => void = () => {};
    const aPromise = new Promise<FileWithRef[]>((_res, rej) => { rejectA = rej; });
    aPromise.catch(() => {}); // keep the deferred rejection from surfacing as unhandled before it is used

    vi.mocked(fetchChannelFiles).mockImplementation(((id: string) =>
      id === 'ch-A' ? aPromise : Promise.resolve([file(1, 'channel', 'ch-B'), file(2, 'channel', 'ch-B')])) as any);

    const { rerender } = render(<ChannelSettings {...channelPropsFor(channel('ch-A', 'first'))} />);
    await waitFor(() => expect(vi.mocked(fetchChannelFiles)).toHaveBeenCalledWith('ch-A'));
    await settle();

    // Switch to channel B, whose fetch resolves with two files.
    rerender(<ChannelSettings {...channelPropsFor(channel('ch-B', 'second'))} />);
    await waitFor(() => expect(vi.mocked(fetchChannelFiles)).toHaveBeenCalledWith('ch-B'));
    await settle();

    const beforeLate = panelText();
    const bLoaded = /\(2\)/.test(beforeLate) && beforeLate.includes('spec-1.md');
    record('B7a', 'RACE', 'b-loaded', bLoaded ? 'b-loaded' : `b-loaded=false`,
      'precondition: B must actually be in the loaded state before the late rejection, or B7b grades nothing');

    // Now the superseded channel A's fetch fails.
    rejectA(new Error('Failed to fetch channel files: 500'));
    await settle();

    try {
      const t = panelText();
      const failedShown = t.includes("(couldn't load)") || t.includes("Couldn't load pinned files");
      record('B7b', 'RACE', 'stale-overwrites', failedShown ? 'stale-overwrites' : 'current-state-held',
        'ImportDialog.tsx:1446/1465 guards its own effect with a `cancelled` flag and a cleanup return; neither files effect does, so a superseded promise still writes status');
    } catch { record('B7b', 'RACE', 'stale-overwrites', 'READ-FAILED'); }
  });
});

// ── B8: the source leg ──

describe('unit-608 B8 — count the cancellation guards, off the source', () => {
  it('B8 — 1 of the 3 cured effects carries a cancellation guard', () => {
    try {
      const picker = fs.readFileSync(clientPath('src/components/ImportDialog.tsx'), 'utf8');
      const ps = fs.readFileSync(clientPath('src/components/ProjectSettings.tsx'), 'utf8');
      const cs = fs.readFileSync(clientPath('src/components/ChannelSettings.tsx'), 'utf8');

      // Keyed on the effect that OWNS each cured fetch, not on the file: both panels contain other
      // effects, and a file-wide `cancelled` match would credit a guard that is somewhere else.
      const effectOf = (src: string, fetchName: string) => {
        const i = src.indexOf(fetchName + '(');
        if (i < 0) return '';
        const start = src.lastIndexOf('useEffect(', i);
        const end = src.indexOf('}, [', i);
        return start < 0 || end < 0 ? '' : src.slice(start, end);
      };
      const guarded = (s: string) => s !== '' && /cancelled/.test(s);

      const p = guarded(effectOf(picker, 'fetchChannelEntities'));
      const a = guarded(effectOf(ps, 'fetchProjectFiles'));
      const b = guarded(effectOf(cs, 'fetchChannelFiles'));
      const n = [p, a, b].filter(Boolean).length;
      record('B8', 'source', 'picker-only-1of3', `n=${n}·picker=${p}·ps=${a}·cs=${b}`.replace(
        'n=1·picker=true·ps=false·cs=false', 'picker-only-1of3'),
        'read off the three cured files this run; the spans are the effects that own each cured fetch, so a guard elsewhere in the same file does not count');
    } catch (e) { record('B8', 'source', 'picker-only-1of3', 'READ-FAILED', String(e)); }
  });
});

afterAll(() => {
  const rows = VERDICTS.map((v) => `  ${v.id.padEnd(5)} ${v.arm.padEnd(11)} expect=${v.expect.padEnd(32)} observed=${v.observed.padEnd(44)} ${v.verdict}${v.note ? `\n         note: ${v.note}` : ''}`);
  const landed = VERDICTS.filter((v) => v.verdict === 'LANDED').length;
  const refuted = VERDICTS.filter((v) => v.verdict === 'REFUTED').length;
  const failed = VERDICTS.filter((v) => v.verdict === 'READ-FAILED').length;
  console.log(
    `\n=== unit-608 PART B (file panels) VERDICTS ===\n${rows.join('\n')}\n` +
      `SUMMARY: ${VERDICTS.length} recorded · ${landed} LANDED · ${refuted} REFUTED · ${failed} READ-FAILED\n`
  );
});
