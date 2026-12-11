/**
 * unit-608 Part B — B5: a positive read of the ReassignPicker's cured failure surface.
 *
 * PREREG: docs/research/unit-608curedifferential-2026-12-10/PREREG.md (committed alone, 19:50:59 PST,
 * `2b02149d`). Committed at its unit path BEFORE it runs; the run uses a byte-identical copy at
 * `packages/client/src/__tests__/`, `cmp`-verified, deleted in the same fire.
 *
 * Subject: the cure `4a063a80`'s picker half — `boundCheckFailed` at ImportDialog.tsx:1450, set in
 * the `.catch` at :1461-1464, surfaced at :1512-1516.
 *
 * Separate file from the panels driver on purpose: ImportDialog's `../api/client` mock surface is a
 * different set of named exports (and a different path spelling) from the panels', and a single
 * factory missing one export fails at import rather than at a recorded leg.
 *
 * The three halves of the design call are recorded SEPARATELY (PREREG §3, B5a/b/c): rows staying
 * enabled and the click still reaching the server are the cure's deliberate cost, not a defect, and
 * a single conjoined row could not say which half moved.
 *
 * Mock setup and `openPickerAndFindArgus` are carried verbatim from unit-604's driver so the two
 * instruments differ only in what they read.
 */
import { describe, it, expect, vi, beforeEach, afterAll } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ImportDialog } from '../components/ImportDialog';

vi.mock('../api/client', () => ({
  importClaudeCodeSession: vi.fn(),
  uploadClaudeCodeSession: vi.fn(),
  importClaudeAiExport: vi.fn(),
  previewClaudeAiExport: vi.fn(),
  deleteChannelApi: vi.fn(),
  fetchClaudeCodeSessions: vi.fn(),
  fetchEntities: vi.fn(),
  fetchChannelEntities: vi.fn(),
  reassignChannelEntity: vi.fn(),
}));

import {
  importClaudeCodeSession,
  fetchEntities,
  fetchChannelEntities,
  reassignChannelEntity,
} from '../api/client';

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

const DAEDALUS = { id: 'ent-1', name: 'Daedalus', model: 'claude-opus-4-6', color: '#8B5CF6', systemPrompt: '', createdAt: '' } as any;
const ARGUS = { id: 'ent-3', name: 'Argus', model: 'claude-sonnet-4-6', color: '#10B981', systemPrompt: '', createdAt: '' } as any;

beforeEach(() => {
  vi.mocked(importClaudeCodeSession).mockReset();
  vi.mocked(fetchEntities).mockReset();
  vi.mocked(fetchChannelEntities).mockReset();
  vi.mocked(reassignChannelEntity).mockReset();
  vi.mocked(importClaudeCodeSession).mockResolvedValue({
    status: 'success',
    data: {
      channelId: 'ch1',
      channelName: 'test-session',
      messageCount: 10,
      artifactCount: 0,
      source: 'claude-code',
      duplicate: false,
      entityDisposition: 'matched-by-name',
      entityName: 'Daedalus',
      entityId: 'ent-1',
      sameNameEntityIds: ['ent-1', 'ent-2'],
    },
  } as any);
  vi.mocked(fetchEntities).mockResolvedValue([DAEDALUS, ARGUS]);
  vi.mocked(reassignChannelEntity).mockResolvedValue({} as any);
});

async function openPickerAndFindArgus() {
  const user = userEvent.setup();
  render(<ImportDialog isOpen onClose={vi.fn()} onImported={vi.fn()} />);
  await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
  await user.click(screen.getByRole('button', { name: 'Import' }));
  await user.click(await screen.findByRole('button', { name: /Not right\?/ }));
  await user.click(await screen.findByPlaceholderText(/Search agents/));
  const row = await screen.findByRole('button', { name: /Argus/ });
  return { user, row };
}

function pickerText() {
  const input = screen.getByPlaceholderText(/Search agents/);
  const panel = input.closest('div')?.parentElement ?? input.parentElement!;
  return panel.textContent ?? '';
}

describe('unit-608 B5 — the picker says the check did not run, and still lets the click through', () => {
  it('B5 — fetchChannelEntities rejects', async () => {
    vi.mocked(fetchChannelEntities).mockRejectedValue(new Error('network down'));
    const { user, row } = await openPickerAndFindArgus();
    await new Promise((r) => setTimeout(r, 25));

    try {
      const warned = pickerText().includes("Couldn't check which agents are already on this channel");
      record('B5a', 'REJECT', 'warned', warned ? 'warned' : 'silent',
        'the cure’s own string, read inside the picker subtree rather than the whole dialog');
    } catch { record('B5a', 'REJECT', 'warned', 'READ-FAILED'); }

    try {
      record('B5b', 'REJECT', 'not-disabled', (row as HTMLButtonElement).disabled ? 'disabled' : 'not-disabled',
        'DELIBERATE COST, not a defect: Iris took surface-the-failure over fail-closed, so the row stays clickable');
    } catch { record('B5b', 'REJECT', 'not-disabled', 'READ-FAILED'); }

    try {
      const label = within(row).queryByText('already on channel');
      record('B5d', 'REJECT', 'absent', label ? 'present' : 'absent',
        'the Round 292 G4 label must NOT appear on a candidate whose boundness is unknown — saying "already on channel" would be a second false claim');
    } catch { record('B5d', 'REJECT', 'absent', 'READ-FAILED'); }

    // last: mutates call state
    try {
      await user.click(row);
      await new Promise((r) => setTimeout(r, 10));
      record('B5c', 'REJECT', 'called', vi.mocked(reassignChannelEntity).mock.calls.length > 0 ? 'called' : 'not-called',
        'same deliberate cost: the server (409, pre-INSERT per unit-604 P7) is what bounds it, and the warning is what tells the user so');
    } catch { record('B5c', 'REJECT', 'called', 'READ-FAILED'); }
  });

  it('B5e — PENDING: the in-flight window is still silent (unit-608 D2, read positively)', async () => {
    vi.mocked(fetchChannelEntities).mockImplementation((() => new Promise(() => {})) as any);
    const { row } = await openPickerAndFindArgus();
    await new Promise((r) => setTimeout(r, 25));
    try {
      const t = pickerText();
      const silent = !/loading|could ?n[o']t|check/i.test(t);
      const enabled = !(row as HTMLButtonElement).disabled;
      record('B5e', 'PENDING', 'silent+enabled', `silent=${silent}·enabled=${enabled}`.replace(
        'silent=true·enabled=true', 'silent+enabled'),
        'boundCheckFailed is false while the fetch is in flight, so the cure wrote the failure state and not the in-flight one; registered in PREREG 3 D2 before driving');
    } catch { record('B5e', 'PENDING', 'silent+enabled', 'READ-FAILED'); }
  });
});

afterAll(() => {
  const rows = VERDICTS.map((v) => `  ${v.id.padEnd(5)} ${v.arm.padEnd(9)} expect=${v.expect.padEnd(20)} observed=${v.observed.padEnd(30)} ${v.verdict}${v.note ? `\n         note: ${v.note}` : ''}`);
  const landed = VERDICTS.filter((v) => v.verdict === 'LANDED').length;
  const refuted = VERDICTS.filter((v) => v.verdict === 'REFUTED').length;
  const failed = VERDICTS.filter((v) => v.verdict === 'READ-FAILED').length;
  console.log(
    `\n=== unit-608 PART B (picker) VERDICTS ===\n${rows.join('\n')}\n` +
      `SUMMARY: ${VERDICTS.length} recorded · ${landed} LANDED · ${refuted} REFUTED · ${failed} READ-FAILED\n`
  );
});
