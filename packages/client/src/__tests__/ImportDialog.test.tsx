import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ImportDialog } from '../components/ImportDialog';

// Mock the API client
vi.mock('../api/client', () => ({
  importClaudeCodeSession: vi.fn(),
  importClaudeAiExport: vi.fn(),
  previewClaudeAiExport: vi.fn(),
  deleteChannelApi: vi.fn(),
  fetchClaudeCodeSessions: vi.fn(),
  fetchEntities: vi.fn(),
  fetchChannelEntities: vi.fn(),
  reassignChannelEntity: vi.fn(),
}));

import { importClaudeCodeSession, importClaudeAiExport, previewClaudeAiExport, deleteChannelApi, fetchClaudeCodeSessions, fetchEntities, fetchChannelEntities, reassignChannelEntity } from '../api/client';
import type { ZipPreviewResponse, SessionBrowseResponse, SessionInfo } from '../api/client';

const defaultProps = {
  isOpen: true,
  onClose: vi.fn(),
  onImported: vi.fn(),
};

/** Standard preview response for tests */
// Annotated so the empty arrays widen to their real element types rather than
// `never[]` — tests below override `projects`/`memories` with real rows.
const mockPreview: ZipPreviewResponse = {
  conversations: [
    { uuid: 'c1', name: 'React Chat', messageCount: 10, createdAt: '', updatedAt: '', alreadyImported: false },
    { uuid: 'c2', name: 'Python Help', messageCount: 5, createdAt: '', updatedAt: '', alreadyImported: false },
  ],
  projects: [],
  memories: [],
};

beforeEach(() => {
  vi.mocked(importClaudeCodeSession).mockReset();
  vi.mocked(importClaudeAiExport).mockReset();
  vi.mocked(previewClaudeAiExport).mockReset();
  vi.mocked(deleteChannelApi).mockReset();
  vi.mocked(previewClaudeAiExport).mockReset();
  vi.mocked(fetchClaudeCodeSessions).mockReset();
  vi.mocked(fetchEntities).mockReset();
  vi.mocked(fetchChannelEntities).mockReset();
  vi.mocked(fetchChannelEntities).mockResolvedValue([]);
  vi.mocked(reassignChannelEntity).mockReset();
  defaultProps.onClose = vi.fn();
  defaultProps.onImported = vi.fn();
});

/** Helper: switch to claude.ai mode, upload a file, and wait for preview to load */
async function uploadZipWithPreview(user: ReturnType<typeof userEvent.setup>, preview = mockPreview) {
  vi.mocked(previewClaudeAiExport).mockResolvedValue(preview);

  await user.click(screen.getByRole('button', { name: 'claude.ai' }));

  const file = new File(['zip content'], 'export.zip', { type: 'application/zip' });
  const input = document.querySelector('input[type="file"]') as HTMLInputElement;
  await user.upload(input, file);

  // Wait for preview to load
  await waitFor(() => {
    expect(screen.getByText('export.zip')).toBeInTheDocument();
  });
}

