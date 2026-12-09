import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import { HashRouter } from 'react-router-dom';
import Store from '../Store';
import Profile from './index';

vi.mock('../globals', () => ({
  apiURL: 'http://localhost:3001',
}));

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('Profile', () => {
  const realLocation = window.location;
  const reload = vi.fn();

  beforeEach(() => {
    localStorage.clear();
    mockFetch.mockReset();
    reload.mockReset();
    Object.defineProperty(window, 'location', { configurable: true, value: { ...realLocation, reload } });
  });

  afterEach(() => {
    Object.defineProperty(window, 'location', { configurable: true, value: realLocation });
    vi.clearAllMocks();
  });

  it('removes the login flag when the server no longer knows the user', async () => {
    localStorage.setItem('isLogged', 'true');
    localStorage.setItem('token', 'expired');
    mockFetch.mockResolvedValue({ status: 404, ok: false, json: async () => ({}) });

    render(
      <HashRouter>
        <Store>
          <Profile />
        </Store>
      </HashRouter>
    );

    await waitFor(() => expect(reload).toHaveBeenCalled());
    // Not the string "null", which every truthiness check reads as logged in.
    expect(localStorage.getItem('isLogged')).toBeNull();
  }, 30000);
});
