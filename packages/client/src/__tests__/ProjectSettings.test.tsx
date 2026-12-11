/**
 * Theseus/Daedalus (unit-606filepanelsempty / unit-605permissivecatch, 2026-12-10):
 * a failed knowledge-base-files fetch rendered the same confident claim as a
 * project with zero files — "0 files — included in AI context for all channels
 * in this project)" — and the same false claim was already live, from the same
 * `useState([])` default, during the window before any fetch settles. Pins the
 * three-state (loading / loaded / failed) cure in ProjectSettings.tsx.
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor, act } from '@testing-library/react';
import './setup';
import { ProjectSettings } from '../components/ProjectSettings';
import type { Project, FileWithRef } from '@klatch/shared';

const fetchProjectFiles = vi.fn();

vi.mock('../api/client.js', () => ({
  fetchProject: vi.fn(),
  updateProjectApi: vi.fn(),
  fetchProjectFiles: (...args: unknown[]) => fetchProjectFiles(...args),
  uploadProjectFile: vi.fn(),
  removeProjectFile: vi.fn(),
}));

import { fetchProject } from '../api/client.js';

const project: Project = {
  id: 'proj1',
  name: 'Klatch',
  instructions: '',
  memory: '',
  source: 'native',
  sourceMetadata: '',
  createdAt: '2026-03-01T00:00:00Z',
};

const baseProps = {
  projectId: 'proj1',
  onClose: vi.fn(),
  onUpdated: vi.fn(),
};

describe('ProjectSettings — knowledge-base files fetch status', () => {
  it('says "loading" rather than claiming zero files while the fetch is in flight', async () => {
    vi.mocked(fetchProject).mockResolvedValue(project);
    let resolveFiles: (files: FileWithRef[]) => void = () => {};
    fetchProjectFiles.mockReturnValue(new Promise((resolve) => { resolveFiles = resolve; }));

    render(<ProjectSettings {...baseProps} />);

    expect(await screen.findByText('(loading…)')).toBeInTheDocument();
    expect(screen.queryByText(/included in AI context/)).not.toBeInTheDocument();

    resolveFiles([]);
    await waitFor(() => {
      expect(screen.getByText(/0 files — included in AI context/)).toBeInTheDocument();
    });
  });

  it('says the file list failed to load instead of asserting the knowledge base is empty', async () => {
    vi.mocked(fetchProject).mockResolvedValue(project);
    fetchProjectFiles.mockRejectedValue(new Error('network error'));

    render(<ProjectSettings {...baseProps} />);

    await waitFor(() => {
      expect(screen.getByText(/couldn't load file list/)).toBeInTheDocument();
    });
    expect(screen.queryByText(/0 files — included in AI context/)).not.toBeInTheDocument();
    expect(screen.getByText(/Couldn't load the knowledge base/)).toBeInTheDocument();
  });

  it('shows the normal count claim once the fetch resolves with files', async () => {
    vi.mocked(fetchProject).mockResolvedValue(project);
    fetchProjectFiles.mockResolvedValue([
      { id: 'f1', refId: 'r1', name: 'notes.md', mimeType: 'text/markdown', sizeBytes: 100, storageKey: 'k1', createdBy: null, createdAt: '' },
    ]);

    render(<ProjectSettings {...baseProps} />);

    await waitFor(() => {
      expect(screen.getByText(/1 file — included in AI context/)).toBeInTheDocument();
    });
  });

  it('a slow-rejecting fetch for the previous project cannot overwrite a panel that already loaded (unit-608 §3b)', async () => {
    vi.mocked(fetchProject).mockResolvedValue(project);
    let rejectA: (err: Error) => void = () => {};
    fetchProjectFiles.mockReturnValueOnce(new Promise((_resolve, reject) => { rejectA = reject; }));

    const { rerender } = render(<ProjectSettings {...baseProps} />);
    expect(await screen.findByText('(loading…)')).toBeInTheDocument();

    fetchProjectFiles.mockResolvedValueOnce([
      { id: 'f1', refId: 'r1', name: 'notes.md', mimeType: 'text/markdown', sizeBytes: 100, storageKey: 'k1', createdBy: null, createdAt: '' },
    ]);
    rerender(<ProjectSettings {...baseProps} projectId="proj2" />);

    await waitFor(() => {
      expect(screen.getByText(/1 file — included in AI context/)).toBeInTheDocument();
    });

    // proj1's superseded fetch rejects after the switch to proj2 — must not
    // clobber proj2's already-loaded state.
    await act(async () => {
      rejectA(new Error('network error'));
    });

    expect(screen.getByText(/1 file — included in AI context/)).toBeInTheDocument();
    expect(screen.queryByText(/Couldn't load the knowledge base/)).not.toBeInTheDocument();
  });
});