describe('ImportDialog', () => {
  it('renders nothing when isOpen is false', () => {
    const { container } = render(<ImportDialog {...defaultProps} isOpen={false} />);
    expect(container.innerHTML).toBe('');
  });

  it('renders the dialog when isOpen is true', () => {
    render(<ImportDialog {...defaultProps} />);
    expect(screen.getByRole('heading', { name: 'Import' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/\.jsonl/)).toBeInTheDocument();
  });

  it('disables Import button when session path is empty', () => {
    render(<ImportDialog {...defaultProps} />);
    expect(screen.getByRole('button', { name: 'Import' })).toBeDisabled();
  });

  it('enables Import button when session path is entered', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);

    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    expect(screen.getByRole('button', { name: 'Import' })).not.toBeDisabled();
  });

  it('calls importClaudeCodeSession on submit', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeCodeSession).mockResolvedValue({
      status: 'success',
      data: {
        channelId: 'ch1',
        channelName: 'test-session',
        messageCount: 10,
        artifactCount: 3,
        source: 'claude-code',
        duplicate: false,
      },
    });

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    // Trailing `undefined`s: forceImport, then the confirm-step name — the manual path
    // sends `entityName` since Round 171, and blank means it sends none.
    expect(importClaudeCodeSession).toHaveBeenCalledWith('/path/to/session.jsonl', undefined, undefined, undefined);
  });

  it('shows success state after successful import', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeCodeSession).mockResolvedValue({
      status: 'success',
      data: {
        channelId: 'ch1',
        channelName: 'test-session',
        messageCount: 10,
        artifactCount: 3,
        source: 'claude-code',
        duplicate: false,
      },
    });

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByText('Import successful')).toBeInTheDocument();
    });
    expect(screen.getByText('test-session')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('Go to channel')).toBeInTheDocument();
  });

  it('shows minted-agent copy in the single-import success panel', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeCodeSession).mockResolvedValue({
      status: 'success',
      data: {
        channelId: 'ch1',
        channelName: 'test-session',
        messageCount: 10,
        artifactCount: 0,
        source: 'claude-code',
        duplicate: false,
        entityDisposition: 'minted',
        entityName: 'Daedalus',
      },
    });

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByText('Created new agent Daedalus')).toBeInTheDocument();
    });
  });

  it('shows an ambiguity note in the single-import success panel when the confirmed name is shared', async () => {
    const user = userEvent.setup();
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
        sameNameEntityIds: ['ent-1', 'ent-2'],
      },
    });

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByText('Added to existing agent Daedalus')).toBeInTheDocument();
    });
    expect(screen.getByText(/2 agents share this name/)).toBeInTheDocument();
    // No `entityId` on this fixture — nothing to reassign *from*, so the action
    // that needs one must not render, even though the disclosure text does.
    expect(screen.queryByRole('button', { name: /Not right\?/ })).not.toBeInTheDocument();
  });

  it('lets the operator reassign off an ambiguous single-import bind, and the disclosure clears', async () => {
    const user = userEvent.setup();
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
    });
    vi.mocked(fetchEntities).mockResolvedValue([
      { id: 'ent-1', name: 'Daedalus', model: 'claude-opus-4-6', color: '#8B5CF6', systemPrompt: '', createdAt: '' } as any,
      { id: 'ent-2', name: 'Daedalus', model: 'claude-opus-4-6', color: '#8B5CF6', systemPrompt: '', createdAt: '' } as any,
      { id: 'ent-3', name: 'Argus', model: 'claude-sonnet-4-6', color: '#10B981', systemPrompt: '', createdAt: '' } as any,
    ]);
    vi.mocked(reassignChannelEntity).mockResolvedValue({
      channelId: 'ch1',
      fromEntityId: 'ent-1',
      toEntityId: 'ent-3',
      messagesReassigned: 10,
      fromEntityOrphaned: false,
      entities: [],
    });

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Not right\?/ })).toBeInTheDocument();
    });
    await user.click(screen.getByRole('button', { name: /Not right\?/ }));

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Search agents/)).toBeInTheDocument();
    });
    // The candidate list excludes the current binding (ent-1) — picking among
    // indistinguishable same-named rows isn't the fix this offers — so exactly
    // one "Daedalus" row remains (ent-2), plus Argus.
    expect(screen.getAllByText('Daedalus')).toHaveLength(1);
    await user.click(screen.getByText('Argus'));

    expect(reassignChannelEntity).toHaveBeenCalledWith('ch1', 'ent-1', 'ent-3');
    await waitFor(() => {
      expect(screen.getByText('Reassigned to Argus')).toBeInTheDocument();
    });
    expect(screen.queryByText(/agents share this name/)).not.toBeInTheDocument();
    expect(screen.queryByPlaceholderText(/Search agents/)).not.toBeInTheDocument();
  });

  it('shows the server refusal when a reassign fails, and leaves the picker open', async () => {
    const user = userEvent.setup();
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
    });
    vi.mocked(fetchEntities).mockResolvedValue([
      { id: 'ent-1', name: 'Daedalus', model: 'claude-opus-4-6', color: '#8B5CF6', systemPrompt: '', createdAt: '' } as any,
      { id: 'ent-3', name: 'Argus', model: 'claude-sonnet-4-6', color: '#10B981', systemPrompt: '', createdAt: '' } as any,
    ]);
    vi.mocked(reassignChannelEntity).mockRejectedValue(new Error('Target entity is already on this channel’s roster'));

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));
    await user.click(await screen.findByRole('button', { name: /Not right\?/ }));
    await user.click(await screen.findByText('Argus'));

    await waitFor(() => {
      expect(screen.getByText(/already on this channel/)).toBeInTheDocument();
    });
    // Refused, not silently dropped — the picker stays open on the same binding.
    expect(screen.getByPlaceholderText(/Search agents/)).toBeInTheDocument();
    expect(screen.queryByText('Reassigned to Argus')).not.toBeInTheDocument();
  });

  it('disables a candidate already bound to the channel instead of offering a click that can only be refused (Round 292 G4)', async () => {
    const user = userEvent.setup();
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
    });
    vi.mocked(fetchEntities).mockResolvedValue([
      { id: 'ent-1', name: 'Daedalus', model: 'claude-opus-4-6', color: '#8B5CF6', systemPrompt: '', createdAt: '' } as any,
      { id: 'ent-3', name: 'Argus', model: 'claude-sonnet-4-6', color: '#10B981', systemPrompt: '', createdAt: '' } as any,
    ]);
    // Argus (ent-3) is already on this channel alongside the entity being reassigned
    // away from — the bystander from Theseus's live drive.
    vi.mocked(fetchChannelEntities).mockResolvedValue([
      { id: 'ent-1', name: 'Daedalus', model: 'claude-opus-4-6', color: '#8B5CF6', systemPrompt: '', createdAt: '' } as any,
      { id: 'ent-3', name: 'Argus', model: 'claude-sonnet-4-6', color: '#10B981', systemPrompt: '', createdAt: '' } as any,
    ]);

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));
    await user.click(await screen.findByRole('button', { name: /Not right\?/ }));
    await user.click(await screen.findByPlaceholderText(/Search agents/));

    const argusRow = await screen.findByRole('button', { name: /Argus/ });
    await waitFor(() => expect(argusRow).toBeDisabled());
    expect(within(argusRow).getByText('already on channel')).toBeInTheDocument();

    await user.click(argusRow);
    // Disabled means no click fires — the endpoint that can only refuse is never called.
    expect(reassignChannelEntity).not.toHaveBeenCalled();
  });

  it('surfaces the already-on-channel check failing instead of silently treating it as nothing bound (unit-604, Theseus/Iris 2026-12-10)', async () => {
    const user = userEvent.setup();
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
    });
    vi.mocked(fetchEntities).mockResolvedValue([
      { id: 'ent-1', name: 'Daedalus', model: 'claude-opus-4-6', color: '#8B5CF6', systemPrompt: '', createdAt: '' } as any,
      { id: 'ent-3', name: 'Argus', model: 'claude-sonnet-4-6', color: '#10B981', systemPrompt: '', createdAt: '' } as any,
    ]);
    // The already-bound-set fetch rejects — the row stays enabled either way the
    // guard answers, but the picker must say the check didn't run.
    vi.mocked(fetchChannelEntities).mockRejectedValue(new Error('network error'));

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));
    await user.click(await screen.findByRole('button', { name: /Not right\?/ }));
    await user.click(await screen.findByPlaceholderText(/Search agents/));

    await waitFor(() => {
      expect(screen.getByText(/Couldn't check which agents are already on this channel/)).toBeInTheDocument();
    });
    const argusRow = await screen.findByRole('button', { name: /Argus/ });
    expect(argusRow).not.toBeDisabled();

    await user.click(argusRow);
    // Enabled row reaches the server — the server-side refusal is what actually
    // bounds the dead-end click (routes/entities.ts:327, db/queries.ts:787-793).
    expect(reassignChannelEntity).toHaveBeenCalled();
  });

  it('shows no ambiguity note in the single-import success panel when the name is unique', async () => {
    const user = userEvent.setup();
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
      },
    });

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByText('Added to existing agent Daedalus')).toBeInTheDocument();
    });
    expect(screen.queryByText(/share this name/)).not.toBeInTheDocument();
  });

  it('shows error state on import failure', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeCodeSession).mockRejectedValue(new Error('File not found'));

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/bad/path.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByText('File not found')).toBeInTheDocument();
    });
  });

  it('shows "Importing..." during loading', async () => {
    const user = userEvent.setup();
    // Never-resolving promise to keep loading state
    vi.mocked(importClaudeCodeSession).mockReturnValue(new Promise(() => {}));

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    expect(screen.getByText('Importing...')).toBeInTheDocument();
  });

  it('calls onImported and closes when "Go to channel" is clicked', async () => {
    const user = userEvent.setup();
    const onImported = vi.fn();
    const onClose = vi.fn();
    const result = {
      channelId: 'ch1',
      channelName: 'test-session',
      messageCount: 10,
      artifactCount: 3,
      source: 'claude-code' as const,
      duplicate: false,
    };
    vi.mocked(importClaudeCodeSession).mockResolvedValue({ status: 'success', data: result });

    render(<ImportDialog isOpen={true} onClose={onClose} onImported={onImported} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByText('Go to channel')).toBeInTheDocument();
    });
    await user.click(screen.getByText('Go to channel'));

    expect(onImported).toHaveBeenCalledWith(result);
    expect(onClose).toHaveBeenCalled();
  });

  it('passes custom channel name to API when provided', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeCodeSession).mockResolvedValue({
      status: 'success',
      data: {
        channelId: 'ch1',
        channelName: 'my-custom-name',
        messageCount: 5,
        artifactCount: 0,
        source: 'claude-code',
        duplicate: false,
      },
    });

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.type(screen.getByPlaceholderText(/Auto-generated/), 'my-custom-name');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    expect(importClaudeCodeSession).toHaveBeenCalledWith('/path/to/session.jsonl', 'my-custom-name', undefined, undefined);
  });

  it('resets state and closes when Cancel is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ImportDialog isOpen={true} onClose={onClose} onImported={vi.fn()} />);

    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/some/path.jsonl');
    await user.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(onClose).toHaveBeenCalled();
  });
});

