/**
 * unit-604 — arm: the Round 292 G4 picker guard under its two NON-resolving fetch states.
 *
 * PREREG: docs/research/unit-604pickerfailopen-2026-12-10/PREREG.md (committed alone, 10:51:16 PST).
 * This file is committed at its unit path BEFORE it runs. Because the client vitest config is
 * `include: ['src/**' + '/*.test.{ts,tsx}']` rooted at `packages/client`, a file under docs/ cannot be
 * collected, so the run uses a byte-identical copy at the SAME directory depth
 * (`packages/client/src/__tests__/`) and deletes it in the same fire. Same depth is the point:
 * every relative import below resolves identically from either location.
 *
 * Subject: `ReassignPicker`, packages/client/src/components/ImportDialog.tsx:1423.
 * The guard under test is :1447-1460 (the `boundIds` load) and :1508/:1513 (its use).
 *
 * DESIGN NOTE, and it is deliberate: no arm THROWS on a refuted prediction. Every read is wrapped
 * and recorded into VERDICTS, printed in afterAll. A prediction that crashes the runner is a
 * prediction that never got recorded, and a `catch` that merely continues drops the case from the
 * matrix. The ONLY assertion that fails the run is the KP (P5): if the driver cannot see the guard
 * working, PREREG §4.1 voids the unit rather than publishing P1-P4.
 */
import { describe, it, expect, vi, beforeEach, afterAll } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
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

  // Identical to the shape the committed G4 test uses (ImportDialog.test.tsx:296-314), so the
  // three arms differ ONLY in what fetchChannelEntities does.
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

/** Open the dialog, import, reveal the picker, and hand back the Argus candidate row. */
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

/** The picker's own subtree, so P4/P6b read the picker and not the whole dialog. */
function pickerText() {
  const input = screen.getByPlaceholderText(/Search agents/);
  const panel = input.closest('div')?.parentElement ?? input.parentElement!;
  return panel.textContent ?? '';
}

describe('unit-604 — ReassignPicker bound-set guard, non-resolving arms', () => {
  it('ARM REJECT — fetchChannelEntities rejects', async () => {
    vi.mocked(fetchChannelEntities).mockRejectedValue(new Error('network down'));
    const { user, row } = await openPickerAndFindArgus();

    // Let the .catch at :1454 run and commit setBoundIds(new Set()) before reading.
    await waitFor(() => expect(vi.mocked(fetchChannelEntities)).toHaveBeenCalled());
    await new Promise((r) => setTimeout(r, 25));

    try {
      record('P1', 'REJECT', 'not-disabled', (row as HTMLButtonElement).disabled ? 'disabled' : 'not-disabled',
        'guard fails OPEN: .catch sets an EMPTY Set, so alreadyBound is false for every candidate');
    } catch { record('P1', 'REJECT', 'not-disabled', 'READ-FAILED'); }

    try {
      const label = within(row).queryByText('already on channel');
      record('P2', 'REJECT', 'absent', label ? 'present' : 'absent');
    } catch { record('P2', 'REJECT', 'absent', 'READ-FAILED'); }

    try {
      const txt = pickerText();
      const m = txt.match(/fail|error|unable|could ?n[o']t|retry/i);
      record('P4', 'REJECT', 'no-notice', m ? `notice:${m[0]}` : 'no-notice',
        'the loadError surface at :1487 belongs to the ENTITIES list, not to this fetch');
    } catch { record('P4', 'REJECT', 'no-notice', 'READ-FAILED'); }

    // P3 last: it mutates call state.
    try {
      await user.click(row);
      await new Promise((r) => setTimeout(r, 10));
      record('P3', 'REJECT', 'called', vi.mocked(reassignChannelEntity).mock.calls.length > 0 ? 'called' : 'not-called',
        'the dead-end click Round 292 found and 3c66489d removed is reachable again');
    } catch { record('P3', 'REJECT', 'called', 'READ-FAILED'); }
  });

  it('ARM RESOLVE — KP / positive control, the committed G4 path', async () => {
    vi.mocked(fetchChannelEntities).mockResolvedValue([DAEDALUS, ARGUS]);
    const { user, row } = await openPickerAndFindArgus();

    let disabled = 'READ-FAILED';
    let label = 'READ-FAILED';
    try {
      await waitFor(() => expect(row as HTMLButtonElement).toBeDisabled());
      disabled = 'disabled';
    } catch {
      disabled = (row as HTMLButtonElement).disabled ? 'disabled' : 'not-disabled';
    }
    try { label = within(row).queryByText('already on channel') ? 'present' : 'absent'; } catch { /* keep READ-FAILED */ }

    record('P5a', 'RESOLVE(KP)', 'disabled', disabled, 'if this is not `disabled`, PREREG 4.1 VOIDS the unit');
    record('P5b', 'RESOLVE(KP)', 'present', label);

    try {
      await user.click(row);
      await new Promise((r) => setTimeout(r, 10));
      record('P5c', 'RESOLVE(KP)', 'not-called', vi.mocked(reassignChannelEntity).mock.calls.length > 0 ? 'called' : 'not-called');
    } catch { record('P5c', 'RESOLVE(KP)', 'not-called', 'READ-FAILED'); }

    // The ONLY hard assertion in this file. PREREG 4.1.
    expect(disabled).toBe('disabled');
  });

  it('ARM PENDING — fetchChannelEntities never settles', async () => {
    vi.mocked(fetchChannelEntities).mockReturnValue(new Promise(() => {}) as any);
    const { row } = await openPickerAndFindArgus();
    await new Promise((r) => setTimeout(r, 25));

    // Two conjuncts, recorded SEPARATELY: a leg that fuses "enabled" with "no affordance"
    // cannot say which half reddened.
    try {
      record('P6a', 'PENDING', 'not-disabled', (row as HTMLButtonElement).disabled ? 'disabled' : 'not-disabled',
        'boundIds is null for the whole load window; `?? false` opens the gate');
    } catch { record('P6a', 'PENDING', 'not-disabled', 'READ-FAILED'); }

    try {
      const txt = pickerText();
      record('P6b', 'PENDING', 'no-affordance', /loading/i.test(txt) ? 'affordance' : 'no-affordance',
        'the entities list has `Loading agents…` at :1490; the bound set has no counterpart');
    } catch { record('P6b', 'PENDING', 'no-affordance', 'READ-FAILED'); }
  });
});

afterAll(() => {
  const rows = VERDICTS.map((v) => `  ${v.id.padEnd(4)} ${v.arm.padEnd(12)} expect=${v.expect.padEnd(14)} observed=${v.observed.padEnd(14)} ${v.verdict}${v.note ? `\n         note: ${v.note}` : ''}`);
  const landed = VERDICTS.filter((v) => v.verdict === 'LANDED').length;
  const refuted = VERDICTS.filter((v) => v.verdict === 'REFUTED').length;
  const failed = VERDICTS.filter((v) => v.verdict === 'READ-FAILED').length;
  // Printed as one block so the capture is a single artefact, and the summary line is emitted
  // from the SAME array the rows come from, never typed.
  console.log(
    `\n=== unit-604 VERDICTS ===\n${rows.join('\n')}\n` +
      `SUMMARY: ${VERDICTS.length} recorded · ${landed} LANDED · ${refuted} REFUTED · ${failed} READ-FAILED\n`
  );
});
