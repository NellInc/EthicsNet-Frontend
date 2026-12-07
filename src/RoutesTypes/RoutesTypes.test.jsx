import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { PublicRoute, PrivateRoute, PublicRouteRedirectHowtoUse, AdminRoutes } from './index';

// Mock the globals module
vi.mock('../globals', () => ({
  apiFetch: (path, options) => fetch(`http://localhost:3001${path}`, options),
}));

// Mock the Loader component
vi.mock('../components', () => ({
  Loader: () => <div data-testid="loader">Loading...</div>,
}));

describe('PublicRoute', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders children when not restricted', () => {
    render(
      <MemoryRouter initialEntries={['/test']}>
        <Routes>
          <Route
            path="/test"
            element={
              <PublicRoute restricted={false}>
                <div>Public Content</div>
              </PublicRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Public Content')).toBeInTheDocument();
  });

  it('renders children when restricted but user is not logged in', () => {
    localStorage.removeItem('isLogged');

    render(
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route
            path="/login"
            element={
              <PublicRoute restricted={true}>
                <div>Login Form</div>
              </PublicRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Login Form')).toBeInTheDocument();
  });

  it('redirects to home when restricted and user is logged in', () => {
    localStorage.setItem('isLogged', 'true');

    render(
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route
            path="/login"
            element={
              <PublicRoute restricted={true}>
                <div>Login Form</div>
              </PublicRoute>
            }
          />
          <Route path="/" element={<div>Home Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.queryByText('Login Form')).not.toBeInTheDocument();
    expect(screen.getByText('Home Page')).toBeInTheDocument();
  });

  it('sets document title when title prop is provided', () => {
    render(
      <MemoryRouter initialEntries={['/test']}>
        <Routes>
          <Route
            path="/test"
            element={
              <PublicRoute title="Test Title" restricted={false}>
                <div>Content</div>
              </PublicRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(document.title).toBe('Test Title');
  });
});

describe('PublicRouteRedirectHowtoUse', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('redirects to how-to-use when restricted and user is logged in', () => {
    localStorage.setItem('isLogged', 'true');

    render(
      <MemoryRouter initialEntries={['/landing']}>
        <Routes>
          <Route
            path="/landing"
            element={
              <PublicRouteRedirectHowtoUse restricted={true}>
                <div>Landing Page</div>
              </PublicRouteRedirectHowtoUse>
            }
          />
          <Route path="/how-to-use" element={<div>How To Use Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.queryByText('Landing Page')).not.toBeInTheDocument();
    expect(screen.getByText('How To Use Page')).toBeInTheDocument();
  });

  it('renders children when user is not logged in', () => {
    localStorage.removeItem('isLogged');

    render(
      <MemoryRouter initialEntries={['/landing']}>
        <Routes>
          <Route
            path="/landing"
            element={
              <PublicRouteRedirectHowtoUse restricted={true}>
                <div>Landing Page</div>
              </PublicRouteRedirectHowtoUse>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Landing Page')).toBeInTheDocument();
  });
});

describe('PrivateRoute', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders children when user is logged in', () => {
    localStorage.setItem('isLogged', 'true');

    render(
      <MemoryRouter initialEntries={['/profile']}>
        <Routes>
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <div>Profile Page</div>
              </PrivateRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Profile Page')).toBeInTheDocument();
  });

  it('redirects to login when user is not logged in', () => {
    localStorage.removeItem('isLogged');

    render(
      <MemoryRouter initialEntries={['/profile']}>
        <Routes>
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <div>Profile Page</div>
              </PrivateRoute>
            }
          />
          <Route path="/login" element={<div>Login Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.queryByText('Profile Page')).not.toBeInTheDocument();
    expect(screen.getByText('Login Page')).toBeInTheDocument();
  });

  it('sets document title when title prop is provided', () => {
    localStorage.setItem('isLogged', 'true');

    render(
      <MemoryRouter initialEntries={['/profile']}>
        <Routes>
          <Route
            path="/profile"
            element={
              <PrivateRoute title="User Profile">
                <div>Profile Page</div>
              </PrivateRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(document.title).toBe('User Profile');
  });

  it('redirects when isLogged is set to something other than true', () => {
    localStorage.setItem('isLogged', 'false');

    render(
      <MemoryRouter initialEntries={['/profile']}>
        <Routes>
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <div>Profile Page</div>
              </PrivateRoute>
            }
          />
          <Route path="/login" element={<div>Login Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.queryByText('Profile Page')).not.toBeInTheDocument();
    expect(screen.getByText('Login Page')).toBeInTheDocument();
  });

  it('marks private routes as noindex, nofollow', () => {
    localStorage.setItem('isLogged', 'true');

    render(
      <MemoryRouter initialEntries={['/profile']}>
        <Routes>
          <Route
            path="/profile"
            element={
              <PrivateRoute title="User Profile">
                <div>Profile Page</div>
              </PrivateRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    const robots = document.head.querySelector('meta[name="robots"]');
    expect(robots?.getAttribute('content')).toBe('noindex, nofollow');
  });
});

describe('AdminRoutes', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    localStorage.clear();
    global.fetch = vi.fn();
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    global.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it('fails closed and redirects to home when token is missing', async () => {
    localStorage.setItem('isLogged', 'true');

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route
            path="/admin"
            element={
              <AdminRoutes title="EthicsNet - Admin">
                <div>Admin Secret</div>
              </AdminRoutes>
            }
          />
          <Route path="/" element={<div>Home Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(await screen.findByText('Home Page')).toBeInTheDocument();
    expect(screen.queryByText('Admin Secret')).not.toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('fails closed without crashing when backend returns 401 without user object', async () => {
    localStorage.setItem('isLogged', 'true');
    localStorage.setItem('token', 'expired-token');
    global.fetch.mockResolvedValue({
      ok: false,
      status: 401,
      json: async () => ({ error: 'Unauthorized' }),
    });

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route
            path="/admin"
            element={
              <AdminRoutes title="EthicsNet - Admin">
                <div>Admin Secret</div>
              </AdminRoutes>
            }
          />
          <Route path="/" element={<div>Home Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(await screen.findByText('Home Page')).toBeInTheDocument();
    expect(screen.queryByText('Admin Secret')).not.toBeInTheDocument();
  });

  it('renders admin content when verified admin user responds 200', async () => {
    localStorage.setItem('isLogged', 'true');
    localStorage.setItem('token', 'valid-admin-token');
    global.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ user: { isAdmin: true } }),
    });

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route
            path="/admin"
            element={
              <AdminRoutes title="EthicsNet - Admin">
                <div>Admin Secret</div>
              </AdminRoutes>
            }
          />
          <Route path="/" element={<div>Home Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(await screen.findByText('Admin Secret')).toBeInTheDocument();
  });
});