// ── claude.ai mode ────────────────────────────────────────────

describe('ImportDialog — claude.ai mode', () => {
  it('shows mode toggle with Claude Code and claude.ai buttons', () => {
    render(<ImportDialog {...defaultProps} />);
    expect(screen.getByRole('button', { name: 'Claude Code' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'claude.ai' })).toBeInTheDocument();
  });

  it('defaults to Claude Code mode (shows JSONL input)', () => {
    render(<ImportDialog {...defaultProps} />);
    expect(screen.getByPlaceholderText(/\.jsonl/)).toBeInTheDocument();
  });

  it('switches to claude.ai mode when toggle is clicked', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: 'claude.ai' }));

    // Should show ZIP file picker text, not JSONL input
    expect(screen.queryByPlaceholderText(/\.jsonl/)).not.toBeInTheDocument();
    expect(screen.getByText('Choose ZIP file')).toBeInTheDocument();
  });

  it('switches back to Claude Code mode', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: 'claude.ai' }));
    await user.click(screen.getByRole('button', { name: 'Claude Code' }));

    expect(screen.getByPlaceholderText(/\.jsonl/)).toBeInTheDocument();
    expect(screen.queryByText('Choose ZIP file')).not.toBeInTheDocument();
  });

  it('clears errors when switching modes', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeCodeSession).mockRejectedValue(new Error('Bad file'));

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/bad.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByText('Bad file')).toBeInTheDocument();
    });

    // Switch to claude.ai mode — error should be cleared
    await user.click(screen.getByRole('button', { name: 'claude.ai' }));
    expect(screen.queryByText('Bad file')).not.toBeInTheDocument();
  });

  it('disables Import button when no ZIP file is selected', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: 'claude.ai' }));
    expect(screen.getByRole('button', { name: 'Import' })).toBeDisabled();
  });

  it('shows bulk success state after claude.ai import', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeAiExport).mockResolvedValue({
      imported: [
        { channelId: 'ch1', channelName: 'React Chat', messageCount: 10, artifactCount: 2, conversationId: 'c1' },
        { channelId: 'ch2', channelName: 'Python Help', messageCount: 5, artifactCount: 0, conversationId: 'c2' },
      ],
      skipped: [],
      totalImported: 2,
      totalSkipped: 0,
      projects: [],
    });

    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);

    // Click the "Import selected" button
    const importBtn = screen.getByRole('button', { name: /Import selected/ });
    await user.click(importBtn);

    await waitFor(() => {
      expect(screen.getByText('Import complete')).toBeInTheDocument();
    });
    expect(screen.getByText('2 conversations')).toBeInTheDocument();
    expect(screen.getByText('React Chat')).toBeInTheDocument();
    expect(screen.getByText('Python Help')).toBeInTheDocument();
    expect(screen.getByText('Done')).toBeInTheDocument();
  });

  it('shows skipped count in bulk success state', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeAiExport).mockResolvedValue({
      imported: [
        { channelId: 'ch1', channelName: 'New Chat', messageCount: 8, artifactCount: 0, conversationId: 'c1' },
      ],
      skipped: [{ conversationId: 'c2', reason: 'duplicate' }],
      totalImported: 1,
      totalSkipped: 1,
      projects: [],
    });

    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);
    await user.click(screen.getByRole('button', { name: /Import selected/ }));

    await waitFor(() => {
      expect(screen.getByText('Import complete')).toBeInTheDocument();
    });
    expect(screen.getByText(/1.*\(duplicate or empty\)/)).toBeInTheDocument();
  });

  it('shows attached-projects count in bulk success state, aggregate not per-project', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeAiExport).mockResolvedValue({
      imported: [
        { channelId: 'ch1', channelName: 'New Chat', messageCount: 8, artifactCount: 0, conversationId: 'c1' },
      ],
      skipped: [],
      totalImported: 1,
      totalSkipped: 0,
      projects: [
        { uuid: 'p1', name: 'Klatch', matched: true },
        { uuid: 'p2', name: 'Side Project', matched: true },
        { uuid: 'p3', name: 'Brand New', matched: false },
      ],
    });

    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);
    await user.click(screen.getByRole('button', { name: /Import selected/ }));

    await waitFor(() => {
      expect(screen.getByText('Import complete')).toBeInTheDocument();
    });
    // Only the two matched (existing) projects count — the newly created one doesn't
    expect(screen.getByText(/2 existing projects/)).toBeInTheDocument();
    // Aggregate, not itemized — no project names rendered in the result panel
    expect(screen.queryByText('Klatch')).not.toBeInTheDocument();
    expect(screen.queryByText('Side Project')).not.toBeInTheDocument();
  });

  it('omits the attached-projects line when no project matched an existing one', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeAiExport).mockResolvedValue({
      imported: [
        { channelId: 'ch1', channelName: 'New Chat', messageCount: 8, artifactCount: 0, conversationId: 'c1' },
      ],
      skipped: [],
      totalImported: 1,
      totalSkipped: 0,
      projects: [{ uuid: 'p1', name: 'Brand New', matched: false }],
    });

    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);
    await user.click(screen.getByRole('button', { name: /Import selected/ }));

    await waitFor(() => {
      expect(screen.getByText('Import complete')).toBeInTheDocument();
    });
    expect(screen.queryByText(/existing project/)).not.toBeInTheDocument();
  });

  it('shows "Already imported" (not "Import complete") when a re-import is all duplicates, with the attached-projects line still present', async () => {
    const user = userEvent.setup();
    // The all-duplicates 409 no longer throws — importClaudeAiExport resolves
    // with totalImported: 0, same shape as the success case.
    vi.mocked(importClaudeAiExport).mockResolvedValue({
      imported: [],
      skipped: [{ conversationId: 'c1', reason: 'duplicate' }, { conversationId: 'c2', reason: 'duplicate' }],
      totalImported: 0,
      totalSkipped: 2,
      projects: [{ uuid: 'p1', name: 'Klatch', matched: true }],
    });

    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);
    await user.click(screen.getByRole('button', { name: /Import selected/ }));

    await waitFor(() => {
      expect(screen.getByText('Already imported')).toBeInTheDocument();
    });
    expect(screen.queryByText('Import complete')).not.toBeInTheDocument();
    expect(screen.getByText(/2.*\(duplicate or empty\)/)).toBeInTheDocument();
    expect(screen.getByText(/1 existing project/)).toBeInTheDocument();
  });

  it('navigates to channel when clicking an imported conversation', async () => {
    const user = userEvent.setup();
    const onImported = vi.fn();
    vi.mocked(importClaudeAiExport).mockResolvedValue({
      imported: [
        { channelId: 'ch-nav', channelName: 'Navigate Me', messageCount: 3, artifactCount: 0, conversationId: 'c1' },
      ],
      skipped: [],
      totalImported: 1,
      totalSkipped: 0,
      projects: [],
    });

    render(<ImportDialog isOpen={true} onClose={vi.fn()} onImported={onImported} />);
    await uploadZipWithPreview(user);
    await user.click(screen.getByRole('button', { name: /Import selected/ }));

    await waitFor(() => {
      expect(screen.getByText('Navigate Me')).toBeInTheDocument();
    });
    await user.click(screen.getByText('Navigate Me'));

    expect(onImported).toHaveBeenCalledWith(expect.objectContaining({ channelId: 'ch-nav' }));
  });

  it('calls onBulkImported when Done button is clicked', async () => {
    const user = userEvent.setup();
    const onBulkImported = vi.fn();
    vi.mocked(importClaudeAiExport).mockResolvedValue({
      imported: [
        { channelId: 'ch1', channelName: 'Chat', messageCount: 5, artifactCount: 0, conversationId: 'c1' },
      ],
      skipped: [],
      totalImported: 1,
      totalSkipped: 0,
      projects: [],
    });

    render(<ImportDialog isOpen={true} onClose={vi.fn()} onImported={vi.fn()} onBulkImported={onBulkImported} />);
    await uploadZipWithPreview(user);
    await user.click(screen.getByRole('button', { name: /Import selected/ }));

    await waitFor(() => {
      expect(screen.getByText('Done')).toBeInTheDocument();
    });
    await user.click(screen.getByText('Done'));

    expect(onBulkImported).toHaveBeenCalled();
  });

  it('hides mode toggle during success state', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeAiExport).mockResolvedValue({
      imported: [
        { channelId: 'ch1', channelName: 'Chat', messageCount: 5, artifactCount: 0, conversationId: 'c1' },
      ],
      skipped: [],
      totalImported: 1,
      totalSkipped: 0,
      projects: [],
    });

    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);
    await user.click(screen.getByRole('button', { name: /Import selected/ }));

    await waitFor(() => {
      expect(screen.getByText('Import complete')).toBeInTheDocument();
    });

    // Mode toggle buttons should be hidden during success state
    expect(screen.queryByRole('button', { name: 'Claude Code' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'claude.ai' })).not.toBeInTheDocument();
  });

  it('shows error state on claude.ai import failure', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeAiExport).mockRejectedValue(new Error('Invalid ZIP file'));

    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);
    await user.click(screen.getByRole('button', { name: /Import selected/ }));

    await waitFor(() => {
      expect(screen.getByText('Invalid ZIP file')).toBeInTheDocument();
    });
  });

  it('shows "Importing..." during claude.ai upload', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeAiExport).mockReturnValue(new Promise(() => {}));

    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);
    await user.click(screen.getByRole('button', { name: /Import selected/ }));

    expect(screen.getByText('Importing...')).toBeInTheDocument();
  });

  it('shows file name and size after ZIP selection with preview', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);

    expect(screen.getByText('export.zip')).toBeInTheDocument();
  });
});

