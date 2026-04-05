/// <reference types="@testing-library/jest-dom" />
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { renderWithProviders } from '@/shared/test-utils/renderWithProviders';

import LoginForm from '../components/LoginForm';

jest.mock('../hooks/useLogin', () => ({
  useLogin: () => ({
    mutate: jest.fn(),
    isPending: false,
    error: null,
  }),
}));

describe('LoginForm', () => {
  it('renders email and password fields', () => {
    renderWithProviders(<LoginForm />);
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
  });

  it('shows validation error when email is invalid', async () => {
    renderWithProviders(<LoginForm />);
    await userEvent.type(screen.getByLabelText(/email address/i), 'not-an-email');
    fireEvent.submit(screen.getByRole('button', { name: /sign in/i }));
    await waitFor(() =>
      expect(screen.getByText(/valid email/i)).toBeInTheDocument()
    );
  });

  it('shows validation error when password is empty', async () => {
    renderWithProviders(<LoginForm />);
    fireEvent.submit(screen.getByRole('button', { name: /sign in/i }));
    await waitFor(() =>
      expect(screen.getByText(/password is required/i)).toBeInTheDocument()
    );
  });

  it('calls mutate with correct values on submit', async () => {
    const mutate = jest.fn();
    jest.requireMock('../hooks/useLogin').useLogin.mockReturnValue({ mutate, isPending: false, error: null });
    renderWithProviders(<LoginForm />);
    await userEvent.type(screen.getByLabelText(/email address/i), 'user@test.com');
    await userEvent.type(screen.getByLabelText(/^password$/i), 'secret123');
    fireEvent.submit(screen.getByRole('button', { name: /sign in/i }));
    await waitFor(() =>
      expect(mutate).toHaveBeenCalledWith(
        { email: 'user@test.com', password: 'secret123' },
        expect.anything()
      )
    );
  });

  it('disables submit button while mutation is pending', () => {
    jest.requireMock('../hooks/useLogin').useLogin.mockReturnValue({ mutate: jest.fn(), isPending: true, error: null });
    renderWithProviders(<LoginForm />);
    expect(screen.getByRole('button', { name: /sign in/i })).toBeDisabled();
  });

  it('shows FailurePopup when mutation returns an error', async () => {
    jest.requireMock('../hooks/useLogin').useLogin.mockReturnValue({
      mutate: (_: unknown, opts: { onError: () => void }) => opts.onError(),
      isPending: false,
      error: new Error('Unauthorized'),
    });
    renderWithProviders(<LoginForm />);
    await userEvent.type(screen.getByLabelText(/email address/i), 'user@test.com');
    await userEvent.type(screen.getByLabelText(/^password$/i), 'wrong');
    fireEvent.submit(screen.getByRole('button', { name: /sign in/i }));
    await waitFor(() =>
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    );
  });

  it('toggles password visibility when eye icon is clicked', async () => {
    renderWithProviders(<LoginForm />);
    const passwordInput = screen.getByLabelText(/^password$/i);
    expect(passwordInput).toHaveAttribute('type', 'password');
    await userEvent.click(screen.getByRole('button', { name: /show password/i }));
    expect(passwordInput).toHaveAttribute('type', 'text');
    await userEvent.click(screen.getByRole('button', { name: /hide password/i }));
    expect(passwordInput).toHaveAttribute('type', 'password');
  });
});
