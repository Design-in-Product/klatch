/**
 * unit-606 — arms: the two file panels Daedalus routed in his 12-10 §2, under RESOLVE / REJECT /
 * PENDING fetch states, read at the rendered DOM.
 *
 * PREREG: docs/research/unit-606filepanelsempty-2026-12-10/PREREG.md (committed alone, 14:50:02 PST).
 * This file is committed at its unit path BEFORE it runs. Because the client vitest config is
 * `include: ['src/**' + '/*.test.{ts,tsx}']` rooted at `packages/client`, a file under docs/ cannot
 * be collected, so the run uses a byte-identical copy at the SAME directory depth
 * (`packages/client/src/__tests__/`) and deletes it in the same fire. Same depth is the point:
 * every relative import below resolves identically from either location.
 *
 * Subjects, quoted in PREREG §2:
 *   packages/client/src/components/ProjectSettings.tsx:25  (.catch) and :213-215 (the label)
 *   packages/client/src/components/ChannelSettings.tsx:97  (.catch) and :228-234 (the label)
 *
 * DESIGN NOTE, deliberate and carried from unit-604: no arm THROWS on a refuted prediction. Every
 * read is wrapped and recorded into VERDICTS, printed in afterAll. A prediction that crashes the
 * runner is a prediction that never got recorded, and a `catch` that merely continues drops the
 * case from the matrix. The ONLY assertions that fail the run are the two KPs (P1, P2): if the
 * driver cannot see the panels render their TRUE state, PREREG §5.1 voids the unit rather than
 * publishing P3-P9.
 *
 * The failure regex is identical in P4 and P7 and is defined ONCE below, so the two arms cannot
 * drift apart in what they call "a notice".
 */
import { describe, it, expect, vi, beforeEach, afterAll } from 'vitest';
import { render, screen, waitFor, cleanup } from '@testing-library/react';
import fs from 'node:fs';
import path from 'node:path';
import type { Channel, FileWithRef } from '@klatch/shared';
import { ProjectSettings } from '../components/ProjectSettings';
import { ChannelSettings } from '../components/ChannelSettings';