// ── Selective import browse UI ──────────────────────────────

describe('ImportDialog — selective import browse UI', () => {
  it('shows conversation list after file selection', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);

    expect(screen.getByText('React Chat')).toBeInTheDocument();
    expect(screen.getByText('Python Help')).toBeInTheDocument();
    expect(screen.getByText(/10 messages/)).toBeInTheDocument();
    expect(screen.getByText(/5 messages/)).toBeInTheDocument();
  });

  it('pre-selects all non-imported conversations', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);

    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(2);
    expect(checkboxes[0]).toBeChecked();
    expect(checkboxes[1]).toBeChecked();
  });

  it('shows "Import selected (N)" button with count', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);

    expect(screen.getByRole('button', { name: 'Import selected (2)' })).toBeInTheDocument();
  });

  it('updates count when toggling checkboxes', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);

    // Uncheck one
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[0]);

    expect(screen.getByRole('button', { name: 'Import selected (1)' })).toBeInTheDocument();
  });

  it('disables import when no conversations are selected', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);

    // Uncheck all
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[0]);
    await user.click(checkboxes[1]);

    const importBtn = screen.getByRole('button', { name: /Import selected \(0\)/ });
    expect(importBtn).toBeDisabled();
  });

  it('shows already-imported conversations as selectable with re-branch label', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);

    const previewWithDup = {
      ...mockPreview,
      conversations: [
        { uuid: 'c1', name: 'Already Here', messageCount: 10, createdAt: '', updatedAt: '', alreadyImported: true, existingChannelId: 'ch-old' },
        { uuid: 'c2', name: 'New One', messageCount: 5, createdAt: '', updatedAt: '', alreadyImported: false },
      ],
    };
    await uploadZipWithPreview(user, previewWithDup);

    // Already imported shows "(already imported)" when not selected
    expect(screen.getByText('(already imported)')).toBeInTheDocument();
    // Already imported checkbox should be enabled but unchecked (selectable for re-branch)
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes[0]).not.toBeDisabled();
    expect(checkboxes[0]).not.toBeChecked();
    // New one should be checked
    expect(checkboxes[1]).toBeChecked();

    // Selecting an already-imported conversation shows "(re-branch)" label
    await user.click(checkboxes[0]);
    expect(checkboxes[0]).toBeChecked();
    expect(screen.getByText('(re-branch)')).toBeInTheDocument();
    // Button should show re-branch count
    expect(screen.getByRole('button', { name: /1 re-branch/ })).toBeInTheDocument();
  });

  it('passes selectedConversationIds to import API', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeAiExport).mockResolvedValue({
      imported: [{ channelId: 'ch1', channelName: 'React Chat', messageCount: 10, artifactCount: 0, conversationId: 'c1' }],
      skipped: [],
      totalImported: 1,
      totalSkipped: 0,
      projects: [],
    });

    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);

    // Uncheck second conversation
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[1]);

    await user.click(screen.getByRole('button', { name: 'Import selected (1)' }));

    await waitFor(() => {
      expect(importClaudeAiExport).toHaveBeenCalled();
    });
    // Should pass only the selected ID, no forceImport (all new)
    const callArgs = vi.mocked(importClaudeAiExport).mock.calls[0];
    expect(callArgs[1]).toEqual(['c1']);
    expect(callArgs[2]).toBeUndefined(); // no forceImport needed
  });

  it('passes forceImport when re-branching already-imported conversations', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeAiExport).mockResolvedValue({
      imported: [{ channelId: 'ch-new', channelName: 'Already Here (2)', messageCount: 10, artifactCount: 0, conversationId: 'c1' }],
      skipped: [],
      totalImported: 1,
      totalSkipped: 0,
      projects: [],
    });

    render(<ImportDialog {...defaultProps} />);

    const previewWithDup = {
      ...mockPreview,
      conversations: [
        { uuid: 'c1', name: 'Already Here', messageCount: 10, createdAt: '', updatedAt: '', alreadyImported: true, existingChannelId: 'ch-old' },
        { uuid: 'c2', name: 'New One', messageCount: 5, createdAt: '', updatedAt: '', alreadyImported: false },
      ],
    };
    await uploadZipWithPreview(user, previewWithDup);

    // Select the already-imported conversation for re-branch
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[0]); // select c1 (already imported)

    // Submit
    await user.click(screen.getByRole('button', { name: /Import 2.*1 re-branch/ }));

    await waitFor(() => {
      expect(importClaudeAiExport).toHaveBeenCalled();
    });
    const callArgs = vi.mocked(importClaudeAiExport).mock.calls[0];
    expect(callArgs[1]).toEqual(expect.arrayContaining(['c1', 'c2']));
    expect(callArgs[2]).toBe(true); // forceImport = true
  });

  it('shows Select all + Unselect all controls (T1.3, 2026-05-11)', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);

    // Both controls always visible; "Select all" disabled when all selected,
    // "Unselect all" disabled when nothing selected. Pair of explicit
    // actions instead of a toggle — easier to discover and to use.
    const selectAll = screen.getByRole('button', { name: 'Select all' });
    const unselectAll = screen.getByRole('button', { name: 'Unselect all' });
    expect(selectAll).toBeDisabled();
    expect(unselectAll).toBeEnabled();

    await user.click(unselectAll);

    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes[0]).not.toBeChecked();
    expect(checkboxes[1]).not.toBeChecked();
    expect(selectAll).toBeEnabled();
    expect(unselectAll).toBeDisabled();

    await user.click(selectAll);
    expect(checkboxes[0]).toBeChecked();
    expect(checkboxes[1]).toBeChecked();
  });

  it('shows preview loading state', async () => {
    const user = userEvent.setup();
    // Never-resolving preview
    vi.mocked(previewClaudeAiExport).mockReturnValue(new Promise(() => {}));

    render(<ImportDialog {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: 'claude.ai' }));

    const file = new File(['zip'], 'export.zip', { type: 'application/zip' });
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    await user.upload(input, file);

    expect(screen.getByText('Loading preview...')).toBeInTheDocument();
  });

  it('shows preview error when preview fails', async () => {
    const user = userEvent.setup();
    vi.mocked(previewClaudeAiExport).mockRejectedValue(new Error('Corrupt ZIP'));

    render(<ImportDialog {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: 'claude.ai' }));

    const file = new File(['zip'], 'export.zip', { type: 'application/zip' });
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    await user.upload(input, file);

    await waitFor(() => {
      expect(screen.getByText('Corrupt ZIP')).toBeInTheDocument();
    });
  });

  it('shows project info line when projects are present', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);

    const previewWithProjects = {
      ...mockPreview,
      projects: [
        { uuid: 'p1', name: 'My Project', documentCount: 3 },
      ],
    };
    await uploadZipWithPreview(user, previewWithProjects);

    expect(screen.getByText(/1 project.*instructions will be imported/)).toBeInTheDocument();
  });

  it('shows memories info line when memories are present', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);

    const previewWithMemories = {
      ...mockPreview,
      memories: [
        { uuid: 'm1', content: 'Remember this', createdAt: '' },
        { uuid: 'm2', content: 'And this', createdAt: '' },
      ],
    };
    await uploadZipWithPreview(user, previewWithMemories);

    expect(screen.getByText(/2 memories/)).toBeInTheDocument();
  });

  it('shows conversation header with count', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);
    await uploadZipWithPreview(user);

    expect(screen.getByText('Conversations (2)')).toBeInTheDocument();
  });

  it('shows project dropdown when projects exist in ZIP', async () => {
    const user = userEvent.setup();
    render(<ImportDialog {...defaultProps} />);

    const previewWithProject = {
      ...mockPreview,
      conversations: [
        { uuid: 'c1', name: 'Architecture Chat', messageCount: 10, createdAt: '', updatedAt: '', alreadyImported: false, projectName: 'Klatch', projectUuid: 'proj-1' },
      ],
      projects: [
        { uuid: 'proj-1', name: 'Klatch', documentCount: 5 },
      ],
    };
    await uploadZipWithPreview(user, previewWithProject);

    // Conversation name shown without project prefix
    expect(screen.getByText('Architecture Chat')).toBeInTheDocument();
    // Project dropdown present with project as an option
    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
  });
});

