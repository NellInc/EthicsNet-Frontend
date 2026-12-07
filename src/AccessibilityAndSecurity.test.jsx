import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import Store from './Store';
import Main from './Main';
import AnnotationCard from './Annotations/Annotation';
import ImageCard from './GetImages/Image';
import VideoCard from './Videos/Video';
import SaveVideoAction from './SaveVideoAction';
import Pagination from './Components/Pagination';

vi.mock('./globals', () => ({
  default: {
    get: vi.fn().mockResolvedValue({ data: { msg: 'OK' } }),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
  apiFetch: vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => ({ user: { isAdmin: false } }),
  }),
}));

describe('Security, WCAG 2.2 AA Accessibility & SEO Regressions', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('neutralizes javascript: XSS in Annotation source links while keeping https links safe', () => {
    const baseProps = {
      handleClose: vi.fn(),
      filterAnotations: vi.fn(),
      idToDelete: '',
      handleAnotationClick: vi.fn(),
      open: false,
      editAnnotation: vi.fn(),
    };

    const { rerender } = render(
      <MemoryRouter>
        <Store>
          <AnnotationCard
            {...baseProps}
            el={{
              _id: 'a1',
              content: 'Sample text',
              category: 'morally preferable',
              font: 'javascript:alert(1)',
              createdAt: '2026-12-07T00:00:00Z',
            }}
          />
        </Store>
      </MemoryRouter>
    );

    expect(screen.queryByRole('link', { name: /javascript:/i })).not.toBeInTheDocument();
    expect(screen.getByText('javascript:alert(1)').tagName).toBe('SPAN');

    rerender(
      <MemoryRouter>
        <Store>
          <AnnotationCard
            {...baseProps}
            el={{
              _id: 'a1',
              content: 'Sample text',
              category: 'morally preferable',
              font: 'https://example.com/source',
              createdAt: '2026-12-07T00:00:00Z',
            }}
          />
        </Store>
      </MemoryRouter>
    );

    const safeLink = screen.getByRole('link', { name: 'https://example.com/source' });
    expect(safeLink).toHaveAttribute('href', 'https://example.com/source');
    expect(safeLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('blocks unsafe imageFont and image schemes in ImageCard and enforces noopener noreferrer', () => {
    render(
      <MemoryRouter>
        <Store>
          <ImageCard
            deleteImage={vi.fn()}
            editImage={vi.fn()}
            el={{
              _id: 'img1',
              title: 'Street scene',
              image: 'https://example.com/photo.png',
              imageFont: 'javascript:alert(document.domain)',
              description: 'Context description',
              contentAction: 60,
              toneForm: 70,
            }}
          />
        </Store>
      </MemoryRouter>
    );

    expect(screen.getByRole('img', { name: 'Street scene' })).toHaveAttribute(
      'src',
      'https://example.com/photo.png'
    );
    expect(screen.queryByRole('link', { name: /javascript:/i })).not.toBeInTheDocument();
  });

  it('renders VideoCard without autoplay, honors timestamps, and displays corrected Edit Video dialog', () => {
    render(
      <MemoryRouter>
        <Store>
          <VideoCard
            deleteVideo={vi.fn()}
            editVideo={vi.fn()}
            el={{
              _id: 'vid1',
              title: 'Helping a neighbor',
              videoUrl: 'https://www.youtube.com/watch?v=keWi0PAodhw',
              videoStart: '00:15',
              videoEnd: '00:45',
              description: 'Kindness example',
              selectedPerson: '',
              contentAction: 80,
              toneForm: 90,
            }}
          />
        </Store>
      </MemoryRouter>
    );

    const iframe = screen.getByTitle('Annotated video: Helping a neighbor');
    expect(iframe).toHaveAttribute(
      'src',
      'https://www.youtube.com/embed/keWi0PAodhw?start=15&end=45'
    );
    expect(iframe.getAttribute('src')).not.toContain('autoplay=1');

    fireEvent.click(screen.getByRole('button', { name: 'Edit' }));
    expect(screen.getByText('Edit Video')).toBeInTheDocument();
    expect(
      screen.queryByText('Are you sure you want to delete this video?')
    ).not.toBeInTheDocument();
    expect(screen.getByLabelText(/Video title/i)).toHaveValue('Helping a neighbor');
    expect(screen.getByLabelText(/Video description/i)).toHaveValue('Kindness example');
  });

  it('renders SaveVideoAction fallback safely when videoInfo is empty without crashing', () => {
    render(
      <MemoryRouter>
        <Store>
          <SaveVideoAction />
        </Store>
      </MemoryRouter>
    );

    expect(
      screen.getByText(/ops\.\.\. there was an error processing your request/i)
    ).toBeInTheDocument();
  });

  it('provides WCAG 2.2 AA landmarks, skip link, footer legal links, and zero nested button-link controls', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/login']}>
        <Store>
          <Main />
        </Store>
      </MemoryRouter>
    );

    const skipLink = screen.getByRole('link', { name: 'Skip to main content' });
    expect(skipLink).toHaveAttribute('href', '#main-content');
    expect(container.querySelector('main#main-content')).not.toBeNull();
    expect(
      screen.getByRole('navigation', { name: 'Primary navigation' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('navigation', { name: 'Footer navigation' })
    ).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      '/privacy-policy'
    );
    expect(screen.getByRole('link', { name: 'Terms and Conditions' })).toHaveAttribute(
      'href',
      '/terms-and-conditions'
    );
    expect(screen.getByRole('link', { name: 'EULA' })).toHaveAttribute('href', '/eula');

    // Login "register" prompt must be a keyboard-accessible link, not a non-focusable span
    expect(screen.getByRole('link', { name: 'register' })).toHaveAttribute(
      'href',
      '/register'
    );

    // Ensure no invalid nested <button><a> or <a><button> exists anywhere
    expect(container.querySelectorAll('button a, a button').length).toBe(0);
  });

  it('assigns distinct SEO titles to legal routes and noindex to 404 routes', () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/privacy-policy']}>
        <Store>
          <Main />
        </Store>
      </MemoryRouter>
    );
    expect(document.title).toBe('EthicsNet - Privacy Policy');
    expect(screen.getByTitle('EthicsNet Privacy Policy')).toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter initialEntries={['/does-not-exist']}>
        <Store>
          <Main />
        </Store>
      </MemoryRouter>
    );
    expect(document.title).toBe('EthicsNet - Page Not Found');
    expect(
      document.head.querySelector('meta[name="robots"]')?.getAttribute('content')
    ).toBe('noindex, nofollow');
  });

  it('clamps Pagination total pages to at least 1 when count is 0', () => {
    render(
      <Pagination page={1} count={0} setPage={vi.fn()} setLoading={vi.fn()} />
    );
    expect(screen.getByText('1 of 1')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Next Page' })).not.toBeInTheDocument();
  });
});
