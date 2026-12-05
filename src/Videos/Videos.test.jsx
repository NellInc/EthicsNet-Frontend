import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Notification } from '../Store';
import API from '../globals';
import Videos from './index';

vi.mock('../globals', () => ({ default: { get: vi.fn() } }));
vi.mock('./style', () => ({ useStyles: () => ({ classes: {} }) }));
vi.mock('../components', () => ({ Loader: () => <div>Loading videos</div> }));
vi.mock('./Video', () => ({ default: () => <div>Video item</div> }));
vi.mock('../Components/Pagination', () => ({
  default: ({ page, setPage, setLoading }) => (
    <button onClick={() => { setPage(page + 1); setLoading(true); }}>Next page</button>
  ),
}));

const notify = vi.fn();
const renderVideos = () => render(
  <Notification.Provider value={notify}><Videos /></Notification.Provider>
);

describe('Videos page title', () => {
  beforeEach(() => {
    document.title = 'Previous route';
    API.get.mockImplementation(() => Promise.resolve({
      data: { videos: [{ _id: 'video-1' }], count: 10 },
    }));
  });
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('preserves the previous route title while loading or empty', async () => {
    let resolve;
    API.get.mockImplementation(() => new Promise(done => { resolve = done; }));
    renderVideos();
    expect(document.title).toBe('Previous route');
    resolve({ data: { videos: [], count: 0 } });
    await screen.findByText(/haven't annotated any video/);
    expect(document.title).toBe('Previous route');
  });

  it('updates the loaded page title and preserves a later route title on unmount', async () => {
    const view = renderVideos();
    await waitFor(() => expect(document.title).toBe('EthicsNet - Videos - 1'));
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    await waitFor(() => expect(document.title).toBe('EthicsNet - Videos - 2'));
    expect(API.get).toHaveBeenCalledWith('/api2/video/2');
    document.title = 'Another route';
    view.unmount();
    expect(document.title).toBe('Another route');
  });
});