// ── Conflict resolution (re-import) ────────────────────────────

describe('ImportDialog — conflict resolution', () => {
  const conflictData = {
    error: 'duplicate' as const,
    existingChannelId: 'ch-existing',
    existingChannelName: 'Daedalus — 2026-03-07',
    existingMessageCount: 47,
    hasNewMessages: false,
    nativeMessageCount: 0,
    sessionId: 'sess-123',
  };

  it('shows conflict UI when import returns duplicate', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeCodeSession).mockResolvedValue({
      status: 'conflict',
      conflict: conflictData,
    });

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByText('Already imported')).toBeInTheDocument();
    });
    expect(screen.getByText('Daedalus — 2026-03-07')).toBeInTheDocument();
    expect(screen.getByText('47')).toBeInTheDocument();
    expect(screen.getByText('View existing')).toBeInTheDocument();
    expect(screen.getByText('Replace existing')).toBeInTheDocument();
    expect(screen.getByText('Import as new')).toBeInTheDocument();
  });

  it('shows warning when channel has new messages', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeCodeSession).mockResolvedValue({
      status: 'conflict',
      conflict: { ...conflictData, hasNewMessages: true, nativeMessageCount: 5 },
    });

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByText('Already imported')).toBeInTheDocument();
    });
    expect(screen.getByText(/5 messages added since import/)).toBeInTheDocument();
  });

  it('hides mode toggle during conflict state', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeCodeSession).mockResolvedValue({
      status: 'conflict',
      conflict: conflictData,
    });

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByText('Already imported')).toBeInTheDocument();
    });
    expect(screen.queryByRole('button', { name: 'Claude Code' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'claude.ai' })).not.toBeInTheDocument();
  });

  it('Replace deletes existing and re-imports', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeCodeSession)
      .mockResolvedValueOnce({ status: 'conflict', conflict: conflictData })
      .mockResolvedValueOnce({
        status: 'success',
        data: { channelId: 'ch-new', channelName: 'Daedalus — 2026-03-07', messageCount: 47, artifactCount: 0, source: 'claude-code', duplicate: false },
      });
    vi.mocked(deleteChannelApi).mockResolvedValue(undefined);
    const onChannelDeleted = vi.fn();

    render(<ImportDialog {...defaultProps} onChannelDeleted={onChannelDeleted} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByText('Replace existing')).toBeInTheDocument();
    });
    await user.click(screen.getByText('Replace existing'));

    await waitFor(() => {
      expect(screen.getByText('Import successful')).toBeInTheDocument();
    });
    expect(deleteChannelApi).toHaveBeenCalledWith('ch-existing');
    expect(onChannelDeleted).toHaveBeenCalledWith('ch-existing');
  });

  it('Import as new calls forceImport and shows success', async () => {
    const user = userEvent.setup();
    vi.mocked(importClaudeCodeSession)
      .mockResolvedValueOnce({ status: 'conflict', conflict: conflictData })
      .mockResolvedValueOnce({
        status: 'success',
        data: { channelId: 'ch-fork', channelName: 'Daedalus — 2026-03-07 (2)', messageCount: 47, artifactCount: 0, source: 'claude-code', duplicate: false },
      });

    render(<ImportDialog {...defaultProps} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByText('Import as new')).toBeInTheDocument();
    });
    await user.click(screen.getByText('Import as new'));

    await waitFor(() => {
      expect(screen.getByText('Import successful')).toBeInTheDocument();
    });
    // Second call should have forceImport = true
    expect(importClaudeCodeSession).toHaveBeenCalledTimes(2);
    expect(importClaudeCodeSession).toHaveBeenLastCalledWith('/path/to/session.jsonl', undefined, true, undefined);
  });

  it('View existing navigates to the existing channel without deleting or duplicating it', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const onImported = vi.fn();
    vi.mocked(importClaudeCodeSession).mockResolvedValue({
      status: 'conflict',
      conflict: conflictData,
    });

    render(<ImportDialog isOpen={true} onClose={onClose} onImported={onImported} />);
    await user.type(screen.getByPlaceholderText(/\.jsonl/), '/path/to/session.jsonl');
    await user.click(screen.getByRole('button', { name: 'Import' }));

    await waitFor(() => {
      expect(screen.getByText('Already imported')).toBeInTheDocument();
    });
    await user.click(screen.getByRole('button', { name: 'View existing' }));

    expect(onImported).toHaveBeenCalledWith(
      expect.objectContaining({ channelId: 'ch-existing', duplicate: true })
    );
    expect(onClose).toHaveBeenCalled();
    expect(deleteChannelApi).not.toHaveBeenCalled();
    expect(importClaudeCodeSession).toHaveBeenCalledTimes(1);
  });
});