vi.mock('../api/client.js', () => ({
  // ProjectSettings' surface
  fetchProject: vi.fn(),
  updateProjectApi: vi.fn(),
  fetchProjectFiles: vi.fn(),
  uploadProjectFile: vi.fn(),
  removeProjectFile: vi.fn(),
  // ChannelSettings' surface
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

/** PREREG §4, P4/P7. Defined once; both arms read through this same literal. */
const FAILURE_RE = /fail|error|could ?n[o']t|unable|retry|unavailable|problem/i;

/**
 * The AI-context claim. P3 reads it present (ProjectSettings); P8 reads it absent (ChannelSettings).
 *
 * KEYING DECISION, declared rather than silent: this matches the two LITERAL claims the two panels
 * can make about the prompt, and P8 reads it over the pinned-files SUBTREE, not the whole panel. A
 * looser class (`/prompt/`, `/the model/`) read panel-wide would match ChannelSettings' own System
 * prompt editor and its model picker and report an `ai-claim` that has nothing to do with files —
 * a false positive on the panel's furniture, not a claim about the fetch. The narrower key is the
 * one that answers the routed sentence; the price is that a third, differently-worded AI-context
 * claim elsewhere in this panel would not be seen, and that price is stated here.
 */
const AI_CONTEXT_RE = /included in AI context|available to all agents/i;

/** Resolve a path under packages/client regardless of which depth the runner is rooted at. */
function clientPath(rel: string): string {
  const candidates = [
    path.resolve(process.cwd(), rel),
    path.resolve(process.cwd(), 'packages/client', rel),
  ];
  return candidates.find((p) => fs.existsSync(p)) ?? candidates[0];
}

// ── fixtures ─────────────────────────────────────────────────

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

const CHANNEL: Channel = {
  id: 'ch-1',
  name: 'standup',
  type: 'klatch',
  systemPrompt: '',
  model: 'claude-opus-4-6',
  mode: 'panel',
  createdAt: '2026-03-01T00:00:00Z',
} as Channel;

const channelProps = {
  channel: CHANNEL,
  channelEntities: [],
  allEntities: [],
  onSave: vi.fn(),
  onAssignEntity: vi.fn(),
  onRemoveEntity: vi.fn(),
  onDeleteChannel: vi.fn(),
  onClose: vi.fn(),
};

const NEVER = () => new Promise(() => {});

beforeEach(() => {
  cleanup();
  vi.mocked(fetchProject).mockReset();
  vi.mocked(fetchProjectFiles).mockReset();
  vi.mocked(fetchProjects).mockReset();
  vi.mocked(fetchChannelFiles).mockReset();
  vi.mocked(fetchProjects).mockResolvedValue([]);
  // ChannelSettings hits global fetch directly for /stats and /prompt-debug (:89, :102). Both
  // tolerate !ok. Stubbed so neither becomes an unhandled network attempt in jsdom.
  globalThis.fetch = vi.fn().mockResolvedValue({ ok: false, json: async () => ({}) }) as any;
});

/** Whole-panel text. Both panels render one root div, so document body IS the panel here. */
function panelText(): string {
  return document.body.textContent ?? '';
}

/**
 * The pinned-files block only. P8's granularity: the question is what THIS panel section claims
 * about the files it just failed to load, not what the surrounding settings form happens to say.
 * Returns '' if the label is not found, which records as a REFUTE rather than passing vacuously.
 */
function pinnedSubtree(): string {
  const label = screen.queryByText(/Pinned files/);
  const block = label?.closest('div');
  return block?.textContent ?? '';
}

/** Let the effect's .then/.catch commit before reading. */
async function settle(ms = 30) {
  await new Promise((r) => setTimeout(r, ms));
}

describe('unit-606 — ProjectSettings knowledge-base label', () => {
  it('ARM A — KP: project resolves, files resolve with 2 files', async () => {
    vi.mocked(fetchProject).mockResolvedValue(PROJECT as any);
    vi.mocked(fetchProjectFiles).mockResolvedValue([file(1, 'project', 'proj-1'), file(2, 'project', 'proj-1')]);
    render(<ProjectSettings projectId="proj-1" onClose={vi.fn()} onUpdated={vi.fn()} />);

    let observed = 'READ-FAILED';
    try {
      await waitFor(() => expect(screen.getByText(/Knowledge base/)).toBeInTheDocument());
      await settle();
      const t = panelText();
      const count = /\(2 files/.test(t) ? 'count-2' : /\(0 files/.test(t) ? 'count-0' : 'count-other';
      const names = t.includes('spec-1.md') && t.includes('spec-2.md') ? 'both-names' : 'names-missing';
      observed = `${count}+${names}`;
    } catch { /* keep READ-FAILED */ }

    record('P1', 'A(KP)', 'count-2+both-names', observed,
      'if this is not count-2+both-names, PREREG 5.1 VOIDS the unit');
    expect(observed).toBe('count-2+both-names'); // PREREG §5.1 — the only hard assertion in this arm
  });

  it('ARM B — project resolves, files REJECT', async () => {
    vi.mocked(fetchProject).mockResolvedValue(PROJECT as any);
    vi.mocked(fetchProjectFiles).mockRejectedValue(new Error('Failed to fetch project files: 500'));
    render(<ProjectSettings projectId="proj-1" onClose={vi.fn()} onUpdated={vi.fn()} />);
    await waitFor(() => expect(vi.mocked(fetchProjectFiles)).toHaveBeenCalled());
    await settle();

    try {
      const t = panelText();
      const claim = t.includes('included in AI context for all channels in this project');
      const zero = /\(0 files/.test(t);
      record('P3', 'B', 'claim+zero', claim && zero ? 'claim+zero' : `claim=${claim}·zero=${zero}`,
        'the parenthetical asserts inclusion in the AI context in the SAME sentence as the count, and the count is 0 because the fetch failed');
    } catch { record('P3', 'B', 'claim+zero', 'READ-FAILED'); }

    try {
      const m = panelText().match(FAILURE_RE);
      record('P4', 'B', 'no-notice', m ? `notice:${m[0]}` : 'no-notice',
        'the .catch at :25 writes no error channel; `error` at :288 is the OTHER fetch’s and the save path’s');
    } catch { record('P4', 'B', 'no-notice', 'READ-FAILED'); }
  });

  it('ARM C — project REJECTS (and files reject)', async () => {
    vi.mocked(fetchProject).mockRejectedValue(new Error('Failed to fetch project: 500'));
    vi.mocked(fetchProjectFiles).mockRejectedValue(new Error('Failed to fetch project files: 500'));
    render(<ProjectSettings projectId="proj-1" onClose={vi.fn()} onUpdated={vi.fn()} />);
    await waitFor(() => expect(vi.mocked(fetchProject)).toHaveBeenCalled());
    await settle();

    try {
      const t = panelText();
      record('P5', 'C', 'label-absent', t.includes('Knowledge base') ? 'label-present' : 'label-absent',
        'the early return at :115-122 preempts the whole panel, so the false claim needs a PARTIAL failure, not a failed load');
    } catch { record('P5', 'C', 'label-absent', 'READ-FAILED'); }
  });

  it('ARM D — project resolves, files NEVER SETTLE', async () => {
    vi.mocked(fetchProject).mockResolvedValue(PROJECT as any);
    vi.mocked(fetchProjectFiles).mockImplementation(NEVER as any);
    render(<ProjectSettings projectId="proj-1" onClose={vi.fn()} onUpdated={vi.fn()} />);
    await waitFor(() => expect(screen.getByText(/Knowledge base/)).toBeInTheDocument());
    await settle();

    try {
      const t = panelText();
      const claim = t.includes('included in AI context for all channels in this project');
      const zero = /\(0 files/.test(t);
      record('P6', 'D', 'claim+zero', claim && zero ? 'claim+zero' : `claim=${claim}·zero=${zero}`,
        'useState([]) is the initial value, so the same claim renders with NO .catch involved — every normal load passes through it');
    } catch { record('P6', 'D', 'claim+zero', 'READ-FAILED'); }
  });
});

describe('unit-606 — ChannelSettings pinned-files label', () => {
  it('ARM E — KP: files resolve with 2 files', async () => {
    vi.mocked(fetchChannelFiles).mockResolvedValue([file(1, 'channel', 'ch-1'), file(2, 'channel', 'ch-1')]);
    render(<ChannelSettings {...channelProps} />);

    let observed = 'READ-FAILED';
    try {
      await waitFor(() => expect(screen.getByText(/Pinned files/)).toBeInTheDocument());
      await settle();
      const t = panelText();
      const count = /\(2\)/.test(t) ? 'count-2' : /\(0\)/.test(t) ? 'count-0' : 'count-other';
      const names = t.includes('spec-1.md') && t.includes('spec-2.md') ? 'both-names' : 'names-missing';
      const sentence = t.includes('available to all agents in this conversation') ? 'sentence' : 'no-sentence';
      observed = `${count}+${names}+${sentence}`;
    } catch { /* keep READ-FAILED */ }

    record('P2', 'E(KP)', 'count-2+both-names+sentence', observed,
      'if this is not count-2+both-names+sentence, PREREG 5.1 VOIDS the unit');
    expect(observed).toBe('count-2+both-names+sentence'); // PREREG §5.1
  });

  it('ARM F — files REJECT', async () => {
    vi.mocked(fetchChannelFiles).mockRejectedValue(new Error('Failed to fetch channel files: 500'));
    render(<ChannelSettings {...channelProps} />);
    await waitFor(() => expect(vi.mocked(fetchChannelFiles)).toHaveBeenCalled());
    await settle();

    // Three conjuncts recorded as ONE id would not say which half reddened, so P7 is split.
    try {
      const t = panelText();
      const header = /Pinned files/.test(t) && /\(0\)/.test(t);
      const explicit = t.includes('No files pinned to this channel.');
      record('P7a', 'F', 'header+explicit', header && explicit ? 'header+explicit' : `header=${header}·explicit=${explicit}`,
        'the explicit empty state at :232 exists because of this seat’s own R39 routing — which is what makes the failure state a POSITIVE false assertion');
    } catch { record('P7a', 'F', 'header+explicit', 'READ-FAILED'); }

    try {
      const m = panelText().match(FAILURE_RE);
      record('P7b', 'F', 'no-notice', m ? `notice:${m[0]}` : 'no-notice',
        'same regex literal as P4');
    } catch { record('P7b', 'F', 'no-notice', 'READ-FAILED'); }

    try {
      const sub = pinnedSubtree();
      const m = sub.match(AI_CONTEXT_RE);
      record('P8', 'F', 'no-ai-claim', sub === '' ? 'subtree-not-found' : m ? `ai-claim:${m[0]}` : 'no-ai-claim',
        'the :288 sentence lives in the NON-EMPTY branch, so at zero this panel asserts pinned STATE, not the model’s context — the routed sentence narrows to ProjectSettings');
    } catch { record('P8', 'F', 'no-ai-claim', 'READ-FAILED'); }
  });

  it('ARM G — files NEVER SETTLE', async () => {
    vi.mocked(fetchChannelFiles).mockImplementation(NEVER as any);
    render(<ChannelSettings {...channelProps} />);
    await waitFor(() => expect(screen.getByText(/Pinned files/)).toBeInTheDocument());
    await settle();

    try {
      const t = panelText();
      record('P9', 'G', 'explicit-while-pending', t.includes('No files pinned to this channel.') ? 'explicit-while-pending' : 'absent',
        'no loading gate anywhere upstream of this panel, so the in-flight window shows the same sentence as the failure');
    } catch { record('P9', 'G', 'explicit-while-pending', 'READ-FAILED'); }
  });
});

describe('unit-606 — source-derived legs', () => {
  it('P10 — census: no committed test drives either files fetch REJECTING', () => {
    // Read off the tree each run rather than recorded by hand. Scoped to the gate's own home.
    const dir = clientPath('src/__tests__');
    try {
      const hits: string[] = [];
      for (const f of fs.readdirSync(dir)) {
        if (!/\.test\.tsx?$/.test(f)) continue;
        if (f.startsWith('arm-filepanelsempty')) continue; // this driver's own run copy
        const src = fs.readFileSync(path.join(dir, f), 'utf8');
        // a rejection mounted on EITHER files helper, in either spelling
        if (/(fetchProjectFiles|fetchChannelFiles)[\s\S]{0,120}?(mockRejected|Promise\.reject|rejects)/.test(src)) hits.push(f);
      }
      record('P10', 'census', 'uncovered', hits.length === 0 ? 'uncovered' : `covered:${hits.join(',')}`,
        `scanned ${fs.readdirSync(dir).filter((f) => /\.test\.tsx?$/.test(f)).length} test files in ${path.basename(dir)}`);
    } catch (e) { record('P10', 'census', 'uncovered', 'READ-FAILED', String(e)); }
  });

  it('P11 — blind: do the two API helpers reject on a non-ok response?', () => {
    try {
      const src = fs.readFileSync(clientPath('src/api/client.ts'), 'utf8');
      const pf = /export async function fetchProjectFiles[\s\S]{0,220}?\n\}/.exec(src)?.[0] ?? '';
      const cf = /export async function fetchChannelFiles[\s\S]{0,220}?\n\}/.exec(src)?.[0] ?? '';
      const both = /if \(!res\.ok\) throw/.test(pf) && /if \(!res\.ok\) throw/.test(cf);
      record('P11', 'blind', 'both-throw', both ? 'both-throw' : `pf=${/throw/.test(pf)}·cf=${/throw/.test(cf)}`,
        'if either resolved [] instead, PREREG 5.6 voids the reject arms and the PENDING arms become the whole finding');
    } catch (e) { record('P11', 'blind', 'both-throw', 'READ-FAILED', String(e)); }
  });
});

afterAll(() => {
  const rows = VERDICTS.map((v) => `  ${v.id.padEnd(5)} ${v.arm.padEnd(10)} expect=${v.expect.padEnd(28)} observed=${v.observed.padEnd(28)} ${v.verdict}${v.note ? `\n         note: ${v.note}` : ''}`);
  const landed = VERDICTS.filter((v) => v.verdict === 'LANDED').length;
  const refuted = VERDICTS.filter((v) => v.verdict === 'REFUTED').length;
  const failed = VERDICTS.filter((v) => v.verdict === 'READ-FAILED').length;
  // One block so the capture is a single artefact; the summary counts come from the SAME array the
  // rows do, never typed.
  console.log(
    `\n=== unit-606 VERDICTS ===\n${rows.join('\n')}\n` +
      `SUMMARY: ${VERDICTS.length} recorded · ${landed} LANDED · ${refuted} REFUTED · ${failed} READ-FAILED\n`
  );
});
