import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { HashRouter } from 'react-router-dom';
import Store from '../Store';
import Register from './index';
import API from '../globals';

vi.mock('../globals', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

vi.mock('react-google-recaptcha', () => ({
  default: React.forwardRef(function MockReCAPTCHA(props, ref) {
    React.useImperativeHandle(ref, () => ({
      getValue: () => '',
    }));
    return (
      <button
        type='button'
        data-testid='mock-recaptcha'
        onClick={() => props.onChange('captcha-token-ok')}
      >
        Solve Captcha
      </button>
    );
  }),
}));

describe('Register', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the registration form with accessible heading and autocomplete attributes', () => {
    render(
      <HashRouter>
        <Store>
          <Register />
        </Store>
      </HashRouter>
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'EthicsNet - Sign up' })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/First Name/i)).toHaveAttribute(
      'autocomplete',
      'given-name'
    );
    expect(screen.getByLabelText(/Last Name/i)).toHaveAttribute(
      'autocomplete',
      'family-name'
    );
    expect(screen.getByLabelText(/Email/i)).toHaveAttribute('autocomplete', 'email');
    expect(screen.getByLabelText(/Password/i)).toHaveAttribute(
      'autocomplete',
      'new-password'
    );
  });

  it('enables Next when captcha is solved before completing the final field and URL-encodes email check', async () => {
    API.get.mockResolvedValue({ status: 200, data: {} });

    render(
      <HashRouter>
        <Store>
          <Register />
        </Store>
      </HashRouter>
    );

    fireEvent.click(screen.getByTestId('mock-recaptcha'));
    fireEvent.change(screen.getByLabelText(/First Name/i), {
      target: { value: 'Ada' },
    });
    fireEvent.change(screen.getByLabelText(/Last Name/i), {
      target: { value: 'Lovelace' },
    });
    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: 'ada+ethics@example.com' },
    });

    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();

    // Completing final required field after captcha must immediately unlock Next (no stale state)
    fireEvent.change(screen.getByLabelText(/Password/i), {
      target: { value: 'StrongPass!123' },
    });

    const nextButton = screen.getByRole('button', { name: 'Next' });
    expect(nextButton).toBeEnabled();

    fireEvent.click(nextButton);

    await waitFor(() => {
      expect(API.get).toHaveBeenCalledTimes(1);
      expect(API.get).toHaveBeenCalledWith(
        '/auth/email/ada%2Bethics%40example.com'
      );
    });

    // Advancing from Terms (step 1) to Privacy Policy (step 2) should not re-query /auth/email
    const termsNextBtn = await screen.findByRole('button', { name: 'Next' });
    fireEvent.click(termsNextBtn);

    expect(await screen.findByRole('button', { name: 'I agree' })).toBeInTheDocument();
    expect(API.get).toHaveBeenCalledTimes(1);
  });
});