describe('ImportDialog — import confirm-step (entity name)', () => {
  const identitySession: SessionInfo = {
    path: '/sessions/a.jsonl',
    sessionId: 'sess-a',
    projectPath: '/proj',
    projectName: 'proj',
    sizeBytes: 2048,
    modifiedAt: '2026-09-01T12:00:00.000Z',
    alreadyImported: false,
    firstUserMessage: 'You are Daedalus, continuing the migration',
    messageCount: 12,
    entityGuess: { name: 'Daedalus', basis: 'identity-claim' as const, rationale: 'Session opens with "You are Daedalus"' },
  };
  const identitySessionB = {
    ...identitySession,
    path: '/sessions/b.jsonl',
    sessionId: 'sess-b',
    firstUserMessage: 'You are Daedalus, resuming from the last checkpoint',
  };
  const projectNameSession: SessionInfo = {
    path: '/sessions/c.jsonl',
    sessionId: 'sess-c',
    projectPath: '/proj',
    projectName: 'proj',
    sizeBytes: 1024,
    modifiedAt: '2026-09-01T12:00:00.000Z',
    alreadyImported: false,
    firstUserMessage: 'Let\'s ship the migration script',
    messageCount: 4,
    entityGuess: { name: 'proj', basis: 'project-name' as const, rationale: "No identity line found; suggesting the project name 'proj'." },
  };
  const noneSession: SessionInfo = {
    path: '/sessions/d.jsonl',
    sessionId: 'sess-d',
    projectPath: '/proj',
    projectName: 'proj',
    sizeBytes: 512,
    modifiedAt: '2026-09-01T12:00:00.000Z',
    alreadyImported: false,
    firstUserMessage: 'quick question',
    messageCount: 1,
    entityGuess: { name: '', basis: 'none' as const, rationale: 'Nothing identifies the agent.' },
  };
  const alreadyImportedSession: SessionInfo = {
    path: '/sessions/e.jsonl',
    sessionId: 'sess-e',
    projectPath: '/proj',
    projectName: 'proj',
    sizeBytes: 512,
    modifiedAt: '2026-09-01T12:00:00.000Z',
    alreadyImported: true,
    existingChannelName: 'proj — 2026-08-01',
    firstUserMessage: 'already here',
    messageCount: 2,
  };

  function buildBrowse(sessions: SessionInfo[]): SessionBrowseResponse {
    return {
      projects: [{ projectPath: '/proj', projectName: 'proj', sessions }],
      totalProjects: 1,
      totalSessions: sessions.length,
    };
  }

  async function openBrowser(user: ReturnType<typeof userEvent.setup>, sessions: SessionInfo[]) {
    vi.mocked(fetchClaudeCodeSessions).mockResolvedValue(buildBrowse(sessions));
    render(<ImportDialog {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: 'Browse...' }));
    await waitFor(() => {
      expect(screen.getByText(sessions[0].firstUserMessage as string)).toBeInTheDocument();
    });
  }

  function rowFor(text: string | undefined): HTMLElement {
    if (!text) throw new Error('rowFor requires a fingerprint text');
    const el = screen.getByText(text).closest('label');
    if (!el) throw new Error(`No row found for "${text}"`);
    return el as HTMLElement;
  }

  it('prefills the entity field from an identity-claim guess, quiet styling', async () => {
    const user = userEvent.setup();
    await openBrowser(user, [identitySession]);

    const input = within(rowFor(identitySession.firstUserMessage)).getByPlaceholderText('Agent name');
    expect(input).toHaveValue('Daedalus');
    expect(input).toHaveAttribute('title', identitySession.entityGuess!.rationale);
  });

  it('prefills a project-name guess, flagged amber with the rationale shown inline (not just on hover)', async () => {
    const user = userEvent.setup();
    await openBrowser(user, [projectNameSession]);

    const row = rowFor(projectNameSession.firstUserMessage);
    const input = within(row).getByPlaceholderText('Agent name');
    expect(input).toHaveValue('proj');
    expect(input).not.toHaveAttribute('title');
    expect(within(row).getByText(projectNameSession.entityGuess!.rationale)).toBeInTheDocument();
  });

  it('leaves a none-basis guess empty, with a placeholder naming the default-agent fallback', async () => {
    const user = userEvent.setup();
    await openBrowser(user, [noneSession]);

    const input = within(rowFor(noneSession.firstUserMessage)).getByPlaceholderText(/leave blank for the default agent/);
    expect(input).toHaveValue('');
  });

  it('does not render an entity field for an already-imported session', async () => {
    const user = userEvent.setup();
    await openBrowser(user, [alreadyImportedSession]);

    const row = rowFor(alreadyImportedSession.firstUserMessage);
    expect(within(row).queryByRole('textbox')).not.toBeInTheDocument();
  });

  it('stays individually editable after prefill', async () => {
    const user = userEvent.setup();
    await openBrowser(user, [identitySession]);

    const input = within(rowFor(identitySession.firstUserMessage)).getByPlaceholderText('Agent name');
    await user.clear(input);
    await user.type(input, 'Daedalus (renamed)');
    expect(input).toHaveValue('Daedalus (renamed)');
  });

  it('offers a group-confirm banner when two selected sessions independently guess the same identity-claim name', async () => {
    const user = userEvent.setup();
    await openBrowser(user, [identitySession, identitySessionB]);

    expect(screen.getByText(/2 sessions identify as/)).toBeInTheDocument();
    expect(screen.getByText('Daedalus')).toBeInTheDocument();

    // Edit one field away from the guess, then Confirm all should restore it.
    const inputA = within(rowFor(identitySession.firstUserMessage)).getByPlaceholderText('Agent name');
    await user.clear(inputA);
    await user.type(inputA, 'Someone else');
    expect(inputA).toHaveValue('Someone else');

    await user.click(screen.getByRole('button', { name: 'Confirm all' }));
    expect(inputA).toHaveValue('Daedalus');
    const inputB = within(rowFor(identitySessionB.firstUserMessage)).getByPlaceholderText('Agent name');
    expect(inputB).toHaveValue('Daedalus');
  });

  it('never groups project-name or none guesses, even when they coincide', async () => {
    const user = userEvent.setup();
    const secondProjectNameSession = { ...projectNameSession, path: '/sessions/f.jsonl', sessionId: 'sess-f', firstUserMessage: 'second one, same project' };
    await openBrowser(user, [projectNameSession, secondProjectNameSession]);

    expect(screen.queryByText(/sessions identify as/)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Confirm all' })).not.toBeInTheDocument();
  });

  it('sends the confirmed entity name for each session on import', async () => {
    const user = userEvent.setup();
    await openBrowser(user, [identitySession, projectNameSession]);
    vi.mocked(importClaudeCodeSession).mockImplementation(async (sessionPath) => ({
      status: 'success',
      data: {
        channelId: `ch-${sessionPath}`,
        channelName: 'x',
        messageCount: 1,
        artifactCount: 0,
        source: 'claude-code',
        duplicate: false,
        entityDisposition: 'minted',
      },
    }));

    await user.click(screen.getByRole('button', { name: /Import selected/ }));

    await waitFor(() => {
      expect(importClaudeCodeSession).toHaveBeenCalledWith(identitySession.path, undefined, undefined, 'Daedalus');
    });
    expect(importClaudeCodeSession).toHaveBeenCalledWith(projectNameSession.path, undefined, undefined, 'proj');
  });

  it('sends no entity name when a none-basis field is left blank', async () => {
    const user = userEvent.setup();
    await openBrowser(user, [noneSession]);
    vi.mocked(importClaudeCodeSession).mockResolvedValue({
      status: 'success',
      data: { channelId: 'ch-d', channelName: 'x', messageCount: 1, artifactCount: 0, source: 'claude-code', duplicate: false },
    });

    await user.click(screen.getByRole('button', { name: /Import selected/ }));

    await waitFor(() => {
      expect(importClaudeCodeSession).toHaveBeenCalledWith(noneSession.path, undefined, undefined, undefined);
    });
  });

  it('shows mint vs. merge disposition inline in the bulk result list', async () => {
    const user = userEvent.setup();
    await openBrowser(user, [identitySession, identitySessionB]);

    vi.mocked(importClaudeCodeSession).mockImplementation(async (sessionPath) => ({
      status: 'success',
      data: {
        channelId: sessionPath === identitySession.path ? 'ch-a' : 'ch-b',
        channelName: sessionPath === identitySession.path ? 'Channel A' : 'Channel B',
        messageCount: 1,
        artifactCount: 0,
        source: 'claude-code',
        duplicate: false,
        entityDisposition: sessionPath === identitySession.path ? 'minted' : 'matched-by-name',
      },
    }));

    await user.click(screen.getByRole('button', { name: /Import selected/ }));

    await waitFor(() => {
      expect(screen.getByText('Channel A')).toBeInTheDocument();
    });
    expect(screen.getByText('→ new agent: Daedalus')).toBeInTheDocument();
    expect(screen.getByText('→ added to Daedalus')).toBeInTheDocument();
  });

  it('shows an ambiguity note per bulk row when its confirmed name is shared, not for rows where it is not', async () => {
    const user = userEvent.setup();
    await openBrowser(user, [identitySession, identitySessionB]);

    vi.mocked(importClaudeCodeSession).mockImplementation(async (sessionPath) => ({
      status: 'success',
      data: {
        channelId: sessionPath === identitySession.path ? 'ch-a' : 'ch-b',
        channelName: sessionPath === identitySession.path ? 'Channel A' : 'Channel B',
        messageCount: 1,
        artifactCount: 0,
        source: 'claude-code',
        duplicate: false,
        entityDisposition: 'matched-by-name',
        // Only Channel A's bind was ambiguous.
        sameNameEntityIds: sessionPath === identitySession.path ? ['ent-1', 'ent-2'] : undefined,
      },
    }));

    await user.click(screen.getByRole('button', { name: /Import selected/ }));

    await waitFor(() => {
      expect(screen.getByText('Channel A')).toBeInTheDocument();
    });
    expect(screen.getAllByText(/agents share this name/)).toHaveLength(1);
  });
});
